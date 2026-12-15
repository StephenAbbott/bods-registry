# AMLA's final draft customer due diligence standards → BODS v0.4: a crosswalk

*First published as a [gist](https://gist.github.com/StephenAbbott/a85da75161469de76e335def4102a7a8) on 10 November 2026. This copy in the BODS registry is the maintained one from 15 December 2026.*

How the data requirements in the [final draft regulatory technical standards on customer due diligence](https://www.amla.europa.eu/document/download/e15ab2e5-4074-4de8-bb9d-613dd8b7fdd1_en?filename=Final%20Report%20-%20draft%20RTS%2028%281%29%20AMLR.pdf) (CDD RTS) from the EU's Anti-Money Laundering Authority (AMLA) map to the [Beneficial Ownership Data Standard](https://standard.openownership.org/en/0.4.0/) (BODS) v0.4.

**Status of the text:** AMLA's final report is dated 30 September 2026 and was sent to the European Commission on 1 October 2026 under Article 28(1) of Regulation (EU) 2024/1624 (AMLR). The Commission has not yet adopted it and may amend it. Article numbers below are those of the final draft.

**Fit:** ✅ maps to an existing field or code · 🟡 a field exists but doesn't fully match · ⬜ no field or code yet (free text or annotation only).

Totals: 57 requirements; 34 map directly, 13 partly, 10 have no field yet. Rows are split where part of a requirement fits and part doesn't, so the count is a judgement, not an official figure.

## What is and isn't covered

The CDD RTS is a rulebook for customer due diligence, not a data specification, and most of it is outside what an ownership data standard holds. This crosswalk covers the parts that describe who a customer is, who owns and controls it, and where that information came from.

Left out: the purpose and intended nature of a business relationship (Articles 16 and 20); source of funds and source of wealth (Article 23); transaction scrutiny (Articles 22 and 24); virtual IBANs (Article 9); how identity is verified remotely (Article 7); powers of representation (Article 14); collective investment undertakings (Article 15); e-money risk factors (Article 26); and when or how often to screen (Articles 17(2)–(3) and 25(2)(d)–(f)).

Three BODS v0.4 points are worth knowing before reading the table:

- **Nominee arrangements** are an entity statement in their own right (`entityType.type` `arrangement`, `subtype` `nomination`). The nominee and nominator are linked to that entity with `nominee` and `nominator` interests, and the arrangement is linked to the company with `shareholding` or `boardMember`. See [Representing nominee arrangements](https://standard.openownership.org/en/0.4.0/standard/modelling/repr-nominations.html).
- **Indirect ownership** through a chain is a relationship statement whose `componentRecords` list the records that make up the chain, so the layers between a customer and its beneficial owner can be counted.
- **Every statement has its own `source`**, `statementDate` and `recordStatus`. Two sources describing the same company are two sets of statements, which is what lets them be compared.

BODS country codes are ISO 3166-1 alpha-2; Article 3(1)(a) accepts any ISO 3166 code or the full country name.

| Article | What the draft standards require | Where it goes in BODS v0.4 | Fit | Note |
|---|---|---|---|---|
| **Identifying people (Arts 2–6, 18)** | | | | |
| 2(1) | All names: first name(s) and surname(s), as on the identity document | `names[]` with `givenName`, `familyName`, `fullName` (name `type`: `legal`) | ✅ Maps | `fullName` is required alongside the parts |
| 3(1)(a) | Address: country, by full name or ISO 3166 code | `addresses[].country` (`name` and `code`) | ✅ Maps | BODS uses ISO 3166-1 alpha-2 |
| 3(1)(b)–(c) | Address: city, postal code and state; street, building, apartment and post-box numbers | `addresses[].address`, `postCode` | 🟡 Partly | One address line plus `postCode` and `country`; no separate street, number or city |
| 3(2) | Senior managing officials: the entity's registered office instead of a home address | Person `addresses[]`, type `service` | ✅ Maps |  |
| 4 | Place of birth, as on the identity document | `placeOfBirth` (an Address object) | ✅ Maps |  |
| 18(1)(a)(iii) | Date of birth | `birthDate` | ✅ Maps | BODS also accepts YYYY or YYYY-MM |
| 5 | Nationalities, recording every one declared | `nationalities[]` | ✅ Maps |  |
| 18(1)(a)(iv); recital 6 | Statelessness, refugee or subsidiary protection status | None | ⬜ No field yet | A BODS Country object needs a name; there is no agreed way to say 'stateless' |
| 6(1), 6(3) | Identity document, passport or equivalent used to verify identity | `identifiers[]` with scheme `{country}-PASSPORT`, `-IDCARD` or `-TAXID` | 🟡 Partly | Type and number fit; no expiry date; a copy of the document can only be linked |
| **Identifying legal entities (Arts 2, 18; Annex I)** | | | | |
| 2(2) | Legal name | `name` | ✅ Maps |  |
| 2(2) | Trade name, where it differs from the legal name | `alternateNames[]` | ✅ Maps | The list is untyped, so nothing marks a name as a trade name |
| 18(1)(b)(i) | Legal form | `entityType.details` (free text) | 🟡 Partly | No legal form field and no link to ISO 20275 Entity Legal Form (ELF) codes |
| 18(1)(b)(iii) | Address of the registered or official office | `addresses[]`, type `registered` | ✅ Maps | Address structure as Article 3 above |
| 18(1)(b)(iv) | Registration number, tax identification number or Legal Entity Identifier (LEI), where available | `identifiers[]` with an org-id.guide `scheme` (LEI: `XI-LEI`) | ✅ Maps |  |
| Annex I(b)(i) | Unique identifier constructed by the sending Member State for cross-border identification | `identifiers[]` with `schemeName` | ✅ Maps | A scheme code for the eIDAS legal person identifier needs agreeing |
| Annex I(b)(ii) | Principal place of business; country of creation | `addresses[]`, type `business`; `jurisdiction` | ✅ Maps |  |
| Annex I(b)(iii) | Names of the legal representatives | Person statement plus relationship | 🟡 Partly | No 'legal representative' interest type |
| Annex I(b)(iv) | Persons holding shares or a directorship in nominee form, with their nominee status | Nomination entity (`arrangement` / `nomination`) with a `nominee` interest | ✅ Maps | See Article 11(2)(b) |
| **Ownership and control structure (Art 11, Art 21)** | | | | |
| 11(2) | Every legal entity and arrangement between the customer and its beneficial owners | Entity and relationship statements; `isComponent` and `componentRecords` for indirect chains | ✅ Maps | The heart of BODS |
| 11(2)(a) | Legal form of each intermediate entity or arrangement | `entityType.type` and `subtype`; `entityType.details` | 🟡 Partly | Type of entity fits; the legal form itself is free text |
| 11(2)(b) | Existence of nominee directors or shareholders | Nomination entity with `nominee` and `nominator` interests, holding `shareholding` or `boardMember` in the company | ✅ Maps | `nominee` and `nominator` were added in BODS v0.4 |
| 11(2)(c) | Jurisdiction of incorporation or registration | `jurisdiction` | ✅ Maps |  |
| 11(2)(d) | For a trust, the jurisdiction of its governing law | `jurisdiction` | 🟡 Partly | BODS defines it as where the arrangement was registered or created, which may differ from its governing law |
| 11(2)(e) | Shares or voting rights held by each entity or arrangement, as a percentage | `interests[]` of type `shareholding` or `votingRights` with `share` | ✅ Maps | BODS can also record ranges |
| 11(2)(e) | Subdivision by class or type of shares | None | ⬜ No field yet | Free-text `interests[].details` only |
| 11(2)(f) | Regulated market on which an intermediate entity's securities are listed | `publicListing.securitiesListings[]` (`marketIdentifierCode`, `stockExchangeName`, `stockExchangeJurisdiction`, `security`) | ✅ Maps |  |
| 11(2)(f) | Number and percentage of shares listed | None | ⬜ No field yet |  |
| 11(4)(a) | Number of intermediate layers between the customer and the beneficial owner | Counted from the relationship statements | ✅ Maps | Computed, not stored |
| 11(4)(b) | Legal arrangements or similar legal entities in any layer | `entityType.type` `arrangement`, `subtype` `trust` | ✅ Maps | A foundation is a `legalEntity`; only `entityType.details` says it is trust-like |
| 11(4)(c) | Customer or any layer entity registered in a high-risk jurisdiction | `jurisdiction.code` joined to a published list | ✅ Maps | The draft does not define 'high-risk jurisdictions', so the list is the reader's choice |
| 11(4)(d) | Nominee shareholders or nominee directors involved in the structure | `nominee` and `nominator` interests | ✅ Maps |  |
| 21(d) | Enhanced due diligence: analysis or expert opinion on the rationale for the structure | None | ⬜ No field yet | A document; an annotation can link to it |
| **Trusts and similar arrangements (Arts 12–13)** | | | | |
| 12(1)(a) | Description of the class of beneficiaries and its characteristics | Unspecified person record with `description` | 🟡 Partly | The reason codes don't describe a class |
| 12(1)(a), 12(2) | Beneficiaries once ascertainable, treated as beneficial owners | Person statement; `beneficiaryOfLegalArrangement` with `beneficialOwnershipOrControl` | ✅ Maps |  |
| 12(1)(b), 13(1)(b) | Documents showing the description is correct and up to date | None | ⬜ No field yet | A link can go in `source.url` or an annotation |
| 12(2), 13(3) | Timely updates on material events | New statement with `statementDate` and `recordStatus` `updated` | 🟡 Partly | The change is recorded; the kind of event has no code |
| 13(1)(a) | Objects of a power and default takers, named or as a class | Person and entity statements; unspecified record for a class | 🟡 Partly | The parties fit; their roles have no interest type |
| 13(2)(a) | How the trustee's power of discretion can be exercised | `details` on the `trustee` interest | 🟡 Partly | Free text, which is what the draft asks for |
| 13(2)(b) | Whether trustees have exercised their discretion, or default takers have become beneficiaries | None | ⬜ No field yet | A new beneficiary relationship shows the result, not how it came about |
| **Sources and verification (Arts 8, 10, 19)** | | | | |
| 8(1)(b) | Official status and independence of the source | `source.type`: `officialRegister`, `thirdParty`, `selfDeclaration`, `primaryResearch` | ✅ Maps |  |
| 8(1)(c) | How up to date the information is | `statementDate`, `source.retrievedAt`, `publicationDetails.publicationDate` | ✅ Maps |  |
| 8(1)(d) | Whether the information was verified or validated, or is consistent with other sources | `verified` in `source.type`; `source.assertedBy` | 🟡 Partly | Says that a statement was verified, not how; field-level provenance is open issue #464 |
| 8(1)(a), (e) | Credibility and reputation of the source; how easily it can be forged | None | ⬜ No field yet | A judgement about the publisher; `publicationDetails.publisher` names who it is |
| 10(a), 19(1)(a)–(b) | Information from the central register, the business register or other public registers | `source.type` `officialRegister`, `source.url`, `source.description` | ✅ Maps |  |
| 10(b)(i)–(iii) | Information from data service providers, credit or financial institutions, or the group | `source.type` `thirdParty`, `source.assertedBy` | ✅ Maps |  |
| 10(b)(iv) | Documents naming the beneficial owner, certified by an authorised person | `source.assertedBy` with `verified` | 🟡 Partly | The certifier can be named; the certification has no field |
| 19(1)(c) | Information provided or confirmed by the customer | `source.type` `selfDeclaration` | ✅ Maps |  |
| 19(1)(d), 19(2) | A reliable independent open source; verification from a source not used for identification | One statement per source, each with its own `source` block | ✅ Maps | Two sources stay two statements, so they can be compared |
| **Screening: politically exposed persons and sanctions (Arts 17, 25)** | | | | |
| 17(1) | Whether the customer or beneficial owner is a politically exposed person (PEP) | `politicalExposure.status` and `details[]` | ✅ Maps | Details carry the reason, jurisdiction and dates |
| 17(1) | Family members and persons known to be close associates of a PEP | None | ⬜ No field yet | Only free text in `politicalExposure.details[].reason` |
| 25(1) | Entities or persons that control the customer or meet the ownership conditions | Relationship statements, direct and indirect, with `share` | ✅ Maps | How holdings are added up is left to the reader |
| 25(2)(a)(i) | Names of natural persons in the original alphabet and transliterated | `names[]` with types `legal`, `transliteration`, `translation` | ✅ Maps |  |
| 25(2)(a)(ii) | Legal and trade names of legal persons in the original alphabet and transliterated | `name`, `alternateNames[]` | 🟡 Partly | Entity names are untyped: no way to mark a transliteration |
| 25(2)(a)(iii) | Other names and aliases | `names[]` with types `alternative`, `former`, `birth`; `alternateNames[]` | ✅ Maps |  |
| 25(2)(a)(iii) | Digital wallet addresses | None | ⬜ No field yet |  |
| 25(2)(c)(iii) | Changes of beneficial owner or of due diligence data | `statementDate`, `recordStatus`, `interests[].endDate` | ✅ Maps | Every statement is dated and can be closed |
| 25(1) | Whether a person or entity is subject to targeted financial sanctions | None | ⬜ No field yet | Not ownership data; BODS converts to FollowTheMoney for screening |

## The four complexity elements (Article 11(4))

Article 11(4) lists elements that "may increase complexity". All four can be answered from BODS data. The last column shows how [OpenCheck](https://opencheck.world/) reports them ([documentation](https://github.com/StephenAbbott/opencheck/blob/main/docs/risk-signals.md#regulatory-crosswalk)).

| Element | How to read it from BODS v0.4 | In OpenCheck |
|---|---|---|
| (a) Number of intermediate layers between the customer and the beneficial owner | Count entity records on the chain of relationship statements above the customer | "Layered ownership" signal, reporting intermediate layers |
| (b) Legal arrangements or similar legal entities in any of those layers | `entityType.type` is `arrangement` on an entity in the chain | `arrangement` complexity element |
| (c) Customer or any layer entity registered in high-risk jurisdictions | `jurisdiction.code` of the customer and each entity in the chain, joined to a published list | `high_risk_jurisdiction` element, from the EU list of high-risk third countries and the FATF lists, naming the list |
| (d) Nominee shareholders or nominee directors involved in the structure | `nominee` or `nominator` interests anywhere in the structure | `nominee` complexity element |

"High-risk jurisdictions" is not defined in the final draft. OpenCheck's choice of lists is its own.

## Compared with the EU register formats

The same structures are described twice in EU law: to central registers under [Implementing Regulation (EU) 2026/2354](https://eur-lex.europa.eu/eli/reg_impl/2026/2354/oj/eng), and to obliged entities under these standards. The [crosswalk for 2026/2354](../eu-2026-2354-bods/README.md) is a companion to this one. For each intermediate entity, Article 11(2) asks obliged entities for legal form, jurisdiction, share class and listing details, none of which Annex I of the register formats asks for.

---

By Stephen Abbott Pugh, 10 November 2026. Accompanies the Medium post *[AMLA has listed the fields. Nobody has named the format](https://stephenabbottpugh.medium.com/amla-has-listed-the-fields-nobody-has-named-the-format-2c8c8da1c48a).* BODS field and code names were checked against the 0.4.0 schema and codelists. Corrections welcome.
