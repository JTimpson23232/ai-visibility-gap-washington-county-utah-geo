const H = require("./helpers");
const { R, B, I, P, H1, H2, H3, TITLE, SUB, bullet, num, BREAK, SPACER, RULE, box, tbl, build, CW } = H;
const { VILLAGES, ROLES, BACKPACKS, INSTRUCTIONS, EVENTS, HEALTH_RULES, ASSET_BANK, TRADE_SECRET } = require("./content");

const say = (t) => P([I("Say: ", { color: "7A4B00" }), R("“" + t + "”")], { indent: { left: 260 }, spacing: { after: 100 } });
const doo = (t) => P([B("Do: ", { color: "1F3B57" }), R(t)], { indent: { left: 260 }, spacing: { after: 100 } });

const c = [];

// ---------------------------------------------------------------- COVER
c.push(TITLE("THE VILLAGE"));
c.push(SUB("A Leadership, Service & Belonging Simulation  •  Grade 9"));
c.push(new H.Paragraph({
  children: [new H.TextRun({ text: "2026 Leadership Academy  ·  Friday, August 28", size: 23, bold: true, color: "35597A" })],
  alignment: H.AlignmentType.CENTER, spacing: { after: 60 },
}));
c.push(new H.Paragraph({
  children: [new H.TextRun({ text: "Facilitators: Ms. Kristal and Ms. Leah  •  Ms. Leah's Room", size: 21, color: "555555" })],
  alignment: H.AlignmentType.CENTER, spacing: { after: 240 },
}));

c.push(box([
  P([B("FACILITATOR RUN-OF-SHOW", { size: 26, color: "1F3B57" })], { alignment: H.AlignmentType.CENTER, spacing: { after: 120 } }),
  P([B("Leadership Question:  "), I("Who is here, and have I made room for them?")], { alignment: H.AlignmentType.CENTER }),
  P([B("Essential Idea:  "), R("Leadership is not only about inviting people in. It is about paying enough attention to recognize whether the people who are already here actually feel that they belong.")], { alignment: H.AlignmentType.CENTER }),
  SPACER(60),
  P([B("What I see someone doing may only be a small part of what is actually happening with them.")], { alignment: H.AlignmentType.CENTER }),
], { fill: "EEF3F8" }));

c.push(SPACER(200));

c.push(H2("The one-sentence version"));
c.push(P([R("Two villages must survive three days of disasters using resources that are deliberately not enough, and the missing supplies are sitting in the pockets of the people nobody thought to ask.")]));

c.push(SPACER(100));
c.push(H2("How this session runs twice"));
c.push(tbl([
  ["Time", "Group", "Facilitators", "Room"],
  ["10:10 – 11:00", "Group B (≈11 students)", "Ms. Kristal, Ms. Leah", "Ms. Leah's Room"],
  ["11:05 – 11:55", "Group A (≈11 students)", "Ms. Kristal, Ms. Leah", "Ms. Leah's Room"],
], { widths: [2400, 3000, 2880, 1800] }));
c.push(SPACER(80));
c.push(box([
  P([B("Only five minutes sit between the two sessions. "), R("Print "), B("two complete card sets"), R(", one per group, and pre-stuff the envelopes the night before. Do not plan to re-sort cards in the passing period. The reset checklist on the last page is your backstop if something goes missing.")]),
], { fill: "FFF4E0", borderColor: "D9A441" }));

c.push(BREAK());

// ---------------------------------------------------------------- WHY / DESIGN
c.push(H1("What this session is doing"));

c.push(H2("Where it sits in the day"));
c.push(P([R("The Academy overview names The Village as the "), B("Service"), R(" session: “groups represent parts of a village with unequal resources, abilities, and needs… they must notice needs beyond their immediate group.” Polly's design document names it "), B("Belonging"), R(": “Who is here, and have I made room for them?”")]));
c.push(P([R("This session leads with "), B("Service"), R(" and lands on "), B("Belonging"), R(". The service problem (unequal resources, real scarcity, a village that cannot survive on what it visibly has) is the "), I("vehicle"), R(". The belonging insight is the "), I("destination"), R(", and it arrives at the reveal, when students find out that the supplies they needed were carried by people they never asked. Campfire Conversations at lunch then picks the thread up again.")]));

c.push(H2("The three things students actually experience"));
c.push(num([B("Nobody can survive alone. "), R("Every role starts short of something another role is holding. The village cannot meet a single day's needs without people handing things to each other.")]));
c.push(num([B("Leadership rotates, and everyone gets a turn. "), R("A new Day Leader every day, and nobody may lead twice. Quiet students end up holding the pen. Loud students end up supporting someone else.")]));
c.push(num([B("The missing resources were in the room the whole time. "), R("Every student secretly holds something the village needs. It only comes out when another person asks them a real question. At the reveal they find out exactly what they walked past.")]));

c.push(H2("Two rules Polly wrote that we are keeping"));
c.push(bullet([B("Do not mention belonging before the reveal. "), R("Do not tell students to make sure everyone participates. The lesson is ruined if they perform it.")]));
c.push(bullet([B("No card ever asks a student to reject, bully, embarrass, or exclude anyone. "), R("Every hidden instruction constrains only the student holding it. The social dynamics come from ordinary human behavior, never from manufactured cruelty.")]));

c.push(SPACER(80));
c.push(box([
  P([B("One line you may need if a student gets uncomfortable: "), R("“Your card describes your character today, not you. You can set it down any time you want.” Then let them set it down. Nothing in the game breaks.")]),
], { fill: "F3F0F7", borderColor: "9B8AB5" }));

c.push(BREAK());

// ---------------------------------------------------------------- SETUP
c.push(H1("Setup"));

c.push(H2("Room"));
c.push(bullet("Two clusters of tables, as far apart as the room allows. One is NORTHRIDGE, one is STILLWATER. Tape the village name card to each table."));
c.push(bullet("A third small table or open floor space between them: THE CROSSING. Set it up and do NOT explain what it is for. If a student walks over, let them."));
c.push(bullet("A visible clock or a phone timer you can project. Students should be able to see time running out."));
c.push(bullet("One facilitator sits with each village and stays with that village all session. You are the referee, the banker, and the observer."));

c.push(H2("Per village, on the table before students arrive"));
c.push(bullet("One VILLAGE NAME CARD (Northridge or Stillwater)"));
c.push(bullet("One VILLAGE HEALTH BOARD, with the marker at 10"));
c.push(bullet("One STUDENT HANDOUT per student"));
c.push(bullet("One NEGOTIATION LOG and one COUNCIL DECISION RECORD"));
c.push(bullet("One sealed envelope per student: their public ROLE CARD, their PRIVATE CARD, and their starting resource tokens"));

c.push(H2("What the facilitator keeps (do not put these on the table)"));
c.push(bullet("The TEACHER EVENT CARDS, face down, in day order"));
c.push(bullet("The ASSET BANK: " + ASSET_BANK + ", released only when a hidden asset is unlocked"));
c.push(bullet("Two FAVOR TOKENS"));
c.push(bullet("The OBSERVATION & SCORING SHEET, on a clipboard"));

c.push(SPACER(80));
c.push(H2("Roster by headcount"));
c.push(P("Roles are dropped from the bottom of this list. If a village has no Trader, its Day Leader must handle outside negotiation personally. That is a real leadership load, and it is worth naming in the debrief."));
c.push(tbl([
  ["Students in the session", "Northridge", "Stillwater", "Roles used"],
  ["12", "6", "6", "All six roles in both villages"],
  ["11", "6", "5", "Stillwater drops Traders"],
  ["10", "5", "5", "Both drop Traders"],
  ["9", "5", "4", "Stillwater also drops Teachers"],
  ["8", "4", "4", "Both drop Traders and Teachers"],
], { widths: [2600, 1700, 1700, 4080] }));
c.push(SPACER(60));
c.push(box([
  P([B("Village of 5 or fewer: "), R("reduce that village's Day Three upkeep by 1 FOOD and 1 WATER. Fewer mouths. Write it on their Health Board so you do not forget.")]),
  P([B("13+ students: "), R("add a second person to Farmers and Water Keepers. They share one role card and one envelope of resources and must agree out loud before spending anything, which is its own useful pressure.")]),
], { fill: "EEF3F8" }));

c.push(BREAK());

// ---------------------------------------------------------------- TIMELINE
c.push(H1("The 50-Minute Run-of-Show"));
c.push(P([I("Times below are minutes from the start of your slot. The full script for each block follows.")]));

c.push(tbl([
  ["Clock", "Min", "Block", "What is happening"],
  ["0:00", "3", "ARRIVAL", "Seat students into villages. Envelopes stay closed."],
  ["0:03", "5", "BRIEFING", "The world, Village Health, the Day Leader rule, Hidden Supplies."],
  ["0:08", "3", "SETTLING IN", "Open envelopes. Read privately. Name the village. Go around."],
  ["0:11", "8", "DAY ONE", "The Well Runs Cloudy."],
  ["0:19", "8", "DAY TWO", "The Storm and the Travelers."],
  ["0:27", "8", "DAY THREE", "The Fever and the Feast."],
  ["0:35", "2", "THE ACCOUNTING", "Read out both villages' final Health."],
  ["0:37", "8", "THE REVEAL", "Hidden Instructions, then Hidden Backpacks."],
  ["0:45", "5", "FIELD GUIDE", "Two prompts and the unfinished sentence."],
  ["0:50", "", "CLOSE", "Collect tokens into the reset tray on the way out."],
], { widths: [1100, 800, 2000, 6180] }));

c.push(SPACER(100));
c.push(box([
  P([B("If you get the full hour. "), R("Add DAY FOUR: MAKE ROOM after the reveal, ten minutes to replay a single day now that everyone knows everything. Full script on page 10. It is the single best use of extra time in this session, and it is the piece of Polly's original design that most deserves to survive.")]),
], { fill: "E8F2E8", borderColor: "7FA97F" }));

c.push(BREAK());

// ---------------------------------------------------------------- BLOCK SCRIPTS
c.push(H1("Block by block"));

c.push(H2("0:00 · Arrival  (3 min)"));
c.push(doo("Meet students at the door and hand each one an envelope with a village name on it. Point them to that table. Do not let anyone choose their own village or trade envelopes."));
c.push(say("Sit where your envelope says. Do not open it yet. I mean it. Do not open it."));
c.push(P([I("Pre-assign envelopes if you can. Split friend groups across villages. Put your two or three quietest students into roles that hold something the village will desperately need. Healers and Teachers both carry major hidden assets.")]));

c.push(H2("0:03 · Briefing  (5 min)"));
c.push(say("You are not students right now. You are the people who keep a village alive. Two villages, on either side of one valley. Northridge is up in the high country: cold springs, thin soil, short growing season. Stillwater is down on the valley floor: black dirt that grows anything, and a river that has been running low for three years."));
c.push(say("Three days are going to pass in this room. Each day is about eight minutes long. Each day something happens that you did not plan for."));
c.push(say("Your village has a Health score. Everyone starts at 10. Every day your village has to feed and water itself, and every day you have to deal with whatever just happened. If you cannot pay what a day costs, your Health drops. If you do something generous, it goes up."));
c.push(say("You are not competing with the other village. Nobody wins by making the other village fail. Your job is to keep your village healthy, and they are the only other people in this valley."));
c.push(SPACER(60));
c.push(box([
  P([B("THE THREE RULES: read these out loud, exactly.", { color: "1F3B57" })], { spacing: { after: 100 } }),
  P([B("1.  THE DAY LEADER. "), R("At the start of every day, your village names a Day Leader. "), B("No one may be Day Leader twice."), R(" Only the Day Leader can call a Village Council, sign a trade with the other village, or announce your village's final decision.")]),
  P([B("2.  NOBODY SPENDS WHAT IS NOT THEIRS. "), R("The Day Leader cannot spend another person's resources unless that person says yes out loud. Not a nod. Out loud.")]),
  P([B("3.  HIDDEN SUPPLIES. "), R("Every one of you was given private information. Some of it is about supplies this village is going to need. None of it will be volunteered. If you want it, you are going to have to ask for it, and how you ask is going to matter.")]),
], { fill: "FFF4E0", borderColor: "D9A441" }));
c.push(SPACER(60));
c.push(P([B("Do not explain rule 3 any further."), R(" If someone asks what it means, say: “You'll find out.”")]));

c.push(H2("0:08 · Settling In  (3 min)"));
c.push(doo("“Open your envelopes. Read everything. Do not show anyone your cards: the role card is public, the other two are not.” Give them 60 seconds of silence."));
c.push(doo("Then: “Name your village something of your own if you want, but you have thirty seconds. Then go around the table. Say your role, and say one thing you have.”"));
c.push(P([I("Start your ASKED / WAS ASKED tally now. The go-around already tells you who speaks in a full sentence and who says four words.")]));

c.push(SPACER(80));
c.push(H2("0:11 / 0:19 / 0:27 · The Three Days  (8 min each)"));
c.push(P("Every day runs on the same eight-minute shape. Say the timings out loud as they pass; the pressure is part of the design."));
c.push(tbl([
  ["Elapsed", "What you do"],
  ["0:00 – 0:30", "“Name your Day Leader. Somebody who has not led yet.” Write the name on your observation sheet."],
  ["0:30 – 1:30", "Read the event card aloud, in full, in your storytelling voice. Then read the costs a second time, slowly."],
  ["1:30 – 6:30", "Open play. Villagers negotiate. You referee, bank, and observe, and you never suggest who they might talk to. Say “four minutes,” “two minutes,” “one minute.”"],
  ["6:30 – 7:30", "“Day Leaders, bring me what you are paying.” The Day Leader hands over tokens and announces the village's decisions out loud."],
  ["7:30 – 8:00", "Mark the Health Board where everyone can see. Narrate what happened: “The well is clean.” “The granary is still open to the sky.” Then: “The sun comes up.”"],
], { widths: [1900, 8180] }));

c.push(SPACER(80));
c.push(box([
  P([B("When a hidden asset gets unlocked, YOU hand over the tokens.", { color: "1F3B57" })]),
  P("A student who has been asked the right question comes to you and says what they have. You give them the tokens from the Asset Bank. Three reasons this matters: students cannot invent supplies, the unlock is public and a little bit ceremonial, and you get to write down exactly who asked whom. Circle it on your observation sheet. That is your best material for the reveal."),
], { fill: "EEF3F8" }));

c.push(BREAK());

// ---------------------------------------------------------------- THE SECRET
c.push(H1("The thing you never say out loud"));
c.push(box([
  P([B("Trading between the two villages is not a rule you give them. It is a thing they are allowed to discover.", { size: 24, color: "1F3B57" })], { spacing: { after: 100 } }),
  P("Nothing in the student handout mentions it. Nothing in the briefing mentions it. No role card mentions it. If a village works out that there are other people in this valley who might have what they need, that is theirs, and it is the best thing that will happen in the room."),
], { fill: "FFF4E0", borderColor: "D9A441" }));
c.push(SPACER(120));
TRADE_SECRET.forEach((t) => c.push(bullet(t)));
c.push(SPACER(120));
c.push(box([
  P([B("Why we run it this way. "), R("If you tell them they can trade, trading becomes an assignment and they do it to comply. If they find it themselves, it becomes the moment they realise the answer was never inside their own table. That is the entire lesson of the session, arriving early and in their own words.")]),
  P([B("And if neither village ever crosses? "), R("Then both finish short, and the reveal has a second thing in it: not only did you walk past the people at your own table, you walked past a whole village. Do not rescue them. Write it down.")]),
], { fill: "EEF3F8" }));

// ---------------------------------------------------------------- EVENT PAGES
c.push(H1("The Three Days"));
c.push(P([B("The two villages never face the same disaster. "), R("Each day, Northridge gets one problem and Stillwater gets another. Northridge's disasters all cost FOOD, which is the thing Northridge does not have. Stillwater's all cost WATER, which is the thing Stillwater does not have. Each village is sitting on a surplus of exactly what the other one is short of, and neither is told.")]));
c.push(P([I("Read only your own village's card aloud. Full text is also on the cut-apart Teacher Event Cards.")]));

["NORTHRIDGE", "STILLWATER"].forEach((vk) => {
  const v = VILLAGES[vk];
  c.push(BREAK());
  c.push(P([new H.TextRun({ text: v.name, bold: true, size: 32, color: v.color })], { spacing: { after: 20 } }));
  c.push(P([I(v.short)], { spacing: { after: 160 } }));

  EVENTS[vk].forEach((e, i) => {
    if (i > 0) c.push(SPACER(180));
    c.push(box([
      P([B(e.day + ": " + e.title, { size: 26, color: "1F3B57" })], { spacing: { after: 40 } }),
      P([B("Lead role: "), R(e.lead)], { spacing: { after: 120 } }),
      P([I("Read aloud:")], { spacing: { after: 40 } }),
      P([R("“" + e.read + "”")], { indent: { left: 220 }, spacing: { after: 140 } }),
      P([B("WHAT MUST HAPPEN")], { spacing: { after: 40 } }),
      ...e.must.map((m) => bullet(m)),
      SPACER(40),
      P([B("DAILY UPKEEP:  "), R(e.upkeep)]),
      P([B("IF IT IS NOT DONE:  "), R(e.fail)]),
      ...(e.reward ? [P([B("IF THEY CHOOSE WELL:  "), R(e.reward)])] : []),
      SPACER(60),
      P([B("LEADERSHIP PRESSURE:  "), I(e.pressure)]),
      SPACER(60),
      P([B("WATCH FOR:  "), R(e.watch)]),
      P([B("RUBRIC:  "), R(e.rubric)]),
    ], { fill: v.fill, borderColor: v.color }));
  });
});

c.push(SPACER(120));
c.push(box([
  P([B("If a village solves a day too easily, "), R("add one constraint on the spot: a resource breaks and must be replaced, a decision must be unanimous, or the Day Leader loses their voice and must work through someone else for the rest of the day. Do not add a constraint to punish a village that is doing well together. Add it to keep the pressure real.")]),
], { fill: "FFF4E0", borderColor: "D9A441" }));

c.push(BREAK());

// ---------------------------------------------------------------- CHEAT SHEET
c.push(H1("Facilitator Cheat Sheet"));
c.push(P([I("Keep this page on your clipboard. It has every number you will need. Nothing on it should be said out loud to students.")]));

c.push(H2("Starting resources"));
const startRows = [["Role", "NORTHRIDGE", "STILLWATER"]];
ROLES.forEach((r) => startRows.push([r.title, r.start.NORTHRIDGE, r.start.STILLWATER]));
startRows.push([
  [P([B("VILLAGE TOTAL (6 roles)")])],
  [P([B("4 FOOD • 6 WATER • 4 WOOD • 3 MED • 3 TOOLS • 8 COINS")])],
  [P([B("6 FOOD • 3 WATER • 4 WOOD • 3 MED • 3 TOOLS • 8 COINS")])],
]);
c.push(tbl(startRows, { widths: [3080, 3500, 3500], fills: (ri) => (ri === 7 ? "E8EEF4" : null) }));

c.push(SPACER(120));
c.push(H2("What each day costs: NORTHRIDGE"));
c.push(tbl([
  ["", "DAY ONE", "DAY TWO", "DAY THREE"],
  ["Upkeep", "1 FOOD\n1 WATER", "2 FOOD\n2 WATER", "2 FOOD\n2 WATER"],
  ["Their disaster", "Sick herd: 1 MEDICINE + 2 FOOD + 2 volunteers", "Granary roof: 2 WOOD + 1 TOOLS", "Winter stores: 2 FOOD + every villager names a contribution"],
  ["Optional act", "none", "Travelers: 1 FOOD + 1 WATER gives +1 Health and a FAVOR TOKEN", "Feast: 1 FOOD + 2 COINS gives +2 Health"],
  ["Penalty if unmet", "−2 Health; −1 FOOD each remaining day", "−2 Health; −1 FOOD each remaining day", "−3 Health"],
].map((row, ri) => row.map((cell) => (ri === 1 ? cell.split("\n").map((s) => P(s)) : cell))), { widths: [1900, 2400, 2700, 3080] }));

c.push(SPACER(120));
c.push(H2("What each day costs: STILLWATER"));
c.push(tbl([
  ["", "DAY ONE", "DAY TWO", "DAY THREE"],
  ["Upkeep", "1 FOOD\n1 WATER", "2 FOOD\n2 WATER", "2 FOOD\n2 WATER"],
  ["Their disaster", "Cloudy well: 1 WOOD + 1 TOOLS + 1 WATER + 2 volunteers", "Silted channel: 1 TOOLS + 2 volunteers", "Fever: 2 MEDICINE + 2 WATER"],
  ["Optional act", "none", "Travelers: 1 FOOD + 1 WATER gives +1 Health and a FAVOR TOKEN", "Feast: 1 FOOD + 2 COINS gives +2 Health"],
  ["Penalty if unmet", "−2 Health; Day Two water +1", "−2 Health; Day Three water doubles to 4", "−3 Health"],
].map((row, ri) => row.map((cell) => (ri === 1 ? cell.split("\n").map((s) => P(s)) : cell))), { widths: [1900, 2400, 2700, 3080] }));

c.push(BREAK());
c.push(H2("The Asset Bank: what you hand out, and only when asked"));
c.push(P([I("Every asset grows out of the role that holds it. A Builder knows buildings, a Healer knows medicine, a Farmer knows food. Nobody is carrying something arbitrary.")]));
const bankRows = [["Card", "Village and role", "What the village gets", "Released when"]];
["NORTHRIDGE", "STILLWATER"].forEach((vk) => {
  ROLES.forEach((role) => {
    const bp = BACKPACKS[vk][role.key];
    const ins = INSTRUCTIONS[vk][role.key];
    const label = vk === "NORTHRIDGE" ? "Northridge " : "Stillwater ";
    bankRows.push([bp.id, label + role.title.replace(/&/g, "and"), bp.short, ins.unlock]);
  });
});
c.push(tbl(bankRows, { widths: [700, 2600, 3200, 3580], fills: (ri) => (ri >= 7 ? "FBF7F1" : null) }));

c.push(SPACER(100));
c.push(box([
  P([B("The arithmetic you should know and never say. ", { color: "1F3B57" })]),
  P("Even if a village opens every single backpack, it still cannot finish the three days alone. Northridge ends 2 FOOD short and 2 WATER spare. Stillwater ends 2 WATER short and 2 FOOD spare. They are each holding exactly what the other one is missing, and neither village is told."),
  P("A village that opens no backpacks is short far more than that and has to negotiate hard, or go without the travellers and the feast."),
  P([B("Expected range: "), R("a village that notices everyone and trades well finishes around 13. A village that notices no one finishes around 6 or 7. Both numbers are survivable. Neither is a punishment. They are the debrief.")]),
  P([B("Asset Bank you hold back: "), R(ASSET_BANK + ". Nothing leaves your hand until a backpack opens.")]),
], { fill: "EEF3F8" }));

c.push(SPACER(100));
c.push(H2("Village Health rules"));
HEALTH_RULES.forEach((r) => c.push(bullet(r)));

c.push(BREAK());

// ---------------------------------------------------------------- THE REVEAL
c.push(H1("0:37 · The Reveal  (8 min)"));
c.push(P([I("This is the session. Everything before it was setup. Slow down here, even if you are behind, cut a minute from the Field Guide instead.")]));

c.push(doo("Stop everything. Have both villages turn their chairs to face you. No tokens in hands."));
c.push(say("Before we look at what you built, let's look at who built it."));

c.push(H2("Step one: how everybody was told to act  (3 min)"));
c.push(say("Every single person in this room was given a private instruction about how to behave today. Not one of you was told to be mean to anybody. But you were told things like: share one idea, and if nobody responds, don't offer another one. Or: work quietly, and don't join the conversation unless someone brings you into it. Or: when the group gets stuck, step in and get everyone moving."));
c.push(doo("If the two villages never spoke to each other, add this before you move on: “And there was a whole other village in this valley. Nobody told you that you could not go over there.”"))
c.push(say("Take out your private card. Read block two out loud, the part that says how you act today. Go around your table. Do not explain it. Just read it."));
c.push(doo("Let them react. They will. Laughter, “WAIT, that's why you…”, some genuine indignation. Do not shut it down; this noise is the learning arriving. Give it a full minute."));
c.push(SPACER(60));
c.push(P([B("Then ask one question and let it sit:")]));
c.push(P([R("“Who in your village did you decide something about today, quietly, in your head, that turns out to have been their card and not them?”")], { indent: { left: 260 } }));

c.push(H2("Step two: what everybody was carrying  (4 min)"));
c.push(say("Same card. Go back up to block one. That is what you were carrying around all session while you were doing what block two told you to do."));
c.push(say("Read block one out loud. Just block one."));
c.push(doo("Let the table sit with it for a moment before moving on. Some of these are quiet."));
c.push(SPACER(60));
c.push(say("Now block three, and this is the part I want you to hear. Every person in this room was holding something this village needed. Food. Water. A way to treat the fever. Every single one. Read what you had, and then tell us whether it ever came out."));
c.push(SPACER(60));
c.push(doo("Now use your notes. Name specifics. This is why you kept the tally:"));
c.push(P([R("“Northridge, you were two water short on Day Three. There was a spring behind the clinic the whole time. It needed somebody to ask "), I("how are you"), R(".”")], { indent: { left: 260 } }));
c.push(P([R("“In this village, four people were asked a question today. Two people were not asked anything at all.”")], { indent: { left: 260 } }));

c.push(SPACER(80));
c.push(box([
  P([B("WHO YOU SAW", { size: 24 })], { alignment: H.AlignmentType.CENTER, spacing: { after: 20 } }),
  P([R("↓")], { alignment: H.AlignmentType.CENTER, spacing: { after: 20 } }),
  P([B("WHAT THEY DID", { size: 24 })], { alignment: H.AlignmentType.CENTER, spacing: { after: 20 } }),
  P([R("↓")], { alignment: H.AlignmentType.CENTER, spacing: { after: 20 } }),
  P([B("WHAT YOU COULDN'T SEE", { size: 24 })], { alignment: H.AlignmentType.CENTER }),
], { fill: "EEF3F8" }));

c.push(SPACER(80));
c.push(H2("Step three: the small amount of psychology  (1 min)"));
c.push(say("At your age, belonging matters a lot. You're figuring out who you are, where you fit, what you believe, and who your people are. Sometimes that makes us change ourselves to fit in. Sometimes it makes us quiet. Sometimes it makes us follow. Sometimes it makes us take over. And everyone around you is figuring some of this out too."));
c.push(SPACER(60));
c.push(box([
  P([B("Fitting in:  "), I("Who do I need to be to be accepted here?")]),
  P([B("Belonging:  "), I("Is there room here for me to be myself?")]),
  SPACER(40),
  P([I("Brené Brown")], { alignment: H.AlignmentType.RIGHT }),
], { fill: "F3F0F7", borderColor: "9B8AB5" }));

c.push(SPACER(100));
c.push(box([
  P([B("Land it here and stop talking.", { color: "1F3B57" })]),
  P([B("People don't always tell us when they need room.")]),
  P([B("Sometimes leadership is noticing.")]),
], { fill: "EEF3F8" }));

c.push(BREAK());

// ---------------------------------------------------------------- MAKE ROOM
c.push(H1("Round Two: Make Room  (10 minutes, part of the debrief)"));
c.push(P([I("This is Polly's Round Two. It is not a bonus game, it is the back half of the debrief: the part where students stop describing what went wrong and say what they would do instead. Run it if you have the full hour. If you only have fifty minutes, run beat one on its own, because that is the beat that does the teaching.")]));

c.push(SPACER(100));
c.push(H2("Beat one: what would you change?  (3 min)"));
c.push(P([B("Do this before anybody builds anything."), R(" It is a conversation, not an activity, and it belongs to the debrief.")]));
c.push(say("You know everything now. Every instruction, every private card, everything anybody was carrying around all session. So before we do anything else: go around your table, and every person says one thing you would do differently if we started this over right now. One thing. Be specific. Not “communicate better.”"));
c.push(SPACER(60));
c.push(doo("Go around the whole table. Do not let anyone pass, and do not let the Day Leaders answer for people. If someone says something vague, ask them: “Differently how? What would you actually say?”"));
c.push(SPACER(60));
c.push(P([B("Three follow-ups worth having ready:")]));
c.push(bullet("“Who would you have asked something, and what would you have asked them?”"));
c.push(bullet("“What did you decide about somebody today that turned out to be their card and not them?”"));
c.push(bullet("“What is the thing your village had the whole time and never used?”"));
c.push(SPACER(60));
c.push(box([
  P([B("This beat is the point of Round Two. "), R("Recognising exclusion is easy and a little cheap; students can do it without changing anything about themselves. Saying out loud, in front of the people it affected, what you would do instead is the part that sticks. Protect the time for it even if it eats into the rebuild.")]),
], { fill: "FFF4E0", borderColor: "D9A441" }));

c.push(SPACER(140));
c.push(H2("Beat two: now go do it  (5 min)"));
c.push(say("One more day. You do not start over. Same village, same people, same resources you have left. But now you all know everything, and you all just said what you would change. Go and do that thing."));
c.push(SPACER(60));
c.push(box([
  P([B("MAKE ROOM", { size: 28, color: "1F3B57" })], { alignment: H.AlignmentType.CENTER, spacing: { after: 120 } }),
  P("A hard winter is coming and the village has to decide how it will get through it together."),
  P([B("Every person at this table has to be able to point at the plan and say: “There is something of me in this.”")]),
  SPACER(40),
  P("You do not all have to contribute in the same way."),
  P("You do not have to agree about everything."),
  P("Your village should still have one shared plan."),
], { fill: "E8F2E8", borderColor: "7FA97F" }));
c.push(SPACER(80));
c.push(bullet([B("Day Leader: "), R("the person who has NOT led yet. If everyone has led, the person who was asked the fewest questions.")]));
c.push(bullet("Five minutes to build the plan."));
c.push(bullet([B("Nobody plays their card any more. "), R("Every instruction is off. The quiet ones may speak, the loud ones may hold back, and anybody may hand over what they were holding.")]));

c.push(SPACER(140));
c.push(H2("Beat three: present it  (2 min)"));
c.push(bullet("Two minutes per village."));
c.push(bullet("Every villager says one sentence about the part of the plan that is theirs. Not the Day Leader. Each person, in their own words."));
c.push(bullet([B("Then one question to each village: "), I("“What did you do this time that you did not do the first time?”")]));
c.push(SPACER(80));
c.push(P([B("Close with: "), I("“That took you ten minutes. It took you three days not to.”")]));

c.push(BREAK());

// ---------------------------------------------------------------- CONTINGENCIES
c.push(H1("When it goes sideways"));

const trouble = [
  ["One student takes over the whole village", "Do not correct them mid-play, this is data, and their Hidden Instruction may be telling them to do exactly this. Use the Day Leader rule: they cannot lead twice. At the reveal, ask the table who spoke least and why."],
  ["A student refuses to participate", "Let them hold the role quietly. Their tokens are still theirs and the village still needs them, so the village has to come to them. That is the game working, not failing. If it is genuine distress rather than the card, quietly release them from the card."],
  ["Trading turns into shouting", "Freeze play. “Trades happen at The Crossing, one Day Leader at a time, and you repeat the deal out loud before it counts.” Restart the clock where you stopped it."],
  ["A village hoards and refuses to help anyone", "Let it happen and write it down. Do not rescue them. Day Three will do the teaching, and the accounting will do it in public."],
  ["You are running behind", "Cut Day Three's open play to five minutes. Never cut the reveal. If you must, drop the Field Guide to just the unfinished sentence."],
  ["Nobody unlocks any hidden assets", "This is a real outcome and it is the most powerful version of the reveal. Do not hint. Let them run short, then show them everything that was in the room."],
  ["Both villages finish early and are bored", "Call a joint Village Council at The Crossing: “Both villages have to agree on one plan for sharing water through the winter.” Two Day Leaders, three minutes, one plan."],
  ["A student is upset by their Hidden Backpack", "“That card describes your character, not you. Set it down.” Take the card. Nothing breaks. Check in with them at lunch."],
];
c.push(tbl([["If this happens", "Do this"], ...trouble], { widths: [3200, 6880] }));

c.push(SPACER(140));
c.push(H1("Reset Checklist: Between the Two Sessions"));
c.push(P([I("Five minutes. Two people. If you printed two full card sets, steps 2 and 3 disappear.")]));
c.push(num("Sweep every token off both tables into the reset tray, including tokens still in students' hands and pockets. Announce it before they stand up."));
c.push(num("Re-sort cards into pairs: the public Role Card and the Private Card, matched by the ID in the corner (N1 with N1)."));
c.push(num("Re-stuff envelopes: two cards plus that role's starting tokens. Check the ID in the corner against the cheat sheet."));
c.push(num("Reset both Village Health Boards to 10. Erase the Day Leader names."));
c.push(num("Return both FAVOR TOKENS to the facilitator pile. Re-stock the Asset Bank."));
c.push(num("Fresh Student Handouts, Negotiation Log, and Council Decision Record on each table."));
c.push(num("Put the event cards back in day order, face down."));
c.push(num("Start a clean Observation Sheet. Write the group name at the top before students walk in."));

c.push(SPACER(160));
c.push(RULE());
c.push(P([I("The Village. 2026 Leadership Academy. Service, and the people you did not think to ask.")], { alignment: H.AlignmentType.CENTER }));

build(process.argv[2], c);
