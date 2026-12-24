/** Shared contracts for HexVolt. All subsystems import from here. */

export type Biome = "plains" | "desert" | "stream" | "hq" | "ridge" | "highland";
export type Landmark = "none" | "geothermal" | "saltflat" | "rapids" | "bridge" | "relic" | "capacitor" | "thicket";
export type ResourceKind = "iron" | "crystal" | "rare";
export type EnemyKind =
  | "swarmer"
  | "brute"
  | "shield"
  | "flanker"
  | "leech"
  | "splitter"
  | "shard"
  | "boss"
  | "drone"
  | "gunship"
  | "interceptor"
  | "carrier"
  | "disruptor";
export type BossId = "titan" | "leviathan" | "dreadnought";
export type StructureKind =
  | "hq"
  | "waterMill"
  | "windTurbine"
  | "solarArray"
  | "fusion"
  | "geothermal"
  | "tidal"
  | "nuclear"
  | "pylon"
  | "capacitor"
  | "extractor"
  | "relay"
  | "radar"
  | "refinery"
  | "beacon"
  | "pulse"
  | "tesla"
  | "railgun"
  | "mortar"
  | "cryo"
  | "prism"
  | "emp"
  | "flak"
  | "missile"
  | "conveyor"
  | "merger"
  | "transformer";

export type Mode = "inspect" | "build" | "wire" | "pipe" | "expand";
export type BeltDir = 0 | 1 | 2 | 3 | 4 | 5;
export type BeltPort = "in" | "in2" | "out";
export type HqTier = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
export type Phase = "prep" | "combat" | "victory" | "defeat";
export type WireTier = 1 | 2 | 3;
export type TurretBranch = "a" | "b";

export interface Hex {
  q: number;
  r: number;
}

export interface Tile {
  q: number;
  r: number;
  biome: Biome;
  resource: ResourceKind | null;
  claimed: boolean;
  portal: boolean;
  structureId: string | null;
  elevation: number;
  impassable: boolean;
  visible: boolean;
  explored: boolean;
  landmark: Landmark;
}

export interface BranchDef {
  id: TurretBranch;
  name: string;
  blurb: string;
  effect: string;
}

export interface StructureDef {
  kind: StructureKind;
  name: string;
  short: string;
  blurb: string;
  costIron: number;
  costCrystal: number;
  maxHp: number;
  genW: number;
  drawW: number;
  fireDrawW: number;
  wireRange: number;
  pipeRange: number;
  attackRange: number;
  fireInterval: number;
  damage: number;
  splash: number;
  chain: number;
  isGenerator: boolean;
  isTurret: boolean;
  isLoad: boolean;
  affinity: Biome | null;
  affinityMult: number;
  branches: [BranchDef, BranchDef] | null;
}

export interface Structure {
  id: string;
  kind: StructureKind;
  q: number;
  r: number;
  hp: number;
  maxHp: number;
  tier: number;
  branch: TurretBranch | null;
  powered: boolean;
  powerRatio: number;
  firing: boolean;
  cooldown: number;
  storedJ: number;
  extractBuffer: number;
  angle: number;
  flash: number;
  recoil: number;
  charge: number;
  powerFill: number;
  specialCharge: number;
  specialReadyT: number;
  overdriveT: number;
  netSupplyW: number;
  netDemandW: number;
  dropT: number;
  empT: number;
  mega: "core" | "wing" | null;
  beltIn: BeltDir | null;
  beltIn2: BeltDir | null;
  beltOut: BeltDir | null;
  /** True when a powered Capacitor shares this structure's live grid. */
  capacitorBacked: boolean;
}

export interface WireDef {
  tier: WireTier;
  name: string;
  short: string;
  capacityW: number;
  range: number;
  lossPerHex: number;
  costIron: number;
  costCrystal: number;
}

export interface Wire {
  id: string;
  a: string;
  b: string;
  load: number;
  tier: WireTier;
  capacityW: number;
  flowW: number;
  overloaded: boolean;
}

export interface Pipe {
  id: string;
  a: string;
  b: string;
}

export interface Enemy {
  id: string;
  kind: EnemyKind;
  x: number;
  y: number;
  hp: number;
  maxHp: number;
  shield: number;
  maxShield: number;
  speed: number;
  path: Hex[];
  pathIndex: number;
  hitFlash: number;
  slow: number;
  frozen: number;
  recoil: number;
  shred: number;
  burn: number;
  melt: number;
  empT: number;
  lastHit: string;
  bossId: BossId | null;
  abilityT: number;
}

export interface Projectile {
  id: string;
  kind: "pulse" | "rail" | "mortar" | "arc" | "cryo" | "prism" | "gauss" | "napalm" | "emp" | "flak" | "missile";
  x: number;
  y: number;
  tx: number;
  ty: number;
  vx: number;
  vy: number;
  damage: number;
  splash: number;
  life: number;
  targetId: string | null;
  color: string;
  arc: number;
  /** World height of the shot origin, usually the barrel tip. */
  h?: number;
  /** World height of the shot target, usually the flying enemy. */
  th?: number;
  /** Barrel-tip origin so the shot can draw a trail back to the gun. */
  ox?: number;
  oy?: number;
  oh?: number;
  shred?: number;
  ricochet?: boolean;
  pierce?: boolean;
  cluster?: boolean;
  concussion?: boolean;
  shatter?: boolean;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  kind: "spark" | "smoke" | "ring" | "packet" | "debris" | "flash" | "beam";
  z?: number;
  vz?: number;
  /** Absolute world height. When set, particles ignore the flight-height offset. */
  h?: number;
}

export interface FloatText {
  x: number;
  y: number;
  text: string;
  life: number;
  color: string;
  icon?: "iron" | "crystal" | "rare" | "watts";
}

export type SalvageSize = "scrap" | "core" | "shower";

export interface SalvageDrop {
  id: string;
  q: number;
  r: number;
  x: number;
  y: number;
  amount: number;
  size: SalvageSize;
  age: number;
}

export interface Packet {
  x: number;
  y: number;
  path: { x: number; y: number }[];
  index: number;
  kind: ResourceKind;
  speed: number;
  value?: number;
  refined?: boolean;
}

export interface Pulse {
  wireId: string;
  t: number;
  speed: number;
}

export interface GridSnapshot {
  supplyW: number;
  demandW: number;
  brownout: boolean;
  overload: boolean;
  networks: number;
  lineLossW: number;
  liveCapacitors: number;
  turretsMissingCap: number;
}

export interface WavePlan {
  index: number;
  enemies: { kind: EnemyKind; count: number; portal: number }[];
  preview: Hex[][];
}

export interface GameState {
  seed: number;
  radius: number;
  tiles: Map<string, Tile>;
  structures: Map<string, Structure>;
  wires: Wire[];
  pipes: Pipe[];
  enemies: Enemy[];
  projectiles: Projectile[];
  particles: Particle[];
  floats: FloatText[];
  drops: SalvageDrop[];
  packets: Packet[];
  pulses: Pulse[];
  iron: number;
  crystal: number;
  rare: number;
  hqHp: number;
  hqMaxHp: number;
  hqTier: HqTier;
  hqChargeKJ: number;
  hqChargeRateW: number;
  relicBonusW: number;
  pendingUnlocks: number[];
  newTech: string[];
  wave: number;
  maxWaves: number;
  phase: Phase;
  prepLeft: number;
  speed: 1 | 2;
  hoverHex: Hex | null;
  spawnQueue: { kind: EnemyKind; portal: Hex; delay: number }[];
  grid: GridSnapshot;
  time: number;
  kills: number;
  built: number;
  toast: string;
  toastT: number;
  selectedHex: Hex | null;
  selectedStructureId: string | null;
  wireFromId: string | null;
  pipeFromId: string | null;
  mode: Mode;
  buildKind: StructureKind | null;
  wireTier: WireTier;
  selectedWireId: string | null;
  selectedPipeId: string | null;
  pendingBranchId: string | null;
  pathPreview: Hex[][];
  shake: number;
  won: boolean;
  sfx: string[];
  pendingBuildHex: Hex | null;
  beltEdit: { id: string; port: BeltPort } | null;
}

export interface Camera {
  x: number;
  y: number;
  zoom: number;
  zoomTarget: number;
  tilt: number;
}

export const ZOOM_MIN = 0.26;
export const ZOOM_MAX = 4.8;

export const TIER1_COLOR = 0x38bdf8;
export const TIER2_COLOR = 0xf59e0b;
export const TIER3A_COLOR = 0xf43f5e;
export const TIER3B_COLOR = 0x10b981;

export function tierAccentHex(tier: number, branch: TurretBranch | null): number {
  if (tier >= 2) return branch === "b" ? TIER3B_COLOR : TIER3A_COLOR;
  if (tier >= 1) return TIER2_COLOR;
  return TIER1_COLOR;
}

export function tierAccentCss(tier: number, branch: TurretBranch | null): string {
  if (tier >= 2) return branch === "b" ? "#10b981" : "#f43f5e";
  if (tier >= 1) return "#f59e0b";
  return "#38bdf8";
}

export const MAP_RADIUS = 9;
export const HEX_SIZE = 28;
/** One generator feeds one firing turret, with a little slack for a pylon hop. */
export const GENERATOR_BUDGET_W = 150;
export const TURRET_PEAK_W = 120;
export const GENERATOR_OUT_WIRES = 1;
export const HQ_GEN_W = GENERATOR_BUDGET_W;
export const START_IRON = 168;
export const START_CRYSTAL = 24;
export const START_RARE = 0;
export const HQ_HP = 140;
export const PREP_SECONDS = 80;
export const WAVE_GAP_SECONDS = 54;
export const MAX_WAVES = 28;
export const WIRE_RANGE = 3.05;
export const PIPE_RANGE = 3.05;
export const PYLON_WIRE_RANGE = 4.6;
export const CAPACITOR_JOULES = 1800;
export const TIER_GEN_MULT = [1, 1.35, 1.75];
export const TIER_DMG_MULT = [1, 1.28, 1.55];
export const TIER_COST_IRON = [0, 22, 40];
export const TIER_COST_CRYSTAL = [0, 6, 12];

export const WIRE_TIERS: Record<WireTier, WireDef> = {
  1: {
    tier: 1,
    name: "Copper Wire",
    short: "Copper",
    capacityW: 600,
    range: 2.45,
    lossPerHex: 0.045,
    costIron: 0,
    costCrystal: 0,
  },
  2: {
    tier: 2,
    name: "HV Armored Cable",
    short: "HV",
    capacityW: 1800,
    range: 3.45,
    lossPerHex: 0.012,
    costIron: 10,
    costCrystal: 1,
  },
  3: {
    tier: 3,
    name: "Superconductor Conduit",
    short: "SC",
    capacityW: 5200,
    range: 4.85,
    lossPerHex: 0,
    costIron: 18,
    costCrystal: 4,
  },
};
