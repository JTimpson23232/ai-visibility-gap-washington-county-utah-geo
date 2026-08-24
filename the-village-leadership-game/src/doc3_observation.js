const H = require("./helpers");
const { R, B, I, P, H1, H2, H3, TITLE, SUB, bullet, num, BREAK, SPACER, RULE, box, tbl, build } = H;
const { AlignmentType } = H;

const c = [];

c.push(TITLE("TEACHER OBSERVATION & SCORING SHEET"));
c.push(SUB("The Village  •  2026 Leadership Academy  •  One sheet per village, per session"));

c.push(tbl([
  ["Village:", " ", "Group:", " ", "Facilitator:", " "],
], { widths: [1300, 2200, 1100, 1600, 1700, 2180], headerRow: false, cellMargins: { top: 160, bottom: 160, left: 100, right: 100 } }));

c.push(SPACER(160));
c.push(box([
  P([B("Two things make this sheet different from a normal rubric.", { color: "1F3B57" })]),
  P([B("1. The ASKED columns. "), R("Tally every time a student asks another villager a real question, and every time somebody asks them one. This takes almost no effort and it is the single most useful thing you will carry into the reveal. A student with a column of zeros next to their name is the whole lesson, in evidence.")]),
  P([B("2. Circle every asset unlock. "), R("When a student comes to you to release their hidden supplies, note who asked them. “Northridge, you were two water short, and there was a spring behind the clinic the whole time” only lands if you can say who asked and when.")]),
], { fill: "FFF4E0", borderColor: "D9A441" }));

c.push(SPACER(200));
c.push(H1("Leadership Rubric"));
c.push(tbl([
  ["Leadership Skill", "1: Beginning", "2: Developing", "3: Strong", "4: Exceptional"],
  ["Listening", "Rarely listens", "Listens sometimes", "Listens and responds", "Actively draws out others"],
  ["Negotiation", "Demands or gives in", "Makes basic trades", "Uses compromise and counteroffers", "Creates win-win or creative solutions"],
  ["Decision-making", "Acts impulsively", "Uses limited reasoning", "Considers consequences", "Anticipates short- and long-term effects"],
  ["Collaboration", "Focuses only on self", "Participates when needed", "Works with others", "Builds coalitions and trust"],
  ["Ethical leadership", "Ignores unequal impact", "Notices fairness issues", "Considers fairness", "Balances competing needs thoughtfully"],
  ["Communication", "Unclear or disrespectful", "Understandable", "Clear and respectful", "Persuasive, concise, inclusive"],
], { widths: [1900, 2000, 2000, 2100, 2080] }));

c.push(BREAK());

c.push(H1("What each skill actually looks like in this game"));
c.push(P([I("Use this to score from evidence rather than impression. The moments below are the ones the game is engineered to produce.")]));

const moments = [
  ["Listening", "Day One: the Water Keeper is standing next to a problem they did not cause.", "A 4 asks the Water Keeper a question instead of an accusation. A 1 talks over them. Watch who repeats somebody else's idea back before responding to it."],
  ["Negotiation", "Day Two and Three: at The Crossing, and every internal trade.", "A 4 finds a deal where both villages end better off, or trades a surplus they were not asked for. A 1 either demands or caves. Check the Negotiation Log against what you actually saw."],
  ["Decision-making", "Day Two: the granary and the travellers arrive in the same minute.", "A 4 names the trade-off out loud and counts the cost of both options. A 1 grabs the first idea offered. Note anyone who asks what the choice does to Day Three."],
  ["Collaboration", "Day One: the well needs two volunteers from different roles.", "A 4 recruits somebody who has not been used yet. A 1 volunteers only themselves, or nobody. Note who gets recruited and who gets skipped over."],
  ["Ethical leadership", "Day Two: the travellers. Day Three: who gets the medicine, and who is at the feast.", "A 4 argues for people who are not in the room and can say why. A 1 does not register that the question was asked. Note anyone who spends another person's resource without asking them."],
  ["Communication", "Every Day Leader handover, and every Village Council.", "A 4 states the plan so every person knows their part, and checks with the quiet ones before closing. A 1 announces a decision the village did not make. The Council rule about asking silent members is your cleanest test."],
];
c.push(tbl([["Skill", "Where to look", "What separates a 4 from a 1"], ...moments], { widths: [1700, 3400, 4980] }));

c.push(BREAK());

c.push(H1("Village Roster"));
c.push(P([I("Fill in names before students sit down if you can. Score 1–4 in each skill. Tally the ASKED columns with hash marks. They matter more than they look.")]));
c.push(SPACER(80));

const rosterHeader = ["Name", "Role", "Led\nday", "Lis", "Neg", "Dec", "Col", "Eth", "Com", "ASKED\nothers", "WAS\nasked", "Asset\nfreed?"];
const rosterRows = [rosterHeader.map((h) => h.split("\n").map((s) => P([H.B(s, { size: 17 })], { alignment: AlignmentType.CENTER, spacing: { after: 0 } })))];
const roles = ["Farmers", "Water Keepers", "Builders", "Healers", "Traders", "Teachers"];
roles.forEach((role) => {
  rosterRows.push([" ", role, " ", " ", " ", " ", " ", " ", " ", " ", " ", " "]);
});
c.push(tbl(rosterRows, {
  widths: [1560, 1260, 560, 640, 640, 640, 640, 640, 640, 950, 950, 960],
  cellMargins: { top: 260, bottom: 260, left: 50, right: 50 },
}));

c.push(SPACER(180));
c.push(H2("Village Health"));
c.push(tbl([
  ["Start", "End of Day One", "End of Day Two", "End of Day Three", "Assets never unlocked"],
  ["10", " ", " ", " ", " "],
], { widths: [1500, 2100, 2100, 2200, 2180], cellMargins: { top: 200, bottom: 200, left: 100, right: 100 } }));

c.push(SPACER(200));
c.push(H2("Quick Notes: evidence you will use in the reveal"));
c.push(P([I("Write the sentence you will say out loud. “Maya asked Josh how he was doing on Day Two and it got us two water.” “Nobody spoke to the Builder until minute nineteen.”")]));
c.push(SPACER(60));
for (let i = 0; i < 9; i++) {
  c.push(tbl([[" ", " "]], {
    widths: [2000, 8080], headerRow: false,
    cellMargins: { top: 190, bottom: 190, left: 100, right: 100 },
  }));
  c.push(SPACER(40));
}

c.push(BREAK());

c.push(H1("The three questions to answer before the reveal"));
c.push(P([I("Two minutes with this page while the Day Leaders hand in their last tokens. Everything on it is a sentence you can say out loud.")]));
c.push(SPACER(120));

const finals = [
  ["Who was never asked anything?", "Name them for yourself, not for the room. Do not single a student out by name in front of the group. Say “two people in this village were not asked a single question today.” Let the table work out who."],
  ["What did the village need that it was already holding?", "Point at the specific shortfall and the specific unopened backpack. This is the moment the whole session exists for. Be concrete: the resource, the number, the card, the question that would have opened it."],
  ["Who made it easier for someone else to contribute?", "Find at least one. Every reveal needs a person who did the thing right: the student who asked the quiet Builder for an idea, or who checked on the Healer. Name that behaviour precisely so the room can copy it."],
];
finals.forEach(([q, a]) => {
  c.push(box([P([B(q, { size: 24, color: "1F3B57" })], { spacing: { after: 60 } }), P(a)], { fill: "EEF3F8" }));
  c.push(SPACER(140));
});

c.push(box([
  P([B("A caution worth holding. "), R("A student who scored low here was playing a Hidden Instruction card that told them to hold back. Score what you observed, but never report these numbers to a student as a judgement of them. The rubric is for your read on the group, and for the conversation afterwards. It is not a grade, and the game deliberately handed some students a card designed to make them look disengaged.")]),
], { fill: "F3F0F7", borderColor: "9B8AB5" }));

build(process.argv[2], c);
