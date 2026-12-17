---
title: "A national register put its no-owner declarations on the subject's entity statement"
date: "2026-12-17"
area: "guidance"
source: ["corporations-canada-isc"]
bods_versions: ["0.4"]
upstream_issues:
  - "https://github.com/openownership/data-standard/issues/389"
status: "observed"
summary: "The schema lets unspecifiedEntityDetails sit on any entity statement, so a publisher used it on the declaring company to say it has no beneficial owners; the reference should say where a subject-level declaration belongs."
---

## What was observed

Corporations Canada's Federal Corporation API publishes three declarations a corporation can make in place of naming individuals with significant control: that there are none, that it cannot identify them, and that it is exempt. Each uses the right BODS 0.4 `unspecifiedReason` code. The code is placed in `unspecifiedEntityDetails` on the corporation's own entity statement, whose `entityType.type` is `legalEntity`:

```json
{"recordType": "entity", "recordId": "358185",
 "recordDetails": {"isComponent": false, "entityType": {"type": "legalEntity"},
  "unspecifiedEntityDetails": {"reason": "noBeneficialOwners", "description": "NO_INDIVIDUALS"},
  "identifiers": [{"id": "358185", "scheme": "CA-CC"}]}}
```

41,945 corporations in the `expanded` bulk file read on 17 December 2026 carry a declaration this way: `noBeneficialOwners` 32,551, `subjectUnableToConfirmOrIdentifyBeneficialOwner` 3,962, `subjectExemptFromDisclosure` 5,419, and 13 with no reason. No relationship statement accompanies them. All of these entity statements pass the 0.4 schema.

## Why it matters for the standard

In BODS 0.4, `unspecifiedEntityDetails` explains why an entity is anonymous or unknown, and a missing owner is said on a relationship statement whose `interestedParty` is an unspecified record. The schema does not tie `unspecifiedEntityDetails` to the `anonymousEntity` and `unknownEntity` types, and four of the seven reasons begin with "subject" or describe the subject. A reader of the schema alone can fairly conclude that a subject-level declaration goes on the subject. Data built that way validates, and a consumer that looks for unspecified interested parties finds no declaration at all.

## Suggested change

In the #389 guidance and the schema reference, state that reasons about the subject's beneficial owners are given on a relationship statement, with a worked example for each of "none", "cannot identify" and "exempt". Consider a rule in the schema, or an additional check in lib-cove-bods, that `unspecifiedEntityDetails` is present only where `entityType.type` is `anonymousEntity` or `unknownEntity`.

## Evidence

- Federal Corporation API, single record for corporation 358185 with `include=isc` and the `expanded` bulk dataset — https://api.ised-isde.canada.ca/en/docs?api=corporation (retrieved 2026-12-17; user key required)
- BODS 0.4.0 entity record schema, `unspecifiedEntityDetails` — https://github.com/openownership/data-standard/blob/0.4.0/schema/entity-record.json
