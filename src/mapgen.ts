import type { Biome, Hex, ResourceKind, Tile } from "./types";
import {
  HEX_DIRS,
  clamp,
  hexDist,
  hexKey,
  hexNeighbors,
  hexRing,
  hexSpiral,
  inMap,
} from "./hex";
import { fbm, hash2, mulberry32, shuffle } from "./rng";

const ORIGIN: Hex = { q: 0, r: 0 };

export function generateMap(
  seed: number,
  radius: number,
): { tiles: Map<string, Tile>; portals: Hex[]; radius: number } {
  const rng = mulberry32(seed >>> 0);
  const tiles = new Map<string, Tile>();

  for (const h of hexSpiral(ORIGIN, radius)) {
    const dist = hexDist(h, ORIGIN);
    const isHq = dist === 0;
    tiles.set(hexKey(h.q, h.r), {
      q: h.q,
      r: h.r,
      biome: isHq ? "hq" : "plains",
      resource: null,
      claimed: dist <= 1,
      portal: false,
      structureId: isHq ? "hq" : null,
      elevation: isHq ? 0.35 : 0.3,
      impassable: false,
      visible: false,
      explored: false,
      landmark: "none",
    });
  }

  paintDeserts(tiles, seed, rng, radius);
  carveRivers(tiles, seed, rng, radius);
  paintHighlands(tiles, seed, rng, radius);
  ensureHighlandMass(tiles, seed, radius);
  placeRidgeChains(tiles, seed, rng, radius);
  restoreHq(tiles);
  protectCore(tiles);
  ensureCorridors(tiles, radius);
  cleanupRidgeSpecks(tiles);
  ensureCorridors(tiles, radius);
  carveWindPasses(tiles, seed, radius);
  ensureCorridors(tiles, radius);
  keepPlainsMass(tiles, seed);
  ensureHighlandMass(tiles, seed, radius);
  restoreHq(tiles);
  protectCore(tiles);
  assignElevations(tiles, seed);
  raiseValleyBanks(tiles, seed);
  sculptDramaticElevation(tiles, seed);

  const portals = placePortals(tiles, rng, radius);
  ensurePortalAccess(tiles, portals, radius);
  placeResources(tiles, rng, radius);
  finalizeTiles(tiles, seed);
  placeLandmarks(tiles, seed, rng, radius);
  sculptDramaticElevation(tiles, seed);
  markHydroFeatures(tiles);
  restoreHq(tiles);
  ensureNearHqIron(tiles, rng, radius);

  return { tiles, portals, radius };
}

export function biomeLabel(b: Biome): string {
  switch (b) {
    case "hq":
      return "HQ";
    case "plains":
      return "Windy Grasslands";
    case "desert":
      return "Solar Salt Flats";
    case "stream":
      return "River Valley";
    case "ridge":
      return "Canyon Ridge";
    case "highland":
      return "High-Ground Mesa";
  }
}

function tileAt(tiles: Map<string, Tile>, h: Hex): Tile | undefined {
  return tiles.get(hexKey(h.q, h.r));
}

function isWalkable(tile: Tile | undefined): boolean {
  return !!tile && !tile.impassable && tile.biome !== "ridge";
}

function restoreHq(tiles: Map<string, Tile>): void {
  const hq = tiles.get(hexKey(0, 0));
  if (!hq) return;
  hq.biome = "hq";
  hq.resource = null;
  hq.claimed = true;
  hq.portal = false;
  hq.structureId = "hq";
  hq.elevation = 0.35;
  hq.impassable = false;
}

function protectCore(tiles: Map<string, Tile>): void {
  for (const tile of tiles.values()) {
    const dist = hexDist(tile, ORIGIN);
    if (dist === 0) continue;
    tile.claimed = dist <= 1;
    if (dist <= 1) {
      if (tile.biome === "ridge" || tile.biome === "hq") tile.biome = "plains";
      tile.impassable = false;
      tile.portal = false;
      tile.structureId = null;
    }
  }
}

function aridField(q: number, r: number, seed: number): number {
  return fbm(q, r, seed + 11) * 0.7 + fbm(q, r, seed + 73) * 0.3;
}

function highlandField(q: number, r: number, seed: number): number {
  return fbm(q, r, seed + 211) * 0.65 + fbm(q, r, seed + 307) * 0.35;
}

function paintDeserts(
  tiles: Map<string, Tile>,
  seed: number,
  rng: () => number,
  radius: number,
): void {
  const eligible: Hex[] = [];
  for (const tile of tiles.values()) {
    if (hexDist(tile, ORIGIN) >= 2) eligible.push({ q: tile.q, r: tile.r });
  }
  if (eligible.length === 0) return;

  const scored = eligible
    .map((h) => ({ h, n: aridField(h.q, h.r, seed) }))
    .sort((a, b) => a.n - b.n);

  const cover = 0.18 + rng() * 0.08;
  const cutIndex = Math.max(
    0,
    Math.min(scored.length - 1, Math.floor(scored.length * (1 - cover))),
  );
  const threshold = scored[cutIndex]?.n ?? 0.58;

  for (const { h, n } of scored) {
    if (n >= threshold) {
      const tile = tileAt(tiles, h);
      if (tile) tile.biome = "desert";
    }
  }

  stampDesertBlobs(tiles, seed, rng, radius);
  cleanupDesert(tiles, radius);
  ensureDesertMass(tiles, seed, radius);
  capDesert(tiles, seed);
}

function stampDesertBlobs(
  tiles: Map<string, Tile>,
  seed: number,
  rng: () => number,
  radius: number,
): void {
  const candidates: Hex[] = [];
  for (const tile of tiles.values()) {
    const d = hexDist(tile, ORIGIN);
    if (d >= 3 && d <= Math.max(3, radius - 1)) candidates.push({ q: tile.q, r: tile.r });
  }
  if (candidates.length === 0) return;

  const ranked = shuffle(rng, candidates).sort(
    (a, b) => aridField(b.q, b.r, seed + 91) - aridField(a.q, a.r, seed + 91),
  );

  const blobCount = 2 + (rng() < 0.5 ? 1 : 0);
  const centers: Hex[] = [];
  for (const h of ranked) {
    if (centers.some((c) => hexDist(c, h) < 4)) continue;
    centers.push(h);
    if (centers.length >= blobCount) break;
  }

  for (const center of centers) {
    const blobR = 1.5 + rng() * 1.1;
    for (const tile of tiles.values()) {
      if (hexDist(tile, ORIGIN) < 2 || tile.biome === "hq") continue;
      const d = hexDist(tile, center);
      if (d > blobR + 0.5) continue;
      const n = aridField(tile.q, tile.r, seed + 91);
      if (d <= blobR - 0.35 || n > 0.48) tile.biome = "desert";
    }
  }
}

function desertKeys(tiles: Map<string, Tile>): Set<string> {
  const keys = new Set<string>();
  for (const tile of tiles.values()) {
    if (tile.biome === "desert") keys.add(hexKey(tile.q, tile.r));
  }
  return keys;
}

function biomeKeys(tiles: Map<string, Tile>, biome: Biome): Set<string> {
  const keys = new Set<string>();
  for (const tile of tiles.values()) {
    if (tile.biome === biome) keys.add(hexKey(tile.q, tile.r));
  }
  return keys;
}

function componentsOf(keys: Set<string>): string[][] {
  const seen = new Set<string>();
  const comps: string[][] = [];
  for (const start of keys) {
    if (seen.has(start)) continue;
    const comp: string[] = [];
    const stack = [start];
    seen.add(start);
    while (stack.length > 0) {
      const cur = stack.pop()!;
      comp.push(cur);
      const [qs, rs] = cur.split(",");
      const h = { q: Number(qs), r: Number(rs) };
      for (const n of hexNeighbors(h)) {
        const nk = hexKey(n.q, n.r);
        if (keys.has(nk) && !seen.has(nk)) {
          seen.add(nk);
          stack.push(nk);
        }
      }
    }
    comps.push(comp);
  }
  return comps;
}

function cleanupDesert(tiles: Map<string, Tile>, radius: number): void {
  for (const comp of componentsOf(desertKeys(tiles))) {
    if (comp.length >= 3) continue;
    for (const key of comp) {
      const tile = tiles.get(key);
      if (tile && tile.biome === "desert") tile.biome = "plains";
    }
  }

  for (const tile of tiles.values()) {
    if (tile.biome !== "plains") continue;
    if (hexDist(tile, ORIGIN) < 2) continue;
    let nDesert = 0;
    for (const n of hexNeighbors(tile)) {
      if (!inMap(n, radius)) continue;
      if (tileAt(tiles, n)?.biome === "desert") nDesert += 1;
    }
    if (nDesert >= 5) tile.biome = "desert";
  }
}

function ensureDesertMass(tiles: Map<string, Tile>, seed: number, radius: number): void {
  const desert = desertKeys(tiles);
  const comps = componentsOf(desert).sort((a, b) => b.length - a.length);
  if ((comps[0]?.length ?? 0) >= 8 && desert.size >= 12) return;

  let best: Hex | null = null;
  let bestN = -1;
  for (const tile of tiles.values()) {
    const d = hexDist(tile, ORIGIN);
    if (d < 3 || d > Math.max(3, radius - 1)) continue;
    const n = aridField(tile.q, tile.r, seed + 91);
    if (n > bestN) {
      bestN = n;
      best = { q: tile.q, r: tile.r };
    }
  }
  if (!best) return;

  for (const tile of tiles.values()) {
    if (hexDist(tile, ORIGIN) < 2 || tile.biome === "hq") continue;
    if (hexDist(tile, best) <= 2) tile.biome = "desert";
  }
}

function capDesert(tiles: Map<string, Tile>, seed: number): void {
  const desertTiles = [...tiles.values()].filter((t) => t.biome === "desert");
  const eligible = [...tiles.values()].filter((t) => hexDist(t, ORIGIN) >= 2).length;
  const maxDesert = Math.max(12, Math.floor(eligible * 0.32));
  if (desertTiles.length <= maxDesert) return;

  desertTiles.sort((a, b) => aridField(a.q, a.r, seed) - aridField(b.q, b.r, seed));
  let extra = desertTiles.length - maxDesert;
  for (const tile of desertTiles) {
    if (extra <= 0) break;
    let nDesert = 0;
    for (const n of hexNeighbors(tile)) {
      if (tileAt(tiles, n)?.biome === "desert") nDesert += 1;
    }
    if (nDesert <= 3) {
      tile.biome = "plains";
      extra -= 1;
    }
  }
}

function carveRivers(
  tiles: Map<string, Tile>,
  seed: number,
  rng: () => number,
  radius: number,
): void {
  if (radius < 2) return;
  const rim = hexRing(ORIGIN, radius);
  if (rim.length < 6) return;

  const riverCount = rng() < 0.48 ? 2 : 3;
  const n = rim.length;
  const base = Math.floor(rng() * n);
  const occupied = new Set<string>();
  const usedRim = new Set<number>();
  let carved = 0;

  for (let attempt = 0; attempt < riverCount * 6 && carved < riverCount; attempt++) {
    const i = carved;
    let startIdx =
      (base + Math.round((i * n) / riverCount) + Math.floor((rng() - 0.5) * 3) + n) % n;
    let guard = 0;
    while (rimTaken(usedRim, startIdx, n, 4) && guard < n) {
      startIdx = (startIdx + 1) % n;
      guard += 1;
    }
    const start = rim[startIdx];
    if (!start) continue;

    const swing = Math.floor((rng() - 0.5) * Math.max(2, Math.floor(radius * 0.7)));
    let endIdx = (startIdx + Math.floor(n / 2) + swing + n) % n;
    guard = 0;
    while (rimTaken(usedRim, endIdx, n, 3) && guard < n) {
      endIdx = (endIdx + 1) % n;
      guard += 1;
    }
    const goal = rim[endIdx];
    if (!goal || hexDist(start, goal) < radius) continue;

    const via = riverVia(tiles, start, goal, rng, radius, occupied);
    const pathSeed = seed + 140 + carved * 19 + attempt;
    const path = via
      ? joinPaths(
          riverPath(start, via, radius, pathSeed, occupied),
          riverPath(via, goal, radius, pathSeed + 3, occupied),
        )
      : riverPath(start, goal, radius, pathSeed, occupied);
    if (path.length < radius + 1) continue;
    if (!isHexChain(path)) continue;

    const unique = new Set(path.map((h) => hexKey(h.q, h.r)));
    if (unique.size < path.length * 0.9) continue;

    let overlap = 0;
    let adjacent = 0;
    for (const key of unique) {
      if (occupied.has(key)) overlap += 1;
      const [qs, rs] = key.split(",");
      const h = { q: Number(qs), r: Number(rs) };
      for (const n of hexNeighbors(h)) {
        if (occupied.has(hexKey(n.q, n.r)) && !unique.has(hexKey(n.q, n.r))) adjacent += 1;
      }
    }
    if (overlap > 1 || adjacent > 3) continue;

    for (const h of path) {
      const tile = tileAt(tiles, h);
      if (!tile || tile.biome === "hq") continue;
      tile.biome = "stream";
      occupied.add(hexKey(h.q, h.r));
    }
    usedRim.add(startIdx);
    usedRim.add(endIdx);
    carved += 1;
  }

  if (carved < 2) {
    forceFallbackRivers(tiles, seed, radius, occupied, carved);
  }
}

function forceFallbackRivers(
  tiles: Map<string, Tile>,
  seed: number,
  radius: number,
  occupied: Set<string>,
  already: number,
): void {
  const rim = hexRing(ORIGIN, radius);
  const n = rim.length;
  if (n < 6) return;
  for (let i = already; i < 2; i++) {
    const start = rim[Math.floor((i * n) / 3) % n];
    const goal = rim[Math.floor((i * n) / 3 + n / 2) % n];
    if (!start || !goal) continue;
    const path = riverPath(start, goal, radius, seed + 900 + i, occupied);
    for (const h of path) {
      const tile = tileAt(tiles, h);
      if (!tile || tile.biome === "hq") continue;
      tile.biome = "stream";
      occupied.add(hexKey(h.q, h.r));
    }
  }
}

function rimTaken(used: Set<number>, idx: number, n: number, gap: number): boolean {
  for (const u of used) {
    const d = Math.min((idx - u + n) % n, (u - idx + n) % n);
    if (d < gap) return true;
  }
  return false;
}

function riverVia(
  tiles: Map<string, Tile>,
  start: Hex,
  goal: Hex,
  rng: () => number,
  radius: number,
  occupied: Set<string> = new Set(),
): Hex | null {
  const mid = {
    q: Math.round((start.q + goal.q) / 2),
    r: Math.round((start.r + goal.r) / 2),
  };
  const direct = hexDist(start, goal);
  const bent: Hex[] = [];
  const loose: Hex[] = [];
  for (const tile of tiles.values()) {
    const d = hexDist(tile, ORIGIN);
    if (d < 2 || d > Math.max(2, radius - 3)) continue;
    if (tile.biome === "hq") continue;
    const h = { q: tile.q, r: tile.r };
    if (occupied.has(hexKey(h.q, h.r))) continue;
    if (hexDist(h, start) < 3 || hexDist(h, goal) < 3) continue;
    if (hexDist(h, mid) > 4) continue;
    loose.push(h);
    if (hexDist(start, h) + hexDist(h, goal) >= direct + 2) bent.push(h);
  }
  const pool = bent.length > 0 ? bent : loose;
  if (pool.length === 0) return null;
  return pool[Math.floor(rng() * pool.length)] ?? null;
}

function isHexChain(path: Hex[]): boolean {
  for (let i = 1; i < path.length; i++) {
    const a = path[i - 1];
    const b = path[i];
    if (!a || !b || hexDist(a, b) !== 1) return false;
  }
  return path.length > 0;
}

function joinPaths(a: Hex[], b: Hex[]): Hex[] {
  if (a.length === 0) return b;
  if (b.length === 0) return a;
  const out = a.slice();
  const start = a[a.length - 1];
  const skip = start && b[0] && start.q === b[0].q && start.r === b[0].r ? 1 : 0;
  for (let i = skip; i < b.length; i++) {
    const h = b[i];
    if (h) out.push(h);
  }
  return out;
}

function turnCost(prevDir: number, nextDir: number): number {
  if (prevDir < 0 || nextDir < 0) return 0;
  const diff = Math.min((nextDir - prevDir + 6) % 6, (prevDir - nextDir + 6) % 6);
  if (diff === 0) return 0;
  if (diff === 1) return 0.28;
  if (diff === 2) return 0.85;
  return 1.6;
}

function riverPath(
  start: Hex,
  goal: Hex,
  radius: number,
  seed: number,
  occupied: Set<string>,
): Hex[] {
  const goalKey = hexKey(goal.q, goal.r);
  const startState = `${start.q},${start.r},-1`;
  const open: { key: string; g: number; f: number }[] = [
    { key: startState, g: 0, f: hexDist(start, goal) },
  ];
  const came = new Map<string, string | null>();
  const gScore = new Map<string, number>();
  came.set(startState, null);
  gScore.set(startState, 0);

  let reached: string | null = null;

  while (open.length > 0) {
    let bestI = 0;
    for (let i = 1; i < open.length; i++) {
      if ((open[i]?.f ?? Infinity) < (open[bestI]?.f ?? Infinity)) bestI = i;
    }
    const current = open.splice(bestI, 1)[0];
    if (!current) break;
    if (current.g > (gScore.get(current.key) ?? Infinity)) continue;

    const parts = current.key.split(",");
    const here = { q: Number(parts[0]), r: Number(parts[1]) };
    const prevDir = Number(parts[2]);
    if (here.q === goal.q && here.r === goal.r) {
      reached = current.key;
      break;
    }

    for (let d = 0; d < 6; d++) {
      const stepDir = HEX_DIRS[d];
      if (!stepDir) continue;
      const nb = { q: here.q + stepDir.q, r: here.r + stepDir.r };
      if (!inMap(nb, radius)) continue;
      if (nb.q === 0 && nb.r === 0) continue;
      const nk = `${nb.q},${nb.r},${d}`;
      const step = riverStepCost(nb, here, start, goal, radius, seed, occupied, prevDir, d);
      const tentative = current.g + step;
      if (tentative >= (gScore.get(nk) ?? Infinity)) continue;
      came.set(nk, current.key);
      gScore.set(nk, tentative);
      open.push({ key: nk, g: tentative, f: tentative + hexDist(nb, goal) });
    }
  }

  if (!reached) return greedyRiver(start, goal, radius, seed, occupied);

  const path: Hex[] = [];
  let cursor: string | null = reached;
  while (cursor) {
    const parts = cursor.split(",");
    path.push({ q: Number(parts[0]), r: Number(parts[1]) });
    cursor = came.get(cursor) ?? null;
  }
  path.reverse();
  if (path[path.length - 1] && hexKey(path[path.length - 1]!.q, path[path.length - 1]!.r) !== goalKey) {
    return greedyRiver(start, goal, radius, seed, occupied);
  }
  return path;
}

function riverStepCost(
  hex: Hex,
  from: Hex,
  start: Hex,
  goal: Hex,
  radius: number,
  seed: number,
  occupied: Set<string>,
  prevDir: number,
  nextDir: number,
): number {
  const dist = hexDist(hex, ORIGIN);
  let cost = 1 + fbm(hex.q, hex.r, seed) * 1.35;
  cost += hash2(hex.q, hex.r, seed + 5) * 0.22;
  cost += turnCost(prevDir, nextDir);

  const key = hexKey(hex.q, hex.r);
  const isEndpoint =
    (hex.q === start.q && hex.r === start.r) || (hex.q === goal.q && hex.r === goal.r);
  if (!isEndpoint && dist >= radius) cost += 1.45;
  if (!isEndpoint && dist === radius - 1) cost += 0.2;

  if (occupied.has(key)) {
    cost += 1.8;
  } else {
    let beside = 0;
    for (const n of hexNeighbors(hex)) {
      if (n.q === from.q && n.r === from.r) continue;
      if (occupied.has(hexKey(n.q, n.r))) beside += 1;
    }
    if (beside > 0) cost += 1.35 * beside;
  }

  const prevDist = hexDist(from, goal);
  const nextDist = hexDist(hex, goal);
  if (nextDist > prevDist) cost += 0.4;
  return cost;
}

function greedyRiver(
  start: Hex,
  goal: Hex,
  radius: number,
  seed: number,
  occupied: Set<string> = new Set(),
): Hex[] {
  const path: Hex[] = [{ ...start }];
  const seen = new Set<string>([hexKey(start.q, start.r)]);
  let cur = start;
  let prevDir = -1;
  for (let step = 0; step < radius * 4; step++) {
    if (cur.q === goal.q && cur.r === goal.r) break;
    let best: Hex | null = null;
    let bestDir = -1;
    let bestScore = Infinity;
    for (let d = 0; d < 6; d++) {
      const dir = HEX_DIRS[d];
      if (!dir) continue;
      const n = { q: cur.q + dir.q, r: cur.r + dir.r };
      if (!inMap(n, radius)) continue;
      if (n.q === 0 && n.r === 0) continue;
      if (seen.has(hexKey(n.q, n.r))) continue;
      const key = hexKey(n.q, n.r);
      const score =
        hexDist(n, goal) +
        fbm(n.q, n.r, seed) * 0.35 +
        turnCost(prevDir, d) +
        (occupied.has(key) ? 1.6 : 0);
      if (score < bestScore) {
        bestScore = score;
        best = n;
        bestDir = d;
      }
    }
    if (!best) break;
    cur = best;
    prevDir = bestDir;
    seen.add(hexKey(cur.q, cur.r));
    path.push({ ...cur });
  }
  return path;
}

function paintHighlands(
  tiles: Map<string, Tile>,
  seed: number,
  rng: () => number,
  radius: number,
): void {
  const candidates: Hex[] = [];
  for (const tile of tiles.values()) {
    const d = hexDist(tile, ORIGIN);
    if (d < 3 || d > Math.max(3, radius - 1)) continue;
    if (tile.biome !== "plains") continue;
    candidates.push({ q: tile.q, r: tile.r });
  }
  if (candidates.length === 0) return;

  const ranked = shuffle(rng, candidates).sort(
    (a, b) => highlandField(b.q, b.r, seed) - highlandField(a.q, a.r, seed),
  );

  const plateauCount = 2 + (rng() < 0.55 ? 1 : 0);
  const centers: Hex[] = [];
  for (const h of ranked) {
    if (centers.some((c) => hexDist(c, h) < 4)) continue;
    centers.push(h);
    if (centers.length >= plateauCount) break;
  }

  for (const center of centers) {
    const blobR = 1.6 + rng() * 1.15;
    for (const tile of tiles.values()) {
      if (tile.biome !== "plains") continue;
      if (hexDist(tile, ORIGIN) < 3) continue;
      const d = hexDist(tile, center);
      if (d > blobR + 0.45) continue;
      const n = highlandField(tile.q, tile.r, seed);
      if (d <= blobR - 0.4 || n > 0.5) tile.biome = "highland";
    }
  }

  cleanupHighlands(tiles, radius);
  capHighlands(tiles, seed);
}

function ensureHighlandMass(tiles: Map<string, Tile>, seed: number, radius: number): void {
  const high = biomeKeys(tiles, "highland");
  const comps = componentsOf(high).sort((a, b) => b.length - a.length);
  if (high.size >= 12 && (comps[0]?.length ?? 0) >= 6) return;

  let best: Hex | null = null;
  let bestN = -1;
  for (const tile of tiles.values()) {
    if (tile.biome !== "plains") continue;
    const d = hexDist(tile, ORIGIN);
    if (d < 3 || d > Math.max(3, radius - 1)) continue;
    const n = highlandField(tile.q, tile.r, seed);
    if (n > bestN) {
      bestN = n;
      best = { q: tile.q, r: tile.r };
    }
  }
  if (!best) return;

  for (const tile of tiles.values()) {
    if (tile.biome !== "plains") continue;
    if (hexDist(tile, ORIGIN) < 3) continue;
    if (hexDist(tile, best) <= 2) tile.biome = "highland";
  }
}

function cleanupHighlands(tiles: Map<string, Tile>, radius: number): void {
  for (const comp of componentsOf(biomeKeys(tiles, "highland"))) {
    if (comp.length >= 4) continue;
    for (const key of comp) {
      const tile = tiles.get(key);
      if (tile && tile.biome === "highland") tile.biome = "plains";
    }
  }

  for (const tile of tiles.values()) {
    if (tile.biome !== "plains") continue;
    if (hexDist(tile, ORIGIN) < 3) continue;
    let nHigh = 0;
    for (const n of hexNeighbors(tile)) {
      if (!inMap(n, radius)) continue;
      if (tileAt(tiles, n)?.biome === "highland") nHigh += 1;
    }
    if (nHigh >= 5) tile.biome = "highland";
  }
}

function capHighlands(tiles: Map<string, Tile>, seed: number): void {
  const highTiles = [...tiles.values()].filter((t) => t.biome === "highland");
  const maxHigh = Math.max(10, Math.floor(tiles.size * 0.16));
  if (highTiles.length <= maxHigh) return;
  highTiles.sort((a, b) => highlandField(a.q, a.r, seed) - highlandField(b.q, b.r, seed));
  let extra = highTiles.length - maxHigh;
  for (const tile of highTiles) {
    if (extra <= 0) break;
    tile.biome = "plains";
    extra -= 1;
  }
}

function canBecomeRidge(tile: Tile | undefined): boolean {
  if (!tile) return false;
  if (tile.biome === "hq" || tile.biome === "stream" || tile.biome === "ridge") return false;
  if (hexDist(tile, ORIGIN) < 2) return false;
  return true;
}

function hexAngle(h: Hex): number {
  const x = Math.sqrt(3) * h.q + (Math.sqrt(3) / 2) * h.r;
  const y = 1.5 * h.r;
  return Math.atan2(y, x);
}

function placeRidgeChains(
  tiles: Map<string, Tile>,
  seed: number,
  rng: () => number,
  radius: number,
): void {
  if (radius < 4) return;

  const target = 2 + Math.floor(rng() * 3);
  const occupied = new Set<string>();
  let placed = 0;

  for (let attempt = 0; attempt < 36 && placed < target; attempt++) {
    const chain = growRidgeChain(tiles, seed, rng, radius, occupied, placed, target, attempt);
    if (chain.length < 4) continue;
    if (!isConnectedSet(chain)) continue;

    if (!tryPaintRidgeChain(tiles, chain, occupied, radius)) continue;
    placed += 1;
  }

  if (placed < 2) {
    forceFallbackRidges(tiles, seed, rng, radius, occupied, placed);
  }
}

function tryPaintRidgeChain(
  tiles: Map<string, Tile>,
  chain: Hex[],
  occupied: Set<string>,
  radius: number,
): boolean {
  const snapshot = chain.map((h) => {
    const tile = tileAt(tiles, h)!;
    return { h, biome: tile.biome, impassable: tile.impassable };
  });

  for (const h of chain) {
    const tile = tileAt(tiles, h);
    if (!tile) continue;
    tile.biome = "ridge";
    tile.impassable = true;
    tile.resource = null;
    occupied.add(hexKey(h.q, h.r));
  }

  if (!corridorsOpen(tiles, radius)) {
    for (const prev of snapshot) {
      const tile = tileAt(tiles, prev.h);
      if (!tile) continue;
      tile.biome = prev.biome;
      tile.impassable = prev.impassable;
      occupied.delete(hexKey(prev.h.q, prev.h.r));
    }
    return false;
  }
  return true;
}

function isConnectedSet(hexes: Hex[]): boolean {
  if (hexes.length === 0) return false;
  const keys = new Set(hexes.map((h) => hexKey(h.q, h.r)));
  return (componentsOf(keys)[0]?.length ?? 0) === keys.size;
}

function growRidgeChain(
  tiles: Map<string, Tile>,
  seed: number,
  rng: () => number,
  radius: number,
  occupied: Set<string>,
  placed: number,
  target: number,
  attempt: number,
): Hex[] {
  const start = pickRidgeStart(tiles, rng, radius, occupied, placed, target, attempt);
  if (!start) return fallbackChain(tiles, seed, radius, occupied, placed, attempt);

  const chain: Hex[] = [{ ...start }];
  const used = new Set<string>([hexKey(start.q, start.r)]);
  const length = 4 + Math.floor(rng() * Math.min(4, Math.max(2, radius - 4)));
  const preferDir = rng() < 0.5 ? 1 : -1;
  let cur = start;
  let prevDir = -1;

  while (chain.length < length) {
    let best: Hex | null = null;
    let bestDir = -1;
    let bestScore = -Infinity;
    for (let d = 0; d < 6; d++) {
      const step = HEX_DIRS[d];
      if (!step) continue;
      const nb = { q: cur.q + step.q, r: cur.r + step.r };
      const nk = hexKey(nb.q, nb.r);
      if (!inMap(nb, radius) || used.has(nk) || occupied.has(nk)) continue;
      if (!canBecomeRidge(tileAt(tiles, nb))) continue;
      if (nearOccupiedRidge(nb, occupied, 2)) continue;
      const distDelta = Math.abs(hexDist(nb, ORIGIN) - hexDist(start, ORIGIN));
      const score =
        2.4 -
        distDelta * 0.85 -
        turnCost(prevDir, d) +
        (prevDir < 0 ? 0 : preferDir * 0.05) +
        hash2(nb.q, nb.r, seed + 60 + attempt) * 0.35;
      if (score > bestScore) {
        bestScore = score;
        best = nb;
        bestDir = d;
      }
    }
    if (!best) break;
    chain.push(best);
    used.add(hexKey(best.q, best.r));
    cur = best;
    prevDir = bestDir;
  }

  if (chain.length >= 4 && rng() < 0.55) {
    for (const h of chain.slice()) {
      if (rng() > 0.4) continue;
      const side = hexNeighbors(h).find((nb) => {
        const nk = hexKey(nb.q, nb.r);
        if (used.has(nk) || occupied.has(nk) || !inMap(nb, radius)) return false;
        if (!canBecomeRidge(tileAt(tiles, nb))) return false;
        return !nearOccupiedRidge(nb, occupied, 2);
      });
      if (!side) continue;
      chain.push(side);
      used.add(hexKey(side.q, side.r));
    }
  }

  if (chain.length >= 4 && isConnectedSet(chain)) return chain;
  return fallbackChain(tiles, seed, radius, occupied, placed, attempt);
}

function pickRidgeStart(
  tiles: Map<string, Tile>,
  rng: () => number,
  radius: number,
  occupied: Set<string>,
  placed: number,
  target: number,
  attempt: number,
): Hex | null {
  const want = (placed / Math.max(1, target)) * Math.PI * 2 + (rng() - 0.5) * 0.7;
  const pool: { h: Hex; score: number }[] = [];
  for (const tile of tiles.values()) {
    const d = hexDist(tile, ORIGIN);
    if (d < 3 || d > Math.max(3, radius - 1)) continue;
    if (!canBecomeRidge(tile)) continue;
    const h = { q: tile.q, r: tile.r };
    if (nearOccupiedRidge(h, occupied, 2)) continue;
    let ang = hexAngle(h) - want;
    while (ang > Math.PI) ang -= Math.PI * 2;
    while (ang < -Math.PI) ang += Math.PI * 2;
    pool.push({ h, score: Math.abs(ang) + attempt * 0.001 });
  }
  if (pool.length === 0) return null;
  pool.sort((a, b) => a.score - b.score);
  const pickFrom = pool.slice(0, Math.min(8, pool.length));
  return pickFrom[Math.floor(rng() * pickFrom.length)]?.h ?? pool[0]?.h ?? null;
}

function fallbackChain(
  tiles: Map<string, Tile>,
  seed: number,
  radius: number,
  occupied: Set<string>,
  placed: number,
  attempt: number,
): Hex[] {
  const ringR = Math.min(radius - 1, 4 + ((placed + attempt) % Math.max(1, radius - 4)));
  const ring = hexRing(ORIGIN, Math.max(3, ringR));
  const offset = Math.floor(hash2(placed, attempt, seed + 77) * ring.length);
  let start: Hex | null = null;
  for (let i = 0; i < ring.length; i++) {
    const h = ring[(offset + i) % ring.length];
    if (!h) continue;
    if (occupied.has(hexKey(h.q, h.r))) continue;
    if (!canBecomeRidge(tileAt(tiles, h))) continue;
    if (nearOccupiedRidge(h, occupied, 2)) continue;
    start = h;
    break;
  }
  if (!start) return [];

  const chain: Hex[] = [{ ...start }];
  const used = new Set<string>([hexKey(start.q, start.r)]);
  let cur = start;
  while (chain.length < 5) {
    const next = hexNeighbors(cur).find((nb) => {
      const nk = hexKey(nb.q, nb.r);
      if (used.has(nk) || occupied.has(nk) || !inMap(nb, radius)) return false;
      if (!canBecomeRidge(tileAt(tiles, nb))) return false;
      return Math.abs(hexDist(nb, ORIGIN) - hexDist(start, ORIGIN)) <= 1;
    });
    if (!next) break;
    chain.push(next);
    used.add(hexKey(next.q, next.r));
    cur = next;
  }
  return chain;
}

function nearOccupiedRidge(h: Hex, occupied: Set<string>, dist: number): boolean {
  for (const key of occupied) {
    const [qs, rs] = key.split(",");
    if (hexDist(h, { q: Number(qs), r: Number(rs) }) <= dist) return true;
  }
  return false;
}

function forceFallbackRidges(
  tiles: Map<string, Tile>,
  seed: number,
  rng: () => number,
  radius: number,
  occupied: Set<string>,
  already: number,
): void {
  for (let i = already; i < 2; i++) {
    const chain = growRidgeChain(tiles, seed, rng, radius, occupied, i, 2, 90 + i);
    if (chain.length < 4) continue;
    tryPaintRidgeChain(tiles, chain, occupied, radius);
  }
}

function cleanupRidgeSpecks(tiles: Map<string, Tile>): void {
  for (const comp of componentsOf(biomeKeys(tiles, "ridge"))) {
    if (comp.length >= 3) continue;
    for (const key of comp) {
      const tile = tiles.get(key);
      if (!tile || tile.biome !== "ridge") continue;
      tile.biome = "plains";
      tile.impassable = false;
    }
  }
}

function rimSectors(radius: number): Hex[][] {
  if (radius <= 0) return [[{ q: 0, r: 0 }]];
  const rim = hexRing(ORIGIN, radius);
  const sectors: Hex[][] = [];
  for (let s = 0; s < 6; s++) {
    sectors.push(rim.slice(s * radius, (s + 1) * radius));
  }
  return sectors;
}

function reachableFromHq(tiles: Map<string, Tile>, radius: number): Set<string> {
  const seen = new Set<string>();
  const start = tiles.get(hexKey(0, 0));
  if (!isWalkable(start)) return seen;
  const stack: Hex[] = [{ q: 0, r: 0 }];
  seen.add(hexKey(0, 0));
  while (stack.length > 0) {
    const cur = stack.pop()!;
    for (const n of hexNeighbors(cur)) {
      if (!inMap(n, radius)) continue;
      const nk = hexKey(n.q, n.r);
      if (seen.has(nk)) continue;
      if (!isWalkable(tileAt(tiles, n))) continue;
      seen.add(nk);
      stack.push(n);
    }
  }
  return seen;
}

function sectorOpenCount(sector: Hex[], tiles: Map<string, Tile>, reach: Set<string>): number {
  let n = 0;
  for (const h of sector) {
    if (!isWalkable(tileAt(tiles, h))) continue;
    if (reach.has(hexKey(h.q, h.r))) n += 1;
  }
  return n;
}

function corridorsOpen(tiles: Map<string, Tile>, radius: number): boolean {
  const reach = reachableFromHq(tiles, radius);
  if (!reach.has(hexKey(0, 0))) return false;
  for (const sector of rimSectors(radius)) {
    const need = Math.min(2, Math.max(1, sector.length));
    if (sectorOpenCount(sector, tiles, reach) < need) return false;
  }
  return true;
}

function ensureCorridors(tiles: Map<string, Tile>, radius: number): void {
  for (let iter = 0; iter < 96; iter++) {
    if (corridorsOpen(tiles, radius)) return;
    const reach = reachableFromHq(tiles, radius);
    let punched = false;
    for (const sector of rimSectors(radius)) {
      const need = Math.min(2, Math.max(1, sector.length));
      if (sectorOpenCount(sector, tiles, reach) >= need) continue;
      if (punchCorridor(tiles, radius, sector, reach)) {
        punched = true;
        break;
      }
    }
    if (!punched) {
      if (!forceOpenRidge(tiles)) return;
    }
  }
}

function punchCorridor(
  tiles: Map<string, Tile>,
  radius: number,
  sector: Hex[],
  reach: Set<string>,
): boolean {
  const goals = sector.filter((h) => {
    const tile = tileAt(tiles, h);
    return tile && tile.biome !== "hq";
  });
  goals.sort((a, b) => {
    const aOpen = isWalkable(tileAt(tiles, a)) && reach.has(hexKey(a.q, a.r)) ? 1 : 0;
    const bOpen = isWalkable(tileAt(tiles, b)) && reach.has(hexKey(b.q, b.r)) ? 1 : 0;
    return aOpen - bOpen;
  });

  for (const goal of goals) {
    if (isWalkable(tileAt(tiles, goal)) && reach.has(hexKey(goal.q, goal.r))) continue;
    const path = ridgeAwarePath(tiles, ORIGIN, goal, radius);
    if (path.length === 0) continue;
    let opened = false;
    for (const h of path) {
      const tile = tileAt(tiles, h);
      if (!tile) continue;
      if (tile.biome === "ridge" || tile.impassable) {
        tile.biome = hexDist(tile, ORIGIN) >= 3 && hash2(tile.q, tile.r, 19) > 0.55 ? "highland" : "plains";
        tile.impassable = false;
        opened = true;
      }
    }
    if (opened) return true;
  }
  return false;
}

function ridgeAwarePath(
  tiles: Map<string, Tile>,
  start: Hex,
  goal: Hex,
  radius: number,
): Hex[] {
  const startKey = hexKey(start.q, start.r);
  const goalKey = hexKey(goal.q, goal.r);
  const open: { key: string; g: number; f: number }[] = [
    { key: startKey, g: 0, f: hexDist(start, goal) },
  ];
  const came = new Map<string, string | null>();
  const gScore = new Map<string, number>();
  came.set(startKey, null);
  gScore.set(startKey, 0);
  let reached = false;

  while (open.length > 0) {
    let bestI = 0;
    for (let i = 1; i < open.length; i++) {
      if ((open[i]?.f ?? Infinity) < (open[bestI]?.f ?? Infinity)) bestI = i;
    }
    const current = open.splice(bestI, 1)[0];
    if (!current) break;
    if (current.g > (gScore.get(current.key) ?? Infinity)) continue;
    if (current.key === goalKey) {
      reached = true;
      break;
    }
    const [qs, rs] = current.key.split(",");
    const here = { q: Number(qs), r: Number(rs) };
    for (const n of hexNeighbors(here)) {
      if (!inMap(n, radius)) continue;
      const tile = tileAt(tiles, n);
      if (!tile) continue;
      const nk = hexKey(n.q, n.r);
      const step = tile.biome === "ridge" || tile.impassable ? 6 : 1;
      const tentative = current.g + step;
      if (tentative >= (gScore.get(nk) ?? Infinity)) continue;
      came.set(nk, current.key);
      gScore.set(nk, tentative);
      open.push({ key: nk, g: tentative, f: tentative + hexDist(n, goal) });
    }
  }

  if (!reached) return [];
  const path: Hex[] = [];
  let cursor: string | null = goalKey;
  while (cursor) {
    const [qs, rs] = cursor.split(",");
    path.push({ q: Number(qs), r: Number(rs) });
    cursor = came.get(cursor) ?? null;
  }
  path.reverse();
  return path;
}

function forceOpenRidge(tiles: Map<string, Tile>): boolean {
  for (const tile of tiles.values()) {
    if (tile.biome !== "ridge") continue;
    if (hexDist(tile, ORIGIN) < 2) continue;
    tile.biome = "plains";
    tile.impassable = false;
    return true;
  }
  return false;
}

function keepPlainsMass(tiles: Map<string, Tile>, seed: number): void {
  const plains = [...tiles.values()].filter((t) => t.biome === "plains").length;
  const minPlains = Math.max(24, Math.floor(tiles.size * 0.28));
  if (plains >= minPlains) return;

  const high = [...tiles.values()]
    .filter((t) => t.biome === "highland")
    .sort((a, b) => highlandField(a.q, a.r, seed) - highlandField(b.q, b.r, seed));
  let need = minPlains - plains;
  let remainingHigh = high.length;
  for (const tile of high) {
    if (need <= 0 || remainingHigh <= 12) break;
    tile.biome = "plains";
    remainingHigh -= 1;
    need -= 1;
  }
}

function assignElevations(tiles: Map<string, Tile>, seed: number): void {
  for (const tile of tiles.values()) {
    const n = hash2(tile.q, tile.r, seed + 501);
    const n2 = hash2(tile.q, tile.r, seed + 777);
    switch (tile.biome) {
      case "hq":
        tile.elevation = 0.35;
        tile.impassable = false;
        break;
      case "stream":
        tile.elevation = 0.05 + n * 0.13;
        tile.impassable = false;
        break;
      case "desert":
        tile.elevation = 0.12 + n * 0.16;
        tile.impassable = false;
        break;
      case "plains":
        tile.elevation = 0.22 + n * 0.18;
        tile.impassable = false;
        break;
      case "highland":
        tile.elevation = 0.55 + n * 0.3;
        tile.impassable = false;
        break;
      case "ridge":
        tile.elevation = 0.9 + n * 0.35 + n2 * 0.15;
        tile.impassable = true;
        break;
    }
  }
}

function raiseValleyBanks(tiles: Map<string, Tile>, seed: number): void {
  for (const tile of tiles.values()) {
    if (tile.biome === "stream" || tile.biome === "hq" || tile.biome === "ridge") continue;
    let beside = 0;
    for (const n of hexNeighbors(tile)) {
      if (tileAt(tiles, n)?.biome === "stream") beside += 1;
    }
    if (beside === 0) continue;
    const bump = 0.06 + hash2(tile.q, tile.r, seed + 909) * 0.05 + Math.min(2, beside) * 0.015;
    if (tile.biome === "desert") tile.elevation = clamp(tile.elevation + bump, 0.16, 0.34);
    else if (tile.biome === "plains") tile.elevation = clamp(tile.elevation + bump, 0.28, 0.48);
    else if (tile.biome === "highland") tile.elevation = clamp(tile.elevation + bump * 0.5, 0.58, 0.88);
  }
}

function placePortals(tiles: Map<string, Tile>, rng: () => number, radius: number): Hex[] {
  const portals: Hex[] = [];
  if (radius <= 0) return portals;
  const rim = hexRing(ORIGIN, radius).filter((h) => !(h.q === 0 && h.r === 0));
  if (rim.length === 0) return portals;

  const count = Math.min(rim.length, rng() < 0.5 ? 3 : 4);
  const n = rim.length;
  const offset = Math.floor(rng() * n);
  const used = new Set<string>();
  const reach = reachableFromHq(tiles, radius);

  for (let i = 0; i < count; i++) {
    let idx = (offset + Math.round((i * n) / count)) % n;
    let guard = 0;
    while (used.has(hexKey(rim[idx]!.q, rim[idx]!.r)) && guard < n) {
      idx = (idx + 1) % n;
      guard += 1;
    }
    const chosen = nearestPassableRim(tiles, rim, idx, used, reach);
    if (!chosen) continue;
    const tile = tileAt(tiles, chosen);
    if (!tile || tile.biome === "hq") continue;
    tile.portal = true;
    tile.claimed = false;
    tile.resource = null;
    tile.impassable = false;
    used.add(hexKey(chosen.q, chosen.r));
    portals.push({ q: chosen.q, r: chosen.r });
  }
  return portals;
}

function nearestPassableRim(
  tiles: Map<string, Tile>,
  rim: Hex[],
  idx: number,
  used: Set<string>,
  reach: Set<string>,
): Hex | null {
  const n = rim.length;
  for (let d = 0; d < n; d++) {
    const deltas = d === 0 ? [0] : [d, -d];
    for (const delta of deltas) {
      const j = (idx + delta + n * 4) % n;
      const h = rim[j];
      if (!h) continue;
      const key = hexKey(h.q, h.r);
      if (used.has(key) || !reach.has(key)) continue;
      const tile = tileAt(tiles, h);
      if (!tile || tile.biome === "hq") continue;
      if (tile.biome === "ridge" || tile.impassable) continue;
      return h;
    }
  }
  for (let d = 0; d < n; d++) {
    const h = rim[(idx + d) % n];
    if (!h) continue;
    const key = hexKey(h.q, h.r);
    if (used.has(key) || !reach.has(key)) continue;
    const tile = tileAt(tiles, h);
    if (!tile || tile.biome === "hq") continue;
    tile.biome = "plains";
    tile.impassable = false;
    return h;
  }
  return null;
}

function ensurePortalAccess(tiles: Map<string, Tile>, portals: Hex[], radius: number): void {
  const rim = hexRing(ORIGIN, radius);
  for (let i = 0; i < portals.length; i++) {
    const portal = portals[i];
    if (!portal) continue;
    let reach = reachableFromHq(tiles, radius);
    if (reach.has(hexKey(portal.q, portal.r))) continue;

    const used = new Set(portals.map((p) => hexKey(p.q, p.r)));
    used.delete(hexKey(portal.q, portal.r));
    let relocated: Hex | null = null;
    let bestD = Infinity;
    for (const h of rim) {
      const key = hexKey(h.q, h.r);
      if (used.has(key) || !reach.has(key)) continue;
      const tile = tileAt(tiles, h);
      if (!tile || tile.biome === "ridge" || tile.impassable) continue;
      const d = hexDist(h, portal);
      if (d < bestD) {
        bestD = d;
        relocated = h;
      }
    }

    const old = tileAt(tiles, portal);
    if (old) {
      old.portal = false;
    }

    if (relocated) {
      const tile = tileAt(tiles, relocated);
      if (tile) {
        tile.portal = true;
        tile.claimed = false;
        tile.resource = null;
        tile.impassable = false;
      }
      portals[i] = { q: relocated.q, r: relocated.r };
      continue;
    }

    if (old) {
      old.portal = true;
    }
    punchCorridor(tiles, radius, [portal], reach);
    reach = reachableFromHq(tiles, radius);
    if (!reach.has(hexKey(portal.q, portal.r)) && old) {
      old.biome = old.biome === "ridge" ? "plains" : old.biome;
      old.impassable = false;
    }
  }
}

function placeResources(tiles: Map<string, Tile>, rng: () => number, radius: number): void {
  const ironVeins = 3 + Math.floor(rng() * 2);
  const veinSeeds: Hex[] = [];
  for (let i = 0; i < ironVeins; i++) {
    const seedHex = pickResourceHex(tiles, rng, radius, "iron", veinSeeds, 3);
    if (!seedHex) break;
    veinSeeds.push(seedHex);
    const size = 2 + Math.floor(rng() * 3);
    const cluster = growCluster(tiles, seedHex, size, rng, radius, "iron");
    for (const h of cluster) setResource(tiles, h, "iron");
  }

  const crystalNodes = 4 + Math.floor(rng() * 3);
  const crystalSeeds: Hex[] = [];
  for (let i = 0; i < crystalNodes; i++) {
    const seedHex = pickResourceHex(tiles, rng, radius, "crystal", crystalSeeds, 2);
    if (!seedHex) break;
    crystalSeeds.push(seedHex);
    setResource(tiles, seedHex, "crystal");
    if (rng() < 0.4) {
      const pair = shuffle(rng, hexNeighbors(seedHex)).find((n) =>
        canHoldResource(tiles, n, radius, "crystal"),
      );
      if (pair) setResource(tiles, pair, "crystal");
    }
  }

  const rareNodes = 2 + Math.floor(rng() * 3);
  const rareSeeds: Hex[] = [];
  for (let i = 0; i < rareNodes; i++) {
    const seedHex = pickResourceHex(tiles, rng, radius, "rare", rareSeeds, 2);
    if (!seedHex) break;
    rareSeeds.push(seedHex);
    setResource(tiles, seedHex, "rare");
  }

  ensureResource(tiles, rng, radius, "iron", 6);
  ensureResource(tiles, rng, radius, "crystal", 4);
  ensureResource(tiles, rng, radius, "rare", 2);
  repairIronVeins(tiles, rng, radius);
}

function ironComponents(tiles: Map<string, Tile>): Hex[][] {
  const keys = new Set<string>();
  for (const tile of tiles.values()) {
    if (tile.resource === "iron") keys.add(hexKey(tile.q, tile.r));
  }
  return componentsOf(keys).map((comp) =>
    comp.map((key) => {
      const [qs, rs] = key.split(",");
      return { q: Number(qs), r: Number(rs) };
    }),
  );
}

function nearHqIronReady(tiles: Map<string, Tile>): boolean {
  return ironComponents(tiles).some(
    (comp) => comp.length >= 2 && comp.some((hex) => hexDist(hex, ORIGIN) <= 3 && hexDist(hex, ORIGIN) >= 2),
  );
}

function ironSeat(tiles: Map<string, Tile>, h: Hex, radius: number): boolean {
  if (!inMap(h, radius)) return false;
  const dist = hexDist(h, ORIGIN);
  if (dist < 2 || dist > 3) return false;
  const tile = tileAt(tiles, h);
  if (!tile) return false;
  if (tile.biome === "hq" || tile.biome === "ridge" || tile.biome === "stream" || tile.portal) return false;
  if (tile.impassable || tile.resource) return false;
  return true;
}

function ensureNearHqIron(tiles: Map<string, Tile>, rng: () => number, radius: number): void {
  if (nearHqIronReady(tiles)) return;
  const seats: Hex[] = [];
  for (const tile of tiles.values()) {
    const h = { q: tile.q, r: tile.r };
    if (ironSeat(tiles, h, radius) && hexDist(h, ORIGIN) === 2) seats.push(h);
  }
  if (seats.length === 0) {
    for (const tile of tiles.values()) {
      const h = { q: tile.q, r: tile.r };
      if (ironSeat(tiles, h, radius)) seats.push(h);
    }
  }
  if (seats.length === 0) {
    for (const tile of tiles.values()) {
      const dist = hexDist(tile, ORIGIN);
      if (dist !== 2 || tile.biome === "hq" || tile.portal) continue;
      tile.biome = "plains";
      tile.impassable = false;
      tile.resource = null;
      tile.landmark = "none";
      seats.push({ q: tile.q, r: tile.r });
    }
  }
  shuffle(rng, seats);
  const seedHex = seats[0];
  if (!seedHex) return;
  const seedTile = tileAt(tiles, seedHex);
  if (seedTile) {
    seedTile.resource = null;
    seedTile.landmark = "none";
    if (seedTile.biome === "ridge" || seedTile.biome === "stream") seedTile.biome = "plains";
    seedTile.impassable = false;
  }
  setResource(tiles, seedHex, "iron");
  const mate = shuffle(rng, hexNeighbors(seedHex)).find((n) => {
    const tile = tileAt(tiles, n);
    if (!tile || tile.biome === "hq" || tile.portal) return false;
    const dist = hexDist(n, ORIGIN);
    return dist >= 2 && dist <= 4 && tile.biome !== "ridge" && !tile.impassable && tile.biome !== "stream";
  });
  if (mate) {
    const mateTile = tileAt(tiles, mate);
    if (mateTile) {
      mateTile.resource = null;
      mateTile.landmark = "none";
      if (mateTile.biome === "ridge") mateTile.biome = "plains";
      mateTile.impassable = false;
    }
    setResource(tiles, mate, "iron");
  }
  repairIronVeins(tiles, rng, radius);
}

function repairIronVeins(tiles: Map<string, Tile>, rng: () => number, radius: number): void {
  for (const comp of ironComponents(tiles)) {
    if (comp.length >= 2) continue;
    const seedHex = comp[0];
    if (!seedHex) continue;
    const cluster = new Set([hexKey(seedHex.q, seedHex.r)]);
    const extra = shuffle(rng, hexNeighbors(seedHex)).find(
      (n) => canHoldResource(tiles, n, radius, "iron") && !touchesForeignIron(tiles, n, cluster),
    );
    if (extra) {
      setResource(tiles, extra, "iron");
      continue;
    }
    const tile = tileAt(tiles, seedHex);
    if (tile) tile.resource = null;
    const replacement = pickResourceHex(tiles, rng, radius, "iron", [], 2);
    if (!replacement) continue;
    setResource(tiles, replacement, "iron");
    const pairCluster = new Set([hexKey(replacement.q, replacement.r)]);
    const pair = hexNeighbors(replacement).find(
      (n) =>
        canHoldResource(tiles, n, radius, "iron") && !touchesForeignIron(tiles, n, pairCluster),
    );
    if (pair) setResource(tiles, pair, "iron");
  }
}

function resourceBand(kind: ResourceKind, radius: number): { min: number; max: number } {
  if (kind === "iron") return { min: 3, max: Math.min(radius, 5) };
  if (kind === "crystal") return { min: Math.min(4, radius), max: Math.min(radius, 7) };
  return { min: Math.min(radius, 6), max: radius };
}

function pickResourceHex(
  tiles: Map<string, Tile>,
  rng: () => number,
  radius: number,
  kind: ResourceKind,
  avoid: Hex[],
  minSep: number,
): Hex | null {
  const band = resourceBand(kind, radius);
  const pool: Hex[] = [];
  const loose: Hex[] = [];
  for (const tile of tiles.values()) {
    const h = { q: tile.q, r: tile.r };
    if (!canHoldResource(tiles, h, radius, kind)) continue;
    if (avoid.some((a) => hexDist(a, h) < minSep)) continue;
    if (kind === "iron" && touchesForeignIron(tiles, h, new Set())) continue;
    const d = hexDist(h, ORIGIN);
    loose.push(h);
    if (d >= band.min && d <= band.max) pool.push(h);
  }
  const use = pool.length > 0 ? pool : loose;
  if (use.length === 0) return null;
  return use[Math.floor(rng() * use.length)] ?? null;
}

function canHoldResource(
  tiles: Map<string, Tile>,
  h: Hex,
  radius: number,
  kind: ResourceKind,
): boolean {
  if (!inMap(h, radius)) return false;
  const dist = hexDist(h, ORIGIN);
  if (kind === "iron" ? dist < 2 : dist < 3) return false;
  const tile = tileAt(tiles, h);
  if (!tile) return false;
  if (tile.biome === "hq" || tile.biome === "ridge" || tile.portal) return false;
  if (tile.impassable) return false;
  if (tile.resource) return false;
  if (tile.biome === "stream") return false;
  if (kind === "iron" && dist > Math.min(5, radius)) return false;
  if (kind === "crystal") {
    const min = Math.min(4, Math.max(3, radius - 2));
    const max = Math.min(radius, 7);
    if (dist < min || dist > max) return false;
  }
  if (kind === "rare" && dist < Math.min(6, radius)) return false;
  return true;
}

function growCluster(
  tiles: Map<string, Tile>,
  seedHex: Hex,
  size: number,
  rng: () => number,
  radius: number,
  kind: ResourceKind,
): Hex[] {
  const cluster: Hex[] = [{ ...seedHex }];
  const claimed = new Set<string>([hexKey(seedHex.q, seedHex.r)]);
  while (cluster.length < size) {
    const frontier: Hex[] = [];
    for (const h of cluster) {
      for (const n of hexNeighbors(h)) {
        const nk = hexKey(n.q, n.r);
        if (claimed.has(nk)) continue;
        if (!canHoldResource(tiles, n, radius, kind)) continue;
        if (kind === "iron" && touchesForeignIron(tiles, n, claimed)) continue;
        frontier.push(n);
      }
    }
    if (frontier.length === 0) break;
    const next = frontier[Math.floor(rng() * frontier.length)];
    if (!next) break;
    cluster.push(next);
    claimed.add(hexKey(next.q, next.r));
  }
  return cluster;
}

function touchesForeignIron(tiles: Map<string, Tile>, h: Hex, cluster: Set<string>): boolean {
  for (const n of hexNeighbors(h)) {
    const nk = hexKey(n.q, n.r);
    if (cluster.has(nk)) continue;
    if (tileAt(tiles, n)?.resource === "iron") return true;
  }
  return false;
}

function setResource(tiles: Map<string, Tile>, h: Hex, kind: ResourceKind): void {
  const tile = tileAt(tiles, h);
  if (!tile || tile.biome === "hq" || tile.biome === "ridge" || tile.portal) return;
  tile.resource = kind;
}

function ensureResource(
  tiles: Map<string, Tile>,
  rng: () => number,
  radius: number,
  kind: ResourceKind,
  minCount: number,
): void {
  let count = 0;
  for (const tile of tiles.values()) if (tile.resource === kind) count += 1;
  while (count < minCount) {
    const h = pickResourceHex(tiles, rng, radius, kind, [], 0);
    if (!h) break;
    setResource(tiles, h, kind);
    count += 1;
    if (kind === "iron" && count < minCount) {
      const extra = hexNeighbors(h).find(
        (n) =>
          canHoldResource(tiles, n, radius, "iron") &&
          !touchesForeignIron(tiles, n, new Set([hexKey(h.q, h.r)])),
      );
      if (extra) {
        setResource(tiles, extra, "iron");
        count += 1;
      }
    }
  }
}

function finalizeTiles(tiles: Map<string, Tile>, seed: number): void {
  for (const tile of tiles.values()) {
    const dist = hexDist(tile, ORIGIN);
    tile.claimed = dist <= 1 && !tile.portal;
    if (tile.biome === "ridge") {
      tile.impassable = true;
      tile.resource = null;
      if (tile.elevation < 1.6 || tile.elevation > 2.4) {
        tile.elevation = 1.7 + hash2(tile.q, tile.r, seed + 501) * 0.55;
      }
    } else {
      tile.impassable = false;
    }
    if (tile.biome === "hq" || tile.portal || tile.biome === "ridge") tile.resource = null;
    if (dist !== 0) tile.structureId = null;
    if (!tile.landmark) tile.landmark = "none";
  }
}

function sculptDramaticElevation(tiles: Map<string, Tile>, seed: number): void {
  for (const tile of tiles.values()) {
    const n = hash2(tile.q, tile.r, seed + 1201);
    if (tile.biome === "hq") {
      tile.elevation = 0.42;
    } else if (tile.biome === "stream") {
      tile.elevation = 0.03 + n * 0.05;
    } else if (tile.biome === "highland") {
      tile.elevation = 1.28 + n * 0.42;
    } else if (tile.biome === "ridge") {
      tile.elevation = 1.78 + n * 0.52;
    } else if (tile.biome === "desert") {
      tile.elevation = 0.18 + n * 0.12;
    } else if (tile.biome === "plains") {
      tile.elevation = 0.26 + n * 0.14;
    }
  }
}

function isBridgeCandidate(tiles: Map<string, Tile>, tile: Tile): boolean {
  if (tile.biome !== "stream" || tile.portal) return false;
  const banks = hexNeighbors(tile).filter((n) => {
    const other = tileAt(tiles, n);
    return other && other.biome !== "stream" && other.biome !== "ridge" && !other.impassable;
  });
  return banks.length >= 2;
}

function placeLandmarks(tiles: Map<string, Tile>, seed: number, rng: () => number, radius: number): void {
  for (const tile of tiles.values()) {
    tile.landmark = "none";
    if (tile.biome === "desert" && hash2(tile.q, tile.r, seed + 1303) > 0.28) tile.landmark = "saltflat";
    if (tile.biome === "stream" && hash2(tile.q, tile.r, seed + 1409) > 0.52) tile.landmark = "rapids";
    if (isBridgeCandidate(tiles, tile) && hash2(tile.q, tile.r, seed + 1511) > 0.42) {
      tile.landmark = "bridge";
      tile.elevation = 0.2;
    }
  }

  const highlands = [...tiles.values()].filter(
    (t) => t.biome === "highland" && hexDist(t, ORIGIN) >= 3 && !t.portal && !t.resource,
  );
  shuffle(rng, highlands);
  let vents = 0;
  for (const tile of highlands) {
    if (vents >= 4) break;
    tile.landmark = "geothermal";
    vents += 1;
  }

  const relicPool = [...tiles.values()].filter((t) => {
    const d = hexDist(t, ORIGIN);
    return (
      d >= 4 &&
      d <= radius - 1 &&
      !t.portal &&
      !t.resource &&
      t.biome !== "ridge" &&
      t.biome !== "hq" &&
      t.biome !== "stream" &&
      t.landmark === "none"
    );
  });
  shuffle(rng, relicPool);
  const picks = relicPool.slice(0, 5);
  picks.forEach((tile, i) => {
    tile.landmark = i < 3 ? "relic" : "capacitor";
  });

  const thickets = [...tiles.values()].filter((t) => {
    const d = hexDist(t, ORIGIN);
    return (
      d >= 3 &&
      t.biome === "plains" &&
      t.landmark === "none" &&
      !t.resource &&
      !t.portal &&
      !flankedByWalls(tiles, t) &&
      hash2(t.q, t.r, seed + 1703) > 0.74
    );
  });
  for (const tile of thickets) tile.landmark = "thicket";
}

function flankedByWalls(tiles: Map<string, Tile>, tile: Tile): boolean {
  for (let i = 0; i < 3; i++) {
    const a = tileAt(tiles, { q: tile.q + HEX_DIRS[i]!.q, r: tile.r + HEX_DIRS[i]!.r });
    const b = tileAt(tiles, { q: tile.q + HEX_DIRS[i + 3]!.q, r: tile.r + HEX_DIRS[i + 3]!.r });
    const wall = (t: Tile | undefined) => Boolean(t && (t.biome === "ridge" || t.biome === "highland"));
    if (wall(a) && wall(b)) return true;
  }
  return false;
}

function carveWindPasses(tiles: Map<string, Tile>, seed: number, radius: number): void {
  const candidates = [...tiles.values()]
    .filter((t) => {
      const d = hexDist(t, ORIGIN);
      return d >= 3 && d <= radius - 2 && !t.portal && t.biome !== "hq" && t.biome !== "ridge" && t.biome !== "stream" && !t.resource;
    })
    .sort((a, b) => hash2(a.q, a.r, seed + 1811) - hash2(b.q, b.r, seed + 1811));

  let made = 0;
  for (const tile of candidates) {
    if (made >= 4) break;
    for (let i = 0; i < 3; i++) {
      const da = HEX_DIRS[i]!;
      const db = HEX_DIRS[i + 3]!;
      const a = tileAt(tiles, { q: tile.q + da.q, r: tile.r + da.r });
      const b = tileAt(tiles, { q: tile.q + db.q, r: tile.r + db.r });
      if (!a || !b) continue;
      if (a.biome === "hq" || b.biome === "hq" || a.portal || b.portal || a.resource || b.resource) continue;
      if (hexDist(a, ORIGIN) <= 2 || hexDist(b, ORIGIN) <= 2) continue;
      if (a.biome === "stream" || b.biome === "stream") continue;
      const snap = [
        { tile: a, biome: a.biome, impassable: a.impassable },
        { tile: b, biome: b.biome, impassable: b.impassable },
      ];
      a.biome = "ridge";
      a.impassable = true;
      b.biome = "ridge";
      b.impassable = true;
      if (tile.biome === "ridge") continue;
      if (!corridorsOpen(tiles, radius)) {
        for (const prev of snap) {
          prev.tile.biome = prev.biome;
          prev.tile.impassable = prev.impassable;
        }
        continue;
      }
      made += 1;
      break;
    }
  }
}

function markHydroFeatures(tiles: Map<string, Tile>): void {
  for (const tile of tiles.values()) {
    if (tile.biome !== "stream" || tile.landmark === "bridge") continue;
    const drop = hexNeighbors(tile).some((n) => {
      const other = tileAt(tiles, n);
      return Boolean(other && (other.elevation > tile.elevation + 0.32 || other.biome === "ridge" || other.biome === "highland"));
    });
    if (drop) tile.landmark = "rapids";
  }
}
