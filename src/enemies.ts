import {
  dist,
  getTile,
  hexDist,
  hexKey,
  hexNeighbors,
  hexToPixel,
  inMap,
  parseKey,
  uid,
} from "./hex";
import { hash2, mulberry32 } from "./rng";
import { bossIdForWave, bossName } from "./enemyIntel";
import { hqImpactHeight } from "./flight";
import {
  HEX_SIZE,
  MAX_WAVES,
  WAVE_GAP_SECONDS,
  type Enemy,
  type EnemyKind,
  type GameState,
  type Hex,
  type Particle,
  type StructureKind,
  type WavePlan,
} from "./types";

const HQ: Hex = { q: 0, r: 0 };
const WAYPOINT_CLOSE = 5;
const TOAST_CLEAR = 2.6;
const RECOIL_DECAY = 9;
const HQ_DIVE_START = HEX_SIZE * 1.08;
const HQ_IMPACT_R = 8.5;
const HQ_DIVE_SPEED = 1.38;
const PARTICLE_SOFT_CAP = 260;

interface HqDive {
  startDist: number;
  seed: number;
}

const hqDives = new Map<string, HqDive>();

function diveProgress(dive: HqDive, x: number, y: number): number {
  const d = dist(x, y, 0, 0);
  const span = Math.max(1, dive.startDist - HQ_IMPACT_R);
  return Math.max(0, Math.min(1, 1 - (d - HQ_IMPACT_R) / span));
}

/** 0 while cruising, 1 at HQ hull impact. Used by combat aim and the renderer. */
export function hqDiveAmountLive(enemy: Enemy): number {
  const dive = hqDives.get(enemy.id);
  if (!dive) return 0;
  return diveProgress(dive, enemy.x, enemy.y);
}

const HQ_DAMAGE: Record<EnemyKind, number> = {
  swarmer: 4,
  brute: 12,
  shield: 7,
  flanker: 6,
  leech: 5,
  splitter: 9,
  shard: 3,
  boss: 22,
  drone: 3,
  gunship: 14,
  interceptor: 8,
  carrier: 10,
  disruptor: 6,
};

const TURRET_KINDS = new Set<StructureKind>([
  "pulse",
  "tesla",
  "railgun",
  "mortar",
  "cryo",
  "prism",
  "emp",
  "flak",
  "missile",
]);

const WAVE_COMPS: { kind: EnemyKind; count: number }[][] = [
  [
    { kind: "swarmer", count: 7 },
    { kind: "drone", count: 3 },
  ],
  [
    { kind: "swarmer", count: 8 },
    { kind: "drone", count: 6 },
    { kind: "flanker", count: 2 },
  ],
  [
    { kind: "swarmer", count: 7 },
    { kind: "drone", count: 6 },
    { kind: "brute", count: 2 },
    { kind: "interceptor", count: 1 },
  ],
  [
    { kind: "drone", count: 8 },
    { kind: "shield", count: 2 },
    { kind: "flanker", count: 3 },
    { kind: "disruptor", count: 2 },
  ],
  [
    { kind: "swarmer", count: 6 },
    { kind: "drone", count: 6 },
    { kind: "gunship", count: 1 },
    { kind: "boss", count: 1 },
  ],
  [
    { kind: "drone", count: 10 },
    { kind: "leech", count: 2 },
    { kind: "disruptor", count: 3 },
    { kind: "flanker", count: 3 },
  ],
  [
    { kind: "swarmer", count: 6 },
    { kind: "carrier", count: 2 },
    { kind: "interceptor", count: 3 },
    { kind: "shield", count: 2 },
  ],
  [
    { kind: "drone", count: 12 },
    { kind: "gunship", count: 2 },
    { kind: "leech", count: 3 },
    { kind: "flanker", count: 4 },
  ],
  [
    { kind: "carrier", count: 3 },
    { kind: "splitter", count: 2 },
    { kind: "interceptor", count: 4 },
    { kind: "disruptor", count: 3 },
  ],
  [
    { kind: "drone", count: 10 },
    { kind: "gunship", count: 2 },
    { kind: "shield", count: 3 },
    { kind: "leech", count: 3 },
    { kind: "boss", count: 1 },
  ],
  [
    { kind: "drone", count: 14 },
    { kind: "flanker", count: 5 },
    { kind: "carrier", count: 3 },
    { kind: "disruptor", count: 3 },
  ],
  [
    { kind: "gunship", count: 3 },
    { kind: "interceptor", count: 4 },
    { kind: "carrier", count: 3 },
    { kind: "leech", count: 4 },
  ],
  [
    { kind: "drone", count: 16 },
    { kind: "flanker", count: 5 },
    { kind: "gunship", count: 3 },
    { kind: "interceptor", count: 4 },
  ],
  [
    { kind: "drone", count: 14 },
    { kind: "disruptor", count: 5 },
    { kind: "carrier", count: 4 },
    { kind: "flanker", count: 5 },
    { kind: "gunship", count: 2 },
  ],
  [
    { kind: "drone", count: 14 },
    { kind: "gunship", count: 3 },
    { kind: "interceptor", count: 4 },
    { kind: "disruptor", count: 4 },
    { kind: "carrier", count: 3 },
    { kind: "flanker", count: 4 },
    { kind: "boss", count: 1 },
  ],
  [
    { kind: "drone", count: 16 },
    { kind: "flanker", count: 6 },
    { kind: "gunship", count: 3 },
    { kind: "leech", count: 4 },
    { kind: "disruptor", count: 3 },
  ],
  [
    { kind: "carrier", count: 4 },
    { kind: "splitter", count: 3 },
    { kind: "interceptor", count: 5 },
    { kind: "disruptor", count: 4 },
    { kind: "gunship", count: 3 },
  ],
  [
    { kind: "drone", count: 18 },
    { kind: "flanker", count: 6 },
    { kind: "gunship", count: 4 },
    { kind: "leech", count: 4 },
  ],
  [
    { kind: "disruptor", count: 5 },
    { kind: "carrier", count: 4 },
    { kind: "interceptor", count: 5 },
    { kind: "gunship", count: 3 },
    { kind: "splitter", count: 2 },
  ],
  [
    { kind: "drone", count: 12 },
    { kind: "gunship", count: 4 },
    { kind: "shield", count: 4 },
    { kind: "leech", count: 4 },
    { kind: "disruptor", count: 4 },
    { kind: "boss", count: 1 },
  ],
  [
    { kind: "drone", count: 18 },
    { kind: "flanker", count: 7 },
    { kind: "gunship", count: 4 },
    { kind: "interceptor", count: 5 },
    { kind: "carrier", count: 4 },
  ],
  [
    { kind: "disruptor", count: 6 },
    { kind: "leech", count: 5 },
    { kind: "gunship", count: 4 },
    { kind: "interceptor", count: 5 },
    { kind: "carrier", count: 4 },
  ],
  [
    { kind: "drone", count: 20 },
    { kind: "flanker", count: 6 },
    { kind: "gunship", count: 4 },
    { kind: "disruptor", count: 5 },
    { kind: "splitter", count: 3 },
  ],
  [
    { kind: "gunship", count: 5 },
    { kind: "interceptor", count: 6 },
    { kind: "carrier", count: 5 },
    { kind: "leech", count: 5 },
    { kind: "disruptor", count: 4 },
  ],
  [
    { kind: "drone", count: 14 },
    { kind: "gunship", count: 4 },
    { kind: "interceptor", count: 5 },
    { kind: "disruptor", count: 4 },
    { kind: "carrier", count: 4 },
    { kind: "flanker", count: 5 },
    { kind: "boss", count: 1 },
  ],
  [
    { kind: "drone", count: 18 },
    { kind: "flanker", count: 7 },
    { kind: "gunship", count: 5 },
    { kind: "leech", count: 5 },
    { kind: "disruptor", count: 5 },
  ],
  [
    { kind: "gunship", count: 6 },
    { kind: "interceptor", count: 6 },
    { kind: "carrier", count: 5 },
    { kind: "splitter", count: 4 },
    { kind: "disruptor", count: 5 },
    { kind: "flanker", count: 6 },
  ],
  [
    { kind: "drone", count: 16 },
    { kind: "gunship", count: 5 },
    { kind: "interceptor", count: 6 },
    { kind: "disruptor", count: 5 },
    { kind: "carrier", count: 5 },
    { kind: "flanker", count: 6 },
    { kind: "leech", count: 4 },
    { kind: "boss", count: 1 },
  ],
];

interface EnemyStats {
  hp: number;
  speed: number;
  shield: number;
}

interface PathOpts {
  ignoreClaimed: boolean;
}

function lateHpMul(wave: number): number {
  if (wave <= 8) return 1;
  if (wave <= 15) return 1 + (wave - 8) * 0.045;
  return 1.315 + (wave - 15) * 0.05;
}

function paceSpeed(wave: number, speed: number): number {
  if (wave <= 2) return Math.round(speed * 0.9);
  if (wave <= 4) return Math.round(speed * 0.95);
  if (wave >= 21) return Math.round(speed * 1.06);
  if (wave >= 16) return Math.round(speed * 1.03);
  return speed;
}

function statsFor(kind: EnemyKind, wave: number): EnemyStats {
  const mul = lateHpMul(wave);
  const hp = (base: number) => Math.round(base * mul);
  const spd = (base: number) => paceSpeed(wave, base);
  switch (kind) {
    case "swarmer":
      return { hp: hp(22 + wave * 3), speed: spd(52), shield: 0 };
    case "brute":
      return { hp: hp(90 + wave * 10), speed: spd(26), shield: 0 };
    case "shield":
      return { hp: hp(40 + wave * 5), speed: spd(32), shield: hp(35 + wave * 4) };
    case "flanker":
      return { hp: hp(28 + wave * 4), speed: spd(64), shield: 0 };
    case "leech":
      return { hp: hp(36 + wave * 5), speed: spd(38), shield: 0 };
    case "splitter":
      return { hp: hp(78 + wave * 8), speed: spd(28), shield: 0 };
    case "shard":
      return { hp: hp(16 + wave * 2), speed: spd(58), shield: 0 };
    case "boss":
      if (wave >= 25) return { hp: hp(1980 + wave * 34), speed: spd(12), shield: hp(230) };
      if (wave >= 20) return { hp: hp(1680 + wave * 30), speed: spd(13), shield: hp(200) };
      if (wave >= 15) return { hp: hp(1480 + wave * 28), speed: spd(13), shield: hp(180) };
      if (wave >= 10) return { hp: hp(920 + wave * 20), speed: spd(15), shield: hp(120) };
      return { hp: hp(420 + wave * 16), speed: spd(17), shield: hp(70) };
    case "drone":
      return { hp: hp(14 + wave * 2), speed: spd(72), shield: 0 };
    case "gunship":
      return { hp: hp(140 + wave * 14), speed: spd(22), shield: 0 };
    case "interceptor":
      return { hp: hp(36 + wave * 4), speed: spd(48), shield: hp(42 + wave * 5) };
    case "carrier":
      return { hp: hp(88 + wave * 9), speed: spd(26), shield: 0 };
    case "disruptor":
      return { hp: hp(42 + wave * 5), speed: spd(36), shield: 0 };
  }
}

function copyHex(h: Hex): Hex {
  return { q: h.q, r: h.r };
}

function isHq(h: Hex): boolean {
  return h.q === 0 && h.r === 0;
}

function clampWave(waveIndex: number): number {
  if (waveIndex <= 0) return 1;
  if (waveIndex > MAX_WAVES) return MAX_WAVES;
  return waveIndex;
}

function pathReachesHq(path: Hex[]): boolean {
  const last = path[path.length - 1];
  return !!last && isHq(last);
}

function isRidgeTile(tile: { biome: string; impassable?: boolean } | undefined): boolean {
  if (!tile) return true;
  return tile.impassable === true || tile.biome === "ridge";
}

function walkable(state: GameState, h: Hex): boolean {
  if (!inMap(h, state.radius)) return false;
  const tile = getTile(state.tiles, h);
  if (!tile) return false;
  if (isHq(h) || tile.portal || tile.biome === "hq") return true;
  return !isRidgeTile(tile);
}

function markedPortals(state: GameState): Hex[] {
  const portals: Hex[] = [];
  for (const tile of state.tiles.values()) {
    if (tile.portal) portals.push({ q: tile.q, r: tile.r });
  }
  portals.sort((a, b) => {
    const pa = hexToPixel(a.q, a.r);
    const pb = hexToPixel(b.q, b.r);
    return Math.atan2(pa.y, pa.x) - Math.atan2(pb.y, pb.x);
  });
  return portals;
}

function sortPortals(portals: Hex[]): Hex[] {
  return portals.slice().sort((a, b) => {
    const pa = hexToPixel(a.q, a.r);
    const pb = hexToPixel(b.q, b.r);
    return Math.atan2(pa.y, pa.x) - Math.atan2(pb.y, pb.x);
  });
}

function reachableFromHq(state: GameState): Set<string> {
  const seen = new Set<string>();
  const hqTile = getTile(state.tiles, HQ);
  if (!hqTile) return seen;
  const queue: Hex[] = [copyHex(HQ)];
  seen.add(hexKey(0, 0));
  while (queue.length > 0) {
    const here = queue.shift()!;
    for (const nb of hexNeighbors(here)) {
      const key = hexKey(nb.q, nb.r);
      if (seen.has(key) || !walkable(state, nb)) continue;
      seen.add(key);
      queue.push(nb);
    }
  }
  return seen;
}

function fallbackRimPortal(state: GameState, reach: Set<string>): Hex | null {
  let best: Hex | null = null;
  let bestD = -1;
  for (const tile of state.tiles.values()) {
    const h = { q: tile.q, r: tile.r };
    if (!walkable(state, h) || isHq(h)) continue;
    if (!reach.has(hexKey(h.q, h.r))) continue;
    const d = hexDist(h, HQ);
    if (d > bestD) {
      bestD = d;
      best = h;
    }
  }
  return best;
}

function nearestWalkablePortal(
  state: GameState,
  near: Hex,
  used: Set<string>,
  reach: Set<string>,
): Hex | null {
  let best: Hex | null = null;
  let bestScore = Infinity;
  for (const tile of state.tiles.values()) {
    const h = { q: tile.q, r: tile.r };
    const key = hexKey(h.q, h.r);
    if (used.has(key) || isHq(h) || !walkable(state, h)) continue;
    if (!reach.has(key)) continue;
    const rimBias = hexDist(h, HQ) >= state.radius ? 0 : 4;
    const score = hexDist(h, near) + rimBias;
    if (score < bestScore) {
      bestScore = score;
      best = h;
    }
  }
  return best;
}

function listPortals(state: GameState): Hex[] {
  const marked = markedPortals(state);
  const reach = reachableFromHq(state);
  const usable: Hex[] = [];
  const used = new Set<string>();

  const consider = (portal: Hex): void => {
    const key = hexKey(portal.q, portal.r);
    if (used.has(key)) return;
    if (walkable(state, portal) && reach.has(key)) {
      usable.push(copyHex(portal));
      used.add(key);
      return;
    }
    const alt = nearestWalkablePortal(state, portal, used, reach);
    if (!alt) return;
    usable.push(copyHex(alt));
    used.add(hexKey(alt.q, alt.r));
  };

  for (const portal of marked) consider(portal);

  if (usable.length === 0) {
    const rim = fallbackRimPortal(state, reach);
    if (rim) return [rim];
    return [copyHex(HQ)];
  }

  return sortPortals(usable);
}

function isTurretHex(state: GameState, h: Hex): boolean {
  const tile = getTile(state.tiles, h);
  if (!tile?.structureId) return false;
  const s = state.structures.get(tile.structureId);
  return !!s && TURRET_KINDS.has(s.kind);
}

function distToSegment(
  px: number,
  py: number,
  ax: number,
  ay: number,
  bx: number,
  by: number,
): number {
  const vx = bx - ax;
  const vy = by - ay;
  const len2 = vx * vx + vy * vy;
  if (len2 <= 1e-6) return dist(px, py, ax, ay);
  let t = ((px - ax) * vx + (py - ay) * vy) / len2;
  t = Math.max(0, Math.min(1, t));
  return dist(px, py, ax + vx * t, ay + vy * t);
}

function claimedCost(state: GameState, next: Hex, ignoreClaimed: boolean): number {
  if (ignoreClaimed) return 0;
  const tile = getTile(state.tiles, next);
  if (tile?.claimed && !isHq(next)) return 0.38;
  return 0;
}

function flankerStepCost(
  state: GameState,
  from: Hex,
  next: Hex,
  preferredSide: number,
  seed: number,
  ignoreClaimed: boolean,
): number {
  let cost = 1;
  const atHq = isHq(next);
  cost += claimedCost(state, next, ignoreClaimed);
  if (!ignoreClaimed && isTurretHex(state, next) && !atHq) cost += 0.95;

  const a = hexToPixel(from.q, from.r);
  const b = hexToPixel(0, 0);
  const p = hexToPixel(next.q, next.r);
  const lineD = distToSegment(p.x, p.y, a.x, a.y, b.x, b.y);
  if (lineD < HEX_SIZE * 1.35) cost += 0.62;

  const cross = (b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x);
  if (cross * preferredSide < 0) cost += 0.38;

  cost += hash2(next.q, next.r, seed) * 0.28;
  return cost;
}

function stepCost(
  state: GameState,
  start: Hex,
  next: Hex,
  kind: EnemyKind,
  preferredSide: number,
  noiseSeed: number,
  opts: PathOpts,
): number {
  const tile = getTile(state.tiles, next);
  let terrain = 0;
  if (tile?.biome === "stream" && tile.landmark !== "bridge") terrain += kind === "flanker" ? 0.15 : 1.15;
  if (tile?.landmark === "bridge") terrain -= 0.12;
  if (tile?.biome === "highland") terrain += 0.18;
  if (kind === "flanker") {
    return flankerStepCost(state, start, next, preferredSide, noiseSeed, opts.ignoreClaimed) + terrain;
  }
  return 1 + claimedCost(state, next, opts.ignoreClaimed) + terrain;
}

function reconstruct(cameFrom: Map<string, string>, goalKey: string): Hex[] {
  const path: Hex[] = [];
  let cur: string | undefined = goalKey;
  while (cur) {
    path.push(parseKey(cur));
    cur = cameFrom.get(cur);
  }
  path.reverse();
  return path;
}

function astar(
  state: GameState,
  start: Hex,
  kind: EnemyKind,
  opts: PathOpts,
): Hex[] {
  const startKey = hexKey(start.q, start.r);
  const goalKey = hexKey(0, 0);
  const wave = clampWave(state.wave);
  const rng = mulberry32((state.seed + wave * 9176 + start.q * 31 + start.r * 17) >>> 0);
  const preferredSide = rng() < 0.5 ? -1 : 1;
  const noiseSeed = (state.seed + wave * 131 + (kind === "flanker" ? 77 : 0)) | 0;

  const open: { key: string; g: number; f: number }[] = [];
  const gScore = new Map<string, number>();
  const cameFrom = new Map<string, string>();
  const closed = new Set<string>();

  gScore.set(startKey, 0);
  open.push({ key: startKey, g: 0, f: hexDist(start, HQ) });

  let bestKey = startKey;
  let bestDist = hexDist(start, HQ);

  while (open.length > 0) {
    let bestI = 0;
    for (let i = 1; i < open.length; i++) {
      const a = open[i]!;
      const b = open[bestI]!;
      if (a.f < b.f || (a.f === b.f && a.g > b.g)) bestI = i;
    }
    const current = open.splice(bestI, 1)[0]!;
    if (closed.has(current.key)) continue;
    const known = gScore.get(current.key);
    if (known !== undefined && current.g > known) continue;
    closed.add(current.key);

    const here = parseKey(current.key);
    const hereDist = hexDist(here, HQ);
    if (hereDist < bestDist) {
      bestDist = hereDist;
      bestKey = current.key;
    }

    if (current.key === goalKey) {
      return reconstruct(cameFrom, goalKey);
    }

    for (const nb of hexNeighbors(here)) {
      if (!walkable(state, nb)) continue;
      const nbKey = hexKey(nb.q, nb.r);
      if (closed.has(nbKey)) continue;

      const step = stepCost(state, start, nb, kind, preferredSide, noiseSeed, opts);
      const tentative = current.g + step;
      const prev = gScore.get(nbKey);
      if (prev !== undefined && tentative >= prev) continue;

      cameFrom.set(nbKey, current.key);
      gScore.set(nbKey, tentative);
      open.push({ key: nbKey, g: tentative, f: tentative + hexDist(nb, HQ) });
    }
  }

  return reconstruct(cameFrom, bestKey);
}

export function findPath(state: GameState, from: Hex, kind: EnemyKind): Hex[] {
  const start = copyHex(from);
  if (isHq(start)) return [copyHex(HQ)];

  const first = astar(state, start, kind, { ignoreClaimed: false });
  if (pathReachesHq(first)) return first;

  const retry = astar(state, start, kind, { ignoreClaimed: true });
  if (pathReachesHq(retry)) return retry;
  if (retry.length > first.length) return retry;
  return first.length > 0 ? first : [start];
}

function compositionFor(waveIndex: number): { kind: EnemyKind; count: number }[] {
  const idx = clampWave(waveIndex) - 1;
  return WAVE_COMPS[idx] ?? WAVE_COMPS[WAVE_COMPS.length - 1]!;
}

export function waveIntel(state: GameState): { kind: EnemyKind; count: number }[] {
  const wave = state.phase === "combat" ? Math.max(1, state.wave) : Math.min(MAX_WAVES, Math.max(1, state.wave + 1));
  return compositionFor(wave).map((g) => ({ kind: g.kind, count: g.count }));
}

function previewForPortals(state: GameState, portals: Hex[]): Hex[][] {
  return portals.map((portal) => findPath(state, portal, "swarmer"));
}

export function planWave(state: GameState, waveIndex: number): WavePlan {
  const index = clampWave(waveIndex);
  const portals = listPortals(state);
  const rng = mulberry32((state.seed + index * 4099) >>> 0);
  const startPortal = Math.floor(rng() * Math.max(1, portals.length));
  const enemies: WavePlan["enemies"] = [];

  let cursor = startPortal;
  for (const group of compositionFor(index)) {
    const counts = new Array<number>(portals.length).fill(0);
    for (let n = 0; n < group.count; n++) {
      const portal = cursor % portals.length;
      counts[portal] = (counts[portal] ?? 0) + 1;
      cursor += 1;
    }
    for (let p = 0; p < portals.length; p++) {
      const count = counts[p] ?? 0;
      if (count > 0) enemies.push({ kind: group.kind, count, portal: p });
    }
  }

  const preview = previewForPortals(state, portals);
  state.pathPreview = preview;
  return { index, enemies, preview };
}

export function previewPaths(state: GameState): Hex[][] {
  const portals = listPortals(state);
  const preview = portals.map((portal) => findPath(state, portal, "swarmer"));
  state.pathPreview = preview;
  return preview;
}

function resolveSpawnPortal(state: GameState, portal: Hex, kind: EnemyKind): Hex {
  if (walkable(state, portal) && pathReachesHq(findPath(state, portal, kind))) {
    return copyHex(portal);
  }
  const portals = listPortals(state);
  for (const candidate of portals) {
    if (pathReachesHq(findPath(state, candidate, kind))) return copyHex(candidate);
  }
  return portals[0] ? copyHex(portals[0]) : copyHex(portal);
}

export function spawnEnemy(state: GameState, kind: EnemyKind, portal: Hex): void {
  const wave = clampWave(state.wave);
  const stats = statsFor(kind, wave);
  const spawnAt = resolveSpawnPortal(state, portal, kind);
  const pix = hexToPixel(spawnAt.q, spawnAt.r);
  const path = findPath(state, spawnAt, kind);
  const enemy: Enemy = {
    id: uid("e"),
    kind,
    x: pix.x,
    y: pix.y,
    hp: stats.hp,
    maxHp: stats.hp,
    shield: stats.shield,
    maxShield: stats.shield,
    speed: stats.speed,
    path,
    pathIndex: 0,
    hitFlash: 0,
    slow: 0,
    frozen: 0,
    recoil: 0,
    shred: 0,
    burn: 0,
    melt: 0,
    empT: 0,
    lastHit: "",
    bossId: kind === "boss" ? bossIdForWave(wave) : null,
    abilityT: kind === "boss" ? 2.4 : kind === "leech" || kind === "disruptor" ? 1.1 : 0,
  };
  state.enemies.push(enemy);
  if (kind === "boss") {
    state.shake = Math.max(state.shake, 8.5);
    state.toast = `${bossName(enemy.bossId)} inbound`;
    state.toastT = 2.6;
    if (!Array.isArray(state.sfx)) state.sfx = [];
    state.sfx.push("klaxon");
  }
}

export function startWave(state: GameState): void {
  if (state.wave === 0) state.wave = 1;
  const wave = clampWave(state.wave);
  state.wave = wave;

  const plan = planWave(state, wave);
  const portals = listPortals(state);
  const rng = mulberry32((state.seed + wave) >>> 0);

  const bag: { kind: EnemyKind; portal: Hex }[] = [];
  const bosses: { kind: EnemyKind; portal: Hex }[] = [];
  for (const group of plan.enemies) {
    const portal = portals[group.portal] ?? portals[0]!;
    for (let i = 0; i < group.count; i++) {
      const item = { kind: group.kind, portal: copyHex(portal) };
      if (group.kind === "boss") bosses.push(item);
      else bag.push(item);
    }
  }
  for (let i = bag.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = bag[i]!;
    bag[i] = bag[j]!;
    bag[j] = tmp;
  }

  state.spawnQueue = [];
  let delay = 0.18 + rng() * 0.16;
  const spawnGap = wave <= 3 ? 0.36 + rng() * 0.28 : wave >= 16 ? 0.24 + rng() * 0.22 : 0.28 + rng() * 0.27;
  for (const item of bag) {
    state.spawnQueue.push({ kind: item.kind, portal: item.portal, delay });
    delay += spawnGap;
  }
  for (const item of bosses) {
    delay += 0.55 + rng() * 0.35;
    state.spawnQueue.push({ kind: item.kind, portal: item.portal, delay });
  }

  state.pathPreview = plan.preview;
  state.phase = "combat";
}

function speedMul(enemy: Enemy): number {
  if ((enemy.frozen ?? 0) > 0) return 0;
  if (enemy.slow <= 0) return 1;
  if (enemy.slow <= 1) return Math.max(0.25, enemy.slow);
  return 0.45;
}

function pushFx(state: GameState, p: Particle): void {
  if (state.particles.length >= PARTICLE_SOFT_CAP) state.particles.shift();
  state.particles.push(p);
}

function hqImpactBurst(state: GameState, enemy: Enemy): void {
  const hqPix = hexToPixel(0, 0);
  const hqTile = getTile(state.tiles, HQ);
  const impactH = hqImpactHeight(hqTile?.elevation);
  const heavy = enemy.kind === "boss" || enemy.kind === "brute" || enemy.kind === "gunship";
  const sparkN = heavy ? 18 : 12;
  const debrisN = heavy ? 12 : 8;

  for (let i = 0; i < sparkN; i++) {
    const a = Math.random() * Math.PI * 2;
    const sp = 50 + Math.random() * 130;
    const fiery = i % 3 !== 0;
    pushFx(state, {
      x: hqPix.x + (Math.random() - 0.5) * 8,
      y: hqPix.y + (Math.random() - 0.5) * 8,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp,
      life: 0.22 + Math.random() * 0.2,
      maxLife: 0.42,
      size: 1.8 + Math.random() * 2.4,
      color: fiery ? (Math.random() < 0.5 ? "#ffb347" : "#ff6a2a") : "#7af0ff",
      kind: "spark",
      z: 4 + Math.random() * 10,
      vz: 30 + Math.random() * 50,
      h: impactH,
    });
  }
  for (let i = 0; i < debrisN; i++) {
    const a = Math.random() * Math.PI * 2;
    const sp = 36 + Math.random() * 120;
    pushFx(state, {
      x: hqPix.x,
      y: hqPix.y,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp,
      life: 0.4 + Math.random() * 0.35,
      maxLife: 0.78,
      size: 2 + Math.random() * 2.8,
      color: i % 2 === 0 ? "#fde68a" : "#fb7185",
      kind: "debris",
      z: 3 + Math.random() * 12,
      vz: 55 + Math.random() * 80,
      h: impactH,
    });
  }
  for (let i = 0; i < 5; i++) {
    pushFx(state, {
      x: hqPix.x + (Math.random() - 0.5) * 10,
      y: hqPix.y + (Math.random() - 0.5) * 10,
      vx: (Math.random() - 0.5) * 16,
      vy: -10 - Math.random() * 18,
      life: 0.38 + Math.random() * 0.22,
      maxLife: 0.62,
      size: 4 + Math.random() * 4,
      color: i % 2 === 0 ? "#94a3b8" : "#fdba74",
      kind: "smoke",
      z: 6 + Math.random() * 10,
      vz: 12 + Math.random() * 16,
      h: impactH,
    });
  }
  const rings = heavy ? [10, 18, 28] : [8, 15, 24];
  for (const size of rings) {
    pushFx(state, {
      x: hqPix.x,
      y: hqPix.y,
      vx: 0,
      vy: 0,
      life: 0.34 + size * 0.006,
      maxLife: 0.34 + size * 0.006,
      size,
      color: size > 20 ? "#7af0ff" : "#ffb347",
      kind: "ring",
      z: 0.6,
      vz: 0,
      h: impactH,
    });
  }
  pushFx(state, {
    x: hqPix.x,
    y: hqPix.y,
    vx: 0,
    vy: 0,
    life: 0.16,
    maxLife: 0.16,
    size: heavy ? 16 : 12,
    color: "#fff7d6",
    kind: "flash",
    z: 8,
    vz: 0,
    h: impactH + 2,
  });
  pushFx(state, {
    x: hqPix.x,
    y: hqPix.y,
    vx: 0,
    vy: 0,
    life: 0.12,
    maxLife: 0.12,
    size: heavy ? 11 : 8,
    color: "#7af0ff",
    kind: "flash",
    z: 10,
    vz: 0,
    h: impactH + 4,
  });
}

function leakHq(state: GameState, enemy: Enemy): void {
  const dmg = HQ_DAMAGE[enemy.kind];
  state.hqHp = Math.max(0, state.hqHp - dmg);
  const shake = enemy.kind === "boss" ? 18 : enemy.kind === "brute" || enemy.kind === "gunship" ? 13 : 9;
  state.shake = Math.max(state.shake, shake);
  const hqPix = hexToPixel(0, 0);
  hqImpactBurst(state, enemy);
  const hq = [...state.structures.values()].find((s) => s.kind === "hq");
  if (hq) hq.flash = Math.max(hq.flash, enemy.kind === "boss" ? 0.72 : 0.52);
  state.floats.push({
    x: hqPix.x + (Math.random() - 0.5) * 18,
    y: hqPix.y - 22,
    text: `-${dmg}`,
    life: 1.15,
    color: "#ff6b5a",
  });
  if (!Array.isArray(state.sfx)) state.sfx = [];
  if (enemy.kind === "boss" || enemy.kind === "brute" || enemy.kind === "gunship") state.sfx.push("boom");
  hqDives.delete(enemy.id);
}

function beginHqDive(enemy: Enemy): void {
  if (hqDives.has(enemy.id)) return;
  hqDives.set(enemy.id, {
    startDist: Math.max(HQ_IMPACT_R + 2, dist(enemy.x, enemy.y, 0, 0)),
    seed: hash2(Math.round(enemy.x), Math.round(enemy.y), enemy.x * 13 + enemy.y * 7),
  });
}

function tickHqDive(state: GameState, enemy: Enemy, dt: number): boolean {
  const dive = hqDives.get(enemy.id);
  if (!dive) {
    beginHqDive(enemy);
    return false;
  }

  const swarm = (dive.seed - 0.5) * 10;
  const tx = Math.cos(dive.seed * Math.PI * 2) * 3.2 + swarm * 0.15;
  const ty = Math.sin(dive.seed * Math.PI * 2) * 3.2;
  const d = dist(enemy.x, enemy.y, tx, ty);
  const step = enemy.speed * speedMul(enemy) * HQ_DIVE_SPEED * dt;
  if (d <= HQ_IMPACT_R || d <= step || diveProgress(dive, enemy.x, enemy.y) >= 0.995) {
    enemy.x = tx * 0.35;
    enemy.y = ty * 0.35;
    leakHq(state, enemy);
    return true;
  }
  const inv = 1 / Math.max(0.001, d);
  enemy.x += (tx - enemy.x) * inv * step;
  enemy.y += (ty - enemy.y) * inv * step;
  if (dist(enemy.x, enemy.y, 0, 0) <= HQ_IMPACT_R) {
    leakHq(state, enemy);
    return true;
  }
  return false;
}

function pruneHqDives(state: GameState): void {
  if (hqDives.size === 0) return;
  const live = new Set(state.enemies.map((e) => e.id));
  for (const id of hqDives.keys()) {
    if (!live.has(id)) hqDives.delete(id);
  }
}

function decayEnemyFx(enemy: Enemy, dt: number): void {
  if (enemy.hitFlash > 0) enemy.hitFlash = Math.max(0, enemy.hitFlash - dt);
  if (enemy.recoil > 0) enemy.recoil = Math.max(0, enemy.recoil - dt * RECOIL_DECAY);
  if (enemy.slow > 1) enemy.slow = Math.max(0, enemy.slow - dt);
  if ((enemy.frozen ?? 0) > 0) enemy.frozen = Math.max(0, enemy.frozen - dt);
  if ((enemy.shred ?? 0) > 0) enemy.shred = Math.max(0, enemy.shred - dt * 0.35);
  if ((enemy.burn ?? 0) > 0) enemy.burn = Math.max(0, enemy.burn - dt);
  if ((enemy.melt ?? 0) > 0) enemy.melt = Math.max(0, enemy.melt - dt * 0.2);
  if ((enemy.empT ?? 0) > 0) enemy.empT = Math.max(0, enemy.empT - dt);
  if ((enemy.abilityT ?? 0) > 0) enemy.abilityT = Math.max(0, enemy.abilityT - dt);
}

function currentHex(enemy: Enemy): Hex {
  const idx = Math.max(0, Math.min(enemy.pathIndex, enemy.path.length - 1));
  const wp = enemy.path[idx];
  if (wp) return wp;
  return HQ;
}

function advanceEnemy(state: GameState, enemy: Enemy, dt: number): boolean {
  if (enemy.path.length === 0) {
    enemy.path = findPath(state, currentHex(enemy), enemy.kind);
    enemy.pathIndex = 0;
  }

  decayEnemyFx(enemy, dt);
  tickEnemyAbilities(state, enemy);

  if (hqDives.has(enemy.id)) {
    return tickHqDive(state, enemy, dt);
  }

  let remain = enemy.speed * speedMul(enemy) * dt;
  while (remain > 0 && enemy.pathIndex < enemy.path.length) {
    const wp = enemy.path[enemy.pathIndex]!;
    const target = hexToPixel(wp.q, wp.r);
    const d = dist(enemy.x, enemy.y, target.x, target.y);
    if (d <= WAYPOINT_CLOSE || d <= remain) {
      enemy.x = target.x;
      enemy.y = target.y;
      remain -= d;
      enemy.pathIndex += 1;
      continue;
    }
    const inv = 1 / d;
    enemy.x += (target.x - enemy.x) * inv * remain;
    enemy.y += (target.y - enemy.y) * inv * remain;
    remain = 0;
  }

  const last = enemy.path[enemy.path.length - 1];
  const onHqApproach =
    last !== undefined &&
    last.q === 0 &&
    last.r === 0 &&
    (enemy.pathIndex >= enemy.path.length - 1 || enemy.pathIndex >= enemy.path.length) &&
    dist(enemy.x, enemy.y, 0, 0) <= HQ_DIVE_START;

  if (onHqApproach) {
    beginHqDive(enemy);
    return tickHqDive(state, enemy, dt);
  }
  return false;
}

function sapNearby(state: GameState, enemy: Enemy, radiusPx: number, duration: number): void {
  for (const s of state.structures.values()) {
    if (!getTurretOrLoad(s.kind)) continue;
    const pix = hexToPixel(s.q, s.r);
    if (dist(enemy.x, enemy.y, pix.x, pix.y) > radiusPx) continue;
    s.empT = Math.max(s.empT ?? 0, duration);
    s.flash = Math.max(s.flash, 0.28);
  }
}

function getTurretOrLoad(kind: StructureKind): boolean {
  return TURRET_KINDS.has(kind) || kind === "pylon" || kind === "extractor" || kind === "capacitor" || kind === "relay" || kind === "radar" || kind === "refinery" || kind === "beacon";
}

function tickEnemyAbilities(state: GameState, enemy: Enemy): void {
  if ((enemy.kind === "leech" || enemy.kind === "disruptor") && (enemy.abilityT ?? 0) <= 0) {
    enemy.abilityT = 2.15;
    enemy.empT = 0.55;
    sapNearby(state, enemy, 118, 1.45);
    state.particles.push({
      x: enemy.x,
      y: enemy.y,
      vx: 0,
      vy: 0,
      life: 0.42,
      maxLife: 0.42,
      size: 16,
      color: "#c084fc",
      kind: "ring",
      z: 4,
    });
    if (!Array.isArray(state.sfx)) state.sfx = [];
    state.sfx.push("emp");
  }
  if (enemy.kind === "boss" && (enemy.abilityT ?? 0) <= 0) {
    enemy.abilityT = 6.2;
    if (enemy.shield < enemy.maxShield * 0.55) {
      enemy.shield = Math.min(enemy.maxShield, enemy.shield + enemy.maxShield * 0.38);
      state.floats.push({ x: enemy.x, y: enemy.y - 18, text: "SHIELD RECHARGE", life: 0.9, color: "#fda4af" });
    }
    sapNearby(state, enemy, 150, 1.7);
    enemy.empT = 0.7;
    state.shake = Math.max(state.shake, 5.4);
    state.particles.push({
      x: enemy.x,
      y: enemy.y,
      vx: 0,
      vy: 0,
      life: 0.5,
      maxLife: 0.5,
      size: 22,
      color: "#c084fc",
      kind: "ring",
      z: 5,
    });
    if (!Array.isArray(state.sfx)) state.sfx = [];
    state.sfx.push("emp");
  }
}

function finishWave(state: GameState): void {
  state.toast = "Wave clear";
  state.toastT = TOAST_CLEAR;
  if (state.wave >= MAX_WAVES) {
    state.phase = "victory";
    state.won = true;
    return;
  }
  state.phase = "prep";
  state.prepLeft = WAVE_GAP_SECONDS;
  previewPaths(state);
}

export function updateEnemies(state: GameState, dt: number): void {
  if (state.phase !== "combat") return;
  if (dt <= 0) return;

  for (const spawn of state.spawnQueue) spawn.delay -= dt;
  while (state.spawnQueue.length > 0 && (state.spawnQueue[0]?.delay ?? 1) <= 0) {
    const next = state.spawnQueue.shift()!;
    spawnEnemy(state, next.kind, next.portal);
  }

  pruneHqDives(state);

  const survivors: Enemy[] = [];
  for (const enemy of state.enemies) {
    if (enemy.hp <= 0) continue;
    const leaked = advanceEnemy(state, enemy, dt);
    if (!leaked) survivors.push(enemy);
  }
  state.enemies = survivors;
  pruneHqDives(state);

  if (state.hqHp <= 0) {
    state.phase = "defeat";
    state.won = false;
    return;
  }

  if (state.enemies.length === 0 && state.spawnQueue.length === 0) {
    finishWave(state);
  }
}
