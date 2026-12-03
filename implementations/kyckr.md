---
name: "Kyckr UBO register profile (BO profile v2)"
slug: "kyckr"
type: "data-republisher"
organisation: "Kyckr"
organisation_url: "https://www.kyckr.com/"
jurisdictions: ["FR", "DK", "FI"]
bods_versions: ["aligned"]
roles: ["republish"]
status: "live"
since: "2026-11"
data_url: "https://developer.kyckr.com/bo-v2/schemas/bo-profile"
repository_url: ""
extensions: []
upstream_issues:
  - "https://github.com/openownership/data-standard/issues/389"
  - "https://github.com/openownership/data-standard/issues/366"
  - "https://github.com/openownership/data-standard/issues/551"
  - "https://github.com/openownership/data-standard/issues/466"
  - "https://github.com/openownership/data-standard/issues/780"
  - "https://github.com/openownership/data-standard/issues/790"
  - "https://github.com/openownership/data-standard/issues/791"
learnings:
  - "2026-12-03-register-statements-beyond-unspecified-reason.md"
  - "2026-12-03-bods-aligned-vocabularies-change-meaning-in-transit.md"
author_relationship: "third-party"
last_reviewed: "2026-12-03"
---

## Summary

Kyckr's beneficial ownership profile is a commercial API that returns what a company declared to the central register of beneficial owners in its country. The November 2026 release covers France (RBE), Denmark (Reelle ejere) and Finland (PRH), and access requires legitimate interest under the EU AML Regulation. The output is not BODS JSON. It is one JSON document per company whose coded values carry BODS v0.4 meanings: every BODS `interestType` and `unspecifiedReason` code, BODS's `directOrIndirect` codes and BODS-style share ranges. Each code sits beside the register's own words.

## How BODS is used

BODS v0.4 is used as a vocabulary, not as a data model. A profile (`BOProfile_v2`, schema version 1.0.0) has a `subject`, `registryInfo`, an `interestedParties` array and a `registerStatements` array. There are no statements, no `statementId` or `recordId`, and no relationship statements: each party carries its own `interests` about the subject.

- **Interest types.** `interests[].type.normalized` takes the 23 BODS 0.4 `interestType` codes with the first letter capitalised (`shareholding` → `Shareholding`). All 23 match the codelist exactly.
- **Missing owners.** `registerStatements[].type.normalized` takes the seven BODS 0.4 `unspecifiedReason` codes in the same way, plus six further values (below). A statement is about the subject, or about one party through `linkedPartyId`.
- **Direct or indirect.** BODS's three codes, plus `Both`.
- **Share.** A `ShareRange` with `exact`, `minimum`, `maximum`, `exclusiveMinimum` and `exclusiveMaximum`, to two decimal places, and the register's `original` text.
- **Parties.** `partyType` is `Individual`, `Entity`, `Arrangement` or `Unknown`. A trust can be a party, or the subject itself, as `Arrangement`, which matches BODS's `arrangement` entity type.
- **Original and normalised.** Every coded value is a pair: `original` (the register's text, or the register's documented meaning of a code) and `normalized` (Kyckr's value). This is the practice BODS encourages with `details` and annotations, applied throughout.
- **Two clocks.** `registryInfo.dataAsOfDate` is the register's own date and `extractedAt` is Kyckr's retrieval time. They correspond to BODS `statementDate` and `source.retrievedAt`.
- **Party identifiers.** Each `partyId` has a `partyIdBasis`: `RegisterIdentifier`, `FilingPosition`, or `DerivedDigest` (a digest of name, birth year and country of residence). The docs state how stable each basis is. A BODS republisher choosing a `recordId` faces the same question.

## What was extended or adapted

Kyckr labels these as going beyond BODS v0.4. None is a BODS schema extension in this registry's sense, because the profile is not BODS JSON.

- **Six register statements** beyond `unspecifiedReason`. Absence: `NotFiled` (a declaration is required and has not been received). Declaration: `BeneficialOwnersDeclared`. Register flags: `BeneficialOwnerDiscrepancy`, `PersonSanctioned`, `SubjectSanctioned` and `AuthorityDetailsDiffer`. See [the learning on register statements](../learnings/2026-12-03-register-statements-beyond-unspecified-reason.md).
- **`directOrIndirect: Both`** for an interest held directly and indirectly at once. The OpenAPI description says it maps to BODS `indirect` for anyone producing BODS.
- **`heldAs`**: the capacity an interest is held in (`Self`, `Trust`, `Firm`, `ControlOverTrust`, `ControlOverFirm`, `Nominee`), orthogonal to the interest type. For the six UK Register of Overseas Entities nominee codes, `Nominee` is set in both `type` and `heldAs`.
- **`hasSignificantControl`**: whether an interest meets the jurisdiction's threshold. It can be true for an entity party, so it is not BODS's `beneficialOwnershipOrControl`, which only a natural person may carry.
- **`disclosure.status`**: `Partial` or `Suppressed`, with the register's reason.
- **Person fields**: `countryOfResidence`, `restrictions` (business prohibition, guardianship), `deceased`, `birthYear`. Of these, only the country of residence has a place in BODS: an address of type `residence` that carries just the country.
- **Totals**: `totalOwnership` and `totalVotingRights` per party, taken from the register's stated total, else the sum of interests that have not ended.
- **Open vocabularies.** The docs say the vocabularies "extend as registers require it". BODS `interestType` and `unspecifiedReason` are closed.
- **Shape differences** from BODS: date-times where BODS has dates; boolean `exclusiveMinimum`/`exclusiveMaximum` beside `minimum`/`maximum` where BODS uses the bound as a number; a full date or nothing in `birthDate`, so a month and year goes to `birthYear` only; free-text identifier `type` and `scheme`. See [the learning on aligned vocabularies](../learnings/2026-12-03-bods-aligned-vocabularies-change-meaning-in-transit.md).

## What could not be modelled

These are things the profile carries that BODS v0.4 has no place for:

- A register's flags about a declaration (discrepancy, sanctions listing, details differing from the authorities'), and the fact that a declaration was filed or is missing.
- The capacity an interest is held in, separate from its type.
- A party whose details are only partly published.
- An interest that is both direct and indirect.

The documentation also shows the other direction: a register category that spans three roles, Germany's "Treugeber (Settlor), Trustee oder Protektor (§ 3 Abs. 3 Nr. 1 GwG)". Its worked example normalises this to `Settlor`, which states one role where the register stated a choice of three. The `original` text keeps what was disclosed. Germany is not in the November 2026 release.

## Learnings for the standard

- [Register statements beyond `unspecifiedReason`](../learnings/2026-12-03-register-statements-beyond-unspecified-reason.md): a second implementer, after the Nordic case on #389, needs codes for what a register says about a declaration, not only for why an owner is missing.
- [BODS-aligned vocabularies change meaning in transit](../learnings/2026-12-03-bods-aligned-vocabularies-change-meaning-in-transit.md): reusing BODS codes outside BODS JSON is welcome, but four details (exclusive bounds, "publisher", date precision, categories that span roles) need a deliberate mapping on the way back to BODS.
- `Both` bears on #551 (bundles of direct and indirect interests). `heldAs` bears on #466 (interest modelling).
- The implementation report is [#790](https://github.com/openownership/data-standard/issues/790). The guidance it led to, for formats that reuse BODS codelists without publishing BODS, is [#791](https://github.com/openownership/data-standard/issues/791).

## Converting to BODS

[bods-kyckr](https://github.com/StephenAbbott/bods-kyckr) is a third-party, open-source converter from Kyckr data to BODS v0.4 JSON. It is not a Kyckr product. Since December 2026 it reads the BO profile as well as Kyckr's UBO Verify V2 case hierarchy. Its README sets out the mapping for each field above. Its output passes the BODS v0.4 schema and lib-cove-bods' additional checks.

## Sources

- Kyckr, Retrieve ultimate beneficial ownership (read 3 December 2026): https://developer.kyckr.com/documentation/features/retrieve-beneficial-ownership
- Kyckr, BO profile schema (read 3 December 2026): https://developer.kyckr.com/bo-v2/schemas/bo-profile
- Kyckr, Order a UBO register profile (read 3 December 2026): https://developer.kyckr.com/api-reference/operations/order-a-ubo-register-profile
- Kyckr, OpenAPI description (read 3 December 2026): https://developer.kyckr.com/openapi/bo_v2.yaml
- Kyckr, BO profile v2 changelog (read 3 December 2026): https://developer.kyckr.com/bo-v2/changelog
- BODS 0.4.0 codelists: https://standard.openownership.org/en/0.4.0/standard/reference.html#codelists
