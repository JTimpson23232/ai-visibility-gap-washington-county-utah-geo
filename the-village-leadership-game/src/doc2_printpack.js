const H = require("./helpers");
const { R, B, I, P, H1, H2, H3, TITLE, SUB, bullet, num, BREAK, SPACER, RULE, box, tbl, build, CW } = H;
const { VILLAGES, ROLES, BACKPACKS, INSTRUCTIONS, EVENTS, ASSET_BANK } = require("./content");
const { AlignmentType, BorderStyle, Paragraph, TextRun } = H;

const c = [];
const CUT = () => new Paragraph({
  children: [new TextRun({ text: "✂ - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -", color: "AAAAAA", size: 16 })],
  spacing: { before: 100, after: 100 }, alignment: AlignmentType.CENTER,
});
const cardId = (id) => P([B(id, { color: "888888", size: 17 })], { alignment: AlignmentType.RIGHT, spacing: { after: 0 } });

// ------------------------------------------------------------- COVER
c.push(TITLE("THE VILLAGE"));
c.push(SUB("Print & Cut Pack  •  2026 Leadership Academy  •  August 28"));

c.push(box([
  P([B("PRINT TWO COMPLETE SETS", { size: 26, color: "1F3B57" })], { alignment: AlignmentType.CENTER, spacing: { after: 100 } }),
  P("One set for Group B at 10:10, one for Group A at 11:05. There are only five minutes between the sessions. That is not enough time to re-sort and re-stuff twenty-two envelopes.", { alignment: AlignmentType.CENTER }),
], { fill: "FFF4E0", borderColor: "D9A441" }));

c.push(SPACER(160));
c.push(H2("What to print, and on what"));
c.push(tbl([
  ["Pages", "What it is", "How many", "Notes"],
  ["3", "Village name cards", "1 of each per session", "Cardstock. Tape to the table."],
  ["4 – 9", "Role cards", "1 per student", "Cardstock. Public. Students may show these."],
  ["10 – 13", "Hidden Backpack cards", "1 per student", "Cardstock. PRIVATE. Match the ID to the role card."],
  ["14 – 17", "Hidden Instruction cards", "1 per student", "Cardstock. PRIVATE. Match the ID."],
  ["Event cards", "Teacher Event Cards", "2 decks, one per village", "Northridge deck and Stillwater deck. Different disasters. Keep face down."],
  ["21", "Favor tokens", "2 per session", "Facilitator holds until earned."],
  ["22 – 23", "Village Health Boards", "1 per village", "Print at full size. A sheet protector and a dry-erase marker saves you the reset."],
  ["24 – 26", "Resource tokens", "1 set per session", "Coloured paper per resource makes trading ten times faster."],
  ["27 – 28", "Student Handout", "1 per student", "Plain paper."],
  ["29", "Village Council Procedure", "1 per village", "Plain paper."],
  ["30", "Negotiation Log", "1 per village", "Plain paper."],
], { widths: [1000, 2900, 2100, 4080] }));

c.push(SPACER(120));
c.push(box([
  P([B("Colour-code the tokens if you can. "), R("Green FOOD, blue WATER, brown WOOD, white MEDICINE, grey TOOLS, yellow COINS. Nine-graders trade far faster when they can see across the table what somebody is holding, and so can you, from the clipboard.")]),
  P([B("Envelope prep. "), R("One envelope per student. Write the village and role on the outside. Inside: three cards with matching IDs, plus that role's starting tokens counted from the cheat sheet.")]),
], { fill: "EEF3F8" }));

c.push(BREAK());

// ------------------------------------------------------------- VILLAGE NAME CARDS
["NORTHRIDGE", "STILLWATER"].forEach((vk, i) => {
  const v = VILLAGES[vk];
  if (i > 0) c.push(BREAK());
  c.push(SPACER(600));
  c.push(box([
    P([new TextRun({ text: v.name, bold: true, size: 96, color: v.color, font: "Calibri" })], { alignment: AlignmentType.CENTER, spacing: { after: 100 } }),
    P([new TextRun({ text: v.tag, size: 34, color: "555555", italics: true })], { alignment: AlignmentType.CENTER, spacing: { after: 200 } }),
    P([new TextRun({ text: v.land, size: 24 })], { alignment: AlignmentType.CENTER }),
  ], { fill: v.fill, borderColor: v.color, size: 18 }));
});

c.push(BREAK());

// ------------------------------------------------------------- ROLE CARDS
c.push(H1("Role Cards"));
c.push(P([I("Public. Students may show these to anyone. Two per page, cut on the dashed line. The ID in the corner must match the student's Backpack and Instruction cards.")]));
c.push(BREAK());

let roleCount = 0;
["NORTHRIDGE", "STILLWATER"].forEach((vk) => {
  const v = VILLAGES[vk];
  ROLES.forEach((role) => {
    if (roleCount > 0) { if (roleCount % 2 === 0) c.push(BREAK()); else c.push(CUT()); }
    roleCount++;
    c.push(box([
      cardId(BACKPACKS[vk][role.key].id),
      P([new TextRun({ text: v.name, bold: true, size: 20, color: v.color })], { spacing: { after: 20 } }),
      P([new TextRun({ text: role.title, bold: true, size: 28, color: "1F3B57" })], { spacing: { after: 100 } }),
      P([B("STARTING RESOURCES:  "), R(role.start[vk])], { spacing: { after: 100 } }),
      P([B("WHAT PEOPLE SEE IN YOU")], { spacing: { after: 30 } }),
      P([I(role.seen)], { spacing: { after: 100 } }),
      P([B("YOUR RESPONSIBILITIES")], { spacing: { after: 30 } }),
      ...role.responsibilities.map((x) => bullet(x)),
      SPACER(60),
      P([B("YOUR SITUATION")], { spacing: { after: 30 } }),
      P(role.situation, { spacing: { after: 100 } }),
      P([B("HIGH-PRIORITY NEEDS:  "), R(role.needs)]),
      P([B("YOUR MISSION:  "), R(role.mission)], { spacing: { after: 100 } }),
      box([P([B("PRIVATE STRATEGY: "), R("Decide what you will protect, what you can trade, and what you will ask other people for. You do NOT have to tell the village all of it.")])],
        { fill: "FFFFFF", borderColor: "AAAAAA", width: 9400, size: 4 }),
    ], { fill: v.fill, borderColor: v.color }));
  });
});

c.push(BREAK());

// ------------------------------------------------------------- BACKPACK CARDS
c.push(H1("Hidden Backpack Cards"));
c.push(P([I("PRIVATE. Students read these alone and do not show them to anyone. Cut on the dashed lines.")]));
c.push(SPACER(60));
c.push(box([P([B("Facilitator: "), R("the bottom half is a real resource. When the unlock condition on the student's Instruction card is met, the student comes to you and you hand over the tokens from the Asset Bank. Write down who asked them.")])], { fill: "FFF4E0", borderColor: "D9A441" }));
c.push(BREAK());

let bpCount = 0;
["NORTHRIDGE", "STILLWATER"].forEach((vk) => {
  const v = VILLAGES[vk];
  ROLES.forEach((role) => {
    const bp = BACKPACKS[vk][role.key];
    if (bpCount > 0) { if (bpCount % 3 === 0) c.push(BREAK()); else c.push(CUT()); }
    bpCount++;
    c.push(box([
      cardId(bp.id),
      P([new TextRun({ text: "THE HIDDEN BACKPACK", bold: true, size: 26, color: "1F3B57" })], { spacing: { after: 20 } }),
      P([new TextRun({ text: v.name + "  •  " + role.title, size: 18, color: "666666" })], { spacing: { after: 120 } }),
      P([B("WHAT YOU ARE CARRYING", { color: "35597A" })], { spacing: { after: 30 } }),
      P([I(bp.carry)], { spacing: { after: 120 } }),
      P([B("WHAT YOU ALSO HAVE", { color: "35597A" })], { spacing: { after: 30 } }),
      P(bp.asset, { spacing: { after: 100 } }),
      box([P([B("Nobody knows about either of these. "), R("You will not bring them up on your own. Check your Instruction card for what has to happen first.")], { spacing: { after: 0 } })],
        { fill: "FFFFFF", borderColor: "AAAAAA", width: 9400, size: 4 }),
    ], { fill: v.fill, borderColor: v.color }));
  });
});

c.push(BREAK());

// ------------------------------------------------------------- INSTRUCTION CARDS
c.push(H1("Hidden Instruction Cards"));
c.push(P([I("PRIVATE. This is how the student behaves today, and what has to happen before their Backpack opens.")]));
c.push(SPACER(60));
c.push(box([P([B("Safety rule, non-negotiable: "), R("no card here asks a student to reject, bully, embarrass, or exclude another student. Every instruction constrains only the person holding it. If you write extra cards, keep it that way.")])], { fill: "F3F0F7", borderColor: "9B8AB5" }));
c.push(BREAK());

let inCount = 0;
["NORTHRIDGE", "STILLWATER"].forEach((vk) => {
  const v = VILLAGES[vk];
  ROLES.forEach((role) => {
    const ins = INSTRUCTIONS[vk][role.key];
    if (inCount > 0) { if (inCount % 3 === 0) c.push(BREAK()); else c.push(CUT()); }
    inCount++;
    c.push(box([
      cardId(ins.id),
      P([new TextRun({ text: "HIDDEN INSTRUCTION", bold: true, size: 26, color: "1F3B57" })], { spacing: { after: 20 } }),
      P([new TextRun({ text: v.name + "  •  " + role.title, size: 18, color: "666666" })], { spacing: { after: 120 } }),
      P([B("HOW YOU ACT TODAY", { color: "35597A" })], { spacing: { after: 30 } }),
      P(ins.act, { spacing: { after: 120 } }),
      P([B("WHEN YOUR BACKPACK OPENS", { color: "35597A" })], { spacing: { after: 30 } }),
      P(ins.unlock, { spacing: { after: 100 } }),
      box([P([B("Play this the whole session. "), R("It is your character today, not you. If it ever stops feeling okay, hand the card to your facilitator. Nothing breaks.")], { spacing: { after: 0 } })],
        { fill: "FFFFFF", borderColor: "AAAAAA", width: 9400, size: 4 }),
    ], { fill: v.fill, borderColor: v.color }));
  });
});

c.push(BREAK());

// ------------------------------------------------------------- EVENT CARDS
c.push(H1("Teacher Event Cards"));
c.push(P([I("Facilitator only. Keep face down in day order. Read the story aloud, then read the costs twice.")]));
c.push(SPACER(60));
c.push(box([
  P([B("Two separate decks. "), R("Northridge and Stillwater never face the same disaster on the same day. Whoever is sitting with Northridge holds the blue deck; whoever is sitting with Stillwater holds the brown deck. Read only your own village's card aloud, and read it to your own table, not to the room.")]),
], { fill: "FFF4E0", borderColor: "D9A441" }));

["NORTHRIDGE", "STILLWATER"].forEach((vk) => {
  const v = VILLAGES[vk];
  EVENTS[vk].forEach((e) => {
    c.push(BREAK());
    c.push(box([
      P([new TextRun({ text: v.name + "  ·  " + e.day, bold: true, size: 22, color: v.color })], { spacing: { after: 20 } }),
      P([new TextRun({ text: e.title, bold: true, size: 34, color: "1F3B57" })], { spacing: { after: 40 } }),
      P([B("Lead role: "), R(e.lead)], { spacing: { after: 140 } }),
      P([B("READ ALOUD")], { spacing: { after: 40 } }),
      P([R("“" + e.read + "”")], { indent: { left: 200 }, spacing: { after: 160 } }),
      P([B("WHAT MUST HAPPEN")], { spacing: { after: 40 } }),
      ...e.must.map((m) => bullet(m)),
      SPACER(60),
      P([B("DAILY UPKEEP:  "), R(e.upkeep)]),
      P([B("IF NOT DONE:  "), R(e.fail)]),
      ...(e.reward ? [P([B("IF THEY CHOOSE WELL:  "), R(e.reward)])] : []),
      SPACER(80),
      box([
        P([B("LEADERSHIP PRESSURE:  "), I(e.pressure)], { spacing: { after: 40 } }),
        P([B("WATCH FOR:  "), R(e.watch)], { spacing: { after: 40 } }),
        P([B("RUBRIC:  "), R(e.rubric)], { spacing: { after: 0 } }),
      ], { fill: "FFFFFF", borderColor: "AAAAAA", width: 9400, size: 4 }),
    ], { fill: v.fill, borderColor: v.color }));
  });
});

c.push(BREAK());

// ------------------------------------------------------------- FAVOR TOKENS
c.push(H1("Favor Tokens"));
c.push(P([I("The facilitator holds these. A village that helps the travelers on Day Two earns one. Print two per session.")]));
c.push(SPACER(140));
for (let i = 0; i < 2; i++) {
  if (i > 0) c.push(CUT());
  c.push(box([
    P([new TextRun({ text: "A FAVOR OWED", bold: true, size: 40, color: "7A4B00" })], { alignment: AlignmentType.CENTER, spacing: { after: 100 } }),
    P("Your village fed and watered travellers who were not your people.", { alignment: AlignmentType.CENTER }),
    SPACER(80),
    P([B("Redeem once, on Day Three, for any 2 resources from the other village.")], { alignment: AlignmentType.CENTER }),
    P([I("They must honour it.")], { alignment: AlignmentType.CENTER }),
  ], { fill: "FFF4E0", borderColor: "D9A441", size: 12 }));
  c.push(SPACER(120));
}

c.push(BREAK());

// ------------------------------------------------------------- HEALTH BOARDS
["NORTHRIDGE", "STILLWATER"].forEach((vk, vi) => {
  const v = VILLAGES[vk];
  if (vi > 0) c.push(BREAK());
  c.push(P([new TextRun({ text: v.name + " VILLAGE HEALTH BOARD", bold: true, size: 36, color: v.color })], { alignment: AlignmentType.CENTER, spacing: { after: 60 } }));
  c.push(P([I("Facilitator marks this where everyone can see it. Start at 10.")], { alignment: AlignmentType.CENTER, spacing: { after: 160 } }));

  const nums = [];
  for (let n = 0; n <= 15; n++) nums.push(String(n));
  c.push(tbl([nums, nums.map(() => " ")], {
    widths: nums.map(() => Math.floor(10080 / 16)), headerRow: false,
    fills: (ri, ci) => (ri === 0 ? (ci === 10 ? "D9A441" : ci <= 5 ? "F2DADA" : ci >= 12 ? "DDEBDD" : "EEEEEE") : null),
    cellMargins: { top: 140, bottom: 140, left: 20, right: 20 },
  }));
  c.push(P([I("Start here ↑ at 10.  Below 6, the village is in trouble. 12 or above, the village is thriving.")], { alignment: AlignmentType.CENTER, spacing: { before: 60, after: 200 } }));

  c.push(H2("Each day, the Day Leader pays this"));
  c.push(tbl([
    ["", "DAY ONE", "DAY TWO", "DAY THREE"],
    ["Upkeep", "1 FOOD\n1 WATER", "2 FOOD\n2 WATER", "2 FOOD\n2 WATER"],
    ["This village's problem", EVENTS[vk][0].title, EVENTS[vk][1].title, EVENTS[vk][2].title],
    ["Paid?  ✓ / ✗", " ", " ", " "],
    ["Health at sundown", " ", " ", " "],
  ].map((row, ri) => row.map((cell) => (ri === 1 ? cell.split("\n").map((s) => P(s)) : cell))), {
    widths: [2400, 2560, 2560, 2560],
    fills: (ri) => (ri >= 3 ? "FAFAFA" : null),
    cellMargins: { top: 130, bottom: 130, left: 110, right: 110 },
  }));

  c.push(SPACER(160));
  c.push(H2("Day Leaders: nobody twice"));
  c.push(tbl([["DAY ONE", "DAY TWO", "DAY THREE", "DAY FOUR (if played)"], [" ", " ", " ", " "]], {
    widths: [2520, 2520, 2520, 2520], cellMargins: { top: 240, bottom: 240, left: 110, right: 110 },
  }));

  c.push(SPACER(160));
  c.push(box([
    P([B("−2 Health"), R("  for each required resource the village cannot pay")]),
    P([B("−2 / −3 Health"), R("  for an event requirement left undone (see the event card)")]),
    P([B("+1 Health"), R("  for helping the travellers  •  "), B("+2 Health"), R("  for holding the feast")]),
    P([B("You are not competing with the other village."), R("  You are trying to keep this one healthy.")]),
  ], { fill: v.fill, borderColor: v.color }));
});

c.push(BREAK());

// ------------------------------------------------------------- TOKENS
c.push(H1("Resource Tokens"));
c.push(P([I("Print one full set per session. Cut apart. Different coloured paper per resource is worth the trouble. Counts here cover both villages plus the Asset Bank.")]));
c.push(SPACER(120));

const tokenSheet = (label, letter, count, fill) => {
  const per = 6;
  const rows = [];
  for (let i = 0; i < count / per; i++) {
    rows.push(Array.from({ length: per }, () => [
      P([new TextRun({ text: label, bold: true, size: 20 })], { alignment: AlignmentType.CENTER, spacing: { after: 10 } }),
      P([new TextRun({ text: letter, bold: true, size: 30, color: "666666" })], { alignment: AlignmentType.CENTER, spacing: { after: 0 } }),
    ]));
  }
  return [
    P([new TextRun({ text: label + ": " + count + " tokens", bold: true, size: 24, color: "1F3B57" })], { spacing: { after: 60 } }),
    tbl(rows, {
      widths: Array.from({ length: per }, () => 1680), headerRow: false,
      fills: () => fill, cellMargins: { top: 130, bottom: 130, left: 40, right: 40 },
    }),
    SPACER(200),
  ];
};

c.push(...tokenSheet("FOOD", "F", 24, "E8F2E8"));
c.push(...tokenSheet("WATER", "W", 24, "E4ECF3"));
c.push(BREAK());
c.push(...tokenSheet("WOOD", "WD", 18, "F0E8DE"));
c.push(...tokenSheet("MEDICINE", "M", 12, "FFFFFF"));
c.push(...tokenSheet("TOOLS", "T", 12, "EEEEEE"));
c.push(BREAK());
c.push(...tokenSheet("COINS", "C", 24, "FFF4E0"));

c.push(SPACER(120));
c.push(box([
  P([B("Asset Bank. "), R("Keep these tokens separate from the table stock, in the facilitator's hand: "), B(ASSET_BANK + "."), R(" These are only released when a student's Hidden Backpack is unlocked. If you run out, you gave something away early. Check the cheat sheet.")]),
], { fill: "FFF4E0", borderColor: "D9A441" }));

c.push(BREAK());

// ------------------------------------------------------------- STUDENT HANDOUT
c.push(TITLE("STUDENT HANDOUT: THE VILLAGE"));
c.push(P([R("You are one of the people who keeps a village alive. No one here has everything they need. Your job is to look after your own responsibilities "), B("and"), R(" help this village survive three days.")], { spacing: { after: 160 } }));

c.push(H2("Your Mission"));
c.push(num("Understand what your role needs, what it is good at, and what it cannot do alone."));
c.push(num("Decide what you can trade, what you must protect, and what you will ask other people for."));
c.push(num("Negotiate with people in your village, and with the other village."));
c.push(num("When something happens to the village, respond. You may not sit a day out."));
c.push(num("Keep your Village Health as high as you can. You are not competing with the other village."));

c.push(SPACER(120));
c.push(box([
  P([B("THE THREE RULES", { size: 26, color: "1F3B57" })], { spacing: { after: 100 } }),
  P([B("1.  THE DAY LEADER. "), R("Every day your village names a Day Leader. No one may be Day Leader twice. Only the Day Leader may call a Village Council, sign a trade with the other village, or announce your village's final decision for the day.")]),
  P([B("2.  NOBODY SPENDS WHAT IS NOT THEIRS. "), R("The Day Leader cannot spend your resources unless you say yes out loud.")]),
  P([B("3.  HIDDEN SUPPLIES. "), R("Every person here was given private information. Some of it is about supplies this village is going to need. None of it will be volunteered. If you want it, you will have to ask for it, and how you ask is going to matter.")]),
], { fill: "FFF4E0", borderColor: "D9A441" }));

c.push(SPACER(140));
c.push(H2("The Six Resources"));
c.push(tbl([
  ["FOOD", "Keeps people fed and able to work."],
  ["WATER", "Essential for survival and health."],
  ["WOOD", "Buildings, tools, heat, and repairs."],
  ["MEDICINE", "Protects health and treats illness."],
  ["TOOLS", "Lets the village build, repair, and produce."],
  ["COINS", "Flexible. Useful for buying what is scarce."],
], { widths: [2200, 7880], headerRow: false, fills: (ri) => (ri % 2 === 0 ? "F7F9FB" : null) }));

c.push(BREAK());

c.push(H2("Rules of the Village"));
c.push(bullet("You may trade only resources you actually have."));
c.push(bullet("You may promise future help, but promises are not automatically enforceable."));
c.push(bullet("You may form alliances with anyone, inside or outside your village."));
c.push(bullet("You may not take, hide, or destroy anyone else's resources."));
c.push(bullet("Every person participates. One person may not do all the negotiating."));
c.push(bullet("You may disagree with anyone. You may not insult, threaten, or shout over people."));
c.push(bullet("You may ask questions before agreeing to a trade. You should."));
c.push(bullet("Trades with the other village happen at The Crossing, and the Day Leader has to be there."));
c.push(bullet("Your facilitator will introduce events that change the situation. You must adapt."));

c.push(SPACER(120));
c.push(H2("Negotiation Rules"));
c.push(bullet("Trades may be one-for-one, bundles, delayed exchanges, or shared agreements."));
c.push(bullet("You may say no. You may make a counteroffer."));
c.push(bullet("Before finalising a major agreement, repeat it out loud so both sides understand it."));

c.push(SPACER(140));
c.push(box([
  P([B("THE LEADERSHIP RULE", { size: 24, color: "1F3B57" })], { spacing: { after: 80 } }),
  P("The best leader here is not the person who gets the most for themselves. At the end, you will be asked two questions:"),
  SPACER(40),
  P([B("What did your decisions do to people outside your group?")], { alignment: AlignmentType.CENTER }),
  P([B("Who in this village did you never actually talk to?")], { alignment: AlignmentType.CENTER }),
], { fill: "EEF3F8" }));

c.push(SPACER(140));
c.push(H2("Negotiation Log"));
c.push(P([I("Keep track. You will need this in the debrief.")]));
c.push(tbl([
  ["Who we dealt with", "What we gave", "What we received", "Promise / condition", "Why we agreed"],
  ...Array.from({ length: 8 }, () => [" ", " ", " ", " ", " "]),
], { widths: [2100, 1900, 1900, 2100, 2080], cellMargins: { top: 170, bottom: 170, left: 90, right: 90 } }));

c.push(BREAK());

// ------------------------------------------------------------- COUNCIL
c.push(TITLE("VILLAGE COUNCIL PROCEDURE"));
c.push(P("Any Day Leader may call a Village Council when a decision affects the whole village. The Teachers & Community Keepers may also call one extra Council on any day, even if they are not the Day Leader.", { spacing: { after: 160 } }));

c.push(H2("Council Rules"));
c.push(num("The person who called the Council states the problem in 30 seconds."));
c.push(num("Each affected person gets 30 seconds to state their priority."));
c.push(num("Anyone may ask clarifying questions, but no arguing yet."));
c.push(num("Proposals are put on the table."));
c.push(num("The village negotiates for three minutes."));
c.push(num("The village votes or reaches consensus, as the facilitator directs."));
c.push(num("The final decision must name: what will happen, who will do what, and what resources are being spent."));
c.push(num([B("Before the Council closes, the chair must ask every person who has not spoken whether they have anything.")]));

c.push(SPACER(120));
c.push(box([
  P([B("COUNCIL CHAIR SCRIPT")], { spacing: { after: 80 } }),
  P([I("“The problem in front of the village is ______. The people affected are ______. We have ______ minutes. We need a solution that takes care of individual needs and the village at the same time. We will hear from everyone before we decide, including the people who have not said anything yet.”")]),
], { fill: "EEF3F8" }));

c.push(SPACER(140));
c.push(H2("Council Decision Record"));
c.push(tbl([
  ["Decision", "Details"],
  ["Problem", " "],
  ["Options considered", " "],
  ["Final decision", " "],
  ["Who contributes what?", " "],
  ["Who benefits?", " "],
  ["Who may be disadvantaged?", " "],
  ["Who had not spoken before we decided?", " "],
  ["What happens if the plan fails?", " "],
], { widths: [3400, 6680], cellMargins: { top: 180, bottom: 180, left: 110, right: 110 } }));

build(process.argv[2], c);
