---
title: "BODS cannot tell group membership with a known path from membership with no known path, so a group register publishes every affiliate as a flat unknownInterest edge"
date: "2026-12-08"
area: "guidance"
source: ["oecd-unsd-meip"]
bods_versions: ["0.4"]
upstream_issues:
  - "https://github.com/openownership/data-standard/issues/466"
  - "https://github.com/openownership/data-standard/issues/798"
status: "raised"
summary: "The OECD's MEIP register knows the immediate parent of about 15% of affiliates and classifies the rest Known, Partial or Unknown, but its BODS edition gives all 126,158 affiliates one unknownInterest, directOrIndirect unknown edge to the group head. Guidance should show how a group register publishes the known part of a chain, and how to state that membership rests on non-ownership evidence."
---

## What was observed

The OECD-UNSD MEIP Global Register places each affiliate in a group and classifies how it was placed:

- **Known**: linked to the head through parent links found in annual reports, GLEIF or business registers.
- **Partial**: some structure found, but not as far as the head.
- **Unknown**: placed in the group only through non-ownership evidence, such as websites, certificates, identifier networks or name matching.

84% of rows (106,404 of 126,658) are Unknown. The spreadsheet edition also names an affiliate's immediate parent in a "Parent of Subsidiary" column for about 15% of affiliates. Those links rebuild chains of up to nine layers.

The BODS edition publishes none of this as structure. All 126,158 relationships run from the affiliate straight to the group head, each with one interest of type `unknownInterest` and `directOrIndirect: "unknown"`. The classification survives only as text in the interest's `details`. A consumer reading the BODS edition alone cannot tell a Known affiliate from an Unknown one without parsing that text, and cannot draw any intermediate holding company.

## Why it matters for the standard

The OECD's choice is a reasonable reading of the standard as it stands. BODS describes how to represent a chain when every link is known. It also describes how to represent an indirect interest whose path is not given. It does not describe the mixed case a group register is in, where some links are known and the rest of the membership is asserted from other evidence. Without that, the safe choice is the flattest one, and the most valuable part of the source (the known chains) is left behind.

The basis for the membership matters to consumers as well. "Controlled within this group, path unknown" is a different claim from "controlled within this group, path found in filings". Both are different again from a shareholding. Interest types describe what an interest is, not how the publisher knows of it, so the distinction has nowhere to go but free text. This bears on the interest modelling discussion in [#466](https://github.com/openownership/data-standard/issues/466).

Testing the UK part of the register against the UK's register of people with significant control showed how much path the flat edges hide. Of the 10,459 Unknown UK affiliates that existed at the register's date, the register's chains linked 91.7% to their group. Across all the UK affiliates that existed on that date, 2,494 reached the head through four or more layers.

## Suggested change

1. **A worked example in the modelling guidance for a group register.** Publish the immediate-parent relationship where it is known, with `directOrIndirect: "direct"`. Publish the affiliate-to-head relationship as `indirect` where the path is known only in part. Use `unknown` only where nothing is known, and make the head relationship a primary relationship with the known links as components where the whole chain is known.
2. **A way to say what a relationship rests on.** This could be guidance that the basis goes in an annotation with a stated pattern, or a structured field considered under #466. Either way, "membership established by non-ownership evidence" should be readable without parsing `details`.

Raised upstream as [#798](https://github.com/openownership/data-standard/issues/798) on 20 December 2026.

## Evidence

- OECD-UNSD MEIP BODS edition — https://www.oecd.org/content/dam/oecd/en/data/dashboards/oecd-unsd-multinational-enterprise-information-platform/oecd-unsd-meip-bods.zip (published 2026-09)
- Profile of the file: 126,158 relationships, all unknownInterest / unknown, all to the head — https://github.com/StephenAbbott/bods-analysis/blob/main/meip-global/results/bods_profile.json (2026-10)
- Hierarchy counts from the spreadsheet edition — https://github.com/StephenAbbott/bods-analysis/blob/main/meip-global/results/summary.json (2026-10)
- Pilgrim, G. & Ang, D. (2024), *The OECD-UNSD Multinational Enterprise Information Platform*, OECD Statistics Working Paper No. 120 (definitions of Known, Partial and Unknown) — https://www.oecd.org/content/dam/oecd/en/publications/reports/2024/02/the-oecd-unsd-multinational-enterprise-information-platform_a647252f/b7d90a06-en.pdf (2024-02)
- Stephen Abbott Pugh, "What the OECD's register of the world's 500 largest corporate groups tells us about who owns what" — https://stephenabbottpugh.medium.com/what-the-oecds-register-of-the-world-s-500-largest-corporate-groups-tells-us-about-who-owns-what-659397545db5 (2026-10)
- UK PSC comparison — https://github.com/StephenAbbott/bods-analysis/tree/main/meip-uk-psc (2026-10)
- BODS modelling guidance, representing beneficial ownership and indirect interests — https://standard.openownership.org/en/main/standard/modelling/repr-beneficial-ownership.html (accessed 2026-12-08)
