---
title: "The BODS RDF vocabulary has no published alignment to other ontologies"
date: "2026-12-15"
area: "serialisation"
source: ["opencheck"]
bods_versions: ["0.4"]
upstream_issues: []
status: "needs-issue"
summary: "BODS' linked data vocabulary aliases two terms to foaf:primaryTopic and leaves other mappings as future research; a draft SKOS alignment to FIBO shows the work is tractable, needs mapping properties rather than equivalences, and should state the gaps where BODS carries what other ontologies cannot."
---

## What was observed

The BODS for Linked Data documentation says BODS defines its own terms and aliases them to existing vocabularies "where appropriate", and that "further research is needed for a comprehensive mapping to existing vocabularies". Two terms are aliased (`declarationSubject` and `recordDetails` to `foaf:primaryTopic`). Nothing maps BODS to the ontologies its users already hold data in.

A [draft alignment to FIBO](../crosswalks/bods-fibo/README.md), the EDM Council's ontology for financial business concepts, written on 15 December 2026, gave 46 mappings from BODS v0.4 terms to FIBO terms, each checked to exist on both sides. Four things came out of it:

1. **Equivalence is never right.** Not one BODS term is exactly a FIBO term. A BODS relationship carries several typed interests between two parties; FIBO models each as a separate situation (`EntityOwnership`, `DeJureControl`, `BoardMembership`) in which a party plays a role. BODS' `Person` and `Entity` classes are record details about a person or entity, not the person or entity. SKOS `broadMatch`, `narrowMatch` and `relatedMatch` fit; `owl:equivalentClass` would make a reasoner infer false things in both directions.
2. **The gaps are BODS' distinctive parts.** Share ranges, unknown and withheld parties with a reason, `directOrIndirect: unknown`, `unknownInterest`, `unpublishedInterest`, the beneficial ownership flag, and per-statement sources, dates and annotations have no FIBO term. So does `protector`.
3. **Some FIBO class hierarchies assert more than registers say.** FIBO makes GLEIF consolidation a kind of ownership and its global ultimate parent a kind of 100% owner, and makes every director and officer a controlling party. A mapping has to steer around these, for example to FIBO's neutral `isDirectlyConsolidatedBy` / `isUltimatelyConsolidatedBy` properties.
4. **The codelist namespace has to be settled first.** The published 0.4.0 Turtle declares `codes:` as `https://standard.openownership.org/codelists#`; the quick reference gives `https://vocab.openownership.org/codelists#`. An alignment has to pick one.

A second draft, [to W3C PROV-O](../crosswalks/bods-prov-o/README.md) on 16 December 2026, covered BODS' provenance terms (source, dates, publication details, annotations) and bore the first finding out: 21 mappings, none exact. It added two points. Seven terms are deliberately left unmapped because the obvious mapping is false: `statementDate` is a time of the source's record, not of the published statement, and a closed record is not a PROV invalidation. And the terms mapped as *broad* (`bods:source` to `prov:wasDerivedFrom`, `bods:publisher` to `prov:wasAttributedTo`, `bods:publicationDate` to `prov:generatedAtTime`) are ones where a sub-property declaration in the vocabulary itself would let PROV tools read BODS provenance with no conversion.

## Why it matters for the standard

Linked data users meet BODS through other vocabularies: banks through FIBO, investigators through FollowTheMoney, statistical offices through their own models. Without a published alignment each makes its own, and the easy mistakes (FIBO's nominee-sense beneficial owner, consolidation as ownership, equivalence axioms) recur. A mapping published with the vocabulary is also where BODS can say what other models cannot carry, which is an argument for publishing BODS rather than converting it away.

## Suggested change

No schema change. On the vocabulary's "Mapping to other terms" page:

- adopt a convention: SKOS mapping properties, BODS term as subject, published as a separate Turtle file per target vocabulary, never OWL equivalences;
- take the FIBO draft as a first candidate, after review;
- list the BODS terms with no counterpart in each target, so users see what a conversion loses;
- fix the `codes:` namespace in the published Turtle.

## Evidence

- BODS for Linked Data, Vocabulary, "Mapping to other terms" (read 15 December 2026): https://vocab.openownership.org/pages/2_vocabularly.html
- BODS v0.4 vocabulary Turtle, `@prefix codes:` declaration: https://github.com/openownership/bodsld/blob/main/docs/terms/bods-vocabulary-0.4.0.ttl
- BODS for Linked Data, Quick reference, codelist namespace: https://vocab.openownership.org/pages/3_quickref.html
- [BODS to FIBO crosswalk, alignment Turtle and check script](../crosswalks/bods-fibo/), this repository (15 December 2026)
- [BODS to PROV-O crosswalk, alignment Turtle, worked example and check script](../crosswalks/bods-prov-o/), this repository (16 December 2026)
- FIBO ownership and control modules (master/latest, read 15 December 2026): https://spec.edmcouncil.org/fibo/
