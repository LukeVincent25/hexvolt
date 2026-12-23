import { canPlace, getDef, needsBranch, refreshSolarMegas, sellValue, upgradeCost } from "./buildings";
import { structureUpgradeNeed } from "./hqProgress";
import { dist, distToPolyline, hexDist, hexKey, hexNeighbors, hexToPixel, inMap, linkEdgeRoute, PIPE_EDGE_LATERAL, uid } from "./hex";
import { disconnectWire } from "./power";
import { claimLandmarkReward } from "./terrain";
import { profileFor } from "./upgrades";
import { recomputeVision } from "./vision";
import {
  PIPE_RANGE,
  type GameState,
  type Hex,
  type Packet,
  type ResourceKind,
  type Structure,
  type StructureKind,
  type TurretBranch,
  HEX_SIZE,
} from "./types";

const HQ_ID = "hq";
const HQ_HEX: Hex = { q: 0, r: 0 };
const PYLON_PIPE_RANGE = 3.4;
const IRON_RATE = 1.6;
const CRYSTAL_RATE = 0.55;
const RARE_RATE = 0.35;
const MIN_POWER_RATIO = 0.2;
const PACKET_SPEED = 96;
const SELL_REFUND = 0.6;
const L3_RARE_COST = 1;

function pipeRangeFor(s: Structure): number {
  if (s.kind === "pylon") return PYLON_PIPE_RANGE;
  return PIPE_RANGE;
}

function alreadyPiped(state: GameState, a: string, b: string): boolean {
  return state.pipes.some((p) => (p.a === a && p.b === b) || (p.a === b && p.b === a));
}

function pipeLinkRange(sa: Structure, sb: Structure): number {
  if (sa.kind === "pylon" || sb.kind === "pylon") return PYLON_PIPE_RANGE;
  return Math.max(pipeRangeFor(sa), pipeRangeFor(sb));
}

function pipePathToHq(state: GameState, startId: string): string[] | null {
  if (startId === HQ_ID) return [HQ_ID];
  if (!state.structures.has(startId) || !state.structures.has(HQ_ID)) return null;

  const adj = new Map<string, string[]>();
  for (const id of state.structures.keys()) adj.set(id, []);
  for (const p of state.pipes) {
    adj.get(p.a)?.push(p.b);
    adj.get(p.b)?.push(p.a);
  }

  const came = new Map<string, string | null>();
  const queue = [startId];
  came.set(startId, null);
  let qi = 0;
  while (qi < queue.length) {
    const id = queue[qi++]!;
    if (id === HQ_ID) break;
    for (const next of adj.get(id) ?? []) {
      if (came.has(next) || !state.structures.has(next)) continue;
      came.set(next, id);
      queue.push(next);
    }
  }
  if (!came.has(HQ_ID)) return null;

  const path: string[] = [];
  let cur: string | null = HQ_ID;
  while (cur) {
    path.push(cur);
    cur = came.get(cur) ?? null;
  }
  path.reverse();
  return path;
}

function emitPacket(state: GameState, extractor: Structure, kind: ResourceKind): boolean {
  const ids = pipePathToHq(state, extractor.id);
  if (!ids || ids.length < 2) return false;
  const path: { x: number; y: number }[] = [];
  for (const id of ids) {
    const node = state.structures.get(id);
    if (!node) return false;
    path.push(hexToPixel(node.q, node.r));
  }
  const start = path[0]!;
  const refined = extractor.tier >= 2;
  const packet: Packet = {
    x: start.x,
    y: start.y,
    path,
    index: 1,
    kind,
    speed: refined ? PACKET_SPEED * 1.18 : PACKET_SPEED,
    value: refined ? 2 : 1,
    refined,
  };
  state.packets.push(packet);
  return true;
}

function extractRate(kind: ResourceKind): number {
  if (kind === "iron") return IRON_RATE;
  if (kind === "crystal") return CRYSTAL_RATE;
  return RARE_RATE;
}

/** Credit iron straight into the player's bank. Used by auto-salvage and other payouts. */
export function bankIron(state: GameState, amount: number): number {
  const n = Number.isFinite(amount) ? Math.max(0, amount) : 0;
  if (n <= 0) return 0;
  state.iron += n;
  return n;
}

function depositPacket(state: GameState, packet: Packet): void {
  const value = Math.max(1, packet.value ?? 1);
  if (packet.kind === "iron") bankIron(state, value);
  else if (packet.kind === "crystal") state.crystal += value;
  else state.rare += value;

  const color =
    packet.kind === "iron" ? "#dfe7f2" : packet.kind === "crystal" ? "#e0b6ff" : "#7dffd2";
  state.floats.push({
    x: packet.x,
    y: packet.y - 12,
    text: `+${value}`,
    life: 0.8,
    color,
    icon: packet.kind,
  });
}

function advancePackets(state: GameState, dt: number): void {
  const remain: Packet[] = [];
  for (const packet of state.packets) {
    if (packet.path.length < 2) continue;
    let budget = packet.speed * dt;
    while (budget > 0 && packet.index < packet.path.length) {
      const target = packet.path[packet.index]!;
      const d = dist(packet.x, packet.y, target.x, target.y);
      if (d <= budget || d < 0.35) {
        packet.x = target.x;
        packet.y = target.y;
        budget -= d;
        packet.index += 1;
      } else {
        packet.x += ((target.x - packet.x) / d) * budget;
        packet.y += ((target.y - packet.y) / d) * budget;
        budget = 0;
      }
    }
    if (packet.index >= packet.path.length) depositPacket(state, packet);
    else remain.push(packet);
  }
  state.packets = remain;
}

function rareAmount(cost: object): number {
  const rare = (cost as { rare?: unknown }).rare;
  return typeof rare === "number" && Number.isFinite(rare) ? rare : 0;
}

function sellRare(s: Structure, refund: { iron: number; crystal: number }): number {
  const listed = rareAmount(refund);
  if (listed > 0) return listed;
  if (s.tier >= 2) return Math.round(L3_RARE_COST * SELL_REFUND);
  return 0;
}

export function updateEconomy(state: GameState, dt: number): void {
  const step = Number.isFinite(dt) ? Math.max(0, dt) : 0;
  if (step <= 0) {
    advancePackets(state, 0);
    return;
  }

  for (const s of state.structures.values()) {
    if (s.kind !== "extractor") continue;
    const tile = state.tiles.get(hexKey(s.q, s.r));
    if (!tile?.resource) continue;

    const profile = profileFor(s);
    if (s.powered && s.powerRatio > MIN_POWER_RATIO) {
      s.extractBuffer += extractRate(tile.resource) * profile.extractMult * s.powerRatio * refineryMul(state, s) * step;
      if (s.tier >= 1 && s.powerRatio >= 0.7) {
        s.charge = (s.charge ?? 0) + step * 0.22 * s.powerRatio;
        if (s.charge >= 1) {
          s.charge = 0;
          emitPacket(state, s, tile.resource === "rare" ? "rare" : "rare");
        }
      }
    }

    if (s.extractBuffer < 1) continue;
    if (!emitPacket(state, s, tile.resource)) continue;
    s.extractBuffer -= 1;
  }

  advancePackets(state, step);
  tickUtilities(state, step);
}

function refineryMul(state: GameState, extractor: Structure): number {
  let mul = 1;
  for (const n of hexNeighbors(extractor)) {
    const tile = state.tiles.get(hexKey(n.q, n.r));
    const other = tile?.structureId ? state.structures.get(tile.structureId) : undefined;
    if (!other || other.kind !== "refinery" || !other.powered || other.hp <= 0) continue;
    mul += other.tier >= 2 ? 0.55 : other.tier >= 1 ? 0.4 : 0.28;
  }
  return mul;
}

function tickUtilities(state: GameState, dt: number): void {
  for (const s of state.structures.values()) {
    if (s.kind !== "beacon" || !s.powered || s.hp <= 0 || s.powerRatio <= MIN_POWER_RATIO) continue;
    const heal = (s.tier >= 2 ? 7 : s.tier >= 1 ? 5 : 3.4) * s.powerRatio * dt;
    for (const other of state.structures.values()) {
      if (other.hp <= 0 || other.hp >= other.maxHp) continue;
      if (hexDist(s, other) > 2) continue;
      other.hp = Math.min(other.maxHp, other.hp + heal);
    }
  }
}

export function extractorLinked(state: GameState, id: string): boolean {
  return Boolean(pipePathToHq(state, id));
}

function pipeHopOpen(state: GameState, a: string, b: string): boolean {
  if (alreadyPiped(state, a, b)) return true;
  return canPipe(state, a, b) === null;
}

export function autoPipeExtractor(state: GameState, id: string): boolean {
  const start = state.structures.get(id);
  if (!start || start.kind !== "extractor") return false;
  if (pipePathToHq(state, id)) return true;

  const nodes = [...state.structures.values()].filter((s) => isPipeEndpoint(s.kind));
  const came = new Map<string, string | null>();
  const queue = [start.id];
  came.set(start.id, null);
  let qi = 0;
  while (qi < queue.length) {
    const cur = queue[qi++]!;
    if (cur === HQ_ID) break;
    for (const next of nodes) {
      if (came.has(next.id) || !pipeHopOpen(state, cur, next.id)) continue;
      came.set(next.id, cur);
      queue.push(next.id);
    }
  }
  if (!came.has(HQ_ID)) return false;

  const path: string[] = [];
  let cur: string | null = HQ_ID;
  while (cur) {
    path.push(cur);
    cur = came.get(cur) ?? null;
  }
  path.reverse();
  for (let i = 0; i < path.length - 1; i++) {
    const a = path[i]!;
    const b = path[i + 1]!;
    if (!alreadyPiped(state, a, b) && !connectPipe(state, a, b)) return false;
  }
  return Boolean(pipePathToHq(state, id));
}

export function isPipeEndpoint(kind: string): boolean {
  return kind === "hq" || kind === "extractor" || kind === "pylon";
}

export function canPipe(state: GameState, a: string, b: string): string | null {
  if (a === b) return "Same node";
  const sa = state.structures.get(a);
  const sb = state.structures.get(b);
  if (!sa || !sb) return "Missing structure";
  if (!isPipeEndpoint(sa.kind) || !isPipeEndpoint(sb.kind)) return "Pipes link Extractors, Relays, and HQ";
  if (alreadyPiped(state, a, b)) return "Already piped";
  const d = hexDist({ q: sa.q, r: sa.r }, { q: sb.q, r: sb.r });
  if (d > pipeLinkRange(sa, sb) + 1e-6) return "Out of pipe range";
  return null;
}

export function connectPipe(state: GameState, a: string, b: string): boolean {
  if (canPipe(state, a, b) !== null) return false;
  state.pipes.push({ id: uid("pipe"), a, b });
  return true;
}

export function disconnectPipe(state: GameState, pipeId: string): void {
  state.pipes = state.pipes.filter((p) => p.id !== pipeId);
}

export function reroutePipe(
  state: GameState,
  pipeId: string,
  end: "a" | "b",
  newId: string,
): boolean {
  const pipe = state.pipes.find((p) => p.id === pipeId);
  if (!pipe) return false;
  const other = end === "a" ? pipe.b : pipe.a;
  const current = end === "a" ? pipe.a : pipe.b;
  if (newId === other) return false;
  if (newId === current) return true;
  if (!state.structures.has(newId)) return false;

  const idx = state.pipes.findIndex((p) => p.id === pipeId);
  if (idx < 0) return false;
  state.pipes.splice(idx, 1);
  const err = canPipe(state, other, newId);
  if (err !== null) {
    state.pipes.splice(idx, 0, pipe);
    return false;
  }
  if (end === "a") pipe.a = newId;
  else pipe.b = newId;
  state.pipes.splice(idx, 0, pipe);
  return true;
}

export function hitPipe(
  state: GameState,
  wx: number,
  wy: number,
  maxDist: number,
): { pipeId: string; end: "a" | "b"; dist: number } | null {
  let best: { pipeId: string; end: "a" | "b"; d: number } | null = null;
  for (const pipe of state.pipes) {
    const sa = state.structures.get(pipe.a);
    const sb = state.structures.get(pipe.b);
    if (!sa || !sb) continue;
    const pa = hexToPixel(sa.q, sa.r);
    const pb = hexToPixel(sb.q, sb.r);
    const route = linkEdgeRoute(pa.x, pa.y, pb.x, pb.y, HEX_SIZE, PIPE_EDGE_LATERAL);
    const d = distToPolyline(wx, wy, route);
    if (d > maxDist) continue;
    if (best && d >= best.d) continue;
    const da = dist(wx, wy, pa.x, pa.y);
    const db = dist(wx, wy, pb.x, pb.y);
    best = { pipeId: pipe.id, end: da <= db ? "a" : "b", d };
  }
  return best ? { pipeId: best.pipeId, end: best.end, dist: best.d } : null;
}

export function claimCost(_state: GameState, hex: Hex): { iron: number; crystal: number } {
  const d = hexDist(hex, HQ_HEX);
  return { iron: 8 + d * 3, crystal: d >= 6 ? 1 : 0 };
}

export function expandHex(state: GameState, hex: Hex): string | null {
  if (!inMap(hex, state.radius)) return "Off the map";
  const tile = state.tiles.get(hexKey(hex.q, hex.r));
  if (!tile) return "Off the map";
  if (tile.claimed) return "Already claimed";
  const adjacent = hexNeighbors(hex).some((n) => state.tiles.get(hexKey(n.q, n.r))?.claimed);
  if (!adjacent) return "Must expand from claimed land";
  const cost = claimCost(state, hex);
  if (state.iron < cost.iron) return "Not enough iron";
  if (state.crystal < cost.crystal) return "Not enough crystal";
  state.iron -= cost.iron;
  state.crystal -= cost.crystal;
  tile.claimed = true;
  recomputeVision(state);
  const relic = claimLandmarkReward(state, tile);
  if (relic) {
    state.toast = relic;
    state.toastT = 2.8;
  }
  return null;
}

export function placeStructure(state: GameState, kind: StructureKind, hex: Hex): string | null {
  const err = canPlace(state, kind, hex);
  if (err) return err;
  const def = getDef(kind);
  if (state.iron < def.costIron) return "Not enough iron";
  if (state.crystal < def.costCrystal) return "Not enough crystal";
  const tile = state.tiles.get(hexKey(hex.q, hex.r));
  if (!tile) return "Off the map";

  state.iron -= def.costIron;
  state.crystal -= def.costCrystal;

  const id = uid(kind);
  const structure: Structure = {
    id,
    kind,
    q: hex.q,
    r: hex.r,
    hp: def.maxHp,
    maxHp: def.maxHp,
    tier: 0,
    branch: null,
    powered: def.isGenerator,
    powerRatio: def.isGenerator ? 1 : 0,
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
    dropT: 0.46,
    empT: 0,
    mega: null,
  };
  state.structures.set(id, structure);
  tile.structureId = id;
  state.built += 1;
  const pix = hexToPixel(hex.q, hex.r);
  for (let i = 0; i < 14; i++) {
    const a = (Math.PI * 2 * i) / 14;
    state.particles.push({
      x: pix.x,
      y: pix.y,
      vx: Math.cos(a) * (40 + (i % 3) * 18),
      vy: Math.sin(a) * (40 + (i % 3) * 18),
      life: 0.28 + (i % 4) * 0.04,
      maxLife: 0.4,
      size: 2.2,
      color: i % 2 === 0 ? "#7af0ff" : "#fde68a",
      kind: "spark",
      z: 4,
      vz: 30,
    });
  }
  state.particles.push({
    x: pix.x,
    y: pix.y,
    vx: 0,
    vy: 0,
    life: 0.32,
    maxLife: 0.32,
    size: 16,
    color: "#7af0ff",
    kind: "ring",
    z: 0.6,
  });
  recomputeVision(state);
  refreshSolarMegas(state);
  recomputeVision(state);
  return null;
}

export function upgradeStructure(state: GameState, id: string, branch?: TurretBranch): string | null {
  const s = state.structures.get(id);
  if (!s) return "No structure";
  const cost = upgradeCost(s);
  if (!cost) return "Cannot upgrade";
  const need = structureUpgradeNeed(s.tier + 1);
  if (state.hqTier < need) return "Tech locked";
  const rare = rareAmount(cost);
  if (state.iron < cost.iron) return "Not enough iron";
  if (state.crystal < cost.crystal) return "Not enough crystal";
  if (state.rare < rare) return "Not enough rare";

  if (needsBranch(s) && !branch) {
    state.pendingBranchId = id;
    return "Choose Path A or Path B";
  }

  state.iron -= cost.iron;
  state.crystal -= cost.crystal;
  state.rare -= rare;
  if (needsBranch(s) && branch) {
    s.branch = branch;
    s.tier = s.tier <= 0 ? 1 : 2;
  } else {
    s.tier += 1;
  }
  s.flash = 0.7;
  s.dropT = 0.46;
  if (state.pendingBranchId === id) state.pendingBranchId = null;
  const pix = hexToPixel(s.q, s.r);
  const accent = s.tier >= 2 ? (s.branch === "b" ? "#10b981" : "#f43f5e") : "#f59e0b";
  for (let i = 0; i < 18; i++) {
    const a = (Math.PI * 2 * i) / 18;
    state.particles.push({
      x: pix.x,
      y: pix.y,
      vx: Math.cos(a) * (52 + (i % 4) * 16),
      vy: Math.sin(a) * (52 + (i % 4) * 16),
      life: 0.32 + (i % 5) * 0.04,
      maxLife: 0.48,
      size: 2.4,
      color: i % 2 === 0 ? accent : "#f8fafc",
      kind: "spark",
      z: 6,
      vz: 42,
    });
  }
  state.particles.push({
    x: pix.x,
    y: pix.y,
    vx: 0,
    vy: 0,
    life: 0.38,
    maxLife: 0.38,
    size: 20,
    color: accent,
    kind: "ring",
    z: 0.8,
  });
  state.particles.push({
    x: pix.x,
    y: pix.y,
    vx: 0,
    vy: 0,
    life: 0.16,
    maxLife: 0.16,
    size: 12,
    color: "#fff7d6",
    kind: "flash",
    z: 8,
  });
  if (!Array.isArray(state.sfx)) state.sfx = [];
  state.sfx.push("upgrade");
  return null;
}

export function sellStructure(state: GameState, id: string): void {
  if (id === HQ_ID) return;
  const s = state.structures.get(id);
  if (!s || s.kind === "hq") return;

  const refund = sellValue(s);
  state.iron += refund.iron;
  state.crystal += refund.crystal;
  state.rare += sellRare(s, refund);

  const wireIds = state.wires.filter((w) => w.a === id || w.b === id).map((w) => w.id);
  for (const wireId of wireIds) disconnectWire(state, wireId);

  const pipeIds = state.pipes.filter((p) => p.a === id || p.b === id).map((p) => p.id);
  for (const pipeId of pipeIds) disconnectPipe(state, pipeId);

  const tile = state.tiles.get(hexKey(s.q, s.r));
  if (tile && tile.structureId === id) tile.structureId = null;

  state.structures.delete(id);
  if (state.selectedStructureId === id) state.selectedStructureId = null;
  if (state.wireFromId === id) state.wireFromId = null;
  if (state.pipeFromId === id) state.pipeFromId = null;
  if (state.pendingBranchId === id) state.pendingBranchId = null;
  refreshSolarMegas(state);
  recomputeVision(state);
}
