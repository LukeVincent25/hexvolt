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
