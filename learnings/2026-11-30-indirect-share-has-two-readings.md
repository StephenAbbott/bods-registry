---
title: "share on an indirect relationship has two readings, and registers use both"
date: "2026-11-30"
area: "documentation"
source: []
bods_versions: ["0.4"]
upstream_issues:
  - "https://github.com/openownership/data-standard/issues/785"
status: "raised"
summary: "The documentation should say that share on an indirect relationship measures what the source defines, and how a publisher states whether it is a look-through product or the holding entering the company."
---

## What was observed

TJPV Article 13(3) reports, for indirect control, the holding that enters the reporting entity. In example 3.1 of the explanatory report a person with a look-through 18% (60% × 30%) is reported at 30%.

## Why it matters for the standard

Consumers who read every indirect `share` as look-through will overstate Swiss figures and add figures that measure different things. Republishers that roll up indirect ownership face the same choice (see the republisher roll-up learning).

## Suggested change

A sentence in the schema reference and a section on the indirect ownership page showing both readings and how to state which one applies.

## Evidence

- TJPV, SR 955.31, Art 13(3) — https://www.fedlex.admin.ch/eli/cc/2026/364/de
- Explanatory report on the TJPV, June 2026, annex example 3.1 (p. 89)
- learnings/2026-11-10-republisher-rollup-of-indirect-ownership.md
