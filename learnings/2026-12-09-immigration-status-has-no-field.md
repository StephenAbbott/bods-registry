---
title: "BODS has no field for a person's immigration status or work authorisation"
date: "2026-12-09"
area: "schema"
source: []
bods_versions: ["0.4"]
upstream_issues: []
status: "needs-issue"
summary: "FinCEN's proposed CDD rule names immigration status and work authorisation as information a bank may collect about a beneficial owner where risk warrants it; a BODS person statement records nationalities only, so neither can be carried, and the standard should say whether it is in scope."
---

## What was observed

FinCEN's proposed change to the US Customer Due Diligence rule (docket FINCEN-2026-0298, 31 CFR 1010.230) sets a minimum data list for each beneficial owner: name, date of birth, address and one identification number. It adds that a bank "may" collect more where risk warrants it, and names a beneficial owner's immigration status and work authorisation as examples.

A BODS v0.4 person statement has `nationalities` and a `residence` address type, and nothing for the person's lawful status in a country. The EU goes further in the same direction: the AMLR treats nationality, statelessness and refugee status as identity facts about a beneficial owner.

## Why it matters for the standard

Neither status describes ownership or control, and both are sensitive personal data. That is a reason to decide the question, not to leave it. Without a statement from the standard, a publisher exchanging CDD data in BODS will put the status in `details`, an annotation or an ad hoc extension field, and each receiver will read it differently.

## Suggested change

Decide scope first. If immigration and residence status are outside BODS, say so in the person statement documentation and point to the extension registry as the place for a shared extension. If they are in scope, consider them together with the EU's statelessness and refugee status, so that one field covers a person's status in a country.

## Evidence

- FinCEN proposed rule, Customer Due Diligence Requirements for Financial Institutions (12 Nov 2026) — https://home.treasury.gov/system/files/136/CDD_NPRM_11_12_2026_508FINAL.pdf
- Federal Register publication, 91 FR 74514, document 2026-23614 (19 Nov 2026) — https://www.federalregister.gov/d/2026-23614
- Regulation (EU) 2024/1624 (AMLR) — https://eur-lex.europa.eu/eli/reg/2024/1624/oj
- BODS v0.4 person record — https://standard.openownership.org/en/0.4.0/standard/reference.html#person-record
