# BODS v0.4 to FIBO: an alignment crosswalk

A term-by-term comparison of the [Beneficial Ownership Data Standard (BODS) v0.4](https://standard.openownership.org/en/0.4.0/) and the ownership and control modules of the [Financial Industry Business Ontology (FIBO)](https://spec.edmcouncil.org/fibo/), with a machine-readable alignment in SKOS.

**Status: draft for discussion.** Written 15 December 2026. It is not endorsed by Open Ownership or the EDM Council. Corrections are welcome as issues or pull requests.

| File | What it is |
|---|---|
| `README.md` | This page: the crosswalk, with the reason for every mapping and the places where nothing fits |
| [`bods-fibo-alignment.ttl`](bods-fibo-alignment.ttl) | The same mappings as Turtle, using SKOS mapping properties only |
| [`check_alignment.py`](check_alignment.py) | Checks that every BODS term in the Turtle exists in the BODS vocabulary and every FIBO term exists in the FIBO module its IRI names |

## Why compare them

FIBO is the EDM Council's open (MIT-licensed) ontology for financial business concepts, widely used by banks to model counterparties. BODS is the open standard for publishing beneficial ownership data, used by registers and by republishers such as [OpenCheck](../../implementations/opencheck.md). A bank's KYC team that keeps counterparty data in FIBO and receives ownership data in BODS needs to know where the two line up and where they do not.

The prompt was graph.build's post [Who owns this company, and who controls it? How FIBO models both](https://graph.build/blog/who-owns-and-controls-a-company-fibo) (10 December 2026). Its main point, that FIBO "keeps ownership and control apart, because the law does", is also how BODS works: every interest in a BODS relationship is typed, and owning shares never implies control unless the data says so. On that, the two agree. The crosswalk below records the places where they differ, because those are where a naive conversion goes wrong.

BODS' own RDF documentation says that "further research is needed for a comprehensive mapping to existing vocabularies" ([BODS for Linked Data, Vocabulary](https://vocab.openownership.org/pages/2_vocabularly.html)). This is a contribution to that research for one vocabulary.

## How to read the mappings

- **BODS terms** come from the BODS v0.4 RDF vocabulary (`bods:` is `https://vocab.openownership.org/terms#`), whose interest classes correspond one to one with the `interestType` codelist. Codelist values use `codes:` = `https://vocab.openownership.org/codelists#`, the namespace the [quick reference](https://vocab.openownership.org/pages/3_quickref.html) gives; the published 0.4.0 Turtle declares `https://standard.openownership.org/codelists#` instead.
- **FIBO terms** come from the `master/latest` modules, all at Release maturity, read on 15 December 2026. Prefixes follow FIBO's own (`fibo-be-oac-cown:` is BE / Ownership and Control / Corporate Ownership, and so on; the full list is at the top of the Turtle).
- **Match types** are SKOS: *close* (interchangeable for most purposes), *broad* (the FIBO term is broader), *narrow* (the FIBO term is narrower), *related* (associated, neither contains the other). There is no *exact* match anywhere in this crosswalk, and no OWL axiom, so loading the Turtle lets no reasoner infer anything about either vocabulary.
- **Two shapes.** A BODS relationship statement carries a list of interests between one interested party and one subject. FIBO models each ownership or control as a *situation* (`EntityOwnership`, `DeJureControl`, `BoardMembership`) in which a party plays a *role* (`Shareholder`, `VotingShareholder`, `BoardMember`). So one BODS relationship with three interests becomes three FIBO situations, and most interest types below get a match to a situation and a *related* match to the role the interested party plays.

## Interest types

| BODS `interestType` | FIBO situation | FIBO role of the interested party | Fit and what is lost |
|---|---|---|---|
| `shareholding` | broad: `fibo-be-oac-opty:EntityOwnership` | related: `fibo-be-oac-cown:Shareholder` | Good. FIBO's `Shareholding` class is the shares themselves (a financial asset), not the interest. `EntityOwnership` is broader: it also covers partners and investors. |
| `votingRights` | broad: `fibo-fnd-oac-ctl:DeJureControl` | related: `fibo-be-oac-cctl:VotingShareholder` | Good. In FIBO a voting shareholder is a kind of shareholder, which matches BODS' definition ("gained by holding shares"). |
| `appointmentOfBoard` | broad: `fibo-be-oac-exec:BoardCompositionControl` | | Good. BODS means the absolute right to appoint; FIBO also covers nominating. |
| `controlViaCompanyRulesOrArticles` | broad: `fibo-fnd-oac-ctl:DeJureControl` | related: `fibo-be-oac-cpty:DeJureControllingInterestParty` | Partial. Where the control is by shareholder agreement, `fibo-be-oac-cpty:ContractualControl` is closer. |
| `controlByLegalFramework` | broad: `fibo-fnd-oac-ctl:DeJureControl` | related: `fibo-be-oac-cpty:DeJureControllingInterestParty` | Partial. FIBO has no class for control created by statute. |
| `otherInfluenceOrControl` | broad: `fibo-fnd-oac-ctl:Control` | related: `fibo-be-oac-cpty:EntityControllingParty` | Partial. BODS' catch-all covers de jure and de facto control; `DeFactoControl` and `InfluenceBasedDeFactoControl` are related, not equivalent. |
| `rightsGrantedByContract` | related: `fibo-be-oac-cpty:ContractualControl` | related: `fibo-be-oac-opty:InvestorContract` (the contract) | Loose. |
| `conditionalRightsGrantedByContract` | related: `fibo-be-oac-cpty:ContractualControl` | | Loose. FIBO cannot say the right depends on a condition. |
| `seniorManagingOfficial` | | related: `fibo-be-oac-exec:PrincipalParty`, `CorporateOfficer`, `Executive` | Role. FIBO's officer roles are all controlling parties (`hasCorporateOfficer` is a sub-property of `hasControllingParty`). |
| `boardMember` | close: `fibo-be-oac-exec:BoardMembership` | related: `fibo-be-oac-exec:BoardMember` | Good. FIBO's `BoardMembership` is a subclass of `Control`, and `hasDirector` a sub-property of `hasControllingParty`: in FIBO every director controls. BODS records the role without saying so. |
| `boardChair` | broad: `fibo-be-oac-exec:BoardMembership` | related: `fibo-be-oac-exec:BoardMember` | Partial. FIBO has no chair. |
| `settlor` | | related: `fibo-be-tr-tr:Trustor` | Good for trusts. BODS also uses it for settlor-like roles in other legal arrangements; FIBO's trust terms cover trusts only. |
| `trustee` | | related: `fibo-be-tr-tr:Trustee` | Good for trusts, as above. |
| `beneficiaryOfLegalArrangement` | | related: `fibo-be-tr-tr:TrustBeneficiary` | Good for trusts, as above. |
| `protector` | | | **Gap.** FIBO has no protector. |
| `nominee` | | related: `fibo-be-oac-exec:ControllingNominee` | Partial. FIBO's nominee holds title to an asset; a BODS nominee acts for the nominator in any capacity, including as a nominee director. |
| `nominator` | related: `fibo-be-oac-cown:BeneficialOwnership` | related: `fibo-be-oac-cown:BeneficialOwner` | **The key line.** FIBO's beneficial owner is the party behind a nominee holding: what BODS calls the nominator. See [the word "beneficial"](#the-word-beneficial). |
| `rightsToProfitOrIncome` | related: `fibo-be-oac-cown:BeneficialOwnership` | | Loose. BODS' own definition calls these "beneficial ownership rights", in the economic sense. |
| `rightToProfitOrIncomeFromAssets` | related: `fibo-be-oac-cown:BeneficialOwnership` | | Loose. |
| `enjoymentAndUseOfAssets` | related: `fibo-be-oac-cown:BeneficialOwnership` | | Loose. |
| `rightsToSurplusAssetsOnDissolution` | | | **Gap.** |
| `unknownInterest`, `unpublishedInterest` | | | **Gap.** FIBO has no way to say an interest exists but its nature is unknown or withheld. |

## Relationship fields

| BODS | FIBO | Fit and what is lost |
|---|---|---|
| `interestedParty` | related: `fibo-be-oac-opty:hasOwningEntity` (ownership), `fibo-fnd-oac-ctl:hasPartyInControl` (control) | Good, except that BODS can put an Unspecified Record with a reason here. FIBO has no unknown or withheld party. |
| `subject` | related: `fibo-be-oac-opty:hasOwnedEntity`, `fibo-fnd-oac-ctl:involvesControlledThing` | Good. |
| `share.exact` | close: `fibo-be-le-lei:hasOwnershipPercentage` | Good. A single `xsd:decimal`, "if known". FIBO does not say whether 60% is written 60 or 0.60; BODS' share is a percentage from 0 to 100, so 60. |
| `share.minimum`, `maximum`, `exclusiveMinimum`, `exclusiveMaximum` | none | **Gap.** Registers publish bands ("more than 25% but not more than 50%"); FIBO holds one number. |
| `directOrIndirect` | `fibo-be-oac-opty:hasDirectOwnership`, `hasDirectOwningEntity` | Partial. FIBO names direct ownership; indirect has no term, and `unknown` has no equivalent. |
| `beneficialOwnershipOrControl` | **none** | **Gap, and a trap.** Not `fibo-be-oac-cown:BeneficialOwner`. |
| `startDate` | related: `fibo-fnd-oac-ctl:isInitiallyControlledOn` (control only) | Partial. |
| `statementDate`, `source`, `annotations`, `recordStatus` | none | **Gap.** BODS records who said what, when, and how it changed; FIBO's ownership modules model the situation, not the claim about it. |

## Records and entity types

| BODS | FIBO / OMG Commons | Fit |
|---|---|---|
| `bods:Person` (person record details) | related: `fibo-fnd-aap-ppl:Person` | Related, not matched: the BODS class is the record about a person, not the person. |
| `bods:Entity` (entity record details) | related: `cmns-org:LegalEntity` | As above. |
| `registeredEntity` | related: `cmns-org:LegalEntity`; narrow: `fibo-be-le-lei:LEIRegisteredEntity` | An entity with an LEI is one kind of registered entity. |
| `legalEntity` | related: `cmns-org:LegalEntity` | Good. |
| `arrangement` | narrow: `fibo-be-tr-tr:Trust` | Partial. FIBO's trust is also a legal entity; a BODS arrangement has "no other form of collective legal identity". |
| `anonymousEntity`, `unknownEntity`; `anonymousPerson`, `unknownPerson` | none | **Gap.** |
| `state`, `stateBody` | not yet checked | FIBO's Government Entities (GE) domain should hold these. |

## Three places to be careful

### The word "beneficial"

FIBO's `BeneficialOwner` is a "party that enjoys the benefits of ownership (such as receipt of income) of something even though its ownership (title) may be in the name of another party (called a nominee or registered owner)". That is the older, legal sense: the person behind a nominee. It is a subclass of `Owner`, and FIBO pairs it with `ControllingNominee`.

The anti-money-laundering sense that BODS uses, after FATF Recommendation 24 and the EU's AML rules, is the natural person who ultimately owns *or controls* the subject, whether through shares, votes, appointments or other means. BODS marks it on each interest with `beneficialOwnershipOrControl`, and asks publishers to say which legal definition they apply.

So a BODS beneficial owner must not be mapped to `fibo-be-oac-cown:BeneficialOwner`. In FIBO terms, a beneficial owner in the AML sense is a natural person who is a controlling party or an owner, at the end of a chain, against a legal threshold; there is no single class for it. The closest BODS counterpart to FIBO's beneficial owner is the `nominator` interest type.

### Accounting consolidation is not ownership

FIBO makes `DirectConsolidation` and `UltimateConsolidation` (GLEIF Level 2 relationships) subclasses of `EntityOwnership`, and makes `GlobalUltimateParent` a subclass of `TotalControllingInterestParty`, itself a subclass of `TotalOwner` ("party that has 100 percent ownership"). A reasoner would therefore infer that every global ultimate parent owns 100% of each entity it consolidates.

GLEIF's relationship data says only that a parent consolidates a child's accounts. A consolidating parent need not hold any shares, and GLEIF publishes no percentage. BODS republishers that carry GLEIF Level 2 data write it as other influence or control with `beneficialOwnershipOrControl` false: OpenCheck does, and so does Open Ownership's own GLEIF pipeline ([`transforms.py`](https://github.com/openownership/bodspipelines/blob/main/bodspipelines/pipelines/gleif/transforms.py), which uses the older hyphenated code `other-influence-or-control`). FIBO has a neutral path too: the properties `fibo-be-le-lei:isDirectlyConsolidatedBy` and `isUltimatelyConsolidatedBy`, which say "consolidated by" and nothing more. Use those.

### Offices are control in FIBO

FIBO keeps ownership apart from control but treats every office as control: directors, corporate officers and executives are all controlling parties. BODS records a director or senior managing official as an interest, and leaves `beneficialOwnershipOrControl` to the publisher. A register's senior managing official, recorded because no beneficial owner could be found, is a fallback, not evidence of control. Converting BODS to FIBO turns every director into a controlling party unless the conversion says otherwise.

## Where FIBO is richer

- **Partnerships.** FIBO has `Partner`, `GeneralPartner` and `LimitedPartner`. A partner is a `ConstitutionalOwner` (but not a `Shareholder`), and a general partner is also a `DeJureControllingInterestParty`. BODS has no partner interest type; see the learning [Partner interest has no interest type](../../learnings/2026-12-01-partner-interest-has-no-interest-type.md).
- **Executives.** `ChiefExecutiveOfficer`, `ChiefFinancialOfficer`, `CompanySecretary`, executive and non-executive board members.
- **Control by courts and alliances.** `CourtAppointedControl`, `Receiver`, `ControllingAlliance`, `JointControllingParty`.
- **Thresholds as classes.** `MajorityControllingParty`, `SignificantShareholder`, `TotalOwner`. BODS keeps thresholds out of the data: a share is a number or a range, and the legal threshold belongs to the publisher's definition.

## Where BODS is richer

Ranges for shares, declared-unknown and withheld parties with a reason, the direct / indirect / unknown distinction, the beneficial ownership flag, statements versus records, per-statement sources, dates and annotations, and closed relationships. These are the parts of BODS that carry provenance and absence: what a register says it does not know is data in BODS and has nowhere to go in FIBO's ownership modules.

## A worked example

A owns 60% of B's shares and holds 60% of its votes.

In BODS, one relationship statement with two interests:

```json
{
  "recordType": "relationship",
  "recordDetails": {
    "isComponent": false,
    "subject": "record-b",
    "interestedParty": "record-a",
    "interests": [
      {"type": "shareholding", "share": {"exact": 60}, "directOrIndirect": "direct", "beneficialOwnershipOrControl": false},
      {"type": "votingRights", "share": {"exact": 60}, "directOrIndirect": "direct", "beneficialOwnershipOrControl": false}
    ]
  }
}
```

In FIBO, two situations (sketched; the `ex:` names are invented):

```turtle
ex:ownership-a-b a fibo-be-oac-opty:EntityOwnership ;
    fibo-be-oac-opty:hasOwningEntity ex:A ;
    fibo-be-oac-opty:hasOwnedEntity ex:B ;
    fibo-be-le-lei:hasOwnershipPercentage 60.0 .

ex:control-a-b a fibo-fnd-oac-ctl:DeJureControl ;
    fibo-fnd-oac-ctl:hasPartyInControl ex:A ;
    fibo-fnd-oac-ctl:involvesControlledThing ex:B .

ex:A a fibo-be-oac-cctl:VotingShareholder .
```

The voting percentage has no home on the control situation. Neither side infers control from the 60% holding.

## Checking the alignment

```bash
pip install rdflib
python3 crosswalks/bods-fibo/check_alignment.py
```

On 15 December 2026 it reported 46 mappings, 0 errors and 1 warning: `www.omg.org` refused the request for the Commons Organizations module from a cloud machine, so `cmns-org:LegalEntity` was checked only by its use throughout FIBO.

## Where this should go next

- **Upstream with Open Ownership.** The natural home for an alignment is the BODS RDF vocabulary's "Mapping to other terms" page, next to the existing `foaf:primaryTopic` aliases. The [learnings](../../learnings/) linked below make the case.
- **With FIBO users.** A demonstration that loads the BODS vocabulary and FIBO's ownership and control modules side by side, with a real BODS export converted through this alignment, would test it on data.

Learnings from this crosswalk:

- [FIBO's "beneficial owner" is the nominee sense, not the AML sense BODS uses](../../learnings/2026-12-15-fibo-beneficial-owner-is-the-nominee-sense.md)
- [The BODS RDF vocabulary has no published alignment to other ontologies](../../learnings/2026-12-15-bods-rdf-vocabulary-has-no-alignment-to-other-ontologies.md)

## Sources

- graph.build, Russ Waterson, [Who owns this company, and who controls it? How FIBO models both](https://graph.build/blog/who-owns-and-controls-a-company-fibo), 10 December 2026
- FIBO `master/latest` modules, read 15 December 2026: [FND/OwnershipAndControl/Ownership](https://spec.edmcouncil.org/fibo/ontology/FND/OwnershipAndControl/Ownership/), [FND/OwnershipAndControl/Control](https://spec.edmcouncil.org/fibo/ontology/FND/OwnershipAndControl/Control/), [BE/OwnershipAndControl/OwnershipParties](https://spec.edmcouncil.org/fibo/ontology/BE/OwnershipAndControl/OwnershipParties/), [ControlParties](https://spec.edmcouncil.org/fibo/ontology/BE/OwnershipAndControl/ControlParties/), [CorporateOwnership](https://spec.edmcouncil.org/fibo/ontology/BE/OwnershipAndControl/CorporateOwnership/), [CorporateControl](https://spec.edmcouncil.org/fibo/ontology/BE/OwnershipAndControl/CorporateControl/), [Executives](https://spec.edmcouncil.org/fibo/ontology/BE/OwnershipAndControl/Executives/), [BE/Trusts/Trusts](https://spec.edmcouncil.org/fibo/ontology/BE/Trusts/Trusts/), [BE/Partnerships/Partnerships](https://spec.edmcouncil.org/fibo/ontology/BE/Partnerships/Partnerships/), [BE/LegalEntities/LEIEntities](https://spec.edmcouncil.org/fibo/ontology/BE/LegalEntities/LEIEntities/), [FND/AgentsAndPeople/People](https://spec.edmcouncil.org/fibo/ontology/FND/AgentsAndPeople/People/)
- BODS v0.4 RDF vocabulary: [bods-vocabulary-0.4.0.ttl](https://github.com/openownership/bodsld/blob/main/docs/terms/bods-vocabulary-0.4.0.ttl) and [BODS for Linked Data](https://vocab.openownership.org/)
- BODS 0.4.0 [schema reference](https://standard.openownership.org/en/0.4.0/standard/reference.html) and codelists
