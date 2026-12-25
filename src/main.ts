import "./style.css";
import { createAudio } from "./audio";
import {
  beginWave,
  buildLocked,
  cancelBuildPreview,
  clearSelection,
  confirmBuild,
  createGame,
  forceKillAll,
  handleTapHex,
  setMode,
  tick,
  setWireTier,
  toggleSpeed,
  tryChooseBranch,
  tryDeleteSelectedPipe,
  tryDeleteSelectedWire,
  tryExpandSelected,
  tryPipeSelectedExtractor,
  beginBeltEdit,
  isClaimable,
  trySellSelected,
  tryUpgradeSelected,
  tryUpgradeWire,
} from "./game";
import type { TurretBranch, WireTier } from "./types";
import { ZOOM_MAX, ZOOM_MIN } from "./types";
import { hexToPixel } from "./hex";
import { attachInput, createPointer, tickHold } from "./input";
import { disconnectPipe, disconnectWire, reroutePipe, rerouteWire } from "./game";
import { defaultCamera, pickHex, pickPipe, pickWire, render, resizeCanvas, screenToWorld, structureModelInfo, worldToScreen } from "./render";
import { hitSalvage, salvageOnHex } from "./salvage";
import type { GameState, Mode, StructureKind } from "./types";
import { connectPipe, expandHex, placeStructure, upgradeStructure } from "./economy";
import { isBeltKind } from "./conveyors";
import { addHqCharge, forceHqTier, kindUnlocked, wireUnlocked } from "./hqProgress";
import { tryFireSpecial } from "./combat";
import { spawnEnemy } from "./enemies";
import type { EnemyKind } from "./types";
import { connectWire, solveGrid } from "./power";
import { latestSave, loadSave, writeSave, type SaveSlot } from "./save";
import {
  beginOnboarding,
  closeInspectPanel,
  collapseChrome,
  hideStartMenu,
  mount,
  openInspectPanel,
  openPlacedInfo,
  openTerrainInfo,
  readingOverlayOpen,
  setMutedUi,
  showStartMenu,
  showToast,
  startMenuOpen,
  sync,
} from "./ui";

const canvas = document.querySelector<HTMLCanvasElement>("#game")!;
const uiRoot = document.querySelector<HTMLElement>("#ui")!;

let state: GameState = createGame();
const cam = defaultCamera();
const ptr = createPointer(cam);
const audio = createAudio();
let last = performance.now();
let brownoutLatch = false;
let overloadLatch = false;
let runActive = false;
let lastAutosave = 0;

function resetCamera(): void {
  cam.x = 0;
  cam.y = 0;
  cam.zoom = 0.78;
  cam.zoomTarget = 0.78;
}

function beginRun(next: GameState, camera?: { x: number; y: number; zoom: number }): void {
  state = next;
  if (camera) {
    cam.x = camera.x;
    cam.y = camera.y;
    cam.zoom = camera.zoom;
    cam.zoomTarget = camera.zoom;
  } else {
    resetCamera();
  }
  runActive = true;
  hideStartMenu();
  collapseChrome();
  clearSelection(state);
}

function autosave(): void {
  if (!runActive) return;
  writeSave("auto", state, cam);
  lastAutosave = performance.now();
}

function asSlot(slot: string): SaveSlot | null {
  return slot === "auto" || slot === "1" || slot === "2" || slot === "3" ? slot : null;
}

function boot(): void {
  resizeCanvas(canvas);
  mount(uiRoot, {
    onMode: (mode: Mode) => {
      audio.play("tap");
      setMode(state, mode);
    },
    onBuild: (kind: StructureKind) => {
      audio.play("tap");
      if (!kindUnlocked(state, kind)) {
        audio.play("deny");
        return;
      }
      state.newTech = state.newTech.filter((key) => key !== kind);
      state.mode = "build";
      state.buildKind = kind;
      state.pendingBuildHex = null;
      state.beltEdit = null;
      closeInspectPanel();
      clearSelection(state);
    },
    onNewMap: () => {
      audio.play("tap");
      beginRun(createGame());
      beginOnboarding();
    },
    onRetry: () => {
      audio.play("tap");
      beginRun(createGame(state.seed));
    },
    onNewGame: () => {
      audio.play("tap");
      beginRun(createGame());
      beginOnboarding();
    },
    onContinue: () => {
      const latest = latestSave();
      if (!latest) {
        audio.play("deny");
        return;
      }
      const loaded = loadSave(latest.slot);
      if (!loaded) {
        audio.play("deny");
        showToast("Save could not be loaded");
        return;
      }
      audio.play("tap");
      beginRun(loaded.state, loaded.cam);
    },
    onLoadSlot: (slot) => {
      const id = asSlot(slot);
      const loaded = id ? loadSave(id) : null;
      if (!loaded) {
        audio.play("deny");
        showToast("That slot is empty");
        return;
      }
      audio.play("tap");
      beginRun(loaded.state, loaded.cam);
    },
    onSaveSlot: (slot) => {
      const id = asSlot(slot);
      if (!id || !runActive) {
        audio.play("deny");
        return;
      }
      const meta = writeSave(id, state, cam);
      if (!meta) {
        audio.play("deny");
        showToast("Could not save");
        return;
      }
      if (id !== "auto") writeSave("auto", state, cam);
      audio.play("tap");
      showToast(id === "auto" ? "Autosaved" : `Saved to slot ${id}`);
      hideStartMenu();
    },
    onMainMenu: () => {
      audio.play("tap");
      autosave();
      runActive = false;
      collapseChrome();
      showStartMenu();
    },
    onMute: () => {
      audio.unlock();
      audio.setMuted(!audio.muted());
      setMutedUi(audio.muted());
    },
    onZoom: (delta: number) => {
      const factor = delta > 0 ? 1.28 : 1 / 1.28;
      cam.zoomTarget = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, (cam.zoomTarget || cam.zoom) * factor));
    },
    onSpeed: () => {
      toggleSpeed(state);
      audio.play("tap");
    },
    onUpgrade: () => {
      const msg = tryUpgradeSelected(state);
      if (msg) {
        showToast(msg);
        audio.play(msg.includes("increased") || msg.includes("specialization") ? "upgrade" : "deny");
      }
    },
    onSell: () => {
      const msg = trySellSelected(state);
      if (msg) {
        showToast(msg);
        audio.play("unwire");
      }
    },
    onDismissOnboard: () => audio.play("tap"),
    onWireTier: (tier: WireTier) => {
      if (!wireUnlocked(state, tier)) {
        audio.play("deny");
        return;
      }
      state.newTech = state.newTech.filter((key) => key !== `wire${tier}`);
      setMode(state, "wire");
      setWireTier(state, tier);
      collapseChrome();
      audio.play("chirp");
    },
    onPipeTool: () => {
      setMode(state, "pipe");
      collapseChrome();
      audio.play("chirp");
    },
    onBranch: (branch: TurretBranch) => {
      const msg = tryChooseBranch(state, branch);
      if (msg) {
        showToast(msg);
        audio.play(msg.includes("locked in") ? "upgrade" : "deny");
      }
    },
    onDismissInspect: () => {
      closeInspectPanel();
      clearSelection(state);
    },
    onUpgradeWire: () => {
      if (!state.selectedWireId) {
        showToast("Select a cable");
        audio.play("deny");
        return;
      }
      const msg = tryUpgradeWire(state, state.selectedWireId);
      if (msg) {
        showToast(msg);
        audio.play(msg.includes("online") ? "upgrade" : "deny");
      }
    },
    onConfirmBuild: () => {
      const msg = confirmBuild(state);
      if (msg) {
        showToast(msg);
        audio.play(msg.includes("placed") ? "place" : "deny");
      }
    },
    onCancelBuild: () => {
      cancelBuildPreview(state);
      collapseChrome();
      closeInspectPanel();
      audio.play("tap");
    },
    onDeleteWire: () => {
      const msg = tryDeleteSelectedWire(state);
      if (msg) {
        showToast(msg);
        audio.play(msg.includes("deleted") ? "wiresnap" : "deny");
      }
    },
    onDeletePipe: () => {
      const msg = tryDeleteSelectedPipe(state);
      if (msg) {
        showToast(msg);
        audio.play(msg.includes("deleted") ? "unwire" : "deny");
      }
    },
    onExpand: () => {
      const msg = tryExpandSelected(state);
      if (msg) {
        showToast(msg);
        audio.play(msg.includes("claimed") ? "claim" : "deny");
      }
    },
    onPipeHq: () => {
      const msg = tryPipeSelectedExtractor(state);
      if (msg) {
        showToast(msg);
        audio.play(msg.includes("locked") ? "wire" : "deny");
      }
    },
    onBeltPort: (port) => {
      const msg = beginBeltEdit(state, port);
      if (msg) {
        showToast(msg);
        audio.play(/Tap/.test(msg) ? "chirp" : "deny");
      }
    },
    onSpecial: () => {
      const id = state.selectedStructureId;
      if (!id) return;
      const err = tryFireSpecial(state, id);
      if (err) {
        showToast(err);
        audio.play("deny");
      } else {
        audio.play("upgrade");
      }
    },
    onDismissUnlock: () => {
      if (state.pendingUnlocks.length) state.pendingUnlocks.shift();
      audio.play("tap");
    },
    onUiClick: () => {
      audio.play("chirp");
    },
    onInfoOpen: () => {
      audio.unlock();
      audio.play("info");
      try {
        navigator.vibrate?.(12);
      } catch {
        /* no haptics */
      }
    },
  });

  const unlockAudio = () => audio.unlock();
  const unlockEvents: Array<keyof WindowEventMap> = ["touchstart", "touchend", "pointerdown", "click"];
  for (const ev of unlockEvents) {
    window.addEventListener(ev, unlockAudio, { capture: true, passive: true });
  }

  attachInput(canvas, () => state, ptr, {
    onFirstTouch: () => audio.unlock(),
    onHoverHex: (hex) => {
      state.hoverHex = hex;
    },
    onTapEmpty: () => {
      if ((state.mode === "wire" || state.mode === "pipe") && (state.wireFromId || state.pipeFromId)) {
        state.wireFromId = null;
        state.pipeFromId = null;
        return;
      }
      closeInspectPanel();
      clearSelection(state);
    },
    onLongPressStructure: (structureId) => {
      const structure = state.structures.get(structureId);
      if (!structure) return;
      state.selectedHex = { q: structure.q, r: structure.r };
      state.selectedStructureId = structure.id;
      state.selectedWireId = null;
      state.selectedPipeId = null;
      if (state.mode !== "build") state.mode = "inspect";
      openInspectPanel();
      openPlacedInfo(state, structure);
    },
    onLongPressTerrain: (q, r) => {
      if (state.mode !== "build") state.mode = "inspect";
      openInspectPanel();
      openTerrainInfo(state, q, r);
    },
    onDeleteLink: (kind, id) => {
      if (kind === "wire") {
        state.selectedWireId = id;
        const msg = tryDeleteSelectedWire(state);
        if (msg) showToast(msg);
        audio.play(msg?.includes("deleted") ? "wiresnap" : "deny");
      } else {
        state.selectedPipeId = id;
        const msg = tryDeleteSelectedPipe(state);
        if (msg) showToast(msg);
        audio.play(msg?.includes("deleted") ? "unwire" : "deny");
      }
    },
    onTapHex: (hex, world, wireHit, pipeHit) => {
      const salvageHit =
        (world ? hitSalvage(state, world.x, world.y) : null) ?? salvageOnHex(state, hex.q, hex.r);
      const selected = state.selectedStructureId ? state.structures.get(state.selectedStructureId) : undefined;
      const configuringBelt = Boolean(selected && isBeltKind(selected.kind));
      const tappedTile = state.tiles.get(`${hex.q},${hex.r}`);
      const secondTapExpand = Boolean(
        tappedTile && !tappedTile.claimed && !tappedTile.structureId && isClaimable(state, hex),
      );
      if (
        !salvageHit &&
        !configuringBelt &&
        !secondTapExpand &&
        state.mode === "inspect" &&
        !state.selectedWireId &&
        !state.selectedPipeId &&
        state.selectedHex &&
        state.selectedHex.q === hex.q &&
        state.selectedHex.r === hex.r
      ) {
        closeInspectPanel();
        clearSelection(state);
        return;
      }
      closeInspectPanel();
      const beforeWires = state.wires.length;
      const beforePipes = state.pipes.length;
      const ironBefore = state.iron;
      const msg = handleTapHex(state, hex, world, wireHit, pipeHit);
      if (msg) {
        showToast(msg);
        state.toast = msg;
        state.toastT = 2;
      }
      if (state.iron > ironBefore) {
        /* pickup chime is queued on state.sfx */
      } else if (msg?.includes("reversed")) audio.play("chirp");
      else if (state.wires.length > beforeWires || state.pipes.length > beforePipes) audio.play("wire");
      else if (state.pipes.length > beforePipes) audio.play("wire");
      else if (msg && /need|cannot|Select|range|iron|crystal|occupied|fog|impassable|unclaimed|Extractor|must face|already|Generator|Pylon|wire out/i.test(msg)) {
        audio.play("deny");
      } else if (msg && /online|claimed|placed/i.test(msg)) audio.play(msg.includes("claimed") ? "claim" : "place");
      else if (msg && /Input|Output|side|reset/i.test(msg)) audio.play("chirp");
      else audio.play("tap");
    },
    onRerouteWire: (wireId, end, targetId) => {
      if (!targetId) {
        disconnectWire(state, wireId);
        audio.play("wiresnap");
        showToast("Wire disconnected");
        return;
      }
      const ok = rerouteWire(state, wireId, end, targetId);
      audio.play(ok ? "wire" : "deny");
      showToast(ok ? "Wire rerouted" : "Cannot reroute there · generators send only 1 wire, branch with a Relay Pylon");
    },
    onReroutePipe: (pipeId, end, targetId) => {
      if (!targetId) {
        disconnectPipe(state, pipeId);
        audio.play("unwire");
        showToast("Pipe disconnected");
        return;
      }
      const ok = reroutePipe(state, pipeId, end, targetId);
      audio.play(ok ? "wire" : "deny");
      showToast(ok ? "Pipe rerouted" : "Cannot reroute there");
    },
  });

  window.addEventListener("resize", () => resizeCanvas(canvas));
  window.addEventListener("orientationchange", () => setTimeout(() => resizeCanvas(canvas), 80));
  window.addEventListener("pagehide", () => autosave());
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") autosave();
  });

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => undefined);
  }

  requestAnimationFrame(frame);
}

function frame(now: number): void {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  tickHold(
    ptr,
    canvas,
    state,
    dt,
    (structureId) => {
      const structure = state.structures.get(structureId);
      if (!structure) return;
      state.selectedHex = { q: structure.q, r: structure.r };
      state.selectedStructureId = structure.id;
      state.selectedWireId = null;
      state.selectedPipeId = null;
      if (state.mode !== "build") state.mode = "inspect";
      openInspectPanel();
      openPlacedInfo(state, structure);
    },
    (q, r) => {
      if (state.mode !== "build") state.mode = "inspect";
      openInspectPanel();
      openTerrainInfo(state, q, r);
    },
  );
  const prevPhase = state.phase;
  const prevHp = state.hqHp;
  const prevKills = state.kills;
  const prevProj = state.projectiles.length;
  const readingPause = state.phase === "prep" && readingOverlayOpen() && state.pendingUnlocks.length === 0;
  if (runActive && !startMenuOpen() && !readingPause) tick(state, dt);
  if (runActive && !startMenuOpen() && performance.now() - lastAutosave > 8000) autosave();
  if (Array.isArray(state.sfx) && state.sfx.length) {
    for (const name of state.sfx) audio.play(name as Parameters<typeof audio.play>[0]);
    state.sfx.length = 0;
  }
  if (state.hqHp < prevHp) audio.play("hqhit");
  if (state.kills > prevKills) audio.play(state.enemies.some((e) => e.kind === "shield") ? "shatter" : "kill");
  else if (state.projectiles.length > prevProj) {
    const shot = state.projectiles[state.projectiles.length - 1];
    if (shot?.kind === "arc") audio.play("tesla");
    else if (shot?.kind === "rail" || shot?.kind === "gauss") audio.play("rail");
    else if (shot?.kind === "mortar" || shot?.kind === "napalm") audio.play("mortar");
    else if (shot?.kind === "cryo") audio.play("cryo");
    else if (shot?.kind === "prism") audio.play("prism");
    else audio.play("pulse");
  } else if (state.enemies.some((e) => e.hitFlash > 0.12)) {
    audio.play("hit");
  }
  if (state.grid.brownout && !brownoutLatch) {
    audio.play("brownout");
    brownoutLatch = true;
  }
  if (!state.grid.brownout) brownoutLatch = false;
  if (state.grid.overload && !overloadLatch) {
    audio.play("overload");
    overloadLatch = true;
  }
  if (!state.grid.overload) overloadLatch = false;
  if (prevPhase !== "victory" && state.phase === "victory") audio.play("victory");
  if (prevPhase !== "defeat" && state.phase === "defeat") audio.play("defeat");
  const load = state.grid.supplyW > 0 ? state.grid.demandW / state.grid.supplyW : 0;
  audio.setHum(Math.min(1.4, load), state.grid.brownout);
  audio.setMusic(runActive && !startMenuOpen() && state.phase !== "defeat");
  const hpRatio = state.hqHp / Math.max(1, state.hqMaxHp);
  const dangerLive = state.phase !== "defeat" && state.phase !== "victory" && hpRatio <= 0.2 && hpRatio > 0;
  audio.setHqDanger(hpRatio, dangerLive);
  audio.tick(dt);
  render(canvas, state, cam);
  sync(state, cam);
  requestAnimationFrame(frame);
}

boot();

declare global {
  interface Window {
    __hexvolt?: {
      getState: () => GameState;
      getCam: () => { x: number; y: number; zoom: number; zoomTarget: number };
      newMap: (seed?: number) => void;
      setZoom: (z: number) => void;
      setCam: (x: number, y: number, zoom?: number) => void;
      claim: (q: number, r: number) => string | null;
      place: (kind: StructureKind, q: number, r: number) => string | null;
      wire: (a: string, b: string) => boolean;
      startWave: () => void;
      setHover: (q: number, r: number) => void;
      getAudio: () => { muted: boolean; state: string };
      tap: (q: number, r: number, x?: number, y?: number) => string | null;
      screenTap: (clientX: number, clientY: number) => string | null;
      project: (x: number, y: number, z: number) => { x: number; y: number; visible: boolean } | null;
      pipe: (a: string, b: string) => boolean;
      setPipeMode: () => void;
      confirmBuild: () => string | null;
      expandSelected: () => string | null;
      selectWire: (id: string) => void;
      selectPipe: (id: string) => void;
      deleteWire: () => string | null;
      deletePipe: () => string | null;
      setMode: (mode: Mode) => void;
      setBuild: (kind: StructureKind) => void;
      upgrade: (id: string, branch?: TurretBranch) => string | null;
      grant: (iron?: number, crystal?: number, rare?: number) => void;
      modelInfo: (id: string) => { key: string; barrels: string[]; nodes: string[] } | null;
      chargeHq: (kj: number) => void;
      setHqTier: (tier: number) => void;
      spawn: (kind: string, q: number, r: number) => void;
      slay: () => void;
      setWave: (wave: number) => void;
      revealAll: () => void;
    };
  }
}

window.__hexvolt = {
  getState: () => state,
  getCam: () => cam,
  newMap: (seed?: number) => {
    beginRun(createGame(seed));
  },
  setZoom: (z: number) => {
    cam.zoom = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, z));
    cam.zoomTarget = cam.zoom;
  },
  setCam: (x: number, y: number, zoom?: number) => {
    cam.x = x;
    cam.y = y;
    if (zoom !== undefined) {
      cam.zoom = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, zoom));
      cam.zoomTarget = cam.zoom;
    }
  },
  claim: (q: number, r: number) => expandHex(state, { q, r }),
  place: (kind: StructureKind, q: number, r: number) => {
    const err = placeStructure(state, kind, { q, r });
    if (!err) solveGrid(state, 0);
    return err;
  },
  wire: (a: string, b: string) => {
    const ok = connectWire(state, a, b);
    if (ok) solveGrid(state, 0);
    return ok;
  },
  startWave: () => beginWave(state),
  setHover: (q: number, r: number) => {
    state.hoverHex = { q, r };
  },
  getAudio: () => ({ muted: audio.muted(), state: audio.contextState() }),
      tap: (q: number, r: number, x?: number, y?: number) =>
        handleTapHex(state, { q, r }, x !== undefined && y !== undefined ? { x, y } : undefined),
      screenTap: (clientX: number, clientY: number) => {
        const hex = pickHex(canvas, clientX, clientY, cam);
        if (!hex) return null;
        const world = screenToWorld(canvas, clientX, clientY) ?? undefined;
        return handleTapHex(state, hex, world, pickWire(canvas, clientX, clientY), pickPipe(canvas, clientX, clientY));
      },
      project: (x: number, y: number, z: number) => worldToScreen(canvas, x, y, z),
      pipe: (a: string, b: string) => connectPipe(state, a, b),
      setPipeMode: () => setMode(state, "pipe"),
  confirmBuild: () => confirmBuild(state),
  expandSelected: () => tryExpandSelected(state),
      selectWire: (id: string) => {
        state.selectedWireId = id;
        state.selectedPipeId = null;
        state.selectedHex = null;
        state.selectedStructureId = null;
      },
      selectPipe: (id: string) => {
        state.selectedPipeId = id;
        state.selectedWireId = null;
        state.selectedHex = null;
        state.selectedStructureId = null;
      },
      deleteWire: () => tryDeleteSelectedWire(state),
      deletePipe: () => tryDeleteSelectedPipe(state),
  setMode: (mode: Mode) => setMode(state, mode),
  setBuild: (kind: StructureKind) => {
    state.mode = "build";
    state.buildKind = kind;
    state.pendingBuildHex = null;
  },
  upgrade: (id: string, branch?: TurretBranch) => {
    const err = upgradeStructure(state, id, branch);
    if (!err) solveGrid(state, 0);
    return err;
  },
  grant: (iron = 0, crystal = 0, rare = 0) => {
    state.iron += iron;
    state.crystal += crystal;
    state.rare += rare;
  },
  modelInfo: (id: string) => structureModelInfo(id),
  chargeHq: (kj: number) => {
    addHqCharge(state, kj);
    solveGrid(state, 0);
  },
  setHqTier: (tier: number) => {
    forceHqTier(state, tier);
    solveGrid(state, 0);
  },
      slay: () => {
        forceKillAll(state);
      },
      spawn: (kind: string, q: number, r: number) => {
    spawnEnemy(state, kind as EnemyKind, { q, r });
    const enemy = state.enemies[state.enemies.length - 1];
    if (!enemy) return;
    const pix = hexToPixel(q, r);
    enemy.x = pix.x;
    enemy.y = pix.y;
    enemy.path = [{ q, r }, { q: 0, r: 0 }];
    enemy.pathIndex = 0;
  },
  setWave: (wave: number) => {
    state.wave = Math.max(0, Math.floor(wave));
  },
  revealAll: () => {
    for (const tile of state.tiles.values()) {
      tile.visible = true;
      tile.explored = true;
    }
  },
};
