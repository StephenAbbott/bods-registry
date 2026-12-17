---
name: "Corporations Canada Federal Corporation API (Individuals with Significant Control)"
slug: "corporations-canada-isc"
type: "national-register"
organisation: "Corporations Canada (Innovation, Science and Economic Development Canada)"
organisation_url: "https://ised-isde.canada.ca/site/corporations-canada/en"
jurisdictions: ["CA"]
bods_versions: ["0.4"]
roles: ["publish"]
status: "live"
since: "2026-11"
data_url: "https://api.ised-isde.canada.ca/en/docs?api=corporation"
repository_url: ""
extensions: []
upstream_issues:
  - "https://github.com/openownership/data-standard/issues/389"
learnings:
  - "2026-12-17-no-owner-declarations-placed-on-the-subject-entity.md"
  - "2026-12-17-record-references-written-as-objects.md"
author_relationship: "third-party"
last_reviewed: "2026-12-17"
---

## Summary

Corporations Canada's Federal Corporation API, released in November 2026, serves the federal register of individuals with significant control (ISC) as BODS v0.4 statements. Each corporation record has a `controlStatements` array of entity, person and relationship statements, and the API's OpenAPI description embeds the BODS 0.4 schema whole. As tested on 17 December 2026 the statements are close to valid BODS 0.4 and two repeated differences stop most of them passing the schema.

## How BODS is used

- **Where.** `GET /api/v1/corporations/{id}?include=isc`, the list endpoint with the same `include`, and the `expanded` bulk file (GZIP JSON Lines, one corporation per line). The statements sit inside a larger, non-BODS corporation record that holds the name, status, legislation, registered office, directors and filings.
- **Schema.** The OpenAPI description (version 1.0.0) has 16 `Bods*` components. They are the BODS 0.4.0 schema with titles and descriptions unchanged and every codelist complete. Two things differ from the published schema: the conditional rules (`if`/`then`) are empty, and fields BODS allows as a date or a date-time accept a date only.
- **Statements.** For a corporation that names individuals, the array holds one entity statement for the corporation, then a person statement and a relationship statement for each individual. In the `expanded` bulk file of 1,560,229 corporations, 589,668 name individuals, 41,945 carry a declaration and no individual, and 928,616 have no control statements (the ISC regime applies to corporations under the Canada Business Corporations Act).
- **Entity statements** carry `entityType.type` `legalEntity` and one identifier with scheme `CA-CC` (the corporation number). The name, jurisdiction, founding date and address are in the non-BODS part of the record.
- **Person statements** carry `personType`, one `fullName` and one address of type `residence` or `service`.
- **Relationship statements** carry interests of type `shareholding` or `otherInfluenceOrControl`, with `directOrIndirect`, `beneficialOwnershipOrControl`, a `startDate`, and for shareholdings a `share` given as a `minimum` and `maximum` band (25–50, 51–75, 76–100, and less often 0–24 and 0–100). Every interested party is a person.
- **Identifiers.** `statementId` is a UUID and was the same on repeated requests and between the API and the bulk file. `recordId` is the corporation number for an entity and a UUID for a person or relationship. `declarationSubject` is the corporation number. A new declaration brings a new `statementId` and `statementDate` under the same `recordId`.
- **Missing owners.** Three states are published with BODS `unspecifiedReason` codes: `noBeneficialOwners`, `subjectUnableToConfirmOrIdentifyBeneficialOwner` and `subjectExemptFromDisclosure`. An individual whose details are withheld is a person statement of type `anonymousPerson` with reason `interestedPartyExemptFromDisclosure`.

## What was extended or adapted

No fields are added to BODS. The differences from the 0.4 schema, on the data served on 17 December 2026:

- **References are objects.** A relationship's `subject` and `interestedParty` are `{"description": "<recordId>"}`. BODS 0.4 takes the `recordId` as a string, and reads an object as an unspecified party, which needs a `reason`. All 746,979 relationship statements in the bulk file fail the schema on this. Every reference resolves to a statement earlier in the same array. See [the learning](../learnings/2026-12-17-record-references-written-as-objects.md).
- **Country without a name.** A person's address has `country: {"code": "CA"}`. BODS 0.4 requires `name`. This fails 746,979 person statements.
- **81 anonymous person statements have no `recordId`.**
- **Declarations sit on the entity.** The no-owner, cannot-identify and exempt states are in `unspecifiedEntityDetails` on the corporation's own entity statement, with the register's code (`NO_INDIVIDUALS`, `NONE_IDENTIFIABLE`, `PUBLIC_CORP`, `REPORTING_ISSUER`, `CROWN_CORP`) in `description`. BODS 0.4 puts them on a relationship whose interested party is unspecified. See [the learning](../learnings/2026-12-17-no-owner-declarations-placed-on-the-subject-entity.md).
- **`details` holds a code.** On a shareholding, `details` is `INDIVIDUALLY`, `JOINTLY`, `IN_CONCERT` or `UNKNOWN`.
- **Not used:** `publicationDetails`, `source`, `annotations`, `declaration`, `recordStatus`, `componentRecords`. An interest with an `endDate` stays in the current array.

With the first two differences corrected, a sample of 611 statements from 200 corporations passed the BODS 0.4 schema and lib-cove-bods' additional checks.

## What could not be modelled

Nothing in the public documentation says what Corporations Canada could not express. From the data:

- How a holding is held (individually, jointly, in concert) has no BODS field and is in `details`. Compare [concert holdings reported as one band](../learnings/2026-11-30-concert-holdings-reported-as-one-band.md).
- A person has no identifier that is shared between corporations: each person `recordId` appears under one corporation.
- An indirect interest is marked `indirect` and the intermediaries are not given.

## Learnings for the standard

- [No-owner declarations placed on the subject's entity statement](../learnings/2026-12-17-no-owner-declarations-placed-on-the-subject-entity.md)
- [Record references written as objects](../learnings/2026-12-17-record-references-written-as-objects.md)
- The crosswalk from the federal ISC register to BODS is in [crosswalks/canada-isc-bods](../crosswalks/canada-isc-bods/README.md).

## Sources

- Corporations Canada, Federal Corporation API documentation (read 17 December 2026): https://api.ised-isde.canada.ca/en/docs?api=corporation
- Corporations Canada, OpenAPI description, version 1.0.0 (read 17 December 2026): https://api.ised-isde.canada.ca/swagger/spec/corporation-en.json
- Federal Corporation API, `expanded` bulk dataset and single records, retrieved and validated 17 December 2026 against the BODS 0.4.0 schema: https://apigateway-passerelledapi.ised-isde.canada.ca/cc/api/v1/bulk/corporations/expanded/data (user key required)
- BODS 0.4.0 schema: https://github.com/openownership/data-standard/tree/0.4.0/schema
- Lionel J. Perez, "Federal beneficial ownership register at scale: How new API changes compliance", Law360 Canada, 16 December 2026: https://www.law360.ca/ca/articles/2567879
- Stephen Abbott Pugh, "Canada has chosen the Beneficial Ownership Data Standard for its federal register" — https://stephenabbottpugh.medium.com/canada-has-chosen-the-beneficial-ownership-data-standard-for-its-federal-register-ccd717995076 (2026-12)
