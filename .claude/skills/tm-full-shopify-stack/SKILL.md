---
name: tm-full-shopify-stack
description: >-
  Timpson Marketing's full-stack SEO + GEO playbook for Shopify storefronts. Use this
  whenever the work touches a Shopify store — auditing or rebuilding a store, optimizing
  product or collection pages, editing theme.liquid / templates / sections, writing Product
  and Offer schema, fixing canonical and faceted-filter crawl bloat, editing
  robots.txt.liquid, planning a redirect map for a redesign, setting up collection
  descriptions and metafields, or improving how a store's products get named by ChatGPT,
  Perplexity, Gemini, and Google AI Overviews. Trigger this over tm-full-stack for anything
  on a .myshopify.com domain or a Shopify-hosted custom domain, and trigger it even when
  the ask sounds generic ("redo their site", "make the product pages better", "why isn't
  this collection ranking"), because Shopify's fixed URL structure and theme layer change
  the right answer to almost all of those.
---

# TM Full Shopify Stack

Everything in `tm-full-stack` still applies — entity foundation first, schema that matches
the visible page, per-engine measurement. This skill covers what changes when the site is
Shopify, which is more than it first appears.

## What Shopify changes

Three constraints drive most of the differences, and knowing them prevents proposing work
the platform will not allow:

1. **The URL structure is fixed.** You cannot remove the `/products/` or `/collections/`
   prefix, and you cannot hand-edit `sitemap.xml`. Plans that assume a custom URL taxonomy
   are dead on arrival — design the architecture inside Shopify's shape instead.
2. **The theme owns the `<head>`.** Schema, canonicals, and meta tags come from Liquid
   templates, and stock themes frequently ship broken or duplicated Product schema. Assume
   the theme is wrong until you have read it.
3. **Apps inject scripts you did not write.** Performance and, occasionally, duplicate
   structured data come from apps. Audit the app list as part of the technical pass.

## Running the stack

### Layer 1 — Entity foundation

Identical to `tm-full-stack`: score the 18 citation surfaces, make NAP byte-identical,
build the `sameAs` chain. A DTC store still has to be a resolvable entity before its
products get named in AI answers.

Shopify-specific additions to the surface list:
- Google Merchant Center feed, with product data matching the on-site data exactly
- Shop app presence
- Marketplace listings (Amazon, Faire, local co-ops) where the brand also sells

**Gate:** score ≥ 13/36 before investing in content. Same rule, same reason.

### Layer 2 — Architecture

This is where most Shopify stores lose the most traffic, and it comes down to one
under-used page type.

**Collections are the category keyword target. Products are not.** A product page targets
`{brand} {specific product}` and long-tail variants. The head commercial term — the one
with the volume, e.g. "grass fed beef delivery" — belongs to a collection page. Most stores
never rank for it because the theme gives collections a title, a grid, and nothing else.
The fix is to give collections real body copy, which `references/shopify-content.md` covers.

Map the store like this:

| Page type | Targets | Example |
|---|---|---|
| Collection | Head category + modifier terms | `/collections/beef-boxes` → "beef box delivery" |
| Product | Brand + product, long-tail specifics | `/products/20lb-sampler-bundle` |
| Page (`/pages/`) | Informational, trust, comparison | `/pages/how-our-beef-is-raised` |
| Blog article | Question and research intent | `/blogs/{topic}/{article}` |

The three-page cluster from `tm-full-stack` maps onto Shopify as: collection (transactional)
→ `/pages/` comparison guide (evaluative) → `/pages/about` or brand story (verification).
Interlink all three.

### Layer 3 — Technical build

Read `references/shopify-technical.md` before touching the theme. It covers the canonical
and faceted-filter behaviour, `robots.txt.liquid`, the sitemap's real constraints, which
theme files to edit, the redirect map for a redesign, and the performance items that
actually matter on Liquid.

The short list of things that are wrong on most stores:

- Duplicate or malformed `Product` JSON-LD, usually the theme's block plus an app's block
- Collection pages with no indexable body copy
- Filter and sort parameters burning crawl budget
- `?variant=` URLs treated as distinct pages
- Missing `shippingDetails` and `hasMerchantReturnPolicy`, which now matter for merchant
  listings
- Default `/blogs/news/` handle left in place
- Images served at full resolution because nobody set `image_url: width:`

### Layer 4 — Schema

`references/shopify-schema.md` has the Product/Offer graph, the collection `ItemList`, the
duplicate-schema trap and how to find it, and the subscription/selling-plan case.

The rule from `tm-full-stack` binds harder in commerce: **never mark up what is not
visible.** An `AggregateRating` with no rendered reviews is a policy violation, and on a
store it is also the easiest thing in the world for a competitor to report.

### Layer 5 — Content

`references/shopify-content.md` covers collection descriptions, PDP copy that earns
citations, metafields for structured attributes, and the blog architecture.

The GEO-specific point: generative engines quote **specific, falsifiable attributes**. "Our
beef is high quality" is unquotable. "Dry-aged 21 days, 100% grass-fed, finished on hay,
oats, and corn, shipped frozen in insulated boxes from Independence, Kansas" is quotable
five different ways. Put the real specifications on the page in prose, not only in a spec
table, because prose is what gets extracted.

### Layer 6 — Measurement

Per-engine tracking as in `tm-full-stack`, plus commerce signals:

- Shopify Analytics: sessions → conversion by landing page, so SEO wins tie to revenue
- Search Console: filter to `/collections/` and `/products/` separately — they behave
  differently and blending them hides which layer is working
- Merchant Center diagnostics for feed-vs-site mismatches
- Per-engine prompts written as a shopper would ask: "where can I buy {product} online",
  "best {category} delivered", "{brand} vs {competitor}"

## Reference files

- `references/shopify-technical.md` — URLs, canonicals, robots, sitemap, theme files,
  redirects, performance
- `references/shopify-schema.md` — Product/Offer/ItemList, duplicate detection,
  subscriptions, merchant listings
- `references/shopify-content.md` — collections, PDP copy, metafields, blog

## Working notes

**Read the theme before proposing anything.** `layout/theme.liquid`,
`sections/main-product.liquid`, and `snippets/` tell you what the store actually does. A
recommendation written without reading them is a guess.

**Never bulk-edit products or the theme without a backup.** Duplicate the theme before
editing and work on the copy. Shopify's theme editor has no meaningful undo across
sessions, and a broken `theme.liquid` takes the whole storefront down.

**When you have no store access.** If you cannot reach the storefront or the admin, say so
and stop. Do not audit a store from its category or from what the brand probably sells —
a fabricated audit gets acted on, which makes it worse than none.
