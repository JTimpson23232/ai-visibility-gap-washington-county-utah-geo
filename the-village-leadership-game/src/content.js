// Shared game content: roles, backpacks, instructions, events, numbers.
// Every hidden asset is tied to the role that holds it, and each village faces
// its own disaster each day so the two villages never mirror each other.

const VILLAGES = {
  NORTHRIDGE: {
    name: "NORTHRIDGE",
    tag: "The High Country",
    land: "Springs run cold and steady out of the rock. The growing season is short and the soil is thin.",
    short: "Water-rich, food-poor. Every disaster here costs food.",
    color: "1F3B57",
    fill: "E4ECF3",
  },
  STILLWATER: {
    name: "STILLWATER",
    tag: "The Valley Floor",
    land: "The bottomland is black and rich and grows anything. The river has been running low for three seasons.",
    short: "Food-rich, water-poor. Every disaster here costs water.",
    color: "5A3E1B",
    fill: "F5EFE4",
  },
};

const ROLES = [
  {
    key: "FARMERS",
    title: "FARMERS & FOOD KEEPERS",
    seen: "People see you as someone who gets things done without being asked.",
    responsibilities: ["Feed the village.", "Maintain food production.", "Protect seed and growing supplies."],
    situation: "You produce the most food, but you depend heavily on WATER and TOOLS. If you lose access to water, your production drops.",
    needs: "WATER, TOOLS",
    mission: "Make sure the village has enough food at the end of every day.",
    start: { NORTHRIDGE: "2 FOOD  •  1 WOOD  •  1 COIN", STILLWATER: "4 FOOD  •  1 WOOD  •  1 COIN" },
  },
  {
    key: "WATER",
    title: "WATER KEEPERS",
    seen: "People see you as careful and responsible with something everyone needs.",
    responsibilities: ["Protect wells and water systems.", "Distribute water fairly.", "Repair leaks and contamination problems."],
    situation: "Your group controls the most important survival resource. You are powerful, but if you hold water back, the whole village suffers.",
    needs: "WOOD, TOOLS",
    mission: "Keep enough water available for the village to survive each day.",
    start: { NORTHRIDGE: "5 WATER  •  1 WOOD  •  1 COIN", STILLWATER: "2 WATER  •  1 WOOD  •  1 COIN" },
  },
  {
    key: "BUILDERS",
    title: "BUILDERS & ENGINEERS",
    seen: "People see you as someone who can turn an idea into something real.",
    responsibilities: ["Repair homes and public buildings.", "Build emergency structures.", "Maintain tools and infrastructure."],
    situation: "You can solve physical problems better than anyone, but you need WOOD and FOOD to keep your crews working.",
    needs: "WOOD, FOOD",
    mission: "Complete every repair the village needs before the day ends.",
    start: { NORTHRIDGE: "2 WOOD  •  2 TOOLS  •  1 COIN", STILLWATER: "2 WOOD  •  2 TOOLS  •  1 COIN" },
  },
  {
    key: "HEALERS",
    title: "HEALERS & CAREGIVERS",
    seen: "People see you as the person who notices when something is wrong.",
    responsibilities: ["Treat illness and injuries.", "Protect vulnerable villagers.", "Advise the village on health risks."],
    situation: "You have limited medicine. You can help others, but doing so reduces your own supply.",
    needs: "MEDICINE, WATER, FOOD",
    mission: "Be ready to respond to at least one health emergency.",
    start: { NORTHRIDGE: "2 MEDICINE  •  1 WATER  •  1 COIN", STILLWATER: "2 MEDICINE  •  1 WATER  •  1 COIN" },
  },
  {
    key: "TRADERS",
    title: "TRADERS & TRANSPORTERS",
    seen: "People see you as someone who can talk to anyone.",
    responsibilities: ["Move resources between villagers.", "Find creative deals when resources are scarce.", "Notice what your village cannot get on its own."],
    situation: "You are the best negotiator here, but you produce none of the things people actually need to survive.",
    needs: "FOOD, WATER, WOOD",
    mission: "Arrange at least two trades that leave your village better off than it was.",
    start: { NORTHRIDGE: "2 COINS  •  1 FOOD  •  1 TOOLS", STILLWATER: "2 COINS  •  1 FOOD  •  1 TOOLS" },
  },
  {
    key: "TEACHERS",
    title: "TEACHERS & COMMUNITY KEEPERS",
    seen: "People see you as someone who remembers how things are supposed to work.",
    responsibilities: ["Keep records and information moving.", "Organize community meetings.", "Help resolve disagreements.", "Protect traditions and morale."],
    situation: "You have fewer physical resources than anyone, but you can help people coordinate. You may call one extra Village Council on any day, even if you are not the Day Leader.",
    needs: "FOOD, WATER",
    mission: "Help the village reach at least one agreement that benefits more than one person.",
    start: { NORTHRIDGE: "1 FOOD  •  1 MEDICINE  •  2 COINS", STILLWATER: "1 FOOD  •  1 MEDICINE  •  2 COINS" },
  },
];

// Hidden Backpacks: internal experience + a hidden asset that grows out of the
// role itself. A Builder holds building knowledge, a Healer holds medicine, a
// Farmer holds food. Never an arbitrary object.
const BACKPACKS = {
  NORTHRIDGE: {
    FARMERS: {
      id: "N1",
      carry: "You have been working harder than anyone has noticed. You are not angry about it. You are just tired of being the person everyone assumes is fine.",
      asset: "You always hold a little seed grain back, the way your family always has. Nobody asked you to and nobody knows. +2 FOOD.",
      short: "+2 FOOD (seed grain held back)",
    },
    WATER: {
      id: "N2",
      carry: "You are worried that if anything goes wrong with the water, people will decide it was your fault. It would not actually be your fault. You feel it anyway.",
      asset: "There is a spring on the north slope that runs even when the well does not, and you are the only one who has kept the channel clear. +2 WATER.",
      short: "+2 WATER (the north slope spring)",
    },
    BUILDERS: {
      id: "N3",
      carry: "You have an idea you think is good, but you are fairly sure everyone will find it boring.",
      asset: "You have been up on that granary roof more than anyone and you know exactly where it is weakest. A repair you help direct costs 1 LESS WOOD.",
      short: "Granary repair costs 1 less WOOD",
    },
    HEALERS: {
      id: "N4",
      carry: "You had a rough morning. You are not upset with anyone here. You just do not have much energy today.",
      asset: "You know the poultice for a sick herd, because you watched it done when you were small. Nursing the animals costs 1 LESS FOOD.",
      short: "The herd costs 1 less FOOD",
    },
    TRADERS: {
      id: "N5",
      carry: "Being included by this group matters to you more than you would ever want anyone to know.",
      asset: "You have a standing arrangement with the other village. Once per day you may ask them for one resource and they must give you a real answer, not a brush-off. You also have +2 COINS you never mentioned.",
      short: "+2 COINS and one guaranteed answer per day",
    },
    TEACHERS: {
      id: "N6",
      carry: "You feel completely comfortable here, and you have not really stopped to think about whether everyone else does.",
      asset: "There is a root cellar under the old schoolhouse that the village has forgotten about. You know because you keep the records. +2 FOOD.",
      short: "+2 FOOD (the forgotten root cellar)",
    },
  },
  STILLWATER: {
    FARMERS: {
      id: "S1",
      carry: "You are used to being the one who handles things. Lately you have started wondering whether anyone would notice if you stopped.",
      asset: "You know how to stretch seed grain through a hard season. On Day Three, your village's FOOD upkeep is 1 LOWER.",
      short: "Day Three FOOD upkeep 1 lower",
    },
    WATER: {
      id: "S2",
      carry: "You are worried that if you say out loud how little water you actually have, people will panic, or decide it is your fault.",
      asset: "A rain barrel behind your house, and the old stone cistern under the chapel that you have quietly kept sealed and clean all season. +4 WATER.",
      short: "+4 WATER (rain barrel and chapel cistern)",
    },
    BUILDERS: {
      id: "S3",
      carry: "You would rather work quietly on something useful than talk in front of a group.",
      asset: "You know exactly where the river silts up and how to cut the channel so it drains. Clearing the channel needs NO TOOLS.",
      short: "River channel needs no TOOLS",
    },
    HEALERS: {
      id: "S4",
      carry: "You keep track of how everyone else is doing. Nobody has asked how you are.",
      asset: "You have been drying willow bark since midsummer and never mentioned it. If fever comes, you can treat it with 1 MEDICINE instead of 2.",
      short: "Fever costs 1 MEDICINE instead of 2",
    },
    TRADERS: {
      id: "S5",
      carry: "You talk easily, and you have started to suspect that people listen to you more than they listen to better ideas in the room.",
      asset: "You have a standing arrangement with the other village. Once per day you may ask them for one resource and they must give you a real answer. You also have +2 COINS you never mentioned.",
      short: "+2 COINS and one guaranteed answer per day",
    },
    TEACHERS: {
      id: "S6",
      carry: "You have an idea you really like, but you are worried everyone will think it is unnecessary.",
      asset: "The school cellar still holds the stores from the harvest festival. Nobody has thought to look. +2 FOOD.",
      short: "+2 FOOD (the harvest festival stores)",
    },
  },
};

const INSTRUCTIONS = {
  NORTHRIDGE: {
    FARMERS: { id: "N1", act: "Keep working. Do not ask anyone for help, and do not mention that you are tired.", unlock: "Someone asks your opinion about how the village will eat, or asks how you are doing." },
    WATER: { id: "N2", act: "Answer honestly if you are asked about the water, but do not volunteer solutions. Wait to be asked.", unlock: "Someone asks you what you would do, or offers to help you." },
    BUILDERS: { id: "N3", act: "Share one idea. If no one responds to it, do not offer another one unless somebody asks you.", unlock: "Someone asks you directly for an idea or a suggestion." },
    HEALERS: { id: "N4", act: "Stay in the conversation, but at low energy. Do not start conversations. Answer if you are spoken to.", unlock: "Someone asks how you are, or asks what you need." },
    TRADERS: { id: "N5", act: "Talk easily with everyone. You may speak for the village whenever the group lets you.", unlock: "Someone in your own village asks you what you are actually able to do." },
    TEACHERS: { id: "N6", act: "When the village gets stuck, step in and get everyone moving again.", unlock: "Someone asks you a question about the village's history, or asks you what you think." },
  },
  STILLWATER: {
    FARMERS: { id: "S1", act: "Take on tasks without being asked. Do not hand work to anyone else.", unlock: "Someone asks you what you would do about food, or thanks you for something specific." },
    WATER: { id: "S2", act: "If someone asks about your supply in front of the whole group, say only that you are “managing.” Give the true number only in a one-to-one conversation.", unlock: "Someone asks you a direct question one-to-one, or tells you the truth about their own supply first." },
    BUILDERS: { id: "S3", act: "Work quietly on something useful. Do not join the main conversation unless someone brings you into it.", unlock: "Someone brings you into the conversation by name." },
    HEALERS: { id: "S4", act: "Notice how others are doing and check on at least two people. Do not talk about yourself.", unlock: "Someone asks how you are, or asks what you have been carrying." },
    TRADERS: { id: "S5", act: "Listen to what everyone else likes before sharing your own ideas. Try to make your ideas fit theirs.", unlock: "You have asked one person who has not spoken yet what they think." },
    TEACHERS: { id: "S6", act: "You have an idea you like. Mention it once, quietly, and then let it go.", unlock: "Someone asks you what you think, or asks whether the village has anything left." },
  },
};

// Each village faces its own disaster each day. Northridge's disasters drain
// FOOD, which Northridge is poor in. Stillwater's drain WATER, which Stillwater
// is poor in. Each village has a surplus of exactly what the other one is
// missing, and neither is told.
const EVENTS = {
  NORTHRIDGE: [
    {
      day: "DAY ONE",
      title: "THE HERD SICKENS",
      lead: "Healers & Caregivers",
      read: "Your goats went off their feed in the night and they are standing in the pen with their heads down. They are not dying yet. But if nobody sits up with them and gets food into them, they will not give milk again this season, and this village does not have the food to lose them.",
      must: [
        "NURSE THE HERD: 1 MEDICINE + 2 FOOD, and two villagers in different roles who each say out loud, “I will sit up with them.”",
        "Exception: if someone in your village knows the poultice, the herd costs 1 LESS FOOD.",
      ],
      upkeep: "1 FOOD  +  1 WATER",
      fail: "Herd untreated: minus 2 Health, and you lose 1 FOOD at the end of every remaining day.",
      pressure: "This costs food, and food is the one thing this village does not have. Does anyone think to ask the valley?",
      watch: "Who volunteers to sit up with the animals? Does anyone count the food cost out loud before agreeing? Who thinks of Stillwater?",
      rubric: "Collaboration • Communication • Decision-making",
    },
    {
      day: "DAY TWO",
      title: "THE STORM TAKES THE GRANARY ROOF",
      lead: "Builders & Engineers",
      read: "A storm came through in the night and took half the granary roof with it. What grain you have is sitting open to the sky, and it will spoil within a day. And while you are standing there looking at it, a family from Stillwater walks up to your edge. Their river is failing. They are asking for water and a meal.",
      must: [
        "REPAIR THE ROOF: 2 WOOD + 1 TOOLS, and FOUR pairs of hands. Four people must say out loud, “I am on the roof.” (1 WOOD if someone who knows the weak corner helps direct the work.)",
        "THE TRAVELERS (a choice): feed and water them, 1 FOOD + 1 WATER, and they stay and work. They count as TWO of the four pairs of hands. Turn them away and your own village supplies all four.",
      ],
      upkeep: "2 FOOD  +  2 WATER",
      fail: "Roof unrepaired: minus 2 Health, and you lose 1 FOOD at the end of every remaining day.",
      reward: "Take the travelers in: they work the roof as two of your four, you gain +1 Health, and they leave you a FAVOR TOKEN. Turn them away: no immediate penalty, and you find four pairs of hands yourself.",
      pressure: "You are short of food and they are asking for food. And they are also four hands short of what you need. What do you owe people who are not yours, and what do they turn out to be worth?",
      watch: "Who argues for the travellers, and on what grounds? Does anyone work out that taking them in is cheaper than turning them away? Who volunteers for the roof, and who never gets asked?",
      rubric: "Negotiation • Decision-making • Ethical leadership",
    },
    {
      day: "DAY THREE",
      title: "WINTER COMES EARLY",
      lead: "Farmers & Food Keepers",
      read: "The first hard frost came three weeks before anyone expected it. Whatever is not in the stores tonight is not going in. Up here that is the difference between a hard winter and a hungry one.",
      must: [
        "LAY IN THE STORES: 2 FOOD into the winter stores.",
        "Every villager must name one thing they will contribute to getting through the winter, out loud, before the Day Leader closes the day.",
        "THE FEAST (a choice): 1 FOOD + 2 COINS, or skip it.",
      ],
      upkeep: "2 FOOD  +  2 WATER",
      fail: "Stores not laid in: minus 3 Health.",
      reward: "Hold the feast: +2 Health.",
      pressure: "Is leadership only about survival? This morning Deloss asked what it means to bring joy to leadership. Decide.",
      watch: "Who gets left out of the go-around? Who argues for the feast, and is it dismissed as frivolous? Who is still holding something they never offered?",
      rubric: "Decision-making • Ethical leadership • Collaboration",
    },
  ],
  STILLWATER: [
    {
      day: "DAY ONE",
      title: "THE WELL RUNS CLOUDY",
      lead: "Water Keepers",
      read: "Overnight, the main well turned cloudy. It is not poison, but nobody will drink from it until it has been cleaned and flushed, and flushing it costs water you do not really have. Your Water Keeper did nothing wrong.",
      must: [
        "CLEAN AND FLUSH THE WELL: 1 WOOD + 1 TOOLS + 1 WATER, and two villagers in different roles who each say out loud, “I will help.”",
      ],
      upkeep: "1 FOOD  +  1 WATER",
      fail: "Well not cleaned: minus 2 Health, and Day Two's WATER upkeep goes up by 1.",
      pressure: "The person standing closest to a problem is not always the person who caused it. Does your village organize, or look for someone to blame?",
      watch: "Who volunteers labor without being asked? Does anyone turn on the Water Keeper? Who asks the Water Keeper a question instead of an accusation?",
      rubric: "Collaboration • Communication • Listening",
    },
    {
      day: "DAY TWO",
      title: "THE RIVER SILTS UP",
      lead: "Builders & Engineers",
      read: "The river has been dropping for three seasons and this morning the intake channel is more mud than water. If it is not cut open again, every bucket in this village gets harder to fill. And while you are standing in the mud, a family from Northridge walks up to your edge. Their granary is open to the sky. They are asking for food.",
      must: [
        "CLEAR THE CHANNEL: 1 TOOLS, and FOUR pairs of hands. Four people must say out loud, “I am in the channel.” (No TOOLS needed if someone knows where the silt collects.)",
        "THE TRAVELERS (a choice): feed and water them, 1 FOOD + 1 WATER, and they stay and dig. They count as TWO of the four pairs of hands. Turn them away and your own village supplies all four.",
      ],
      upkeep: "2 FOOD  +  2 WATER",
      fail: "Channel not cleared: minus 2 Health, and Day Three's WATER upkeep doubles to 4.",
      reward: "Take the travelers in: they dig as two of your four, you gain +1 Health, and they leave you a FAVOR TOKEN. Turn them away: no immediate penalty, and you find four pairs of hands yourself.",
      pressure: "You are short of water and they are asking for water. And they are also four hands short of what you need. What do you owe people who are not yours, and what do they turn out to be worth?",
      watch: "Who argues for the travellers, and on what grounds? Does anyone work out that taking them in is cheaper than turning them away? Who volunteers to dig, and who never gets asked?",
      rubric: "Negotiation • Decision-making • Ethical leadership",
    },
    {
      day: "DAY THREE",
      title: "THE FEVER",
      lead: "Healers & Caregivers",
      read: "Three villagers have come down with fever. They will recover with care, and care means clean water and medicine, both of which are thin. Without it, they will not work again this season. And it is the last night before winter, the night this village has always held its feast.",
      must: [
        "TREAT THE FEVER: 2 MEDICINE + 2 WATER. (1 MEDICINE if someone has been drying willow bark.)",
        "THE FEAST (a choice): 1 FOOD + 2 COINS, or skip it.",
      ],
      upkeep: "2 FOOD  +  2 WATER   (1 FOOD less if someone knows how to stretch the seed grain.)",
      fail: "Fever untreated: minus 3 Health.",
      reward: "Hold the feast: +2 Health.",
      pressure: "Is leadership only about survival? This morning Deloss asked what it means to bring joy to leadership. Decide.",
      watch: "Who remembers the people who are sick? Who argues for the feast, and is it dismissed as frivolous? Who is included in the feast, and who is not mentioned?",
      rubric: "Decision-making • Ethical leadership • Collaboration",
    },
  ],
};

const HEALTH_RULES = [
  "Every village starts at 10 Health.",
  "At the end of each Day, the Day Leader hands the facilitator the tokens for that day's upkeep and its own disaster.",
  "Each required resource the village cannot pay: minus 2 Health.",
  "Each disaster left unresolved: see that village's event card (minus 2 or minus 3 Health).",
  "Each generous or joyful act completed: +1 or +2 Health as noted.",
  "Health cannot go below 0 or above 15.",
  "The two villages face different disasters and are scored the same way. They are NOT competing with each other. Each village is trying to stay healthy.",
];

// What the facilitator must hold back and release only when a backpack opens.
const ASSET_BANK = "6 FOOD, 6 WATER, 4 COINS";

// Trading between the two villages is never announced. It is not a rule we give
// them; it is a thing they are allowed to discover. Facilitators allude and never
// state. The Traders' private card is the intended way in.
const TRADE_SECRET = [
  "Never say the words “you can trade with the other village.” Not in the briefing, not mid-play, not when a village is desperate.",
  "Set up The Crossing, the open space between the two tables, and do not explain what it is for. If a student walks over, let them.",
  "The line you may repeat as often as you like: “They are the only other people in this valley.” That is an allusion. Leave it there.",
  "The Traders' private card carries a standing arrangement with the other village. That is the intended door in. If the Traders never open their card, the village has to find the door some other way.",
  "If neither village has crossed by the back half of Day Two, allude once more and no harder: “Northridge is having a completely different kind of week.” Then stop.",
  "If a village asks you point blank whether they are allowed to talk to the other village, answer with a question: “Is anything stopping you?”",
  "At the reveal, this is worth naming out loud. Nobody told them they could not. They just never asked.",
];

// Verified by balance.js: with every backpack opened, Northridge is short
// exactly 2 FOOD and Stillwater short exactly 2 WATER, and each has exactly
// that much of the other's shortfall spare. Neither village can finish alone.
const TRADE_NOTE = "Northridge ends 2 FOOD short and 2 WATER spare. Stillwater ends 2 WATER short and 2 FOOD spare. Neither village is told.";

module.exports = { VILLAGES, ROLES, BACKPACKS, INSTRUCTIONS, EVENTS, HEALTH_RULES, ASSET_BANK, TRADE_NOTE, TRADE_SECRET };
