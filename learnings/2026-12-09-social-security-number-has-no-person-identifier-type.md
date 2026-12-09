---
title: "BODS person identifier types cannot record a US Social Security number as one, or tell it apart from an ITIN"
date: "2026-12-09"
area: "guidance"
source: []
bods_versions: ["0.4"]
upstream_issues:
  - "https://github.com/openownership/data-standard/issues/131"
status: "needs-issue"
summary: "FinCEN's proposed CDD rule makes the Social Security number the identifier for a US beneficial owner and excludes the ITIN; BODS allows only {JURISDICTION}-PASSPORT, -TAXID or -IDCARD for people, so an SSN can only be written as USA-TAXID, the same scheme an ITIN would take."
---

## What was observed

FinCEN's proposed change to the US Customer Due Diligence rule (docket FINCEN-2026-0298, 31 CFR 1010.230) fixes one identification number per beneficial owner. For a US person it is the Social Security number (SSN). For anyone else it is an SSN, a passport number and country of issuance, an alien identification card number, or the number of another government-issued photo ID that shows nationality or residence. An Individual Taxpayer Identification Number (ITIN) is expressly not accepted.

BODS v0.4 identifier guidance gives a person identifier the scheme `{JURISDICTION}-{TYPE}`, where TYPE is one of `PASSPORT`, `TAXID` or `IDCARD`. An SSN is used as a taxpayer identification number, so `USA-TAXID` is the only home for it. An ITIN is also a US taxpayer identification number and would take the same scheme. The guidance leaves TAXID "to be included here in future" for each jurisdiction.

## Why it matters for the standard

A rule that accepts one US tax number and refuses another cannot be checked against BODS data that writes both as `USA-TAXID`. A receiving system would have to inspect the number's format to know which it holds. The three types were chosen as a starting set, and #131 already asks whether that breakdown is sufficient as publishers adopt it. This is a concrete case: a national regime that names its identifier by document, not by function.

The SSN, like the other numbers here, is not suitable for open publication. The case is about BODS used to exchange data between obliged entities or with authorities, which #131 names as a use case.

## Suggested change

1. **Guidance.** Under TAXID, say how to write a US SSN and an ITIN, and whether `schemeName` should name the number (for example "Social Security number") so the two can be told apart.
2. **Or a list.** Take this as evidence for #131's model closer to the entity identifier lists, where each national person identifier has its own scheme code.

## Evidence

- FinCEN proposed rule, Customer Due Diligence Requirements for Financial Institutions (12 Nov 2026) — https://home.treasury.gov/system/files/136/CDD_NPRM_11_12_2026_508FINAL.pdf
- Federal Register publication, 91 FR 74514, document 2026-23614 (19 Nov 2026) — https://www.federalregister.gov/d/2026-23614
- BODS v0.4 identifier guidance, person identifiers — https://standard.openownership.org/en/0.4.0/standard/modelling/identifiers.html
- #131, natural person identifiers — https://github.com/openownership/data-standard/issues/131
