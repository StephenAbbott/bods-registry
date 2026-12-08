---
name: "OECD-UNSD Multinational Enterprise Information Platform (MEIP) Global Register in BODS"
slug: "oecd-unsd-meip"
type: "data-publisher"
organisation: "OECD and the United Nations Statistics Division (UNSD)"
organisation_url: "https://www.oecd.org/en/data/dashboards/oecd-unsd-multinational-enterprise-information-platform.html"
jurisdictions: ["global"]
bods_versions: ["0.4"]
roles: ["publish"]
status: "live"
since: "2026-09"
data_url: "https://www.oecd.org/content/dam/oecd/en/data/dashboards/oecd-unsd-multinational-enterprise-information-platform/oecd-unsd-meip-bods.zip"
repository_url: ""
extensions: []
upstream_issues:
  - "https://github.com/openownership/data-standard/issues/728"
  - "https://github.com/openownership/data-standard/issues/466"
learnings:
  - "2026-11-10-statementid-equal-to-recordid-hides-reference-bugs.md"
  - "2026-12-08-group-register-declares-its-network-from-the-head-down.md"
  - "2026-12-08-group-membership-without-a-known-path.md"
author_relationship: "third-party"
last_reviewed: "2026-12-08"
---

## Summary

The OECD and the UN Statistics Division maintain the Multinational Enterprise Information Platform (MEIP). Its Global Register lists the 500 largest listed multinational enterprise groups and the affiliates each one controls. In September 2026 the OECD began publishing the register of 31 December 2024 in BODS v0.4, as a zip file linked from the MEIP page beside the existing spreadsheet. It is an original publication by an intergovernmental statistical body, and it records corporate group membership, not beneficial ownership: there are no natural persons, shares or dates.

## How BODS is used

The file is BODS v0.4 JSON Lines (`meip_bods.jsonl` inside the zip), one statement per line. A reproducible profile of it is in the `bods-analysis` repository:

- **252,816 statements**: 126,658 entity statements (the 500 group heads, plus affiliates) and 126,158 relationship statements. Every entity is a `registeredEntity`, and every statement has `recordStatus: "new"`. The file is a single snapshot, with no change history.
- **One relationship per affiliate, to its group head.** Every relationship's `interestedParty` is the group head. All 126,158 relationships carry one interest, of type `unknownInterest` with `directOrIndirect: "unknown"`, and no share or dates. The OECD's own Known, Partial or Unknown hierarchy classification goes in the interest's free-text `details`.
- **Identifiers.** `statementId` is a hash and `recordId` takes the form `meip-entity-N`, so the two differ on every statement. LEIs carry the `XI-LEI` scheme. OpenCorporates, Refinitiv PermID, S&P Capital IQ and DUNL identifiers are given with a `schemeName` and no `scheme` code.
- **Declarations.** Every statement about a group, the affiliates' own entity statements included, carries the group head's `recordId` as its `declarationSubject`. The file declares 500 networks, one per group, each with the head as its subject.
- **Publication details.** Each statement names the OECD as publisher, with `bodsVersion: "0.4"` and a `publicationDate` and `statementDate` of 31 December 2024, the register's vintage. There is no `license` field. The reuse terms are the OECD's general terms, stated on the website.
- **Ordering.** Each group's head entity statement comes before the statements that reference it, so the file can be read in a single pass.

The register itself is built from many kinds of evidence (annual reports, GLEIF, business registers, websites, certificates and name matching), and "control" means more than 50% of voting power, the foreign direct investment definition. The OECD's working paper describes the method.

## What was extended or adapted

No fields beyond the core schema have been observed. The adaptations are choices within the schema:

- **Group membership as `unknownInterest`.** The register says an affiliate is controlled within a group, but usually not through which companies. Every edge therefore runs straight to the head with the most general interest type.
- **`declarationSubject` names the group head**, not the statement's own entity, so a network is declared from the top down. See [the learning](../learnings/2026-12-08-group-register-declares-its-network-from-the-head-down.md).
- **Duplicate membership kept.** 113 LEIs appear as affiliates in two different groups, each as its own entity record with its own relationship.

## What could not be modelled

- **The known part of the chain.** The spreadsheet edition has a "Parent of Subsidiary" column naming an affiliate's immediate parent for about 15% of affiliates, and a group's chains run up to nine layers deep. The BODS edition carries none of these intermediate edges, only the edge to the head. See [the learning](../learnings/2026-12-08-group-membership-without-a-known-path.md).
- **Why a membership is known.** 84% of rows (106,404 of 126,658) are classified "Unknown": the affiliate was placed in the group through non-ownership evidence. BODS has no structured place for that distinction, so it travels only as text in `details`.
- **Subdivision jurisdictions.** The spreadsheet carries ISO 3166-2 subdivisions in its address data. The BODS edition gives jurisdictions at country level only.

## Learnings for the standard

- This was the first BODS dataset OpenCheck consumed in which `statementId` and `recordId` differ. It exposed consumers that joined relationships on the wrong id. See [the learning](../learnings/2026-11-10-statementid-equal-to-recordid-hides-reference-bugs.md).
- A group register declares its network from the head down, which the declarations model does not describe. See [the learning](../learnings/2026-12-08-group-register-declares-its-network-from-the-head-down.md); related to [#728](https://github.com/openownership/data-standard/issues/728).
- BODS cannot say "member of this group, path unknown" apart from "path known", and the known path was left out. See [the learning](../learnings/2026-12-08-group-membership-without-a-known-path.md); feeds [#466](https://github.com/openownership/data-standard/issues/466).
- Testing the 15,678 UK affiliates against the UK's register of people with significant control showed how much an open register adds when rows carry register identifiers. 96% of the UK rows had a company number through their OpenCorporates identifier. Of the 10,459 "Unknown" UK affiliates that existed on 31 December 2024, the register's chains linked 9,589 (91.7%) to their group and 7,244 (69.3%) to the head the register records.

## Sources

- OECD-UNSD Multinational Enterprise Information Platform, dashboard page with the Global Register downloads — https://www.oecd.org/en/data/dashboards/oecd-unsd-multinational-enterprise-information-platform.html (accessed 2026-12-08)
- BODS edition of the Global Register, 31 December 2024 — https://www.oecd.org/content/dam/oecd/en/data/dashboards/oecd-unsd-multinational-enterprise-information-platform/oecd-unsd-meip-bods.zip (published 2026-09)
- Pilgrim, G. & Ang, D. (2024), *The OECD-UNSD Multinational Enterprise Information Platform*, OECD Statistics Working Paper No. 120 — https://www.oecd.org/content/dam/oecd/en/publications/reports/2024/02/the-oecd-unsd-multinational-enterprise-information-platform_a647252f/b7d90a06-en.pdf (2024-02)
- OECD blog, "MNE-thing is possible" — https://www.oecd.org/en/blogs/2026/03/MNE-thing-is-possible-New-OECD-UNSD-data-release-strengthens-open-evidence-on-multinational-enterprises.html (2026-03)
- Profile of the BODS file (statement counts, interest types, interested parties) — https://github.com/StephenAbbott/bods-analysis/blob/main/meip-global/results/bods_profile.json (2026-10)
- Hierarchy classification counts from the spreadsheet edition — https://github.com/StephenAbbott/bods-analysis/blob/main/meip-global/results/summary.json (2026-10)
- UK PSC comparison, method and headline — https://github.com/StephenAbbott/bods-analysis/tree/main/meip-uk-psc (2026-10)
- Stephen Abbott Pugh, "Ownership data on the world's largest corporate groups in Beneficial Ownership Data Standard format" — https://stephenabbottpugh.medium.com/ownership-data-on-the-worlds-largest-corporate-groups-in-beneficial-ownership-data-standard-format-db43210ff2d8 (2026-09)
- Stephen Abbott Pugh, "What the OECD's register of the world's 500 largest corporate groups tells us about who owns what" — https://stephenabbottpugh.medium.com/what-the-oecds-register-of-the-world-s-500-largest-corporate-groups-tells-us-about-who-owns-what-659397545db5 (2026-10)
- Stephen Abbott Pugh, "What an open ownership register adds: testing the UK PSC register against the OECD's global register" — https://stephenabbottpugh.medium.com/what-an-open-ownership-register-adds-testing-the-uk-psc-register-against-the-oecds-global-register-b3e7374e3bbe (2026-10)
- OpenCheck source documentation for `meip` (113 LEIs in two groups; hierarchy classification on the relationship) — https://github.com/StephenAbbott/opencheck/blob/main/docs/sources.md (accessed 2026-12-08)
