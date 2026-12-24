import { drawWatts, genWatts, getDef } from "./buildings";
import { hexKey } from "./hex";
import { peakWatts, storeCapacity } from "./upgrades";
import { CAPACITOR_JOULES, type GameState, type Structure, type StructureKind, type Tile } from "./types";

export const SPECIAL_NAMES: Partial<Record<StructureKind, string>> = {
  tesla: "EMP Chain Nova",
  railgun: "Orbital Hyper-Beam",
  mortar: "Cluster Barrage",
  prism: "Solar Flare",
  pulse: "Bullet Storm",
  cryo: "Flash Freeze Pulse",
  emp: "Grid Blackout",
  flak: "Sky Sweep",
  missile: "Hunter Salvo",
};

export function peakDrawW(s: Structure): number {
  if (s.kind === "capacitor") return Math.max(storeCapacity(s), CAPACITOR_JOULES);
  const peak = peakWatts(s);
  if (peak > 0) return peak;
  return Math.max(getDef(s.kind).drawW, 1);
}

export function receivedPowerW(s: Structure): number {
  if (s.kind === "capacitor") return Math.max(0, s.storedJ);
  const peak = peakDrawW(s);
  const live = drawWatts(s);
  const need = Math.max(live, peak * 0.35);
  return Math.max(0, (s.powerFill ?? 0) * need);
}

export function showsPowerBar(s: Structure): boolean {
  const d = getDef(s.kind);
  return d.isLoad || s.kind === "capacitor" || d.isTurret;
}

export function generatorUtilization(
  state: GameState,
  s: Structure,
  tile: Tile,
): { pct: number; drawnW: number; maxW: number; overload: boolean; affinity: string } {
  const maxW = Math.max(1, genWatts(s, tile, state));
  const supply = Math.max(0, s.netSupplyW || state.grid.supplyW);
  const demand = Math.max(0, s.netDemandW || 0);
  const share = supply > 1e-6 ? maxW / supply : 1;
  const drawnW = demand * share;
  const overload = demand > supply + 1e-6 || state.grid.overload;
  const raw = (drawnW / maxW) * 100;
  const pct = overload ? Math.max(raw, (demand / Math.max(1, supply)) * 100) : Math.max(0, Math.min(100, raw));
  const d = getDef(s.kind);
  let affinity = `${Math.round(maxW)} W output`;
  if (s.kind === "hq") affinity = `HQ core · ${Math.round(maxW)} W · 1 turret`;
  else if (d.isGenerator) affinity = `${Math.round(maxW)} W · ${d.genW} W rated · 1 turret`;
  else if (d.affinity) affinity = `${d.blurb}`;
  return { pct, drawnW, maxW, overload, affinity };
}

export function structureTile(state: GameState, s: Structure): Tile | undefined {
  return state.tiles.get(hexKey(s.q, s.r));
}
