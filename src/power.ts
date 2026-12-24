import { drawWatts, genWatts, getDef } from "./buildings";
import { requiredWireHqTier } from "./hqProgress";
import { clamp, dist, distToPolyline, hexDist, hexKey, hexNeighbors, hexToPixel, linkEdgeRoute, uid } from "./hex";
import { profileFor, storeCapacity } from "./upgrades";
import {
  TRANSFORMER_HV_W,
  isHvNode,
  isTransformer,
  needsHighVoltage,
  voltageLinkError,
  wireIsHighVoltage,
} from "./voltage";
import {
  CAPACITOR_JOULES,
  GENERATOR_BUDGET_W,
  GENERATOR_OUT_WIRES,
  PYLON_WIRE_RANGE,
  WIRE_RANGE,
  WIRE_TIERS,
  type GameState,
  type Pulse,
  type Structure,
  type StructureDef,
  type StructureKind,
  type Tile,
  type Wire,
  type WireDef,
  type WireTier,
} from "./types";

export const GENERATOR_WIRE_FULL =
  "Generator already has 1 wire out · branch with a Relay Pylon";

const BROWNOUT_FLOOR = 0.15;
const OVERLOAD_FLOOR = 0.08;
const WIRE_LOAD_MAX = 1.5;
const PULSE_SPEED_BASE = 0.42;
const PULSE_SPEED_LOAD = 0.55;
const MAX_WIRE_LOSS = 0.9;
const PYLON_RANGE_BONUS = Math.max(0, PYLON_WIRE_RANGE - WIRE_RANGE);
const HQ_ID = "hq";

interface NetworkSolve {
  ids: string[];
  supplyW: number;
  demandW: number;
  lineLossW: number;
  brownout: boolean;
  overload: boolean;
  powered: boolean;
  powerRatio: number;
  hasGenerator: boolean;
  hop: Map<string, number>;
}

interface WireLink {
  wire: Wire;
  other: string;
}

function selectedTier(state: GameState): WireTier {
  return normalizeTier(state.wireTier);
}

function normalizeTier(tier: unknown): WireTier {
  if (tier === 2 || tier === 3) return tier;
  return 1;
}

export function wireDef(tier: WireTier): WireDef {
  return WIRE_TIERS[normalizeTier(tier)];
}

function structureDef(kind: StructureKind): StructureDef | null {
  const def = getDef(kind) as StructureDef | undefined;
  return def ?? null;
}

function tileFor(state: GameState, s: Structure): Tile {
  const tile = state.tiles.get(hexKey(s.q, s.r));
  if (tile) return tile;
  return {
    q: s.q,
    r: s.r,
    biome: s.kind === "hq" ? "hq" : "plains",
    resource: null,
    claimed: true,
    portal: false,
    structureId: s.id,
    elevation: 0,
    impassable: false,
    visible: true,
    explored: true,
    landmark: "none",
  };
}

function isGeneratorNode(s: Structure, hv = false): boolean {
  if (hv) return isTransformer(s.kind) && s.powered;
  if (s.kind === "hq" || s.id === HQ_ID) return true;
  return Boolean(structureDef(s.kind)?.isGenerator);
}

function generatorWatts(state: GameState, s: Structure, hv = false): number {
  if (hv) {
    if (!isTransformer(s.kind) || !s.powered) return 0;
    return TRANSFORMER_HV_W * Math.max(0.2, s.powerRatio || 1);
  }
  if (!isGeneratorNode(s)) return 0;
  let produced = 0;
  try {
    produced = genWatts(s, tileFor(state, s), state);
  } catch {
    produced = 0;
  }
  if (!Number.isFinite(produced)) produced = 0;
  if (s.kind === "hq" || s.id === HQ_ID) {
    return Math.min(GENERATOR_BUDGET_W, Math.max(produced + (state.relicBonusW || 0), 1));
  }
  if (s.tier >= 2) produced *= 1 + neighborAura(state, s);
  return Math.min(GENERATOR_BUDGET_W, Math.max(0, produced));
}

function neighborAura(state: GameState, s: Structure): number {
  let boost = 0;
  for (const n of hexNeighbors({ q: s.q, r: s.r })) {
    const tile = state.tiles.get(hexKey(n.q, n.r));
    if (!tile?.structureId) continue;
    const other = state.structures.get(tile.structureId);
    if (!other) continue;
    if (other.tier < 2) continue;
    if (getDef(other.kind).isGenerator || other.kind === "pylon") boost += 0.06;
  }
  return Math.min(0.24, boost);
}

function loadWatts(s: Structure): number {
  try {
    const draw = drawWatts(s);
    const sap = (s.empT ?? 0) > 0 ? 28 : 0;
    return (Number.isFinite(draw) ? Math.max(0, draw) : 0) + sap;
  } catch {
    return 0;
  }
}

function capLimit(s: Structure): number {
  const stored = storeCapacity(s);
  if (stored > 0) return stored;
  return s.kind === "capacitor" ? CAPACITOR_JOULES : 0;
}

function wireCount(state: GameState, id: string): number {
  let n = 0;
  for (const w of state.wires) {
    if (w.a === id || w.b === id) n += 1;
  }
  return n;
}

export function isPowerGenerator(s: Structure | undefined | null): boolean {
  if (!s) return false;
  if (s.kind === "hq" || s.id === HQ_ID) return true;
  return Boolean(structureDef(s.kind)?.isGenerator);
}

export function outgoingWireCount(state: GameState, id: string): number {
  let n = 0;
  for (const w of state.wires) {
    if (w.a === id) n += 1;
  }
  return n;
}

export function generatorHasFreeOut(state: GameState, id: string): boolean {
  const s = state.structures.get(id);
  if (!isPowerGenerator(s)) return true;
  return outgoingWireCount(state, id) < GENERATOR_OUT_WIRES;
}

function canonicalWireEnds(state: GameState, a: string, b: string): { a: string; b: string } {
  const sa = state.structures.get(a);
  const sb = state.structures.get(b);
  if (isPowerGenerator(sb) && !isPowerGenerator(sa)) return { a: b, b: a };
  return { a, b };
}

function alreadyWired(state: GameState, a: string, b: string): boolean {
  for (const w of state.wires) {
    if ((w.a === a && w.b === b) || (w.a === b && w.b === a)) return true;
  }
  return false;
}

function pylonBonus(state: GameState, id: string): number {
  const s = state.structures.get(id);
  if (!s || s.kind !== "pylon") return 0;
  return PYLON_RANGE_BONUS + profileFor(s).rangeBonus;
}

function linkRangeForTier(state: GameState, a: string, b: string, tier: WireTier): number {
  const base = wireDef(tier).range;
  return base + Math.max(pylonBonus(state, a), pylonBonus(state, b));
}

function spanBetween(state: GameState, a: string, b: string): number {
  const sa = state.structures.get(a);
  const sb = state.structures.get(b);
  if (!sa || !sb) return Number.POSITIVE_INFINITY;
  return hexDist({ q: sa.q, r: sa.r }, { q: sb.q, r: sb.r });
}

function affordError(state: GameState, def: WireDef): string | null {
  const iron = Number.isFinite(state.iron) ? state.iron : 0;
  const crystal = Number.isFinite(state.crystal) ? state.crystal : 0;
  if (iron < def.costIron) return "Not enough iron";
  if (crystal < def.costCrystal) return "Not enough crystal";
  return null;
}

function topologyError(
  state: GameState,
  a: string,
  b: string,
  tier: WireTier,
): string | null {
  if (a === b) return "Same node";
  const ends = canonicalWireEnds(state, a, b);
  a = ends.a;
  b = ends.b;
  const sa = state.structures.get(a);
  const sb = state.structures.get(b);
  if (!sa || !sb) return "Missing structure";
  if (alreadyWired(state, a, b)) return "Already linked";
  const d = spanBetween(state, a, b);
  if (d > linkRangeForTier(state, a, b, tier) + 1e-6) return "Out of range";
  if (isPowerGenerator(sa) && outgoingWireCount(state, a) >= GENERATOR_OUT_WIRES) return GENERATOR_WIRE_FULL;
  if (isPowerGenerator(sb) && !isPowerGenerator(sa) && outgoingWireCount(state, b) >= GENERATOR_OUT_WIRES) {
    return GENERATOR_WIRE_FULL;
  }
  if (wireCount(state, a) >= profileFor(sa).linkCap) return "Link capacity full";
  if (wireCount(state, b) >= profileFor(sb).linkCap) return "Link capacity full";
  const volt = voltageLinkError(sa, sb);
  if (volt) return volt;
  return null;
}

function normalizeWire(wire: Wire): void {
  const tier = normalizeTier(wire.tier);
  const def = wireDef(tier);
  wire.tier = tier;
  wire.capacityW = def.capacityW;
  if (!Number.isFinite(wire.flowW) || wire.flowW < 0) wire.flowW = 0;
  if (!Number.isFinite(wire.load) || wire.load < 0) wire.load = 0;
  wire.overloaded = Boolean(wire.overloaded);
  if (!wire.id) wire.id = uid("wire");
}

function wireHexLen(state: GameState, wire: Wire): number {
  const d = spanBetween(state, wire.a, wire.b);
  return Number.isFinite(d) ? Math.max(0, d) : 0;
}

function copperDimmed(state: GameState, wire: Wire): boolean {
  if (normalizeTier(wire.tier) !== 1) return false;
  const a = state.structures.get(wire.a);
  const b = state.structures.get(wire.b);
  if (!a || !b) return false;
  const ax = hexToPixel(a.q, a.r);
  const bx = hexToPixel(b.q, b.r);
  for (const enemy of state.enemies) {
    if (enemy.kind !== "leech" && enemy.kind !== "disruptor" && enemy.kind !== "boss") continue;
    if ((enemy.empT ?? 0) <= 0 && enemy.kind !== "leech") continue;
    const da = Math.hypot(enemy.x - ax.x, enemy.y - ax.y);
    const db = Math.hypot(enemy.x - bx.x, enemy.y - bx.y);
    if (da < 92 || db < 92) return true;
  }
  return false;
}

function wireLossFrac(state: GameState, wire: Wire): number {
  const def = wireDef(normalizeTier(wire.tier));
  const base = wireHexLen(state, wire) * def.lossPerHex;
  const dim = copperDimmed(state, wire) ? 0.16 : 0;
  return clamp(base + dim, 0, MAX_WIRE_LOSS);
}

function keepFrac(loss: number): number {
  return Math.max(1e-6, 1 - loss);
}

function wireFitsSide(state: GameState, w: Wire, hv: boolean): boolean {
  return wireIsHighVoltage(state, w) === hv;
}

function nodeFitsSide(s: Structure, hv: boolean): boolean {
  if (hv) return isHvNode(s.kind);
  return !needsHighVoltage(s.kind);
}

function buildAdjacency(state: GameState, hv = false): Map<string, string[]> {
  const adj = new Map<string, string[]>();
  for (const s of state.structures.values()) {
    if (nodeFitsSide(s, hv)) adj.set(s.id, []);
  }
  for (const w of state.wires) {
    if (!wireFitsSide(state, w, hv)) continue;
    if (!adj.has(w.a) || !adj.has(w.b)) continue;
    adj.get(w.a)!.push(w.b);
    adj.get(w.b)!.push(w.a);
  }
  return adj;
}

function buildForward(state: GameState, hv = false): Map<string, string[]> {
  const adj = new Map<string, string[]>();
  for (const s of state.structures.values()) {
    if (nodeFitsSide(s, hv)) adj.set(s.id, []);
  }
  for (const w of state.wires) {
    if (!wireFitsSide(state, w, hv)) continue;
    if (!adj.has(w.a) || !adj.has(w.b)) continue;
    adj.get(w.a)!.push(w.b);
  }
  return adj;
}

function buildLinks(state: GameState, ids: string[]): Map<string, WireLink[]> {
  const idSet = new Set(ids);
  const links = new Map<string, WireLink[]>();
  for (const id of ids) links.set(id, []);
  for (const w of state.wires) {
    if (!idSet.has(w.a) || !idSet.has(w.b)) continue;
    if (!state.structures.has(w.a) || !state.structures.has(w.b)) continue;
    links.get(w.b)!.push({ wire: w, other: w.a });
  }
  return links;
}

function connectedComponents(state: GameState, adj: Map<string, string[]>): string[][] {
  const seen = new Set<string>();
  const components: string[][] = [];
  for (const start of adj.keys()) {
    if (seen.has(start)) continue;
    const ids: string[] = [];
    const queue = [start];
    seen.add(start);
    let qi = 0;
    while (qi < queue.length) {
      const id = queue[qi]!;
      qi += 1;
      ids.push(id);
      const neighbors = adj.get(id);
      if (!neighbors) continue;
      for (const n of neighbors) {
        if (seen.has(n)) continue;
        seen.add(n);
        queue.push(n);
      }
    }
    components.push(ids);
  }
  return components;
}

function hopsFromGenerators(
  state: GameState,
  ids: string[],
  adj: Map<string, string[]>,
  hv = false,
): Map<string, number> {
  const hop = new Map<string, number>();
  const queue: string[] = [];
  for (const id of ids) {
    const s = state.structures.get(id);
    if (!s || !isGeneratorNode(s, hv)) continue;
    hop.set(id, 0);
    queue.push(id);
  }
  let qi = 0;
  while (qi < queue.length) {
    const id = queue[qi]!;
    qi += 1;
    const d = hop.get(id) ?? 0;
    const neighbors = adj.get(id);
    if (!neighbors) continue;
    for (const n of neighbors) {
      if (hop.has(n)) continue;
      hop.set(n, d + 1);
      queue.push(n);
    }
  }
  return hop;
}

function chargeCapacitors(caps: Structure[], surplusW: number, dt: number): void {
  if (caps.length === 0 || surplusW <= 0 || dt <= 0) return;
  let remainingW = surplusW;
  const open = caps.filter((c) => c.storedJ < capLimit(c));
  if (open.length === 0) return;
  const share = remainingW / open.length;
  for (const cap of open) {
    const limit = capLimit(cap);
    const roomW = (limit - cap.storedJ) / dt;
    const take = Math.min(share, roomW, remainingW);
    if (take <= 0) continue;
    cap.storedJ = Math.min(limit, cap.storedJ + take * dt);
    remainingW -= take;
  }
  if (remainingW <= 1e-6) return;
  for (const cap of open) {
    if (remainingW <= 1e-6) break;
    const limit = capLimit(cap);
    if (cap.storedJ >= limit) continue;
    const roomW = (limit - cap.storedJ) / dt;
    const take = Math.min(roomW, remainingW);
    cap.storedJ = Math.min(limit, cap.storedJ + take * dt);
    remainingW -= take;
  }
}

function dischargeCapacitors(caps: Structure[], deficitW: number, dt: number): number {
  if (caps.length === 0 || deficitW <= 0 || dt <= 0) return 0;
  let need = deficitW;
  let provided = 0;
  const live = caps.filter((c) => c.storedJ > 0);
  if (live.length === 0) return 0;
  const share = need / live.length;
  for (const cap of live) {
    const availW = cap.storedJ / dt;
    const take = Math.min(share, availW, need);
    if (take <= 0) continue;
    cap.storedJ = Math.max(0, cap.storedJ - take * dt);
    need -= take;
    provided += take;
  }
  if (need <= 1e-6) return provided;
  for (const cap of live) {
    if (need <= 1e-6) break;
    if (cap.storedJ <= 0) continue;
    const availW = cap.storedJ / dt;
    const take = Math.min(availW, need);
    cap.storedJ = Math.max(0, cap.storedJ - take * dt);
    need -= take;
    provided += take;
  }
  return provided;
}

function applyPower(state: GameState, net: NetworkSolve, hv = false): void {
  for (const id of net.ids) {
    const s = state.structures.get(id);
    if (!s) continue;
    s.netSupplyW = net.supplyW;
    s.netDemandW = net.demandW;
    if (s.powerFill == null) s.powerFill = 0;
    if (s.specialCharge == null) s.specialCharge = 0;
    if (s.specialReadyT == null) s.specialReadyT = 0;
    if (s.overdriveT == null) s.overdriveT = 0;
    if (s.capacitorBacked == null) s.capacitorBacked = false;
    if (hv && isTransformer(s.kind)) continue;
    if (isGeneratorNode(s, hv)) {
      s.powered = true;
      s.powerRatio = hv ? Math.max(s.powerRatio, net.powerRatio) : 1;
      continue;
    }
    if (!net.powered || !net.hop.has(s.id)) {
      s.powered = false;
      s.powerRatio = 0;
      continue;
    }
    s.powered = true;
    s.powerRatio = (s.empT ?? 0) > 0 ? net.powerRatio * 0.48 : net.powerRatio;
  }

  const liveCap = net.ids.some((id) => {
    const node = state.structures.get(id);
    return Boolean(node && node.kind === "capacitor" && node.powered);
  });
  for (const id of net.ids) {
    const s = state.structures.get(id);
    if (!s) continue;
    s.capacitorBacked = liveCap;
  }
}

function updatePowerFills(state: GameState, dt: number): void {
  const rate = dt <= 0 ? 0 : Math.min(1, dt * 2.6);
  for (const s of state.structures.values()) {
    if (s.powerFill == null) s.powerFill = 0;
    let target = 0;
    if (isGeneratorNode(s)) target = 1;
    else if (s.kind === "capacitor") {
      const limit = capLimit(s);
      target = limit > 0 ? Math.max(0, Math.min(1, s.storedJ / limit)) : 0;
      if (!s.powered && s.storedJ <= 0) target = 0;
    } else {
      target = s.powered ? Math.max(0, Math.min(1, s.powerRatio)) : 0;
    }
    if (dt <= 0) {
      if (s.powerFill <= 0 && target > 0) s.powerFill = Math.min(target, 0.08);
      else if (target <= 0) s.powerFill = 0;
      continue;
    }
    s.powerFill += (target - s.powerFill) * rate;
    if (Math.abs(target - s.powerFill) < 0.004) s.powerFill = target;
  }
}

function pulsesWanted(load: number): number {
  if (load >= 0.85) return 3;
  if (load >= 0.35) return 2;
  return 1;
}

function pulseSpeed(load: number, dir: number): number {
  return dir * (PULSE_SPEED_BASE + clamp(load, 0, WIRE_LOAD_MAX) * PULSE_SPEED_LOAD);
}

function wrapPulse(p: Pulse): void {
  if (p.speed >= 0) {
    while (p.t >= 1) p.t -= 1;
    while (p.t < 0) p.t += 1;
  } else {
    while (p.t <= 0) p.t += 1;
    while (p.t > 1) p.t -= 1;
  }
}

function refreshPulses(state: GameState, dt: number, nets: NetworkSolve[]): void {
  const netByNode = new Map<string, NetworkSolve>();
  for (const net of nets) {
    for (const id of net.ids) netByNode.set(id, net);
  }

  const liveWires = new Map<string, Wire>();
  for (const w of state.wires) liveWires.set(w.id, w);

  const kept: Pulse[] = [];
  const countByWire = new Map<string, number>();
  for (const p of state.pulses) {
    const wire = liveWires.get(p.wireId);
    if (!wire) continue;
    const net = netByNode.get(wire.a);
    if (!net || !net.powered) continue;
    p.t += dt * p.speed;
    wrapPulse(p);
    kept.push(p);
    countByWire.set(p.wireId, (countByWire.get(p.wireId) ?? 0) + 1);
  }

  for (const w of state.wires) {
    const net = netByNode.get(w.a);
    if (!net?.powered) continue;

    const dir = 1;

    const want = pulsesWanted(w.load);
    let have = countByWire.get(w.id) ?? 0;
    while (have > want) {
      for (let i = kept.length - 1; i >= 0; i--) {
        if (kept[i]!.wireId === w.id) {
          kept.splice(i, 1);
          have -= 1;
          break;
        }
      }
    }
    while (have < want) {
      const speed = pulseSpeed(w.load, dir);
      kept.push({
        wireId: w.id,
        t: have / want,
        speed,
      });
      have += 1;
    }
    for (const p of kept) {
      if (p.wireId !== w.id) continue;
      const mag = Math.abs(pulseSpeed(w.load, 1));
      p.speed = dir * mag;
    }
    countByWire.set(w.id, have);
  }

  state.pulses = kept.filter((p) => {
    const wire = liveWires.get(p.wireId);
    if (!wire) return false;
    const net = netByNode.get(wire.a);
    return Boolean(net?.powered);
  });
}

function findRoute(
  start: string,
  generators: Set<string>,
  links: Map<string, WireLink[]>,
  extraW: number,
  preferHeadroom: boolean,
): string[] | null {
  if (generators.has(start)) return [start];
  const came = new Map<string, { prev: string; wire: Wire }>();
  const seen = new Set<string>([start]);
  const queue = [start];
  let qi = 0;
  let found: string | null = null;
  while (qi < queue.length) {
    const id = queue[qi]!;
    qi += 1;
    if (generators.has(id) && id !== start) {
      found = id;
      break;
    }
    const edges = links.get(id);
    if (!edges) continue;
    for (const edge of edges) {
      if (seen.has(edge.other)) continue;
      if (preferHeadroom) {
        const cap = Number.isFinite(edge.wire.capacityW) ? edge.wire.capacityW : 0;
        if (edge.wire.flowW + extraW > cap + 1e-6) continue;
      }
      seen.add(edge.other);
      came.set(edge.other, { prev: id, wire: edge.wire });
      queue.push(edge.other);
    }
  }
  if (!found) return null;
  const path = [found];
  let cur = found;
  while (cur !== start) {
    const step = came.get(cur);
    if (!step) return null;
    cur = step.prev;
    path.push(cur);
  }
  path.reverse();
  return path;
}

function wireBetween(links: Map<string, WireLink[]>, a: string, b: string): Wire | null {
  const edges = links.get(a);
  if (!edges) return null;
  for (const edge of edges) {
    if (edge.other === b) return edge.wire;
  }
  return null;
}

function commitRoute(
  state: GameState,
  path: string[],
  demandW: number,
  links: Map<string, WireLink[]>,
): void {
  if (path.length < 2 || demandW <= 0) return;
  let need = demandW;
  for (let i = 0; i < path.length - 1; i++) {
    const from = path[i]!;
    const to = path[i + 1]!;
    const wire = wireBetween(links, from, to);
    if (!wire) return;
    const send = need / keepFrac(wireLossFrac(state, wire));
    wire.flowW += send;
    need = send;
  }
}

function routeNetworkFlows(
  state: GameState,
  ids: string[],
  links: Map<string, WireLink[]>,
  hv = false,
): void {
  const generators = new Set<string>();
  const loads: { id: string; demandW: number }[] = [];
  for (const id of ids) {
    const s = state.structures.get(id);
    if (!s) continue;
    if (isGeneratorNode(s, hv)) generators.add(id);
    if (hv && isTransformer(s.kind)) continue;
    const demandW = loadWatts(s);
    if (demandW > 0) loads.push({ id, demandW });
  }
  if (generators.size === 0) return;
  loads.sort((a, b) => b.demandW - a.demandW);
  for (const load of loads) {
    if (generators.has(load.id)) continue;
    const headed =
      findRoute(load.id, generators, links, load.demandW, true) ??
      findRoute(load.id, generators, links, load.demandW, false);
    if (!headed) continue;
    commitRoute(state, headed, load.demandW, links);
  }
}

function networkLineLossW(state: GameState, ids: string[]): number {
  const idSet = new Set(ids);
  let lossW = 0;
  for (const w of state.wires) {
    if (!idSet.has(w.a) || !idSet.has(w.b)) continue;
    lossW += Math.max(0, w.flowW) * wireLossFrac(state, w);
  }
  return lossW;
}

function applyWireLoads(state: GameState, ids: string[]): { overload: boolean; throttle: number } {
  const idSet = new Set(ids);
  let overload = false;
  let throttle = 1;
  for (const w of state.wires) {
    if (!idSet.has(w.a) || !idSet.has(w.b)) continue;
    const cap = w.capacityW > 0 ? w.capacityW : wireDef(normalizeTier(w.tier)).capacityW;
    w.capacityW = cap;
    w.flowW = Math.max(0, Number.isFinite(w.flowW) ? w.flowW : 0);
    w.load = cap > 0 ? w.flowW / cap : w.flowW > 0 ? WIRE_LOAD_MAX : 0;
    w.overloaded = w.flowW > cap + 1e-6;
    if (w.overloaded) {
      overload = true;
      throttle = Math.min(throttle, cap / Math.max(w.flowW, 1e-6));
    }
  }
  return { overload, throttle };
}

function solveNetworkSide(
  state: GameState,
  ids: string[],
  adj: Map<string, string[]>,
  dt: number,
  hv: boolean,
): NetworkSolve {
  const hop = hopsFromGenerators(state, ids, buildForward(state, hv), hv);
  let genW = 0;
  let demandW = 0;
  let hasGenerator = false;
  const caps: Structure[] = [];
  const links = buildLinks(state, ids);

  for (const id of ids) {
    const s = state.structures.get(id);
    if (!s) continue;
    if (isGeneratorNode(s, hv)) {
      hasGenerator = true;
      genW += generatorWatts(state, s, hv);
    }
    const fed = isGeneratorNode(s, hv) || hop.has(id);
    if (fed && (s.kind === "capacitor" || storeCapacity(s) > 0)) {
      const limit = capLimit(s);
      s.storedJ = clamp(Number.isFinite(s.storedJ) ? s.storedJ : 0, 0, limit);
      caps.push(s);
    }
    if (fed && !(hv && isTransformer(s.kind))) demandW += loadWatts(s);
  }

  for (const id of ids) {
    const edges = links.get(id);
    if (!edges) continue;
    for (const edge of edges) {
      edge.wire.flowW = 0;
    }
  }

  let supplyW = genW;
  let lineLossW = 0;
  let brownout = false;
  let overload = false;
  let powered = false;
  let powerRatio = 0;

  if (!hasGenerator) {
    applyWireLoads(state, ids);
    const net: NetworkSolve = {
      ids,
      supplyW: 0,
      demandW,
      lineLossW: 0,
      brownout: false,
      overload: false,
      powered: false,
      powerRatio: 0,
      hasGenerator: false,
      hop,
    };
    applyPower(state, net, hv);
    return net;
  }

  routeNetworkFlows(state, ids, links, hv);
  let routedLossW = networkLineLossW(state, ids);
  const routed = ids.some((id) => {
    const node = state.structures.get(id);
    return Boolean(node && node.kind === "pylon" && node.tier >= 2);
  });
  if (routed) routedLossW *= 0.72;
  const neededW = demandW + routedLossW;
  const shielded = ids.some((id) => {
    const node = state.structures.get(id);
    return Boolean(node && node.tier >= 2 && (node.kind === "pylon" || node.kind === "capacitor"));
  });
  const brownoutFloor = shielded ? 0.38 : BROWNOUT_FLOOR;

  if (neededW <= supplyW) {
    chargeCapacitors(caps, supplyW - neededW, dt);
    lineLossW = routedLossW;
    supplyW = Math.max(0, supplyW - lineLossW);
    powered = true;
    powerRatio = 1;
  } else {
    const deficit = neededW - supplyW;
    supplyW += dischargeCapacitors(caps, deficit, dt);
    powered = true;
    if (neededW <= supplyW) {
      lineLossW = routedLossW;
      supplyW = Math.max(0, supplyW - lineLossW);
      powerRatio = 1;
    } else {
      const scale = neededW > 1e-6 ? supplyW / neededW : 0;
      lineLossW = routedLossW * scale;
      const deliveredW = Math.max(0, supplyW - lineLossW);
      supplyW = deliveredW;
      brownout = demandW > deliveredW + 1e-6;
      powerRatio =
        demandW > 1e-6 ? Math.max(brownoutFloor, deliveredW / demandW) : 1;
    }
  }

  const loads = applyWireLoads(state, ids);
  if (loads.overload) {
    overload = true;
    powerRatio = Math.max(OVERLOAD_FLOOR, powerRatio * loads.throttle);
  }

  if (demandW > supplyW + 1e-6) brownout = true;

  const net: NetworkSolve = {
    ids,
    supplyW,
    demandW,
    lineLossW,
    brownout,
    overload,
    powered,
    powerRatio,
    hasGenerator,
    hop,
  };
  applyPower(state, net, hv);
  return net;
}

export function wireRangeFor(state: GameState, structureId: string): number {
  const tier = selectedTier(state);
  const base = wireDef(tier).range;
  const s = state.structures.get(structureId);
  if (!s) return base;
  if (s.kind === "pylon") return base + pylonBonus(state, s.id);
  return base;
}

export function canWire(state: GameState, a: string, b: string): string | null {
  const tier = selectedTier(state);
  const topo = topologyError(state, a, b, tier);
  if (topo) return topo;
  return affordError(state, wireDef(tier));
}

export function connectWire(state: GameState, a: string, b: string): boolean {
  if (canWire(state, a, b) !== null) return false;
  const def = wireDef(selectedTier(state));
  if (affordError(state, def) !== null) return false;
  const ends = canonicalWireEnds(state, a, b);
  state.iron -= def.costIron;
  state.crystal -= def.costCrystal;
  state.wires.push({
    id: uid("wire"),
    a: ends.a,
    b: ends.b,
    load: 0,
    tier: def.tier,
    capacityW: def.capacityW,
    flowW: 0,
    overloaded: false,
  });
  return true;
}

export function upgradeWire(state: GameState, wireId: string): string | null {
  const wire = state.wires.find((w) => w.id === wireId);
  if (!wire) return "Missing wire";
  normalizeWire(wire);
  if (wire.tier >= 3) return "Already max tier";
  const next = (wire.tier + 1) as WireTier;
  if (state.hqTier < requiredWireHqTier(next)) return "Tech locked";
  const def = wireDef(next);
  if (!state.structures.has(wire.a) || !state.structures.has(wire.b)) return "Missing structure";
  const span = spanBetween(state, wire.a, wire.b);
  if (span > linkRangeForTier(state, wire.a, wire.b, next) + 1e-6) return "Out of range";
  const costErr = affordError(state, def);
  if (costErr) return costErr;
  state.iron -= def.costIron;
  state.crystal -= def.costCrystal;
  wire.tier = next;
  wire.capacityW = def.capacityW;
  wire.overloaded = wire.flowW > wire.capacityW + 1e-6;
  wire.load = wire.capacityW > 0 ? wire.flowW / wire.capacityW : 0;
  return null;
}

export function wireInvested(wire: Wire): { iron: number; crystal: number } {
  let iron = 0;
  let crystal = 0;
  for (const tier of [1, 2, 3] as WireTier[]) {
    if (tier > wire.tier) break;
    iron += WIRE_TIERS[tier].costIron;
    crystal += WIRE_TIERS[tier].costCrystal;
  }
  return { iron, crystal };
}

export function reverseWireError(state: GameState, wireId: string): string | null {
  const wire = state.wires.find((w) => w.id === wireId);
  if (!wire) return "Missing wire";
  const nextSource = state.structures.get(wire.b);
  if (isPowerGenerator(nextSource) && outgoingWireCount(state, wire.b) >= GENERATOR_OUT_WIRES) {
    return GENERATOR_WIRE_FULL;
  }
  return null;
}

export function reverseWire(state: GameState, wireId: string): boolean {
  if (reverseWireError(state, wireId) !== null) return false;
  const wire = state.wires.find((w) => w.id === wireId);
  if (!wire) return false;
  const source = wire.a;
  wire.a = wire.b;
  wire.b = source;
  for (const pulse of state.pulses) {
    if (pulse.wireId !== wireId) continue;
    pulse.t = 1 - pulse.t;
    pulse.speed = Math.abs(pulse.speed);
  }
  return true;
}

export function disconnectWire(state: GameState, wireId: string): void {
  const idx = state.wires.findIndex((w) => w.id === wireId);
  if (idx < 0) return;
  state.wires.splice(idx, 1);
  state.pulses = state.pulses.filter((p) => p.wireId !== wireId);
}

export function salvageWire(state: GameState, wireId: string): { iron: number; crystal: number } | null {
  const wire = state.wires.find((w) => w.id === wireId);
  if (!wire) return null;
  const invested = wireInvested(wire);
  disconnectWire(state, wireId);
  state.iron += invested.iron;
  state.crystal += invested.crystal;
  return invested;
}

export function rerouteWire(
  state: GameState,
  wireId: string,
  end: "a" | "b",
  newId: string,
): boolean {
  const wire = state.wires.find((w) => w.id === wireId);
  if (!wire) return false;
  normalizeWire(wire);
  const other = end === "a" ? wire.b : wire.a;
  const current = end === "a" ? wire.a : wire.b;
  if (newId === other) return false;
  if (newId === current) return true;
  if (!state.structures.has(newId)) return false;

  const idx = state.wires.findIndex((w) => w.id === wireId);
  if (idx < 0) return false;
  state.wires.splice(idx, 1);
  const nextA = end === "a" ? newId : other;
  const nextB = end === "a" ? other : newId;
  const err = topologyError(state, nextA, nextB, wire.tier);
  if (err !== null) {
    state.wires.splice(idx, 0, wire);
    return false;
  }
  const ends = canonicalWireEnds(state, nextA, nextB);
  wire.a = ends.a;
  wire.b = ends.b;
  state.wires.splice(idx, 0, wire);
  return true;
}

export function hitWire(
  state: GameState,
  wx: number,
  wy: number,
  maxDist: number,
): { wireId: string; end: "a" | "b"; dist: number } | null {
  let best: { wireId: string; end: "a" | "b"; d: number } | null = null;
  for (const w of state.wires) {
    const sa = state.structures.get(w.a);
    const sb = state.structures.get(w.b);
    if (!sa || !sb) continue;
    const pa = hexToPixel(sa.q, sa.r);
    const pb = hexToPixel(sb.q, sb.r);
    const route = linkEdgeRoute(pa.x, pa.y, pb.x, pb.y);
    const d = distToPolyline(wx, wy, route);
    if (d > maxDist) continue;
    if (best && d >= best.d) continue;
    const da = dist(wx, wy, pa.x, pa.y);
    const db = dist(wx, wy, pb.x, pb.y);
    best = { wireId: w.id, end: da <= db ? "a" : "b", d };
  }
  if (!best) return null;
  return { wireId: best.wireId, end: best.end, dist: best.d };
}

export function isNodePoweredSource(state: GameState, id: string): boolean {
  const s = state.structures.get(id);
  if (!s) return false;
  if (isGeneratorNode(s)) return true;
  if (s.kind === "capacitor" && s.storedJ > 0 && s.powered) return true;
  return s.powered;
}

/** Turrets arm Overcharge specials; those specials need a live Capacitor on the same grid. */
export function usesSupercharge(kind: StructureKind): boolean {
  return Boolean(structureDef(kind)?.isTurret);
}

function connectedIds(state: GameState, startId: string): string[] {
  if (!state.structures.has(startId)) return [];
  const adj = buildAdjacency(state);
  const seen = new Set<string>([startId]);
  const queue = [startId];
  let qi = 0;
  while (qi < queue.length) {
    const id = queue[qi]!;
    qi += 1;
    const neighbors = adj.get(id);
    if (!neighbors) continue;
    for (const n of neighbors) {
      if (seen.has(n)) continue;
      seen.add(n);
      queue.push(n);
    }
  }
  return queue;
}

/** A powered Capacitor on the same wired network can back Overcharge. */
export function networkHasLiveCapacitor(state: GameState, structureId: string): boolean {
  for (const id of connectedIds(state, structureId)) {
    const node = state.structures.get(id);
    if (node?.kind === "capacitor" && node.powered) return true;
  }
  return false;
}

export function hasCapacitorBacking(state: GameState, s: Structure): boolean {
  return networkHasLiveCapacitor(state, s.id);
}

export function canArmSupercharge(state: GameState, s: Structure): boolean {
  if (!usesSupercharge(s.kind)) return false;
  if (!s.powered || s.powerRatio < 0.98 || (s.powerFill ?? 0) < 0.98) return false;
  return hasCapacitorBacking(state, s);
}

export function solveGrid(state: GameState, dt: number): void {
  const step = Number.isFinite(dt) ? Math.max(0, dt) : 0;
  if (!Array.isArray(state.wires)) state.wires = [];
  if (!Array.isArray(state.pulses)) state.pulses = [];
  for (const w of state.wires) {
    normalizeWire(w);
    w.flowW = 0;
    w.load = 0;
    w.overloaded = false;
  }

  for (const s of state.structures.values()) {
    if (!needsHighVoltage(s.kind)) continue;
    s.powered = false;
    s.powerRatio = 0;
  }

  const adj = buildAdjacency(state, false);
  const components = connectedComponents(state, adj);
  const nets: NetworkSolve[] = [];

  let supplyW = 0;
  let demandW = 0;
  let lineLossW = 0;
  let brownout = false;
  let overload = false;
  let liveCapacitors = 0;
  let turretsMissingCap = 0;

  for (const ids of components) {
    const net = solveNetworkSide(state, ids, adj, step, false);
    nets.push(net);
    supplyW += net.supplyW;
    demandW += net.demandW;
    lineLossW += net.lineLossW;
    if (net.brownout) brownout = true;
    if (net.overload) overload = true;
  }

  const hvAdj = buildAdjacency(state, true);
  const hvComponents = connectedComponents(state, hvAdj);
  for (const ids of hvComponents) {
    const net = solveNetworkSide(state, ids, hvAdj, step, true);
    nets.push(net);
    demandW += net.demandW;
    lineLossW += net.lineLossW;
    if (net.brownout) brownout = true;
    if (net.overload) overload = true;
  }

  for (const s of state.structures.values()) {
    if (s.capacitorBacked == null) s.capacitorBacked = false;
    if (s.kind === "capacitor" && s.powered) liveCapacitors += 1;
    if (usesSupercharge(s.kind) && !s.capacitorBacked) turretsMissingCap += 1;
  }

  refreshPulses(state, step, nets);
  updatePowerFills(state, step);

  state.grid = {
    supplyW,
    demandW,
    brownout,
    overload,
    networks: nets.length,
    lineLossW,
    liveCapacitors,
    turretsMissingCap,
  };
}
