---
title: "Switzerland's transparency register content maps to BODS v0.4 with four documentation gaps and familiar EU gaps"
date: "2026-11-30"
area: "documentation"
source: []
bods_versions: ["0.4"]
upstream_issues:
  - "https://github.com/openownership/data-standard/issues/789"
  - "https://github.com/openownership/data-standard/issues/785"
  - "https://github.com/openownership/data-standard/issues/786"
  - "https://github.com/openownership/data-standard/issues/787"
  - "https://github.com/openownership/data-standard/issues/788"
status: "raised"
summary: "Of 60 Swiss requirements, 30 map directly, 14 with a convention, 12 have no field and 4 are register administration; the gaps are listed in the omnibus issue."
---

## What was observed

A crosswalk of the TJPG, the TJPV and the 13 worked examples against BODS v0.4. People, entities, trusts, fiduciaries, listed parents, exempt holders, bands and direct/indirect all fit. The data format itself is left to a later ordinance (TJPV Arts 41 and 48(2)).

## Why it matters for the standard

It shows the same gaps as the EU formats act (trust governing law, classes of beneficiaries, legal form, the declarant's role, why a foreign entity registers) plus three Swiss ones in the worked examples: indirect share semantics, concert bands, and participation without capital or votes.

## Suggested change

See the omnibus issue and the learnings dated 2026-11-30.

## Evidence

- [Crosswalk](../crosswalks/swiss-tjpg-bods/README.md) in this repository, first published as a gist: https://gist.github.com/StephenAbbott/49d654d4a7449b05a891a337db9050a4
- TJPG, SR 955.3 — https://www.fedlex.admin.ch/eli/cc/2026/323/en
- TJPV, SR 955.31 — https://www.fedlex.admin.ch/eli/cc/2026/364/de
- Omnibus issue — https://github.com/openownership/data-standard/issues/789
