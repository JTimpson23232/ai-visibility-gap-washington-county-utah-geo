# Shopify content architecture

## Collections: the page everyone under-builds

The head commercial term for a store — "grass fed beef delivery", "organic dog food
subscription" — is a category query, and the page that should own it is the collection.
Most Shopify stores never rank for their own category because the theme renders a title, a
product grid, and nothing an engine can read as expertise.

Fix the template so collections can carry real content:

- **Above the grid:** two or three sentences establishing what the category is and who it
  is for. Keep it short; shoppers came to see products.
- **Below the grid:** the substantial copy — 300–600 words answering the questions a buyer
  asks before choosing, plus an FAQ block. Below-grid placement keeps the commercial
  experience intact while giving the page something to rank and be cited for.
- **Internal links** to the relevant `/pages/` guides and blog articles.

`collection.description` is a single rich-text field and gets unwieldy for long content.
For anything substantial use metafields instead:

```
custom.intro_copy      (rich text)   → rendered above the grid
custom.buying_guide    (rich text)   → rendered below the grid
custom.faq             (list)        → rendered below, mirrored into FAQPage schema
```

In `sections/main-collection-product-grid.liquid`:

```liquid
{% if collection.metafields.custom.intro_copy %}
  <div class="collection-intro">{{ collection.metafields.custom.intro_copy }}</div>
{% endif %}
```

Metafields keep merchandising and SEO copy separable, which matters when a client wants to
reshuffle the grid without touching the ranking asset.

## Product pages

A PDP has two jobs that pull in different directions: convert someone who is ready, and be
quotable to an engine answering someone who is not there yet. Sequence resolves it —
conversion elements first, depth below.

**Above the fold:** title, price, variant/selling-plan selector, primary image, one-sentence
value claim, add to cart.

**Below:** the specifics. This is the GEO surface, and the rule is that generative engines
quote **falsifiable attributes**, not adjectives. Compare:

> Our beef is premium quality, raised with care by our family.

Nothing there can be quoted, because nothing there is a fact. Versus:

> Every box is 100% grass-fed, finished on hay, oats, and corn, dry-aged 21 days, cut and
> vacuum-sealed at a USDA-inspected facility, and shipped frozen in insulated packaging
> from Independence, Kansas. A 20 lb sampler holds roughly 10 lb ground beef, 6 lb roasts,
> and 4 lb steaks.

That paragraph can be cited for at least five different queries — aging, finishing,
packaging, origin, and box composition.

Put these in prose, not only in a spec table. Tables are good for scanning; prose is what
gets extracted into an answer. Ideally do both, and let them agree.

Include on every PDP:
- What is in it, in units a person understands (pounds and cuts, not just SKU weight)
- How it ships, how it arrives, how long it keeps
- Who it suits and who it does not — the honest exclusion earns trust and gets quoted
- Sourcing and process specifics
- Real Q&A drawn from actual customer emails, mirrored into `FAQPage` schema

**Alt text** on every image, describing the product concretely: "20 lb beef box with ground
beef, roasts, and ribeye steaks in insulated packaging", not "beef box image".

## Blog

Rename the default `/blogs/news/` handle to something topical — `/blogs/ranch-notes/`,
`/blogs/buying-guide/`. The default handle signals an unattended store.

Blog architecture mirrors the cluster model in `tm-full-stack`:

| Article type | Intent | Links to |
|---|---|---|
| Comparison ("X vs Y") | Evaluative | The collection that wins the comparison |
| How-to / preparation | Post-purchase and research | Relevant products |
| Sourcing / behind-the-scenes | Trust and verification | About page, brand story |
| Seasonal / occasion | Timely commercial | Seasonal collection |

Every article needs a real named author with a byline and a bio. Shopify's article author
field defaults to the store owner's account name, which is often an email prefix — set it
deliberately and mark it up as a `Person` with `sameAs` links.

Articles should link **into** collections with descriptive anchor text. The blog's job is
to earn citations and pass authority to commercial pages, not to accumulate posts.

## Pages (`/pages/`)

Where the evaluative and trust content lives. The set worth having:

- **How it works / how we source** — the process page. Heavy on specifics; this is the page
  most likely to be cited for "how is X made" queries.
- **Comparison guide** — honest comparison against the alternatives, including named
  competitors where defensible. Comparison content earns disproportionate citations because
  it is what people actually ask engines for.
- **Shipping and returns** — must match the `shippingDetails` and `hasMerchantReturnPolicy`
  markup exactly.
- **About** — the entity page. The `sameAs` chain, the real people, the location, the
  history. This is the page that resolves the brand as a real business.

## Writing checklist

- [ ] One clear intent per page; no two pages chasing the same query
- [ ] Title front-loaded with the intent, under ~60 characters
- [ ] Meta description states a specific claim, not a category label
- [ ] First sentence under each heading answers that heading's question
- [ ] Concrete, falsifiable attributes in prose
- [ ] FAQ drawn from real questions, mirrored in schema
- [ ] Named author with verification links
- [ ] Internal links to sibling cluster pages with descriptive anchors
- [ ] Alt text describes the actual product
- [ ] Nothing asserted in copy that the schema contradicts, and vice versa
