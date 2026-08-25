# Apex Drafting — growth work, staging directory

**This directory is a staging area. It does not belong to this repository.**

This repo (`ai-visibility-gap-washington-county-utah-geo`) is a single-page GEO
article for Timpson Marketing. It has nothing to do with Apex Drafting. This
session was scoped to it, so content is being drafted here and moved to the real
Apex repo once we identify it.

> **Do not merge this branch into `main`.** `main` publishes to
> `jtimpson23232.github.io/ai-visibility-gap-washington-county-utah-geo/` with
> `.nojekyll` set, so every file here would become publicly fetchable on a
> Timpson Marketing property. Draft client content must not ship there.

---

## Client facts of record

Everything below was gathered from the public search index, because the session
could not reach the site directly (see Access, below). Anything marked
`[VERIFY]` must be confirmed against the live site before publishing.

| Field | Value |
| --- | --- |
| Site | `apexdraftingservices.com` |
| Business | Residential drafting studio, 100% remote |
| HQ | Colorado City, Arizona |
| Phone | (435) 990-3556 |
| Model | Remote consultation → draft → client review → revise. No office visits. |

**Services:** ground-up residential plans; pre-drafted/stock plan sets from
**$799**; ADU drawings; addition and remodel drawings; 3D visuals; permit-ready
drafting drafted to the submitting jurisdiction's documentation standards.

**Stated footprint:** TX, FL, NY, CA, AZ, UT.

**Confirmed URL patterns:**

- State hub: `/service-areas/texas/`, `/service-areas/new-york/`
- City page: `/service-areas/corpus-christi-tx/`, `/service-areas/syracuse-ny/`,
  `/service-areas/white-plains-ny/`, `/service-areas/yonkers-ny/`
- Contact: `/contact/`

New pages in this directory follow those patterns exactly so they drop in
without a URL migration.

---

## Target footprint (per client direction, this engagement)

Keep and optimize: **Florida, Texas, California, Utah (+ SLC Metro cities),
Arizona, New York.**

Drop: **Nevada.** Retire NV pages with 301s to the nearest relevant hub — do not
delete them outright, or the link equity and any existing rankings go to a 404.

Arizona matters more than its traffic suggests: Colorado City is the real
physical address, so AZ carries the entity signal that every other page borrows.
It should be the strongest state hub on the site, not an afterthought.

---

## Status of the three asks

### 1. Contact forms — BLOCKED, still urgent

Not fixable from this session and not fixed. The forms live on
`apexdraftingservices.com`, which is unreachable here. Triage steps were handed
over in chat; the decisive first test is whether the form tool is *storing*
entries. Entries saving but no email = notification/SMTP problem. No entries at
all = the submit is dying (captcha keys, JS error, plan cap, silent validation).

Check the last stored submission date. That dates the outage and tells you how
many leads are sitting unread and still recoverable.

### 2. Location pages — spec written, SLC Metro drafted

See `location-page-spec.md` for the diagnosis and the rebuild rules. City pages
are in `../location-pages/`.

### 3. Daily blog posts — calendar + drafts

See `../blog/`.

---

## Access — what unblocks the rest

This environment's **Network access** is set to **Trusted**, which permits only
GitHub and package registries. That is why `apexdraftingservices.com`,
`api.cloudflare.com`, and `dash.cloudflare.com` all return 403 at the egress
gateway. No Cloudflare token was needed or requested — a token cannot open a
blocked route, and cloud environments have no secrets store, so a token should
not be stored in environment variables regardless.

**To unblock:** claude.ai/code → cloud icon above the message box → hover the
environment → settings gear → **Network access: Custom** → add
`apexdraftingservices.com` and `*.apexdraftingservices.com` → tick *"Also
include default list of common package managers"* → Save. Takes effect in a
**new** session; running sessions keep their startup configuration.

**The better unblock:** if the Cloudflare Pages project is Git-connected, no
allowlist is needed for content work at all. Pushing to the connected repo
deploys the site. Check Cloudflare → Workers & Pages → the Apex project →
Settings → Builds & deployments. It either names a repo (add it to the session
and everything proceeds normally) or says Direct Upload (no repo exists;
allowlist route, and connecting it to Git would be worth doing anyway).

---

## Verification debt

Written blind, so these carry `[VERIFY]` markers in the drafts and must be
checked before anything publishes:

- Every jurisdiction-specific fee, review timeline, and submittal count
- Whether a page for a given city already exists (avoid duplicate URLs)
- Exact brand voice, CTA wording, and the live contact URL
- Whether existing pages already use `Service` or `LocalBusiness` schema

Statewide legal and code facts were verified against primary and reputable
secondary sources and are cited inline in each draft.
