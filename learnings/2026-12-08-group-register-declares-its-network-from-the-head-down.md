---
title: "A corporate group register declares its network from the head down, which the declarations model does not describe"
date: "2026-12-08"
area: "guidance"
source: ["oecd-unsd-meip"]
bods_versions: ["0.4"]
upstream_issues:
  - "https://github.com/openownership/data-standard/issues/728"
  - "https://github.com/openownership/data-standard/issues/797"
status: "raised"
summary: "The OECD's MEIP file uses the group head's recordId as declarationSubject on every statement in a group, so each network is declared from the top down. The guidance assumes a network declared about the entity whose owners are listed, and should say whether a top-down group network is valid and how a consumer finds an affiliate's own declaration."
---

## What was observed

The OECD-UNSD MEIP Global Register in BODS 0.4 holds 500 corporate groups. Every statement about a group carries the group head's `recordId` as its `declarationSubject`. That includes each affiliate's own entity statement and the relationship from the affiliate to the head. So the file declares 500 networks, one per group, each with the head as its subject and the affiliates below it.

The standard reads the other way round. In BODS 0.4, `declarationSubject` is the `recordId` of the subject of a beneficial ownership network: the entity whose owners and controllers the statements describe. Every relationship in a network then has the subject, or one of its owners, as its `subject`. In the MEIP file the head is the `interestedParty` of every relationship in its network, and it is the `subject` of none.

This came to light when OpenCheck consumed the file. A consumer that had used `declarationSubject` as an alias for resolving a statement pointed each affiliate at its group head (see [the learning on record ids](2026-11-10-statementid-equal-to-recordid-hides-reference-bugs.md)).

## Why it matters for the standard

Group registers, consolidation data and subsidiary lists are naturally kept from the top: "these are the companies this group controls". Any publisher of such data will meet the same choice. Under the current wording, a consumer that splits the file into declarations gets one declaration per group. Asked for "the declaration about affiliate X", it finds none, because X is never a `declarationSubject`.

The same field is already ambiguous for consolidated registers ([#728](https://github.com/openownership/data-standard/issues/728)) and for republishers that merge sources ([the OpenCheck learning](2026-11-10-declaration-subject-for-republishers.md)). A top-down publisher is a third case the definition does not settle.

## Suggested change

A short addition to the declarations guidance, covering both directions:

1. Say whether a network may be declared about its top entity, with the statements listing what that entity controls. If it may, say that `declarationSubject` then names the top entity, and that a consumer should not read it as the subject of each relationship.
2. If it may not, give the bottom-up alternative for a group register: each affiliate is its own `declarationSubject`, and its relationship to the group head belongs to the affiliate's declaration.

Either answer would let the next group-register publisher choose on purpose. Raised upstream as [#797](https://github.com/openownership/data-standard/issues/797) on 20 December 2026.

## Evidence

- OECD-UNSD MEIP BODS edition — https://www.oecd.org/content/dam/oecd/en/data/dashboards/oecd-unsd-multinational-enterprise-information-platform/oecd-unsd-meip-bods.zip (published 2026-09)
- Profile of the file: every relationship's interestedParty is the group head — https://github.com/StephenAbbott/bods-analysis/blob/main/meip-global/results/bods_profile.json (2026-10)
- BODS 0.4 schema reference, `declarationSubject` — https://standard.openownership.org/en/0.4.0/standard/reference.html (accessed 2026-12-08)
- openownership/data-standard #728, declarationSubject - make this not a required field — https://github.com/openownership/data-standard/issues/728 (open)
