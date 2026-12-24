/** High-voltage tier: advanced loads need a Transformer step-up. */

import type { GameState, Structure, StructureKind, Wire } from "./types";

export const TRANSFORMER_DRAW_W = 22;
export const TRANSFORMER_HV_W = 1800;
export const HV_NEED_MSG = "Needs Transformer";

export function needsHighVoltage(kind: StructureKind | string): boolean {
  return kind === "railgun" || kind === "prism" || kind === "missile";
}

export function isTransformer(kind: StructureKind | string): boolean {
  return kind === "transformer";
}

export function isHvNode(kind: StructureKind | string): boolean {
  return needsHighVoltage(kind) || isTransformer(kind);
}

export function wireIsHighVoltage(state: GameState, wire: Wire): boolean {
  const a = state.structures.get(wire.a);
  const b = state.structures.get(wire.b);
  if (!a || !b) return false;
  if (needsHighVoltage(a.kind) || needsHighVoltage(b.kind)) return true;
  return isTransformer(a.kind) && isTransformer(b.kind);
}

export function voltageLinkError(a: Structure, b: Structure): string | null {
  const aHv = needsHighVoltage(a.kind);
  const bHv = needsHighVoltage(b.kind);
  if (!aHv && !bHv) return null;
  if (aHv && bHv) return null;
  if (aHv && isTransformer(b.kind)) return null;
  if (bHv && isTransformer(a.kind)) return null;
  return HV_NEED_MSG;
}

export function hvPowerHint(state: GameState, s: Structure): string | null {
  if (!needsHighVoltage(s.kind) || s.powered) return null;
  for (const w of state.wires) {
    if (w.a !== s.id && w.b !== s.id) continue;
    const otherId = w.a === s.id ? w.b : w.a;
    const other = state.structures.get(otherId);
    if (!other) continue;
    if (isTransformer(other.kind) && !other.powered) return "Transformer offline";
    if (isTransformer(other.kind) || needsHighVoltage(other.kind)) return "High voltage offline";
  }
  return "Needs Transformer · high voltage";
}
