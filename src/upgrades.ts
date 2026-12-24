import type { Structure, StructureKind, TurretBranch } from "./types";

export interface TierProfile {
  name: string;
  behavior: string;
  drawW: number;
  fireDrawW: number;
  genMult: number;
  extractMult: number;
  rangeBonus: number;
  linkCap: number;
  storeJ: number;
}

type ProfileRow = { t1: TierProfile; t2: TierProfile; t3a: TierProfile; t3b?: TierProfile };

const PROFILES: Record<StructureKind, ProfileRow> = {
  hq: same("Command Core", "HQ bus", 0, 0, 1, 1, 0, 99, 0),
  pulse: {
    t1: turret("Pulse Autocannon", "Single-barrel rapid kinetic", 40, 80),
    t2: turret("Twin-Link Shredder", "Twin barrels + Armor Shred", 70, 150),
    t3a: turret("Gatling Ricochet", "Rotary burst that bounces to a second enemy", 110, 220),
    t3b: turret("Heavy Gauss Repeater", "Burst slugs punch through a line", 130, 250),
  },
  tesla: {
    t1: turret("Arc Tesla Coil", "Single arc", 90, 210),
    t2: turret("Forked Arc", "Chains +2 targets and micro-stuns", 150, 280),
    t3a: turret("Storm Spire", "Leaves an electrified ground zone", 200, 360),
    t3b: turret("Siphon Coil", "Slowing arcs boost nearby special charge", 190, 340),
  },
  railgun: {
    t1: turret("Hyper Railgun", "Long-range sniper shot", 160, 390),
    t2: turret("Penetrator Rail", "Pierces every enemy on the beam line", 240, 500),
    t3a: turret("Singularity Rail", "Pulls nearby enemies toward the impact line", 320, 600),
    t3b: turret("Thermal Lance", "Ignites pierced targets with plasma trails", 340, 640),
  },
  mortar: {
    t1: turret("Plasma Mortar", "Splash shell", 80, 180),
    t2: turret("Cluster Shell", "Splits into 3 bomblets on impact", 130, 250),
    t3a: turret("Napalm Crater", "Burning plasma puddle deals DoT", 180, 320),
    t3b: turret("Concussion Siege", "Shockwave knockback and slow", 190, 330),
  },
  cryo: {
    t1: turret("Cryo Stasis Emitter", "Chilling pulse", 70, 140),
    t2: turret("Frost Nova", "Periodic freeze ring chills the field", 115, 200),
    t3a: turret("Shatter Field", "Frozen kills explode into ice shards", 155, 250),
    t3b: turret("Permafrost Beam", "Locks the fastest target near a halt", 160, 260),
  },
  prism: {
    t1: turret("Prism Beam Laser", "Steady beam", 110, 310),
    t2: turret("Ramp-Up Focus", "Beam thickens and heats while locked", 170, 400),
    t3a: turret("Split Prism", "Three simultaneous beams", 230, 480),
    t3b: turret("Solar Disintegrator", "Melts armor and detonates on kill", 240, 500),
  },
  emp: {
    t1: turret("EMP Disruptor", "Shield-stripping shock pulse", 80, 140),
    t2: turret("Pulse Cage", "Wider shock with a short stun", 110, 180),
    t3a: turret("Arc Cage", "Chains the shock and holds targets stunned", 150, 240),
    t3b: turret("Shield Breaker", "Heavy pulse that collapses energy shields", 160, 260),
  },
  flak: {
    t1: turret("Flak Battery", "Airburst shells", 55, 95),
    t2: turret("Twin Flak", "Faster airbursts", 80, 130),
    t3a: turret("Swarm Shredder", "Rapid bursts tuned for drone packs", 110, 170),
    t3b: turret("Flak Curtain", "Wide bursts that slow the cloud", 120, 180),
  },
  missile: {
    t1: turret("Seeker Battery", "Homing missile", 120, 160),
    t2: turret("Twin Seeker", "Two missiles per volley", 160, 220),
    t3a: turret("Hunter Lance", "Long-range armor and boss punch", 210, 300),
    t3b: turret("Cluster Rack", "Salvo that blankets a pack", 200, 280),
  },
  solarArray: gen("Solar Array", "Fixed panels", "Auto-tracking panels + brownout buffer", "Biome boost + neighbor efficiency aura"),
  fusion: gen("Fusion Reactor", "Geothermal core", "Containment boost + brownout buffer", "Biome boost + neighbor efficiency aura"),
  geothermal: gen("Geothermal Well", "Steam well", "Pressure boost + brownout buffer", "Vent boost + neighbor efficiency aura"),
  tidal: gen("Tidal Array", "River turbines", "Current boost + brownout buffer", "Rapids boost + neighbor efficiency aura"),
  nuclear: gen("Nuclear Core", "Fission pile", "Containment boost + brownout buffer", "Highland boost + neighbor efficiency aura"),
  relay: {
    t1: util("Overclock Relay", "Adjacent turrets fire faster", 18, 1, 3),
    t2: util("Overclock Relay Mk II", "Stronger adjacent fire-rate boost", 28, 1, 3),
    t3a: util("Overclock Relay Mk III", "Adjacent turrets also charge specials faster", 40, 1, 4),
  },
  radar: {
    t1: util("Scanner Array", "Pushes fog back", 12, 1, 3),
    t2: util("Scanner Array Mk II", "Wider fog reveal", 18, 1, 3),
    t3a: util("Scanner Array Mk III", "Reveals a broad ring and marks threats", 26, 1, 4),
  },
  refinery: {
    t1: util("Ore Refinery", "Adjacent mines yield more", 28, 1, 3),
    t2: util("Ore Refinery Mk II", "Stronger adjacent yield", 40, 1, 3),
    t3a: util("Ore Refinery Mk III", "Adjacent mines also refine packets", 54, 1, 4),
  },
  beacon: {
    t1: util("Repair Beacon", "Repairs nearby structures", 16, 1, 3),
    t2: util("Repair Beacon Mk II", "Faster nearby repairs", 24, 1, 3),
    t3a: util("Repair Beacon Mk III", "Repairs and a light shield pulse", 34, 1, 4),
  },
  windTurbine: gen("Wind Turbine", "Single rotor", "Dual rotors + brownout buffer", "Biome boost + neighbor efficiency aura"),
  waterMill: gen("Water Mill", "Single wheel", "Hydro-turbine overdrive + buffer", "Biome boost + neighbor efficiency aura"),
  extractor: {
    t1: util("Ore Extractor", "Single bore", 40, 1, 3),
    t2: util("Dual-Bore Drill", "Bonus rare/charged ore pulses", 75, 1.25, 3),
    t3a: util("Refinery Head", "Refined packets worth more on the belt", 120, 1.45, 3),
  },
  pylon: {
    t1: util("Relay Pylon", "Links the local grid", 5, 1, 4, 0, 0),
    t2: util("Long-Span Relay", "Longer range and more simultaneous links", 14, 1, 6, 0, 0.35),
    t3a: util("Active Router", "Active power routing and surge shield", 26, 1, 8, 0, 0.7),
  },
  capacitor: {
    t1: util("Capacitor Bank", "Stores surplus joules", 0, 1, 3, 1800),
    t2: util("Discharge Bank", "Faster discharge and a larger buffer", 10, 1, 4, 2600),
    t3a: util("Surge Shield Bank", "Surge-shields the local grid", 18, 1, 5, 3400),
  },
  transformer: {
    t1: util("Transformer", "Steps LV up to high voltage", 22, 1, 4),
    t2: util("Transformer Mk II", "Cleaner step-up and extra HV headroom", 28, 1, 5),
    t3a: util("Transformer Mk III", "High-voltage yard with surge buffer", 34, 1, 6),
  },
  conveyor: {
    t1: util("Conveyor Belt", "One input, one output", 0, 1, 1),
    t2: util("Fast Belt", "Ore rides faster", 0, 1, 1),
    t3a: util("Express Belt", "High-speed ore haul", 0, 1, 1),
  },
  merger: {
    t1: util("Conveyor Merger", "Two inputs, one output", 0, 1, 2),
    t2: util("Fast Merger", "Quicker merge and haul", 0, 1, 2),
    t3a: util("Express Merger", "High-speed dual intake", 0, 1, 2),
  },
};

function turret(name: string, behavior: string, drawW: number, fireDrawW: number): TierProfile {
  return { name, behavior, drawW, fireDrawW, genMult: 1, extractMult: 1, rangeBonus: 0, linkCap: 3, storeJ: 0 };
}

function util(
  name: string,
  behavior: string,
  drawW: number,
  extractMult: number,
  linkCap: number,
  storeJ = 0,
  rangeBonus = 0,
): TierProfile {
  return { name, behavior, drawW, fireDrawW: 0, genMult: 1, extractMult, rangeBonus, linkCap, storeJ };
}

function gen(name: string, t1: string, t2: string, t3: string): ProfileRow {
  return {
    t1: { name, behavior: t1, drawW: 0, fireDrawW: 0, genMult: 1, extractMult: 1, rangeBonus: 0, linkCap: 4, storeJ: 0 },
    t2: { name: `${name} Mk II`, behavior: t2, drawW: 0, fireDrawW: 0, genMult: 1.35, extractMult: 1, rangeBonus: 0, linkCap: 4, storeJ: 500 },
    t3a: { name: `${name} Mk III`, behavior: t3, drawW: 0, fireDrawW: 0, genMult: 1.75, extractMult: 1, rangeBonus: 0, linkCap: 5, storeJ: 900 },
  };
}

function same(
  name: string,
  behavior: string,
  drawW: number,
  fireDrawW: number,
  genMult: number,
  extractMult: number,
  rangeBonus: number,
  linkCap: number,
  storeJ: number,
): ProfileRow {
  const one = { name, behavior, drawW, fireDrawW, genMult, extractMult, rangeBonus, linkCap, storeJ };
  return { t1: one, t2: one, t3a: one };
}

export function isTurretKind(kind: StructureKind): boolean {
  return (
    kind === "pulse" ||
    kind === "tesla" ||
    kind === "railgun" ||
    kind === "mortar" ||
    kind === "cryo" ||
    kind === "prism" ||
    kind === "emp" ||
    kind === "flak" ||
    kind === "missile"
  );
}

export function profileFor(s: Pick<Structure, "kind" | "tier" | "branch">): TierProfile {
  const row = PROFILES[s.kind];
  if (s.tier <= 0) return row.t1;
  if (isTurretKind(s.kind) && s.branch) {
    if (s.branch === "b" && row.t3b) return row.t3b;
    return row.t3a;
  }
  if (s.tier === 1) return row.t2;
  if (s.branch === "b" && row.t3b) return row.t3b;
  return row.t3a;
}

export function nextProfile(s: Structure, branch?: TurretBranch): TierProfile | null {
  if (s.kind === "hq" || s.tier >= 2) return null;
  if (isTurretKind(s.kind)) {
    const pick = branch ?? s.branch;
    if (!pick) return null;
    return profileFor({ kind: s.kind, tier: Math.min(2, s.tier + 1), branch: pick });
  }
  if (s.tier <= 0) return profileFor({ kind: s.kind, tier: 1, branch: null });
  return profileFor({ kind: s.kind, tier: 2, branch: "a" });
}

export function peakWatts(s: Pick<Structure, "kind" | "tier" | "branch">): number {
  const p = profileFor(s);
  return p.drawW + p.fireDrawW;
}

export function wattDelta(s: Structure, branch?: TurretBranch): number {
  const next = nextProfile(s, branch);
  if (!next) return 0;
  const cur = profileFor(s);
  return next.drawW + next.fireDrawW - (cur.drawW + cur.fireDrawW);
}

export function formatWattDelta(delta: number): string {
  if (delta === 0) return "0W";
  return `${delta > 0 ? "+" : ""}${delta}W`;
}

export function upgradePreview(s: Structure, branch?: TurretBranch): string {
  if (s.tier >= 2) return "Max tier";
  if (isTurretKind(s.kind) && !branch && !s.branch) {
    const a = profileFor({ kind: s.kind, tier: 2, branch: "a" });
    const b = profileFor({ kind: s.kind, tier: 2, branch: "b" });
    return `Specialize · ${a.name} / ${b.name}`;
  }
  const next = nextProfile(s, branch);
  if (!next) return "Max tier";
  const delta = wattDelta(s, branch);
  if (delta === 0 && next.drawW + next.fireDrawW === 0) return `${next.name} · ${next.behavior}`;
  return `${formatWattDelta(delta)} · ${next.behavior}`;
}

export function branchPreview(s: Structure, branch: TurretBranch): string {
  const next = profileFor({ kind: s.kind, tier: 2, branch });
  const cur = profileFor(s);
  const delta = next.drawW + next.fireDrawW - (cur.drawW + cur.fireDrawW);
  return `${formatWattDelta(delta)} · ${next.behavior}`;
}

export function effectScale(powerRatio: number): number {
  return Math.max(0, Math.min(1, powerRatio));
}

export function storeCapacity(s: Pick<Structure, "kind" | "tier" | "branch">): number {
  return profileFor(s).storeJ;
}
