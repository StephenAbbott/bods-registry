---
title: "BODS has no address type for a military post box or another person's address given instead of a residential address"
date: "2026-12-09"
area: "codelist"
source: []
bods_versions: ["0.4"]
upstream_issues:
  - "https://github.com/openownership/data-standard/issues/166"
  - "https://github.com/openownership/data-standard/issues/725"
status: "needs-issue"
summary: "FinCEN's proposed CDD rule lets a beneficial owner give an APO/FPO box or a next of kin's or contact's address in place of a residential or business address; the addressType codelist can only call either `service` or `alternative`, and `alternative` is not valid when no other address is given."
---

## What was observed

FinCEN's proposed change to the US Customer Due Diligence rule (docket FINCEN-2026-0298, 31 CFR 1010.230) moves the beneficial owner data list from the optional Appendix A into the rule text. The address it asks for is a residential or business address. A person who has neither may give an Army Post Office or Fleet Post Office (APO/FPO) box number, or the residential or business address of a next of kin or another contact person.

Mapped to a BODS v0.4 person statement, neither fits the `addressType` codelist:

- **An APO/FPO box** is closest to `service` ("an address which can be used as an alternative to a residential address for the purpose of receiving post"). That loses the fact that it is a military postal address and not a place the person can be found. #166 already notes that `service` is a UK concept.
- **A next of kin's or contact's address** is not the person's address at all. `alternative` is the nearest code, but the normative rule says an `alternative` address needs another address beside it, and under the proposed rule it is given *instead of* the person's own. Nothing can say whose address it is.

## Why it matters for the standard

These addresses do not describe ownership, but they are part of the identity data a US bank must collect and that BODS would carry if it were used to exchange that data. A consumer that treats every person address as a place where the person lives or can be served would draw the wrong conclusion from both. The same pressure shows in #725, which asks whether `alternative` should become `other` with fewer constraints.

## Suggested change

Either of these, smallest first:

1. **Guidance only.** Say in the address guidance which code to use for a forces post box and for an address that belongs to someone else, and that the `details` or an annotation should say so. This would also settle the #725 constraint for the case where no primary address exists.
2. **Codelist.** Consider a code for an address that belongs to a contact person rather than the subject, as part of the #166 / #725 rework of the codelist.

## Evidence

- FinCEN proposed rule, Customer Due Diligence Requirements for Financial Institutions (12 Nov 2026) — https://home.treasury.gov/system/files/136/CDD_NPRM_11_12_2026_508FINAL.pdf
- Federal Register publication, 91 FR 74514, document 2026-23614 (19 Nov 2026) — https://www.federalregister.gov/d/2026-23614
- BODS v0.4 addressType codelist — https://standard.openownership.org/en/0.4.0/standard/reference.html#addresstype
- #166, the `service` code — https://github.com/openownership/data-standard/issues/166
- #725, the `alternative` code — https://github.com/openownership/data-standard/issues/725
