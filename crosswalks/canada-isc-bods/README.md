# Canada's federal ISC register (Federal Corporation API) → BODS v0.4: a crosswalk

*Written 17 December 2026.*

How the public content of Canada's federal register of individuals with significant control (ISC), as served by Corporations Canada's [Federal Corporation API](https://api.ised-isde.canada.ca/en/docs?api=corporation) (OpenAPI description 1.0.0, released November 2026), maps to the [Beneficial Ownership Data Standard](https://standard.openownership.org/en/0.4.0/) (BODS) v0.4.

This crosswalk is unusual: the source already publishes BODS. The API returns ISC information as an array of BODS 0.4 statements (`controlStatements`). So the tables below answer three questions. Where does each thing the register publishes sit in the served statements? Is that where BODS 0.4 puts it? And which parts of the corporation record sit outside the statements but have a BODS field?

The counts are from the `expanded` bulk dataset retrieved on 17 December 2026: 1,560,229 corporations and 2,127,960 statements.

## How to read the tables

Fit is one of:

- **As BODS**: the served field is the BODS 0.4 field, used as the standard defines it.
- **Small fix**: the right field, written in a way the 0.4 schema rejects.
- **Moved**: the information is in a BODS field, but not the one BODS 0.4 uses for it.
- **Details only**: BODS has no field; the value is in a `details` or `description` string.
- **Outside the statements**: served in the non-BODS part of the corporation record; the BODS field it would fill is given.
- **Not published**: BODS has a field and the API serves nothing for it.

## The corporation (subject)

| Register content | Served as | BODS v0.4 field | Fit | Notes |
|---|---|---|---|---|
| Corporation number | entity `identifiers[0]` `{id, scheme: "CA-CC"}`; also `recordId` and `declarationSubject` | `identifiers[].id`, `.scheme` | As BODS | `CA-CC` is the org-id.guide code for Corporations Canada. |
| Business number (BN) | `businessNumber` on the record | a second `identifiers[]` entry | Outside the statements | Present on 1,469,559 corporations. |
| Legal name, alternate legal name | `corporateName.legalName`, `.alternateLegalName` | `name`, `alternateNames` | Outside the statements | The entity statement has no name. |
| Governing legislation | `legislation` (`cbca`, `nfp`, …) | `entityType.details`; `jurisdiction` `{name: "Canada", code: "CA"}` | Outside the statements | Entity statements say `legalEntity` only. `registeredEntity` fits a corporation on a register. |
| Anniversary date | `anniversaryDate` | `foundingDate` | Outside the statements | The date of incorporation, continuance or amalgamation, so not always a founding date. |
| Status and status detail | `status`, `statusDetail` | `dissolutionDate` when dissolved | Outside the statements | BODS has no status field; the dissolution date is in `filingHistory` where served. |
| Registered office | `registeredOffice` | `addresses[]` type `registered` | Outside the statements | |
| Distributing or reporting issuer | `declaredCorporationType`; exemption `REPORTING_ISSUER` / `PUBLIC_CORP` | `publicListing` | Outside the statements | `publicListing` is not used. |

## Individuals with significant control

| Register content | Served as | BODS v0.4 field | Fit | Notes |
|---|---|---|---|---|
| Name | person `names[0].fullName` | `names[].fullName` | As BODS | No `type`, given or family name. |
| Address for service, or residential address if none was given (the items the Act has the Director make public) | person `addresses[0]` with `type` `service` (75,109) or `residence` (671,870), `address`, `postCode` | `addresses[]` | As BODS | Full street address. |
| Country of the address | `addresses[0].country.code` | `country.name` and `.code` | Small fix | `name` is required in 0.4 and is missing on every address. |
| Date of birth, citizenship, tax residence | not served | `birthDate`, `nationalities`, `taxResidencies` | Not published | Held in the corporation's register under CBCA s. 21.1(1) and not among the items the Director makes public. |
| Individual whose information is withheld | person `personType: anonymousPerson`, `unspecifiedPersonDetails.reason: interestedPartyExemptFromDisclosure` | the same | As BODS | 2,389 statements. None is linked to a relationship, and 81 have no `recordId`. |
| Person identity across corporations | person `recordId` (UUID) | `recordId` | As BODS | Each `recordId` appears under one corporation, so the same individual in two corporations has two records. |

## Significant control

| Register content | Served as | BODS v0.4 field | Fit | Notes |
|---|---|---|---|---|
| Link from individual to corporation | relationship `subject` and `interestedParty` as `{"description": "<recordId>"}` | `subject`, `interestedParty` as a `recordId` string | Small fix | Fails the schema on every relationship statement. All references resolve. |
| Holds a significant number of shares (the Act's test is 25% or more, by votes or by fair market value) | `interests[].type: shareholding` | `shareholding`; `votingRights` where the test is met on votes | As BODS | The API does not say whether a band is of votes or of value. |
| Size of holding | `share.minimum` / `share.maximum`: 25–50, 51–75, 76–100; also 0–24 and 0–100 | `share` | As BODS | Never `exact`. Bands are inclusive at both ends, so 50 falls in one band and 51 starts the next. |
| Held individually, jointly or in concert | `interests[].details`: `INDIVIDUALLY`, `JOINTLY`, `IN_CONCERT`, `UNKNOWN` | `details` | Details only | BODS has no field for joint or concerted holding. |
| Direct or indirect | `directOrIndirect` | the same | As BODS | Missing on 95,176 interests. Intermediaries are not given, and BODS says `indirect` when they are known to exist. |
| Control in fact (direct or indirect influence) | `interests[].type: otherInfluenceOrControl` | the same | As BODS | 100,777 interests. |
| Is an ISC | `beneficialOwnershipOrControl: true` | the same | As BODS | Missing on 51,295 `otherInfluenceOrControl` interests that sit beside a shareholding. |
| Date became an ISC | `interests[].startDate` | the same | As BODS | On every interest. |
| Date ceased to be an ISC | `interests[].endDate` | `endDate`; `recordStatus: closed` once the relationship ends | As BODS | 13,797 interests. The statement stays in the current array with no `recordStatus`. |
| Date of the declaration | `statementDate` | the same | As BODS | 22 January 2024, when the federal register opened, to 19 August 2026 in the bulk file. |

## Declarations without an individual

| Register content | Served as | BODS v0.4 field | Fit | Notes |
|---|---|---|---|---|
| No individual has significant control (`NO_INDIVIDUALS`) | entity `unspecifiedEntityDetails.reason: noBeneficialOwners` | relationship with `interestedParty: {reason: "noBeneficialOwners"}` | Moved | 32,551 corporations. |
| Unable to identify (`NONE_IDENTIFIABLE`) | entity `unspecifiedEntityDetails.reason: subjectUnableToConfirmOrIdentifyBeneficialOwner` | the same reason on a relationship's `interestedParty` | Moved | 3,962. |
| Exempt (`PUBLIC_CORP`, `REPORTING_ISSUER`, `CROWN_CORP`) | entity `unspecifiedEntityDetails.reason: subjectExemptFromDisclosure` | the same reason on a relationship's `interestedParty`; `publicListing` for the first two | Moved | 5,419. The register's code is in `description`. |
| Nothing filed | no `controlStatements` | none | Not published | A corporation that has not filed and one outside the regime look the same. |

## Publication and provenance

| Register content | Served as | BODS v0.4 field | Fit | Notes |
|---|---|---|---|---|
| Who declared it | not served | `source.type: selfDeclaration`, `source.assertedBy` | Not published | |
| Publisher, version, licence | not served | `publicationDetails` | Not published | The schema requires `publicationDetails` only when it is present; BODS expects it. No licence is stated anywhere in the API. |
| Change over time | new `statementId` and `statementDate`, same `recordId` | `recordStatus` (`new`, `updated`, `closed`) | Not published | Earlier statements are not served in the current array. |
| Filing that changed the ISC information | `filingHistory[]` record type `individuals_with_significant_control_change` | `annotations[]` or `source.url` | Outside the statements | Defined in the specification; none was returned in the records sampled. |

## What a consumer has to do to read it as BODS 0.4

1. Replace each `subject` and `interestedParty` object with the string in its `description`.
2. Add `country.name` from `country.code` on each person address.
3. For each entity statement with `unspecifiedEntityDetails`, add a relationship statement whose `subject` is the corporation and whose `interestedParty` carries that reason, and remove it from the entity.
4. Fill the entity statement from the corporation record: name, jurisdiction, addresses, the BN as a second identifier.
5. Add `publicationDetails` and a `source` of type `officialRegister` and `selfDeclaration` on the consumer's own authority, and say so.

Steps 1 and 2 are enough to pass the 0.4 schema and lib-cove-bods' additional checks.

## Sources

- Corporations Canada, Federal Corporation API documentation and OpenAPI description 1.0.0 (read 17 December 2026): https://api.ised-isde.canada.ca/en/docs?api=corporation
- Canada Business Corporations Act, R.S.C. 1985, c. C-44: https://laws-lois.justice.gc.ca/eng/acts/C-44/
- BODS 0.4.0: https://standard.openownership.org/en/0.4.0/

By Stephen Abbott Pugh, 17 December 2026. Accompanies the Medium post *[Canada has chosen the Beneficial Ownership Data Standard for its federal register](https://stephenabbottpugh.medium.com/canada-has-chosen-the-beneficial-ownership-data-standard-for-its-federal-register-ccd717995076)*. Corrections welcome.
