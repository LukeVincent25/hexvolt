/** HQ base-tier progression: surplus wave Watts charge the core. */

import { hexToPixel } from "./hex";
import type { GameState, StructureKind, WireTier } from "./types";

export type HqTier = 1 | 2 | 3 | 4;

/** Game-scale kJ so surplus Watts fill a tier across a few combat waves. */
export const CHARGE_KJ_PER_WATT_SECOND = 0.2;

export const HQ_TIER_THRESHOLDS: Record<1 | 2 | 3, number> = {
  1: 14000,
  2: 56000,
  3: 224000,
};

/** Iron, crystal, and rare spent when the core finishes a tier. */
export const HQ_TIER_COSTS: Record<2 | 3 | 4, { iron: number; crystal: number; rare: number }> = {
  2: { iron: 220, crystal: 16, rare: 0 },
  3: { iron: 780, crystal: 64, rare: 10 },
  4: { iron: 2200, crystal: 180, rare: 36 },
};

/** Boss core bounties stay well below the next exponential tier threshold. */
export const HQ_BOSS_BOUNTY_KJ: Record<"titan" | "leviathan" | "dreadnought", number> = {
  titan: 420,
  leviathan: 780,
  dreadnought: 1400,
};

export const HQ_GEN_BY_TIER: Record<HqTier, number> = {
  1: 300,
  2: 360,
  3: 440,
  4: 540,
};

export const HQ_HP_BY_TIER: Record<HqTier, number> = {
  1: 140,
  2: 165,
  3: 195,
  4: 230,
};

const KIND_TIER: Record<StructureKind, HqTier> = {
  hq: 1,
  waterMill: 1,
  windTurbine: 1,
  solarArray: 1,
  pylon: 1,
  extractor: 1,
  pulse: 1,
  tesla: 1,
  capacitor: 2,
  mortar: 2,
  cryo: 2,
  fusion: 3,
  railgun: 3,
  prism: 3,
  geothermal: 2,
  tidal: 2,
  nuclear: 4,
  relay: 2,
  radar: 2,
  refinery: 2,
  beacon: 2,
  emp: 2,
  flak: 2,
  missile: 3,
};

const WIRE_TIER_REQ: Record<WireTier, HqTier> = {
  1: 1,
  2: 2,
  3: 3,
};

export const UNLOCKS_AT: Record<2 | 3 | 4, string[]> = {
  2: [
    "HV Wire (1800 W)",
    "Capacitor",
    "Plasma Mortar",
    "Cryo Stasis Emitter",
    "Geothermal Well",
    "Tidal Array",
    "EMP Disruptor",
    "Flak Battery",
    "Overclock Relay",
    "Scanner Array",
    "Ore Refinery",
    "Repair Beacon",
    "Turret Path A / Path B",
  ],
  3: [
    "Superconductor Wire (5200 W)",
    "Fusion Reactor",
    "Hyper Railgun",
    "Prism Beam Laser",
    "Seeker Battery",
    "Path mastery upgrades",
  ],
  4: ["Nuclear Core", "Core overcharge", "HQ output 540 W", "Reinforced HQ integrity"],
};

export interface UnlockCard {
  key: string;
  icon: string;
  name: string;
  blurb: string;
}

export const UNLOCK_CARDS: Record<2 | 3 | 4, UnlockCard[]> = {
  2: [
    { key: "wire2", icon: "wire", name: "HV Wire", blurb: "Heavy trunk cable rated for 1800 W." },
    { key: "capacitor", icon: "capacitor", name: "Capacitor", blurb: "Stores surplus joules to ride out a brownout." },
    { key: "mortar", icon: "mortar", name: "Plasma Mortar", blurb: "Lobs splash shells into packed enemy groups." },
    { key: "cryo", icon: "cryo", name: "Cryo Emitter", blurb: "Freezes enemies caught inside its chill radius." },
    { key: "geothermal", icon: "geothermal", name: "Geothermal Well", blurb: "Steam plant that peaks on fissures and highland heat." },
    { key: "tidal", icon: "tidal", name: "Tidal Array", blurb: "River turbines that peak on rapids and pinched channels." },
    { key: "emp", icon: "emp", name: "EMP Disruptor", blurb: "Shock pulse that strips shields and stuns saboteurs." },
    { key: "flak", icon: "flak", name: "Flak Battery", blurb: "Airburst shells that shred drone packs." },
    { key: "relay", icon: "relay", name: "Overclock Relay", blurb: "Adjacent turrets fire faster." },
    { key: "radar", icon: "radar", name: "Scanner Array", blurb: "Pushes fog of war back around its hex." },
    { key: "refinery", icon: "refinery", name: "Ore Refinery", blurb: "Adjacent extractors yield more ore." },
    { key: "beacon", icon: "beacon", name: "Repair Beacon", blurb: "Repairs nearby structures over time." },
    { key: "upgrade2", icon: "upgrade", name: "Path Fork", blurb: "Turrets choose Path A or Path B on the first upgrade." },
  ],
  3: [
    { key: "wire3", icon: "wire", name: "Superconductor", blurb: "Zero-loss backbone cable rated for 5200 W." },
    { key: "fusion", icon: "fusion", name: "Fusion Reactor", blurb: "High-output plant that needs six empty neighbor hexes." },
    { key: "railgun", icon: "railgun", name: "Hyper Railgun", blurb: "Long-range lance that punches a firing line." },
    { key: "prism", icon: "prism", name: "Prism Laser", blurb: "Beam turret that forks into nearby targets." },
    { key: "missile", icon: "missile", name: "Seeker Battery", blurb: "Homing missiles for gunships and bosses." },
    { key: "upgrade3", icon: "upgrade", name: "Path Mastery", blurb: "The chosen path can take its second evolution." },
  ],
  4: [
    { key: "nuclear", icon: "nuclear", name: "Nuclear Core", blurb: "Top-tier plant that needs six empty neighbor hexes." },
    { key: "hq4", icon: "hq", name: "Core Overcharge", blurb: "HQ output climbs to 540 W with a tougher hull." },
  ],
};

export function newTechKeys(tier: 2 | 3 | 4): string[] {
  if (tier === 2) return ["wire2", "capacitor", "mortar", "cryo", "geothermal", "tidal", "emp", "flak", "relay", "radar", "refinery", "beacon"];
  if (tier === 3) return ["wire3", "fusion", "railgun", "prism", "missile"];
  return ["nuclear"];
}

export function clampHqTier(tier: number): HqTier {
  if (tier >= 4) return 4;
  if (tier >= 3) return 3;
  if (tier >= 2) return 2;
  return 1;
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
  if (t === 1 || t === 2 || t === 3) return HQ_TIER_THRESHOLDS[t];
  return null;
}

export function nextHqCost(tier: number): { iron: number; crystal: number; rare: number } | null {
  const t = clampHqTier(tier);
  if (t >= 4) return null;
  return HQ_TIER_COSTS[(t + 1) as 2 | 3 | 4];
}

export function canAffordHqTier(state: GameState): boolean {
  const cost = nextHqCost(state.hqTier);
  if (!cost) return false;
  return state.iron + 1e-6 >= cost.iron && state.crystal + 1e-6 >= cost.crystal && state.rare + 1e-6 >= cost.rare;
}

let forcingHqTier = false;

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
  if (t >= 4) return ["All base tech is online"];
  return UNLOCKS_AT[(t + 1) as 2 | 3 | 4];
}

export function structureUpgradeNeed(nextStructureTier: number): HqTier {
  return nextStructureTier >= 2 ? 3 : 2;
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
  if (state.hqTier >= 4) return false;
  const need = nextHqThreshold(state.hqTier);
  if (need === null || state.hqChargeKJ + 1e-6 < need) return false;
  const cost = nextHqCost(state.hqTier);
  if (!forcingHqTier && cost && !canAffordHqTier(state)) return false;
  if (!forcingHqTier && cost) {
    state.iron = Math.max(0, state.iron - cost.iron);
    state.crystal = Math.max(0, state.crystal - cost.crystal);
    state.rare = Math.max(0, state.rare - cost.rare);
  }
  state.hqChargeKJ = Math.max(0, state.hqChargeKJ - need);
  state.hqTier = clampHqTier(state.hqTier + 1);
  applyHqStats(state);
  const tier = state.hqTier as 2 | 3 | 4;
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
  if (state.hqTier >= 4) {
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
    /* charge may already be full while the upgrade stock arrives */
  }
}

export function forceHqTier(state: GameState, tier: number): void {
  const next = clampHqTier(tier);
  forcingHqTier = true;
  try {
    while (state.hqTier < next) {
      const need = nextHqThreshold(state.hqTier);
      if (need === null) break;
      state.hqChargeKJ = need;
      if (!tierUpHq(state)) break;
    }
  } finally {
    forcingHqTier = false;
  }
  state.hqChargeKJ = 0;
  state.hqChargeRateW = 0;
}
