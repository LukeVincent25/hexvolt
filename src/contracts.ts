/**
 * Module contracts. Implementers MUST export these exact names.
 * Coordinator owns game.ts / render.ts / input.ts / main.ts.
 */
import type {
  Camera,
  Enemy,
  EnemyKind,
  GameState,
  Hex,
  Mode,
  Structure,
  StructureDef,
  StructureKind,
  Tile,
  WavePlan,
} from "./types";

export type { Camera, GameState };

/** mapgen.ts */
export interface MapGenResult {
  tiles: Map<string, Tile>;
  portals: Hex[];
  radius: number;
}
export type GenerateMapFn = (seed: number, radius: number) => MapGenResult;

/** buildings.ts */
export type GetDefFn = (kind: StructureKind) => StructureDef;
export type GenWattsFn = (s: Structure, tile: Tile) => number;
export type DrawWattsFn = (s: Structure) => number;
export type CanPlaceFn = (state: GameState, kind: StructureKind, hex: Hex) => string | null;

/** power.ts */
export type SolveGridFn = (state: GameState, dt: number) => void;
export type WireRangeFn = (state: GameState, structureId: string) => number;
export type CanWireFn = (state: GameState, a: string, b: string) => string | null;
export type ConnectWireFn = (state: GameState, a: string, b: string) => boolean;
export type DisconnectWireFn = (state: GameState, wireId: string) => void;
export type RerouteWireFn = (state: GameState, wireId: string, end: "a" | "b", newId: string) => boolean;
export type HitWireFn = (state: GameState, wx: number, wy: number, maxDist: number) => { wireId: string; end: "a" | "b" } | null;

/** combat.ts */
export type UpdateCombatFn = (state: GameState, dt: number) => void;

/** enemies.ts */
export type FindPathFn = (state: GameState, from: Hex, kind: EnemyKind) => Hex[];
export type PlanWaveFn = (state: GameState, waveIndex: number) => WavePlan;
export type UpdateEnemiesFn = (state: GameState, dt: number) => void;
export type StartWaveFn = (state: GameState) => void;

/** economy.ts */
export type UpdateEconomyFn = (state: GameState, dt: number) => void;
export type CanPipeFn = (state: GameState, a: string, b: string) => string | null;
export type ConnectPipeFn = (state: GameState, a: string, b: string) => boolean;
export type DisconnectPipeFn = (state: GameState, pipeId: string) => void;
export type ReroutePipeFn = (state: GameState, pipeId: string, end: "a" | "b", newId: string) => boolean;
export type HitPipeFn = (state: GameState, wx: number, wy: number, maxDist: number) => { pipeId: string; end: "a" | "b" } | null;
export type ExpandHexFn = (state: GameState, hex: Hex) => string | null;
export type PlaceStructureFn = (state: GameState, kind: StructureKind, hex: Hex) => string | null;
export type UpgradeStructureFn = (state: GameState, id: string) => string | null;
export type SellStructureFn = (state: GameState, id: string) => void;

/** audio.ts */
export interface AudioEngine {
  unlock(opts?: { chime?: boolean }): void;
  setMuted(m: boolean): void;
  muted(): boolean;
  contextState(): string;
  play(name: SfxName): void;
  setHum(load: number, brownout: boolean): void;
  setMusic(active: boolean): void;
  tick(dt: number): void;
}
export type SfxName =
  | "tap"
  | "wire"
  | "unwire"
  | "place"
  | "deny"
  | "pulse"
  | "tesla"
  | "rail"
  | "mortar"
  | "cryo"
  | "prism"
  | "hit"
  | "kill"
  | "shatter"
  | "boom"
  | "brownout"
  | "overload"
  | "wiresnap"
  | "horn"
  | "claim"
  | "extract"
  | "upgrade"
  | "victory"
  | "defeat"
  | "hqhit"
  | "chime"
  | "emp"
  | "hyperbeam"
  | "cluster"
  | "flare"
  | "storm"
  | "freeze"
  | "chirp"
  | "info"
  | "basetier"
  | "klaxon"
  | "pickup"
  | "fuse";

/** ui.ts — DOM overlay. Coordinator calls these. */
export interface UiApi {
  mount(root: HTMLElement, handlers: UiHandlers): void;
  sync(state: GameState, cam: Camera): void;
  showToast(msg: string): void;
  setOnboarding(step: number): void;
}
export interface UiHandlers {
  onMode(mode: Mode): void;
  onBuild(kind: StructureKind): void;
  onNewMap(): void;
  onRetry(): void;
  onContinue?(): void;
  onLoadSlot?(slot: string): void;
  onSaveSlot?(slot: string): void;
  onMainMenu?(): void;
  onNewGame?(): void;
  onMute(): void;
  onZoom(delta: number): void;
  onUpgrade(): void;
  onSell(): void;
  onDismissOnboard(): void;
  onInspectAction?(action: string): void;
  onWireTier?(tier: 1 | 2 | 3): void;
  onBranch?(branch: "a" | "b"): void;
  onUpgradeWire?(): void;
  onSpeed?(): void;
  onDismissInspect?(): void;
  onConfirmBuild?(): void;
  onCancelBuild?(): void;
  onDeleteWire?(): void;
  onDeletePipe?(): void;
  onPipeTool?(): void;
  onExpand?(): void;
  onPipeHq?(): void;
  onBeltPort?(port: "in" | "in2" | "out"): void;
  onSpecial?(): void;
  onDismissUnlock?(): void;
  onUiClick?(): void;
  onInfoOpen?(): void;
}
