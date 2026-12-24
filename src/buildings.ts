import { getTile, hexKey, hexNeighbors, hexToPixel, inMap } from "./hex";
import { hqGenWatts, kindUnlocked } from "./hqProgress";
import { efficiencyMul, generatorScore, highGroundDamageMul, highGroundRangeMul } from "./terrain";
import { profileFor } from "./upgrades";
import {
  GENERATOR_BUDGET_W,
  HQ_GEN_W,
  HQ_HP,
  PIPE_RANGE,
  PYLON_WIRE_RANGE,
  TIER_COST_CRYSTAL,
  TIER_COST_IRON,
  TIER_DMG_MULT,
  WIRE_RANGE,
  type BranchDef,
  type GameState,
  type Hex,
  type Structure,
  type StructureDef,
  type StructureKind,
  type Tile,
  type TurretBranch,
} from "./types";

const SELL_REFUND = 0.6;
const MAX_TIER = 2;
const RANGE_PER_TIER = 0.08;
/** L3 uses crystal + rare. START_RARE is 0, so 2 rare would stall early L3. */
const L3_COST_CRYSTAL = 10;
const L3_COST_RARE = 1;
const WIND_BASE_W = GENERATOR_BUDGET_W;
const WIND_PEAK_W = GENERATOR_BUDGET_W;

interface BranchBonus {
  damage: number;
  range: number;
}

function def(partial: StructureDef): StructureDef {
  return partial;
}

function branch(id: TurretBranch, name: string, blurb: string, effect: string): BranchDef {
  return { id, name, blurb, effect };
}

const DEFS: Record<StructureKind, StructureDef> = {
  hq: def({
    kind: "hq",
    name: "Headquarters",
    short: "HQ",
    blurb: "Command core. 150 W bus — enough for one turret. Surplus Watts charge the next Base Tier.",
    costIron: 0,
    costCrystal: 0,
    maxHp: HQ_HP,
    genW: HQ_GEN_W,
    drawW: 0,
    fireDrawW: 0,
    wireRange: WIRE_RANGE,
    pipeRange: PIPE_RANGE,
    attackRange: 0,
    fireInterval: 0,
    damage: 0,
    splash: 0,
    chain: 0,
    isGenerator: true,
    isTurret: false,
    isLoad: false,
    affinity: null,
    affinityMult: 1,
    branches: null,
  }),
  waterMill: def({
    kind: "waterMill",
    name: "Water Mill",
    short: "Mill",
    blurb: "River wheel. 150 W rated — one turret. Output follows current, drop, and channel width.",
    costIron: 26,
    costCrystal: 0,
    maxHp: 70,
    genW: GENERATOR_BUDGET_W,
    drawW: 0,
    fireDrawW: 0,
    wireRange: WIRE_RANGE,
    pipeRange: 0,
    attackRange: 0,
    fireInterval: 0,
    damage: 0,
    splash: 0,
    chain: 0,
    isGenerator: true,
    isTurret: false,
    isLoad: false,
    affinity: "stream",
    affinityMult: 1,
    branches: null,
  }),
  windTurbine: def({
    kind: "windTurbine",
    name: "Wind Turbine",
    short: "Wind",
    blurb: "Air turbine. 150 W rated — one turret. Output follows exposure and channeled wind.",
    costIron: 30,
    costCrystal: 0,
    maxHp: 65,
    genW: WIND_BASE_W,
    drawW: 0,
    fireDrawW: 0,
    wireRange: WIRE_RANGE,
    pipeRange: 0,
    attackRange: 0,
    fireInterval: 0,
    damage: 0,
    splash: 0,
    chain: 0,
    isGenerator: true,
    isTurret: false,
    isLoad: false,
    affinity: "highland",
    affinityMult: WIND_PEAK_W / WIND_BASE_W,
    branches: null,
  }),
  solarArray: def({
    kind: "solarArray",
    name: "Solar Array",
    short: "Solar",
    blurb: "Panel field. 150 W rated — one turret. Output follows open sky and shade.",
    costIron: 34,
    costCrystal: 3,
    maxHp: 60,
    genW: GENERATOR_BUDGET_W,
    drawW: 0,
    fireDrawW: 0,
    wireRange: WIRE_RANGE,
    pipeRange: 0,
    attackRange: 0,
    fireInterval: 0,
    damage: 0,
    splash: 0,
    chain: 0,
    isGenerator: true,
    isTurret: false,
    isLoad: false,
    affinity: "desert",
    affinityMult: 1,
    branches: null,
  }),
  fusion: def({
    kind: "fusion",
    name: "Fusion Reactor",
    short: "Fusion",
    blurb: "Heat plant. 150 W rated — one turret. Output follows vents, cooling water, and crystal veins.",
    costIron: 52,
    costCrystal: 10,
    maxHp: 88,
    genW: GENERATOR_BUDGET_W,
    drawW: 0,
    fireDrawW: 0,
    wireRange: WIRE_RANGE,
    pipeRange: 0,
    attackRange: 0,
    fireInterval: 0,
    damage: 0,
    splash: 0,
    chain: 0,
    isGenerator: true,
    isTurret: false,
    isLoad: false,
    affinity: "highland",
    affinityMult: 1,
    branches: null,
  }),
  pylon: def({
    kind: "pylon",
    name: "Relay Pylon",
    short: "Pylon",
    blurb: "Branches the grid. Draws 5 W to stay live. Generators send only 1 wire, so pylons fan power out.",
    costIron: 11,
    costCrystal: 0,
    maxHp: 40,
    genW: 0,
    drawW: 5,
    fireDrawW: 0,
    wireRange: PYLON_WIRE_RANGE,
    pipeRange: 3.4,
    attackRange: 0,
    fireInterval: 0,
    damage: 0,
    splash: 0,
    chain: 0,
    isGenerator: false,
    isTurret: false,
    isLoad: true,
    affinity: null,
    affinityMult: 1,
    branches: null,
  }),
  capacitor: def({
    kind: "capacitor",
    name: "Capacitor",
    short: "Cap",
    blurb: "Stores surplus joules to ride out a brownout. Turrets on this grid need a live Capacitor to Overcharge.",
    costIron: 22,
    costCrystal: 2,
    maxHp: 55,
    genW: 0,
    drawW: 0,
    fireDrawW: 0,
    wireRange: WIRE_RANGE,
    pipeRange: 0,
    attackRange: 0,
    fireInterval: 0,
    damage: 0,
    splash: 0,
    chain: 0,
    isGenerator: false,
    isTurret: false,
    isLoad: false,
    affinity: null,
    affinityMult: 1,
    branches: null,
  }),
  extractor: def({
    kind: "extractor",
    name: "Extractor",
    short: "Mine",
    blurb: "Mines iron, crystal, or rare. Draws 40 W. Needs a resource hex and a conveyor route to HQ.",
    costIron: 24,
    costCrystal: 0,
    maxHp: 50,
    genW: 0,
    drawW: 40,
    fireDrawW: 0,
    wireRange: WIRE_RANGE,
    pipeRange: PIPE_RANGE,
    attackRange: 0,
    fireInterval: 0,
    damage: 0,
    splash: 0,
    chain: 0,
    isGenerator: false,
    isTurret: false,
    isLoad: true,
    affinity: null,
    affinityMult: 1,
    branches: null,
  }),
  pulse: def({
    kind: "pulse",
    name: "Pulse Autocannon",
    short: "Pulse",
    blurb: "Single-barrel rapid kinetic. 40 W idle, 120 W while firing.",
    costIron: 20,
    costCrystal: 0,
    maxHp: 70,
    genW: 0,
    drawW: 40,
    fireDrawW: 80,
    wireRange: WIRE_RANGE,
    pipeRange: 0,
    attackRange: 2.6,
    fireInterval: 0.45,
    damage: 9,
    splash: 0,
    chain: 0,
    isGenerator: false,
    isTurret: true,
    isLoad: true,
    affinity: null,
    affinityMult: 1,
    branches: [
      branch("a", "Gatling Ricochet", "Spinning rotary that bounces rounds to a second nearby enemy.", "Ricochet · +18% dmg"),
      branch("b", "Heavy Gauss Repeater", "Burst-fire piercing slugs punch through enemies in a line.", "Pierce line · +22% dmg"),
    ],
  }),
  tesla: def({
    kind: "tesla",
    name: "Arc Tesla Coil",
    short: "Tesla",
    blurb: "Single arc. 50 W idle, 120 W while firing.",
    costIron: 34,
    costCrystal: 3,
    maxHp: 80,
    genW: 0,
    drawW: 50,
    fireDrawW: 70,
    wireRange: WIRE_RANGE,
    pipeRange: 0,
    attackRange: 2.3,
    fireInterval: 0.7,
    damage: 7,
    splash: 0,
    chain: 1,
    isGenerator: false,
    isTurret: true,
    isLoad: true,
    affinity: null,
    affinityMult: 1,
    branches: [
      branch("a", "Storm Spire", "Leaves an electrified ground zone where the arc hits.", "Shock zone · +12% range"),
      branch("b", "Siphon Coil", "Chaining arcs slow enemies and boost nearby special charge.", "Chain slow · +25% dmg"),
    ],
  }),
  railgun: def({
    kind: "railgun",
    name: "Hyper Railgun",
    short: "Rail",
    blurb: "Long-range lance. High-voltage only — feed it through a Transformer. 56 W idle, 120 W while firing.",
    costIron: 48,
    costCrystal: 8,
    maxHp: 90,
    genW: 0,
    drawW: 56,
    fireDrawW: 64,
    wireRange: WIRE_RANGE,
    pipeRange: 0,
    attackRange: 4.2,
    fireInterval: 1.15,
    damage: 28,
    splash: 0,
    chain: 0,
    isGenerator: false,
    isTurret: true,
    isLoad: true,
    affinity: null,
    affinityMult: 1,
    branches: [
      branch("a", "Singularity Rail", "Pulls nearby enemies slightly inward toward the impact line.", "Pull-in · +18% range"),
      branch("b", "Thermal Lance", "Ignites pierced targets with burning plasma trails.", "Burn trail · +35% dmg"),
    ],
  }),
  mortar: def({
    kind: "mortar",
    name: "Plasma Mortar",
    short: "Mortar",
    blurb: "Splash shells. 48 W idle, 120 W while firing.",
    costIron: 40,
    costCrystal: 5,
    maxHp: 75,
    genW: 0,
    drawW: 48,
    fireDrawW: 72,
    wireRange: WIRE_RANGE,
    pipeRange: 0,
    attackRange: 3.4,
    fireInterval: 1.35,
    damage: 16,
    splash: 1.15,
    chain: 0,
    isGenerator: false,
    isTurret: true,
    isLoad: true,
    affinity: null,
    affinityMult: 1,
    branches: [
      branch("a", "Napalm Crater", "Leaves a burning plasma puddle that deals damage over time.", "Burn puddle · +15% dmg"),
      branch("b", "Concussion Siege", "Massive shockwave knockback plus a lingering slow.", "Knockback · +10% range"),
    ],
  }),
  cryo: def({
    kind: "cryo",
    name: "Cryo Stasis Emitter",
    short: "Cryo",
    blurb: "Chilling pulse, modest damage. 44 W idle, 120 W while firing.",
    costIron: 36,
    costCrystal: 4,
    maxHp: 72,
    genW: 0,
    drawW: 44,
    fireDrawW: 76,
    wireRange: WIRE_RANGE,
    pipeRange: 0,
    attackRange: 2.8,
    fireInterval: 0.9,
    damage: 5,
    splash: 1.45,
    chain: 0,
    isGenerator: false,
    isTurret: true,
    isLoad: true,
    affinity: null,
    affinityMult: 1,
    branches: [
      branch("a", "Shatter Field", "Frozen enemies take bonus shatter damage and explode on death.", "Shatter burst · +28% dmg"),
      branch("b", "Permafrost Beam", "Locks the fastest or strongest target into a near-halt.", "Hard freeze · +22% range"),
    ],
  }),
  prism: def({
    kind: "prism",
    name: "Prism Beam Laser",
    short: "Prism",
    blurb: "Steady beam, strong vs armor. High-voltage only — feed it through a Transformer. 54 W idle, 120 W while firing.",
    costIron: 46,
    costCrystal: 7,
    maxHp: 78,
    genW: 0,
    drawW: 54,
    fireDrawW: 66,
    wireRange: WIRE_RANGE,
    pipeRange: 0,
    attackRange: 3.2,
    fireInterval: 0.22,
    damage: 6,
    splash: 0,
    chain: 0,
    isGenerator: false,
    isTurret: true,
    isLoad: true,
    affinity: null,
    affinityMult: 1,
    branches: [
      branch("a", "Split Prism", "Refracts into 3 simultaneous beams hitting multiple targets.", "3 beams · +10% range"),
      branch("b", "Solar Disintegrator", "Melts armor to zero and causes targets to detonate on kill.", "Armor melt · +30% dmg"),
    ],
  }),
  geothermal: def({
    kind: "geothermal",
    name: "Geothermal Well",
    short: "Geo",
    blurb: "Steam well. 150 W rated — one turret. Output follows fissures, highland heat, and nearby vents.",
    costIron: 40,
    costCrystal: 5,
    maxHp: 74,
    genW: GENERATOR_BUDGET_W,
    drawW: 0,
    fireDrawW: 0,
    wireRange: WIRE_RANGE,
    pipeRange: 0,
    attackRange: 0,
    fireInterval: 0,
    damage: 0,
    splash: 0,
    chain: 0,
    isGenerator: true,
    isTurret: false,
    isLoad: false,
    affinity: "highland",
    affinityMult: 1,
    branches: null,
  }),
  tidal: def({
    kind: "tidal",
    name: "Tidal Array",
    short: "Tidal",
    blurb: "River turbine row. 150 W rated — one turret. Output follows current, rapids, and channel pinch.",
    costIron: 34,
    costCrystal: 3,
    maxHp: 68,
    genW: GENERATOR_BUDGET_W,
    drawW: 0,
    fireDrawW: 0,
    wireRange: WIRE_RANGE,
    pipeRange: 0,
    attackRange: 0,
    fireInterval: 0,
    damage: 0,
    splash: 0,
    chain: 0,
    isGenerator: true,
    isTurret: false,
    isLoad: false,
    affinity: "stream",
    affinityMult: 1,
    branches: null,
  }),
  nuclear: def({
    kind: "nuclear",
    name: "Nuclear Core",
    short: "Core",
    blurb: "Top-tier plant. 150 W rated — one turret. Needs six empty neighbor hexes. Output follows highland rock and crystal veins.",
    costIron: 78,
    costCrystal: 16,
    maxHp: 110,
    genW: GENERATOR_BUDGET_W,
    drawW: 0,
    fireDrawW: 0,
    wireRange: WIRE_RANGE,
    pipeRange: 0,
    attackRange: 0,
    fireInterval: 0,
    damage: 0,
    splash: 0,
    chain: 0,
    isGenerator: true,
    isTurret: false,
    isLoad: false,
    affinity: "highland",
    affinityMult: 1,
    branches: null,
  }),
  relay: def({
    kind: "relay",
    name: "Overclock Relay",
    short: "Relay",
    blurb: "Boosts adjacent turrets' fire rate. Draws 32 W.",
    costIron: 22,
    costCrystal: 2,
    maxHp: 48,
    genW: 0,
    drawW: 32,
    fireDrawW: 0,
    wireRange: WIRE_RANGE,
    pipeRange: 0,
    attackRange: 0,
    fireInterval: 0,
    damage: 0,
    splash: 0,
    chain: 0,
    isGenerator: false,
    isTurret: false,
    isLoad: true,
    affinity: null,
    affinityMult: 1,
    branches: null,
  }),
  radar: def({
    kind: "radar",
    name: "Scanner Array",
    short: "Radar",
    blurb: "Pushes fog back around its hex. Draws 32 W.",
    costIron: 20,
    costCrystal: 2,
    maxHp: 46,
    genW: 0,
    drawW: 32,
    fireDrawW: 0,
    wireRange: WIRE_RANGE,
    pipeRange: 0,
    attackRange: 0,
    fireInterval: 0,
    damage: 0,
    splash: 0,
    chain: 0,
    isGenerator: false,
    isTurret: false,
    isLoad: true,
    affinity: null,
    affinityMult: 1,
    branches: null,
  }),
  refinery: def({
    kind: "refinery",
    name: "Ore Refinery",
    short: "Refine",
    blurb: "Adjacent extractors yield more ore. Draws 32 W.",
    costIron: 30,
    costCrystal: 3,
    maxHp: 58,
    genW: 0,
    drawW: 32,
    fireDrawW: 0,
    wireRange: WIRE_RANGE,
    pipeRange: 0,
    attackRange: 0,
    fireInterval: 0,
    damage: 0,
    splash: 0,
    chain: 0,
    isGenerator: false,
    isTurret: false,
    isLoad: true,
    affinity: null,
    affinityMult: 1,
    branches: null,
  }),
  beacon: def({
    kind: "beacon",
    name: "Repair Beacon",
    short: "Beacon",
    blurb: "Repairs nearby structures over time. Draws 32 W.",
    costIron: 24,
    costCrystal: 2,
    maxHp: 52,
    genW: 0,
    drawW: 32,
    fireDrawW: 0,
    wireRange: WIRE_RANGE,
    pipeRange: 0,
    attackRange: 0,
    fireInterval: 0,
    damage: 0,
    splash: 0,
    chain: 0,
    isGenerator: false,
    isTurret: false,
    isLoad: true,
    affinity: null,
    affinityMult: 1,
    branches: null,
  }),
  emp: def({
    kind: "emp",
    name: "EMP Disruptor",
    short: "EMP",
    blurb: "Shock pulse that strips shields and stuns leeches. 46 W idle, 120 W firing.",
    costIron: 32,
    costCrystal: 4,
    maxHp: 70,
    genW: 0,
    drawW: 46,
    fireDrawW: 74,
    wireRange: WIRE_RANGE,
    pipeRange: 0,
    attackRange: 2.5,
    fireInterval: 0.85,
    damage: 8,
    splash: 1.1,
    chain: 0,
    isGenerator: false,
    isTurret: true,
    isLoad: true,
    affinity: null,
    affinityMult: 1,
    branches: [
      branch("a", "Arc Cage", "Chains the shock to nearby targets and holds them stunned.", "Chain stun · +12% range"),
      branch("b", "Shield Breaker", "Heavy single pulse that collapses energy shields.", "Shield crush · +32% dmg"),
    ],
  }),
  flak: def({
    kind: "flak",
    name: "Flak Battery",
    short: "Flak",
    blurb: "Airburst shells that shred drone packs. 42 W idle, 120 W firing.",
    costIron: 28,
    costCrystal: 2,
    maxHp: 68,
    genW: 0,
    drawW: 42,
    fireDrawW: 78,
    wireRange: WIRE_RANGE,
    pipeRange: 0,
    attackRange: 2.7,
    fireInterval: 0.55,
    damage: 7,
    splash: 1.05,
    chain: 0,
    isGenerator: false,
    isTurret: true,
    isLoad: true,
    affinity: null,
    affinityMult: 1,
    branches: [
      branch("a", "Swarm Shredder", "Rapid airbursts tuned for drone packs.", "Drone shred · +12% dmg"),
      branch("b", "Flak Curtain", "Wider bursts that slow everything caught in the cloud.", "Wide slow · +18% range"),
    ],
  }),
  transformer: def({
    kind: "transformer",
    name: "Transformer",
    short: "Xfmr",
    blurb: "Steps standard grid power up to high voltage. Advanced turrets only accept HV from a Transformer.",
    costIron: 26,
    costCrystal: 3,
    maxHp: 64,
    genW: 0,
    drawW: 22,
    fireDrawW: 0,
    wireRange: WIRE_RANGE,
    pipeRange: 0,
    attackRange: 0,
    fireInterval: 0,
    damage: 0,
    splash: 0,
    chain: 0,
    isGenerator: false,
    isTurret: false,
    isLoad: true,
    affinity: null,
    affinityMult: 1,
    branches: null,
  }),
  conveyor: def({
    kind: "conveyor",
    name: "Conveyor Belt",
    short: "Belt",
    blurb: "Full-hex belt. Auto-aligns toward HQ and curves across neighboring sides. Tap a side to retune.",
    costIron: 10,
    costCrystal: 0,
    maxHp: 40,
    genW: 0,
    drawW: 0,
    fireDrawW: 0,
    wireRange: 0,
    pipeRange: 0,
    attackRange: 0,
    fireInterval: 0,
    damage: 0,
    splash: 0,
    chain: 0,
    isGenerator: false,
    isTurret: false,
    isLoad: false,
    affinity: null,
    affinityMult: 1,
    branches: null,
  }),
  merger: def({
    kind: "merger",
    name: "Conveyor Merger",
    short: "Merge",
    blurb: "Belt junction. Auto-aligns two inputs and one output, curving where sides meet. Tap a side to retune.",
    costIron: 18,
    costCrystal: 2,
    maxHp: 48,
    genW: 0,
    drawW: 0,
    fireDrawW: 0,
    wireRange: 0,
    pipeRange: 0,
    attackRange: 0,
    fireInterval: 0,
    damage: 0,
    splash: 0,
    chain: 0,
    isGenerator: false,
    isTurret: false,
    isLoad: false,
    affinity: null,
    affinityMult: 1,
    branches: null,
  }),
  missile: def({
    kind: "missile",
    name: "Seeker Battery",
    short: "Seeker",
    blurb: "Homing missiles with heavy hits on gunships and bosses. High-voltage only — feed it through a Transformer. 52 W idle, 120 W firing.",
    costIron: 44,
    costCrystal: 7,
    maxHp: 76,
    genW: 0,
    drawW: 52,
    fireDrawW: 68,
    wireRange: WIRE_RANGE,
    pipeRange: 0,
    attackRange: 3.8,
    fireInterval: 1.25,
    damage: 22,
    splash: 0.4,
    chain: 0,
    isGenerator: false,
    isTurret: true,
    isLoad: true,
    affinity: null,
    affinityMult: 1,
    branches: [
      branch("a", "Hunter Lance", "Long-range seekers that punch armor and bosses.", "Boss hunter · +38% dmg"),
      branch("b", "Cluster Rack", "Splits into a salvo that blankets a pack.", "Pack salvo · splash"),
    ],
  }),
};

const BRANCH_BONUS: Record<StructureKind, Partial<Record<TurretBranch, BranchBonus>>> = {
  hq: {},
  waterMill: {},
  windTurbine: {},
  solarArray: {},
  fusion: {},
  pylon: {},
  capacitor: {},
  extractor: {},
  pulse: {
    a: { damage: 1.18, range: 1 },
    b: { damage: 1.22, range: 1.08 },
  },
  tesla: {
    a: { damage: 0.92, range: 1.12 },
    b: { damage: 1.25, range: 1 },
  },
  railgun: {
    a: { damage: 1.12, range: 1.18 },
    b: { damage: 1.35, range: 1 },
  },
  mortar: {
    a: { damage: 1.15, range: 1.05 },
    b: { damage: 1.08, range: 1.1 },
  },
  cryo: {
    a: { damage: 1.28, range: 1 },
    b: { damage: 0.9, range: 1.22 },
  },
  prism: {
    a: { damage: 0.88, range: 1.1 },
    b: { damage: 1.3, range: 1 },
  },
  geothermal: {},
  tidal: {},
  nuclear: {},
  relay: {},
  radar: {},
  refinery: {},
  beacon: {},
  emp: {
    a: { damage: 0.9, range: 1.12 },
    b: { damage: 1.32, range: 0.96 },
  },
  flak: {
    a: { damage: 1.12, range: 1 },
    b: { damage: 0.92, range: 1.18 },
  },
  missile: {
    a: { damage: 1.38, range: 1.16 },
    b: { damage: 0.86, range: 1.05 },
  },
  conveyor: {},
  merger: {},
  transformer: {},
};

export const STRUCTURE_ORDER: StructureKind[] = [
  "waterMill",
  "windTurbine",
  "solarArray",
  "fusion",
  "geothermal",
  "tidal",
  "nuclear",
  "pylon",
  "capacitor",
  "transformer",
  "extractor",
  "conveyor",
  "merger",
  "relay",
  "radar",
  "refinery",
  "beacon",
  "pulse",
  "tesla",
  "railgun",
  "mortar",
  "cryo",
  "prism",
  "emp",
  "flak",
  "missile",
];

export function getDef(kind: StructureKind): StructureDef {
  return DEFS[kind];
}

function clampTier(tier: number): number {
  if (tier < 0) return 0;
  if (tier > MAX_TIER) return MAX_TIER;
  return Math.floor(tier);
}

function branchBonus(s: Structure): BranchBonus {
  if (!s.branch) return { damage: 1, range: 1 };
  return BRANCH_BONUS[s.kind][s.branch] ?? { damage: 1, range: 1 };
}

export function generatorBudgetW(): number {
  return GENERATOR_BUDGET_W;
}

export function genWatts(s: Structure, tile: Tile, state?: GameState): number {
  const d = getDef(s.kind);
  if (!d.isGenerator) return 0;
  if (s.kind === "hq") return Math.min(GENERATOR_BUDGET_W, hqGenWatts(s.tier + 1));
  const profile = profileFor(s);
  const score = state ? generatorScore(state, s.kind, tile) : 0.5;
  const mul = efficiencyMul(score);
  let watts = d.genW * mul * profile.genMult;
  if (s.tier >= 2 && mul > 1) watts *= 1.18;
  if (s.kind === "solarArray" && state && solarMegaRole(state, s)) {
    // Mega-arrays lock weak panels at rated output instead of stacking past one turret.
    watts = Math.max(watts, d.genW);
  }
  return Math.min(GENERATOR_BUDGET_W, Math.round(watts));
}

function structureAt(state: GameState, hex: { q: number; r: number }): Structure | undefined {
  const tile = state.tiles.get(hexKey(hex.q, hex.r));
  if (tile?.structureId) return state.structures.get(tile.structureId);
  for (const s of state.structures.values()) {
    if (s.q === hex.q && s.r === hex.r) return s;
  }
  return undefined;
}

export function isSolarCore(state: GameState, s: Structure): boolean {
  if (s.kind !== "solarArray") return false;
  return hexNeighbors(s).every((n) => structureAt(state, n)?.kind === "solarArray");
}

export function solarMegaRole(state: GameState, s: Structure): "core" | "wing" | null {
  if (s.kind !== "solarArray") return null;
  if (isSolarCore(state, s)) return "core";
  const winged = hexNeighbors(s).some((n) => {
    const other = structureAt(state, n);
    return other ? isSolarCore(state, other) : false;
  });
  return winged ? "wing" : null;
}

export function refreshSolarMegas(state: GameState): void {
  let fused = false;
  for (const s of state.structures.values()) {
    const next = solarMegaRole(state, s);
    if (next === "core" && s.mega !== "core") fused = true;
    s.mega = next;
  }
  if (!fused) return;
  for (const s of state.structures.values()) {
    if (s.mega !== "core") continue;
    s.flash = Math.max(s.flash, 0.95);
    s.dropT = Math.max(s.dropT, 0.46);
    const pix = hexToPixel(s.q, s.r);
    for (let i = 0; i < 18; i++) {
      const a = (Math.PI * 2 * i) / 18;
      state.particles.push({
        x: pix.x,
        y: pix.y,
        vx: Math.cos(a) * (50 + (i % 4) * 16),
        vy: Math.sin(a) * (50 + (i % 4) * 16),
        life: 0.42,
        maxLife: 0.5,
        size: 2.6,
        color: i % 2 === 0 ? "#fde68a" : "#fff7d6",
        kind: "spark",
        z: 10,
        vz: 36,
      });
    }
    state.particles.push({
      x: pix.x,
      y: pix.y,
      vx: 0,
      vy: 0,
      life: 0.28,
      maxLife: 0.28,
      size: 22,
      color: "#fff7d6",
      kind: "flash",
      z: 12,
    });
  }
  if (!Array.isArray(state.sfx)) state.sfx = [];
  state.sfx.push("fuse");
}

export function fusionClearanceBlocked(state: GameState, hex: { q: number; r: number }): boolean {
  return hexNeighbors(hex).some((n) => {
    const tile = state.tiles.get(hexKey(n.q, n.r));
    if (!tile) return true;
    return Boolean(structureAt(state, n));
  });
}

export function needsClearance(kind: StructureKind): boolean {
  return kind === "fusion" || kind === "nuclear";
}

export function inFusionClearance(state: GameState, hex: { q: number; r: number }): boolean {
  return hexNeighbors(hex).some((n) => {
    const kind = structureAt(state, n)?.kind;
    return kind === "fusion" || kind === "nuclear";
  });
}

export function drawWatts(s: Structure): number {
  const profile = profileFor(s);
  const d = getDef(s.kind);
  if (d.isTurret && s.firing) return profile.drawW + profile.fireDrawW;
  return profile.drawW;
}

function occupied(state: GameState, hex: Hex, tile: Tile): boolean {
  if (tile.structureId) return true;
  for (const s of state.structures.values()) {
    if (s.q === hex.q && s.r === hex.r) return true;
  }
  return false;
}

function impassableHex(tile: Tile): boolean {
  return tile.impassable || tile.biome === "ridge";
}

export function canPlace(state: GameState, kind: StructureKind, hex: Hex): string | null {
  if (kind === "hq") return "HQ cannot be placed";
  if (!kindUnlocked(state, kind)) return "Tech locked";
  if (!inMap(hex, state.radius)) return "Off the map";
  const tile = getTile(state.tiles, hex);
  if (!tile) return "Off the map";
  if (!tile.claimed) return "Hex is unclaimed";
  if (impassableHex(tile)) return "Hex is impassable";
  if (occupied(state, hex, tile)) return "Hex is occupied";
  if (inFusionClearance(state, hex)) return "Fusion clearance";
  if (needsClearance(kind) && fusionClearanceBlocked(state, hex)) return "Needs clear neighbors";
  if (kind === "extractor" && !tile.resource) return "Extractor needs a resource hex";
  if ((kind === "waterMill" || kind === "tidal") && tile.biome !== "stream") return "Needs a river hex";
  const d = getDef(kind);
  if (state.iron < d.costIron) return "Not enough iron";
  if (state.crystal < d.costCrystal) return "Not enough crystal";
  return null;
}

export function upgradeCost(s: Structure): { iron: number; crystal: number; rare?: number } | null {
  if (s.kind === "hq") return null;
  const next = s.tier + 1;
  if (next > MAX_TIER) return null;
  const iron = TIER_COST_IRON[next];
  if (iron === undefined) return null;
  if (next === 1) {
    const crystal = TIER_COST_CRYSTAL[1];
    if (crystal === undefined) return null;
    return { iron, crystal };
  }
  return { iron, crystal: L3_COST_CRYSTAL, rare: L3_COST_RARE };
}

function invested(s: Structure): { iron: number; crystal: number } {
  const d = getDef(s.kind);
  let iron = d.costIron;
  let crystal = d.costCrystal;
  const tier = clampTier(s.tier);
  if (tier >= 1) {
    iron += TIER_COST_IRON[1] ?? 0;
    crystal += TIER_COST_CRYSTAL[1] ?? 0;
  }
  if (tier >= 2) {
    iron += TIER_COST_IRON[2] ?? 0;
    crystal += L3_COST_CRYSTAL;
  }
  return { iron, crystal };
}

export function sellValue(s: Structure): { iron: number; crystal: number } {
  if (s.kind === "hq") return { iron: 0, crystal: 0 };
  const paid = invested(s);
  return {
    iron: Math.round(paid.iron * SELL_REFUND),
    crystal: Math.round(paid.crystal * SELL_REFUND),
  };
}

function structureTile(s: Structure, state?: GameState): Tile | undefined {
  return state?.tiles.get(`${s.q},${s.r}`);
}

export function effectiveRange(s: Structure, state?: GameState): number {
  const d = getDef(s.kind);
  if (!d.isTurret) return 0;
  const tierScale = 1 + RANGE_PER_TIER * clampTier(s.tier);
  return d.attackRange * tierScale * branchBonus(s).range * highGroundRangeMul(structureTile(s, state));
}

export function effectiveDamage(s: Structure, state?: GameState): number {
  const d = getDef(s.kind);
  if (!d.isTurret) return 0;
  const tierMult = TIER_DMG_MULT[clampTier(s.tier)] ?? 1;
  return d.damage * tierMult * branchBonus(s).damage * highGroundDamageMul(structureTile(s, state));
}

export function branchChoices(kind: StructureKind): [BranchDef, BranchDef] | null {
  return getDef(kind).branches;
}

export function needsBranch(s: Structure): boolean {
  return getDef(s.kind).isTurret && !s.branch && clampTier(s.tier) < 2;
}
