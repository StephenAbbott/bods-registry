---
title: "BODS-aligned vocabularies outside BODS JSON change meaning on the way back to BODS"
date: "2026-12-03"
area: "guidance"
source: ["kyckr"]
bods_versions: ["0.4"]
upstream_issues: []
status: "observed"
summary: "Kyckr's API reuses BODS 0.4 codes outside BODS JSON, which is good for the standard's reach, but four details would make a naive conversion back to BODS invalid or misleading; BODS guidance could say what a 'BODS-aligned' vocabulary should preserve."
---

## What was observed

Kyckr's beneficial ownership profile is not BODS JSON. Its coded fields carry BODS 0.4 meanings, written in PascalCase. Its docs say so plainly, and the interest-type and unspecified-reason values match the 0.4 codelists exactly. Reading the documentation against the 0.4 schema, four details would go wrong if a consumer converted a profile to BODS field by field:

1. **Exclusive bounds.** "More than 25%" is `minimum: 25, exclusiveMinimum: true`. In BODS `exclusiveMinimum` is the bound itself (`exclusiveMinimum: 25`) and `minimum` is inclusive. Copied across, the share would read 25% or more, and `exclusiveMinimum: true` would fail validation.
2. **Whose "publisher".** Kyckr describes `InformationUnknownToPublisher` as "the register does not have access to this information". In BODS the publisher is whoever publishes the BODS data. Once a republisher publishes the same code, it says the republisher did not know.
3. **Date precision.** Interest dates are date-times ("use the date part"). `birthDate` takes a full date or nothing, so a register's "1980-05" becomes `birthYear: 1980` and the month survives only in the original text. BODS accepts `YYYY-MM`.
4. **Categories that span roles.** The guide's example normalises Germany's "Treugeber (Settlor), Trustee oder Protektor (§ 3 Abs. 3 Nr. 1 GwG)" to `Settlor`. The register stated one of three roles. The normalised value states one.

The docs also say the vocabularies "extend as registers require it", while the BODS codelists they mirror are closed.

## Why it matters for the standard

Implementers outside the BODS file format reusing BODS codes is a sign the codelists work. Kyckr's pairing of every code with the register's own words is a practice worth copying. The value of that reuse depends on the codes meaning the same thing when the data later becomes BODS. Each of the four details above is small, but each produces data that is invalid or says more than the source did, and a consumer would not see it without reading both specifications side by side.

## Suggested change

No schema change. A short guidance note for "BODS-aligned" APIs and formats, saying what to keep so a later conversion is lossless:

- numeric exclusive bounds;
- dates at the precision the register gave;
- no narrowing of a category that names several roles (map it to `otherInfluenceOrControl` with the register's words, or keep it as a set);
- a note that `informationUnknownToPublisher` is relative to whoever publishes the BODS;
- any added values listed separately from the BODS codes.

The guidance could ask such vocabularies to say which BODS version they follow, as Kyckr's does.

## Evidence

- Kyckr, Retrieve ultimate beneficial ownership: share ranges, interest types, register statements (read 3 December 2026): https://developer.kyckr.com/documentation/features/retrieve-beneficial-ownership
- Kyckr OpenAPI description: `ShareRange`, `NormalizedDate`, `InterestType`, `StatementType` (read 3 December 2026): https://developer.kyckr.com/openapi/bo_v2.yaml
- BODS 0.4.0 Share object and codelists: https://standard.openownership.org/en/0.4.0/standard/reference.html
