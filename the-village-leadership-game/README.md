# The Village, 2026 Leadership Academy

A leadership, service and belonging simulation for 9th graders. Built for the
50-minute Village slot on **Friday, August 28**, run twice (Group B at 10:10,
Group A at 11:05) in Ms. Leah's room by Ms. Kristal and Ms. Leah.

Each file is provided as both `.docx` (editable) and `.pdf` (print-ready).

| File | What it is |
|---|---|
| `1-Facilitator-Run-of-Show` | The master guide. Minute-by-minute timings, spoken scripts, both villages' disaster decks, the reveal, a cheat sheet with every number, contingencies, and the between-session reset checklist. |
| `2-Print-and-Cut-Pack` | Everything physical: role cards, Hidden Backpack cards, Hidden Instruction cards, two separate event decks, resource tokens, Village Health Boards, student handout, council procedure, negotiation log. |
| `3-Observation-and-Scoring-Sheet` | The six-skill rubric mapped to specific moments the game produces, plus a roster grid with the ASKED / WAS ASKED tally. |
| `4-Debrief-and-Field-Guide` | Debrief questions grouped into four lanes, facilitator notes, and the one-page student Field Guide. |
| `5-Student-Card-Assignment` | Planning sheet for pre-assigning each student their role, their personal problem, and what they secretly hold. Fill this in before Friday. |
| `6-Campfire-Conversation-Cards` | Table cards for the 12:00 lunch session. Seven decks (easy start, belonging, being overlooked, fitting in, leadership and voice, how we talk, making room), plus facilitator guidance and a table rules card. |

## How the game works

Two villages, **Northridge** (high country: water-rich, food-poor) and
**Stillwater** (valley floor: food-rich, water-poor), survive three days.
Every student holds one role the village genuinely cannot do without.

Three mechanics carry the lesson:

1. **Nobody can survive alone.** Every role starts short of something another
   role is holding, and each village's disasters attack the exact resource it
   is poorest in.
2. **Leadership rotates.** A new Day Leader every day, and nobody leads twice.
   A Day Leader cannot spend another person's resources without that person
   saying yes out loud.
3. **The missing supplies are in the room.** Every student's Private Card
   holds something the village needs. It is released only when another student
   asks them a real question. At the reveal, students find out exactly what
   they walked past.

Each student gets exactly two cards: a **public Role Card**, and a **Private
Card** with four numbered blocks (what you are carrying, how you act today,
what you secretly have, what it comes out on). Everything one student needs is
on one page.

## Three design rules that make it work

**Each village faces its own disaster.** The villages never deal with the same
crisis at the same time. Northridge gets a sick herd, a storm-torn granary
roof, and an early winter, all of which cost FOOD. Stillwater gets a cloudy
well, a silted river channel, and a fever, all of which cost WATER. Neither
village can mirror the other, so they have to actually talk.

**Every hidden asset grows out of its role.** A Builder knows where the
granary roof is weakest. A Healer has been drying willow bark. A Farmer holds
seed grain back. A Teacher remembers the root cellar the village forgot. No
one is carrying an arbitrary object that happens to be useful.

**Trading between villages is never announced.** It is not a rule students are
given, it is a thing they are allowed to discover. No handout, briefing, or
role card mentions it. Facilitators allude ("they are the only other people in
this valley") and never state. The Traders' private card carries a standing
arrangement with the other village, and that is the intended way in. If a
village finds the door themselves, the lesson arrives early and in their own
words. If neither village ever crosses, the reveal gets a second beat.

## The arithmetic (facilitators only)

Verified by `src/balance.js`. Even with **every** backpack opened:

| | Northridge | Stillwater |
|---|---|---|
| FOOD | short 2 | spare 2 |
| WATER | spare 2 | short 2 |

Each village is short exactly what the other has spare. Neither can finish the
three days alone, and neither is told. A village that notices everyone and
trades well finishes around 13 Health; a village that notices no one finishes
around 6. Both survive. The gap is the debrief.

Run `node src/balance.js` after changing any number in `content.js` to confirm
the trade still closes.

**Round Two is part of the debrief, not a bonus round.** It runs in three
beats: every student says one specific thing they would do differently, then
the village rebuilds a plan where everyone can point at their own part, then
each person presents theirs. Beat one is the one that does the teaching; run
it even if there is no time for the rebuild.

## Other design decisions worth knowing

- **Service leads, belonging lands.** The Academy overview frames The Village
  as Service; Polly's document frames it as Belonging. The scarcity problem is
  the vehicle, the belonging insight is the destination, and it arrives at the
  reveal. Campfire Conversations at lunch picks the thread up again.
- **Not a competition.** Each village tracks its own Health. Nothing is gained
  by making the other village fail, and Day Two's travellers make generosity
  mechanically worth it.
- **Two of Polly's rules are preserved exactly.** Belonging is never mentioned
  before the reveal, students are never told to make sure everyone
  participates, and no card ever asks a student to reject, bully, embarrass or
  exclude anyone. Every Hidden Instruction constrains only the student holding
  it.
- **No em dashes anywhere**, by request. `src/dedash` history covers the sweep.

## Before the day

- Fill in `5-Student-Card-Assignment`. Assigning cards on purpose is the
  highest-leverage prep step there is.
- Print **two complete card sets**, one per session. Only five minutes sit
  between the two groups, which is not enough time to re-sort 22 envelopes.
- Pre-stuff one envelope per student: three cards with matching IDs (N1 with
  N1) plus that role's starting tokens from the cheat sheet. Two cards per
  student, not three.
- Keep the two event decks separate. Northridge's facilitator holds the blue
  deck, Stillwater's holds the brown one.
- Read the "thing you never say out loud" page in the run-of-show before the
  day. Both facilitators need to be holding the same line on inter-village
  trade or the secret leaks in the first five minutes.
- Colour-code the resource tokens if you can. It speeds up trading and makes
  the table readable from the clipboard.
- Roster guidance for 8 to 12 students per session is in the run-of-show; the
  written plan assumes 11.

## Regenerating the documents

Sources are Node scripts using the `docx` library. `content.js` holds all game
data (roles, cards, disasters, numbers) so every document stays consistent.

```bash
npm install docx
node src/balance.js                                      # verify the numbers first
node src/doc1_runofshow.js   1-Facilitator-Run-of-Show.docx
node src/doc2_printpack.js   2-Print-and-Cut-Pack.docx
node src/doc3_observation.js 3-Observation-and-Scoring-Sheet.docx
node src/doc4_debrief.js     4-Debrief-and-Field-Guide.docx
node src/doc5_assignment.js  5-Student-Card-Assignment.docx
node src/doc6_campfire.js    6-Campfire-Conversation-Cards.docx
```
