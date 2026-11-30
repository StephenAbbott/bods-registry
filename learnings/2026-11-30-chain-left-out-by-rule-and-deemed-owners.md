---
title: "A chain left out by rule, and a manager deemed the owner by law, both need saying"
date: "2026-11-30"
area: "guidance"
source: []
bods_versions: ["0.4"]
upstream_issues:
  - "https://github.com/openownership/data-standard/issues/389"
  - "https://github.com/openownership/data-standard/issues/786"
status: "raised"
summary: "'Not required by the source's rules' is a reading the missing-information work should name, and the guidance should say how to flag a senior manager whom the law deems the beneficial owner."
---

## What was observed

Two Swiss rules that BODS cannot yet express clearly:

- TJPV Article 15(1) asks for the chain of control only with two or more intermediaries, a trust or fiduciary, or a sanctioned owner. One-intermediary chains arrive as indirect relationships with no components.
- TJPG Article 4(2) deems the most senior manager the beneficial owner when no one meets the test. TJPV Article 21 also reports a senior manager, when owners could not be identified, as the person obliged to provide information, not as an owner.

## Why it matters for the standard

Without guidance, "not required" reads as "unknown", and both senior managers get the same `beneficialOwnershipOrControl`. This extends the "not stated" learning to a fourth reading.

## Suggested change

Add "not required by the source's rules" to the #389 typology; document `true` for a person deemed the owner by law and omission (or `false`) otherwise.

## Evidence

- TJPG, SR 955.3, Art 4(2) — https://www.fedlex.admin.ch/eli/cc/2026/323/en
- TJPV, SR 955.31, Arts 15(1), 20 and 21 — https://www.fedlex.admin.ch/eli/cc/2026/364/de
- Explanatory report, example 3.1 (p. 89)
- learnings/2026-11-10-beneficial-ownership-flag-needs-a-not-stated-state.md
