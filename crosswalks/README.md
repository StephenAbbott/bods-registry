# Crosswalks

Term-by-term comparisons between BODS and another standard, vocabulary, ontology or legal text, with the reason for each mapping and the places where nothing fits. A crosswalk is a draft for discussion, not a standard: where it suggests a change to BODS, the change is written up as a [learning](../learnings/) and taken upstream from there.

| Crosswalk | Target | Written | Files |
|---|---|---|---|
| [BODS v0.4 to W3C PROV-O](bods-prov-o/README.md) | The W3C provenance ontology, against BODS' sources, dates, publication details and annotations, and the terms OpenCheck adds | 16 December 2026 | Tables, SKOS Turtle alignment, worked example (TriG), check script |
| [BODS v0.4 to FIBO](bods-fibo/README.md) | EDM Council's Financial Industry Business Ontology, ownership and control modules | 15 December 2026 | Table, SKOS Turtle alignment, check script |
| [EU beneficial ownership formats to BODS v0.4](eu-2026-2354-bods/README.md) | Commission Implementing Regulation (EU) 2026/2354, formats for submitting beneficial ownership information to central registers | 4 November 2026 | Table |
| [AMLA final draft CDD standards to BODS v0.4](amla-cdd-rts-bods/README.md) | AMLA's final draft regulatory technical standards on customer due diligence (AMLR Article 28(1)) | 10 November 2026 | Table |
| [Canada's federal ISC register to BODS v0.4](canada-isc-bods/README.md) | Corporations Canada's Federal Corporation API, which serves individuals with significant control as BODS 0.4 statements | 17 December 2026 | Table |
| [Swiss transparency register to BODS v0.4](swiss-tjpg-bods/README.md) | Switzerland's TJPG (SR 955.3) and TJPV (SR 955.31) | 30 November 2026 | Table, worked examples |

## Adding one

Put each crosswalk in its own folder, named for both sides in the direction of the mapping (`bods-<target>/` from BODS, `<source>-bods/` to BODS), with a `README.md` that names the versions compared and the date they were read, explains how to read the mappings, and links every term to its definition. A machine-readable alignment is welcome; use mapping properties (SKOS) rather than equivalence axioms, so that loading it lets no reasoner infer anything about either side. The public-evidence and describe-not-judge rules in the [main README](../README.md) apply.

The EU, AMLA and Swiss crosswalks were first published as gists and moved here on 15 December 2026; each links to its gist.
