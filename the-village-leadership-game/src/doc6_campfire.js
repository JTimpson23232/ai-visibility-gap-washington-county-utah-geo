const H = require("./helpers");
const { R, B, I, P, H1, H2, H3, TITLE, SUB, bullet, num, BREAK, SPACER, RULE, box, tbl, build } = H;
const { AlignmentType, Paragraph, TextRun } = H;
const { Table, TableRow, TableCell, WidthType, BorderStyle } = require("docx");

const c = [];

// Themes carry their own colour so a table can grab a deck by sight.
const DECKS = [
  {
    key: "WARM",
    name: "EASY START",
    color: "5E7A62", fill: "E7EEE7",
    note: "Low stakes. Put these on top of every stack. Lunch does not open with a hard question.",
    q: [
      "What was the single funniest thing that happened in your village this morning?",
      "What role did you get, and would you have picked it for yourself?",
      "Who at this table had a completely different morning than you did?",
      "What is something you were surprisingly good at today?",
      "If your village had a motto by the end, what would it have been?",
      "What was the first thing you did when you opened your envelope?",
      "Did your village have a name? Who came up with it?",
      "What is the smallest thing somebody did today that actually helped?",
    ],
  },
  {
    key: "BELONG",
    name: "BELONGING",
    color: "3D6B7D", fill: "E7EEF1",
    note: "The core of the session. These are the ones worth staying on.",
    q: [
      "When do you feel most like you belong somewhere? What is actually happening in those moments?",
      "What is the difference between being invited into a group and belonging in it once you are there?",
      "Has anyone ever made you feel like you belonged somewhere really fast? What did they do?",
      "Can you belong somewhere without being one of the loudest people there?",
      "Is it possible to be in a group every single day and still not feel part of it?",
      "What does a group look like from the outside when everyone in it belongs?",
      "Who is the best you know at making other people feel like they belong? What do they actually do?",
      "How would you know if you had built a group where people belonged?",
    ],
  },
  {
    key: "OVER",
    name: "BEING OVERLOOKED",
    color: "A85F3C", fill: "F5E9E1",
    note: "Handle gently. Nobody has to answer with a personal story; talking about it in general is enough.",
    q: [
      "Have you ever had something to offer that nobody asked you for?",
      "Why do good ideas from quiet people get missed?",
      "What makes someone easy to overlook, even when nothing is wrong with them?",
      "Somebody at your table this morning was carrying something you could not see. How often is that true outside this room?",
      "What is the difference between being ignored and just not being noticed?",
      "Is it anyone's fault when a person gets overlooked in a group? Whose?",
    ],
  },
  {
    key: "FIT",
    name: "FITTING IN, OR BELONGING",
    color: "8A6BA8", fill: "F1EDF6",
    note: "Brené Brown's distinction. Fitting in is changing yourself to be accepted. Belonging is being accepted as you are.",
    q: [
      "Fitting in is “who do I need to be to be accepted here?” Belonging is “is there room here for me to be myself?” Which one is more common at school?",
      "Have you ever changed something about yourself to fit into a group? Was it worth it?",
      "What is the cost of fitting in when you do not actually belong?",
      "Can a group be really close and really hard to join at the same time?",
      "Is there a version of yourself you only use at school?",
      "What would have to change for someone to stop performing and just be there?",
    ],
  },
  {
    key: "LEAD",
    name: "LEADERSHIP AND VOICE",
    color: "1F3B57", fill: "E4ECF3",
    note: "Ties the morning back to the Academy's throughline.",
    q: [
      "Who ended up leading your village, and how did that get decided?",
      "Is the person who talks most in a group always the one leading it?",
      "What is the difference between running a group and leading one?",
      "Nobody could lead twice today. What did that change?",
      "Have you ever led something without having any title at all?",
      "What responsibility does a leader have for the people who are not asking to be noticed?",
      "What is the hardest part of leading people who all need different things?",
    ],
  },
  {
    key: "TALK",
    name: "HOW WE TALK TO EACH OTHER",
    color: "7A5C1E", fill: "F7EEDA",
    note: "Communication, in the specific rather than the abstract.",
    q: [
      "What is a question somebody could ask you that would actually get a real answer?",
      "Why is “are you okay?” so easy to answer with “yeah” when it is not true?",
      "What is the difference between asking someone a question and actually listening to the answer?",
      "Has anyone ever asked you something at exactly the right moment?",
      "What stops you from asking somebody how they are doing?",
      "Somebody at your table needed to be asked one specific question today for their village to survive. What would it take for you to ask that question in real life?",
    ],
  },
  {
    key: "ROOM",
    name: "MAKING ROOM",
    color: "5E7A62", fill: "E7EEE7",
    note: "End here if the table has energy for it. These point forward instead of back.",
    q: [
      "What is one thing you can do that makes it easier for someone else to bring an idea into a group?",
      "Where in your life do you have enough influence to make room for somebody?",
      "Who at school would be different this year if one person made room for them?",
      "Can you make someone belong, or can you only build the conditions where belonging becomes possible?",
      "What is something small you could do next week that costs you almost nothing?",
      "If you led a group next semester, what is one rule you would put in place on day one?",
      "Who is someone you should ask a real question this week?",
    ],
  },
];

/* ---------------------------------------------------------------- COVER */
c.push(TITLE("CAMPFIRE CONVERSATIONS"));
c.push(SUB("Belonging  •  2026 Leadership Academy  •  Lunch in the Main Atrium, 12:00 to 12:30"));
c.push(P([new TextRun({ text: "Facilitator: Francis", size: 21, color: "555555" })], { alignment: AlignmentType.CENTER, spacing: { after: 240 } }));

c.push(box([
  P([B("This is lunch, not a session.", { size: 24, color: "1F3B57" })], { alignment: AlignmentType.CENTER, spacing: { after: 100 } }),
  P("Students have just come out of The Village, where they found out that the supplies their village needed were being carried by people nobody thought to ask. These cards let that keep working on them while they eat, without turning it into a second workshop.", { alignment: AlignmentType.CENTER }),
  P([B("Voluntary. Informal. Nobody reports back to the room.")], { alignment: AlignmentType.CENTER }),
], { fill: "FFF4E0", borderColor: "D9A441" }));

c.push(SPACER(200));
c.push(H2("How to run it"));
c.push(bullet([B("Put a small stack face down on each lunch table, EASY START cards on top. "), R("Students turn one over when the conversation lulls. That is the whole mechanic.")]));
c.push(bullet([B("Nobody has to answer anything. "), R("Passing is a legitimate move and should be said out loud once at the start, so the first person to pass does not feel like they broke something.")]));
c.push(bullet([B("Do not circulate and supervise. "), R("Tables talk differently when an adult is standing behind them. Sit down and eat at one of them.")]));
c.push(bullet([B("No reporting back. "), R("Nothing said at a lunch table gets repeated to the room afterward. Say that out loud too.")]));
c.push(bullet([B("General answers count. "), R("A student who answers “people get overlooked when they are new” instead of telling a personal story has fully answered the question.")]));

c.push(SPACER(140));
c.push(H2("The one thing to say before they sit down"));
c.push(P([R("“There are cards on your table. They are questions. Flip one over whenever you feel like it, and you can always pass. Nothing you say at your table gets repeated to the rest of the room, including by me.”")], { indent: { left: 260 } }));

c.push(SPACER(140));
c.push(box([
  P([B("If a table goes somewhere heavy. "), R("Let it, as long as everyone at the table is choosing to be in it. Step in only if a student is being talked about rather than talked with, or if one student is being pushed to disclose something. The move is not to shut it down: it is to hand them the next card.")]),
  P([B("If a table will not engage at all. "), R("Fine. It is lunch. The EASY START deck exists precisely so a table can stay light and still be doing the thing.")]),
], { fill: "F3F0F7", borderColor: "9B8AB5" }));

c.push(SPACER(140));
c.push(H2("What is in the deck"));
c.push(tbl([
  ["Deck", "Cards", "What it is for"],
  ...DECKS.map((d) => [d.name, String(d.q.length), d.note]),
  [[P([B("TOTAL")])], [P([B(String(DECKS.reduce((n, d) => n + d.q.length, 0)))])], [P([B("Print one full set per lunch table, or one set shared between two tables.")])]],
], { widths: [2600, 900, 6580], fills: (ri) => (ri === DECKS.length + 1 ? "E8EEF4" : null) }));

c.push(SPACER(120));
c.push(box([
  P([B("Print on cardstock, four cards to a page, and cut on the grid. "), R("Colour-coding by deck is optional but it lets a table reach for a lighter card on purpose, which is the point of having tiers at all.")]),
], { fill: "EEF3F8" }));

/* ---------------------------------------------------------------- CARDS */
const cardCell = (deck, text) => new TableCell({
  width: { size: 5040, type: WidthType.DXA },
  shading: { type: H.ShadingType.CLEAR, fill: deck.fill, color: "auto" },
  borders: {
    top: { style: BorderStyle.SINGLE, size: 6, color: deck.color },
    bottom: { style: BorderStyle.SINGLE, size: 6, color: deck.color },
    left: { style: BorderStyle.SINGLE, size: 6, color: deck.color },
    right: { style: BorderStyle.SINGLE, size: 6, color: deck.color },
  },
  margins: { top: 220, bottom: 220, left: 220, right: 220 },
  children: [
    new Paragraph({
      children: [new TextRun({ text: deck.name, bold: true, size: 15, color: deck.color })],
      spacing: { after: 120 },
    }),
    new Paragraph({
      children: [new TextRun({ text: text, size: 21 })],
      spacing: { after: 0 },
    }),
  ],
});

const blankCell = () => new TableCell({
  width: { size: 5040, type: WidthType.DXA },
  borders: {
    top: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
    bottom: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
    left: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
    right: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
  },
  children: [new Paragraph({ children: [] })],
});

DECKS.forEach((deck) => {
  c.push(BREAK());
  c.push(P([new TextRun({ text: deck.name, bold: true, size: 30, color: deck.color })], { spacing: { after: 20 } }));
  c.push(P([I(deck.note)], { spacing: { after: 160 } }));

  // two cards per row, two rows per page
  const rows = [];
  for (let i = 0; i < deck.q.length; i += 2) {
    rows.push(new TableRow({
      children: [
        cardCell(deck, deck.q[i]),
        deck.q[i + 1] ? cardCell(deck, deck.q[i + 1]) : blankCell(),
      ],
      cantSplit: true,
    }));
  }
  c.push(new Table({
    width: { size: 10080, type: WidthType.DXA },
    columnWidths: [5040, 5040],
    borders: {
      top: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
      bottom: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
      left: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
      right: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
      insideHorizontal: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
      insideVertical: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
    },
    rows,
  }));
});

/* ---------------------------------------------------------------- TABLE CARD */
c.push(BREAK());
c.push(H1("Table Rules Card"));
c.push(P([I("One per lunch table, face up, on top of the stack.")]));
c.push(SPACER(140));
for (let n = 0; n < 2; n++) {
  c.push(box([
    P([new TextRun({ text: "CAMPFIRE CONVERSATIONS", bold: true, size: 28, color: "7A5C1E" })], { alignment: AlignmentType.CENTER, spacing: { after: 140 } }),
    P("Flip a card whenever you feel like it.", { alignment: AlignmentType.CENTER }),
    P("Anyone can pass, on any question, without saying why.", { alignment: AlignmentType.CENTER }),
    P("You do not have to tell a personal story. A general answer counts.", { alignment: AlignmentType.CENTER }),
    P([B("Nothing said at this table gets repeated to the room.")], { alignment: AlignmentType.CENTER }),
    SPACER(80),
    P([I("Eat. Talk. That is the whole thing.")], { alignment: AlignmentType.CENTER }),
  ], { fill: "FFF4E0", borderColor: "D9A441" }));
  c.push(SPACER(200));
}

/* ---------------------------------------------------------------- CLOSE */
c.push(BREAK());
c.push(H1("If you want to close it out loud"));
c.push(P("Nothing here needs a closing. If the room feels like it wants one, thirty seconds is plenty, and the Village facilitators will have set this up already."));
c.push(SPACER(120));
c.push(box([
  P([R("“This morning two villages ran out of things they needed, and most of what they needed was already sitting in the room with them. It just belonged to somebody nobody had asked.”")], { alignment: AlignmentType.CENTER }),
  SPACER(60),
  P([B("People don't always tell us when they need room.")], { alignment: AlignmentType.CENTER }),
  P([B("Sometimes leadership is noticing.")], { alignment: AlignmentType.CENTER }),
], { fill: "EEF3F8" }));

c.push(SPACER(160));
c.push(P([I("Who am I? → How do I work with others? → What do I do with what I have? → How do I help people belong? → What do I help create? → How do I decide? → Who am I choosing to become?")], { alignment: AlignmentType.CENTER }));

build(process.argv[2], c);
