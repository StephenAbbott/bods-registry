# BODS v0.4 to W3C PROV-O: a provenance crosswalk

A term-by-term comparison of the provenance that the [Beneficial Ownership Data Standard (BODS) v0.4](https://standard.openownership.org/en/0.4.0/) records (sources, dates, publishers, annotations) and the W3C provenance ontology, [PROV-O](https://www.w3.org/TR/prov-o/), with a machine-readable alignment in SKOS and one real statement described end to end in PROV.

**Status: draft for discussion.** Written 16 December 2026. It is not endorsed by Open Ownership or the W3C, and it changes nothing anyone publishes: no PROV term is written to any BODS export. Corrections are welcome as issues or pull requests.

| File | What it is |
|---|---|
| `README.md` | This page: the crosswalk, with the reason for every mapping and the places where nothing fits |
| [`bods-prov-o-alignment.ttl`](bods-prov-o-alignment.ttl) | The same mappings as Turtle, using SKOS mapping properties only: 21 mappings and 7 deliberate non-mappings |
| [`worked-example.trig`](worked-example.trig) | One Companies House record followed from the filing to a saved report, as a PROV bundle |
| [`check_alignment.py`](check_alignment.py) | Checks that every BODS term in the Turtle exists in the BODS vocabulary, that every PROV term in both files exists in PROV-O, and that the example keeps to the PROV rules on generation |

## Why compare them

PROV-O is the W3C Recommendation (30 April 2013) for describing where data came from. Catalogues, knowledge graphs and audit tools read it. BODS carries a good deal of provenance on every statement, in its own terms: a `source` block, `statementDate`, `publicationDetails` and annotations. A data user who keeps provenance in PROV and receives BODS needs to know which BODS field is which PROV statement, and which fields are not provenance in PROV's sense at all.

The comparison was made for [OpenCheck](../../implementations/opencheck.md), which republishes register data as BODS and wanted to state how the provenance it records relates to PROV-O before changing anything. So the crosswalk has two layers: BODS' own terms, which apply to any publisher, and the terms one republisher adds, marked as OpenCheck's throughout.

BODS' own RDF documentation says that "further research is needed for a comprehensive mapping to existing vocabularies" ([BODS for Linked Data, Vocabulary](https://vocab.openownership.org/pages/2_vocabularly.html)). This is a contribution to that research for one vocabulary, after the [FIBO crosswalk](../bods-fibo/README.md).

## How to read the mappings

- **PROV in three words.** An *entity* is a piece of data. An *activity* is something that happened over a period and used or made entities. An *agent* is a person, organisation or piece of software responsible for an activity or an entity. Each PROV term below links to its definition in PROV-O (`prov:` is `http://www.w3.org/ns/prov#`).
- **BODS terms** come from the BODS v0.4 RDF vocabulary (`bods:` is `https://vocab.openownership.org/terms#`), whose properties correspond to the fields of the [schema reference](https://standard.openownership.org/en/0.4.0/standard/reference.html); the tables give the JSON field. Codelist values use `codes:` = `https://vocab.openownership.org/codelists#`, the namespace the [quick reference](https://vocab.openownership.org/pages/3_quickref.html) gives; the published 0.4.0 Turtle declares `https://standard.openownership.org/codelists#` instead.
- **OpenCheck's terms** (`oc:` is `https://opencheck.world/ns#`) are the ones its [RDF export](https://github.com/StephenAbbott/opencheck/blob/main/docs/analysing-opencheck-data.md#rdf-and-sparql) adds beside the BODS vocabulary. The namespace has no published document, so they are described from OpenCheck's [data dictionary](https://github.com/StephenAbbott/opencheck/blob/main/docs/data-dictionary.md) and [dates guide](https://github.com/StephenAbbott/opencheck/blob/main/docs/dates.md).
- **Match types** are SKOS: *close* (interchangeable for most purposes), *broad* (the PROV term is broader, so the BODS term is a kind of it and could one day be declared a sub-property or subclass), *related* (connected, neither contains the other). There is no *exact* match, and no RDFS or OWL axiom, so loading the Turtle lets no reasoner infer anything about either vocabulary.
- **Not mapped, on purpose.** Seven terms carry a note and no match. They are the ones a quick conversion gets wrong.

## BODS' provenance terms

| BODS | PROV-O | Match | Reason and what is lost |
|---|---|---|---|
| A statement (`statementId`, `bods:Statement`) | [`prov:Entity`](https://www.w3.org/TR/prov-o/#Entity) | broad | A statement is a fixed piece of data with an identifier. |
| A record (`recordId`, `bods:RecordDetails`) | [`prov:Entity`](https://www.w3.org/TR/prov-o/#Entity) | broad | The record is the more general thing a statement is one version of. |
| Statement to record (`bods:recordDetails`) | [`prov:specializationOf`](https://www.w3.org/TR/prov-o/#specializationOf) | related | A statement shares the record's identity and fixes its content at one moment. |
| A later statement of the same record | [`prov:wasRevisionOf`](https://www.w3.org/TR/prov-o/#wasRevisionOf) | none in BODS | BODS 0.4 has no property linking a statement to the one it replaces. |
| `source` (`bods:source`) | [`prov:wasDerivedFrom`](https://www.w3.org/TR/prov-o/#wasDerivedFrom); [`prov:hadPrimarySource`](https://www.w3.org/TR/prov-o/#hadPrimarySource) when `source.type` is `officialRegister` | broad | PROV-DC maps `dct:source` the same way. |
| The source object (`bods:Source`) | [`prov:Entity`](https://www.w3.org/TR/prov-o/#Entity) | related | One BODS object describes three PROV things: the record at the source (an entity), who asserted it (an agent) and the act of fetching it (an activity). The nearest single match is the source record. |
| `source.type` `officialRegister` (`bods:OfficialRegister`) | [`prov:PrimarySource`](https://www.w3.org/TR/prov-o/#PrimarySource) | related | PROV's primary source is one produced by an agent with direct knowledge of the topic. A register's own record is that; an aggregator's copy (`thirdParty`) is not. |
| `source.assertedBy` (`bods:assertedBy`) | [`prov:wasAttributedTo`](https://www.w3.org/TR/prov-o/#wasAttributedTo), on the source record | broad | The agent whose claim this is. |
| `source.retrievedAt` (`bods:retrievedAt`) | [`prov:endedAtTime`](https://www.w3.org/TR/prov-o/#endedAtTime) of the read, equally [`prov:generatedAtTime`](https://www.w3.org/TR/prov-o/#generatedAtTime) of the publisher's own copy | related | Not a time of the statement, and not a time of the source record. |
| `statementDate` (`bods:statementDate`) | none on the statement | not mapped | It is the date the source declared the information, so it is the [`prov:generatedAtTime`](https://www.w3.org/TR/prov-o/#generatedAtTime) of the *source record*. Putting it on the published statement would say the statement existed on a day it did not. |
| An agent (`bods:Agent`) | [`prov:Agent`](https://www.w3.org/TR/prov-o/#Agent) | close | BODS uses one class for a publisher, an asserter and an annotation's author. PROV's [`prov:Person`](https://www.w3.org/TR/prov-o/#Person), [`prov:Organization`](https://www.w3.org/TR/prov-o/#Organization) and [`prov:SoftwareAgent`](https://www.w3.org/TR/prov-o/#SoftwareAgent) are not recorded. |
| `publicationDetails.publisher` (`bods:publisher`) | [`prov:wasAttributedTo`](https://www.w3.org/TR/prov-o/#wasAttributedTo) | broad | PROV-DC maps `dct:publisher` the same way. Attribution of the published statement, not of the claim inside it. |
| `publicationDetails.publicationDate` (`bods:publicationDate`) | [`prov:generatedAtTime`](https://www.w3.org/TR/prov-o/#generatedAtTime) of the published statement | broad | PROV-DC maps `dct:issued` the same way. A date, where PROV expects a date and time. |
| `publicationDetails.license` (`bods:license`) | none | not mapped | Not provenance. PROV-DC leaves `dct:license` out for the same reason. |
| An annotation (`bods:Annotation`) | [`prov:Entity`](https://www.w3.org/TR/prov-o/#Entity) | broad | An annotation is itself data with an author and a date. |
| `annotations[].createdBy`, `creationDate` (`bods:createdBy`, `bods:creationDate`) | [`prov:wasAttributedTo`](https://www.w3.org/TR/prov-o/#wasAttributedTo), [`prov:generatedAtTime`](https://www.w3.org/TR/prov-o/#generatedAtTime) | broad | PROV-DC maps `dct:creator` and `dct:created` the same way. |
| Statement to annotation (`bods:annotation`) | [`prov:wasInfluencedBy`](https://www.w3.org/TR/prov-o/#wasInfluencedBy) | related | Loose. PROV has no "is about". The annotation is better read as an entity derived from the statement. |
| A `transformation` annotation (`codes:Transformation`) | [`prov:Derivation`](https://www.w3.org/TR/prov-o/#Derivation) | related | Both say a value was derived by a stated rule. PROV works on whole entities, so the annotation's pointer to one field has no counterpart. |
| `recordStatus` `closed` (`bods:Closed`), an interest's `endDate` | none | not mapped | They report an ending in the world. The statement saying so is valid data, so this is not [`prov:Invalidation`](https://www.w3.org/TR/prov-o/#Invalidation). |

## What a republisher adds: OpenCheck's terms

OpenCheck writes a few fields of its own beside BODS' and has things it records without publishing them as linked data. The first five rows are terms in its RDF export; four of them, and `bods:assertedBy` in the RDF, were added by [pull request 865](https://github.com/StephenAbbott/opencheck/pull/865), which was open when this was written.

| OpenCheck | PROV-O | Match | Reason |
|---|---|---|---|
| A risk signal's evidence (`oc:evidenceStatement`) | [`prov:wasDerivedFrom`](https://www.w3.org/TR/prov-o/#wasDerivedFrom) | broad | Signal to each statement it rests on. |
| `source.opencheckSourceAsOf` (`oc:sourceAsOf`) | [`prov:generatedAtTime`](https://www.w3.org/TR/prov-o/#generatedAtTime) of the file as the source published it | related | A different entity from OpenCheck's download of that file, whose time is `retrievedAt`. |
| `source.opencheckReadAs` (`oc:readAs`) | a kind of [`prov:Activity`](https://www.w3.org/TR/prov-o/#Activity) | related | Live, cached, snapshot or curated: the kind of read. PROV has no such classification. |
| `publicationDetails.opencheckVersion` (`oc:softwareVersion`) | a property of the [`prov:SoftwareAgent`](https://www.w3.org/TR/prov-o/#SoftwareAgent) | related | The software the mapping [`prov:wasAssociatedWith`](https://www.w3.org/TR/prov-o/#wasAssociatedWith). |
| `publicationDetails.opencheckCommit` (`oc:softwareCommit`) | the [`prov:Plan`](https://www.w3.org/TR/prov-o/#Plan) the mapper followed | related | The exact code, through [`prov:hadPlan`](https://www.w3.org/TR/prov-o/#hadPlan). |
| `source.opencheckSourceId` (`oc:sourceId`) | none | not mapped | Identifies the source within OpenCheck, for licence lookup. |
| A possible same-as link (`oc:linkedStatement`) | none | not mapped | [`prov:alternateOf`](https://www.w3.org/TR/prov-o/#alternateOf) asserts that two entities present the same thing. The link says they might. |
| A signal's code and confidence (`oc:signalCode`, `oc:confidence`) | none | not mapped | Values, not provenance. PROV has no notion of confidence. |
| The filing that declared a UK person with significant control | [`prov:hadPrimarySource`](https://www.w3.org/TR/prov-o/#hadPrimarySource) of the register record; the filing [`prov:wasAttributedTo`](https://www.w3.org/TR/prov-o/#wasAttributedTo) the company | no term | Carried in a BODS annotation today. |
| The running instance | [`prov:SoftwareAgent`](https://www.w3.org/TR/prov-o/#SoftwareAgent) that [`prov:actedOnBehalfOf`](https://www.w3.org/TR/prov-o/#actedOnBehalfOf) its operator | no term | |
| A read of a source, a mapper run, a risk assessment | [`prov:Activity`](https://www.w3.org/TR/prov-o/#Activity) | no identifier | These happen, and several are timed, but none is named. |
| A source that did not answer | an [`prov:Activity`](https://www.w3.org/TR/prov-o/#Activity) that generated nothing | no identifier | |
| A lookup run | [`prov:Bundle`](https://www.w3.org/TR/prov-o/#Bundle) | no identifier | See "One statement id, many reads". |
| A [saved report](https://github.com/StephenAbbott/opencheck/blob/main/docs/saved-reports.md) | [`prov:Entity`](https://www.w3.org/TR/prov-o/#Entity) and [`prov:Collection`](https://www.w3.org/TR/prov-o/#Collection), with its SHA-256 | recorded, not as PROV | |
| A [monthly BODS series](https://github.com/StephenAbbott/opencheck/blob/main/docs/bods-series.md) edition | [`prov:Collection`](https://www.w3.org/TR/prov-o/#Collection); [`prov:wasRevisionOf`](https://www.w3.org/TR/prov-o/#wasRevisionOf) the edition before | recorded, not as PROV | |

The pattern is the same for BODS and for OpenCheck. Entities and agents are recorded well. Activities are not named: every time on a statement is really the time of some activity (a declaration, a read, a publication), which is why BODS needs several date fields and why they are easy to confuse.

### An AI summary

OpenCheck's [AI summaries](https://github.com/StephenAbbott/opencheck/blob/main/docs/narrative-summaries.md) are written from BODS statements, and their provenance maps cleanly.

| OpenCheck | PROV-O |
|---|---|
| The evidence packet: facts with statement ids and a confidence | [`prov:Entity`](https://www.w3.org/TR/prov-o/#Entity), [`prov:wasDerivedFrom`](https://www.w3.org/TR/prov-o/#wasDerivedFrom) each statement |
| The model named on the panel | [`prov:SoftwareAgent`](https://www.w3.org/TR/prov-o/#SoftwareAgent) that [`prov:actedOnBehalfOf`](https://www.w3.org/TR/prov-o/#actedOnBehalfOf) OpenCheck |
| The prompt version | [`prov:Plan`](https://www.w3.org/TR/prov-o/#Plan), through [`prov:qualifiedAssociation`](https://www.w3.org/TR/prov-o/#qualifiedAssociation) and [`prov:hadPlan`](https://www.w3.org/TR/prov-o/#hadPlan) |
| Generating the summary | [`prov:Activity`](https://www.w3.org/TR/prov-o/#Activity) that [`prov:used`](https://www.w3.org/TR/prov-o/#used) the packet |
| The summary, identified by its run id | [`prov:Entity`](https://www.w3.org/TR/prov-o/#Entity), [`prov:wasGeneratedBy`](https://www.w3.org/TR/prov-o/#wasGeneratedBy) that activity |
| A claim's citations | [`prov:wasDerivedFrom`](https://www.w3.org/TR/prov-o/#wasDerivedFrom) the cited evidence |
| The check that drops a claim citing no evidence | a second [`prov:Activity`](https://www.w3.org/TR/prov-o/#Activity); a dropped claim is simply not generated |
| An analyst's decisions on the claims (accepted, disputed, needs review) | [`prov:Entity`](https://www.w3.org/TR/prov-o/#Entity), [`prov:wasDerivedFrom`](https://www.w3.org/TR/prov-o/#wasDerivedFrom) the summary |
| The analyst | [`prov:Person`](https://www.w3.org/TR/prov-o/#Person) the decisions [`prov:wasAttributedTo`](https://www.w3.org/TR/prov-o/#wasAttributedTo) |

The analyst is the one agent in this chain that OpenCheck did not record when this was written, so the PROV description has a person with no name. [Pull request 866](https://github.com/StephenAbbott/opencheck/pull/866), open on the same day, adds a reviewer name to the decisions. It is typed by the reviewer and not verified, so in PROV it is an agent known only by a self-declared name, never an authenticated identity. And PROV describes what was done, not whether doing it again gives the same text.

## Where BODS and PROV pull apart

- **Several dates, three time properties.** `statementDate`, a bulk file's own date, `retrievedAt` and `publicationDate` belong to four different entities or activities. PROV has [`prov:generatedAtTime`](https://www.w3.org/TR/prov-o/#generatedAtTime), [`prov:startedAtTime`](https://www.w3.org/TR/prov-o/#startedAtTime) and [`prov:endedAtTime`](https://www.w3.org/TR/prov-o/#endedAtTime). Each BODS date maps correctly only when the thing it is a time *of* is named.
- **A BODS source block is three PROV things.** It describes the source record, who asserted it and the act of fetching it in one object.
- **Whole entities against single fields.** A BODS annotation points at one field with `statementPointerTarget`. PROV has no pointer, so field-level provenance stays in BODS annotations.
- **Data against the world.** PROV describes how data came to be. A closed record and an end date describe the world, and have no PROV counterpart.
- **One address per source.** `source.url` is a single address. The worked example's statement rests on a company's list of persons with significant control and on a filing, and its `source.url` is the company's page.
- **No link between versions.** Two statements with one `recordId` are versions of a record, and BODS does not say which replaced which.

## One statement id, many reads

A republisher reads the same register record again and again. Where the `statementId` is derived from the statement's content, as [OpenCheck's is](https://github.com/StephenAbbott/opencheck/blob/main/docs/identifiers.md) (its id leaves out the source block and the dates), a second read that finds the same record gives the same id with a new `retrievedAt`.

PROV's validity rules, [PROV-CONSTRAINTS](https://www.w3.org/TR/prov-constraints/), bear on this in two ways. An entity and an activity can share only one generation ([constraint 24](https://www.w3.org/TR/prov-constraints/#unique-generation)), and where an entity is generated by more than one activity those generations must be simultaneous ([constraint 39](https://www.w3.org/TR/prov-constraints/#generation-generation-ordering)). So one description cannot say that the same statement was produced by a read on Monday and again by a read on Thursday. But the rules apply to each bundle separately, and nothing is checked across bundles ([section 2.4](https://www.w3.org/TR/prov-constraints/#bundle-constraints)).

This crosswalk therefore uses **one bundle per run, not a new entity per run**. Everything a run did is described inside that run's [`prov:Bundle`](https://www.w3.org/TR/prov-o/#Bundle), where each statement appears once. The statement's id stays global, so two bundles that mention the same id are talking about the same statement, and each says what its own run did. For OpenCheck a saved report, which is the record of one run, is the natural bundle.

The alternative, a new entity for each run that is a specialisation of the content-addressed statement, doubles the number of entities and gives every statement a second identifier that nothing else uses.

In RDF a bundle is a named graph. An export that writes one named graph per statement, as OpenCheck's does, would merge two runs' provenance when two exports are loaded together. If PROV is ever published, the run-level facts (reads, times, software) belong in a graph named for the run, not in the statement's graph.

## A worked example

[`worked-example.trig`](worked-example.trig) follows one fact: [Monzo Bank Limited](https://find-and-update.company-information.service.gov.uk/company/09446231/persons-with-significant-control) (company 09446231) has a person with significant control that is a company, Monzo Bank Holding Group Limited, notified on form PSC02 filed on 30 October 2023. The facts and the statement and record ids were read from OpenCheck on 16 December 2026. The chain is:

1. The company files the PSC02. The filing is an entity attributed to the company.
2. Companies House holds a record, whose primary source is the filing. Its date is BODS' `statementDate`.
3. OpenCheck reads the register live. The read is an activity that ended at `retrievedAt` and produced OpenCheck's copy.
4. The Companies House mapper, the plan, turns the copy into a BODS statement, which is one version of its record.
5. A risk assessment may derive a signal from the statement (illustrative here: none was raised).
6. An AI summary is generated from an evidence packet by a model following a versioned prompt, and an analyst's decisions are attached to it.
7. A saved report collects the statement, the summary and the decisions.

Every identifier in the file marked "no id today" is one a publisher would have to mint to publish PROV. They are all activities, or things only an activity makes.

## Checking the alignment

```bash
pip install rdflib
python3 crosswalks/bods-prov-o/check_alignment.py
```

On 16 December 2026 it reported 21 mappings and 7 deliberate non-mappings, a bundle of 100 triples (12 entities, 4 activities, 6 agents), 0 errors and 0 warnings. The nine subjects in OpenCheck's namespace are counted and not checked, because that namespace has no published document.

## Where this should go next

- **Upstream with Open Ownership.** The rows marked *broad* are the candidates for `rdfs:subClassOf` and `rdfs:subPropertyOf` statements in the BODS RDF vocabulary, which would let PROV tools read BODS provenance with no conversion. The rows marked *not mapped* are the guidance that should travel with them. See the learning [The BODS RDF vocabulary has no published alignment to other ontologies](../../learnings/2026-12-15-bods-rdf-vocabulary-has-no-alignment-to-other-ontologies.md).
- **With publishers.** Nothing here has been published as PROV. A download of one run as a PROV bundle, beside the BODS, would test the bundle-per-run choice on real data.

## Sources

- W3C, [PROV-O: The PROV Ontology](https://www.w3.org/TR/prov-o/), Recommendation, 30 April 2013, and the ontology file at [http://www.w3.org/ns/prov-o](http://www.w3.org/ns/prov-o), read 16 December 2026
- W3C, [Constraints of the PROV Data Model](https://www.w3.org/TR/prov-constraints/), Recommendation, 30 April 2013
- W3C, [Dublin Core to PROV Mapping](https://www.w3.org/TR/prov-dc/), Working Group Note, 30 April 2013
- BODS v0.4 RDF vocabulary: [bods-vocabulary-0.4.0.ttl](https://github.com/openownership/bodsld/blob/main/docs/terms/bods-vocabulary-0.4.0.ttl) and [BODS for Linked Data](https://vocab.openownership.org/), read 16 December 2026
- BODS 0.4.0 [schema reference](https://standard.openownership.org/en/0.4.0/standard/reference.html)
- OpenCheck: [dates guide](https://github.com/StephenAbbott/opencheck/blob/main/docs/dates.md), [data dictionary](https://github.com/StephenAbbott/opencheck/blob/main/docs/data-dictionary.md), [saved reports](https://github.com/StephenAbbott/opencheck/blob/main/docs/saved-reports.md), [AI summaries](https://github.com/StephenAbbott/opencheck/blob/main/docs/narrative-summaries.md) and [pull request 865](https://github.com/StephenAbbott/opencheck/pull/865)
- Companies House, [Monzo Bank Limited, persons with significant control](https://find-and-update.company-information.service.gov.uk/company/09446231/persons-with-significant-control)
