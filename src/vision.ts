import { hexDist } from "./hex";
import type { GameState, Tile } from "./types";

/** Hexes within this distance of any owned hex are fully revealed. */
export const VISION_RADIUS = 2;

export function recomputeVision(state: GameState): void {
  const owned: Tile[] = [];
  for (const tile of state.tiles.values()) {
    tile.visible = false;
    if (tile.claimed) owned.push(tile);
  }
  const radars: { tile: Tile; radius: number }[] = [];
  for (const s of state.structures.values()) {
    if (s.kind !== "radar" || !s.powered || s.hp <= 0) continue;
    const tile = state.tiles.get(`${s.q},${s.r}`);
    if (!tile) continue;
    radars.push({ tile, radius: s.tier >= 2 ? 5 : s.tier >= 1 ? 4 : 3 });
  }
  for (const tile of state.tiles.values()) {
    for (const source of owned) {
      if (hexDist(tile, source) <= VISION_RADIUS) {
        tile.visible = true;
        tile.explored = true;
        break;
      }
    }
    if (tile.visible) continue;
    for (const radar of radars) {
      if (hexDist(tile, radar.tile) <= radar.radius) {
        tile.visible = true;
        tile.explored = true;
        break;
      }
    }
  }
}

export function isRevealed(tile: Tile | undefined | null): boolean {
  return Boolean(tile?.visible);
}

export function isExplored(tile: Tile | undefined | null): boolean {
  return Boolean(tile?.explored || tile?.visible);
}
