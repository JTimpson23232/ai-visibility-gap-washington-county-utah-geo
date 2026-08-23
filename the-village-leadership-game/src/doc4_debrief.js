const H = require("./helpers");
const { R, B, I, P, H1, H2, H3, TITLE, SUB, bullet, num, BREAK, SPACER, RULE, box, tbl, build } = H;
const { AlignmentType, Paragraph, TextRun } = H;
const { Table, TableRow, TableCell, WidthType, BorderStyle } = require("docx");

// n ruled writing lines. Adjacent bordered paragraphs collapse into one rule in
// Word and LibreOffice, so each line has to be its own table row.
function lines(n, height = 105) {
  const none = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
  const rule = { style: BorderStyle.SINGLE, size: 4, color: "B4B4B4" };
  return new Table({
    width: { size: 10080, type: WidthType.DXA },
    columnWidths: [10080],
    rows: Array.from({ length: n }, () => new TableRow({
      children: [new TableCell({
        width: { size: 10080, type: WidthType.DXA },
        borders: { top: none, left: none, right: none, bottom: rule },
        margins: { top: height, bottom: height, left: 0, right: 0 },
        children: [new Paragraph({ children: [] })],
      })],
    })),
  });
}

const c = [];

c.push(TITLE("DEBRIEF & EXPEDITION FIELD GUIDE"));
c.push(SUB("The Village  •  2026 Leadership Academy  •  August 28"));

c.push(box([
  P([B("Do not try to get through every question.", { size: 24, color: "1F3B57" })], { alignment: AlignmentType.CENTER, spacing: { after: 80 } }),
  P("Pick three or four and follow where the students take it. A debrief that goes deep on two questions beats one that touches nine. The questions are grouped so you can choose a lane and stay in it.", { alignment: AlignmentType.CENTER }),
], { fill: "FFF4E0", borderColor: "D9A441" }));

c.push(SPACER(200));

c.push(H1("Group Debrief"));
c.push(P([I("Roughly six to eight minutes, immediately after the reveal, while the cards are still on the table.")]));

const groups = [
  {
    t: "Start here: what happened",
    n: "Concrete and low-risk. Gets everybody talking before it gets personal.",
    q: [
      "What did your village run out of, and when did you first realise it was going to happen?",
      "What happened in your village that you did not notice while it was happening?",
      "Who had the most power today? Did that power come from resources, from information, from relationships, or from something else?",
      "Describe one negotiation that went well. What made it work?",
    ],
  },
  {
    t: "The hidden cards",
    n: "This is where the reveal turns into understanding. Do not rush it.",
    q: [
      "Did knowing someone's Hidden Instruction change how you interpret what they did today?",
      "Did anyone have something valuable to offer that the village almost missed, or missed completely?",
      "Was anyone technically part of your village but not really part of running it?",
      "When did someone have to change how they were acting in order to fit in with the group?",
      "What question would have opened your village's backpacks? Why did nobody ask it?",
    ],
  },
  {
    t: "Service: what is in my hands",
    n: "The Academy's frame for The Village. Ties directly to the Expedition Council later today.",
    q: [
      "Did your village ever choose the village's needs over your own role's needs? What did it cost you?",
      "What did your decisions do to people outside your group?",
      "Was the fairest decision always the best decision? Give an example from today.",
      "You met travellers from the other village on Day Two. What did you decide, and what was the actual reason?",
      "The other village was fighting completely different disasters than you were. When did you find that out, and did it change anything?",
      "You were short of exactly what they had spare, and they were short of exactly what you had spare. How long did it take anyone to notice?",
      "What did today teach you about leading when the resources are unequal and it is not your fault?",
    ],
  },
  {
    t: "Round Two: what would you change?",
    n: "Every person answers the first one. This is the beat that turns recognising a problem into deciding to do something differently, and it is worth more than the rest of the list put together.",
    q: [
      "One thing you would do differently if we started this over right now. Be specific. Not “communicate better.”",
      "Who would you have asked something, and what exactly would you have asked them?",
      "What is the thing your village had the whole time and never used?",
      "What did you decide about somebody today that turned out to be their card and not them?",
      "What would have had to be true for the quietest person here to be heard on Day One instead of Day Three?",
    ],
  },
  {
    t: "Belonging: who is here",
    n: "Land the session here. These are the ones worth leaving unfinished.",
    q: [
      "Who made it easier for other people to contribute today? What exactly did they do?",
      "What is the difference between inviting someone into a group and helping them belong once they are there?",
      "How can someone look like they are doing perfectly fine and still not feel that they belong?",
      "Can we make someone belong, or can we only create the conditions that make belonging more possible?",
      "What responsibility does a leader have for noticing people who are not asking to be noticed?",
    ],
  },
];

groups.forEach((g, i) => {
  c.push(SPACER(140));
  c.push(H2(g.t));
  c.push(P([I(g.n)]));
  g.q.forEach((q) => c.push(bullet(q)));
});

c.push(SPACER(200));
c.push(box([
  P([B("End the conversation with this one, and then stop talking.", { color: "1F3B57" })], { alignment: AlignmentType.CENTER, spacing: { after: 100 } }),
  P([new TextRun({ text: "How would you know if you had built a village where people belonged?", bold: true, size: 28, color: "1F3B57" })], { alignment: AlignmentType.CENTER, spacing: { after: 80 } }),
  P([I("Let that one sit for a while. Do not fill the silence.")], { alignment: AlignmentType.CENTER }),
], { fill: "EEF3F8" }));

c.push(BREAK());

c.push(H1("Facilitator notes on running the debrief"));

const notes = [
  ["Use your observation sheet, not your memory.", "“Two people in this village were not asked a single question today” is worth more than any question on the list. Never name the students out loud. Say the number and let the table find it. They will."],
  ["Do not let it become a confession session.", "If a student starts apologising for how they played, redirect: “You were playing a card. The question is what the village missed, not who is at fault.” Nobody did anything wrong today."],
  ["Protect the student whose card made them invisible.", "They may feel exposed when the room realises they were ignored. Give them the good version out loud: “You were holding two water. You were the most valuable person at this table and nobody found out.” That reframes them from overlooked to essential."],
  ["Let the low-Health village talk first.", "They have more to say and it is more honest. A village at 13 will tell you they are good at teamwork. A village at 6 will tell you what actually happened."],
  ["Do not resolve it.", "The best outcome is students leaving slightly unsettled. Campfire Conversations at lunch is where the thread gets picked up. You do not have to finish this today."],
  ["Tie it forward.", "The Expedition Council this afternoon asks “what is in my hands, and what will I do with it?” This session answered a smaller version: what was in your hands that nobody knew about?"],
];
c.push(tbl([["", ""], ...notes], { widths: [3400, 6680], headerRow: false, fills: (ri) => (ri % 2 === 1 ? "F7F9FB" : null), cellMargins: { top: 130, bottom: 130, left: 120, right: 120 } }));

c.push(SPACER(160));
c.push(box([
  P([B("If the reveal falls flat, and sometimes it will. "), R("Some groups go quiet rather than loud. Do not chase energy. Ask one small, specific, answerable question instead: “Raise your hand if you were asked a question today by someone who was not the Day Leader.” The show of hands does the work that the discussion did not.")]),
], { fill: "F3F0F7", borderColor: "9B8AB5" }));

c.push(BREAK());

// ------------------------------------------------------- FIELD GUIDE PAGE
c.push(TITLE("EXPEDITION FIELD GUIDE"));
c.push(P([new TextRun({ text: "THE VILLAGE", bold: true, size: 28, color: "1F3B57" })], { alignment: AlignmentType.CENTER, spacing: { after: 40 } }));
c.push(P([new TextRun({ text: "Who is here, and have I made room for them?", italics: true, size: 24, color: "555555" })], { alignment: AlignmentType.CENTER, spacing: { after: 120 } }));

c.push(box([
  P([R("The group conversation was about the village. This page turns the lens back toward "), B("you"), R(". Nobody reads it but you.")], { alignment: AlignmentType.CENTER }),
], { fill: "EEF3F8" }));

c.push(SPACER(140));

const prompts = [
  ["NOTICE", "When do I feel most like I belong? What do other people do that helps me feel that way?"],
  ["LOOK AGAIN", "Think about someone who might be easy to overlook at school. What might I be missing because I can only see what is on the outside?"],
  ["MAKE ROOM", "What is one thing I can do that makes it easier for someone else to bring their ideas, personality, or strengths into a group?"],
  ["LEAD", "Where in my life do I have enough influence to help create belonging for someone else? What could that look like?"],
];

prompts.forEach(([h, q]) => {
  c.push(P([new TextRun({ text: h, bold: true, size: 26, color: "1F3B57" })], { spacing: { after: 40 } }));
  c.push(P([I(q)], { spacing: { after: 80 } }));
  c.push(lines(2, 125));
  c.push(SPACER(90));
});

c.push(SPACER(60));
c.push(box([
  P([new TextRun({ text: "This week, I want to notice ", bold: true, size: 26 }),
     new TextRun({ text: "                                                                              ", underline: {} }),
     new TextRun({ text: ".", bold: true, size: 26 })]),
], { fill: "FFF4E0", borderColor: "D9A441" }));

c.push(BREAK());

// ------------------------------------------------------- CLOSING PAGE
c.push(SPACER(500));
c.push(P([new TextRun({ text: "The Village: Belonging", bold: true, size: 32, color: "1F3B57" })], { alignment: AlignmentType.CENTER, spacing: { after: 60 } }));
c.push(P([new TextRun({ text: "Who is here, and have I made room for them?", italics: true, size: 24, color: "555555" })], { alignment: AlignmentType.CENTER, spacing: { after: 320 } }));

c.push(box([
  P([new TextRun({ text: "People don't always tell us when they need room.", bold: true, size: 30, color: "1F3B57" })], { alignment: AlignmentType.CENTER, spacing: { after: 120 } }),
  P([new TextRun({ text: "Sometimes leadership is noticing.", bold: true, size: 30, color: "1F3B57" })], { alignment: AlignmentType.CENTER }),
], { fill: "EEF3F8" }));

c.push(SPACER(400));
c.push(P([I("Who am I?  →  How do I work with others?  →  What do I do with what I have?  →  How do I help people belong?  →  What do I help create?  →  How do I decide?  →  Who am I choosing to become?")], { alignment: AlignmentType.CENTER }));

build(process.argv[2], c);
