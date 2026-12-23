/** Full-hex conveyor belts that carry extractor ore to HQ. */

import { hexDirIndex, hexKey, hexNeighborInDir, hexToPixel, oppositeDir } from "./hex";
import type { BeltDir, BeltPort, GameState, Hex, Packet, ResourceKind, Structure } from "./types";

const HQ_ID = "hq";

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

export function packetPathFrom(nodes: Structure[]): { x: number; y: number }[] {
  return nodes.map((node) => hexToPixel(node.q, node.r));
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
  return "Tap a side to reset input and output";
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
