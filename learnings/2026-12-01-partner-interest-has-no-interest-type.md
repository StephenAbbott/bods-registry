---
title: "A partner's interest in a partnership has no interest type, so one publisher maps it four ways"
date: "2026-12-01"
area: "codelist"
source: ["opencheck"]
bods_versions: ["0.4"]
upstream_issues:
  - "https://github.com/openownership/data-standard/issues/472"
  - "https://github.com/openownership/data-standard/issues/466"
status: "raised"
summary: "BODS has no interest type for being a partner in a partnership, so publishers choose between shareholding, boardMember, seniorManagingOfficial and otherInfluenceOrControl; the interest model needs a partner interest, with general and limited partners distinguishable."
---

## What was observed

OpenCheck maps partners from five registers. Each register names the role plainly, but the mappings use four different interest types for the same relationship:

| Register | Role as filed | Interest type OpenCheck writes |
|---|---|---|
| Denmark, CVR | Fully liable participant (fuldt ansvarlig deltager) of an I/S, K/S or P/S | `otherInfluenceOrControl`, no share (CVR states none) |
| Cyprus, DRCOR | General partner (Ομόρρυθμος Συνέταιρος), limited partner (Ετερόρρυθμος Συνέταιρος) | `otherInfluenceOrControl` |
| Estonia, e-Business Register | General partner (täisosanik), limited partner (usaldusosanik) | `boardMember` |
| Austria, Firmenbuch | General partner (Komplementär) / limited partner (Kommanditist) | `otherInfluenceOrControl` / `shareholding` |
| UK, Companies House | LLP member, general partner in a limited partnership | `seniorManagingOfficial` |

Each choice was reasonable in isolation. Together they mean a consumer reading OpenCheck's BODS cannot find "the partners of this partnership" by interest type, and a partner is drawn as a board member in one country, a controller in another and a shareholder in a third.

The gap showed up on 1 December 2026, when OpenCheck began publishing which source supplies which field per country. Danish partners fit none of its fields (officers, shareholders, beneficial owners). Counting them as shareholders would assert a share in capital that CVR does not record.

## Why it matters for the standard

The `interestType` codelist covers shares, votes, appointment rights, roles and other influence. A partnership interest is distinct from all of them:
- A general partner has unlimited liability and usually manages the firm, but holds no board seat.
- A limited partner contributes capital, but that contribution is not a share in the usual sense.
- Many registers record the partner and their liability but no percentage.

FATF's guidance on beneficial ownership of legal persons (March 2023) singles out partnerships as legal persons that "do not have shares and are thus not captured by any share threshold". Open Ownership raised this in a comment on #472 on 7 March 2024.

The entity side of the problem is #472 (entity classification). The interest side, how a party relates to a partnership, belongs with #466 (interest modelling). Without an interest type, every publisher picks its own nearest code, and the data cannot be compared across registers.

## Suggested change

In the interest model work (#466), add a partnership interest code, for example `partnerInPartnership`, with a way to say whether the partner is general (unlimited liability) or limited. That could be two codes, or one code with a property. The interest should allow, but not require, a `share` (some registers state capital contributions, many do not). The guidance should say a partner is not a shareholder unless the register records a share of capital.

ISO 5009 (official organisational roles) already has role codes for partners under specific legal forms, for example LLP member and general partner in a limited partnership under the UK forms. That could inform the definition.

## Evidence

- OpenCheck mappers, as of 1 December 2026:
  - Denmark: https://github.com/StephenAbbott/opencheck/blob/main/backend/opencheck/bods/mappers/denmark.py
  - Cyprus: https://github.com/StephenAbbott/opencheck/blob/main/backend/opencheck/bods/mappers/cyprus.py
  - Estonia: https://github.com/StephenAbbott/opencheck/blob/main/backend/opencheck/bods/mappers/estonia.py
  - Austria: https://github.com/StephenAbbott/opencheck/blob/main/backend/opencheck/bods/mappers/austria.py
  - UK: https://github.com/StephenAbbott/opencheck/blob/main/backend/opencheck/bods/mappers/companies_house.py
- OpenCheck pull request that surfaced it (1 December 2026): https://github.com/StephenAbbott/opencheck/pull/746
- FATF, Guidance on Beneficial Ownership of Legal Persons (March 2023): https://www.fatf-gafi.org/en/publications/Fatfrecommendations/Guidance-Beneficial-Ownership-Legal-Persons.html
- data-standard #472, comment of 7 March 2024 quoting that guidance: https://github.com/openownership/data-standard/issues/472
