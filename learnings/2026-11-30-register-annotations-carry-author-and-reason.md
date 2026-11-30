---
title: "Register annotations carry an author, a status and a reason code"
date: "2026-11-30"
area: "schema"
source: []
bods_versions: ["0.4"]
upstream_issues:
  - "https://github.com/openownership/data-standard/issues/638"
status: "observed"
summary: "Switzerland's register annotations, from discrepancy reports or the register's own findings, carry an author, dates, a status and a reason from a closed list; BODS annotations have a motivation but none of these, so a register publishing them in BODS would lose most of it."
---

## What was observed

TJPV Article 55 sets what a discrepancy report contains: date, author, the entity, the disputed entry and one or more reasons from a closed list (an owner left out, a person listed who is not an owner, a fallback manager reported when owners are known, ...). Article 61 says the register's annotation records the author, report date, entry date, number, status and last status change, and the reason.

## Why it matters for the standard

BODS annotations have `motivation`, `description`, `statementPointerTarget`, `creationDate` and `createdBy`. There is no status, no reason code and no annotation identifier. A register exchanging annotations in BODS would put most of this into free text.

## Suggested change

None yet. Observed for when the motivations codelist (#638) or annotations are next revisited. Not raised as an issue.

## Evidence

- TJPV, SR 955.31, Arts 55 and 61 — https://www.fedlex.admin.ch/eli/cc/2026/364/de
