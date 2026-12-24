/** Local save slots for an in-progress HexVolt run. */

import { previewPaths } from "./enemies";
import { solveGrid } from "./power";
import type { Camera, GameState, Structure, Tile } from "./types";
import { recomputeVision } from "./vision";

export const SAVE_VERSION = 1;
export const SAVE_SLOTS = ["auto", "1", "2", "3"] as const;
export type SaveSlot = (typeof SAVE_SLOTS)[number];

const KEY_PREFIX = "hexvolt-save-";

export interface SaveMeta {
  slot: SaveSlot;
  savedAt: number;
  wave: number;
  hqTier: number;
  phase: GameState["phase"];
  seed: number;
}

interface SaveBlob {
  version: number;
  savedAt: number;
  cam: Pick<Camera, "x" | "y" | "zoom">;
  state: SerializedState;
}

type SerializedState = Omit<GameState, "tiles" | "structures" | "particles" | "floats" | "pulses" | "sfx" | "hoverHex" | "shake"> & {
  tiles: Tile[];
  structures: Structure[];
};

function keyFor(slot: SaveSlot): string {
  return `${KEY_PREFIX}${slot}`;
}

function canStore(): boolean {
  try {
    return typeof localStorage !== "undefined";
  } catch {
    return false;
  }
}

export function saveLabel(meta: SaveMeta): string {
  const when = new Date(meta.savedAt);
  const stamp = `${when.getMonth() + 1}/${when.getDate()} ${String(when.getHours()).padStart(2, "0")}:${String(when.getMinutes()).padStart(2, "0")}`;
  const phase = meta.phase === "victory" ? "Victory" : meta.phase === "defeat" ? "Defeat" : meta.phase === "combat" ? "Fight" : "Prep";
  return `Wave ${Math.max(1, meta.wave)} · Base ${meta.hqTier} · ${phase} · ${stamp}`;
}

export function readSaveMeta(slot: SaveSlot): SaveMeta | null {
  const blob = readBlob(slot);
  if (!blob) return null;
  return {
    slot,
    savedAt: blob.savedAt,
    wave: blob.state.wave,
    hqTier: blob.state.hqTier,
    phase: blob.state.phase,
    seed: blob.state.seed,
  };
}

export function listSaves(): SaveMeta[] {
  return SAVE_SLOTS.map((slot) => readSaveMeta(slot)).filter((meta): meta is SaveMeta => Boolean(meta));
}

export function latestSave(): SaveMeta | null {
  const saves = listSaves();
  if (!saves.length) return null;
  return saves.reduce((best, meta) => (meta.savedAt > best.savedAt ? meta : best));
}

function readBlob(slot: SaveSlot): SaveBlob | null {
  if (!canStore()) return null;
  try {
    const raw = localStorage.getItem(keyFor(slot));
    if (!raw) return null;
    const blob = JSON.parse(raw) as SaveBlob;
    if (!blob || blob.version !== SAVE_VERSION || !blob.state || !Array.isArray(blob.state.tiles)) return null;
    return blob;
  } catch {
    return null;
  }
}

export function serializeGame(state: GameState): SerializedState {
  return {
    seed: state.seed,
    radius: state.radius,
    tiles: [...state.tiles.values()].map((tile) => ({ ...tile })),
    structures: [...state.structures.values()].map((structure) => ({ ...structure })),
    wires: state.wires.map((wire) => ({ ...wire })),
    pipes: state.pipes.map((pipe) => ({ ...pipe })),
    enemies: state.enemies.map((enemy) => ({ ...enemy, path: enemy.path.map((hex) => ({ ...hex })) })),
    projectiles: state.projectiles.map((shot) => ({ ...shot })),
    drops: state.drops.map((drop) => ({ ...drop })),
    packets: state.packets.map((packet) => ({ ...packet, path: packet.path.map((pt) => ({ ...pt })) })),
    iron: state.iron,
    crystal: state.crystal,
    rare: state.rare,
    hqHp: state.hqHp,
    hqMaxHp: state.hqMaxHp,
    hqTier: state.hqTier,
    hqChargeKJ: state.hqChargeKJ,
    hqChargeRateW: state.hqChargeRateW,
    relicBonusW: state.relicBonusW,
    pendingUnlocks: [...state.pendingUnlocks],
    newTech: [...state.newTech],
    wave: state.wave,
    maxWaves: state.maxWaves,
    phase: state.phase,
    prepLeft: state.prepLeft,
    speed: state.speed === 2 ? 2 : 1,
    spawnQueue: state.spawnQueue.map((spawn) => ({ ...spawn, portal: { ...spawn.portal } })),
    grid: { ...state.grid },
    time: state.time,
    kills: state.kills,
    built: state.built,
    toast: "",
    toastT: 0,
    selectedHex: null,
    selectedStructureId: null,
    wireFromId: null,
    pipeFromId: null,
    mode: "inspect",
    buildKind: null,
    wireTier: state.wireTier,
    selectedWireId: null,
    selectedPipeId: null,
    pendingBranchId: null,
    pathPreview: state.pathPreview.map((path) => path.map((hex) => ({ ...hex }))),
    won: state.won,
    pendingBuildHex: null,
    beltEdit: null,
  };
}

export function writeSave(slot: SaveSlot, state: GameState, cam: Camera): SaveMeta | null {
  if (!canStore()) return null;
  const savedAt = Date.now();
  const blob: SaveBlob = {
    version: SAVE_VERSION,
    savedAt,
    cam: { x: cam.x, y: cam.y, zoom: cam.zoom },
    state: serializeGame(state),
  };
  try {
    localStorage.setItem(keyFor(slot), JSON.stringify(blob));
  } catch {
    return null;
  }
  return readSaveMeta(slot);
}

export function loadSave(slot: SaveSlot): { state: GameState; cam: Pick<Camera, "x" | "y" | "zoom"> } | null {
  const blob = readBlob(slot);
  if (!blob) return null;
  const state = restoreState(blob.state);
  if (!state) return null;
  return {
    state,
    cam: {
      x: Number(blob.cam?.x) || 0,
      y: Number(blob.cam?.y) || 0,
      zoom: Number(blob.cam?.zoom) || 0.78,
    },
  };
}

function restoreState(saved: SerializedState): GameState | null {
  if (!Array.isArray(saved.tiles) || !Array.isArray(saved.structures) || typeof saved.seed !== "number") return null;
  const tiles = new Map<string, Tile>();
  for (const tile of saved.tiles) {
    if (!tile || typeof tile.q !== "number" || typeof tile.r !== "number") return null;
    tiles.set(`${tile.q},${tile.r}`, { ...tile });
  }
  const structures = new Map<string, Structure>();
  for (const structure of saved.structures) {
    if (!structure?.id) return null;
    structures.set(structure.id, {
      ...structure,
      beltIn: structure.beltIn ?? null,
      beltIn2: structure.beltIn2 ?? null,
      beltOut: structure.beltOut ?? null,
      capacitorBacked: Boolean(structure.capacitorBacked),
    });
  }
  if (!structures.has("hq") || !tiles.has("0,0")) return null;
  const state: GameState = {
    ...saved,
    tiles,
    structures,
    particles: [],
    floats: [],
    pulses: [],
    sfx: [],
    hoverHex: null,
    shake: 0,
    toast: "",
    toastT: 0,
    selectedHex: null,
    selectedStructureId: null,
    wireFromId: null,
    pipeFromId: null,
    mode: "inspect",
    buildKind: null,
    selectedWireId: null,
    selectedPipeId: null,
    pendingBranchId: null,
    pendingBuildHex: null,
    beltEdit: null,
    speed: saved.speed === 2 ? 2 : 1,
  };
  solveGrid(state, 0);
  recomputeVision(state);
  state.pathPreview = previewPaths(state);
  return state;
}
