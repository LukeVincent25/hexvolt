import { ZOOM_MAX, ZOOM_MIN, type Camera, type GameState, type Hex } from "./types";
import { PIPE_HIT_RADIUS, WIRE_HIT_RADIUS } from "./hex";
import { hitPipe, hitWire } from "./game";
import { pickHex, pickPipe, pickWire, screenToWorld as pickWorld } from "./render";

export interface PointerState {
  cam: Camera;
  pointers: Map<number, { x: number; y: number }>;
  panLast: { x: number; y: number } | null;
  pinchDist: number;
  pinchZoom: number;
  downAt: number;
  downPos: { x: number; y: number } | null;
  moved: boolean;
  hold: boolean;
  holdTimer: number;
  holdBlocked: boolean;
  infoFired: boolean;
  dragKind: "none" | "wire" | "pipe";
  dragId: string | null;
  dragEnd: "a" | "b";
  dragWorld: { x: number; y: number } | null;
}

export function createPointer(cam: Camera): PointerState {
  return {
    cam,
    pointers: new Map(),
    panLast: null,
    pinchDist: 0,
    pinchZoom: cam.zoom,
    downAt: 0,
    downPos: null,
    moved: false,
    hold: false,
    holdTimer: 0,
    holdBlocked: false,
    infoFired: false,
    dragKind: "none",
    dragId: null,
    dragEnd: "a",
    dragWorld: null,
  };
}

export function screenToWorld(
  sx: number,
  sy: number,
  canvas: HTMLCanvasElement,
  _cam: Camera,
): { x: number; y: number } {
  return pickWorld(canvas, sx, sy) ?? { x: 0, y: 0 };
}

export function attachInput(
  canvas: HTMLCanvasElement,
  getState: () => GameState,
  ptr: PointerState,
  hooks: {
    onTapHex: (
      hex: Hex,
      world: { x: number; y: number },
      wireHit?: { wireId: string; end: "a" | "b"; dist?: number } | null,
      pipeHit?: { pipeId: string; end: "a" | "b"; dist?: number } | null,
    ) => void;
    onRerouteWire: (wireId: string, end: "a" | "b", targetId: string | null) => void;
    onReroutePipe: (pipeId: string, end: "a" | "b", targetId: string | null) => void;
    onFirstTouch: () => void;
    onHoverHex?: (hex: Hex | null) => void;
    onTapEmpty?: () => void;
    onLongPressStructure?: (structureId: string) => void;
    onLongPressTerrain?: (q: number, r: number) => void;
    onDeleteLink?: (kind: "wire" | "pipe", id: string) => void;
  },
): void {
  const opts: AddEventListenerOptions = { passive: false };

  const local = (e: PointerEvent) => ({ x: e.clientX, y: e.clientY });

  canvas.addEventListener(
    "pointerdown",
    (e) => {
      e.preventDefault();
      canvas.setPointerCapture(e.pointerId);
      hooks.onFirstTouch();
      ptr.pointers.set(e.pointerId, local(e));
      if (ptr.pointers.size === 1) {
        ptr.downAt = performance.now();
        ptr.downPos = local(e);
        ptr.moved = false;
        ptr.hold = false;
        ptr.holdBlocked = false;
        ptr.infoFired = false;
        ptr.holdTimer = 0;
        ptr.panLast = local(e);
        ptr.dragKind = "none";
        ptr.dragId = null;
        ptr.dragWorld = null;
      } else if (ptr.pointers.size === 2) {
        const pts = [...ptr.pointers.values()];
        ptr.pinchDist = Math.hypot(pts[0]!.x - pts[1]!.x, pts[0]!.y - pts[1]!.y);
        ptr.pinchZoom = ptr.cam.zoom;
        ptr.cam.zoomTarget = ptr.cam.zoom;
        ptr.panLast = null;
      }
    },
    opts,
  );

  canvas.addEventListener(
    "pointermove",
    (e) => {
      if (!ptr.pointers.has(e.pointerId)) return;
      e.preventDefault();
      ptr.pointers.set(e.pointerId, local(e));

      if (ptr.pointers.size === 2) {
        const pts = [...ptr.pointers.values()];
        const dist = Math.hypot(pts[0]!.x - pts[1]!.x, pts[0]!.y - pts[1]!.y);
        if (ptr.pinchDist > 8 && dist > 8) {
          const next = clamp(ptr.cam.zoom * (dist / ptr.pinchDist), ZOOM_MIN, ZOOM_MAX);
          ptr.cam.zoom = next;
          ptr.cam.zoomTarget = next;
          ptr.pinchDist = dist;
        }
        ptr.moved = true;
        return;
      }

      const pos = local(e);
      if (ptr.downPos && Math.hypot(pos.x - ptr.downPos.x, pos.y - ptr.downPos.y) > 10) {
        ptr.holdBlocked = true;
      }
      if (ptr.downPos && Math.hypot(pos.x - ptr.downPos.x, pos.y - ptr.downPos.y) > 16) {
        ptr.moved = true;
      }

      const state = getState();
      hooks.onHoverHex?.(pickHex(canvas, pos.x, pos.y, ptr.cam));
      if (ptr.hold && ptr.dragKind !== "none" && ptr.dragId) {
        ptr.dragWorld = screenToWorld(pos.x, pos.y, canvas, ptr.cam);
        return;
      }

      if (ptr.moved && ptr.panLast && ptr.dragKind === "none") {
        const dx = pos.x - ptr.panLast.x;
        const dy = pos.y - ptr.panLast.y;
        ptr.cam.x -= dx / ptr.cam.zoom;
        ptr.cam.y -= dy / ptr.cam.zoom;
        ptr.panLast = pos;
      } else {
        ptr.panLast = pos;
      }
      void state;
    },
    opts,
  );

  const end = (e: PointerEvent) => {
    if (!ptr.pointers.has(e.pointerId)) return;
    e.preventDefault();
    const pos = local(e);
    ptr.pointers.delete(e.pointerId);

    if (ptr.pointers.size < 2) ptr.pinchDist = 0;

    if (ptr.pointers.size === 0) {
      const state = getState();
      if (ptr.dragKind !== "none" && ptr.dragId) {
        const hex = pickHex(canvas, pos.x, pos.y, ptr.cam);
        const tile = hex ? state.tiles.get(`${hex.q},${hex.r}`) : undefined;
        const targetId = tile?.structureId ?? null;
        if (ptr.dragKind === "wire") hooks.onRerouteWire(ptr.dragId, ptr.dragEnd, targetId);
        else hooks.onReroutePipe(ptr.dragId, ptr.dragEnd, targetId);
      } else if (!ptr.moved && ptr.hold && ptr.downPos && state.mode === "wire") {
        const wireHit = pickWire(canvas, pos.x, pos.y);
        const pipeHit = pickPipe(canvas, pos.x, pos.y);
        if (wireHit) hooks.onDeleteLink?.("wire", wireHit.wireId);
        else if (pipeHit) hooks.onDeleteLink?.("pipe", pipeHit.pipeId);
      } else if (!ptr.moved && !ptr.hold && ptr.downPos) {
        const hex = pickHex(canvas, pos.x, pos.y, ptr.cam);
        const wireHit = pickWire(canvas, pos.x, pos.y);
        const pipeHit = pickPipe(canvas, pos.x, pos.y);
        if (hex) hooks.onTapHex(hex, screenToWorld(pos.x, pos.y, canvas, ptr.cam), wireHit, pipeHit);
        else hooks.onTapEmpty?.();
      }
      ptr.panLast = null;
      ptr.downPos = null;
      ptr.hold = false;
      ptr.holdBlocked = false;
      ptr.infoFired = false;
      ptr.dragKind = "none";
      ptr.dragId = null;
      ptr.dragWorld = null;
    }
  };

  canvas.addEventListener("pointerup", end, opts);
  canvas.addEventListener("pointercancel", end, opts);
  canvas.addEventListener("contextmenu", (e) => e.preventDefault());
  canvas.addEventListener("touchstart", (e) => e.preventDefault(), opts);
  canvas.addEventListener("touchmove", (e) => e.preventDefault(), opts);
  canvas.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      const factor = e.deltaY > 0 ? 0.92 : 1.08;
      ptr.cam.zoomTarget = clamp((ptr.cam.zoomTarget || ptr.cam.zoom) * factor, ZOOM_MIN, ZOOM_MAX);
    },
    opts,
  );
}

export function tickHold(
  ptr: PointerState,
  canvas: HTMLCanvasElement,
  state: GameState,
  dt: number,
  onLongPressStructure?: (structureId: string) => void,
  onLongPressTerrain?: (q: number, r: number) => void,
): void {
  if (!ptr.downPos || ptr.moved || ptr.holdBlocked || ptr.pointers.size !== 1 || ptr.hold) return;
  ptr.holdTimer += dt;
  const heldMs = performance.now() - ptr.downAt;
  const hex = pickHex(canvas, ptr.downPos.x, ptr.downPos.y, ptr.cam);
  const tile = hex ? state.tiles.get(`${hex.q},${hex.r}`) : undefined;
  if (tile?.structureId) {
    if (heldMs < 400 || ptr.infoFired) return;
    ptr.hold = true;
    ptr.infoFired = true;
    onLongPressStructure?.(tile.structureId);
    return;
  }
  if (tile && (state.mode === "inspect" || state.mode === "build") && heldMs >= 400 && !ptr.infoFired) {
    const w = screenToWorld(ptr.downPos.x, ptr.downPos.y, canvas, ptr.cam);
    const wire = hitWire(state, w.x, w.y, WIRE_HIT_RADIUS / ptr.cam.zoom);
    const pipe = hitPipe(state, w.x, w.y, PIPE_HIT_RADIUS / ptr.cam.zoom);
    if (!wire && !pipe) {
      ptr.hold = true;
      ptr.infoFired = true;
      onLongPressTerrain?.(tile.q, tile.r);
      return;
    }
  }
  if (heldMs < 280) return;
  const w = screenToWorld(ptr.downPos.x, ptr.downPos.y, canvas, ptr.cam);
  if (state.mode === "wire") {
    const wire = hitWire(state, w.x, w.y, WIRE_HIT_RADIUS / ptr.cam.zoom);
    const pipe = hitPipe(state, w.x, w.y, PIPE_HIT_RADIUS / ptr.cam.zoom);
    if (wire || pipe) ptr.hold = true;
    return;
  }
  ptr.hold = true;
  if (state.mode === "inspect") {
    const hit = hitWire(state, w.x, w.y, WIRE_HIT_RADIUS / ptr.cam.zoom);
    if (hit) {
      ptr.dragKind = "wire";
      ptr.dragId = hit.wireId;
      ptr.dragEnd = hit.end;
      ptr.dragWorld = w;
      return;
    }
  }
  if (state.mode === "pipe" || state.mode === "inspect") {
    const hit = hitPipe(state, w.x, w.y, PIPE_HIT_RADIUS / ptr.cam.zoom);
    if (hit) {
      ptr.dragKind = "pipe";
      ptr.dragId = hit.pipeId;
      ptr.dragEnd = hit.end;
      ptr.dragWorld = w;
    }
  }
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}
