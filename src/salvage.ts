import { bankIron } from "./economy";
import { hexToPixel, pixelToHex, uid } from "./hex";
import type { Enemy, EnemyKind, GameState, SalvageDrop, SalvageSize } from "./types";

/** Brief fly-in before the visual absorb finishes. Iron is already banked. */
export const SALVAGE_ABSORB_T = 0.48;

const credited = new WeakSet<SalvageDrop>();

function dropPlan(kind: EnemyKind): { size: SalvageSize; amounts: number[] } {
  if (kind === "boss") return { size: "shower", amounts: [24, 20, 18, 16, 16, 14, 14, 12, 12, 10] };
  if (kind === "brute" || kind === "gunship") return { size: "core", amounts: [18] };
  if (kind === "shield" || kind === "interceptor") return { size: "core", amounts: [13] };
  if (kind === "splitter" || kind === "carrier") return { size: "core", amounts: [9] };
  if (kind === "leech" || kind === "disruptor") return { size: "scrap", amounts: [6] };
  if (kind === "flanker") return { size: "scrap", amounts: [5] };
  if (kind === "shard" || kind === "drone") return { size: "scrap", amounts: [3] };
  return { size: "scrap", amounts: [4] };
}

function burst(state: GameState, x: number, y: number, color: string, n: number): void {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2;
    const sp = 36 + Math.random() * 70;
    state.particles.push({
      x,
      y,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp,
      life: 0.28 + Math.random() * 0.22,
      maxLife: 0.5,
      size: 1.4 + Math.random() * 1.8,
      color,
      kind: "spark",
    });
  }
}

function showIronGain(state: GameState, drop: SalvageDrop): void {
  state.floats.push({
    x: drop.x,
    y: drop.y - 8,
    text: `+${drop.amount}`,
    life: 1.25,
    color: "#ffe7a8",
    icon: "iron",
  });
  burst(state, drop.x, drop.y, "#f6d48a", drop.size === "shower" ? 14 : drop.size === "core" ? 10 : 7);
  burst(state, drop.x, drop.y, "#f8fafc", 4);
}

function creditDrop(state: GameState, drop: SalvageDrop): void {
  if (credited.has(drop)) return;
  credited.add(drop);
  bankIron(state, drop.amount);
  showIronGain(state, drop);
}

export function spawnEnemySalvage(state: GameState, enemy: Enemy): void {
  if (!Array.isArray(state.drops)) state.drops = [];
  const plan = dropPlan(enemy.kind);
  const hex = pixelToHex(enemy.x, enemy.y);
  const center = hexToPixel(hex.q, hex.r);
  plan.amounts.forEach((amount, i) => {
    const spread = plan.amounts.length > 1 ? 11 : 0;
    const a = (i / Math.max(1, plan.amounts.length)) * Math.PI * 2 + 0.4;
    const drop: SalvageDrop = {
      id: uid("fe"),
      q: hex.q,
      r: hex.r,
      x: center.x + Math.cos(a) * spread,
      y: center.y + Math.sin(a) * spread,
      amount,
      size: plan.size,
      age: 0,
    };
    state.drops.push(drop);
    creditDrop(state, drop);
  });
  if (!Array.isArray(state.sfx)) state.sfx = [];
  state.sfx.push("pickup");
}

export function tickSalvage(state: GameState, dt: number): void {
  if (!Array.isArray(state.drops)) state.drops = [];
  const remain: SalvageDrop[] = [];
  for (const drop of state.drops) {
    drop.age += dt;
    if (!credited.has(drop)) creditDrop(state, drop);
    if (drop.age < SALVAGE_ABSORB_T) remain.push(drop);
  }
  state.drops = remain;
}

/** Salvage auto-banks; drops are never tap targets. */
export function hitSalvage(_state: GameState, _x: number, _y: number, _radius?: number): SalvageDrop | null {
  return null;
}

/** Salvage auto-banks; hex taps never pick up iron. */
export function salvageOnHex(_state: GameState, _q: number, _r: number): SalvageDrop | null {
  return null;
}

export function collectSalvage(state: GameState, drop: SalvageDrop): void {
  const i = state.drops.findIndex((item) => item.id === drop.id);
  if (i < 0) return;
  creditDrop(state, drop);
  state.drops.splice(i, 1);
}

export function tryCollectSalvage(
  _state: GameState,
  _hex: { q: number; r: number },
  _world?: { x: number; y: number },
): boolean {
  return false;
}
