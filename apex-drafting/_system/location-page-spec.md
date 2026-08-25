# Location page spec — what "cleaned up" has to mean

## The diagnosis

Apex runs city pages at `/service-areas/<city>-<st>/` across at least four cities
in two states (Corpus Christi, Syracuse, White Plains, Yonkers), plus state hubs.
The public snippets for those pages are near-identical — same value props, same
service list, same phrasing, city name swapped.

That is the doorway-page pattern, and it is the single most likely reason the
location pages underperform. Google's spam policies name doorway pages
explicitly: pages built for many similar search variants that funnel users to the
same destination without offering distinct value at each stop.

For Apex the risk is sharper than usual, for a specific reason: **the business is
100% remote with no presence in any of these cities.** A plumber with a truck in
Yonkers has a real-world claim to a Yonkers page. A remote drafting studio in
Colorado City, Arizona does not — unless the page earns it with content that is
genuinely about Yonkers.

So "cleaned up" cannot mean better paragraphs about Apex. Rewriting the same
pitch more nicely leaves the pages just as duplicative. It has to mean replacing
the swapped-name filler with material that could only have been written about
that one jurisdiction.

## The reframe that makes these pages work

A homeowner searching "house plans Salt Lake City" is not asking who can draw.
Anyone can draw. They are asking, usually without knowing the words for it:

> *Will these drawings get through my city's plan review without three rounds of
> corrections?*

That question has a genuinely different answer in every jurisdiction, and it is
the one question a remote drafting studio is uniquely positioned to answer well —
because they submit into many jurisdictions and see the rejection patterns.

That is the content moat. Permitting reality per jurisdiction is not
duplicable, is not on competitors' pages, and directly matches buying intent.

## The 60% rule

**At least 60% of the body of every location page must be content that would be
factually wrong on any other city's page.**

If a paragraph survives find-and-replace of the city name, it belongs in a shared
component, not in the page body.

### Required jurisdiction-specific blocks

Each city page carries these, in this order, after a short intro:

1. **Who reviews your plans.** The actual building/permit authority by name, and
   whether submittal is electronic or over the counter.
2. **What the submittal set has to contain.** The sheets that office expects —
   site plan, floor plans, elevations, sections, structural, energy compliance.
   This genuinely varies.
3. **The local code baseline.** Adopted code edition plus local amendments, and
   the design loads that drive the structure — ground snow load, seismic design
   category, wind speed.
4. **ADU rules for this jurisdiction.** State floor plus the local overlay. This
   is the highest-intent block on the page for most Utah and California cities.
5. **What typically gets a set rejected here.** The correction patterns for that
   office. Most valuable block on the page; costs nothing to be honest about.
6. **How a remote studio works with this office.** Direct, not defensive.

### Shared components (build once, reference, do not retype)

Services list, pricing anchor ($799 stock plans), process steps, revision policy,
turnaround, trust signals, CTA. These live in a template partial. They are the
40%.

## Rules

**Never imply a local office.** No "our Salt Lake City team," no invented local
address, no local-sounding phone. State plainly that the studio is remote and
frame it as the advantage it is: no office visits, work with any jurisdiction,
plans e-submitted.

**Never put a fabricated address in schema.** Use `Service` with `areaServed`,
and point `provider` at the one real Organization entity in Colorado City, AZ.
`LocalBusiness` markup with a city the business has no premises in is a
structured-data policy violation and it undermines entity resolution across the
whole site — including the pages that are legitimate.

**Never publish an unverified number.** Fees, review timelines, and sheet counts
change. Every one carries `[VERIFY]` in draft and either gets confirmed against
the jurisdiction's own page or gets cut. A wrong permit timeline on a client site
is worse than no page at all.

**Link the local source.** Each page links the actual building department page it
describes. Costs one outbound link; buys the accuracy signal that separates this
from competitor filler.

## Schema block

Every location page:

```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "Residential drafting and permit-ready house plans",
  "provider": { "@id": "https://www.apexdraftingservices.com/#organization" },
  "areaServed": { "@type": "City", "name": "Salt Lake City", "addressRegion": "UT" },
  "hasOfferCatalog": { "@id": "https://www.apexdraftingservices.com/#services" }
}
```

One canonical `Organization` node sitewide, carrying the real Colorado City, AZ
address and a complete `sameAs` chain. Every page references it by `@id` rather
than redeclaring it. Redeclared, slightly-different Organization nodes on 40
pages is how an entity graph gets read as 40 businesses.

## Build order

Do not write all fifty cities. Ship the ones with real search demand and real
residential construction volume, and let them earn the next tier.

1. **State hubs first** — UT, AZ, FL, TX, CA, NY. Hubs carry the state code
   baseline and the state ADU law, so city pages inherit and stay short.
2. **Tier 1 cities** — highest permit volume per state. SLC Metro is drafted.
3. **Tier 2** — only after Tier 1 pages show impressions.

A thin page that exists is a liability. A page that does not exist yet is not.

## Retiring Nevada

301 each NV URL to the nearest surviving hub. Do not delete and do not leave them
live-but-unlinked. Remove from the sitemap after the redirects are in place, and
keep the redirects permanently.
