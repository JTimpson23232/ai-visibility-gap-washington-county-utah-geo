# Measurement: SemRush, per-engine tracking, and publish QA

## Reading SemRush without fooling yourself

The sheet will happily point you at the wrong work. Volume is the most visible column and
the least useful one in isolation. Work in this order:

**1. Organic Positions → find the striking distance band.** Filter to positions 4–20. These
are pages the engine already considers relevant; moving one of them is far cheaper than
creating a new page. Sort by volume within that band. This is almost always where the first
month's wins come from, and it is the section clients never look at themselves.

**2. Keyword Gap → find intent the client has no page for.** Run the client against 3–4
real competitors (the ones actually ranking, not the ones the client names). The useful
column is *Missing* — keywords where every competitor ranks and the client does not. That
is a content-architecture hole, and it usually maps cleanly onto a three-page cluster.

**3. Difficulty, read honestly.** KD is a rough proxy for how many strong domains you must
outrank. Weigh it against the client's actual authority, not against the average site. For
a Shadow Entity, anything above ~40 is aspirational for year one regardless of how good the
copy is — the entity has to clear the threshold first.

**4. Intent labels, then dedupe.** Group keywords by what the searcher wants, not by string
similarity. "grass fed beef delivery" and "is grass fed beef worth it" share words and
share nothing else. One page per intent; multiple pages per intent is cannibalization.

**5. Cross-check against Search Console.** SemRush estimates; GSC observes. Where they
disagree about the client's own site, GSC wins. Use SemRush for competitor and market
shape, GSC for what is actually happening.

What to hand the client: the striking-distance list with an action per row, the top intent
gaps as proposed pages, and one honest sentence about what is out of reach this year.
Nobody needs a 4,000-row export.

### When there is no SemRush access

Say so explicitly in the deliverable, then work from the live site, visible competitors,
and category knowledge. Label every figure as an estimate. The failure to avoid is a
modelled number presented as a measured one — clients set budgets against those.

## Per-engine visibility tracking

Blended "AI visibility" scores hide the thing you need to know. Track each engine
separately, because the failure is normally isolated to one or two, and the fix differs.

Run the same prompt set monthly against ChatGPT, Perplexity, Gemini, and Google AI
Overviews. Log whether the brand is **named**, **linked**, or **absent** — those are three
different outcomes and collapsing them loses the signal.

Prompt set, adapted per client (5–8 is enough if they are the right ones):

1. `best {category} in {city}` — the core commercial query
2. `{category} near {city}` — proximity intent
3. `who should I hire for {specific problem} in {city}` — natural-language buying
4. `{brand name}` — bare-brand resolution; the cleanest Shadow Entity test
5. `is {brand name} legit` / `{brand name} reviews` — trust resolution
6. `{comparison the category actually argues about}` — e.g. "grass fed vs grain finished"
7. `how much does {service} cost in {city}` — the question that pulls citations

Tracking sheet columns:

`date | engine | prompt | named? | linked? | position in answer | competitors named | notes`

The "competitors named" column is the one clients react to, and it is also the most
strategically useful: it tells you exactly which entities the engine currently trusts for
that intent.

Expect step changes, not gradual climbs. Citations tend to flip all at once when the
entity crosses the threshold. Warn the client about this at kickoff — otherwise month two
looks like failure and the engagement gets cut right before it works.

## Publish and QA checklist

Before anything goes live:

**Technical**
- [ ] `<link rel="canonical">` present and self-referential (or correctly cross-pointing)
- [ ] Page listed in `sitemap.xml`; sitemap referenced in `robots.txt`
- [ ] `robots` meta allows indexing (`index, follow`) — check you did not ship a staging `noindex`
- [ ] `lang` attribute set on `<html>`
- [ ] Renders on mobile; no horizontal scroll
- [ ] For GitHub Pages: `.nojekyll` present if any path begins with an underscore

**On-page**
- [ ] One H1, matching the page's single intent
- [ ] Title under ~60 chars, front-loaded
- [ ] Meta description states a specific claim and is quotable
- [ ] Heading hierarchy is sequential — no H2 → H4 jumps
- [ ] Every image has meaningful `alt` text
- [ ] Internal links to both sibling cluster pages, with descriptive anchors
- [ ] External links to primary sources, `rel` set appropriately

**Entity and schema**
- [ ] JSON-LD parses; validated against the *rendered* page
- [ ] `headline` matches H1; schema `description` matches meta description
- [ ] Named author with byline and verification links — never "admin"
- [ ] `sameAs` URLs all resolve to the right entity
- [ ] Nothing claimed in markup that is not visible on the page

**After publish**
- [ ] Submit the URL in Search Console
- [ ] Record the baseline per-engine result for the new page's target intent
- [ ] Diary the publish date so `dateModified` stays honest later
