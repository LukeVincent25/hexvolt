import { generateMap } from "./mapgen";
import { getDef, canPlace } from "./buildings";
import {
  canWire,
  connectWire,
  disconnectWire,
  GENERATOR_WIRE_FULL,
  generatorHasFreeOut,
  isPowerGenerator,
  reverseWire,
  reverseWireError,
  hitWire,
  rerouteWire,
  salvageWire,
  solveGrid,
  upgradeWire,
  wireRangeFor,
} from "./power";
import { forceKillAll, updateCombat } from "./combat";
import { tickSalvage } from "./salvage";
import { planWave, previewPaths, startWave, updateEnemies } from "./enemies";
import {
  canPipe,
  connectPipe,
  disconnectPipe,
  isPipeEndpoint,
  autoPipeExtractor,
  expandHex,
  hitPipe,
  placeStructure,
  reroutePipe,
  sellStructure,
  updateEconomy,
  upgradeStructure,
} from "./economy";
import { assignBeltSide, beltConfigHint, isBeltKind, nextBeltPort } from "./conveyors";
import { hexDirIndex, hexKey, hexNeighbors, hexSideDir, hexToPixel, PIPE_HIT_RADIUS, uid, WIRE_HIT_RADIUS } from "./hex";
import { HEX_SIZE, type BeltDir, type BeltPort } from "./types";
import { addHqCharge, hqGenWatts, tickHqCharge, wireUnlocked } from "./hqProgress";
import { recomputeVision } from "./vision";
import {
  HQ_HP,
  HQ_GEN_W,
  MAP_RADIUS,
  MAX_WAVES,
  PREP_SECONDS,
  START_CRYSTAL,
  START_IRON,
  START_RARE,
  type GameState,
  type Hex,
  type Mode,
  type Structure,
  type StructureKind,
  type TurretBranch,
  type WireTier,
  WIRE_TIERS,
} from "./types";

export function createGame(seed = (Math.random() * 1e9) | 0): GameState {
  const map = generateMap(seed, MAP_RADIUS);
  const hq: Structure = {
    id: "hq",
    kind: "hq",
    q: 0,
    r: 0,
    hp: HQ_HP,
    maxHp: HQ_HP,
    tier: 0,
    powered: true,
    powerRatio: 1,
    firing: false,
    cooldown: 0,
    storedJ: 0,
    extractBuffer: 0,
    angle: 0,
    flash: 0,
    branch: null,
    recoil: 0,
    charge: 0,
    powerFill: 1,
    specialCharge: 0,
    specialReadyT: 0,
    overdriveT: 0,
    netSupplyW: HQ_GEN_W,
    netDemandW: 0,
    dropT: 0,
    empT: 0,
    mega: null,
    beltIn: null,
    beltIn2: null,
    beltOut: null,
    capacitorBacked: false,
  };
  const state: GameState = {
    seed,
    radius: MAP_RADIUS,
    tiles: map.tiles,
    structures: new Map([["hq", hq]]),
    wires: [],
    pipes: [],
    enemies: [],
    projectiles: [],
    particles: [],
    floats: [],
    drops: [],
    packets: [],
    pulses: [],
    iron: START_IRON,
    crystal: START_CRYSTAL,
    rare: START_RARE,
    hqHp: HQ_HP,
    hqMaxHp: HQ_HP,
    hqTier: 1,
    hqChargeKJ: 0,
    hqChargeRateW: 0,
    relicBonusW: 0,
    pendingUnlocks: [],
    newTech: [],
    wave: 0,
    maxWaves: MAX_WAVES,
    phase: "prep",
    prepLeft: PREP_SECONDS,
    speed: 1,
    hoverHex: null,
    spawnQueue: [],
    grid: { supplyW: hqGenWatts(1), demandW: 0, brownout: false, overload: false, networks: 1, lineLossW: 0, liveCapacitors: 0, turretsMissingCap: 0 },
    time: 0,
    kills: 0,
    built: 0,
    toast: "",
    toastT: 0,
    selectedHex: null,
    selectedStructureId: null,
    wireFromId: null,
    pipeFromId: null,
    mode: "inspect",
    buildKind: null,
    wireTier: 1,
    selectedWireId: null,
    selectedPipeId: null,
    pendingBranchId: null,
    pathPreview: [],
    shake: 0,
    won: false,
    sfx: [],
    pendingBuildHex: null,
    beltEdit: null,
  };
  const hqTile = state.tiles.get(hexKey(0, 0));
  if (hqTile) hqTile.structureId = "hq";
  recomputeVision(state);
  state.pathPreview = previewPaths(state);
  solveGrid(state, 0);
  return state;
}

export function tick(state: GameState, dt: number): void {
  if (state.phase === "victory" || state.phase === "defeat") {
    tickSalvage(state, dt);
    decayFx(state, dt);
    return;
  }
  if (state.pendingUnlocks.length > 0) {
    tickSalvage(state, dt);
    return;
  }
  if (state.speed !== 1 && state.speed !== 2) state.speed = 1;
  const step = dt * state.speed;
  state.time += step;
  if (state.phase === "prep") {
    state.prepLeft = Math.max(0, state.prepLeft - step);
    if (state.prepLeft <= 0) beginWave(state);
  }
  if (state.toastT > 0) state.toastT -= dt;
  if (state.shake > 0) state.shake = Math.max(0, state.shake - dt * 8);

  updateCombat(state, step);
  updateEnemies(state, step);
  tickSalvage(state, step);
  updateEconomy(state, step);
  solveGrid(state, step);
  recomputeVision(state);
  tickHqCharge(state, step);
  decayFx(state, step);

  if (state.hqHp <= 0) {
    state.phase = "defeat";
    state.toast = "HQ offline";
    state.toastT = 4;
  }
}

function decayFx(state: GameState, dt: number): void {
  for (const p of state.particles) {
    p.life -= dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 18 * dt;
  }
  state.particles = state.particles.filter((p) => p.life > 0).slice(-240);
  for (const f of state.floats) {
    f.life -= dt;
    f.y -= 22 * dt;
  }
  state.floats = state.floats.filter((f) => f.life > 0);
  for (const e of state.enemies) {
    if (e.recoil > 0) e.recoil = Math.max(0, e.recoil - dt * 5);
  }
  for (const s of state.structures.values()) {
    if (s.flash > 0) s.flash = Math.max(0, s.flash - dt);
    if (s.recoil > 0) s.recoil = Math.max(0, s.recoil - dt * 6);
    if (s.firing && s.flash <= 0) s.firing = false;
    if ((s.dropT ?? 0) > 0) s.dropT = Math.max(0, s.dropT - dt * 2.4);
  }
}

export function buildLocked(_state: GameState): boolean {
  return false;
}

export function isClaimable(state: GameState, hex: Hex): boolean {
  const tile = state.tiles.get(hexKey(hex.q, hex.r));
  if (!tile || tile.claimed) return false;
  return hexNeighbors(hex).some((n) => state.tiles.get(hexKey(n.q, n.r))?.claimed);
}

export function beginWave(state: GameState): void {
  if (state.phase !== "prep") return;
  state.prepLeft = 0;
  state.wave += 1;
  const plan = planWave(state, state.wave);
  state.pathPreview = plan.preview;
  startWave(state);
  state.toast = `Wave ${state.wave} inbound`;
  state.toastT = 2.4;
  if (!Array.isArray(state.sfx)) state.sfx = [];
  state.sfx.push("horn");
}

function linkNodes(state: GameState, fromId: string, toId: string): string | null {
  const from = state.structures.get(fromId);
  const to = state.structures.get(toId);
  if (!from || !to) return "Need node";
  const wireWhy = canWire(state, fromId, toId);
  if (!wireWhy) {
    connectWire(state, fromId, toId);
    state.wireFromId = null;
    from.flash = Math.max(from.flash, 0.72);
    to.flash = Math.max(to.flash, 0.72);
    solveGrid(state, 0);
    return "Wire locked";
  }
  return wireWhy;
}

export function setMode(state: GameState, mode: Mode): void {
  if (buildLocked(state) && mode !== "inspect") {
    state.toast = "Wave Active — Build Locked";
    state.toastT = 1.8;
    return;
  }
  state.mode = mode;
  state.wireFromId = null;
  state.pipeFromId = null;
  state.beltEdit = null;
  if (mode !== "build") {
    state.buildKind = null;
    state.pendingBuildHex = null;
  }
}

export function toggleSpeed(state: GameState): void {
  state.speed = state.speed === 1 ? 2 : 1;
}

export function clearSelection(state: GameState): void {
  state.selectedHex = null;
  state.selectedStructureId = null;
  state.selectedWireId = null;
  state.selectedPipeId = null;
  state.pendingBranchId = null;
  state.beltEdit = null;
}

export function selectHex(state: GameState, hex: Hex): void {
  const tile = state.tiles.get(hexKey(hex.q, hex.r));
  if (!tile) {
    state.selectedHex = null;
    state.selectedStructureId = null;
    return;
  }
  state.selectedHex = hex;
  state.selectedStructureId = tile.structureId;
  state.selectedWireId = null;
  state.selectedPipeId = null;
  state.beltEdit = null;
}

function placeNow(state: GameState, kind: StructureKind, hex: Hex): string | null {
  const err = placeStructure(state, kind, hex);
  if (err) return err;
  state.pendingBuildHex = null;
  state.selectedHex = null;
  state.selectedStructureId = null;
  state.beltEdit = null;
  solveGrid(state, 0);
  if (kind === "conveyor" || kind === "merger") {
    const placed = state.structures.get(state.tiles.get(hexKey(hex.q, hex.r))?.structureId ?? "");
    if (placed && placed.beltIn != null && placed.beltOut != null) return `${getDef(kind).name} aligned`;
  }
  return `${getDef(kind).name} placed`;
}

export function confirmBuild(state: GameState): string | null {
  if (state.mode !== "build" || !state.buildKind) return "Select a building";
  if (buildLocked(state)) return "Wave Active — Build Locked";
  const hex = state.pendingBuildHex ?? state.hoverHex;
  if (!hex) return "Tap a hex";
  const err = canPlace(state, state.buildKind, hex);
  if (err) return err;
  return placeNow(state, state.buildKind, hex);
}

export function cancelBuildPreview(state: GameState): void {
  state.pendingBuildHex = null;
  state.buildKind = null;
  if (state.mode === "build" || state.mode === "wire" || state.mode === "pipe") state.mode = "inspect";
  state.wireFromId = null;
  state.pipeFromId = null;
}

export function tryExpandSelected(state: GameState): string | null {
  if (buildLocked(state)) return "Wave Active — Build Locked";
  if (!state.selectedHex) return "Select a frontier hex";
  const err = expandHex(state, state.selectedHex);
  if (err) return err;
  solveGrid(state, 0);
  if (state.toast && /relic|capacitor/i.test(state.toast)) return state.toast;
  return "Territory claimed";
}

export function tryPipeSelectedExtractor(state: GameState): string | null {
  if (buildLocked(state)) return "Wave Active — Build Locked";
  const id = state.selectedStructureId;
  const s = id ? state.structures.get(id) : undefined;
  if (!s || s.kind !== "extractor") return "Select an extractor";
  if (autoPipeExtractor(state, s.id)) return "Conveyor route locked";
  return "Lay conveyors to HQ — belts auto-align toward the base";
}

export function beginBeltEdit(state: GameState, port?: BeltPort): string | null {
  const id = state.selectedStructureId;
  const s = id ? state.structures.get(id) : undefined;
  if (!s || !isBeltKind(s.kind)) return "Select a conveyor";
  if (port === "in2" && s.kind !== "merger") return "This belt has one input";
  state.beltEdit = { id: s.id, port: port ?? nextBeltPort(s) ?? "in" };
  return beltConfigHint(s);
}

function beltSideFromTap(belt: Structure, hex: Hex, world?: { x: number; y: number }): BeltDir | "center" | null {
  if (hex.q === belt.q && hex.r === belt.r) {
    if (!world) return "center";
    const center = hexToPixel(belt.q, belt.r);
    if (Math.hypot(world.x - center.x, world.y - center.y) < HEX_SIZE * 0.42) return "center";
    return hexSideDir(center.x, center.y, world.x, world.y) as BeltDir;
  }
  const dir = hexDirIndex(belt, hex);
  return dir == null ? null : (dir as BeltDir);
}

export function selectWire(state: GameState, wireId: string): void {
  const wire = state.wires.find((w) => w.id === wireId);
  if (!wire) return;
  state.selectedWireId = wireId;
  state.selectedPipeId = null;
  state.selectedHex = null;
  state.selectedStructureId = null;
  state.pendingBranchId = null;
  state.beltEdit = null;
}

export function selectPipe(state: GameState, pipeId: string): void {
  const pipe = state.pipes.find((p) => p.id === pipeId);
  if (!pipe) return;
  state.selectedPipeId = pipeId;
  state.selectedWireId = null;
  state.selectedHex = null;
  state.selectedStructureId = null;
  state.pendingBranchId = null;
  state.beltEdit = null;
}

export function tryDeleteSelectedPipe(state: GameState): string | null {
  if (buildLocked(state)) return "Wave Active — Build Locked";
  if (!state.selectedPipeId) return "Select a pipe";
  const pipe = state.pipes.find((p) => p.id === state.selectedPipeId);
  if (!pipe) return "Missing pipe";
  disconnectPipe(state, pipe.id);
  state.selectedPipeId = null;
  return "Pipe deleted";
}

export function tryDeleteSelectedWire(state: GameState): string | null {
  if (buildLocked(state)) return "Wave Active — Build Locked";
  if (!state.selectedWireId) return "Select a wire";
  const refund = salvageWire(state, state.selectedWireId);
  if (!refund) return "Missing wire";
  state.selectedWireId = null;
  solveGrid(state, 0);
  if (refund.iron || refund.crystal) {
    return `Wire deleted · +${refund.iron} iron${refund.crystal ? ` · +${refund.crystal} crystal` : ""}`;
  }
  return "Wire deleted";
}

export function handleTapHex(
  state: GameState,
  hex: Hex,
  world?: { x: number; y: number },
  wireHit?: { wireId: string; end: "a" | "b"; dist?: number } | null,
  pipeHit?: { pipeId: string; end: "a" | "b"; dist?: number } | null,
): string | null {
  const tile = state.tiles.get(hexKey(hex.q, hex.r));
  if (!tile) return null;

  if (state.beltEdit) {
    const belt = state.structures.get(state.beltEdit.id);
    if (!belt) {
      state.beltEdit = null;
    } else {
      const side = beltSideFromTap(belt, hex, world);
      if (side === "center") {
        clearSelection(state);
        return null;
      }
      if (side != null) {
        const msg = assignBeltSide(state, belt.id, side);
        if (msg && /set$/i.test(msg)) {
          selectHex(state, { q: belt.q, r: belt.r });
          state.beltEdit = { id: belt.id, port: nextBeltPort(belt) ?? "in" };
          return `${msg} · ${beltConfigHint(belt)}`;
        }
        return msg;
      }
      state.beltEdit = null;
    }
  }

  if (state.mode === "inspect") {
    const pix = world ?? hexToPixel(hex.q, hex.r);
    const center = hexToPixel(hex.q, hex.r);
    const nearStructure = Boolean(tile.structureId) && Math.hypot(pix.x - center.x, pix.y - center.y) < 11;
    if (!nearStructure) {
      const wire2 = hitWire(state, pix.x, pix.y, WIRE_HIT_RADIUS);
      const pipe2 = hitPipe(state, pix.x, pix.y, PIPE_HIT_RADIUS);
      let chosen: "wire" | "pipe" | null = null;
      if (wireHit && pipeHit) chosen = (pipeHit.dist ?? 0) <= (wireHit.dist ?? 0) ? "pipe" : "wire";
      else if (pipeHit) chosen = "pipe";
      else if (wireHit) chosen = "wire";
      else if (wire2 && pipe2) chosen = pipe2.dist <= wire2.dist ? "pipe" : "wire";
      else if (pipe2) chosen = "pipe";
      else if (wire2) chosen = "wire";
      if (chosen === "pipe") {
        const pipe = pipeHit ?? pipe2;
        if (pipe) {
          selectPipe(state, pipe.pipeId);
          return "Resource Pipe selected";
        }
      }
      if (chosen === "wire") {
        const wire = wireHit ?? wire2;
        if (wire) {
          selectWire(state, wire.wireId);
          const live = state.wires.find((w) => w.id === wire.wireId);
          const def = live ? WIRE_TIERS[live.tier] : null;
          return live && def ? `${def.name} · ${Math.round(live.flowW)} / ${def.capacityW} W` : "Wire selected";
        }
      }
    }
  }

  const sameHex =
    Boolean(state.selectedHex) && state.selectedHex!.q === hex.q && state.selectedHex!.r === hex.r;
  if (
    state.mode === "inspect" &&
    sameHex &&
    !state.beltEdit &&
    !tile.structureId &&
    !tile.claimed &&
    isClaimable(state, hex)
  ) {
    const msg = tryExpandSelected(state);
    if (msg && /claimed/i.test(msg)) clearSelection(state);
    return msg;
  }

  selectHex(state, hex);

  if (buildLocked(state) && state.mode !== "inspect") {
    return "Wave Active — Build Locked";
  }

  if (state.mode === "build" && state.buildKind) {
    if (!tile.visible) return "Shrouded in fog";
    const err = canPlace(state, state.buildKind, hex);
    if (err) {
      return err;
    }
    return placeNow(state, state.buildKind, hex);
  }

  if (state.mode === "wire") {
    const pix = world ?? hexToPixel(hex.q, hex.r);
    const center = hexToPixel(hex.q, hex.r);
    const nearStructure = Boolean(tile.structureId) && Math.hypot(pix.x - center.x, pix.y - center.y) < 12;
    if (!nearStructure) {
      const hit = wireHit ?? hitWire(state, pix.x, pix.y, WIRE_HIT_RADIUS);
      const pipe = pipeHit ?? hitPipe(state, pix.x, pix.y, PIPE_HIT_RADIUS);
      if (hit && (!pipe || (hit.dist ?? 0) <= (pipe.dist ?? 99))) {
        const reverseWhy = reverseWireError(state, hit.wireId);
        if (reverseWhy) return reverseWhy;
        if (!reverseWire(state, hit.wireId)) return "Missing wire";
        state.selectedWireId = hit.wireId;
        state.selectedPipeId = null;
        state.wireFromId = null;
        solveGrid(state, 0);
        return "Flow reversed";
      }
      if (pipe) {
        selectPipe(state, pipe.pipeId);
        state.wireFromId = null;
        return "Pipe selected";
      }
    }
    if (!tile.structureId) {
      state.wireFromId = null;
      return "Tap a building";
    }
    if (!state.wireFromId) {
      const source = state.structures.get(tile.structureId);
      if (isPowerGenerator(source) && !generatorHasFreeOut(state, tile.structureId)) {
        return GENERATOR_WIRE_FULL;
      }
      state.wireFromId = tile.structureId;
      state.selectedWireId = null;
      state.selectedPipeId = null;
      return "Source set";
    }
    if (state.wireFromId === tile.structureId) {
      state.wireFromId = null;
      return null;
    }
    return linkNodes(state, state.wireFromId, tile.structureId);
  }

  if (state.mode === "inspect" && state.selectedStructureId) {
    const selected = state.structures.get(state.selectedStructureId);
    if (selected && isBeltKind(selected.kind)) {
      state.beltEdit = { id: selected.id, port: nextBeltPort(selected) ?? "in" };
      return beltConfigHint(selected);
    }
  }

  if (state.mode === "pipe") {
    if (!tile.structureId) {
      state.pipeFromId = null;
      return "Need node";
    }
    if (!state.pipeFromId) {
      const start = state.structures.get(tile.structureId);
      if (!start || !isPipeEndpoint(start.kind)) return "Need Extractor, Relay, or HQ";
      state.pipeFromId = tile.structureId;
      return "PIPE · ●";
    }
    if (state.pipeFromId === tile.structureId) {
      state.pipeFromId = null;
      return null;
    }
    const why = canPipe(state, state.pipeFromId, tile.structureId);
    if (why) return why;
    connectPipe(state, state.pipeFromId, tile.structureId);
    state.pipeFromId = tile.structureId;
    return "Conduit locked";
  }

  return null;
}

export function tryUpgradeSelected(state: GameState, branch?: TurretBranch): string | null {
  if (buildLocked(state)) return "Wave Active — Build Locked";
  if (state.selectedWireId && !state.selectedStructureId) return tryUpgradeWire(state, state.selectedWireId);
  if (!state.selectedStructureId) return "Select a structure";
  const err = upgradeStructure(state, state.selectedStructureId, branch);
  if (!err) solveGrid(state, 0);
  if (err) return err;
  return state.pendingBranchId ? "Choose Path A or Path B" : "Tech tier increased";
}

export function tryChooseBranch(state: GameState, branch: TurretBranch): string | null {
  if (buildLocked(state)) return "Wave Active — Build Locked";
  const id = state.pendingBranchId ?? state.selectedStructureId;
  if (!id) return "Select a turret";
  const err = upgradeStructure(state, id, branch);
  if (!err) {
    solveGrid(state, 0);
    state.pendingBranchId = null;
    return "Path locked in";
  }
  return err;
}

export function setWireTier(state: GameState, tier: WireTier): void {
  if (buildLocked(state)) {
    state.toast = "Wave Active — Build Locked";
    state.toastT = 1.8;
    return;
  }
  if (!wireUnlocked(state, tier)) {
    state.toast = "Tech locked";
    state.toastT = 1.8;
    return;
  }
  state.wireTier = tier;
}

export function tryUpgradeWire(state: GameState, wireId: string): string | null {
  if (buildLocked(state)) return "Wave Active — Build Locked";
  const err = upgradeWire(state, wireId);
  if (err) return err;
  const wire = state.wires.find((w) => w.id === wireId);
  state.selectedWireId = wireId;
  solveGrid(state, 0);
  return wire ? `${WIRE_TIERS[wire.tier].name} online` : "Cable upgraded";
}

export function trySellSelected(state: GameState): string | null {
  if (buildLocked(state)) return "Wave Active — Build Locked";
  if (!state.selectedStructureId || state.selectedStructureId === "hq") return "Cannot sell HQ";
  sellStructure(state, state.selectedStructureId);
  state.selectedStructureId = null;
  solveGrid(state, 0);
  return "Structure recycled";
}

export function worldOf(s: Structure): { x: number; y: number } {
  return hexToPixel(s.q, s.r);
}

export function ghostWireOk(state: GameState, fromId: string, toHex: Hex): boolean {
  const tile = state.tiles.get(hexKey(toHex.q, toHex.r));
  if (!tile?.structureId) return false;
  return canWire(state, fromId, tile.structureId) === null;
}

export { canPlace, disconnectWire, disconnectPipe, hitWire, hitPipe, rerouteWire, reroutePipe, salvageWire, wireRangeFor, uid, addHqCharge, forceKillAll };
