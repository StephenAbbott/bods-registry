---
title: "FIBO's \"beneficial owner\" is the nominee sense, not the AML sense BODS uses"
date: "2026-12-15"
area: "guidance"
source: ["opencheck"]
bods_versions: ["0.4"]
upstream_issues: []
status: "needs-issue"
summary: "FIBO defines a beneficial owner as the party behind a nominee or registered owner, so mapping BODS' beneficialOwnershipOrControl onto fibo:BeneficialOwner is wrong; BODS guidance on linked data and on the beneficial ownership flag could name the two senses and point to the nominator interest type as FIBO's counterpart."
---

## What was observed

Building a [crosswalk from BODS v0.4 to FIBO](../crosswalks/bods-fibo/README.md), the term both vocabularies share turned out to mean different things.

FIBO's `fibo-be-oac-cown:BeneficialOwner` is a "party that enjoys the benefits of ownership (such as receipt of income) of something even though its ownership (title) may be in the name of another party (called a nominee or registered owner)". It is a subclass of `Owner`, it sits beside `ControllingNominee`, and the situation it plays a role in, `BeneficialOwnership`, is a subclass of `Ownership`. It is the older legal sense: the person behind a nominee holding.

BODS' `beneficialOwnershipOrControl` is the anti-money-laundering sense after FATF Recommendation 24: whether the interest, alone or with others, makes the interested party a beneficial owner of the subject, which covers control as well as ownership, and which BODS limits to natural persons. Its vocabulary entry asks publishers to say which legal definition they apply.

Seen side by side, FIBO's beneficial owner lines up with BODS' `nominator` interest type, not with the beneficial ownership flag. BODS itself uses "beneficial" in the economic sense once: the definition of `rightsToProfitOrIncome` speaks of "beneficial ownership rights beyond those otherwise implied by ownership structures".

FIBO is widely used by banks to model counterparties, and graph.build's post on FIBO ownership and control (10 December 2026) ties the model to "KYC and beneficial ownership checks" without naming the difference. A bank converting register data in BODS into FIBO would reach for `BeneficialOwner` first.

## Why it matters for the standard

A mapping that puts BODS beneficial owners on `fibo:BeneficialOwner` loses control-based beneficial owners (FIBO's class is a kind of owner), drops the legal threshold, and gives a nominee's principal and a register's beneficial owner the same type. The error is invisible in the data: both sides validate. BODS is the side that can warn, because it is the newer term and the one with a published RDF vocabulary that names "mapping to other terms" as future work.

## Suggested change

No schema change. Two short documentation additions:

- On the BODS RDF vocabulary's "Mapping to other terms" page, a note that `beneficialOwnershipOrControl` has no FIBO equivalent and must not be mapped to `fibo-be-oac-cown:BeneficialOwner`, and that `nominator` is the closest BODS term to FIBO's beneficial owner.
- In the guidance on the beneficial ownership flag, one sentence that "beneficial owner" also has an older, nominee meaning in law and in some financial vocabularies, so a publisher's definition note should say which sense applies.

## Evidence

- FIBO `BE/OwnershipAndControl/CorporateOwnership` (master/latest, Release maturity), `BeneficialOwner` and `BeneficialOwnership`, read 15 December 2026: https://spec.edmcouncil.org/fibo/ontology/BE/OwnershipAndControl/CorporateOwnership/
- FIBO `BE/OwnershipAndControl/Executives`, `ControllingNominee`, read 15 December 2026: https://spec.edmcouncil.org/fibo/ontology/BE/OwnershipAndControl/Executives/
- BODS v0.4 RDF vocabulary, `beneficialOwnershipOrControl`, `Nominator`, `RightsToProfitOrIncome`: https://github.com/openownership/bodsld/blob/main/docs/terms/bods-vocabulary-0.4.0.ttl
- graph.build, Who owns this company, and who controls it? How FIBO models both (10 December 2026): https://graph.build/blog/who-owns-and-controls-a-company-fibo
- [BODS to FIBO crosswalk](../crosswalks/bods-fibo/README.md), this repository (15 December 2026)
