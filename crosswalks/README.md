# Crosswalks

Term-by-term comparisons between BODS and another standard, vocabulary or ontology, with the reason for each mapping and the places where nothing fits. A crosswalk is a draft for discussion, not a standard: where it suggests a change to BODS, the change is written up as a [learning](../learnings/) and taken upstream from there.

| Crosswalk | Target | Written | Files |
|---|---|---|---|
| [BODS v0.4 to FIBO](bods-fibo/README.md) | EDM Council's Financial Industry Business Ontology, ownership and control modules | 15 December 2026 | Table, SKOS Turtle alignment, check script |

## Adding one

Put each crosswalk in its own folder, `crosswalks/bods-<target>/`, with a `README.md` that names the versions compared and the date they were read, explains how to read the mappings, and links every term to its definition. A machine-readable alignment is welcome; use mapping properties (SKOS) rather than equivalence axioms, so that loading it lets no reasoner infer anything about either side. The public-evidence and describe-not-judge rules in the [main README](../README.md) apply.
