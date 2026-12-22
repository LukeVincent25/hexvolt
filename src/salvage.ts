import { hexToPixel, pixelToHex, uid } from "./hex";
import type { Enemy, EnemyKind, GameState, SalvageDrop, SalvageSize } from "./types";

const HIT_R = 36;

function dropPlan(kind: EnemyKind): { size: SalvageSize; amounts: number[] } {
  if (kind === "boss") return { size: "shower", amounts: [22, 18, 16, 16, 14, 14, 12, 12, 10, 10] };
  if (kind === "brute" || kind === "gunship") return { size: "core", amounts: [16] };
  if (kind === "shield" || kind === "interceptor") return { size: "core", amounts: [12] };
  if (kind === "splitter" || kind === "carrier") return { size: "core", amounts: [8] };
  if (kind === "leech" || kind === "disruptor") return { size: "scrap", amounts: [5] };
  if (kind === "flanker") return { size: "scrap", amounts: [4] };
  if (kind === "shard" || kind === "drone") return { size: "scrap", amounts: [2] };
  return { size: "scrap", amounts: [3] };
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
  });
}

export function tickSalvage(state: GameState, dt: number): void {
  if (!Array.isArray(state.drops)) state.drops = [];
  for (const drop of state.drops) drop.age += dt;
}

export function hitSalvage(state: GameState, x: number, y: number, radius = HIT_R): SalvageDrop | null {
  if (!Array.isArray(state.drops) || state.drops.length === 0) return null;
  let best: SalvageDrop | null = null;
  let bestD = radius;
  for (const drop of state.drops) {
    const d = Math.hypot(drop.x - x, drop.y - y);
    if (d <= bestD) {
      bestD = d;
      best = drop;
    }
  }
  return best;
}

export function salvageOnHex(state: GameState, q: number, r: number): SalvageDrop | null {
  if (!Array.isArray(state.drops)) return null;
  return state.drops.find((drop) => drop.q === q && drop.r === r) ?? null;
}

export function collectSalvage(state: GameState, drop: SalvageDrop): void {
  const i = state.drops.findIndex((item) => item.id === drop.id);
  if (i < 0) return;
  state.drops.splice(i, 1);
  state.iron += drop.amount;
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
  if (!Array.isArray(state.sfx)) state.sfx = [];
  state.sfx.push("pickup");
}

export function tryCollectSalvage(
  state: GameState,
  hex: { q: number; r: number },
  world?: { x: number; y: number },
): boolean {
  const center = hexToPixel(hex.q, hex.r);
  const drop =
    (world ? hitSalvage(state, world.x, world.y, HIT_R) : null) ??
    hitSalvage(state, center.x, center.y, 22) ??
    salvageOnHex(state, hex.q, hex.r);
  if (!drop) return false;
  collectSalvage(state, drop);
  return true;
}
