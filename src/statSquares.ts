import { drawWatts, effectiveDamage, effectiveRange, genWatts, getDef, sellValue } from "./buildings";
import { peakWatts, profileFor, storeCapacity } from "./upgrades";
import { extractorLinked } from "./economy";
import { formatWatts, hexKey } from "./hex";
import { SPECIAL_NAMES, generatorUtilization, peakDrawW, receivedPowerW, showsPowerBar, turretCapStatus } from "./powerHud";
import { costBits, payLabel, type PayBits } from "./currency";
import {
  generatorScore,
  hydroDrop,
  hydroNarrows,
  isLeeward,
  isSolarShadowed,
  isWindTunnel,
  landmarkLabel,
} from "./terrain";
import { terrainTraitCopy, type TerrainTrait } from "./terrainCards";
import {
  CAPACITOR_JOULES,
  PIPE_RANGE,
  WIRE_TIERS,
  type GameState,
  type Structure,
  type StructureKind,
  type Tile,
  type WireTier,
} from "./types";
const SPECIAL_BLURBS: Partial<Record<StructureKind, string>> = {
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

export type StatKind = "damage" | "range" | "rate" | "power" | "util" | "cost" | "special";

export interface StatSquare {
  kind: StatKind;
  label: string;
  value: string;
  title: string;
  body: string;
  pay?: PayBits;
  trait?: TerrainTrait;
}

const ICONS: Record<StatKind, string> = {
  damage: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="7.2"/><circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none"/><path d="M12 2.6v3.2M12 18.2v3.2M2.6 12h3.2M18.2 12h3.2"/><path d="M16.8 7.2 19.4 4.6M4.6 19.4l2.6-2.6"/></svg>`,
  range: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="8.2"/><circle cx="12" cy="12" r="4.6"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><path d="M12 3.8v2.2M20.2 12h-2.2"/></svg>`,
  rate: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M13.2 2.8 6.4 13.1h5.1L10.6 21.2l7.2-11.2h-5.2z"/><path d="M4.2 8.4h3.1M3.4 12h2.6M4.2 15.6h3.1"/></svg>`,
  power: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M13.4 2.6 6.8 13h4.6L10.2 21.4 17.4 10.6h-4.8z"/><path d="M4.4 18.6c1.6-2.4 3.2.8 4.8-1.4"/></svg>`,
  util: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M13.4 2.6 6.8 13h4.6L10.2 21.4 17.4 10.6h-4.8z"/><path d="M18.6 16.4a4.2 4.2 0 1 1-1.4-3.1"/><path d="M18.8 12.2v3.2h-3.1"/></svg>`,
  cost: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3.2 19.2 7.4v9.2L12 20.8 4.8 16.6V7.4z"/><path d="M12 8.1 15.4 12 12 15.9 8.6 12z"/></svg>`,
  special: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3.1 14.2 8.6 20.2 9.1 15.7 13l1.5 5.8L12 16.1 6.8 18.8 8.3 13 3.8 9.1 9.8 8.6z"/><path d="M18.8 3.4v2.4M20 4.6h-2.4"/></svg>`,
};

export function statIcon(kind: StatKind): string {
  return ICONS[kind];
}

function yieldRate(resource: Tile["resource"]): { value: string; pay: PayBits } {
  if (resource === "crystal") return { value: "0.55/s", pay: { crystal: 0.55, suffix: "/s" } };
  if (resource === "rare") return { value: "0.35/s", pay: { rare: 0.35, suffix: "/s" } };
  return { value: "1.6/s", pay: { iron: 1.6, suffix: "/s", showIron: true } };
}

const DAMAGE_BODY =
  "Damage is the hit value of each shot. DPS is that damage times shots per second. Power saturation scales both: a starved turret fires slower and hits softer, while a 100% juiced gun deals its full listed damage.";

const RANGE_BODY =
  "Range is the firing or coverage radius in hexes. Each upgrade tier adds about 8% reach, and some Tier 3 paths stretch it further. Terrain does not block shots, but fog hides targets until the hex is revealed.";

const RATE_BODY =
  "Fire rate is shots per second, the inverse of the cycle interval. Power ratio scales the cooldown, so an underpowered turret cycles slower than its listed rate.";

const POWER_BODY =
  "Watts flow from generators through wires to every connected load. Underpowered machines receive a reduced power ratio and run weak. At 100% juiced the machine is fully supplied and turrets fire at full rate. Overcharge also needs a powered Capacitor on the same grid.";

const UTIL_BODY =
  "Utilization is the share of this generator's Watt output currently drawn by connected loads. Near 100% the grid is tight. Crossing 100%, or a brownout, throttles every load on the network.";

const COST_BODY =
  "Build cost is the iron, crystal, and rare spent to place or upgrade. Extractor yield is ore per second once the mine is powered and belted home. Salvage is the refund when you sell.";

function specialBody(kind?: StructureKind): string {
  const named = kind ? SPECIAL_NAMES[kind] : undefined;
  const blurb = kind ? SPECIAL_BLURBS[kind] : undefined;
  const detail = named && blurb ? ` This turret's special is ${named}: ${blurb}` : "";
  return `This turret uses Overcharge. Staying at 100% power charges the special over about 4.4 seconds, but only while a powered Capacitor is wired onto the same grid. At full charge, tap Overdrive or wait a moment for it to fire.${detail} Without a Capacitor the turret still fires normally and cannot arm Overcharge. Dropping below full juice or losing Capacitor backing drains the charge.`;
}

function biomeBody(tile?: Tile, kind?: StructureKind): string {
  if (kind === "waterMill") {
    return tile?.landmark === "rapids"
      ? "This mill sits in fast whitewater, so the wheel turns harder than on a calm reach."
      : "Water Mills draw power from river current, drop, and how tightly the channel is pinched.";
  }
  if (kind === "windTurbine") {
    return tile?.biome === "highland"
      ? "This turbine stands on an exposed crest where airflow stays strong."
      : "Wind Turbines follow exposure, ridge height, sheltered lee, and channeled passes.";
  }
  if (kind === "solarArray") {
    return tile?.biome === "desert" || tile?.landmark === "saltflat"
      ? "This array sits under open glare with little shade on the panels."
      : "Solar Arrays follow open sky, salt glare, cliff shade, and canopy cover.";
  }
  if (kind === "fusion") {
    return tile?.landmark === "geothermal"
      ? "This reactor sits on a steam fissure and draws heat straight from the ground."
      : "Fusion Reactors follow ground heat, cooling water, and nearby crystal veins.";
  }
  if (kind === "geothermal") {
    return tile?.landmark === "geothermal" || tile?.biome === "highland"
      ? "This well sits on hot ground and draws steam straight from the fissure."
      : "Geothermal Wells follow steam fissures, highland heat, and nearby vents.";
  }
  if (kind === "tidal") {
    return tile?.landmark === "rapids"
      ? "This array sits in whitewater, so the turbines spin harder than on a calm reach."
      : "Tidal Arrays draw power from river current, rapids, and channel pinch.";
  }
  if (kind === "nuclear") {
    return tile?.biome === "highland"
      ? "This core sits on highland rock with room for its six-hex clearance ring."
      : "Nuclear Cores follow highland rock and nearby crystal veins, and need six empty neighbor hexes.";
  }
  return "Generator output follows the geography of the hex it occupies.";
}

export function damageStat(damage: number, interval: number): StatSquare {
  const dps = interval > 0 ? damage / interval : damage;
  return {
    kind: "damage",
    label: "Damage",
    value: `${damage.toFixed(0)} · ${dps.toFixed(0)} DPS`,
    title: "Damage / DPS",
    body: DAMAGE_BODY,
  };
}

export function rangeStat(range: number, label = "Range"): StatSquare {
  return {
    kind: "range",
    label,
    value: `${range.toFixed(1)} hx`,
    title: "Range",
    body: RANGE_BODY,
  };
}

export function rateStat(interval: number): StatSquare {
  const sps = interval > 0 ? 1 / interval : 0;
  return {
    kind: "rate",
    label: "Fire Rate",
    value: `${sps.toFixed(1)}/s`,
    title: "Fire Rate / Speed",
    body: RATE_BODY,
  };
}

export function powerStat(value: string, label = "Power", watts?: number): StatSquare {
  return {
    kind: "power",
    label,
    value,
    title: "Power",
    body: POWER_BODY,
    pay: watts == null || value.includes("–") || value.includes("/") ? undefined : { watts, prefix: value.startsWith("+") ? "+" : undefined },
  };
}

export function utilStat(pct: number, drawnW: number, maxW: number, overload: boolean): StatSquare {
  return {
    kind: "util",
    label: "Utilization",
    value: overload ? `${Math.round(pct)}% HOT` : `${Math.round(pct)}%`,
    title: "Utilization %",
    body: `${UTIL_BODY} This generator is drawing ${Math.round(drawnW)} W of ${Math.round(maxW)} W.`,
  };
}

export function costStat(value: string, label = "Cost", pay?: PayBits): StatSquare {
  return {
    kind: "cost",
    label,
    value,
    title: label === "Yield" ? "Yield" : label === "Salvage" ? "Salvage" : "Cost / Yield / Salvage",
    body: COST_BODY,
    pay,
  };
}

export function specialStat(value: string, label: string, body: string): StatSquare {
  return {
    kind: "special",
    label,
    value,
    title: label,
    body,
  };
}

export function buildStats(kind: StructureKind): StatSquare[] {
  const d = getDef(kind);
  const stats: StatSquare[] = [costStat(payLabel(costBits(d.costIron, d.costCrystal)), "Cost", costBits(d.costIron, d.costCrystal))];
  if (d.isGenerator) {
    stats.push(powerStat(`+${formatWatts(d.genW)}`, "Output", d.genW));
    stats.push(specialStat("1 wire", "Out", "This generator sends power on only 1 wire. Branch the rest of the base through a Relay Pylon."));
    stats.push(specialStat("Geo", "Terrain", biomeBody(undefined, kind)));
  } else if (kind === "capacitor") {
    stats.push(powerStat(`${CAPACITOR_JOULES} J`, "Capacity"));
    stats.push(powerStat("0 W", "Draw", 0));
    stats.push(specialStat("Overcharge", "Turrets", "A powered Capacitor on a grid lets every turret on that network arm Overcharge specials. Without one, those guns stay in normal fire."));
  } else if (kind === "extractor") {
    stats.push(powerStat(formatWatts(d.drawW), "Draw", d.drawW));
    stats.push(costStat("1.6/s", "Yield", { iron: 1.6, suffix: "/s", showIron: true }));
    stats.push(specialStat("Belts", "Haul", "Ore rides full-hex conveyor belts. Belts auto-align from the mine toward HQ and curve across neighboring sides. Without a route to HQ, the mine cannot deliver."));
  } else if (kind === "pylon") {
    stats.push(powerStat(formatWatts(d.drawW), "Draw", d.drawW));
    stats.push(rangeStat(d.wireRange, "Wire"));
  } else if (kind === "transformer") {
    stats.push(powerStat(formatWatts(d.drawW), "Draw", d.drawW));
    stats.push(specialStat("HV", "Voltage", "Steps standard power up to high voltage. Railguns, Prism Lasers, and Seekers only accept HV."));
  } else if (d.isTurret) {
    stats.push(damageStat(d.damage, d.fireInterval));
    stats.push(rangeStat(d.attackRange));
    stats.push(rateStat(d.fireInterval));
    stats.push(powerStat(`${d.drawW}–${d.drawW + d.fireDrawW} W`, "Draw", d.drawW + d.fireDrawW));
    stats.push(specialStat(SPECIAL_NAMES[kind] ?? "Overcharge", "Special", specialBody(kind)));
  } else {
    stats.push(powerStat(formatWatts(d.drawW), "Draw", d.drawW));
  }
  return stats;
}

export function wireStats(tier: WireTier): StatSquare[] {
  const d = WIRE_TIERS[tier];
  return [
    costStat(d.costIron || d.costCrystal ? `${payLabel(costBits(d.costIron, d.costCrystal))} / link` : "Free / link", "Cost", d.costIron || d.costCrystal ? costBits(d.costIron, d.costCrystal, 0, { suffix: "/ link" }) : undefined),
    powerStat(`${d.capacityW} W`, "Capacity", d.capacityW),
    rangeStat(d.range, "Range"),
    specialStat(d.lossPerHex > 0 ? `${(d.lossPerHex * 100).toFixed(1)}%/hx` : "None", "Line Loss", POWER_BODY),
  ];
}

export function pipeStats(): StatSquare[] {
  return [
    costStat("Free / link"),
    rangeStat(PIPE_RANGE, "Pipe"),
      specialStat("Ore flow", "Yield", "Conveyor belts carry mined iron, crystal, and rare cores from Extractors to HQ. Belts auto-align and curve with the path. Without a belt route, the mine cannot deliver."),
    powerStat("No Watts", "Power"),
  ];
}

export function placedStats(state: GameState, structure: Structure): StatSquare[] {
  const d = getDef(structure.kind);
  const tile = state.tiles.get(hexKey(structure.q, structure.r));
  const stats: StatSquare[] = [];
  if (d.isTurret) {
    stats.push(damageStat(effectiveDamage(structure, state), d.fireInterval));
    stats.push(rangeStat(effectiveRange(structure, state)));
    stats.push(rateStat(d.fireInterval));
  }
  if (d.isGenerator && tile) {
    stats.push(powerStat(`+${formatWatts(genWatts(structure, tile, state))}`, "Output", Math.round(genWatts(structure, tile, state))));
    const util = generatorUtilization(state, structure, tile);
    stats.push(utilStat(util.pct, util.drawnW, util.maxW, util.overload));
    stats.push(specialStat("Live", "Terrain", biomeBody(tile, structure.kind)));
  } else if (structure.kind === "capacitor") {
    stats.push(powerStat(`${Math.round(structure.storedJ)} / ${storeCapacity(structure)} J`, "Capacity"));
    if (peakWatts(structure) > 0) stats.push(powerStat(formatWatts(drawWatts(structure)), "Draw", Math.round(drawWatts(structure))));
  } else if (showsPowerBar(structure)) {
    const peak = peakDrawW(structure);
    const recv = receivedPowerW(structure);
    const pct = Math.round(Math.max(0, Math.min(1, structure.powerFill ?? 0)) * 100);
    stats.push(powerStat(`${Math.round(recv)}/${Math.round(peak)} W`, pct >= 100 ? "Juiced" : "Power", Math.round(peak)));
    if (getDef(structure.kind).isTurret) {
      const p = profileFor(structure);
      stats.push(powerStat(`${p.drawW}–${p.drawW + p.fireDrawW} W`, "Draw", p.drawW + p.fireDrawW));
    }
  } else {
    stats.push(powerStat(formatWatts(drawWatts(structure)), "Draw", Math.round(drawWatts(structure))));
  }
  if (structure.kind === "extractor" && tile) {
    const y = yieldRate(tile.resource);
    const linked = extractorLinked(state, structure.id);
    stats.push(costStat(linked ? y.value : "No belt", "Yield", linked ? y.pay : undefined));
  }
  if (d.isTurret) {
    const cap = turretCapStatus(state, structure);
    const sp = Math.round(Math.max(0, Math.min(1, structure.specialCharge ?? 0)) * 100);
    stats.push(specialStat(cap.backed ? `${sp}%` : "Need Cap", "Special", `${specialBody(structure.kind)} ${cap.detail}`));
  }
  if (structure.kind !== "hq") {
    const refund = sellValue(structure);
    stats.push(costStat(payLabel(costBits(refund.iron, refund.crystal)), "Salvage", costBits(refund.iron, refund.crystal)));
  }
  return stats;
}

export function inspectStats(state: GameState): StatSquare[] {
  const pipe = state.selectedPipeId ? state.pipes.find((p) => p.id === state.selectedPipeId) : undefined;
  if (pipe && !state.selectedHex) {
    return [
      specialStat("Linked", "Yield", "This Resource Pipe is carrying ore toward HQ. Delete it to snip the route; extractors stop delivering if no path remains."),
      rangeStat(PIPE_RANGE, "Pipe"),
      costStat("Free", "Cost"),
      powerStat("No Watts", "Power"),
    ];
  }
  const wire = state.selectedWireId ? state.wires.find((w) => w.id === state.selectedWireId) : undefined;
  if (wire && !state.selectedHex) {
    const def = WIRE_TIERS[wire.tier];
    return [
      powerStat(`${Math.round(wire.flowW)} / ${wire.capacityW} W`, "Flow", Math.round(wire.capacityW)),
      rangeStat(def.range, "Range"),
      costStat(def.costIron || def.costCrystal ? payLabel(costBits(def.costIron, def.costCrystal)) : "Free", "Cost", def.costIron || def.costCrystal ? costBits(def.costIron, def.costCrystal) : undefined),
      specialStat(wire.overloaded ? "Overload" : "Stable", "Special", wire.overloaded ? "This wire is overloaded. Flow above capacity heats the line and can brown out the loads behind it." : POWER_BODY),
    ];
  }
  const sid = state.selectedStructureId;
  const structure = sid ? state.structures.get(sid) : undefined;
  if (structure?.kind === "hq") {
    const tile = state.tiles.get(hexKey(structure.q, structure.r));
    const output = tile ? genWatts(structure, tile, state) + (state.relicBonusW || 0) : 0;
    return [
      powerStat(`+${formatWatts(Math.max(1, Math.round(output)))}`, "Base Output", Math.round(output)),
      powerStat(`${Math.round(state.grid.demandW)} W`, "Grid Load", Math.round(state.grid.demandW)),
    ];
  }
  if (structure) return placedStats(state, structure);
  const hex = state.selectedHex;
  const tile = hex ? state.tiles.get(hexKey(hex.q, hex.r)) : undefined;
  if (tile) return terrainStats(state, tile);
  return [];
}

function terrainStat(state: GameState, tile: Tile, trait: TerrainTrait, kind: StatKind, label: string, value: string): StatSquare {
  const copy = terrainTraitCopy(state, tile, trait);
  return { kind, label, value, title: copy.title, body: `${copy.body} ${copy.extras.join(" ")}`.trim(), trait };
}

export function terrainStats(state: GameState, tile: Tile): StatSquare[] {
  const stats: StatSquare[] = [
    terrainStat(state, tile, "elev", "range", "Elevation", tile.elevation.toFixed(2)),
    terrainStat(state, tile, "biome", "special", "Biome", tile.biome === "stream" ? "River" : tile.biome === "desert" ? "Salt" : tile.biome === "highland" ? "Mesa" : tile.biome === "ridge" ? "Canyon" : tile.biome === "hq" ? "HQ" : "Plains"),
    terrainStat(state, tile, "wind", "rate", "Wind", `${Math.round(generatorScore(state, "windTurbine", tile) * 100)}%`),
    terrainStat(state, tile, isSolarShadowed(state, tile) ? "shade" : "sun", "util", "Sun", `${Math.round(generatorScore(state, "solarArray", tile) * 100)}%`),
  ];
  if (tile.biome === "stream" || tile.landmark === "rapids" || hydroDrop(state, tile) || hydroNarrows(state, tile)) {
    stats.push(terrainStat(state, tile, "river", "power", "River", tile.landmark === "rapids" || hydroDrop(state, tile) ? "Rapids" : "Current"));
  }
  if (tile.landmark === "geothermal" || tile.biome === "highland") {
    stats.push(terrainStat(state, tile, "vent", "special", "Vent", tile.landmark === "geothermal" ? "Vent" : "Heat"));
  }
  if (tile.landmark && tile.landmark !== "none") {
    stats.push(terrainStat(state, tile, "landmark", "special", "Mark", landmarkLabel(tile.landmark).split(" ")[0] ?? "Mark"));
  }
  if (tile.resource) {
    const pay: PayBits = tile.resource === "crystal" ? { crystal: 1 } : tile.resource === "rare" ? { rare: 1 } : { iron: 1, showIron: true };
    stats.push({
      ...terrainStat(state, tile, "resource", "cost", "Deposit", tile.resource),
      pay,
    });
  }
  if (isWindTunnel(state, tile)) stats.push(terrainStat(state, tile, "tunnel", "rate", "Tunnel", "Peak"));
  if (isLeeward(state, tile)) stats.push(terrainStat(state, tile, "lee", "rate", "Lee", "Low"));
  stats.push(terrainStat(state, tile, "efficiency", "util", "Rating", `${Math.round(Math.max(generatorScore(state, "windTurbine", tile), generatorScore(state, "solarArray", tile)) * 100)}%`));
  return stats;
}
