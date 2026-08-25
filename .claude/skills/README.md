# Timpson Marketing agency skills

Two paired skills encoding the house SEO + GEO method. Claude loads them automatically when
a task matches their description; you can also invoke them directly.

| Skill | Invoke as | Use for |
|---|---|---|
| `tm-full-stack` | `/tm-full-stack` | Any site — audits, schema, content clusters, entity work, per-engine measurement |
| `tm-full-shopify-stack` | `/tm-full-shopify-stack` | Shopify storefronts specifically |

Skill names cannot contain capital letters, so the Shopify one is `tm-full-shopify-stack`
rather than `tm-full-Shopify-stack`.

## Structure

```
tm-full-stack/
├── SKILL.md                          the ordered stack and its gates
└── references/
    ├── entity-foundation.md          18 citation surfaces, NAP rules, sameAs chain
    ├── schema-library.md             JSON-LD graph templates, type selection
    └── measurement.md                SemRush reading guide, per-engine tracking, publish QA

tm-full-shopify-stack/
├── SKILL.md                          what Shopify changes, and the stack adapted
└── references/
    ├── shopify-technical.md          URLs, canonicals, robots.txt.liquid, sitemap, redirects, speed
    ├── shopify-schema.md             Product/Offer, duplicate detection, merchant listings, subscriptions
    └── shopify-content.md            collections as category targets, PDP copy, metafields, blog
```

## The idea both skills are built around

Work runs foundation → architecture → content → measurement, and the order is the strategy.
Classic ranking is a slope; generative citation is a threshold — the answer either names the
business or it does not. Below roughly 50 independent brand mentions with clean NAP, engines
decline to name a business at all. For those clients more content is the wrong lever, so both
skills gate content work behind an entity score of 13/36.

## Scope note

These skills tell Claude to stop and say so when it cannot reach a client's live site, rather
than auditing from memory. A fabricated audit is worse than no audit because it gets acted on.
