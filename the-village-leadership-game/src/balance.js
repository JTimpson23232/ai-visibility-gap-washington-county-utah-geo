// Balance check. Confirms each village is short exactly what the other has
// spare, so the mandatory inter-village trade is real and symmetric.
const { ROLES } = require("./content");

const parseStart = (s) => {
  const out = { F: 0, W: 0, WD: 0, M: 0, T: 0, C: 0 };
  const map = { FOOD: "F", WATER: "W", WOOD: "WD", MEDICINE: "M", TOOLS: "T", COIN: "C", COINS: "C" };
  s.split("•").forEach((part) => {
    const m = part.trim().match(/^(\d+)\s+([A-Z]+)$/);
    if (m) out[map[m[2]]] += Number(m[1]);
  });
  return out;
};

function base(village) {
  const t = { F: 0, W: 0, WD: 0, M: 0, T: 0, C: 0 };
  ROLES.forEach((r) => {
    const s = parseStart(r.start[village]);
    for (const k in t) t[k] += s[k];
  });
  return t;
}

// assets released only when a backpack is opened
const ASSETS = {
  NORTHRIDGE: { F: 4, W: 2, C: 2 },   // N1 +2F, N6 +2F, N2 +2W, N5 +2C
  STILLWATER: { F: 2, W: 4, C: 2 },   // S6 +2F, S2 +4W, S5 +2C
};

// cost of everything, with every asset unlocked (cheapest possible run)
const COSTS_ALL_UNLOCKED = {
  NORTHRIDGE: {
    F: 1 + 2 + 2   // upkeep d1,d2,d3
       + 1         // herd, 2 FOOD less 1 for the poultice (N4)
       + 2         // winter stores
       + 1         // travelers
       + 1,        // feast
    W: 1 + 2 + 2 + 1,          // upkeep + travelers
    WD: 1,                     // granary roof, 2 less 1 for N3
    T: 1,                      // granary roof
    M: 1,                      // herd
    C: 2,                      // feast
  },
  STILLWATER: {
    F: 1 + 2 + 1   // upkeep d1,d2, and d3 reduced by S1
       + 1         // travelers
       + 1,        // feast
    W: 1 + 2 + 2   // upkeep
       + 1         // well flush
       + 1         // travelers
       + 2,        // fever
    WD: 1,                     // well
    T: 1,                      // well; channel free via S3
    M: 1,                      // fever, 1 not 2 via S4
    C: 2,                      // feast
  },
};

const NAMES = { F: "FOOD", W: "WATER", WD: "WOOD", M: "MEDICINE", T: "TOOLS", C: "COINS" };
const summary = {};

for (const v of ["NORTHRIDGE", "STILLWATER"]) {
  const b = base(v), a = ASSETS[v], c = COSTS_ALL_UNLOCKED[v];
  console.log(`\n=== ${v} (6 roles, every backpack opened) ===`);
  summary[v] = {};
  for (const k of ["F", "W", "WD", "M", "T", "C"]) {
    const have = b[k] + (a[k] || 0);
    const need = c[k] || 0;
    const net = have - need;
    summary[v][k] = net;
    const flag = net < 0 ? `SHORT ${-net}` : net === 0 ? "exact" : `spare ${net}`;
    console.log(`  ${NAMES[k].padEnd(9)} base ${String(b[k]).padStart(2)} + assets ${String(a[k] || 0).padStart(2)} = ${String(have).padStart(2)}   need ${String(need).padStart(2)}   ${flag}`);
  }
}

console.log("\n=== The forced trade ===");
for (const [k, label] of [["F", "FOOD"], ["W", "WATER"]]) {
  const n = summary.NORTHRIDGE[k], s = summary.STILLWATER[k];
  const ok = (n < 0 && s >= -n) || (s < 0 && n >= -s) || (n >= 0 && s >= 0);
  console.log(`  ${label.padEnd(6)} Northridge ${n >= 0 ? "+" : ""}${n}   Stillwater ${s >= 0 ? "+" : ""}${s}   ${ok ? "covered by trade" : "!! NOT COVERABLE"}`);
}

const nF = summary.NORTHRIDGE.F, sF = summary.STILLWATER.F;
const nW = summary.NORTHRIDGE.W, sW = summary.STILLWATER.W;
console.log(`\n  Northridge needs ${-nF} FOOD, Stillwater has ${sF} spare  ->  ${-nF === sF ? "EXACT MATCH" : "mismatch"}`);
console.log(`  Stillwater needs ${-sW} WATER, Northridge has ${nW} spare  ->  ${-sW === nW ? "EXACT MATCH" : "mismatch"}`);

console.log("\n=== Asset Bank the facilitator must hold ===");
const bank = { F: 0, W: 0, C: 0 };
for (const v of ["NORTHRIDGE", "STILLWATER"]) for (const k in ASSETS[v]) bank[k] += ASSETS[v][k];
console.log(`  ${bank.F} FOOD, ${bank.W} WATER, ${bank.C} COINS`);
