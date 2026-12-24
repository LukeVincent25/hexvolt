/** Enemy names, wave intel, and counterplay copy. */

import type { BossId, EnemyKind, GameState } from "./types";
import { MAX_WAVES } from "./types";

export interface EnemyIntel {
  kind: EnemyKind;
  name: string;
  role: string;
  traits: string;
  counter: string;
  color: string;
}

export const ENEMY_INTEL: Record<EnemyKind, EnemyIntel> = {
  swarmer: {
    kind: "swarmer",
    name: "Volt Swarmer",
    role: "Fast scout pack",
    traits: "Fragile drones that flood slow sniper lanes.",
    counter: "Pulse Autocannon and Plasma Mortar splash.",
    color: "#ff5d7a",
  },
  brute: {
    kind: "brute",
    name: "Aegis Juggernaut",
    role: "Heavy armored walker",
    traits: "Thick plating cuts kinetic damage until shredded or melted.",
    counter: "Railgun, Prism Laser, or T2 Shredder.",
    color: "#c45a4a",
  },
  shield: {
    kind: "shield",
    name: "Shield Strider",
    role: "Energy-barrier mech",
    traits: "Hex shield drinks heavy single hits.",
    counter: "Arc Tesla Coil shreds shields at 2.5×.",
    color: "#6a8cff",
  },
  leech: {
    kind: "leech",
    name: "Grid Leech",
    role: "EMP saboteur drone",
    traits: "Purple EMP pulses sap nearby turrets and dim Copper wires.",
    counter: "HV / Superconductor, Capacitors, Railgun focus fire.",
    color: "#c084fc",
  },
  flanker: {
    kind: "flanker",
    name: "Phase Skimmer",
    role: "Hover flanker",
    traits: "Darts open ground and slips past slow guns.",
    counter: "Cryo Stasis Emitter slow and freeze fields.",
    color: "#ff8a3d",
  },
  splitter: {
    kind: "splitter",
    name: "Fracture Core",
    role: "Splitter construct",
    traits: "Breaks into 3 fast shards unless shattered by AoE.",
    counter: "Plasma Mortar splash or Tesla chain.",
    color: "#67e8f9",
  },
  shard: {
    kind: "shard",
    name: "Fracture Shard",
    role: "Mini shard",
    traits: "Fast leftover crystal from a Fracture Core.",
    counter: "Pulse Autocannon and splash.",
    color: "#a5f3fc",
  },
  boss: {
    kind: "boss",
    name: "Boss Mech",
    role: "Wave boss",
    traits: "Weak-point core, shield recharge, EMP shockwave.",
    counter: "Focus the glowing core with Rail / Prism after Tesla strips the shield.",
    color: "#ff4d6d",
  },
  drone: {
    kind: "drone",
    name: "Swarm Drone",
    role: "Fast flying pack",
    traits: "Light drones that arrive in packs and flood slow lanes.",
    counter: "Flak Battery splash and Pulse Autocannon.",
    color: "#fb7185",
  },
  gunship: {
    kind: "gunship",
    name: "Armored Gunship",
    role: "Heavy flying tank",
    traits: "Thick hull and slow flight. Kinetic hits glance off.",
    counter: "Railgun, Seeker Battery, or Prism Laser.",
    color: "#f97316",
  },
  interceptor: {
    kind: "interceptor",
    name: "Shielded Interceptor",
    role: "Energy-shield flyer",
    traits: "A bright shield drinks heavy single hits.",
    counter: "EMP Disruptor or Arc Tesla Coil.",
    color: "#60a5fa",
  },
  carrier: {
    kind: "carrier",
    name: "Carrier Pod",
    role: "Splitter flyer",
    traits: "Breaks into mini-drones on death unless shredded by splash.",
    counter: "Plasma Mortar or Flak Battery splash.",
    color: "#a78bfa",
  },
  disruptor: {
    kind: "disruptor",
    name: "Grid Disruptor",
    role: "Power sapper",
    traits: "Saps nearby turrets and dims copper wires if ignored.",
    counter: "Focus fire with EMP, Railgun, or HV wires.",
    color: "#c084fc",
  },
};

export function bossIdForWave(wave: number): BossId {
  if (wave >= 20) return "dreadnought";
  if (wave >= 10) return "leviathan";
  return "titan";
}

export function bossName(id: BossId | null | undefined): string {
  if (id === "dreadnought") return "Grid Dreadnought";
  return id === "leviathan" ? "Blackout Leviathan" : "Kilowatt Titan";
}

export function enemyDisplayName(kind: EnemyKind, bossId?: BossId | null): string {
  if (kind === "boss") return bossName(bossId);
  return ENEMY_INTEL[kind].name;
}

export function upcomingWaveIndex(state: GameState): number {
  if (state.phase === "combat") return Math.max(1, state.wave);
  return Math.min(MAX_WAVES, Math.max(1, state.wave + 1));
}
