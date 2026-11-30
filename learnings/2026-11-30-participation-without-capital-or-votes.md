---
title: "Some registers report control 'by participation' without saying capital or votes"
date: "2026-11-30"
area: "codelist"
source: []
bods_versions: ["0.4"]
upstream_issues:
  - "https://github.com/openownership/data-standard/issues/466"
  - "https://github.com/openownership/data-standard/issues/327"
status: "raised"
summary: "A publisher mapping a 'participation' must choose shareholding or votingRights without a basis; the interest model needs a generic participation, or a documented way to say the basis is unknown."
---

## What was observed

TJPV Articles 12 and 13 ask whether control is by participation and at which band, not whether it is capital or votes. Example 1.2 has one person with 90% of capital and 50% of votes and another with 10% and 50%; both report a participation.

## Why it matters for the standard

Mapping to `shareholding` or `votingRights` invents a fact. Consumers that sum shareholdings will be wrong either way.

## Suggested change

In the interest model work (#466): a generic participation interest, or guidance to use `shareholding` with a note that the basis is not stated.

## Evidence

- TJPV, SR 955.31, Arts 12 and 13 — https://www.fedlex.admin.ch/eli/cc/2026/364/de
- Explanatory report on the TJPV, June 2026, annex example 1.2 (p. 79)
