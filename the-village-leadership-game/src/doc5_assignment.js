const H = require("./helpers");
const { R, B, I, P, H1, H2, H3, TITLE, SUB, bullet, num, BREAK, SPACER, RULE, box, tbl, build } = H;
const { VILLAGES, ROLES, BACKPACKS, INSTRUCTIONS } = require("./content");
const { AlignmentType } = H;

const c = [];

c.push(TITLE("STUDENT CARD ASSIGNMENT"));
c.push(SUB("The Village  •  2026 Leadership Academy  •  Fill this in before Friday"));

c.push(box([
  P([B("What you are deciding here.", { size: 24, color: "1F3B57" })], { spacing: { after: 80 } }),
  P("Each student gets three cards that share an ID: a public Role Card, a private Hidden Backpack (what they are carrying, and what they secretly hold), and a private Hidden Instruction (how they behave, and what has to happen before their backpack opens)."),
  P("Assigning these on purpose rather than at random is the single highest-leverage thing you can do before Friday. The right student in the right seat is what makes the reveal land."),
], { fill: "EEF3F8" }));

c.push(SPACER(160));
c.push(H1("How to choose who gets what"));

c.push(H2("Four rules that matter"));
c.push(num([B("Do not hand a student the card they already live. "), R("The student who genuinely struggles to speak up should not get S3 (“work quietly, do not join unless someone brings you in”). That is not a role for them, it is a description, and it will feel like being typecast in front of their peers. Give that card to a confident student and let them feel what it is like from the inside.")]));
c.push(num([B("Put the big hidden assets on students who will not fight to be heard. "), R("N4, N6, S2 and S6 are carrying the resources their village cannot finish without. If a quiet student holds one of those, the village has to come and find them, and the reveal has a name attached to it.")]));
c.push(num([B("Give the two high-status cards to students who already have status. "), R("N5 and N6 for Northridge, S5 for Stillwater, are the ones told to talk easily and step in when the group stalls. A student who already leads will play them naturally, and S5's instruction (“ask one person who has not spoken what they think”) quietly teaches them something.")]));
c.push(num([B("Split friend groups across the two villages. "), R("Friends who are seated together will talk to each other and nobody else, which flattens the whole exercise.")]));

c.push(SPACER(120));
c.push(box([
  P([B("A check before you finalise. ", { color: "7A4B00" })]),
  P("Read down your assignments and ask: is there any student here for whom this card is too close to something real and current in their life? If yes, move it. There is no card in this pack that has to go to a particular person, and the game works exactly as well with any arrangement."),
  P("Remind students at the start that the card describes their character today, not them, and that they can hand it back to you at any point without anything breaking."),
], { fill: "FFF4E0", borderColor: "D9A441" }));

c.push(BREAK());

// ------------------------------------------------------ ASSIGNMENT TABLES
["NORTHRIDGE", "STILLWATER"].forEach((vk, vi) => {
  const v = VILLAGES[vk];
  if (vi > 0) c.push(BREAK());
  c.push(P([new H.TextRun({ text: v.name, bold: true, size: 32, color: v.color })], { spacing: { after: 20 } }));
  c.push(P([I(v.short)], { spacing: { after: 40 } }));
  c.push(P([I("Group B session ______________________     Group A session ______________________")], { spacing: { after: 140 } }));

  const rows = [["ID", "Role", "What they are carrying (their personal problem)", "What they secretly hold", "Student, Group B", "Student, Group A"]];
  ROLES.forEach((role) => {
    const bp = BACKPACKS[vk][role.key];
    rows.push([
      bp.id,
      role.title.replace(/&/g, "and"),
      bp.carry,
      bp.short,
      " ",
      " ",
    ]);
  });
  c.push(tbl(rows, {
    widths: [520, 1880, 2980, 1860, 1420, 1420],
    fills: (ri, ci) => (ci >= 4 ? "FAFAFA" : null),
    cellMargins: { top: 110, bottom: 110, left: 80, right: 80 },
  }));

  c.push(SPACER(140));
  c.push(H3("Which card opens which door"));
  const unlockRows = [["ID", "How they behave all session", "Their backpack opens when"]];
  ROLES.forEach((role) => {
    const ins = INSTRUCTIONS[vk][role.key];
    unlockRows.push([ins.id, ins.act, ins.unlock]);
  });
  c.push(tbl(unlockRows, { widths: [560, 4760, 4760] }));
});

c.push(BREAK());

// ------------------------------------------------------ SEATING
c.push(H1("Seating and envelopes"));
c.push(P([I("Once the table above is filled in, this is all that is left.")]));

c.push(H2("Envelope prep, the night before"));
c.push(num("One envelope per student. Write the student's name, the village, and the role on the outside."));
c.push(num("Inside: the Role Card, the Hidden Backpack, and the Hidden Instruction, all sharing the same ID. Check the ID three times. A mismatched set breaks that student's whole arc."));
c.push(num("Add that role's starting resource tokens, counted from the cheat sheet in the run-of-show."));
c.push(num("Sort the envelopes into two piles by village, and keep the two sessions' piles completely separate."));

c.push(SPACER(120));
c.push(H2("At the door"));
c.push(P("Hand each student their envelope as they walk in and point them to the right table. Do not let anyone choose their own village, swap envelopes, or open anything before you say so. If a student is absent, pull that envelope and use the roster table in the run-of-show to drop the lowest-priority role from that village."));

c.push(SPACER(140));
c.push(box([
  P([B("Two students you should place deliberately.", { color: "1F3B57" })], { spacing: { after: 80 } }),
  P([B("The student nobody would notice was quiet. "), R("Give them N4 or S4, the Healer. Both are carrying something the village cannot finish without, and both open on the same question: somebody asking how they are. If that question never gets asked, you will have the single clearest moment of the whole debrief.")]),
  P([B("The student who runs every group they are in. "), R("Give them S5, the Stillwater Trader. Their instruction tells them to listen to everyone else first, and their backpack does not open until they have asked a person who has not spoken what they think. They will feel the constraint, and it is the most useful thing that will happen to them today.")]),
], { fill: "EEF3F8" }));

c.push(SPACER(160));
c.push(H2("Blank roster, if you would rather work from names"));
const blank = [["Student", "Village", "Role", "Card ID", "Notes"]];
for (let i = 0; i < 12; i++) blank.push([" ", " ", " ", " ", " "]);
c.push(tbl(blank, { widths: [2600, 1700, 2400, 1200, 2180], cellMargins: { top: 170, bottom: 170, left: 90, right: 90 } }));

build(process.argv[2], c);
