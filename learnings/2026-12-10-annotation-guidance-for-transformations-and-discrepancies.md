---
title: "The standard does not say how to use annotations for transformations or discrepancy reports"
date: "2026-12-10"
area: "documentation"
source: ["opencheck"]
bods_versions: ["0.4"]
upstream_issues:
  - "https://github.com/openownership/data-standard/issues/792"
  - "https://github.com/openownership/data-standard/pull/793"
status: "raised"
summary: "BODS documents the annotation fields but not how to record a transformation (which value goes in the field, description and transformedContent) or a discrepancy report that is open or resolved; a guidance page with worked examples would close both gaps."
---

## What was observed

Answering a question about how registers should take in discrepancy reports showed two gaps in how BODS documents annotations.

**Transformations.** The standard reads `transformedContent` two ways. The alternative languages page keeps the original in the field and the translation in `transformedContent`. The valid test statement `statement_annotations_transformedContent.json` annotates `/statementDate` with `transformedContent` "12-31-2020", a date the field itself could not hold. Keeping the original in the field cannot work where the field has a format, and nothing says where the source's original words go. OpenCheck chose its own rule: the field holds the value a consumer should use, `description` holds what the source said, and `transformedContent` repeats the field.

**Discrepancies.** The only guidance is "Error correction" on the information updates page: publish a new statement with a `correcting` annotation. Nothing covers a discrepancy that has been reported and not resolved, or a republisher recording that two sources disagree. The schema allows `transformedContent` only with `transformation`, so a correction's old value can go only in `description`. OpenCheck puts a `commenting` annotation on both disagreeing statements and writes `correcting` in its monthly BODS series.

## Why it matters for the standard

Annotations are BODS's only way to say that a value was changed or is disputed. Without guidance, publishers will each pick a reading, and consumers cannot tell a source's words from a publisher's normalised value. Registers under 6AMLD Article 10 and the UK's material discrepancy rules need to show open reports; with no pattern, each will invent one (Kyckr's `BeneficialOwnerDiscrepancy` flag is already one, see #389).

## Suggested change

Documentation only: a guidance page on using annotations, with a worked example per motivation; a rule for which value goes in the field, `description` and `transformedContent`, with the languages page and test data brought into line; a discrepancy pattern (`commenting` or `linking` while a report is open, then a new statement with `correcting` giving the original value in `description`); and a note that a discrepancy's status, reason and reporter have no field today, pointing to #389 and #638.

Proposed in [PR #793](https://github.com/openownership/data-standard/pull/793) (10 December 2026): a new modelling page, "Using annotations". It keeps `transformedContent` for an additional representation, such as a translation, so the languages page and the test data need no change. It also covers four discrepancy cases: open, corrected, confirmed, and two sources disagreeing.

## Evidence

- BODS reference, Annotation: https://standard.openownership.org/en/latest/standard/reference.html#annotation (read 10 Dec 2026)
- BODS, Error correction: https://standard.openownership.org/en/latest/standard/modelling/information-updates.html#error-correction (read 10 Dec 2026)
- BODS, alternative languages: https://standard.openownership.org/en/latest/standard/modelling/languages.html (read 10 Dec 2026)
- Test statement: https://github.com/openownership/data-standard/blob/e8cc3fd/tests/data/valid-statements/statement_annotations_transformedContent.json
- OpenCheck annotations rule: https://github.com/StephenAbbott/opencheck/blob/9bb8ade/backend/opencheck/bods/annotations.py
- OpenCheck disagreement annotations: https://github.com/StephenAbbott/opencheck/blob/9bb8ade/docs/record-consistency.md#in-the-exported-bundle
- Verification requirements, #366: https://github.com/openownership/data-standard/issues/366
- Missing information and register flags, #389: https://github.com/openownership/data-standard/issues/389
- Upstream issue, #792: https://github.com/openownership/data-standard/issues/792
- Upstream PR, #793: https://github.com/openownership/data-standard/pull/793
- Related learning: [Register annotations carry an author, a status and a reason code](2026-11-30-register-annotations-carry-author-and-reason.md)
