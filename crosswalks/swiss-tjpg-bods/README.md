# Swiss transparency register (TJPG and TJPV) → BODS v0.4: a crosswalk

*First published as a [gist](https://gist.github.com/StephenAbbott/49d654d4a7449b05a891a337db9050a4) on 30 November 2026. This copy in the BODS registry is the maintained one from 15 December 2026.*

How the content of Switzerland's transparency register, as set by the [Federal Act on the Transparency of Legal Entities and the Identification of Beneficial Owners](https://www.fedlex.admin.ch/eli/cc/2026/323/en) (TJPG, SR 955.3) and the [Ordinance on the Transparency of Legal Entities](https://www.fedlex.admin.ch/eli/cc/2026/364/de) (TJPV, SR 955.31), both in force since 1 October 2026, maps to the [Beneficial Ownership Data Standard](https://standard.openownership.org/en/0.4.0/) (BODS) v0.4. Prepared 30 November 2026.

Totals: 60 requirements, counted from the field lists in TJPV Articles 4 to 23 and the register-level articles; 30 map directly, 14 with a convention or a small difference in meaning, 12 have no field or code (free text at best), 4 are register administration and out of scope for BODS. The count is a judgement, not an official figure.

## Summary

Switzerland has said what its transparency register holds, but not yet in what format. The TJPG (SR 955.3) and the TJPV (SR 955.31) have been in force since 1 October 2026. They define the content of every report field by field. The data format and the interface are left to a later EJPD ordinance (TJPV Arts 41 and 48(2)), which has not been published. That makes this a good moment to show how the content maps to the Beneficial Ownership Data Standard (BODS) v0.4.

Most of it maps cleanly:

- **People** (TJPV Art 10): names, date of birth, nationalities and place of residence map to a BODS person statement.
- **Entities** (Arts 11, 19, 23): name, seat and UID map to an entity statement. The UID goes under an org-id scheme. Legal form has no field of its own.
- **Kind of control** (Arts 12–14): a holding is a `shareholding` or `votingRights` interest, and control by other means is `otherInfluenceOrControl` or one of the more specific types. Direct or indirect maps to `directOrIndirect`. The three bands map to `share` minimum and maximum values.
- **Trusts and fiduciary holdings** (Art 15): a trust is an `arrangement` with subtype `trust`, with `settlor`, `trustee` and `beneficiaryOfLegalArrangement` interests. A fiduciary holding maps to the `nominee` and `nominator` interest types.
- **Listed parents** (Art 16) map to `publicListing`.
- **No owner, or owners not identified** (Arts 20 and 21) map to BODS' unspecified-party reasons plus `seniorManagingOfficial`.

Six things fit less well, and they are what the rest of this document is about:

1. **Indirect extent means something different.** For indirect control the register records the size of the holding that enters the reporting entity, not the owner's look-through share (Art 13(3)). A BODS `share` on an indirect relationship would usually be read as the owner's own share.
2. **Acting in concert has no field.** Holdings of persons acting together are added up (Art 13(2)). BODS can say this in `details`, or by modelling the group as an arrangement.
3. **The chain is reported only sometimes.** It is reported only with two or more intermediaries, a trust or fiduciary, or a sanctioned owner (Art 15). So many indirect relationships arrive with no components. BODS allows that, but a reader cannot tell "not required" from "not known".
4. **Capital or votes is not said.** A report says "participation" and a band, not whether the band is capital or votes (worked example 1.2).
5. **Register-level data sits outside BODS.** Annotations by the authority, discrepancy reports, risk categories and the reporting person's function have no BODS home. Some fit BODS annotations; the rest are out of scope.
6. **The identifiers are not public.** The AHV number and the register's own person number are not allowed as BODS person identifiers, and the register is not public in any case.

The last part looks at credentials. The DIDAS and WE BUILD work treats a dated register extract, or an attestation of ownership, as something a wallet can hold. BODS is a natural content model for that, so a BODS-shaped register would make such credentials cheaper to build.

## Sources and how to read the tables

**Legal texts** (from fedlex, in German, French and English where available):

- Bundesgesetz über die Transparenz juristischer Personen und die Identifikation der wirtschaftlich berechtigten Personen (TJPG), SR 955.3, BBl 2025 2900, in force 1 October 2026.
- Verordnung über die Transparenz juristischer Personen (TJPV), SR 955.31, in force 1 October 2026.
- The explanatory report on the TJPV (June 2026). Its annex, pages 77 to 91, has 13 worked examples, each with a chart and the exact report the entity would file.
- The pilot ordinance and the amendment to the Anti-Money Laundering Act (BBl 2025 2899), for context only.

**Standard:** BODS v0.4, read against the schema and codelists OpenCheck validates with.

**Other input:**

- The DIDAS blog post ["Register verwalten, oder systemisch gestalten"](https://www.didas.swiss/de/2026/02/02/register-verwalten-oder-systemisch-gestalten/) (2 February 2026) and [DIDAS use case #33](https://github.com/DIDAS-swiss/use-case-repository/issues/33) on register extracts as credentials.
- The WE BUILD consortium's ownership, control and beneficial ownership rulebooks for the European Business Wallet, which are built on BODS.

**How to read the tables.** Each table has four columns: the Swiss provision, the BODS v0.4 field, how well it fits, and notes. Fit is one of:

- **Direct**: the BODS field means the same thing.
- **With care**: it maps, but a convention is needed, or the meaning differs slightly.
- **Details only**: BODS has no field. The value can go in a `details` string or an annotation, but no tool will read it.
- **Gap**: nothing fits. It needs an extension, or a change to BODS.
- **Out of scope**: register administration that a BODS publication would not carry.

Article numbers are TJPV unless marked TJPG. "Report" means what the reporting entity files; "register" means what the registering authority holds.

## The reporting entity (Arts 11, 19 and 23)

Every report is about one legal entity, and every BODS statement in it would carry that entity's `recordId` as its `declarationSubject`.

| Swiss provision | BODS v0.4 field | Fit | Notes |
| --- | --- | --- | --- |
| Art 11: name (Firma or Name) | entity `name` | Direct | Swiss entities often have names in several languages. Extra names go in `alternateNames`. |
| Art 11: legal form | `entityType.details` | Details only | BODS has no legal-form field. `entityType.type` is `registeredEntity`. An ISO 20275 ELF code could go in `details` or an extension, if one clearly fits. |
| Art 11: commune, postcode and country of the seat | `addresses[]` with `type: registered`, `address`, `postCode`, `country` | With care | The seat is a commune, not a street address. `address` holds the commune name. |
| Art 11: UID, or an equivalent foreign number | `identifiers[]` | Direct | Swiss UID under `CH-FDJP`, org-id's entry for the commercial register, which says every registered company has had a UID since 2011. An entity with a UID but no commercial-register entry has no org-id scheme yet. A foreign number takes that country's org-id scheme. |
| (implied by the seat) | `jurisdiction` | Direct | `CH` for Swiss entities; the home country for foreign ones. |
| Art 19: name and function of the person who filed the report | `source.assertedBy[].name` | With care | `assertedBy` has only `name` and `uri`. The function needs an extension, as Open Ownership has discussed ([data-standard #626](https://github.com/openownership/data-standard/issues/626)). |
| Art 19: opting out of electronic communication | none | Out of scope | Correspondence with the authority, not ownership data. |
| Art 23: a foreign legal person reports which TJPG Art 2(1)(b) ground applies (a registered Swiss branch, effective management in Switzerland, or Swiss property) | none | Details only | An annotation on the entity statement can say it. A structured field would need an extension. |
| Art 23: Swiss representative or address for service | `addresses[]` with `type: alternative` | Gap | An entity address cannot be typed `service` in BODS (that type is for people), and an address has no label. A representative is not an owner, so no relationship fits. An annotation is the honest fallback. |
| Source of each statement | `source.type` | Direct | `selfDeclaration` for the entity's report; `officialRegister` for data the authority takes from the commercial register (Art 40). |

## Beneficial owners and fallback persons (Arts 10, 20 and 21)

| Swiss provision | BODS v0.4 field | Fit | Notes |
| --- | --- | --- | --- |
| Art 10: surname and first names | `names[]` with `type: legal`, `familyName`, `givenName`, `fullName` | Direct |  |
| Art 10: date of birth | `birthDate` | Direct | Full date. A public view might reduce it to year and month; the register is not public. |
| Art 10: nationalities | `nationalities[]` (`name`, `code`) | Direct | Several allowed. |
| Art 10: commune, postcode and country of residence | `addresses[]` with `type: residence` | With care | A commune, not a street address. |
| Art 10: AHV number checked against the central database | none | Gap, by design | BODS keeps person identifiers for `{ISO3}-PASSPORT`, `-TAXID` and `-IDCARD`. The AHV number is not a tax number, is not shown on extracts (Art 46) and should not be published. |
| Art 10: passport or ID copy when there is no AHV number | `identifiers[]` with `CHE-PASSPORT` or `{ISO3}-IDCARD` | With care | The copy is evidence, not data. Only the number could map, and only if it were published. |
| Art 46: the register's non-speaking person number | an `identifying` annotation | Details only | Not an allowed person identifier. OpenCheck puts such register keys in an annotation for the same reason. |
| Art 20 and TJPG Art 4(2): no one reaches the threshold, so the top member of the executive body is reported | relationship with `seniorManagingOfficial`, `beneficialOwnershipOrControl: true`, plus an unspecified party with reason `noBeneficialOwners` | With care | Swiss law says this person "is considered to be" the beneficial owner, so `true` is defensible. `details` should say it is the fallback. Worked examples 1.5 and 3.2. |
| Art 20: the function (CEO, board chair, liquidator, administrator, in that order) | `interests[].details` | Details only | An ISO 5009 role code could be added where one clearly fits the legal form; leave it uncoded otherwise. |
| Art 20: several people share the function | one relationship each | Direct |  |
| Art 21: an owner who cannot be identified or verified | unspecified interested party, reason `subjectUnableToConfirmOrIdentifyBeneficialOwner`, with the facts in `description` | Direct | Worked example 1.4. The entity's efforts to identify the person go in `description`. |
| Art 21: the contact person (Auskunftsperson) reported instead | relationship with `seniorManagingOfficial`, `beneficialOwnershipOrControl: false` | With care | Unlike the Art 20 fallback, the contact person is not treated as an owner. `details` should say "contact person under TJPV Art 21". |
| Art 21: shareholders that did not give information | relationship to that shareholder, and above it an unspecified party with reason `interestedPartyHasNotProvidedInformation` | Direct |  |
| Mixed reports (some owners identified, some not) | both patterns in one report | Direct |  |

## Nature and extent of control (Arts 1 to 4 and 12 to 14)

The Swiss test has two thresholds. At the reporting entity, a holding counts from 25% of capital or votes (TJPG Art 4(1)). Above it, a person controls an intermediary only with more than 50% (the worked examples apply this at every level above the first). A BODS publication does not need to carry the thresholds, but a reader comparing registers will want them stated once, for example in the publication's documentation.

| Swiss provision | BODS v0.4 field | Fit | Notes |
| --- | --- | --- | --- |
| Art 12: control through a participation | `interests[].type` `shareholding` or `votingRights` | With care | A report says "participation" without saying capital or votes. In worked example 1.2 one person reaches the band through votes alone. See open questions. |
| Art 12 and 14: control by other means | `otherInfluenceOrControl`, or a more specific type such as `appointmentOfBoard`, `rightsGrantedByContract` or `controlViaCompanyRulesOrArticles` | Direct | Art 14 requires a description of how control is exercised, which goes in `details`. Worked example 1.3 (the right to appoint or remove most of the board) is `appointmentOfBoard`. |
| Art 12: direct or indirect | `interests[].directOrIndirect` | Direct |  |
| Art 12: alone or in concert | none | Details only | See "acting in concert" below. |
| Art 13(1): band ≥25% and ≤50% | `share` with `minimum: 25`, `maximum: 50` | Direct |  |
| Art 13(1): band >50% and ≤75% | `share` with `exclusiveMinimum: 50`, `maximum: 75` | Direct |  |
| Art 13(1): band >75% | `share` with `exclusiveMinimum: 75`, `maximum: 100` | Direct |  |
| Art 13(2): holdings of persons acting in concert are added together | none | Gap | The band describes the group's combined holding, not each person's. |
| Art 13(3): for indirect control, the extent is the holding that enters the reporting entity | `share` on the indirect relationship | With care | Not the owner's look-through share. In example 2.1 the owner holds 100% of B AG, which holds 40% of A AG: the register says ≥25% and ≤50%. In example 3.1 the owner holds 60% of B GmbH, which holds 30%: the register says 30%, where a look-through reading gives 18%. |
| Art 14: a band for control by other means, if a holding can be determined | `share` | Direct | Otherwise no `share`. Example 1.3 reports none. |
| Start of control | `interests[].startDate` | Gap in the source | The TJPV asks for no date. BODS does not require one, but a reader cannot then say since when someone has had control. |

**Indirect extent.** BODS does not define `share` on an indirect relationship precisely, and many publishers put the owner's effective share there. A Swiss publication should state its convention, for example with an annotation on each indirect interest, or in `details` ("extent of the holding entering the subject, TJPV Art 13(3)"). Where the chain is reported, the extent can sit where it belongs: on the component relationship from the last intermediary to the reporting entity.

**Acting in concert.** Two options:

1. Keep one relationship per person and say in `details` that the band is the group's combined holding, naming the others.
2. Model the group as an entity of type `arrangement` (subtype `other`), with the group's holding on one relationship and each member's interest in the arrangement on its own. This is the approach Open Ownership suggested for shared ownership. It keeps the band honest, at the cost of a node that is not a legal person.

Option 2 fits the data better. Option 1 is simpler for readers who only want a list of owners.

## The chain, trusts, foundations, fiduciaries and exempt holders (Arts 4 to 9 and 15 to 18)

### When the chain is reported

The entity reports the intermediaries between itself and an indirect owner only if one of three things is true (Art 15(1)):

- the chain has two or more intermediaries;
- the chain includes a trust or a fiduciary relationship (a fiduciary counts as one link: worked example 2.4); or
- an owner is subject to asset-freezing measures under the Embargo Act or the Act on foreign politically exposed persons' illicit assets.

In BODS the owner's relationship with the reporting entity is the primary relationship (`directOrIndirect: indirect`). When the chain is reported, each link becomes its own relationship with `isComponent: true`, and the primary relationship lists them in `componentRecords`. When it is not reported, the indirect relationship stands alone. BODS allows that, but a reader cannot tell "not required to report" from "not known". An annotation such as "chain not reported: one intermediary (TJPV Art 15)" would close the gap.

The sanctions trigger is a different kind of fact. BODS records political exposure but not sanctions. The register knows why the chain was reported; a BODS publication should not say so unless the register decides sanctions status is publishable. That decision is out of scope here.

### The table

| Swiss provision | BODS v0.4 field | Fit | Notes |
| --- | --- | --- | --- |
| Art 15(2)(a) and (b): Art 10 or 11 data for each person or entity in the chain | person and entity statements, component relationships | Direct | Worked example 2.3 lists only name and UID for each company in the chain. |
| Art 15(2)(c): whether a fiduciary is the principal (Auftraggeber) or the fiduciary (Treuhänder) | `nominator` and `nominee` interest types | Direct | Example 2.4: Person 2 holds 100% of A AG for Person 1. Person 2 to A AG is a `nominee` interest; Person 1 to A AG is the indirect primary relationship, with a `nominator` interest. |
| Art 15(2)(d)(1): the trust's name, governing law, and UID or foreign number | entity with `entityType.type: arrangement`, `subtype: trust`; `name`; `identifiers`; `jurisdiction` | With care | A trust's governing law is not quite a jurisdiction of registration. Use `jurisdiction` for it and say so in `details`. Example 2.6 also reports postcode and country of seat, which go in `addresses`. |
| Art 15(2)(d)(2): the trustee and the trust's other owners, with roles | `trustee`, `settlor`, `protector`, `beneficiaryOfLegalArrangement` | Direct | Example 2.6 reports all five people as owners of A AG with roles "trustee, settlor, beneficiaries", extent >75%. |
| Art 15(2)(d)(3): whether the trust is discretionary | none | Gap | Belongs on the trust's entity statement. An extension (`discretionary: true`), or `entityType.details` meanwhile. |
| Art 5: control over a trust by deciding on assets, distributions, beneficiaries, trustees or revocation | `otherInfluenceOrControl` on the trust, `details` naming the power | Details only | BODS has no trust-power codelist. |
| Art 6: a class of beneficiaries when none is named | none | Gap | BODS needs a party. An unspecified party with the class in `description` is the nearest fit. |
| Art 7: entity controlled by a Swiss foundation: founder, named beneficiaries, classes of beneficiaries, people who appoint the representatives | `settlor`, `beneficiaryOfLegalArrangement`, `appointmentOfBoard`, with "foundation" in `details` | With care | The foundation itself is a `registeredEntity`. The interest types were written for arrangements, but they carry the meaning. |
| Art 8: entity controlled by a Swiss association | `otherInfluenceOrControl`, or the fallback pattern | Direct | Fallback as in Art 20. |
| Art 9: limited partnership for collective investment: owners of the general partner | relationships with the general partner, as a chain | Direct |  |
| Art 4: acting in concert, defined as coordinating behaviour to exercise control | see the previous section | Gap |  |
| Art 16: listed parent holding 25–75%: its Art 11 data and the exchange's name, seat and country | entity with `publicListing.hasPublicListing: true` and `securitiesListings[]` (`stockExchangeName`, `stockExchangeJurisdiction`, and `marketIdentifierCode` where known) | Direct | Above it, an unspecified party with reason `interestedPartyExemptFromDisclosure`. |
| Art 17: pension institution | entity statement and relationship; above it, `interestedPartyExemptFromDisclosure` | Direct |  |
| Art 18: contractual investment fund: the fund management company | the same pattern, with the fund management company as the interested party | With care | The holding is for the fund's investors, not the company's own. `details` should say so. |

## What the register itself holds (Arts 39, 40, 43, 45 to 47, 55, 61 and 64; TJPG Arts 21, 24 and 46)

The register is more than the reports. It keeps history, corrections, discrepancy reports, annotations and risk categories, and it produces confirmations and extracts. BODS was built for publishing ownership statements and their history, so the first half of this table fits well and the second half mostly does not.

| Swiss provision | BODS v0.4 field | Fit | Notes |
| --- | --- | --- | --- |
| TJPG Art 21(3): changes must be traceable in time | a new statement for each change, same `recordId`, `recordStatus: updated`, `statementDate` | Direct | This is how BODS keeps history. |
| Art 39(3): a change in holding is reported only when it crosses a band | `recordStatus: updated` only when the band changes | Direct | The band is what is published, so nothing is lost. A reader should not read a long-unchanged statement as an unchanged exact holding. |
| Art 39(4): name, form and seat changes come from other registers | `source.type: officialRegister` on those statements | Direct |  |
| Art 40: changes carried across entries; the authority corrects obvious errors | `annotations[]` with `motivation: correcting` | Direct | Example in the report: "Newca AG" corrected to "Newco AG". |
| Art 43 and TJPG Art 24(3): deleted entries are kept | `recordStatus: closed` with `endDate` on the interests | Direct |  |
| TJPG Art 46(2): retention for ten years | none | Out of scope | A retention rule, not data. |
| Art 45: confirmation of entry (entity data, corrections, date of the last report, date of the last entry, date of issue) | `publicationDetails.publicationDate`, `statementDate` | With care | A confirmation is a small BODS package about one entity. "Date of the last report received" and "date of the last entry" are two different dates, and BODS holds one `statementDate` per statement. |
| Art 46: full extract (owners, person number, fallback flag, Art 21 information, annotations, dates, deleted data) | a BODS package of all current and closed statements about the entity | Direct | The fallback flag is the `seniorManagingOfficial` pattern. No AHV number is shown. |
| Art 47: partial extract, with the count of annotations | a BODS package of a subset | Details only | BODS has no field for "there are N annotations you cannot see". |
| Art 55: discrepancy report (date, author, entity, information in dispute, reason a–h) | `annotations[]` with `motivation: commenting`, pointing at the disputed field | With care | Pointer, date and description fit. Author and reason code would need an extension. Whether discrepancy reports should be published at all is a policy question. |
| Art 61: annotation by the authority (number, author, dates, UID, status, reason, flag for additional information) | `annotations[]` with `motivation: commenting` | With care | The fields beyond pointer, description and date need an extension. This is the closest BODS comes to a register's own flags on an entry. |
| Art 64: risk category (high, medium, low; any annotation means at least medium) | none | Out of scope | An internal supervisory rating. It should not be in a BODS publication. |
| Art 48: access by platform or interface; search by name or UID | none | Out of scope | Access rules. The interface format is what the EJPD ordinance will set. |

## The worked examples in BODS

The annex to the explanatory report shows what an entity would file in 13 cases. Each maps to BODS as follows. "Primary" is the relationship between the owner and the reporting entity.

| Example | What the register gets | BODS shape |
| --- | --- | --- |
| 1.1 Direct, capital | Person 3, direct, >50% ≤75% | One person, one `shareholding`, `direct`, `exclusiveMinimum: 50`, `maximum: 75`. |
| 1.2 Direct, capital and votes | Person 1 >75%; Person 2 >50% ≤75% (from votes) | Person 1 `shareholding`; Person 2 `votingRights`, if the register knew it was votes. The report says only "participation". |
| 1.3 Other means | Person 1, right to appoint or remove most of the board, direct, no extent | `appointmentOfBoard`, `direct`, no `share`. |
| 1.4 Partly identified | Person 1 ≥25% ≤50%; contact person (chair of the executive board) for Person 2 | Person 1 `shareholding`. An unspecified party, reason `subjectUnableToConfirmOrIdentifyBeneficialOwner`, with the identification efforts in `description`. The contact person as `seniorManagingOfficial`, not an owner. |
| 1.5 Below threshold | Fallback: Person 6, chair of the executive board | `seniorManagingOfficial`, `beneficialOwnershipOrControl: true`, plus `noBeneficialOwners`. |
| 2.1 Vertical chain, one link | Person 4, indirect, ≥25% ≤50% (B AG's 40%) | Primary only, `indirect`. No components (one intermediary). |
| 2.1, second case | Person 2, indirect, >75% (B AG's 100%) | As above. |
| 2.2 Horizontal | Person 8, indirect, ≥25% ≤50% (B AG 10% plus C AG 20%) | Primary only. Two intermediaries side by side are one level, so no chain is reported. The 30% is a sum the register states but does not show. |
| 2.3 Two links, one by other means | Person 3, indirect, >75%; chain A AG ← B AG ← C AG with name and UID | Primary plus three components: C AG to B AG `appointmentOfBoard`; B AG to A AG `shareholding` 100%; Person 3 to C AG `shareholding` (extent not reported). |
| 2.4 Fiduciary | Person 1 (principal), indirect, >75%; Person 2 (fiduciary) in the chain | Primary Person 1 to A AG with `nominator`; component Person 2 to A AG `nominee` with the >75% band. |
| 2.5 Fiduciary plus a company | Person 8 (principal), indirect, ≥25% ≤50%; chain B AG and Person 9 (fiduciary) | Primary plus components: B AG to A AG `shareholding`; Person 9 to B AG `nominee`. See the sketch below. |
| 2.6 Trust | Persons 1–5 with roles; trust B with UID, name, postcode and country; >75% | Trust as `arrangement`/`trust`. Trustee (Person 5) to A AG `shareholding` as a component, held for the trust. Each person's primary relationship to A AG carries their trust role. |
| 3.1 Direct and indirect | Person 1 direct >50% ≤75%; Person 2 indirect ≥25% ≤50% | Two primaries. Person 2's band is B GmbH's 30%, not Person 2's own 18% look-through. |
| 3.2 Below threshold at both levels | Fallback: Person 11 | As 1.5. |

### Sketch: example 2.5

Person 8 has Person 9 hold shares in B AG as a fiduciary. B AG holds 30% of A AG. Ids are shortened.

```json
[
  {"statementId": "s-a", "recordId": "a-ag", "recordType": "entity",
   "recordDetails": {"entityType": {"type": "registeredEntity", "details": "Aktiengesellschaft"},
     "name": "A AG", "jurisdiction": {"name": "Switzerland", "code": "CH"},
     "identifiers": [{"scheme": "CH-FDJP", "id": "CHE-000.000.001"}]}},
  {"recordId": "b-ag", "recordType": "entity", "recordDetails": {"name": "B AG", "...": "..."}},
  {"recordId": "p8", "recordType": "person", "recordDetails": {"personType": "knownPerson", "...": "Art 10 data"}},
  {"recordId": "p9", "recordType": "person", "recordDetails": {"personType": "knownPerson", "...": "Art 10 data"}},

  {"recordId": "b-in-a", "recordType": "relationship",
   "recordDetails": {"isComponent": true, "subject": "a-ag", "interestedParty": "b-ag",
     "interests": [{"type": "shareholding", "directOrIndirect": "direct",
       "share": {"minimum": 25, "maximum": 50}, "beneficialOwnershipOrControl": false}]}},
  {"recordId": "p9-in-b", "recordType": "relationship",
   "recordDetails": {"isComponent": true, "subject": "b-ag", "interestedParty": "p9",
     "interests": [{"type": "nominee", "details": "Fiduciary (Treuhänder) for Person 8",
       "beneficialOwnershipOrControl": false}]}},

  {"recordId": "p8-in-a", "recordType": "relationship",
   "recordDetails": {"isComponent": false, "subject": "a-ag", "interestedParty": "p8",
     "componentRecords": ["b-in-a", "p9-in-b"],
     "interests": [{"type": "nominator", "directOrIndirect": "indirect",
       "details": "Principal (Auftraggeber). Extent is B AG's holding in A AG (TJPV Art 13(3))",
       "share": {"minimum": 25, "maximum": 50}, "beneficialOwnershipOrControl": true}]}}
]
```

Two choices in the sketch are worth checking with Open Ownership. First, Person 8's primary interest could be `nominator` or `shareholding`; `nominator` says how the control works, `shareholding` says what it rests on. Second, the extent appears both on the component (where it belongs) and on the primary (where the register puts it). The `details` sentence is what stops a reader taking it for Person 8's own share.

## Gaps and proposals

The gaps fall into three groups: things a Swiss publisher can solve with conventions today, things that need an extension, and things worth raising with Open Ownership for a future BODS version.

### Conventions a Swiss publisher could adopt now

1. **Say what an indirect extent means.** On every indirect interest, a `details` sentence or annotation stating that the band is the holding entering the reporting entity (Art 13(3)), and putting the same band on the last component when the chain is reported.
2. **Say when a chain was not required.** An annotation on an indirect relationship without components: "chain not reported: fewer than two intermediaries (TJPV Art 15(1))".
3. **Tell the fallback person from the contact person.** The Art 20 fallback is `seniorManagingOfficial` with `beneficialOwnershipOrControl: true` and `noBeneficialOwners`; the Art 21 contact person is `seniorManagingOfficial` with `false` and `subjectUnableToConfirmOrIdentifyBeneficialOwner`.
4. **Model acting in concert as an arrangement** (subtype `other`), as Open Ownership has suggested for shared ownership, with the group's band on the group's relationship.
5. **Use `correcting` annotations** for the authority's corrections, and `commenting` annotations for its own notes on an entry.
6. **Keep register-only identifiers out of `identifiers`.** The AHV number never; the person number, if published at all, as an `identifying` annotation.

### Extensions

| Need | Proposed extension | Prior work |
| --- | --- | --- |
| The reporting person's function (Art 19) | `assertedBy[].role` | [data-standard #626](https://github.com/openownership/data-standard/issues/626) |
| Whether a trust is discretionary (Art 15(2)(d)(3)) | `discretionary` on an arrangement's record details | none known |
| Legal form as a code | `legalForm` with an ISO 20275 ELF code | OpenCheck writes legal-form words to `entityType.details` today |
| The grounds that bring a foreign entity into the register (Art 23) | `registrationGrounds` with a short Swiss codelist | none known |
| Author and reason code of a discrepancy report or annotation (Arts 55, 61) | properties on the annotation | none known |

### Worth raising with Open Ownership

- **What `share` means on an indirect relationship.** Switzerland is not the only register that records the holding entering the subject rather than the look-through share. A sentence in the BODS documentation, or a flag, would help every publisher.
- **Shares that might be capital or votes.** A register that records "participation" without saying which needs a way to say so. A `shareholding` with `details` is wrong for vote-only cases; `unknownInterest` loses the band.
- **A class of beneficiaries** (Art 6 and Art 7), which BODS cannot name as a party.
- **"Not required to report" versus "not known".** The unspecified-reason codelist covers missing owners, but not a chain left out by rule.

### Out of scope for BODS

Risk categories (Art 64), access rules (Art 48), retention (TJPG Art 46(2)), electronic-communication preferences (Art 19(c)), and the reason a chain was reported when it is a sanctions measure. These belong to the register's own data model, not to a publication about ownership.

## Credentials and wallets: DIDAS, WE BUILD and dated extracts

The Swiss register is not public, so most people who need its content will see it second-hand: as an extract (TJPG Art 28, TJPV Arts 45 to 47), or as something derived from one. That is where verifiable credentials come in.

**DIDAS.** DIDAS's blog post of 2 February 2026 argues that the register is a chance to build digital capability into the system, not only to administer a list. It describes graduated disclosure through the Swiss e-ID wallet (SWIYU) and points to the LEI and vLEI. It does not mention BODS. DIDAS use case #33 proposes a dated register extract as a credential, and its own review notes that such a credential shows what the register held on a date, not that the owners are right. A comment on #33 now points to the WE BUILD rulebooks and BODS.

**WE BUILD.** The ownership, control and beneficial ownership rulebooks for the European Business Wallet are built on BODS, and the interest type takes the BODS list of 23 values. Two open points in that work match gaps found here:

- The rulebooks cannot yet say "no beneficial owner" or "exempt". The Swiss fallback (Art 20), the unidentified owner (Art 21) and the exempt holders (Arts 16 to 18) all need that.
- An attestation states the result, and the chain is optional, carried through `componentRecords`. That matches the Swiss rule that the chain is reported only sometimes (Art 15). The WE BUILD work also asks for the threshold and method to be recorded, which is the indirect-extent point in this crosswalk.

**What the crosswalk adds.** If the EJPD format ordinance (TJPV Art 41) chooses BODS, or something that maps to it cleanly, three things follow:

1. A dated extract can be issued as a BODS package, and a credential can carry it or hash it without a new data model.
2. The same statements can feed a WE BUILD attestation, with the Swiss conventions above stated once.
3. Reports could also be submitted as BODS, so that an attested holding from one entity's report could feed another's.

A credential shows that the register said something on a date. It does not show that the register was right. Every use of these credentials should keep that distinction, as use case #33's review already does.

## Open questions

**For the Swiss authorities (EJPD, the register's operators):**

1. Will a report say whether a participation is in capital or votes? Worked example 1.2 suggests the form does not ask.
2. What will the format and interface ordinance (TJPV Arts 41 and 48(2)) specify, and when? Is a BODS-compatible format under consideration?
3. For acting in concert, does the register store the group, or only each person with the combined band?
4. Is the register's person number stable over time, and could it ever be shared with financial intermediaries in machine-readable form?
5. Will extracts be available in a structured format as well as on paper or PDF?

**For Open Ownership:**

6. Is the arrangement pattern (subtype `other`) still the recommended way to model persons acting in concert?
7. On a principal's indirect relationship through a fiduciary, is `nominator` or `shareholding` the better primary interest?
8. Should BODS document what `share` means on an indirect relationship, and say how to mark a register's convention?
9. Is there appetite for a `discretionary` flag on trusts, and for naming a class of beneficiaries?
10. Should `beneficialOwnershipOrControl` be `true` for a fallback senior manager where the law deems them the beneficial owner? OpenCheck currently writes `false` for Estonia's comparable rows.

---

Related crosswalks: [AMLA final draft CDD RTS → BODS v0.4](../amla-cdd-rts-bods/README.md) · [EU beneficial ownership formats → BODS v0.4](../eu-2026-2354-bods/README.md). Corrections welcome.
