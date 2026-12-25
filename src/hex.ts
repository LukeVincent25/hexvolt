import { HEX_SIZE, type Hex, type Tile } from "./types";

export const HEX_DIRS: Hex[] = [
  { q: 1, r: 0 },
  { q: 1, r: -1 },
  { q: 0, r: -1 },
  { q: -1, r: 0 },
  { q: -1, r: 1 },
  { q: 0, r: 1 },
];

export function hexKey(q: number, r: number): string {
  return `${q},${r}`;
}

export function parseKey(key: string): Hex {
  const [q, r] = key.split(",").map(Number);
  return { q: q ?? 0, r: r ?? 0 };
}

export function hexEq(a: Hex, b: Hex): boolean {
  return a.q === b.q && a.r === b.r;
}

export function hexAdd(a: Hex, b: Hex): Hex {
  return { q: a.q + b.q, r: a.r + b.r };
}

export function hexDist(a: Hex, b: Hex): number {
  const dq = a.q - b.q;
  const dr = a.r - b.r;
  const ds = -dq - dr;
  return (Math.abs(dq) + Math.abs(dr) + Math.abs(ds)) / 2;
}

export function hexNeighbors(h: Hex): Hex[] {
  return HEX_DIRS.map((d) => hexAdd(h, d));
}

export function hexNeighborInDir(h: Hex, dir: number): Hex {
  const step = HEX_DIRS[((dir % 6) + 6) % 6]!;
  return hexAdd(h, step);
}

export function hexDirIndex(from: Hex, to: Hex): number | null {
  const dq = to.q - from.q;
  const dr = to.r - from.r;
  for (let i = 0; i < HEX_DIRS.length; i++) {
    const d = HEX_DIRS[i]!;
    if (d.q === dq && d.r === dr) return i;
  }
  return null;
}

/** Neighbor direction whose side is closest to a world point on the hex. */
export function hexSideDir(cx: number, cy: number, x: number, y: number): number {
  const dx = x - cx;
  const dy = y - cy;
  let best = 0;
  let bestDot = -Infinity;
  for (let i = 0; i < HEX_DIRS.length; i++) {
    const step = HEX_DIRS[i]!;
    const np = hexToPixel(step.q, step.r);
    const len = Math.hypot(np.x, np.y) || 1;
    const dot = (dx * np.x + dy * np.y) / len;
    if (dot > bestDot) {
      bestDot = dot;
      best = i;
    }
  }
  return best;
}

/** Corner index of the edge that faces a neighbor direction. */
export function hexEdgeIndex(dir: number): number {
  return (6 - (((dir % 6) + 6) % 6)) % 6;
}

export function oppositeDir(dir: number): number {
  return (dir + 3) % 6;
}

export function hexRing(center: Hex, radius: number): Hex[] {
  if (radius <= 0) return [{ ...center }];
  const results: Hex[] = [];
  let hex = hexAdd(center, { q: HEX_DIRS[4]!.q * radius, r: HEX_DIRS[4]!.r * radius });
  for (let i = 0; i < 6; i++) {
    for (let j = 0; j < radius; j++) {
      results.push(hex);
      hex = hexAdd(hex, HEX_DIRS[i]!);
    }
  }
  return results;
}

export function hexSpiral(center: Hex, radius: number): Hex[] {
  const out: Hex[] = [{ ...center }];
  for (let k = 1; k <= radius; k++) out.push(...hexRing(center, k));
  return out;
}

export function hexToPixel(q: number, r: number, size = HEX_SIZE): { x: number; y: number } {
  const x = size * (Math.sqrt(3) * q + (Math.sqrt(3) / 2) * r);
  const y = size * ((3 / 2) * r);
  return { x, y };
}

export function pixelToHex(x: number, y: number, size = HEX_SIZE): Hex {
  const q = ((Math.sqrt(3) / 3) * x - (1 / 3) * y) / size;
  const r = ((2 / 3) * y) / size;
  return hexRound(q, r);
}

export function hexRound(fq: number, fr: number): Hex {
  const fs = -fq - fr;
  let q = Math.round(fq);
  let r = Math.round(fr);
  const s = Math.round(fs);
  const qDiff = Math.abs(q - fq);
  const rDiff = Math.abs(r - fr);
  const sDiff = Math.abs(s - fs);
  if (qDiff > rDiff && qDiff > sDiff) q = -r - s;
  else if (rDiff > sDiff) r = -q - s;
  return { q, r };
}

export function hexCorners(cx: number, cy: number, size = HEX_SIZE): { x: number; y: number }[] {
  const pts: { x: number; y: number }[] = [];
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 180) * (60 * i - 30);
    pts.push({ x: cx + size * Math.cos(angle), y: cy + size * Math.sin(angle) });
  }
  return pts;
}

/** Point on a pointy-top hex rim, from the tile center toward a target. */
export function hexBoundaryPoint(
  cx: number,
  cy: number,
  tx: number,
  ty: number,
  size = HEX_SIZE,
  scale = 1,
): { x: number; y: number } {
  const dx = tx - cx;
  const dy = ty - cy;
  const len = Math.hypot(dx, dy);
  if (len < 1e-6) return { x: cx, y: cy };
  const ux = dx / len;
  const uy = dy / len;
  const apothem = size * (Math.sqrt(3) / 2) * scale;
  let maxDot = 0;
  for (let i = 0; i < 6; i++) {
    const ang = (Math.PI / 3) * i;
    const d = ux * Math.cos(ang) + uy * Math.sin(ang);
    if (d > maxDot) maxDot = d;
  }
  const rim = maxDot > 1e-6 ? apothem / maxDot : apothem;
  return { x: cx + ux * rim, y: cy + uy * rim };
}

type RoutePt = { x: number; y: number };

const VERTEX_SNAP = 0.85;

function routeDist(a: RoutePt, b: RoutePt): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function vertexKey(p: RoutePt): string {
  return `${Math.round(p.x * 256)},${Math.round(p.y * 256)}`;
}

function distToSegment(px: number, py: number, a: RoutePt, b: RoutePt): number {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len2 = dx * dx + dy * dy;
  if (len2 <= 1e-8) return Math.hypot(px - a.x, py - a.y);
  const t = Math.max(0, Math.min(1, ((px - a.x) * dx + (py - a.y) * dy) / len2));
  return Math.hypot(px - (a.x + t * dx), py - (a.y + t * dy));
}

function closestPointOnSegment(p: RoutePt, a: RoutePt, b: RoutePt): RoutePt {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len2 = dx * dx + dy * dy;
  if (len2 <= 1e-8) return { x: a.x, y: a.y };
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / len2));
  return { x: a.x + t * dx, y: a.y + t * dy };
}

function crossTrack(p: RoutePt, ax: number, ay: number, bx: number, by: number): number {
  return distToSegment(p.x, p.y, { x: ax, y: ay }, { x: bx, y: by });
}

function signedSide(p: RoutePt, ax: number, ay: number, bx: number, by: number): number {
  return (bx - ax) * (p.y - ay) - (by - ay) * (p.x - ax);
}

/** Hexes whose rims can participate in a local edge path between two tiles. */
function corridorHexes(start: Hex, end: Hex): Hex[] {
  const span = hexDist(start, end);
  const pad = span + 2;
  const out: Hex[] = [];
  const minQ = Math.min(start.q, end.q) - pad;
  const maxQ = Math.max(start.q, end.q) + pad;
  const minR = Math.min(start.r, end.r) - pad;
  const maxR = Math.max(start.r, end.r) + pad;
  for (let q = minQ; q <= maxQ; q++) {
    for (let r = minR; r <= maxR; r++) {
      const hex = { q, r };
      if (hexDist(hex, start) <= pad || hexDist(hex, end) <= pad) out.push(hex);
    }
  }
  return out;
}

function addGraphEdge(
  adj: Map<string, { to: string; w: number }[]>,
  a: string,
  b: string,
  w: number,
): void {
  if (a === b) return;
  const push = (from: string, to: string) => {
    const list = adj.get(from);
    if (!list) {
      adj.set(from, [{ to, w }]);
      return;
    }
    if (list.some((e) => e.to === to)) return;
    list.push({ to, w });
  };
  push(a, b);
  push(b, a);
}

function attachPortToHex(
  port: RoutePt,
  hex: Hex,
  size: number,
  nodes: Map<string, RoutePt>,
  adj: Map<string, { to: string; w: number }[]>,
): string {
  const center = hexToPixel(hex.q, hex.r, size);
  const corners = hexCorners(center.x, center.y, size);
  let snapCorner = -1;
  let snapCornerDist = VERTEX_SNAP;
  for (let i = 0; i < 6; i++) {
    const d = routeDist(port, corners[i]!);
    if (d < snapCornerDist) {
      snapCornerDist = d;
      snapCorner = i;
    }
  }
  if (snapCorner >= 0) {
    const corner = corners[snapCorner]!;
    const key = vertexKey(corner);
    if (!nodes.has(key)) nodes.set(key, { x: corner.x, y: corner.y });
    return key;
  }

  let bestEdge = 0;
  let bestDist = Infinity;
  let bestPt = port;
  for (let i = 0; i < 6; i++) {
    const a = corners[i]!;
    const b = corners[(i + 1) % 6]!;
    const hit = closestPointOnSegment(port, a, b);
    const d = routeDist(port, hit);
    if (d < bestDist) {
      bestDist = d;
      bestEdge = i;
      bestPt = hit;
    }
  }
  const a = corners[bestEdge]!;
  const b = corners[(bestEdge + 1) % 6]!;
  const key = vertexKey(bestPt);
  nodes.set(key, bestPt);
  const ka = vertexKey(a);
  const kb = vertexKey(b);
  if (!nodes.has(ka)) nodes.set(ka, { x: a.x, y: a.y });
  if (!nodes.has(kb)) nodes.set(kb, { x: b.x, y: b.y });
  addGraphEdge(adj, key, ka, routeDist(bestPt, a));
  addGraphEdge(adj, key, kb, routeDist(bestPt, b));
  return key;
}

function shortestEdgePath(
  adj: Map<string, { to: string; w: number }[]>,
  nodes: Map<string, RoutePt>,
  start: string,
  goal: string,
  ax: number,
  ay: number,
  bx: number,
  by: number,
): string[] | null {
  const dist = new Map<string, number>();
  const prev = new Map<string, string>();
  const pending = new Set<string>(nodes.keys());
  dist.set(start, 0);
  while (pending.size > 0) {
    let best: string | null = null;
    let bestD = Infinity;
    for (const key of pending) {
      const d = dist.get(key);
      if (d === undefined) continue;
      if (d < bestD) {
        bestD = d;
        best = key;
      }
    }
    if (best === null) break;
    pending.delete(best);
    if (best === goal) break;
    const edges = adj.get(best);
    if (!edges) continue;
    for (const edge of edges) {
      if (!pending.has(edge.to)) continue;
      const from = nodes.get(best)!;
      const to = nodes.get(edge.to)!;
      const mid = { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 };
      const step =
        edge.w + 1e-5 * crossTrack(mid, ax, ay, bx, by) + 1e-7 * signedSide(mid, ax, ay, bx, by);
      const next = bestD + step;
      const old = dist.get(edge.to);
      if (old === undefined || next < old - 1e-12) {
        dist.set(edge.to, next);
        prev.set(edge.to, best);
      }
    }
  }
  if (!dist.has(goal)) return null;
  const path = [goal];
  let cur = goal;
  while (cur !== start) {
    const p = prev.get(cur);
    if (!p) return null;
    cur = p;
    path.push(cur);
  }
  path.reverse();
  return path;
}

function collapseRoute(pts: RoutePt[]): RoutePt[] {
  if (pts.length <= 2) return pts;
  const out: RoutePt[] = [pts[0]!];
  for (let i = 1; i < pts.length - 1; i++) {
    const prev = out[out.length - 1]!;
    const cur = pts[i]!;
    const next = pts[i + 1]!;
    if (routeDist(prev, cur) < 0.2) continue;
    const ax = cur.x - prev.x;
    const ay = cur.y - prev.y;
    const bx = next.x - cur.x;
    const by = next.y - cur.y;
    const cross = ax * by - ay * bx;
    const dot = ax * bx + ay * by;
    if (Math.abs(cross) < 0.35 && dot > 0) continue;
    out.push(cur);
  }
  const last = pts[pts.length - 1]!;
  if (routeDist(out[out.length - 1]!, last) >= 0.2) out.push(last);
  else out[out.length - 1] = last;
  return out;
}

function densifyRoute(pts: RoutePt[], step: number): RoutePt[] {
  if (pts.length < 2) return pts;
  const out: RoutePt[] = [{ ...pts[0]! }];
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i]!;
    const b = pts[i + 1]!;
    const len = routeDist(a, b);
    const n = Math.max(1, Math.ceil(len / step));
    for (let k = 1; k <= n; k++) {
      const t = k / n;
      out.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
    }
  }
  return out;
}

function offsetRoute(pts: RoutePt[], lateral: number): RoutePt[] {
  if (lateral === 0 || pts.length < 2) return pts;
  const first = pts[0]!;
  const last = pts[pts.length - 1]!;
  let dx = last.x - first.x;
  let dy = last.y - first.y;
  const len = Math.hypot(dx, dy) || 1;
  const px = (-dy / len) * lateral;
  const py = (dx / len) * lateral;
  return pts.map((p) => ({ x: p.x + px, y: p.y + py }));
}

function rimPort(cx: number, cy: number, tx: number, ty: number, size: number): RoutePt {
  return hexBoundaryPoint(cx, cy, tx, ty, size, 1);
}

function hexEdgeRoute(
  ax: number,
  ay: number,
  bx: number,
  by: number,
  size: number,
): RoutePt[] {
  const start = pixelToHex(ax, ay, size);
  const end = pixelToHex(bx, by, size);
  const portA = rimPort(ax, ay, bx, by, size);
  const portB = rimPort(bx, by, ax, ay, size);
  if (hexEq(start, end)) return [portA, portB];
  // Keep the undirected rim walk stable so previews match placed cables
  // even when the stored wire ends are swapped.
  if (end.q < start.q || (end.q === start.q && end.r < start.r)) {
    return hexEdgeRoute(bx, by, ax, ay, size).reverse();
  }

  const nodes = new Map<string, RoutePt>();
  const adj = new Map<string, { to: string; w: number }[]>();
  for (const hex of corridorHexes(start, end)) {
    const c = hexToPixel(hex.q, hex.r, size);
    const corners = hexCorners(c.x, c.y, size);
    for (let i = 0; i < 6; i++) {
      const a = corners[i]!;
      const b = corners[(i + 1) % 6]!;
      const ka = vertexKey(a);
      const kb = vertexKey(b);
      if (!nodes.has(ka)) nodes.set(ka, { x: a.x, y: a.y });
      if (!nodes.has(kb)) nodes.set(kb, { x: b.x, y: b.y });
      addGraphEdge(adj, ka, kb, routeDist(a, b));
    }
  }

  const startKey = attachPortToHex(portA, start, size, nodes, adj);
  const goalKey = attachPortToHex(portB, end, size, nodes, adj);
  if (startKey === goalKey) return [nodes.get(startKey) ?? portA, nodes.get(goalKey) ?? portB];

  const keys = shortestEdgePath(adj, nodes, startKey, goalKey, ax, ay, bx, by);
  if (!keys || keys.length < 2) return [portA, portB];
  const pts = keys.map((k) => nodes.get(k)!).filter(Boolean);
  return densifyRoute(collapseRoute(pts), size * 0.5);
}

/**
 * Wire/pipe path that stays on tile rims and aims along the link direction.
 * Adjacent links are a short stub on the shared edge. Longer links follow the
 * shortest walk along hexagon sides so the cable never detours across a tile.
 */
export function linkEdgeRoute(
  ax: number,
  ay: number,
  bx: number,
  by: number,
  size = HEX_SIZE,
  lateral = 0,
): { x: number; y: number }[] {
  const portA = hexBoundaryPoint(ax, ay, bx, by, size, 0.98);
  const portB = hexBoundaryPoint(bx, by, ax, ay, size, 0.98);
  let pts: { x: number; y: number }[] = [portA, portB];
  const gap = Math.hypot(portB.x - portA.x, portB.y - portA.y);
  const start = pixelToHex(ax, ay, size);
  const end = pixelToHex(bx, by, size);
  if (hexDist(start, end) <= 1 || gap < size * 0.55) {
    const mx = (portA.x + portB.x) / 2;
    const my = (portA.y + portB.y) / 2;
    let dx = bx - ax;
    let dy = by - ay;
    const len = Math.hypot(dx, dy) || 1;
    dx /= len;
    dy /= len;
    const half = size * 0.36;
    pts = [
      { x: mx - dx * half, y: my - dy * half },
      { x: mx + dx * half, y: my + dy * half },
    ];
  } else {
    pts = hexEdgeRoute(ax, ay, bx, by, size);
  }
  return offsetRoute(pts, lateral);
}

export function distToPolyline(
  px: number,
  py: number,
  pts: { x: number; y: number }[],
): number {
  let best = Infinity;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i]!;
    const b = pts[i + 1]!;
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len2 = dx * dx + dy * dy;
    let d: number;
    if (len2 <= 1e-8) d = Math.hypot(px - a.x, py - a.y);
    else {
      const t = Math.max(0, Math.min(1, ((px - a.x) * dx + (py - a.y) * dy) / len2));
      d = Math.hypot(px - (a.x + t * dx), py - (a.y + t * dy));
    }
    if (d < best) best = d;
  }
  return best;
}

export const WIRE_HIT_RADIUS = 11;
export const PIPE_HIT_RADIUS = 9;
export const PIPE_EDGE_LATERAL = 3.2;

export function inMap(h: Hex, radius: number): boolean {
  return hexDist(h, { q: 0, r: 0 }) <= radius;
}

export function getTile(tiles: Map<string, Tile>, h: Hex): Tile | undefined {
  return tiles.get(hexKey(h.q, h.r));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

export function dist(ax: number, ay: number, bx: number, by: number): number {
  const dx = ax - bx;
  const dy = ay - by;
  return Math.hypot(dx, dy);
}

export function formatWatts(w: number): string {
  const sign = w < 0 ? "-" : "";
  const abs = Math.abs(w);
  if (abs >= 1000) return `${sign}${(abs / 1000).toFixed(2)} kW`;
  return `${sign}${Math.round(abs)} W`;
}

export function uid(prefix: string): string {
  uid.n += 1;
  return `${prefix}_${uid.n}_${Math.random().toString(36).slice(2, 7)}`;
}
uid.n = 1;
