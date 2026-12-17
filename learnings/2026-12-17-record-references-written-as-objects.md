---
title: "A publisher wrote record references as objects, because subject and interestedParty accept a string or an object"
date: "2026-12-17"
area: "schema"
source: ["corporations-canada-isc"]
bods_versions: ["0.4"]
upstream_issues: []
status: "needs-issue"
summary: "subject and interestedParty take either a recordId string or an unspecified-record object; a first national publisher of 0.4 put the recordId in the object's description, which fails validation on every relationship statement."
---

## What was observed

In Corporations Canada's Federal Corporation API, every relationship statement names its parties like this:

```json
"subject": {"description": "18179271"},
"interestedParty": {"description": "<recordId of the person statement>"}
```

BODS 0.4 defines each of the two properties as `oneOf` a string (the `recordId` of the party's statement) or an unspecified record (an object that requires `reason`). The object above matches neither branch, so all 746,979 relationship statements in the bulk file read on 17 December 2026 fail the schema. Every `description` value is the `recordId` of a statement earlier in the same array; rewriting the object as that string makes the statements valid.

The API's own OpenAPI description carries the same `oneOf`, so the data does not match the publisher's specification either. The OpenAPI copy of the schema has its `if`/`then` rules emptied, which a JSON Schema to OpenAPI conversion can do, but this rule survived.

## Why it matters for the standard

The property that links statements is the one place where BODS 0.4 changes type depending on what is known. A generated data model (from OpenAPI or JSON Schema) often turns a string-or-object `oneOf` into a single object type, and `description` is the only free-text property the unspecified record has. The result is data that is structurally sound and fails wholesale, with a validator message ("is not valid under any of the given schemas") that does not point to the cause.

## Suggested change

Add to the reference for `subject` and `interestedParty` an explicit example of each form and a sentence that a `recordId` is never placed inside an object. Lib-cove-bods could give a named error when a party is an object without `reason` whose `description` matches a `recordId` in the package. For a later version, consider whether the two cases should be separate properties.

## Evidence

- Federal Corporation API, `expanded` bulk dataset and single records with `include=isc` — https://api.ised-isde.canada.ca/en/docs?api=corporation (retrieved 2026-12-17; user key required)
- Federal Corporation API OpenAPI description 1.0.0, `BodsRelationshipRecord` — https://api.ised-isde.canada.ca/swagger/spec/corporation-en.json (read 2026-12-17)
- BODS 0.4.0 relationship record schema — https://github.com/openownership/data-standard/blob/0.4.0/schema/relationship-record.json
