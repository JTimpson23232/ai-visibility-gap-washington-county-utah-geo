# Mundorf Heritage Beef — Shopify SEO Architecture

**Client:** Jeff Mundorf, Mundorf Heritage Beef (mhbeef.com)
**Location:** Red Oak, Iowa (Southwest Iowa) — six generations, since 1873
**Platform:** Shopify
**Catalog:** 16 SKUs — 13 beef (dry-aged Angus), 2 beef tallow skincare, 1 handcrafted cutting board
**Production claims:** pasture raised · rotational grazing · grass fed · grain (corn) finished · dry-aged · no added hormones · no antibiotics for growth
**Fulfillment:** ships Mon/Tue, arrives frozen; local pickup by appointment

---

## 1. Where the account actually stands

| Metric | Value | Read |
|---|---|---|
| Clicks | 27 (~17 days) | ~1.6/day |
| Impressions | 372 (~17 days) | ~22/day |
| CTR | 7.3% | **Healthy.** Not the problem. |
| Impression trend | up ~⅓ over 2 weeks | Direction is right |
| Page-1 non-brand | "how much is half a cow in Iowa" | Proof the intent converts to rank |

**The diagnosis this data supports:** a 7.3% CTR means titles and snippets are doing their job on the queries the site *already* surfaces for. The constraint is **impression supply, not click conversion**. 22 impressions/day is a site with almost no indexed surface area competing for almost no queries.

That makes coverage the correct lever, and it means the build order should favor *net-new indexable pages against named demand* over rewriting what already exists. Meta rewrites still happen (Section 5) but they are a second-order gain here.

**Corollary worth stating to Jeff:** the 27 clicks are not the number to judge this on for the next 60–90 days. Impressions and indexed-page count are the leading indicators; clicks follow once coverage compounds.

---

## 2. Demand anchors (DataForSEO, national monthly)

| Keyword | Volume | Where it lands |
|---|---|---|
| grass fed beef | 33,100 | Collection + homepage support |
| dry aged beef | 27,100 | Collection — this is the brand differentiator |
| how much is half a cow | 6,600 | **Money page.** Already page 1 on the Iowa variant. |

The half-cow cluster is the single highest-leverage asset on this list. It is high-intent, high-volume, commercially underserved, and Mundorf already has demonstrated rank on a geo-modified variant. Everything else is building surface area; this one is capturing demand that already converts.

---

## 3. URL architecture

### Tier 0 — Homepage
`/` → **"Premium Iowa Beef"**

Targets: `premium iowa beef`, `iowa beef delivery`, `grass fed beef iowa`, `buy beef online iowa`

State-level rather than city-level, per Jeff. Chicago carries the flagship city intent (Tier 2).

### Tier 1 — Money pages (highest priority)

| URL | Primary target | Notes |
|---|---|---|
| `/pages/how-much-is-half-a-cow` | how much is half a cow (6,600) | Pricing table, hanging weight vs take-home weight, freezer space, cut breakdown |
| `/collections/dry-aged-beef` | dry aged beef (27,100) | The differentiator collection |
| `/collections/grass-fed-beef` | grass fed beef (33,100) | Must handle the grass-fed/grain-finished nuance honestly — see §6 |
| `/collections/bulk-beef` | half cow, quarter cow, whole cow | Commercial sibling to the half-cow guide |
| `/collections/steaks` | dry aged ribeye, ny strip, etc. | |
| `/collections/ground-beef` | grass fed ground beef | |
| `/collections/beef-tallow-skincare` | beef tallow balm/skincare | Separate line, separate intent, separate audience |

The bulk-beef cluster is deliberately split guide (`/pages/`) + shop (`/collections/`). The guide ranks for the informational head term; the collection captures the transactional tail and takes the internal link.

### Tier 2 — City pages

| URL | Priority | Angle |
|---|---|---|
| `/pages/beef-delivery-chicago` | **Flagship** | 1883 stockyards story + 1-day ship. Biggest market. |
| `/pages/beef-delivery-minneapolis` | Primary | |
| `/pages/beef-delivery-green-bay` | Primary | |
| `/pages/beef-delivery-des-moines` | Secondary | In-state authority |
| `/pages/beef-delivery-iowa-city` | Secondary | In-state authority |
| `/pages/beef-delivery-st-louis` | Consider | Hold until primaries prove the template |
| `/pages/beef-delivery-phoenix` | Consider | Outside 1-day zone — different promise, different copy |

**Template discipline:** these fail as SEO assets the moment they read as one page with the city name swapped. Each needs genuinely local substance — transit time from Red Oak, the specific delivery promise for that zip band, a local reason-to-believe. Chicago gets the stockyards narrative; the others need their own. See `02-city-pages.md`.

**Phoenix caveat:** it is not a 1-day ship market. Copying the primary template there would put a promise on the page the fulfillment can't keep. If Phoenix goes live it needs its own frozen-shipping-distance angle.

### Tier 3 — Content / authority (blog)

Feeding & quality (supports the grass-fed/dry-aged collections):
- What is dry-aged beef, and why it tastes different
- Grass fed vs grain finished — what Mundorf does and why
- How long beef should be dry-aged

Buying guides (feeds the bulk cluster):
- Half cow vs quarter cow — which is right for your family
- How much freezer space a half cow needs
- Beef cut chart: what you actually get

Tallow (feeds the skincare line):
- What beef tallow is and why it's used on skin

### Tier 4 — Trust / E-E-A-T
- `/pages/our-farm` — 1873, six generations, Red Oak IA
- `/pages/how-we-raise-our-cattle` — pasture, rotational grazing, corn finish, no hormones/antibiotics
- `/pages/shipping` — Mon/Tue dispatch, arrives frozen, transit map, local pickup

These carry no volume of their own. They exist because a food brand asking for a $1,000+ bulk-beef order needs verifiable provenance on-site, and because the claims on them are what make the collection pages credible.

---

## 4. Technical items

**Strip the JS tab-swap script.** The "Come Back" behavior rewrites `document.title` on blur. This is not the meta title — confirmed — but it still needs to go. Google renders JavaScript, and a title that mutates post-load is at best noise in the index and at worst a spam signal. Zero SEO upside, real downside. Remove it.

**Homepage title conflict.** Current title is `Mundorf Heritage Beef | Since 1873` — pure brand, no keyword. If the homepage is targeting "Premium Iowa Beef" for local intent, the title has to carry it. Recommendation:

> `Premium Iowa Beef | Dry-Aged Angus Since 1873 | Mundorf Heritage Beef`

This keeps the heritage hook and the brand while putting the target term in the highest-weight on-page element. **Flagging as a decision for Jeff** — it changes the most visible string on the site, and he approves direction.

**Shopify duplicate paths.** Shopify serves products at both `/products/{handle}` and `/collections/{collection}/products/{handle}`. Confirm the theme emits a self-referencing canonical to `/products/{handle}`. Most modern themes do; it needs verifying, not assuming.

**Sitemap.** Shopify auto-generates `/sitemap.xml`. New `/pages/` entries are included automatically — no manual work, but confirm the city pages appear after publish.

**Schema.** Product schema on all 16 SKUs, Organization + LocalBusiness on the homepage with the Red Oak NAP, FAQPage on the half-cow guide. See `04-schema.md`.

---

## 5. Meta title/description pattern

Formula for product pages:

> `{Cut} | Dry-Aged {Grass Fed} Angus Beef | Mundorf Heritage Beef`

Formula for city pages:

> `Grass Fed Beef Delivery to {City} | Dry-Aged Angus from Iowa | Mundorf`

Full per-SKU matrix requires the live product list — blocked pending catalog access (see §7).

---

## 6. One honest-positioning risk

The catalog is described as **grass fed and grain (corn) finished**. "Grass fed beef" (33,100/mo) is the volume term, but a meaningful share of that search intent means *grass-finished* — and buyers in that segment are unusually label-literate.

Targeting the term is correct; the volume is real and the claim is truthful. But the collection page and any content targeting it should state the corn finish plainly and sell it as a flavor and marbling decision, which is what it is. Burying it invites the exact bounce-and-complain pattern that costs a food brand its reviews.

Recommendation: rank for the term, tell the truth on the page, and make the finish part of the pitch rather than fine print.

---

## 7. Blocked pending access

These deliverables are specified but cannot be built from this environment:

| Item | Needs |
|---|---|
| Per-SKU meta title/description matrix (16 SKUs) | Live product titles + handles |
| Existing-URL audit / redirect map | Current sitemap crawl |
| Theme-level Liquid edits | Theme export or repo access |
| Confirmation of canonical + schema state | Live page source |

`mhbeef.com` is blocked by this environment's network egress policy, so the store cannot be crawled from here. Resolution options are in the handoff note.
