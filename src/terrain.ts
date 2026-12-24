/** Terrain bonuses, landmarks, and geography-driven generator efficiency. */

import { HEX_DIRS, hexAdd, hexDist, hexKey } from "./hex";
import type { GameState, Landmark, StructureKind, Tile } from "./types";

const TURRET_KINDS = new Set<StructureKind>(["pulse", "tesla", "railgun", "mortar", "cryo", "prism", "emp", "flak", "missile"]);
const GENERATOR_KINDS = new Set<StructureKind>(["waterMill", "windTurbine", "solarArray", "fusion", "geothermal", "tidal", "nuclear"]);

export function isHighGround(tile: Tile | undefined): boolean {
  if (!tile) return false;
  return tile.biome === "highland" || tile.elevation >= 0.95;
}

export function isWindRidge(tile: Tile | undefined): boolean {
  return Boolean(tile && (tile.biome === "highland" || tile.biome === "ridge" || tile.landmark === "geothermal"));
}

export function isGeneratorKind(kind: StructureKind | null | undefined): boolean {
  return Boolean(kind && GENERATOR_KINDS.has(kind));
}

export function highGroundRangeMul(tile: Tile | undefined): number {
  return isHighGround(tile) ? 1.2 : 1;
}

export function highGroundDamageMul(tile: Tile | undefined): number {
  return isHighGround(tile) ? 1.15 : 1;
}

export function tileForStructure(state: GameState, q: number, r: number): Tile | undefined {
  return state.tiles.get(`${q},${r}`);
}

export function landmarkLabel(landmark: Landmark): string {
  switch (landmark) {
    case "geothermal":
      return "Geothermal Vent";
    case "saltflat":
      return "Solar Salt Flat";
    case "rapids":
      return "Hydro Rapids";
    case "bridge":
      return "River Bridge";
    case "relic":
      return "Ruined Relay Relic";
    case "capacitor":
      return "Ancient Capacitor";
    case "thicket":
      return "Dense Thicket";
    default:
      return "";
  }
}

function neighborTile(state: GameState, tile: Tile, dir: number): Tile | undefined {
  const d = HEX_DIRS[(dir + 6) % 6]!;
  return state.tiles.get(hexKey(tile.q + d.q, tile.r + d.r));
}

function neighborsOf(state: GameState, tile: Tile): Tile[] {
  return HEX_DIRS.map((d) => state.tiles.get(hexKey(tile.q + d.q, tile.r + d.r))).filter((t): t is Tile => Boolean(t));
}

export function prevailingWind(seed: number): number {
  return Math.abs(seed | 0) % 6;
}

export function sunDir(seed: number): number {
  return (prevailingWind(seed) + 2) % 6;
}

function isMountain(tile: Tile | undefined): boolean {
  return Boolean(tile && (tile.biome === "ridge" || tile.impassable));
}

function isHighWall(tile: Tile | undefined): boolean {
  return Boolean(tile && (isMountain(tile) || tile.biome === "highland" || tile.elevation >= 1.15));
}

export function isWindTunnel(state: GameState, tile: Tile): boolean {
  if (isMountain(tile) || tile.biome === "hq" || tile.biome === "stream") return false;
  for (let i = 0; i < 3; i++) {
    if (isMountain(neighborTile(state, tile, i)) && isMountain(neighborTile(state, tile, i + 3))) return true;
  }
  return false;
}

export function isLeeward(state: GameState, tile: Tile): boolean {
  const wind = prevailingWind(state.seed);
  return isHighWall(neighborTile(state, tile, wind));
}

export function isSolarShadowed(state: GameState, tile: Tile): boolean {
  const sun = sunDir(state.seed);
  const blocker = neighborTile(state, tile, sun);
  if (!blocker) return false;
  return (isMountain(blocker) || blocker.biome === "highland") && blocker.elevation > tile.elevation + 0.28;
}

export function hydroDrop(state: GameState, tile: Tile): boolean {
  if (tile.biome !== "stream") return false;
  if (tile.landmark === "rapids") return true;
  return neighborsOf(state, tile).some((n) => n.elevation > tile.elevation + 0.32 || n.biome === "ridge" || n.biome === "highland");
}

export function hydroNarrows(state: GameState, tile: Tile): boolean {
  if (tile.biome !== "stream") return false;
  const walls = neighborsOf(state, tile).filter((n) => isHighWall(n) || n.biome === "ridge").length;
  return walls >= 2;
}

export function hydroMarsh(state: GameState, tile: Tile): boolean {
  if (tile.biome !== "stream") return false;
  const water = neighborsOf(state, tile).filter((n) => n.biome === "stream").length;
  return water >= 4 && !hydroDrop(state, tile);
}

function nearestVentDist(state: GameState, tile: Tile): number {
  let best = 99;
  for (const other of state.tiles.values()) {
    if (other.landmark !== "geothermal") continue;
    best = Math.min(best, hexDist(tile, other));
  }
  return best;
}

function clamp01(n: number): number {
  return Math.max(0, Math.min(1, n));
}

export function generatorScore(state: GameState, kind: StructureKind, tile: Tile): number {
  if (kind === "windTurbine") {
    if (tile.biome === "stream" || tile.biome === "ridge") return 0.08;
    let score = 0.5;
    if (tile.biome === "plains") score = 0.52;
    if (tile.biome === "desert") score = 0.46;
    if (tile.biome === "highland" || tile.elevation >= 1.15) score = 0.86;
    if (isWindTunnel(state, tile)) score = Math.max(score, 0.96);
    if (isLeeward(state, tile) && !isWindTunnel(state, tile)) score = Math.min(score, 0.18);
    if (tile.landmark === "thicket") score = Math.min(score, 0.2);
    const open = neighborsOf(state, tile).filter((n) => !isHighWall(n) && n.biome !== "stream").length;
    if (open <= 2 && tile.biome !== "highland") score = Math.min(score, 0.28);
    return clamp01(score);
  }

  if (kind === "solarArray") {
    if (tile.biome === "stream" || tile.biome === "ridge") return 0.1;
    let score = 0.5;
    if (tile.biome === "plains") score = 0.5;
    if (tile.biome === "desert" || tile.landmark === "saltflat") score = 0.9;
    if (tile.biome === "highland" || tile.elevation >= 1.15) score = Math.max(score, 0.84);
    if (isSolarShadowed(state, tile)) score = Math.min(score, 0.16);
    if (tile.landmark === "thicket") score = Math.min(score, 0.18);
    const walls = neighborsOf(state, tile).filter((n) => isMountain(n)).length;
    if (walls >= 2) score = Math.min(score, 0.22);
    return clamp01(score);
  }

  if (kind === "waterMill" || kind === "tidal") {
    if (tile.biome !== "stream") return 0;
    if (hydroMarsh(state, tile)) return kind === "tidal" ? 0.18 : 0.22;
    if (hydroDrop(state, tile) || hydroNarrows(state, tile) || tile.landmark === "rapids") return kind === "tidal" ? 0.98 : 0.95;
    return kind === "tidal" ? 0.58 : 0.52;
  }

  if (kind === "geothermal") {
    const vent = nearestVentDist(state, tile);
    let score = 0.28;
    if (tile.landmark === "geothermal") score = 1;
    else if (vent <= 1) score = 0.78;
    else if (vent <= 2) score = 0.58;
    if (tile.biome === "highland" || tile.elevation >= 1.05) score = Math.max(score, 0.72);
    if (tile.biome === "stream") score = Math.min(score, 0.2);
    if (tile.biome === "plains" && vent > 2) score = Math.min(score, 0.26);
    return clamp01(score);
  }

  if (kind === "nuclear") {
    let score = 0.36;
    if (tile.biome === "highland" || tile.elevation >= 1.1) score = 0.78;
    if (tile.landmark === "geothermal") score = Math.max(score, 0.7);
    if (tile.resource === "crystal" || tile.resource === "rare") score = Math.min(1, score + 0.14);
    const vein = neighborsOf(state, tile).some((n) => n.resource === "crystal" || n.resource === "rare");
    if (vein) score = Math.min(1, score + 0.1);
    if (tile.biome === "stream") score = Math.min(score, 0.22);
    if (tile.biome === "plains") score = Math.min(score, 0.34);
    return clamp01(score);
  }

  if (kind === "fusion") {
    const vent = nearestVentDist(state, tile);
    let score = 0.34;
    if (tile.landmark === "geothermal") score = 1;
    else if (vent <= 1) score = 0.74;
    else if (vent <= 2) score = 0.56;
    else if (tile.biome === "highland") score = 0.48;
    if (tile.biome === "stream") score = Math.min(score, 0.18);
    if (tile.biome === "plains" && vent > 2) score = Math.min(score, 0.3);
    const cool = neighborsOf(state, tile).some((n) => n.biome === "stream");
    const vein = neighborsOf(state, tile).some((n) => n.resource === "crystal" || n.resource === "rare") || Boolean(tile.resource);
    if (cool) score = Math.min(1, score + 0.16);
    if (vein) score = Math.min(1, score + 0.12);
    if (!cool && tile.biome !== "highland" && tile.landmark !== "geothermal" && vent > 2) score = Math.min(score, 0.24);
    return clamp01(score);
  }

  return 0.5;
}

export function efficiencyMul(score: number): number {
  const s = clamp01(score);
  if (s <= 0.5) return 0.4 + (s / 0.5) * 0.6;
  return 1 + ((s - 0.5) / 0.5) * 0.9;
}

export function spectrumRgb(score: number): { r: number; g: number; b: number } {
  const s = clamp01(score);
  const stops = [
    { t: 0, r: 220, g: 38, b: 38 },
    { t: 0.25, r: 249, g: 115, b: 22 },
    { t: 0.5, r: 234, g: 179, b: 8 },
    { t: 0.75, r: 132, g: 204, b: 22 },
    { t: 1, r: 34, g: 197, b: 94 },
  ];
  let i = 0;
  while (i < stops.length - 2 && s > stops[i + 1]!.t) i += 1;
  const a = stops[i]!;
  const b = stops[i + 1]!;
  const u = (s - a.t) / Math.max(1e-6, b.t - a.t);
  return {
    r: Math.round(a.r + (b.r - a.r) * u),
    g: Math.round(a.g + (b.g - a.g) * u),
    b: Math.round(a.b + (b.b - a.b) * u),
  };
}

export function spectrumHex(score: number): number {
  const c = spectrumRgb(score);
  return (c.r << 16) | (c.g << 8) | c.b;
}

export function spectrumCss(score: number): string {
  const c = spectrumRgb(score);
  return `rgb(${c.r} ${c.g} ${c.b})`;
}

export function projectedWatts(state: GameState, kind: StructureKind, tile: Tile, baseW: number): number {
  return Math.max(1, Math.min(baseW, Math.round(baseW * efficiencyMul(generatorScore(state, kind, tile)))));
}

export function terrainFacts(tile: Tile, state?: GameState): string {
  const elev =
    tile.elevation >= 1.5 ? "high cliff" : tile.elevation >= 1.05 ? "raised mesa" : tile.elevation <= 0.12 ? "low basin" : "rolling ground";
  const bits = [elev];
  if (tile.landmark === "geothermal") bits.push("steam fissure");
  if (tile.landmark === "saltflat") bits.push("salt crust");
  if (tile.landmark === "rapids") bits.push("whitewater");
  if (tile.landmark === "bridge") bits.push("stone span");
  if (tile.landmark === "relic") bits.push("ruined mast");
  if (tile.landmark === "capacitor") bits.push("buried coil");
  if (tile.landmark === "thicket") bits.push("dense canopy");
  if (tile.biome === "stream") bits.push(tile.landmark === "rapids" ? "fast current" : "moving water");
  if (tile.biome === "ridge") bits.push("bare rock wall");
  if (tile.biome === "highland") bits.push("exposed crest");
  if (tile.biome === "desert") bits.push("open glare");
  if (tile.biome === "plains") bits.push("open grass");
  if (state && isWindTunnel(state, tile)) bits.push("channeled airflow");
  if (state && isLeeward(state, tile)) bits.push("sheltered lee");
  if (state && isSolarShadowed(state, tile)) bits.push("cliff shade");
  if (tile.resource === "iron") bits.push("alloy seam");
  if (tile.resource === "crystal") bits.push("crystal vein");
  if (tile.resource === "rare") bits.push("rare core");
  return bits.join(" · ");
}

export function terrainHint(tile: Tile): string | null {
  return terrainFacts(tile);
}

export function synergyBadges(kind: StructureKind, tile: Tile | undefined): string[] {
  if (!tile) return [];
  const badges: string[] = [];
  if (TURRET_KINDS.has(kind) && isHighGround(tile)) {
    badges.push("HIGH GROUND +20% RNG");
    badges.push("HIGH GROUND +15% DMG");
  }
  if (kind === "extractor" && tile.resource) badges.push("RESOURCE VEIN");
  if (kind === "geothermal" && (tile.landmark === "geothermal" || tile.biome === "highland")) badges.push("HEAT VENT");
  if (kind === "tidal" && (tile.landmark === "rapids" || tile.biome === "stream")) badges.push("FAST CURRENT");
  if (kind === "nuclear" && (tile.biome === "highland" || tile.resource)) badges.push("CORE SITE");
  return badges;
}

export function claimLandmarkReward(state: GameState, tile: Tile): string | null {
  if (tile.landmark === "relic") {
    state.iron += 28;
    state.crystal += 6;
    tile.landmark = "none";
    return "Relay relic salvaged · +28 iron · +6 crystal";
  }
  if (tile.landmark === "capacitor") {
    state.relicBonusW += 40;
    tile.landmark = "none";
    return "Ancient capacitor online · +40 W HQ bus";
  }
  return null;
}

export function windTunnelTiles(state: GameState): Tile[] {
  return [...state.tiles.values()].filter((t) => isWindTunnel(state, t));
}

export function hexOffset(tile: Tile, dir: number): { q: number; r: number } {
  return hexAdd(tile, HEX_DIRS[(dir + 6) % 6]!);
}
