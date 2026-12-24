/** HQ base-tier progression: surplus Watts charge the core across 10 tiers. */

import { hexToPixel } from "./hex";
import { GENERATOR_BUDGET_W, type GameState, type HqTier, type StructureKind, type WireTier } from "./types";

export type { HqTier };

/** Game-scale kJ so surplus Watts fill a tier across several combat waves. */
export const CHARGE_KJ_PER_WATT_SECOND = 0.2;

export const HQ_MAX_TIER: HqTier = 10;

/** Charge required to leave the listed tier. Leveling is meant to span a long run. */
export const HQ_TIER_THRESHOLDS: Record<1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9, number> = {
  1: 14500,
  2: 27000,
  3: 44000,
  4: 68000,
  5: 96000,
  6: 132000,
  7: 176000,
  8: 230000,
  9: 296000,
};

/** Boss core bounties stay well below the next tier threshold. */
export const HQ_BOSS_BOUNTY_KJ: Record<"titan" | "leviathan" | "dreadnought", number> = {
  titan: 480,
  leviathan: 860,
  dreadnought: 1500,
};

export const HQ_GEN_BY_TIER: Record<HqTier, number> = {
  1: GENERATOR_BUDGET_W,
  2: GENERATOR_BUDGET_W,
  3: GENERATOR_BUDGET_W,
  4: GENERATOR_BUDGET_W,
  5: GENERATOR_BUDGET_W,
  6: GENERATOR_BUDGET_W,
  7: GENERATOR_BUDGET_W,
  8: GENERATOR_BUDGET_W,
  9: GENERATOR_BUDGET_W,
  10: GENERATOR_BUDGET_W,
};

export const HQ_HP_BY_TIER: Record<HqTier, number> = {
  1: 140,
  2: 150,
  3: 160,
  4: 172,
  5: 184,
  6: 196,
  7: 208,
  8: 220,
  9: 234,
  10: 248,
};

const KIND_TIER: Record<StructureKind, HqTier> = {
  hq: 1,
  waterMill: 1,
  windTurbine: 1,
  solarArray: 1,
  pylon: 1,
  extractor: 1,
  pulse: 1,
  conveyor: 1,
  tesla: 2,
  capacitor: 2,
  cryo: 3,
  flak: 3,
  mortar: 4,
  geothermal: 5,
  tidal: 5,
  radar: 5,
  emp: 6,
  refinery: 6,
  merger: 6,
  relay: 7,
  beacon: 8,
  transformer: 8,
  fusion: 9,
  railgun: 9,
  prism: 9,
  missile: 9,
  nuclear: 10,
};

const WIRE_TIER_REQ: Record<WireTier, HqTier> = {
  1: 1,
  2: 4,
  3: 8,
};

export const UNLOCKS_AT: Record<2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10, string[]> = {
  2: ["Tesla Coil", "Capacitor"],
  3: ["Cryo Stasis Emitter", "Flak Battery"],
  4: ["HV Wire (1800 W)", "Plasma Mortar", "Turret Path A / Path B"],
  5: ["Geothermal Well", "Tidal Array", "Scanner Array"],
  6: ["EMP Disruptor", "Ore Refinery", "Conveyor Merger"],
  7: ["Overclock Relay"],
  8: ["Superconductor Wire (5200 W)", "Repair Beacon", "Transformer", "Path mastery upgrades"],
  9: ["Fusion Reactor", "Hyper Railgun", "Prism Beam Laser", "Seeker Battery"],
  10: ["Nuclear Core", "Core overcharge", "HQ output 150 W", "Reinforced HQ integrity"],
};

export interface UnlockCard {
  key: string;
  icon: string;
  name: string;
  blurb: string;
}

export const UNLOCK_CARDS: Record<2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10, UnlockCard[]> = {
  2: [
    { key: "tesla", icon: "tesla", name: "Tesla Coil", blurb: "Chain lightning that jumps between nearby enemies." },
    { key: "capacitor", icon: "capacitor", name: "Capacitor", blurb: "Stores surplus joules to ride out a brownout." },
  ],
  3: [
    { key: "cryo", icon: "cryo", name: "Cryo Emitter", blurb: "Freezes enemies caught inside its chill radius." },
    { key: "flak", icon: "flak", name: "Flak Battery", blurb: "Airburst shells that shred drone packs." },
  ],
  4: [
    { key: "wire2", icon: "wire", name: "HV Wire", blurb: "Heavy trunk cable rated for 1800 W." },
    { key: "mortar", icon: "mortar", name: "Plasma Mortar", blurb: "Lobs splash shells into packed enemy groups." },
    { key: "upgrade2", icon: "upgrade", name: "Path Fork", blurb: "Turrets choose Path A or Path B on the first upgrade." },
  ],
  5: [
    { key: "geothermal", icon: "geothermal", name: "Geothermal Well", blurb: "Steam plant that peaks on fissures and highland heat." },
    { key: "tidal", icon: "tidal", name: "Tidal Array", blurb: "River turbines that peak on rapids and pinched channels." },
    { key: "radar", icon: "radar", name: "Scanner Array", blurb: "Pushes fog of war back around its hex." },
  ],
  6: [
    { key: "emp", icon: "emp", name: "EMP Disruptor", blurb: "Shock pulse that strips shields and stuns saboteurs." },
    { key: "refinery", icon: "refinery", name: "Ore Refinery", blurb: "Adjacent extractors yield more ore." },
    { key: "merger", icon: "merger", name: "Conveyor Merger", blurb: "Belt junction that accepts two inputs and sends one output." },
  ],
  7: [{ key: "relay", icon: "relay", name: "Overclock Relay", blurb: "Adjacent turrets fire faster." }],
  8: [
    { key: "wire3", icon: "wire", name: "Superconductor", blurb: "Zero-loss backbone cable rated for 5200 W." },
    { key: "beacon", icon: "beacon", name: "Repair Beacon", blurb: "Repairs nearby structures over time." },
    { key: "upgrade3", icon: "upgrade", name: "Path Mastery", blurb: "The chosen path can take its second evolution." },
    { key: "transformer", icon: "transformer", name: "Transformer", blurb: "Steps standard power up to high voltage for advanced turrets." },
  ],
  9: [
    { key: "fusion", icon: "fusion", name: "Fusion Reactor", blurb: "Reliable 150 W plant that needs six empty neighbor hexes." },
    { key: "railgun", icon: "railgun", name: "Hyper Railgun", blurb: "Long-range lance that punches a firing line." },
    { key: "prism", icon: "prism", name: "Prism Laser", blurb: "Beam turret that forks into nearby targets." },
    { key: "missile", icon: "missile", name: "Seeker Battery", blurb: "Homing missiles for gunships and bosses." },
  ],
  10: [
    { key: "nuclear", icon: "nuclear", name: "Nuclear Core", blurb: "Top-tier 150 W plant that needs six empty neighbor hexes." },
    { key: "hq4", icon: "hq", name: "Core Overcharge", blurb: "HQ keeps a 150 W bus and gains a tougher hull." },
  ],
};

export function newTechKeys(tier: number): string[] {
  if (tier === 2) return ["tesla", "capacitor"];
  if (tier === 3) return ["cryo", "flak"];
  if (tier === 4) return ["wire2", "mortar"];
  if (tier === 5) return ["geothermal", "tidal", "radar"];
  if (tier === 6) return ["emp", "refinery", "merger"];
  if (tier === 7) return ["relay"];
  if (tier === 8) return ["wire3", "beacon", "transformer"];
  if (tier === 9) return ["fusion", "railgun", "prism", "missile"];
  if (tier === 10) return ["nuclear"];
  return [];
}

export function clampHqTier(tier: number): HqTier {
  const n = Math.max(1, Math.min(HQ_MAX_TIER, Math.floor(tier)));
  return n as HqTier;
}

export function hqVisualTier(tier: number): number {
  return Math.min(3, Math.round(((clampHqTier(tier) - 1) * 3) / 9));
}

export function hqGenWatts(tier: number): number {
  return HQ_GEN_BY_TIER[clampHqTier(tier)];
}

export function hqMaxHp(tier: number): number {
  return HQ_HP_BY_TIER[clampHqTier(tier)];
}

export function requiredHqTier(kind: StructureKind): HqTier {
  return KIND_TIER[kind] ?? 1;
}

export function requiredWireHqTier(tier: WireTier): HqTier {
  return WIRE_TIER_REQ[tier];
}

export function kindUnlocked(state: GameState, kind: StructureKind): boolean {
  return state.hqTier >= requiredHqTier(kind);
}

export function wireUnlocked(state: GameState, tier: WireTier): boolean {
  return state.hqTier >= requiredWireHqTier(tier);
}

export function lockLabel(need: number): string {
  return `REQ: HQ TIER ${need}`;
}

export function nextHqThreshold(tier: number): number | null {
  const t = clampHqTier(tier);
  if (t >= HQ_MAX_TIER) return null;
  return HQ_TIER_THRESHOLDS[t as 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9];
}

export function nextHqCost(_tier: number): { iron: number; crystal: number; rare: number } | null {
  return null;
}

export function canAffordHqTier(_state: GameState): boolean {
  return true;
}

export function chargeFill(state: GameState): number {
  const need = nextHqThreshold(state.hqTier);
  if (need === null) return 1;
  return Math.max(0, Math.min(1, state.hqChargeKJ / need));
}

export function formatKJ(n: number): string {
  return Math.max(0, Math.round(n)).toLocaleString("en-US");
}

export function nextUnlockList(tier: number): string[] {
  const t = clampHqTier(tier);
  if (t >= HQ_MAX_TIER) return ["All base tech is online"];
  return UNLOCKS_AT[(t + 1) as 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10];
}

export function structureUpgradeNeed(nextStructureTier: number): HqTier {
  return nextStructureTier >= 2 ? 8 : 4;
}

export function hqSurplusW(state: GameState): number {
  const hq = state.structures.get("hq");
  if (!hq || !hq.powered) return 0;
  if (hq.powerRatio < 0.999) return 0;
  const supply = Math.max(0, hq.netSupplyW || 0);
  const demand = Math.max(0, hq.netDemandW || 0);
  if (demand > supply + 1e-6) return 0;
  return Math.max(0, supply - demand);
}

function spawnTierBurst(state: GameState): void {
  const pix = hexToPixel(0, 0);
  for (let i = 0; i < 28; i++) {
    const a = (Math.PI * 2 * i) / 28;
    state.particles.push({
      x: pix.x,
      y: pix.y,
      vx: Math.cos(a) * (70 + (i % 5) * 18),
      vy: Math.sin(a) * (70 + (i % 5) * 18),
      life: 0.42 + (i % 4) * 0.05,
      maxLife: 0.62,
      size: 2.6,
      color: i % 2 === 0 ? "#7af0ff" : "#fde68a",
      kind: "spark",
      z: 8,
      vz: 42,
    });
  }
  for (const size of [18, 28, 40]) {
    state.particles.push({
      x: pix.x,
      y: pix.y,
      vx: 0,
      vy: 0,
      life: 0.55,
      maxLife: 0.55,
      size,
      color: size > 30 ? "#fde68a" : "#7af0ff",
      kind: "ring",
      z: 1.2,
    });
  }
  state.shake = Math.max(state.shake, 1.15);
}

function applyHqStats(state: GameState): void {
  const hq = state.structures.get("hq");
  const hp = hqMaxHp(state.hqTier);
  const prevMax = state.hqMaxHp;
  state.hqMaxHp = hp;
  state.hqHp = Math.min(hp, state.hqHp + Math.max(0, hp - prevMax));
  if (hq) {
    hq.tier = state.hqTier - 1;
    hq.maxHp = hp;
    hq.hp = Math.min(hp, hq.hp + Math.max(0, hp - prevMax));
    hq.flash = 0.9;
    hq.dropT = 0.46;
  }
}

export function tierUpHq(state: GameState): boolean {
  if (state.hqTier >= HQ_MAX_TIER) return false;
  const need = nextHqThreshold(state.hqTier);
  if (need === null || state.hqChargeKJ + 1e-6 < need) return false;
  state.hqChargeKJ = Math.max(0, state.hqChargeKJ - need);
  state.hqTier = clampHqTier(state.hqTier + 1);
  applyHqStats(state);
  const tier = state.hqTier;
  if (!Array.isArray(state.pendingUnlocks)) state.pendingUnlocks = [];
  state.pendingUnlocks.push(tier);
  if (!Array.isArray(state.newTech)) state.newTech = [];
  for (const key of newTechKeys(tier)) {
    if (!state.newTech.includes(key)) state.newTech.push(key);
  }
  state.toast = "";
  state.toastT = 0;
  if (!Array.isArray(state.sfx)) state.sfx = [];
  state.sfx.push("basetier");
  state.sfx.push("chime");
  spawnTierBurst(state);
  return true;
}

export function addHqCharge(state: GameState, kj: number): void {
  if (state.hqTier >= HQ_MAX_TIER) {
    state.hqChargeKJ = 0;
    return;
  }
  state.hqChargeKJ = Math.max(0, state.hqChargeKJ + kj);
  while (tierUpHq(state)) {
    /* carry leftover charge into the next tier */
  }
}

export function tickHqCharge(state: GameState, dt: number): void {
  if (dt <= 0 || state.phase === "victory" || state.phase === "defeat") {
    state.hqChargeRateW = 0;
    return;
  }
  const surplus = hqSurplusW(state);
  state.hqChargeRateW = surplus;
  if (surplus > 0) addHqCharge(state, surplus * dt * CHARGE_KJ_PER_WATT_SECOND);
  else while (tierUpHq(state)) {
    /* charge may already be full */
  }
}

export function forceHqTier(state: GameState, tier: number): void {
  const next = clampHqTier(tier);
  while (state.hqTier < next) {
    const need = nextHqThreshold(state.hqTier);
    if (need === null) break;
    state.hqChargeKJ = need;
    if (!tierUpHq(state)) break;
  }
  state.hqChargeKJ = 0;
  state.hqChargeRateW = 0;
}

export const HQ_TIER_ROMAN = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"] as const;
