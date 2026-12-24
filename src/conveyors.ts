/** Full-hex conveyor belts that carry extractor ore to HQ. */

import { hexDirIndex, hexDist, hexKey, hexNeighborInDir, hexNeighbors, hexToPixel, oppositeDir } from "./hex";
import type { BeltDir, BeltPort, GameState, Hex, Packet, ResourceKind, Structure } from "./types";

const HQ_ID = "hq";
const HQ_HEX: Hex = { q: 0, r: 0 };

export function isBeltKind(kind: string): boolean {
  return kind === "conveyor" || kind === "merger";
}

export function beltInputCount(s: Structure): number {
  return s.kind === "merger" ? 2 : 1;
}

export function beltReady(s: Structure): boolean {
  if (!isBeltKind(s.kind) || s.beltOut == null || s.beltIn == null) return false;
  if (s.kind === "merger" && s.beltIn2 == null) return false;
  return true;
}

export function beltInputs(s: Structure): BeltDir[] {
  const dirs: BeltDir[] = [];
  if (s.beltIn != null) dirs.push(s.beltIn);
  if (s.kind === "merger" && s.beltIn2 != null) dirs.push(s.beltIn2);
  return dirs;
}

function structureAt(state: GameState, hex: Hex): Structure | undefined {
  const tile = state.tiles.get(hexKey(hex.q, hex.r));
  if (!tile?.structureId) return undefined;
  return state.structures.get(tile.structureId);
}

export function beltAcceptsFrom(belt: Structure, from: Hex): boolean {
  if (!isBeltKind(belt.kind)) return false;
  const dir = hexDirIndex(belt, from);
  if (dir == null) return false;
  return beltInputs(belt).includes(dir as BeltDir);
}

function nextHop(state: GameState, from: Structure): Structure | null {
  if (!isBeltKind(from.kind) || from.beltOut == null) return null;
  const destHex = hexNeighborInDir(from, from.beltOut);
  const dest = structureAt(state, destHex);
  if (!dest) return null;
  if (dest.kind === "hq") return dest;
  if (isBeltKind(dest.kind) && beltAcceptsFrom(dest, from)) return dest;
  return null;
}

export function conveyorPathToHq(state: GameState, startId: string): Structure[] | null {
  const start = state.structures.get(startId);
  if (!start) return null;
  if (start.kind === "hq") return [start];

  const came = new Map<string, string | null>();
  const queue: Structure[] = [];

  const enqueue = (node: Structure, prev: string | null) => {
    if (came.has(node.id)) return;
    came.set(node.id, prev);
    queue.push(node);
  };

  if (start.kind === "extractor") {
    for (let dir = 0; dir < 6; dir++) {
      const neighbor = structureAt(state, hexNeighborInDir(start, dir));
      if (!neighbor) continue;
      if (neighbor.kind === "hq") {
        return [start, neighbor];
      }
      if (isBeltKind(neighbor.kind) && beltAcceptsFrom(neighbor, start)) enqueue(neighbor, start.id);
    }
  } else if (isBeltKind(start.kind)) {
    enqueue(start, null);
  } else {
    return null;
  }

  let qi = 0;
  let found: Structure | null = null;
  while (qi < queue.length) {
    const node = queue[qi++]!;
    const hop = nextHop(state, node);
    if (!hop) continue;
    if (hop.kind === "hq") {
      came.set(hop.id, node.id);
      found = hop;
      break;
    }
    enqueue(hop, node.id);
  }
  if (!found && start.kind !== "extractor") return null;
  if (!found) return null;

  const path: Structure[] = [];
  let cur: string | null = found.id;
  while (cur) {
    const node = state.structures.get(cur);
    if (!node) return null;
    path.push(node);
    cur = came.get(cur) ?? null;
  }
  path.reverse();
  if (path[0]?.id !== start.id && start.kind === "extractor") path.unshift(start);
  return path[0]?.id === start.id ? path : null;
}

export function extractorLinked(state: GameState, id: string): boolean {
  return Boolean(conveyorPathToHq(state, id));
}

function dirDelta(a: number, b: number): number {
  return Math.min((a - b + 6) % 6, (b - a + 6) % 6);
}

export function beltTurns(inn: number | null, out: number | null): boolean {
  if (inn == null || out == null) return false;
  return dirDelta(inn, out) !== 3;
}

function portLocal(dir: number, radius: number): { x: number; z: number } {
  const step = hexNeighborInDir({ q: 0, r: 0 }, dir);
  const p = hexToPixel(step.q, step.r);
  const len = Math.hypot(p.x, p.y) || 1;
  return { x: (p.x / len) * radius, z: (p.y / len) * radius };
}

function bezier(
  a: { x: number; z: number },
  c: { x: number; z: number },
  b: { x: number; z: number },
  t: number,
): { x: number; z: number } {
  const u = 1 - t;
  return {
    x: u * u * a.x + 2 * u * t * c.x + t * t * b.x,
    z: u * u * a.z + 2 * u * t * c.z + t * t * b.z,
  };
}

/** Local XZ samples of a belt run from an input side to the output side. */
export function beltCurveLocal(
  inn: number,
  out: number,
  radius = 16.4,
  samples = 10,
): { x: number; z: number; yaw: number }[] {
  const start = portLocal(inn, radius);
  const end = portLocal(out, radius);
  const pts: { x: number; z: number; yaw: number }[] = [];
  const straight = !beltTurns(inn, out);
  const control = { x: 0, z: 0 };
  const n = Math.max(2, samples);
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const p = straight
      ? { x: start.x + (end.x - start.x) * t, z: start.z + (end.z - start.z) * t }
      : bezier(start, control, end, t);
    const t2 = Math.min(1, t + 0.04);
    const q = straight
      ? { x: start.x + (end.x - start.x) * t2, z: start.z + (end.z - start.z) * t2 }
      : bezier(start, control, end, t2);
    pts.push({ x: p.x, z: p.z, yaw: Math.atan2(q.x - p.x, q.z - p.z) });
  }
  return pts;
}

function worldFromLocal(hex: Hex, local: { x: number; z: number }): { x: number; y: number } {
  const c = hexToPixel(hex.q, hex.r);
  return { x: c.x + local.x, y: c.y + local.z };
}

function beltTravelPoints(node: Structure, from: Structure | null, to: Structure | null): { x: number; y: number }[] {
  const innDir = from ? hexDirIndex(node, from) : node.beltIn;
  const outDir = node.beltOut ?? (to ? hexDirIndex(node, to) : null);
  if (innDir == null || outDir == null) return [hexToPixel(node.q, node.r)];
  const curve = beltCurveLocal(innDir, outDir, 15.6, beltTurns(innDir, outDir) ? 8 : 4);
  return curve.map((p) => worldFromLocal(node, p));
}

export function packetPathFrom(nodes: Structure[]): { x: number; y: number }[] {
  if (nodes.length === 0) return [];
  const pts: { x: number; y: number }[] = [];
  for (let i = 0; i < nodes.length; i++) {
    const node = nodes[i]!;
    if (isBeltKind(node.kind)) {
      const run = beltTravelPoints(node, nodes[i - 1] ?? null, nodes[i + 1] ?? null);
      for (const p of run) {
        const last = pts[pts.length - 1];
        if (last && Math.hypot(last.x - p.x, last.y - p.y) < 0.4) continue;
        pts.push(p);
      }
    } else {
      pts.push(hexToPixel(node.q, node.r));
    }
  }
  return pts.length >= 2 ? pts : nodes.map((node) => hexToPixel(node.q, node.r));
}

export function nextBeltPort(s: Structure): BeltPort | null {
  if (!isBeltKind(s.kind)) return null;
  if (s.beltIn == null) return "in";
  if (s.kind === "merger" && s.beltIn2 == null) return "in2";
  if (s.beltOut == null) return "out";
  return null;
}

export function beltConfigHint(s: Structure): string {
  const next = nextBeltPort(s);
  if (next === "in") return "Tap a glowing side for input";
  if (next === "in2") return "Tap a glowing side for the second input";
  if (next === "out") return "Tap a glowing side for output";
  if (beltTurns(s.beltIn, s.beltOut) || (s.beltIn2 != null && beltTurns(s.beltIn2, s.beltOut))) {
    return "Curved belt · tap a side to retune";
  }
  return "Belt aligned · tap a side to retune";
}

export function setBeltPort(state: GameState, beltId: string, port: BeltPort, fromHex: Hex, target: Hex): string | null {
  const belt = state.structures.get(beltId);
  if (!belt || !isBeltKind(belt.kind)) return "Select a conveyor";
  if (fromHex.q !== belt.q || fromHex.r !== belt.r) return "Select a conveyor";
  const dir = hexDirIndex(belt, target);
  if (dir == null) return "Tap a glowing side";
  return setBeltDir(belt, port, dir as BeltDir);
}

export function setBeltDir(belt: Structure, port: BeltPort, value: BeltDir): string | null {
  if (!isBeltKind(belt.kind)) return "Select a conveyor";
  if (port === "out") {
    if (belt.beltIn === value || belt.beltIn2 === value) return "Output must face a different side";
    belt.beltOut = value;
    return "Output set";
  }
  if (port === "in2" && belt.kind !== "merger") return "This belt has one input";
  if (belt.beltOut === value) return "Input must face a different side";
  if (port === "in") {
    if (belt.beltIn2 === value) return "That side is already an input";
    belt.beltIn = value;
    return "Input set";
  }
  if (belt.beltIn === value) return "That side is already an input";
  belt.beltIn2 = value;
  return "Second input set";
}

export function assignBeltSide(state: GameState, beltId: string, dir: BeltDir): string | null {
  const belt = state.structures.get(beltId);
  if (!belt || !isBeltKind(belt.kind)) return "Select a conveyor";
  let port = nextBeltPort(belt);
  if (!port) {
    belt.beltIn = null;
    belt.beltIn2 = null;
    belt.beltOut = null;
    port = "in";
  }
  return setBeltDir(belt, port, dir);
}

function neighborScoreTowardHq(from: Hex, dir: number): number {
  const next = hexNeighborInDir(from, dir);
  return hexDist(next, HQ_HEX);
}

function isBeltSource(s: Structure | undefined): boolean {
  if (!s) return false;
  return s.kind === "extractor" || isBeltKind(s.kind);
}

function isBeltSink(s: Structure | undefined): boolean {
  if (!s) return false;
  return s.kind === "hq" || isBeltKind(s.kind);
}

function usedDirs(belt: Structure): Set<number> {
  const used = new Set<number>();
  if (belt.beltIn != null) used.add(belt.beltIn);
  if (belt.beltIn2 != null) used.add(belt.beltIn2);
  if (belt.beltOut != null) used.add(belt.beltOut);
  return used;
}

function pickBestDir(cands: { dir: number; score: number }[], used: Set<number>): number | null {
  let best: { dir: number; score: number } | null = null;
  for (const c of cands) {
    if (used.has(c.dir)) continue;
    if (!best || c.score < best.score) best = c;
  }
  return best ? best.dir : null;
}

export function previewBeltPorts(
  state: GameState,
  hex: Hex,
  kind: string,
): { inn: number | null; inn2: number | null; out: number | null } {
  const fake: Structure = {
    id: "__preview",
    kind: kind === "merger" ? "merger" : "conveyor",
    q: hex.q,
    r: hex.r,
    hp: 1,
    maxHp: 1,
    tier: 0,
    branch: null,
    powered: true,
    powerRatio: 1,
    firing: false,
    cooldown: 0,
    storedJ: 0,
    extractBuffer: 0,
    angle: 0,
    flash: 0,
    recoil: 0,
    charge: 0,
    powerFill: 0,
    specialCharge: 0,
    specialReadyT: 0,
    overdriveT: 0,
    netSupplyW: 0,
    netDemandW: 0,
    dropT: 0,
    empT: 0,
    mega: null,
    beltIn: null,
    beltIn2: null,
    beltOut: null,
    capacitorBacked: false,
  };
  autoAlignBelt(state, fake, true);
  return { inn: fake.beltIn, inn2: fake.beltIn2, out: fake.beltOut };
}

export function autoAlignBelt(state: GameState, belt: Structure, preview = false): boolean {
  if (!isBeltKind(belt.kind)) return false;
  const sources: { dir: number; score: number }[] = [];
  const sinks: { dir: number; score: number }[] = [];

  for (let dir = 0; dir < 6; dir++) {
    const neighbor = structureAt(state, hexNeighborInDir(belt, dir));
    if (!neighbor) continue;
    const beltDist = hexDist(belt, HQ_HEX);
    const neighborDist = hexDist(neighbor, HQ_HEX);
    const feedsThis = isBeltKind(neighbor.kind) && neighbor.beltOut === oppositeDir(dir);
    const takesThis = isBeltKind(neighbor.kind) && (neighbor.beltIn == null || beltAcceptsFrom(neighbor, belt));
    if (neighbor.kind === "extractor" || feedsThis || (isBeltKind(neighbor.kind) && neighborDist > beltDist)) {
      let score = -neighborDist;
      if (neighbor.kind === "extractor") score -= 8;
      if (feedsThis) score -= 6;
      sources.push({ dir, score });
    }
    if (neighbor.kind === "hq" || takesThis || (isBeltKind(neighbor.kind) && neighborDist < beltDist)) {
      let score = neighborDist;
      if (neighbor.kind === "hq") score -= 10;
      if (takesThis) score -= 4;
      sinks.push({ dir, score });
    }
  }

  if (sinks.length === 0) {
    for (let dir = 0; dir < 6; dir++) {
      const tile = state.tiles.get(hexKey(hexNeighborInDir(belt, dir).q, hexNeighborInDir(belt, dir).r));
      if (!tile?.claimed || tile.impassable) continue;
      sinks.push({ dir, score: neighborScoreTowardHq(belt, dir) + 4 });
    }
  }

  let changed = false;
  const used = usedDirs(belt);

  if (belt.beltIn == null) {
    const dir = pickBestDir(sources, used);
    if (dir != null) {
      belt.beltIn = dir as BeltDir;
      used.add(dir);
      changed = true;
    }
  }
  if (belt.kind === "merger" && belt.beltIn2 == null) {
    const dir = pickBestDir(sources, used);
    if (dir != null) {
      belt.beltIn2 = dir as BeltDir;
      used.add(dir);
      changed = true;
    }
  }
  if (belt.beltOut == null) {
    const dir = pickBestDir(sinks, used);
    if (dir != null) {
      belt.beltOut = dir as BeltDir;
      used.add(dir);
      changed = true;
    } else if (belt.beltIn != null) {
      const fallback = oppositeDir(belt.beltIn);
      if (!used.has(fallback)) {
        belt.beltOut = fallback as BeltDir;
        changed = true;
      }
    }
  }

  if (!preview && belt.beltIn == null && sources.length === 0) {
    for (let dir = 0; dir < 6; dir++) {
      if (belt.beltOut === dir) continue;
      const away = hexDist(hexNeighborInDir(belt, dir), HQ_HEX);
      if (away > hexDist(belt, HQ_HEX)) {
        belt.beltIn = dir as BeltDir;
        changed = true;
        break;
      }
    }
  }

  return changed;
}

export function autoAlignNeighborhood(state: GameState, hex: Hex): void {
  const self = structureAt(state, hex);
  if (self && isBeltKind(self.kind)) autoAlignBelt(state, self);

  for (const n of hexNeighbors(hex)) {
    const neighbor = structureAt(state, n);
    if (!neighbor || !isBeltKind(neighbor.kind)) continue;
    const dirToSelf = hexDirIndex(neighbor, hex);
    if (dirToSelf == null) continue;
    const selfCloser = hexDist(hex, HQ_HEX) < hexDist(neighbor, HQ_HEX);
    const selfFarther = hexDist(hex, HQ_HEX) > hexDist(neighbor, HQ_HEX);
    if (self && (self.kind === "hq" || (isBeltKind(self.kind) && selfCloser))) {
      if (neighbor.beltOut == null && neighbor.beltIn !== dirToSelf && neighbor.beltIn2 !== dirToSelf) {
        neighbor.beltOut = dirToSelf as BeltDir;
      }
    }
    if (self && (self.kind === "extractor" || (isBeltKind(self.kind) && selfFarther))) {
      if (neighbor.beltIn == null && neighbor.beltOut !== dirToSelf) {
        neighbor.beltIn = dirToSelf as BeltDir;
      } else if (
        neighbor.kind === "merger" &&
        neighbor.beltIn2 == null &&
        neighbor.beltIn !== dirToSelf &&
        neighbor.beltOut !== dirToSelf
      ) {
        neighbor.beltIn2 = dirToSelf as BeltDir;
      }
    }
    autoAlignBelt(state, neighbor);
  }
}

export function beltSpeed(s: Structure): number {
  const base = s.kind === "merger" ? 88 : 96;
  if (s.tier >= 2) return base * 1.28;
  if (s.tier >= 1) return base * 1.14;
  return base;
}

export function emitBeltPacket(
  state: GameState,
  extractor: Structure,
  kind: ResourceKind,
  refined: boolean,
): boolean {
  const nodes = conveyorPathToHq(state, extractor.id);
  if (!nodes || nodes.length < 2) return false;
  const start = hexToPixel(extractor.q, extractor.r);
  const packet: Packet = {
    x: start.x,
    y: start.y,
    path: packetPathFrom(nodes),
    index: 1,
    kind,
    speed: beltSpeed(extractor) * (refined ? 1.12 : 1),
    value: refined ? 2 : 1,
    refined,
  };
  const firstBelt = nodes[1];
  if (firstBelt && isBeltKind(firstBelt.kind)) packet.speed = beltSpeed(firstBelt) * (refined ? 1.12 : 1);
  state.packets.push(packet);
  return true;
}

export function beltPortLabel(s: Structure): string {
  return beltConfigHint(s);
}

export { oppositeDir };
