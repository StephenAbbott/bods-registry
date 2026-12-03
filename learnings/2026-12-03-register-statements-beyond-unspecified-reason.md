---
title: "Registers publish statements about a declaration that unspecifiedReason cannot carry"
date: "2026-12-03"
area: "codelist"
source: ["kyckr"]
bods_versions: ["0.4"]
upstream_issues:
  - "https://github.com/openownership/data-standard/issues/389"
  - "https://github.com/openownership/data-standard/issues/366"
  - "https://github.com/openownership/data-standard/issues/253"
status: "observed"
summary: "A commercial republisher of EU beneficial ownership registers reuses all seven unspecifiedReason codes and needs six more for what registers state about a declaration (filed, missing, discrepancy, sanctions, details differ); the missing-information work in #389 should cover register statements and flags, not only reasons for an absent owner."
---

## What was observed

Kyckr's beneficial ownership profile, released in November 2026 for France, Denmark and Finland, returns a `registerStatements` array. Each statement's normalised type is one of the seven BODS 0.4 `unspecifiedReason` codes (first letter capitalised) or one of six values that Kyckr labels "Kyckr extensions, beyond BODS v0.4":

| Value | Kyckr's description | Kind |
|---|---|---|
| `NotFiled` | No beneficial ownership declaration has been received by the register, although one is required | absence |
| `BeneficialOwnersDeclared` | The subject has declared its beneficial owners to the register | declaration |
| `BeneficialOwnerDiscrepancy` | The subject's beneficial ownership details contain a discrepancy, as recorded by the register, for example following a discrepancy report | register flag |
| `PersonSanctioned` | The register records that a person connected with the subject is on a financial sanctions list | register flag |
| `SubjectSanctioned` | The subject is on a financial sanctions list, as recorded by the register | register flag |
| `AuthorityDetailsDiffer` | The subject's beneficial ownership details differ from those held by the authorities, as recorded by the register | register flag |

The worked example shows Finnish register text, for example "Pakollinen ilmoitus puuttuu" (mandatory notification missing) normalised to `NotFiled`, and "There are deficiencies in the company's beneficial owner details" normalised to `BeneficialOwnerDiscrepancy`. A statement can be about the subject or linked to one named party. Statements can sit beside identified owners rather than replacing them.

## Why it matters for the standard

In BODS v0.4 `unspecifiedReason` explains why an owner is not named. It sits on an unspecified party, so it cannot accompany a named one. It also cannot say:

- that a declaration was filed;
- that a required declaration is missing, as distinct from "the subject was unable to confirm";
- that the register has flagged the declaration.

These are facts registers publish, and they matter for due diligence. A discrepancy flag on the record is exactly what the EU AML framework's discrepancy reporting produces. Without codes for them, a BODS republisher has to drop the facts or put them in free text. Different publishers will choose differently.

This is the second implementer to meet the problem. On #389, a comment of 18 November 2025 describes the same thing for Norway and Sweden, whose registers carry statuses such as "reported potentially incorrect" and "not obligated to register".

## Suggested change

In the missing-information work (#389), treat register statements as their own thing, separate from reasons for an unnamed owner. That could be:

- a codelist of declaration statuses (filed, required and missing, not required), and
- a codelist of register flags (discrepancy reported, details differ from another authority, sanctions noted),

each usable on the subject or on a named party, with the register's own words in `details`. The verification work (#366) is the natural home for the flags. `NotFiled` is the mirror image of the "not applicable" reason proposed in #253, and the two could be defined together.

## Evidence

- Kyckr, Retrieve ultimate beneficial ownership, "Statements from the register" (read 3 December 2026): https://developer.kyckr.com/documentation/features/retrieve-beneficial-ownership
- Kyckr OpenAPI description, `StatementType` (read 3 December 2026): https://developer.kyckr.com/openapi/bo_v2.yaml
- data-standard #389, comment of 18 November 2025 on Nordic register statuses: https://github.com/openownership/data-standard/issues/389#issuecomment-3548390966
- data-standard #366, verification of beneficial ownership information: https://github.com/openownership/data-standard/issues/366
- data-standard #253, a "not applicable" reason: https://github.com/openownership/data-standard/issues/253
