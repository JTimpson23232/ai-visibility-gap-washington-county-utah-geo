---
name: tm-full-stack
description: >-
  Timpson Marketing's full-stack SEO + GEO (generative engine optimization) execution
  playbook. Use this whenever the work involves getting a business found in search or in
  AI answers — auditing a site, building or rebuilding pages, writing schema/JSON-LD,
  fixing entity and NAP consistency, planning a content cluster, analyzing SemRush or
  Search Console data, or measuring visibility in ChatGPT, Perplexity, Gemini, and Google
  AI Overviews. Trigger this even when the request sounds narrower than it is ("add schema
  to this page", "write a blog post for the client", "why aren't we ranking", "redo their
  site", "make this SEO optimized"), because in this shop those tasks all run through the
  same ordered stack and doing them out of order wastes the client's money. For Shopify
  storefronts specifically, use tm-full-shopify-stack instead.
---

# TM Full Stack

The house method for making a business resolvable, rankable, and citable. It applies to
classic search and to generative engines at the same time, because both now read the same
underlying signal: a coherent entity publishing genuinely useful, clearly authored content.

## The one idea that orders everything

Most SEO work fails because it is done in the wrong order, not because it is done badly.
Content published by an entity the engine cannot resolve does not compound — it just sits
there. So the stack runs foundation → architecture → content → measurement, and you do not
skip forward because a client is impatient for deliverables.

Classic ranking is a slope: position 9 → 4 → 1, each step worth a little more traffic.
Generative citation is a threshold: the synthesized answer either names the business or it
does not. Below roughly 50 independent brand mentions across the open web, with clean and
consistent NAP, engines decline to name a business at all. We call those **Shadow
Entities**. For a Shadow Entity, more content is the wrong lever — off-site authority is
the right one. Diagnose which side of that threshold the client sits on *before* proposing
a scope, because it decides the entire engagement.

## Running the stack

Work the layers in order. Each one has a gate: do not move on until it is met.

### Layer 1 — Entity foundation

The engine decides a business is real the way a skeptical person would: by cross-checking
independent sources and seeing whether they agree. Your job is to make them agree.

- Score the 18 citation surfaces (`references/entity-foundation.md` has the scored table
  and the banding). Claimed and NAP-consistent is full marks; claimed but half-filled or
  inconsistent is half; missing is zero.
- Make name, address, and phone byte-identical everywhere. "Suite 200" vs "Ste. 200" reads
  as two businesses and lowers confidence in both.
- Build the `sameAs` chain so every profile points back to one canonical entity.

**Gate:** score ≥ 13/36 before you write a single new page. Under 13, the entire budget
goes to claiming and correcting profiles, and you say so plainly in the proposal.

### Layer 2 — Architecture

Map demand to pages before writing any of them. The failure mode here is publishing five
pages that all target the same intent and cannibalize each other.

Our default shape for a service or product line is a **three-page cluster**, because it
covers the three distinct things a buyer actually searches at different moments:

| Page | Intent it serves | Typical query shape |
|---|---|---|
| `{topic}-services` | Transactional — ready to hire/buy | "grass fed beef delivery", "{service} in {city}" |
| `{topic}-how-to-choose` | Comparative — still evaluating | "how to choose a {x}", "{x} vs {y}", "what to look for" |
| `{topic}-company-profile` | Navigational/verification — checking you out | "{brand} reviews", "is {brand} legit", brand + city |

The cluster interlinks: each page links to its two siblings with descriptive anchor text.
That mutual linking is what makes the group read as a coherent topic rather than three
orphans, and it is also what gives a generative engine more than one surface to cite.

Keyword work drives which clusters exist, not the other way round. When SemRush data is
available, `references/measurement.md` covers how to read it — the short version is that
you are hunting for intent gaps and realistic difficulty, not for the biggest volume
number on the sheet.

### Layer 3 — Build

Every page ships with the same on-page spine. `references/schema-library.md` has the
copy-paste JSON-LD graph and the rules for which types apply where.

- **Title:** primary intent + qualifier, front-loaded, under ~60 chars.
- **Meta description:** written to earn a click and to be quotable by an AI answer — state
  the specific claim, not "we offer quality service".
- **One H1** that matches the page's single intent.
- **JSON-LD `@graph`** containing, at minimum: `Organization`, `Person` (the real author),
  the page type (`Article`, `Service`, `Product`, …), `FAQPage` where genuine questions
  exist, and `BreadcrumbList`.
- **A real, named, credentialed author** with a byline and verification links. "Admin" is
  a trust leak. Generative engines lean heavily on author signals.
- **Canonical, sitemap entry, robots directive** — see `references/measurement.md` for the
  publish checklist.

Two rules about schema that are worth internalizing rather than memorizing. First, markup
must be a true representation of what is visibly on the page; Google's structured-data
policies make mismatched markup grounds for losing rich treatment entirely, so inventing
an `AggregateRating` that appears nowhere on the page is actively harmful, not neutral.
Second, generic markup with the wrong subtype (bare `LocalBusiness` where
`HomeAndConstructionBusiness` applies) or `Person` with no `sameAs` links does not merely
fail to help — it dilutes the entity you are trying to sharpen. Do it once, validate it
against the rendered page, then stop touching it.

### Layer 4 — Content

Write for the person, structure for the machine. The two are not in tension once the
entity resolves.

- Lead with the specific, falsifiable claim. Generative engines quote sentences that carry
  a concrete assertion; they skip throat-clearing.
- Answer the question in the first paragraph under each heading, then elaborate. This is
  what makes a passage extractable.
- Cite primary sources with real links. Three genuine editorial or trade mentions are
  worth more than thirty self-published pages.
- Use headings that match how people actually phrase the question.
- Include an FAQ section only when the questions are real, and mirror it in `FAQPage`.

### Layer 5 — Measurement

Baseline before you change anything, or you will not be able to prove what moved.

Measure each engine separately — ChatGPT, Perplexity, Gemini, Google AI Overviews — plus
classic rank and Search Console. A single blended "AI visibility score" hides which engine
is failing, and the failure is usually specific to one or two. Re-measure monthly; the
citations tend to flip all at once rather than climbing gradually, which is exactly why
this work gets under-invested in right before it pays off.

`references/measurement.md` has the tracking sheet layout, the per-engine prompt set, and
the publish/QA checklist.

## Reference files

Read these when you reach the matching layer rather than all at once:

- `references/entity-foundation.md` — the 18 surfaces, scored; NAP rules; sameAs chain.
- `references/schema-library.md` — JSON-LD graph templates and type-selection rules.
- `references/measurement.md` — SemRush reading guide, per-engine tracking, publish QA.

## Working notes

**When SemRush data is missing.** Say so and proceed on category knowledge and the live
site, labelling every number as an estimate. Do not present modelled figures as pulled
data — the client will make budget decisions on them.

**When you cannot reach the client's site.** If the live site is unreachable (egress
policy, auth wall, staging), stop and say so rather than auditing from memory or from what
the brand "probably" does. A fabricated audit is worse than no audit, because it gets acted
on.

**Deliverable tone.** Clients are paying for judgement, not a checklist dump. Lead every
deliverable with what you found and what it means for their money, then show the working.
