# Shopify schema

## Find the duplicates first

Before writing any markup, find what the store already emits. Stock themes ship `Product`
JSON-LD in `sections/main-product.liquid`, review apps add their own, and SEO apps add a
third. Two `Product` blocks on one page is the most common structured-data fault on Shopify
and it makes the page's markup unreliable rather than doubly good.

How to check:

1. View source on a product page and search for `application/ld+json` — count the blocks.
2. Grep the theme: `"@type"\s*:\s*"Product"` across `sections/`, `snippets/`, `layout/`.
3. Run the rendered URL through Google's Rich Results Test, which reports what it actually
   parsed rather than what you think you wrote.

Resolve to **one** `Product` block per page. If an app owns it and does it correctly, remove
the theme's. If the theme's is better, disable the app's feature. Do not leave both.

## Product + Offer

```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "@id": "https://store.com/products/handle#product",
  "name": "Exact product title as shown on the page",
  "description": "Matches the visible product description.",
  "sku": "SKU-123",
  "gtin13": "0000000000000",
  "brand": { "@type": "Brand", "name": "Brand Name" },
  "image": [
    "https://cdn.shopify.com/…/main.jpg",
    "https://cdn.shopify.com/…/alt.jpg"
  ],
  "offers": {
    "@type": "Offer",
    "url": "https://store.com/products/handle",
    "priceCurrency": "USD",
    "price": "149.00",
    "availability": "https://schema.org/InStock",
    "itemCondition": "https://schema.org/NewCondition",
    "priceValidUntil": "2027-01-01",
    "seller": { "@id": "https://store.com/#organization" },
    "shippingDetails": { "@id": "https://store.com/#shipping" },
    "hasMerchantReturnPolicy": { "@id": "https://store.com/#returns" }
  }
}
```

In Liquid, drive it from the product object so it cannot drift from the page:

```liquid
"name": {{ product.title | json }},
"description": {{ product.description | strip_html | truncate: 300 | json }},
"sku": {{ product.selected_or_first_available_variant.sku | json }},
"price": {{ product.selected_or_first_available_variant.price | divided_by: 100.0 | json }},
"availability": "https://schema.org/{% if product.available %}InStock{% else %}OutOfStock{% endif %}"
```

Note `divided_by: 100.0` — Shopify stores prices in cents, and emitting `14900` instead of
`149.00` is a silent, common, and very visible error once it reaches Merchant Center.

### Multiple variants

For a product with a real price range, `AggregateOffer` describes it more honestly than
picking one variant:

```json
"offers": {
  "@type": "AggregateOffer",
  "priceCurrency": "USD",
  "lowPrice": "89.00",
  "highPrice": "249.00",
  "offerCount": 4,
  "availability": "https://schema.org/InStock"
}
```

Use single `Offer` when the page shows one price, `AggregateOffer` when it shows a range.
Match what the customer sees.

## Merchant listing properties

`shippingDetails` and `hasMerchantReturnPolicy` increasingly affect eligibility for free
product listings, and most stores omit both. Define them once in the global graph and
reference by `@id` from every product rather than repeating them.

```json
{
  "@type": "OfferShippingDetails",
  "@id": "https://store.com/#shipping",
  "shippingRate": {
    "@type": "MonetaryAmount", "value": "0", "currency": "USD"
  },
  "shippingDestination": {
    "@type": "DefinedRegion", "addressCountry": "US"
  },
  "deliveryTime": {
    "@type": "ShippingDeliveryTime",
    "handlingTime": { "@type": "QuantitativeValue", "minValue": 1, "maxValue": 2, "unitCode": "DAY" },
    "transitTime":  { "@type": "QuantitativeValue", "minValue": 2, "maxValue": 5, "unitCode": "DAY" }
  }
},
{
  "@type": "MerchantReturnPolicy",
  "@id": "https://store.com/#returns",
  "applicableCountry": "US",
  "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
  "merchantReturnDays": 30,
  "returnMethod": "https://schema.org/ReturnByMail",
  "returnFees": "https://schema.org/FreeReturn"
}
```

These must match the store's actual published policies. For perishable goods the return
policy is often "no returns", and `MerchantReturnNotPermitted` is the honest value — use it
rather than omitting the property.

## AggregateRating and reviews

Only include `aggregateRating` when reviews are **rendered on the page**. If Judge.me, Loox,
or Shopify's reviews app displays them, mark them up — ideally let the app own that block so
the numbers cannot drift.

```json
"aggregateRating": {
  "@type": "AggregateRating",
  "ratingValue": "4.8",
  "reviewCount": "127"
}
```

Never hardcode these values. A static `4.8` that no longer matches the visible reviews is a
policy violation and it is trivially detectable.

## Collection pages

Collections are category pages, so mark them up as a list plus a breadcrumb. This is
routinely skipped and it is one of the cheaper wins available.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://store.com/collections/beef-boxes#page",
      "name": "{{ collection.title }}",
      "description": "{{ collection.description | strip_html }}",
      "url": "https://store.com/collections/beef-boxes"
    },
    {
      "@type": "ItemList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "url": "https://store.com/products/handle",
          "name": "Product Name"
        }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://store.com/" },
        { "@type": "ListItem", "position": 2, "name": "Collection Title" }
      ]
    }
  ]
}
```

Generate the `ItemList` by looping `collection.products` — capped at the products actually
rendered on that page, not the full collection.

## Subscriptions and selling plans

For a subscription box, the recurring price belongs in the offer rather than being implied
by the copy:

```json
"offers": {
  "@type": "Offer",
  "priceCurrency": "USD",
  "availability": "https://schema.org/InStock",
  "priceSpecification": {
    "@type": "UnitPriceSpecification",
    "price": "129.00",
    "priceCurrency": "USD",
    "billingIncrement": 1,
    "billingDuration": 1,
    "unitCode": "MON"
  }
}
```

When a product offers both one-time and subscription purchase, the schema should reflect
whichever price is shown by default on page load, and `AggregateOffer` covers the span if
both are displayed together.

## Validation

- One `Product` block per product page — verified in rendered source, not in the theme file.
- Prices divided by 100 and formatted with decimals.
- `availability` driven by `product.available`, never hardcoded.
- Every `image` URL loads.
- `aggregateRating` present only where reviews are visible.
- Rich Results Test and Merchant Center diagnostics both clean.
- Feed data and on-site data agree — a mismatch suspends listings, and the feed is the
  thing nobody re-checks after launch.
