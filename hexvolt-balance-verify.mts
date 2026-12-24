import { getDef } from "./src/buildings.ts";
import { createGame, tick } from "./src/game.ts";
import { expandHex, placeStructure } from "./src/economy.ts";
import { connectWire, solveGrid } from "./src/power.ts";
import { planWave, startWave, waveIntel } from "./src/enemies.ts";
import { hexDist, hexKey, hexNeighbors } from "./src/hex.ts";
import { MAX_WAVES, START_CRYSTAL, START_IRON } from "./src/types.ts";
import type { GameState, Hex } from "./src/types.ts";

const fail: string[] = [];

function check(ok: boolean, message: string): void {
  if (!ok) fail.push(message);
}

function claimPath(state: GameState, target: Hex): boolean {
  const walk = (hex: Hex, guard: Set<string>): boolean => {
    const key = hexKey(hex.q, hex.r);
    if (guard.has(key)) return false;
    guard.add(key);
    const tile = state.tiles.get(key);
    if (!tile) return false;
    if (tile.claimed) return true;
    const open = hexNeighbors(hex).some((n) => state.tiles.get(hexKey(n.q, n.r))?.claimed);
    if (!open) {
      const step = hexNeighbors(hex)
        .filter((n) => state.tiles.get(hexKey(n.q, n.r)))
        .sort((a, b) => hexDist(a, { q: 0, r: 0 }) - hexDist(b, { q: 0, r: 0 }))[0];
      if (!step || !walk(step, guard)) return false;
    }
    return expandHex(state, hex) === null;
  };
  return walk(target, new Set());
}

const state = createGame(4242);
check(state.iron === START_IRON, `start iron ${state.iron} != ${START_IRON}`);
check(state.crystal === START_CRYSTAL, `start crystal ${state.crystal} != ${START_CRYSTAL}`);
check(getDef("pylon").costIron === 11, `pylon cost ${getDef("pylon").costIron}`);
check(getDef("capacitor").costIron === 22 && getDef("capacitor").costCrystal === 2, "capacitor cost");
check(getDef("waterMill").costIron === 26, "mill cost");
check(getDef("extractor").costIron === 24, "extractor cost");
check(MAX_WAVES === 28, `MAX_WAVES ${MAX_WAVES}`);

const wave1 = waveIntel(state);
const wave1Count = wave1.reduce((n, g) => n + g.count, 0);
check(wave1Count >= 8 && wave1Count <= 12, `wave 1 count ${wave1Count}`);

state.wave = 15;
state.phase = "prep";
const wave16 = waveIntel(state);
const wave16Count = wave16.reduce((n, g) => n + g.count, 0);
check(wave16.some((g) => g.kind === "gunship" || g.kind === "leech"), "wave 16 should be a late mixed wave");
check(wave16Count > wave1Count, `wave 16 count ${wave16Count} should exceed wave 1`);

state.wave = 27;
const wave28 = waveIntel(state);
check(wave28.some((g) => g.kind === "boss"), "wave 28 should include a boss");
check(wave28.reduce((n, g) => n + g.count, 0) >= 30, "wave 28 should be a dense finale");

state.wave = 0;
state.phase = "prep";
const ironTiles = [...state.tiles.values()]
  .filter((t) => t.resource === "iron")
  .sort((a, b) => hexDist(a, { q: 0, r: 0 }) - hexDist(b, { q: 0, r: 0 }));
const iron = ironTiles[0];
check(Boolean(iron), "map should have iron");
if (iron) {
  check(claimPath(state, iron), "could not claim opening iron");
  check(placeStructure(state, "extractor", iron) === null, "extractor place failed");
}

const pylonSpot = [...state.tiles.values()].find(
  (t) => t.claimed && !t.structureId && !t.impassable && t.biome !== "ridge" && t.biome !== "hq" && hexDist(t, { q: 0, r: 0 }) === 1,
);
check(Boolean(pylonSpot), "need a claimed neighbor for the first pylon");
if (pylonSpot) check(placeStructure(state, "pylon", pylonSpot) === null, "pylon place failed");

const pulseSpot = [...state.tiles.values()].find(
  (t) => t.claimed && !t.structureId && !t.impassable && t.biome !== "ridge" && t.biome !== "hq",
);
check(Boolean(pulseSpot), "need a claimed neighbor for the first pulse");
if (pulseSpot) check(placeStructure(state, "pulse", pulseSpot) === null, "pulse place failed");

const extractor = [...state.structures.values()].find((s) => s.kind === "extractor");
const pylon = [...state.structures.values()].find((s) => s.kind === "pylon");
const pulse = [...state.structures.values()].find((s) => s.kind === "pulse");
if (pylon) {
  check(connectWire(state, "hq", pylon.id), "HQ should wire to the opening pylon");
  if (extractor) connectWire(state, pylon.id, extractor.id);
  if (pulse) check(connectWire(state, pylon.id, pulse.id), "pylon should feed the opening pulse");
}
solveGrid(state, 0);
check(Boolean(pulse?.powered), "opening pulse should be powered through the pylon");
check(state.iron >= 40, `opening spend left too little iron (${state.iron})`);

const plan = planWave(state, 1);
check(plan.enemies.length > 0, "wave 1 plan empty");
startWave(state);
let steps = 0;
while (state.phase === "combat" && steps < 2400) {
  tick(state, 0.05);
  steps += 1;
}
check(state.phase !== "defeat", "wave 1 with a basic pylon layout should be survivable");
check(state.hqHp > 0, "HQ should survive wave 1");

if (fail.length > 0) {
  console.error(JSON.stringify({ ok: false, fail, iron: state.iron, hqHp: state.hqHp, phase: state.phase, wave: state.wave }, null, 2));
  process.exit(1);
}

console.log(
  JSON.stringify(
    {
      ok: true,
      startIron: START_IRON,
      startCrystal: START_CRYSTAL,
      leftoverIron: state.iron,
      hqHp: state.hqHp,
      phase: state.phase,
      wave: state.wave,
      wave1: wave1,
      wave16: wave16,
      wave28: wave28,
    },
    null,
    2,
  ),
);
