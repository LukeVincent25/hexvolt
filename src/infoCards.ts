import { branchChoices, drawWatts, genWatts, getDef, upgradeCost } from "./buildings";
import { GENERATOR_WIRE_FULL, generatorHasFreeOut, isPowerGenerator, outgoingWireCount } from "./power";
import { formatKJ, nextHqThreshold } from "./hqProgress";
import { branchPreview, profileFor, upgradePreview } from "./upgrades";
import { SPECIAL_NAMES, generatorUtilization, peakDrawW, receivedPowerW, showsPowerBar, turretCapStatus } from "./powerHud";
import { formatWatts, hexKey } from "./hex";
import { costBits, payLabel } from "./currency";
import { buildStats, pipeStats, placedStats, wireStats, type StatSquare } from "./statSquares";
import { terrainOverviewCopy, terrainTraitCopy, type TerrainTrait } from "./terrainCards";
import { ENEMY_INTEL, bossName, enemyDisplayName } from "./enemyIntel";
import {
  WIRE_TIERS,
  type EnemyKind,
  type GameState,
  type Structure,
  type StructureKind,
  type Tile,
  type WireTier,
} from "./types";

export type InfoCategory = "generators" | "utility" | "extractor" | "conveyors" | "turrets" | "core" | "wire" | "enemy";

export interface InfoCardModel {
  icon: string;
  name: string;
  category: string;
  categoryId: InfoCategory;
  cost: string;
  power: string;
  body: string;
  extras: string[];
  stats: StatSquare[];
  tierLabel?: string;
  tierClass?: string;
  live?: string;
}

const CATEGORY_OF: Record<StructureKind, InfoCategory> = {
  hq: "core",
  waterMill: "generators",
  windTurbine: "generators",
  solarArray: "generators",
  fusion: "generators",
  geothermal: "generators",
  tidal: "generators",
  nuclear: "generators",
  pylon: "utility",
  capacitor: "utility",
  transformer: "utility",
  extractor: "extractor",
  relay: "utility",
  radar: "utility",
  refinery: "utility",
  beacon: "utility",
  pulse: "turrets",
  tesla: "turrets",
  railgun: "turrets",
  mortar: "turrets",
  cryo: "turrets",
  prism: "turrets",
  emp: "turrets",
  flak: "turrets",
  missile: "turrets",
  conveyor: "conveyors",
  merger: "conveyors",
};

const CATEGORY_LABEL: Record<InfoCategory, string> = {
  generators: "Generators",
  utility: "Utility",
  extractor: "Extractor",
  conveyors: "Conveyors",
  turrets: "Turrets",
  core: "Command",
  wire: "Wire",
  enemy: "Enemy Intel",
};

const ATTACK_STYLE: Partial<Record<StructureKind, string>> = {
  pulse: "Fast twin-barrel autocannon. High fire rate, short reach.",
  tesla: "Chain lightning that jumps between nearby enemies.",
  railgun: "Long-range hyper-lance. Slow, heavy single shots. Needs high voltage from a Transformer.",
  mortar: "Arcing splash shells that punish clustered packs.",
  cryo: "Chill field with modest damage and a strong slow.",
  prism: "Ramping beam that cooks armor the longer it holds. Needs high voltage from a Transformer.",
  emp: "Shock pulse that strips shields and briefly stuns.",
  flak: "Airburst shells that punish drone packs.",
  missile: "Homing missiles with heavy hits on gunships and bosses. Needs high voltage from a Transformer.",
};

export const SPECIAL_BLURBS: Partial<Record<StructureKind, string>> = {
  pulse: "Bullet Storm — a rapid overdrive burst that shreds nearby enemies.",
  tesla: "EMP Chain Nova — arcs every enemy in range, slows them, and dumps a heavy shock.",
  railgun: "Orbital Hyper-Beam — a piercing lance that cuts a line through the wave.",
  mortar: "Cluster Barrage — three splash shells drop on the densest packs.",
  prism: "Solar Flare — the beam forks and burns up to three targets.",
  cryo: "Flash Freeze Pulse — freezes every enemy in range for 2 seconds.",
  emp: "Grid Blackout — a wide shock that collapses shields and stuns the field.",
  flak: "Sky Sweep — a curtain of airbursts across the firing arc.",
  missile: "Hunter Salvo — a volley of seekers on the densest threats.",
};

const REQUIREMENTS: Partial<Record<StructureKind, string>> = {
  hq: "Anchors the grid. 150 W — enough for one firing turret. Sends power on 1 wire; branch with a Relay Pylon. Surplus Watts charge the next Base Tier continuously, including between waves.",
  waterMill: "Must sit on a river hex. Rated 150 W for one turret. Sends power on 1 wire; branch with a Relay Pylon. Output follows current, drop, and channel width.",
  windTurbine: "Rated 150 W for one turret. Sends power on 1 wire; branch with a Relay Pylon. Output follows exposure, ridge height, and channeled airflow.",
  solarArray:
    "Rated 150 W for one turret. Sends power on 1 wire; branch with a Relay Pylon. Output follows open sky, glare, and cliff shade. A Solar Array with Solar Arrays on all six neighboring hexes fuses into a Concentrated Solar Mega-Array. Weak panels in that cluster lock at full rated output. Demolishing any panel returns the remaining panels to regular Solar Arrays.",
  fusion:
    "Rated 150 W for one turret. Sends power on 1 wire; branch with a Relay Pylon. Output follows heat, cooling water, and nearby crystal veins. The reactor needs all six neighboring hexes empty of buildings. Those six hexes stay clear while it stands. Wires can still connect to the reactor.",
  geothermal: "Rated 150 W for one turret. Sends power on 1 wire; branch with a Relay Pylon. Output follows steam fissures, highland heat, and nearby vents. Best on or beside a geothermal landmark.",
  tidal: "Must sit on a river hex. Rated 150 W for one turret. Sends power on 1 wire; branch with a Relay Pylon. Output follows current, rapids, and channel pinch.",
  nuclear:
    "Top-tier plant. Rated 150 W for one turret. Sends power on 1 wire; branch with a Relay Pylon. Output follows highland rock and nearby crystal veins. The core needs all six neighboring hexes empty of buildings. Those six hexes stay clear while it stands. Wires can still connect.",
  pylon: "Branches the grid. Draws 5 W to stay live. Use a Relay Pylon when a generator already has its 1 wire out.",
  transformer: "Steps standard grid power up to high voltage. Railguns, Prism Lasers, and Seeker Batteries only accept HV from a Transformer.",
  conveyor: "Tap claimed hexes to lay belts. New belts auto-align from extractors toward HQ and curve when the path turns. Tap a glowing side to retune.",
  merger: "Later belt junction. Auto-aligns two inputs and one output. Tap a glowing side to retune.",
  capacitor: "Stores surplus joules to ride out a brownout and backs turret Overcharge on its grid.",
  extractor: "Must sit on an iron, crystal, or rare resource node. Draws 40 W. Ore needs a conveyor route to HQ.",
  relay: "Adjacent turrets fire faster while this relay is powered. Draws 32 W.",
  radar: "Pushes fog of war back around its hex while powered. Draws 32 W.",
  refinery: "Adjacent extractors yield more ore while this refinery is powered. Draws 32 W.",
  beacon: "Repairs nearby structures over time while powered. Draws 32 W.",
};

const WIRE_USE: Record<WireTier, string> = {
  1: "Short local links between nearby nodes. Free copper, 600 W cap. Generators send only 1 wire out — branch with a Relay Pylon.",
  2: "Heavy trunk lines. Longer reach, 1800 W, and lower line loss for mid-game clusters.",
  3: "Ultra-high-wattage backbone. 5200 W, longest range, and zero line loss for late-wave grids.",
};

function powerLine(kind: StructureKind): string {
  const d = getDef(kind);
  if (d.isGenerator) return `Generates ${formatWatts(d.genW)} · 1 turret · 1 wire out`;
  if (kind === "capacitor") return "Stores 1800 J · backs Overcharge · no idle draw";
  if (d.isTurret) return `Draws ${formatWatts(d.drawW)} idle · ${formatWatts(d.drawW + d.fireDrawW)} firing`;
  return `Draws ${formatWatts(d.drawW)}`;
}

function tierLabel(s: Structure): { label: string; cls: string } {
  if (s.branch) {
    return s.tier >= 2
      ? s.branch === "b"
        ? { label: "PATH B+", cls: "is-t3b" }
        : { label: "PATH A+", cls: "is-t3a" }
      : s.branch === "b"
        ? { label: "PATH B", cls: "is-t3b" }
        : { label: "PATH A", cls: "is-t3a" };
  }
  if (s.tier >= 1) return { label: "T2", cls: "is-t2" };
  return { label: "T1", cls: "is-t1" };
}

function upgradeSummary(s: Structure, state?: GameState): string {
  if (s.kind === "hq") {
    if (!state) return "HQ upgrades by charging surplus Watts continuously, including between waves.";
    const need = nextHqThreshold(state.hqTier);
    const charge =
      need === null
        ? `Core Charge ${formatKJ(state.hqChargeKJ)} kJ · MAX`
        : `Core Charge ${formatKJ(state.hqChargeKJ)} / ${formatKJ(need)} kJ`;
    const rate =
      state.hqChargeRateW > 0.5
        ? `+${Math.round(state.hqChargeRateW)} W charging`
        : "0 W · grid at capacity";
    const stock = need === null ? "The core is at maximum tier." : "A full core charge raises the base tier.";
    return `Base Tier ${state.hqTier} · ${charge} · ${rate}. Surplus Watts fill the core. ${stock}`;
  }
  const cost = upgradeCost(s);
  const branches = branchChoices(s.kind);
  const live = profileFor(s);
  if (!cost) {
    const branch = branches?.find((b) => b.id === s.branch);
    return branch ? `Max tier · ${branch.name} · ${live.behavior}` : `Max tier · ${live.behavior}`;
  }
  if (branches && !s.branch) {
    return `Now: ${live.behavior} · Path A ${branches[0].name} ${branchPreview(s, "a")} / Path B ${branches[1].name} ${branchPreview(s, "b")}`;
  }
  return `Now: ${live.behavior} · Next: ${upgradePreview(s)}`;
}

export function buildInfoCard(kind: StructureKind): InfoCardModel {
  const d = getDef(kind);
  const cat = CATEGORY_OF[kind];
  const extras: string[] = [];
  if (REQUIREMENTS[kind]) extras.push(REQUIREMENTS[kind]!);
  if (d.isTurret) extras.push(ATTACK_STYLE[kind] ?? d.blurb);
  if (d.isTurret) extras.push("Uses Overcharge. A powered Capacitor must share this turret's grid before the special can charge or fire.");
  return {
    icon: kind,
    name: d.name,
    category: CATEGORY_LABEL[cat],
    categoryId: cat,
    cost: payLabel(costBits(d.costIron, d.costCrystal)),
    power: powerLine(kind),
    body: d.blurb,
    extras,
    stats: buildStats(kind),
  };
}

export function wireInfoCard(tier: WireTier): InfoCardModel {
  const d = WIRE_TIERS[tier];
  return {
    icon: "wire",
    name: d.name,
    category: "Wire",
    categoryId: "wire",
    cost: d.costIron || d.costCrystal ? `${payLabel(costBits(d.costIron, d.costCrystal))} / link` : "Free / link",
    power: `${d.capacityW} W max`,
    body: WIRE_USE[tier],
    extras: [d.lossPerHex > 0 ? `Line loss ${(d.lossPerHex * 100).toFixed(1)}% / hex` : "No line loss"],
    stats: wireStats(tier),
    tierLabel: `T${tier}`,
    tierClass: tier === 3 ? "is-t3a" : tier === 2 ? "is-t2" : "is-t1",
  };
}

export function pipeInfoCard(): InfoCardModel {
  return {
    icon: "pipe",
    name: "Resource Pipe",
    category: "Wires & Pipes",
    categoryId: "wire",
    cost: "Free / link",
    power: "Carries ore, not Watts",
    body: "Links Extractors to HQ through Relay Pylons so mined iron, crystal, and rare cores can flow home.",
    extras: [
      "Start on an Extractor, Relay, or HQ",
      "Tap a second valid endpoint in pipe range",
      "Relay Pylons stretch pipe reach to 3.4 hexes",
    ],
    stats: pipeStats(),
  };
}

export function placedInfoCard(state: GameState, structure: Structure): InfoCardModel {
  const base = buildInfoCard(structure.kind);
  const tile = state.tiles.get(hexKey(structure.q, structure.r));
  const tier = structure.kind === "hq" ? { label: `Base T${state.hqTier}`, cls: state.hqTier >= 3 ? "is-t3a" : state.hqTier >= 2 ? "is-t2" : "is-t1" } : tierLabel(structure);
  const extras = [...base.extras, `${profileFor(structure).name}: ${profileFor(structure).behavior}`, upgradeSummary(structure, state)];
  let live = "";
  if (tile && getDef(structure.kind).isGenerator) {
    const util = generatorUtilization(state, structure, tile);
    live = `Utilization ${Math.round(util.pct)}% · ${Math.round(util.drawnW)} W / ${Math.round(util.maxW)} W`;
    extras.unshift(util.affinity);
    if (isPowerGenerator(structure)) {
      const out = outgoingWireCount(state, structure.id);
      extras.unshift(
        generatorHasFreeOut(state, structure.id)
          ? `Wire out ${out}/1 · one turret per generator`
          : `Wire out 1/1 · ${GENERATOR_WIRE_FULL}`,
      );
      live += generatorHasFreeOut(state, structure.id) ? " · Wire 0/1" : " · Wire 1/1 · use a Relay Pylon";
    }
  } else if (showsPowerBar(structure)) {
    const peak = peakDrawW(structure);
    const recv = receivedPowerW(structure);
    const pct = Math.round(Math.max(0, Math.min(1, structure.powerFill ?? 0)) * 100);
    const unit = structure.kind === "capacitor" ? "J" : "W";
    live = `Power ${Math.round(recv)} ${unit} / ${Math.round(peak)} ${unit} (${pct}%)`;
    if (getDef(structure.kind).isTurret) {
      const special = SPECIAL_NAMES[structure.kind] ?? "Overcharge";
      const sp = Math.round(Math.max(0, Math.min(1, structure.specialCharge ?? 0)) * 100);
      const cap = turretCapStatus(state, structure);
      live += cap.backed ? ` · ${special} ${sp}% · Cap backed` : ` · ${special} locked · Need Cap`;
    }
  } else {
    live = `${Math.ceil(structure.hp)} HP · ${formatWatts(drawWatts(structure))}`;
  }
  if (tile && getDef(structure.kind).isGenerator) {
    base.power = `Output ${formatWatts(genWatts(structure, tile, state))}`;
  } else if (getDef(structure.kind).isTurret) {
    const p = profileFor(structure);
    base.power = `Draws ${formatWatts(p.drawW)} idle · ${formatWatts(p.drawW + p.fireDrawW)} firing`;
  } else {
    base.power = `Draws ${formatWatts(drawWatts(structure))}`;
  }
  return {
    ...base,
    extras,
    stats: placedStats(state, structure),
    tierLabel: tier.label,
    tierClass: tier.cls,
    live,
  };
}

export function terrainInfoCard(state: GameState, tile: Tile, trait?: TerrainTrait): InfoCardModel {
  const copy = trait ? terrainTraitCopy(state, tile, trait) : terrainOverviewCopy(state, tile);
  return {
    icon: "inspect",
    name: copy.title,
    category: copy.badge,
    categoryId: "core",
    cost: tile.resource ? tile.resource : "Terrain",
    power: `Elevation ${tile.elevation.toFixed(2)}`,
    body: copy.body,
    extras: copy.extras,
    stats: [],
  };
}

export function categoryOfKind(kind: StructureKind): InfoCategory {
  return CATEGORY_OF[kind];
}

export function enemyInfoCard(kind: EnemyKind, wave: number, bossId?: "titan" | "leviathan" | "dreadnought" | null): InfoCardModel {
  const intel = ENEMY_INTEL[kind];
  const name = enemyDisplayName(kind, bossId ?? (kind === "boss" ? (wave >= 20 ? "dreadnought" : wave >= 10 ? "leviathan" : "titan") : null));
  return {
    icon: "inspect",
    name,
    category: "Enemy Intel",
    categoryId: "enemy",
    cost: intel.role,
    power: intel.traits,
    body: intel.traits,
    extras: [`Counter: ${intel.counter}`, "Paths stay hidden — read the threat, not the route."],
    stats: [
      { kind: "special", label: "Role", value: intel.role.split(" ")[0] ?? intel.role, title: "Role", body: intel.role },
      { kind: "damage", label: "Trait", value: kind === "boss" ? "Core" : kind === "brute" ? "Armor" : kind === "shield" ? "Shield" : kind === "leech" ? "EMP" : kind === "splitter" ? "Split" : kind === "flanker" ? "Hover" : "Swarm", title: "Trait", body: intel.traits },
      { kind: "range", label: "Counter", value: kind === "shield" ? "Tesla" : kind === "brute" || kind === "boss" ? "Rail" : kind === "leech" ? "HV" : kind === "flanker" ? "Cryo" : kind === "splitter" ? "Mortar" : "Pulse", title: "Counter", body: intel.counter },
    ],
    live: kind === "boss" ? `${bossName(bossId)} · wave ${wave}` : `Wave ${wave} threat`,
  };
}
