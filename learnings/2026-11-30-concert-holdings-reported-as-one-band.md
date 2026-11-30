---
title: "Swiss reports give people acting in concert one band for their combined holding"
date: "2026-11-30"
area: "schema"
source: []
bods_versions: ["0.4"]
upstream_issues:
  - "https://github.com/openownership/data-standard/issues/466"
  - "https://github.com/openownership/data-standard/issues/350"
status: "raised"
summary: "Where a law bands the combined holding of people acting in concert, a per-person share misstates each person's interest; the arrangement pattern in joint-ownership.json fits but needs a way to say it is a concert party."
---

## What was observed

Switzerland's Ordinance on the Transparency of Legal Entities (TJPV) adds up the holdings of people acting in concert and reports one band (25–50, over 50–75, over 75%) for the group (Article 13(2), with the definition in Article 4). Two people with 30% each are each reported against the 60% band.

## Why it matters for the standard

A publisher who writes the group's band as each person's `share` overstates each person's interest. The `arrangement` pattern in `examples/joint-ownership.json` carries a combined holding, but nothing says the arrangement is a concert party rather than joint ownership of one stake, and nothing says the people's own shares may be unknown.

## Suggested change

A code or subtype for a concert party (alongside the `jointShareholding` proposals in #350 and #336), and a worked example: the band on the arrangement's relationship, the people's interests in the arrangement with no share.

## Evidence

- TJPV, SR 955.31, Arts 4 and 13(2) — https://www.fedlex.admin.ch/eli/cc/2026/364/de (in force 2026-10-01)
- Comment on #466 from the EU formats act work — https://github.com/openownership/data-standard/issues/466#issuecomment-6778029259 (2026-11-10)
- Swiss comment on #466 — https://github.com/openownership/data-standard/issues/466#issuecomment-7279309524 (2026-11-30)
