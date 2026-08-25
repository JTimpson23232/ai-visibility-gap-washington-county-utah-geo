# Entity foundation: the 18 citation surfaces

An AI engine confirms a business is real by cross-checking independent sources. These 18
surfaces are the sources it checks. The point of the exercise is not "be on more sites" —
it is that the sites **agree with each other**, because disagreement is what destroys
confidence.

## The scored audit

Score honestly. Claimed and NAP-consistent = 2. Claimed but inconsistent, thin, or
half-filled = 1. Missing = 0. Maximum 36.

| # | Surface | What full points means | Pts |
|---|---|---|---|
| 1 | Google Business Profile | Claimed, correct primary category, exact NAP, current hours | 0/1/2 |
| 2 | Bing Places | Claimed, NAP matches GBP exactly | 0/1/2 |
| 3 | Apple Business Connect | Claimed, appears in Apple Maps, exact NAP | 0/1/2 |
| 4 | Yelp | Claimed, correct category, NAP matches | 0/1/2 |
| 5 | Better Business Bureau | Listed and accurate (accredited is a bonus, not required) | 0/1/2 |
| 6 | LinkedIn company page | Exists, branded vanity URL, links to site | 0/1/2 |
| 7 | LinkedIn personal (owner) | Real named owner, publicly tied to the company | 0/1/2 |
| 8 | Facebook business page | Claimed, NAP matches, not dormant | 0/1/2 |
| 9 | YouTube / video presence | Branded channel with real content, not a placeholder | 0/1/2 |
| 10 | Industry directory #1 | The vertical's primary directory, claimed, NAP matches | 0/1/2 |
| 11 | Industry directory #2 | A second trade, licensing, or association listing | 0/1/2 |
| 12 | Local / regional directory | Chamber of commerce, city, or regional business listing | 0/1/2 |
| 13 | Data aggregators | Consistent record at the major data providers | 0/1/2 |
| 14 | Review platform depth | Genuine review volume, not three from launch week | 0/1/2 |
| 15 | Editorial / press mention | At least one independent article naming the business | 0/1/2 |
| 16 | Podcast / interview presence | A named appearance somewhere off-site | 0/1/2 |
| 17 | Named author on content | A real, traceable human byline — never "admin" | 0/1/2 |
| 18 | `sameAs` chain in schema | Organization + Person schema linking all of the above | 0/1/2 |

## Reading the score

**0–12 — Shadow Entity.** Engines cannot resolve this business. Nothing published on the
website will move AI citations until this changes. The entire early budget belongs here,
and the proposal should say so even when the client came asking for blog posts.

**13–24 — Emerging.** Recognizable to some engines, invisible to others. This is where
per-engine measurement earns its fee, because the failure is usually isolated to one or two
engines and blended scoring hides it.

**25–36 — Established entity.** Above the threshold. Schema and on-site content now
compound, and the work shifts from *get recognized* to *get recommended*.

## NAP rules

Byte-identical means byte-identical. These are all different businesses as far as an
entity resolver is concerned:

- `123 Main St, Suite 200` / `123 Main Street Ste. 200` / `123 Main St #200`
- `(435) 212-3354` / `435-212-3354` / `+1 435 212 3354`
- `Diamond R Cattle` / `Diamond R Cattle Co.` / `Diamond R Cattle Company`

Pick one canonical form of each — legal name, street address, phone — write it down in the
client file, and propagate that exact string. When a surface forces a different format
(some directories reformat phone numbers), that is acceptable; what is not acceptable is
*you* introducing variance.

Phone number format for schema should be E.164: `+1-435-212-3354`.

## The sameAs chain

`sameAs` is how you tell an engine "these accounts are all the same entity." Without it,
you have 18 unconnected profiles; with it, you have one entity corroborated 18 ways.

Attach it to both the `Organization` and the `Person`, and keep the two lists distinct —
the company's LinkedIn belongs on the Organization, the founder's on the Person. Mixing
them muddies exactly the distinction you are trying to draw.

```json
{
  "@type": "Organization",
  "@id": "https://example.com/#organization",
  "name": "Exact Legal Name",
  "url": "https://example.com",
  "telephone": "+1-555-555-5555",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "123 Main St Suite 200",
    "addressLocality": "St. George",
    "addressRegion": "UT",
    "postalCode": "84770",
    "addressCountry": "US"
  },
  "sameAs": [
    "https://www.linkedin.com/company/...",
    "https://www.facebook.com/...",
    "https://www.youtube.com/@...",
    "https://www.yelp.com/biz/...",
    "https://www.bbb.org/us/..."
  ],
  "founder": { "@id": "https://example.com/#founder-slug" }
}
```

Only list profiles that actually exist and actually resolve. A `sameAs` pointing at a 404
is a broken corroboration, and it is trivially checkable — so it will be checked.

## Sequencing the fix

1. **Measure per engine first**, so you have a defensible before-picture.
2. **Claim and standardize the 18 surfaces.** For a Shadow Entity this is the single
   highest-leverage weekend of work available, and it is unglamorous enough that
   competitors skip it.
3. **Build the sameAs chain** in schema so the profiles resolve to one entity.
4. **Earn a few real mentions.** Independent editorial beats self-published volume by a
   wide margin. Put a credentialed human behind the content.
5. **Then produce on-site content, and re-measure monthly.**

Run it out of order and you spend the client's money on assets that nothing references yet.
