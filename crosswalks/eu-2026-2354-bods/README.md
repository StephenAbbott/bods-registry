# EU beneficial ownership formats → BODS v0.4: a crosswalk

*First published as a [gist](https://gist.github.com/StephenAbbott/069f2692038c25757919b805765d9311) on 4 November 2026. This copy in the BODS registry is the maintained one from 15 December 2026.*

How each requirement in [Commission Implementing Regulation (EU) 2026/2354](https://eur-lex.europa.eu/eli/reg_impl/2026/2354/oj/eng) (formats for submitting beneficial ownership information to EU central registers, applies from 10 July 2027) maps to the [Beneficial Ownership Data Standard](https://standard.openownership.org/en/0.4.0/) (BODS) v0.4.

**Fit:** ✅ maps to an existing field or code · 🟡 a field exists but doesn't fully match · ⬜ no field or code yet (free text or annotation only).

Totals: 66 requirements; 33 map directly, 22 partly, 11 have no field yet. Rows are split where some options of one requirement fit and others don't, so the count is a judgement, not an official figure.

BODS country codes for countries, jurisdictions and nationalities are ISO 3166-1 alpha-2; the regulation uses alpha-3 throughout (a mechanical conversion). The one place BODS already uses alpha-3 is the prefix of a person identifier `scheme`.

Two BODS v0.4 modelling patterns are used below and are worth knowing before reading the table:

- **Nominee arrangements** are an entity statement in their own right (`entityType.type` `arrangement`, `subtype` `nomination`). The nominee and nominator are linked to that entity with `nominee` and `nominator` interests, and the arrangement entity is linked to the company with `shareholding` (nominee shareholder) or `boardMember` (nominee director). See [Representing nominee arrangements](https://standard.openownership.org/en/0.4.0/standard/modelling/repr-nominations.html).
- **Groups of people acting together** (a concert party, a shareholders' agreement) can be an `arrangement` entity, defined in BODS as "a legal arrangement, agreement, contract or other mechanism via which one or more natural or legal persons can associate to exert ownership or control over an entity". The arrangement holds the interest in the company; each member is an interested party in the arrangement.

| Article | What the regulation requires | Where it goes in BODS v0.4 | Fit | Note |
|---|---|---|---|---|
| **Beneficial owners: personal data (Art 1(1)–(2))** | | | | |
| 1(1)(a) | First name(s), in full | `names[].givenName` (name `type`: `legal`) | ✅ Maps | `fullName` is required alongside the parts |
| 1(1)(b) | Surname(s), in full | `names[].familyName` | ✅ Maps | |
| 1(1)(c) | Place of birth | `placeOfBirth` (an Address object) | ✅ Maps | The final text dropped the draft's requirement for a country code here |
| 1(1)(d) | Date of birth, yyyy-mm-dd | `birthDate` | ✅ Maps | Same format (Annex II). BODS also accepts YYYY or YYYY-MM, so a profile would have to require the full date |
| 1(1)(e) | Residential address (Annex III) | `addresses[]`, type `residence` | 🟡 Partly | BODS has one address line plus `postCode` and `country`; no separate street, number or city (see Annex III) |
| 1(1)(f) | Country of residence (ISO 3166-1 alpha-3) | `addresses[].country` on the residence address | ✅ Maps | BODS country codes are alpha-2: a mechanical conversion |
| 1(1)(g) | Nationalities, multiple, with a 'stateless' option | `nationalities[]` | 🟡 Partly | Multiple nationalities fit; no agreed way to say 'stateless' (a Country object needs a name) |
| 1(1)(h) | Type of identity document | `identifiers[].scheme`, e.g. `FRA-PASSPORT` | 🟡 Partly | BODS' scheme convention covers PASSPORT, IDCARD and TAXID only; other document types can only go in `schemeName` |
| 1(1)(i) | Identity document number | `identifiers[].id` | ✅ Maps | |
| 1(1)(j) | Country issuing the identity document (alpha-3) | Prefix of `identifiers[].scheme` | ✅ Maps | BODS' examples use alpha-3 (`AFG-PASSPORT`), plus ICAO 9303 extensions; the schema text calls it a '3-digit' code, so a profile should say alpha-3 explicitly |
| 1(2) | Beneficial owner is deceased | `deathDate` | 🟡 Partly | BODS records a date of death, not a yes/no flag |
| **Nature and extent of the beneficial interest (Art 1(3)–(4), (7))** | | | | |
| 1(3)(a) | Direct or indirect ownership | `interests[].directOrIndirect` | ✅ Maps | BODS adds `unknown` |
| 1(3)(b) | Arrangement roles: settlor, trustee, beneficiary, protector, any other person exercising ultimate control | `settlor`, `trustee`, `beneficiaryOfLegalArrangement`, `protector`, `otherInfluenceOrControl` | ✅ Maps | The five codes BODS' trusts guidance allows for parties to a trust |
| 1(3)(b) | Arrangement roles: object of a power, default taker | None | ⬜ No field yet | Only `otherInfluenceOrControl` plus free-text `details` |
| 1(3)(c) | Legal entity roles: member of the management body (management or supervisory function) | `seniorManagingOfficial`, `boardMember` | 🟡 Partly | One board code: BODS can't say which of a two-tier company's boards someone sits on |
| 1(3)(c) | Legal entity roles: founder, beneficiary (e.g. of a foundation) | `settlor`, `beneficiaryOfLegalArrangement` | 🟡 Partly | These codes are defined for trusts and trust-like arrangements, not legal entities |
| 1(3)(c) | Any other person directly or indirectly controlling the entity | `otherInfluenceOrControl` | ✅ Maps | |
| 1(3)(d) | Percentage of ownership interest, two decimal places | `interests[].share.exact` (or `minimum` / `maximum`) | ✅ Maps | BODS can also record ranges |
| 1(3)(e) | Nature of control: nine options | Five map directly, three partly, one has no code (see the control table) | 🟡 Partly | Family relationships have no code; veto rights and acting in concert need the patterns described above |
| 1(3)(f) | Date as of which the beneficial interest is held | `interests[].startDate` | ✅ Maps | Recital 11 fixes the date for each trust role |
| 1(4)(a) | Collective investment undertakings: holding of units, % | `shareholding` with `share` | ✅ Maps | |
| 1(4)(b)–(c) | CIUs: ability to define investment policy; control by other means (text or file) | `otherInfluenceOrControl` with `details` | 🟡 Partly | Text fits; a file can only be linked from `source.url` or an annotation |
| 1(7) | Senior managing officials | `seniorManagingOfficial` | ✅ Maps | |
| **When no beneficial owner can be identified (Art 1(6))** | | | | |
| 1(6)(a)(i)–(ii) | No BO exists: dispersed ownership; no legal owners by definition | Unspecified record, reason `noBeneficialOwners`, plus `description` | ✅ Maps | |
| 1(6)(a)(iii) | BO of the arrangement is deceased | Person statement with `deathDate` | 🟡 Partly | No reason code of its own |
| 1(6)(a)(iv) | BO of the arrangement is an unborn descendant | None | ⬜ No field yet | Only `unknownPerson` plus free text |
| 1(6)(b) | BO could not be determined after exhausting all means | Reason `subjectUnableToConfirmOrIdentifyBeneficialOwner` | ✅ Maps | |
| **Re-use and record-keeping (Art 1(5), 1(8))** | | | | |
| 1(5), 2(2), 3(2), 4(2); recital 9 | Re-use data already held by another register, or request it in its established format; registers may show its source | `source` block on every statement (`type`: `officialRegister`, `url`, `description`) | ✅ Maps | |
| 1(8)(a) | Person responsible for retaining information: identity | Person statement | ✅ Maps | |
| 1(8)(b) | That person's contact details (postal address, email or phone) and their role | `addresses[]` only | ⬜ No field yet | No email or phone fields; no interest type for this role |
| **Legal entities (Art 2, Art 5)** | | | | |
| 2(1)(a) | Name | `name` | ✅ Maps | |
| 2(1)(b) | Legal form: national list, or 'Company', 'Foundation', 'Other' outside the Union | `entityType.details` (free text) | 🟡 Partly | No legal form field. The obvious codelist is ISO 20275 Entity Legal Form (ELF), maintained by GLEIF per jurisdiction, which BODS doesn't reference. Recital 8 also wants legal form on the organisational chart |
| 2(1)(c) | Registered or official office (Annex III) | `addresses[]`, type `registered` | 🟡 Partly | Annex III structure, as above |
| 2(1)(d) | Principal place of business (Annex III) | `addresses[]`, type `business` | 🟡 Partly | Annex III structure, as above |
| 2(1)(e) | Country of creation (alpha-3) | `jurisdiction` | ✅ Maps | Alpha-2 conversion; BODS also allows ISO 3166-2 subdivisions |
| 2(1)(f) | Names of legal representatives | Person or entity statement plus relationship | 🟡 Partly | No 'legal representative' interest type |
| 2(1)(g)–(h) | Reason for registering a non-EU entity (business relationship, real estate, vehicles/vessels/aircraft, public contract) and documents | None | ⬜ No field yet | |
| 2(1)(i), Annex I | Description of ownership and control structure: file upload or structured data | Entity, person and relationship statements; BOVS for the chart | ✅ Maps | The heart of BODS |
| 2(1)(j) | Class of beneficiaries and its characteristics (Art 59 AMLR) | Unspecified record with `description` | 🟡 Partly | The reason codes don't describe a class |
| 5(b)(iii); recital 6 | EUID; LEI, tax and national ID numbers where available | `identifiers[]` | ✅ Maps | LEI already has the org-id.guide code `XI-LEI`; a scheme code for EUID needs agreeing |
| **Legal arrangements (Art 3)** | | | | |
| 3(1)(a)–(b) | Name; unique identifier | `name`; `entityType` `arrangement` / `trust` (`legalEntity` / `trust` if it has legal personality); `identifiers[]` | ✅ Maps | |
| 3(1)(c) | Trust deed or equivalent (file upload) or general description | None | ⬜ No field yet | A link can go in `source.url` or an annotation |
| 3(1)(c)(i) | Type of settlement (unilateral, written, inter vivos, testamentary, notarial) | None | ⬜ No field yet | BODS' trusts guidance lets `entityType.details` hold the type of trust (e.g. 'inter-vivos trust'), but as free text |
| 3(1)(c)(ii) | Law governing the arrangement | `jurisdiction` | 🟡 Partly | BODS defines it as where the arrangement was registered or created |
| 3(1)(c)(iii) | Revocable or irrevocable | None | ⬜ No field yet | |
| 3(1)(c)(iv)–(v) | Settlor's reserved powers; protector's duties, powers and restrictions | `details` on the settlor or protector interest | 🟡 Partly | Free text, which is what the act asks for |
| 3(1)(c)(vi) | Excluded persons | None | ⬜ No field yet | |
| 3(1)(c)(vii) | Date of original settlement | `foundingDate` | ✅ Maps | |
| 3(1)(d) | Purpose (five options) | None | ⬜ No field yet | |
| 3(1)(e) | Value of assets, in seven bands | None | ⬜ No field yet | |
| 3(1)(f) | Trustee's place of residence | Trustee's `addresses[]`, type `residence` | ✅ Maps | For a corporate trustee, `registered` or `business` |
| 3(1)(g) | Place of administration | `addresses[]`, type `business`, on the arrangement | 🟡 Partly | Nearest address type |
| 3(1)(h) | Beneficiaries: identifiable individuals, or a class | Relationship statements; Unspecified record with `description` | 🟡 Partly | Individuals fit; classes as above |
| 3(1)(i)–(j) | Reason for registering a non-EU arrangement; documents | None | ⬜ No field yet | |
| 3(1)(k), Annex I | Description of ownership or control structure | Statements plus BOVS | ✅ Maps | |
| 3(1)(l) | Discretionary trusts: objects of a power and default takers, named or as classes | Person and entity statements; Unspecified record for classes | 🟡 Partly | The parties fit; their roles have no code |
| **Nominees (Art 4)** | | | | |
| 4(1)(a)–(b), (d)–(e) | Nominee shareholders and nominee directors (persons or entities) | Entity statement for the arrangement (`arrangement` / `nomination`); `nominee` interest linking the nominee to it; the arrangement holds `shareholding` (shareholder) or `boardMember` (director) in the company | ✅ Maps | `nominee` and `nominator` were added in BODS v0.4 |
| 4(1)(c)(i), (f)(i) | Date the nominee arrangement commenced | `foundingDate` of the nomination entity, or `startDate` on the `nominee` interest | ✅ Maps | |
| 4(1)(c)(ii), (f)(ii) | Formal nominee contract or informal agreement | `entityType.details` on the nomination entity | 🟡 Partly | Free text; no code for formal vs informal |
| 4(1)(c)(iii), (f)(iii) | Description of the nominee arrangement | `entityType.details` on the nomination entity, or `interests[].details` | ✅ Maps | |
| 4(1)(g)–(i) | Nominators and the nominator's beneficial owners | `nominator` interest in the nomination entity; further relationships for the nominator's owners | ✅ Maps | BODS also covers an unknown nominator (`unknownPerson`) and a nominator not required to disclose |
| **Annexes** | | | | |
| Annex I(a)–(c) | Organisational chart: owning entities and arrangements with registration numbers; nominees; direct or indirect; ownership or other means; percentage | `entityType`, `identifiers[]`, nomination entities with `nominee` / `nominator`, `directOrIndirect`, interest types, `share` | ✅ Maps | Recital 8 also asks for legal form (see 2(1)(b)) |
| Annex I(d) | Visual representation of the structure | BOVS and the BODS visualisation library | ✅ Maps | |
| Annex I(b) alt. | Proof that ownership is dispersed | Reason `noBeneficialOwners` plus `description` | 🟡 Partly | The proof itself is a document |
| Annex II | Dates as yyyy-mm-dd | ISO 8601 dates | ✅ Maps | Identical |
| Annex III | Addresses: street, number, lines 2–3, city, postal code, country | `address`, `postCode`, `country` | 🟡 Partly | No separate street, number or city. BODS' `address` holds components "separated by a line-break or comma", so a profile that fixes the line order can carry Annex III losslessly |

## Nature of control (Article 1(3)(e))

| Option | BODS v0.4 interest type | Fit | Note |
|---|---|---|---|
| Control through ownership | `shareholding` | ✅ Maps | |
| Control through voting rights | `votingRights` | ✅ Maps | |
| Control through right of appointments | `appointmentOfBoard` | ✅ Maps | BODS defines it as the *absolute* right to appoint board members; the act's option is wider |
| Control through veto rights | `controlViaCompanyRulesOrArticles` + `details` | 🟡 Partly | Covers vetoes in articles or a shareholders' agreement; otherwise `otherInfluenceOrControl` |
| Control through distribution of profits | `rightsToProfitOrIncome` | ✅ Maps | BODS defines it as profit rights granted by contract |
| Control through formal or informal agreements | `rightsGrantedByContract`, `controlViaCompanyRulesOrArticles` (informal: `details`) | 🟡 Partly | |
| Control through family relationships | None (`otherInfluenceOrControl` + `details`) | ⬜ No field yet | |
| Control of the majority of voting rights through acting in concert | An `arrangement` entity holding `votingRights`, with each party an interested party in the arrangement | 🟡 Partly | The structure fits; there is no code saying the arrangement is a concert party |
| Control through nominee arrangements | Nomination entity with `nominee` / `nominator` | ✅ Maps | |

## Changes from the 4 November version

- Art 4 rows rewritten to follow BODS' nominee-arrangement guidance (nomination entity); formal/informal moves from ⬜ to 🟡 via `entityType.details`.
- Veto rights and acting in concert move from ⬜ to 🟡 (control table only; the 1(3)(e) row stays 🟡 with a new note).
- Totals updated: 33 / 22 / 11 (was 33 / 21 / 12).
- Notes added or corrected on 1(1)(c), (d), (h), (j), 1(5), 2(1)(b), (e), 5(b)(iii), 3(1)(a)–(b), (c), (c)(i), (c)(ii), (f), Annex I and Annex III.

---

By Stephen Abbott Pugh, 4 November 2026. Accompanies the Medium post *[The EU has written down what a beneficial ownership data standard must hold](https://stephenabbottpugh.medium.com/the-eu-has-written-down-what-a-beneficial-ownership-data-standard-must-hold-9d59b015fa11)*. Corrections welcome.