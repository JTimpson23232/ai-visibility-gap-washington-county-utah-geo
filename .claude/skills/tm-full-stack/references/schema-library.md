# Schema library

Two governing rules, because they explain every specific instruction below:

1. **Markup must be a true representation of the visible page.** Google's structured-data
   policies treat mismatched or invented markup as grounds for losing rich results
   entirely. An `AggregateRating` with no visible reviews is not a free win — it is a
   liability.
2. **Wrong-subtype or unlinked markup dilutes the entity.** Bare `LocalBusiness` where a
   specific subtype exists, or `Person` with no `sameAs`, actively weakens the resolution
   you are working to build.

Build it once, validate against the rendered page, then leave it alone.

## The base graph

Every page gets a single `<script type="application/ld+json">` in `<head>` containing an
`@graph`. Using `@id` references rather than repeating objects keeps the entity singular
across the whole site.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://example.com/#organization",
      "name": "Exact Legal Name",
      "url": "https://example.com",
      "email": "hello@example.com",
      "telephone": "+1-555-555-5555",
      "foundingDate": "2014",
      "description": "One sentence, specific, matching the About page.",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "123 Main St Suite 200",
        "addressLocality": "City",
        "addressRegion": "ST",
        "postalCode": "00000",
        "addressCountry": "US"
      },
      "areaServed": { "@type": "AdministrativeArea", "name": "County, State" },
      "founder": { "@id": "https://example.com/#founder-slug" },
      "sameAs": ["…verified profile URLs…"]
    },
    {
      "@type": "Person",
      "@id": "https://example.com/#founder-slug",
      "name": "Real Human Name",
      "jobTitle": "Founder",
      "worksFor": { "@id": "https://example.com/#organization" },
      "url": "https://example.com/about",
      "knowsAbout": ["Specific expertise", "Not buzzwords"],
      "sameAs": ["…the person's own profiles…"]
    },
    {
      "@type": "Article",
      "@id": "https://example.com/page/#article",
      "headline": "Matches the H1",
      "description": "Matches the meta description",
      "datePublished": "2026-01-15",
      "dateModified": "2026-01-15",
      "inLanguage": "en-US",
      "author": { "@id": "https://example.com/#founder-slug" },
      "publisher": { "@id": "https://example.com/#organization" },
      "mainEntityOfPage": { "@type": "WebPage", "@id": "https://example.com/page/" },
      "about": [{ "@type": "Thing", "name": "Topic" }]
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://example.com/page/#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://example.com/" },
        { "@type": "ListItem", "position": 2, "name": "This Page" }
      ]
    }
  ]
}
```

The last breadcrumb item deliberately has no `item` — it is the current page.

## Choosing the page type

| Page | Type | Notes |
|---|---|---|
| Blog post, guide, field notes | `Article` (or `BlogPosting`) | Needs `author`, `datePublished` |
| Service page | `Service` | Set `provider`, `areaServed`, `serviceType` |
| Product page | `Product` + `Offer` | See tm-full-shopify-stack for commerce specifics |
| Comparison / "how to choose" | `Article` + `FAQPage` | The comparison table is the asset |
| Company profile / About | `AboutPage` + `Organization` | Where the sameAs chain lives most naturally |
| Step-by-step instructions | `HowTo` | Only when there really are ordered steps |
| Local premises | Specific `LocalBusiness` subtype | Never the bare parent type |

Pick the most specific subtype that is accurate. `HomeAndConstructionBusiness`,
`LegalService`, `MedicalBusiness`, `FoodEstablishment` all resolve more sharply than
`LocalBusiness`.

## FAQPage

Only mark up questions that are genuinely on the page, visible to a reader, with answers
that actually answer them. The markup text should match the visible text closely.

```json
{
  "@type": "FAQPage",
  "@id": "https://example.com/page/#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "The question exactly as a person would ask it",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A direct answer in the first sentence, then the nuance."
      }
    }
  ]
}
```

Write the answer so the first sentence stands alone. That sentence is what gets extracted.

## Service

```json
{
  "@type": "Service",
  "@id": "https://example.com/service/#service",
  "name": "Service name as customers say it",
  "serviceType": "Category term",
  "provider": { "@id": "https://example.com/#organization" },
  "areaServed": { "@type": "AdministrativeArea", "name": "County, State" },
  "description": "Specific, matches visible copy.",
  "offers": {
    "@type": "Offer",
    "priceCurrency": "USD",
    "price": "0.00",
    "availability": "https://schema.org/InStock"
  }
}
```

Omit `offers` entirely rather than inventing a price. An absent property is neutral; a
wrong one is a policy problem.

## Validation

Before shipping, confirm:

- The JSON parses. A trailing comma silently kills the entire block.
- Every `@id` referenced is defined somewhere in the graph or resolves site-wide.
- Every `sameAs` URL loads and is the right entity.
- `headline` matches the H1; `description` matches the meta description.
- Nothing is claimed in markup that a reader cannot see on the page.
- Dates are ISO 8601 (`2026-01-15`), and `dateModified` is honest.

Run it through Google's Rich Results Test and the Schema.org validator against the
*rendered* page, not the source file — if the site injects or rewrites anything, only the
rendered output tells the truth.
