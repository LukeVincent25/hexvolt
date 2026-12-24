/**
 * Turret combat for HexVolt.
 *
 * Range conversion (render should call turretRange):
 *   rangePx = effectiveRange(s) * HEX_SIZE * Math.sqrt(3)
 * One hex of attack range equals the center-to-center neighbor distance.
 */
import { effectiveDamage, effectiveRange, getDef } from "./buildings";
import { addHqCharge, HQ_BOSS_BOUNTY_KJ } from "./hqProgress";
import { diveFlightHeight, flightHeight, groundHeight } from "./flight";
import { hqDiveAmountLive } from "./enemies";
import { muzzleWorld } from "./muzzle";
import { spawnEnemySalvage } from "./salvage";
import { dist, hexKey, hexToPixel, pixelToHex, uid } from "./hex";
import { canArmSupercharge, hasCapacitorBacking } from "./power";
import { SPECIAL_NAMES } from "./powerHud";
import { effectScale } from "./upgrades";
import {
  HEX_SIZE,
  TIER_DMG_MULT,
  type Enemy,
  type GameState,
  type Particle,
  type Projectile,
  type Structure,
  type StructureDef,
  type StructureKind,
} from "./types";

/** Pixel length of one hex step: HEX_SIZE * sqrt(3). */
const HEX_PX = HEX_SIZE * Math.sqrt(3);

interface BarrelShot {
  x: number;
  y: number;
  h: number;
}

let barrelShot: BarrelShot | null = null;

function tileElevation(state: GameState, x: number, y: number): number | undefined {
  const hex = pixelToHex(x, y);
  return state.tiles.get(hexKey(hex.q, hex.r))?.elevation;
}

function hqElevation(state: GameState): number | undefined {
  return state.tiles.get(hexKey(0, 0))?.elevation;
}

function enemyFlightY(state: GameState, enemy: Enemy): number {
  return diveFlightHeight(
    tileElevation(state, enemy.x, enemy.y),
    state.time,
    enemy.x * 0.05,
    hqDiveAmountLive(enemy),
    hqElevation(state),
  );
}

function flightAt(state: GameState, x: number, y: number): number {
  return flightHeight(tileElevation(state, x, y), state.time, x * 0.05);
}

function armBarrel(state: GameState, s: Structure): void {
  const muzzle = muzzleWorld(s.id);
  if (muzzle) {
    barrelShot = { x: muzzle.x, y: muzzle.z, h: muzzle.y };
    return;
  }
  const pix = hexToPixel(s.q, s.r);
  const tile = state.tiles.get(hexKey(s.q, s.r));
  barrelShot = { x: pix.x, y: pix.y, h: groundHeight(tile?.elevation) + 16 };
}

function disarmBarrel(): void {
  barrelShot = null;
}

function shotOrigin(ox: number, oy: number): { x: number; y: number } {
  return barrelShot ? { x: barrelShot.x, y: barrelShot.y } : { x: ox, y: oy };
}

function stampBarrel(p: Projectile, state: GameState, target?: Enemy | null): void {
  if (!barrelShot) {
    if (p.h == null) p.h = flightAt(state, p.x, p.y);
    if (p.th == null) p.th = target ? enemyFlightY(state, target) : flightAt(state, p.tx, p.ty);
    return;
  }
  p.x = barrelShot.x;
  p.y = barrelShot.y;
  p.h = barrelShot.h;
  p.ox = barrelShot.x;
  p.oy = barrelShot.y;
  p.oh = barrelShot.h;
  p.th = target ? enemyFlightY(state, target) : flightAt(state, p.tx, p.ty);
}

function climbShot(state: GameState, p: Projectile, dt: number): void {
  if (p.h == null) p.h = barrelShot?.h ?? flightAt(state, p.x, p.y);
  const live = p.targetId ? state.enemies.find((e) => e.id === p.targetId && e.hp > 0) : undefined;
  if (live) p.th = enemyFlightY(state, live);
  const dest = p.th ?? p.h;
  const left = Math.hypot(p.tx - p.x, p.ty - p.y);
  const speed = Math.hypot(p.vx, p.vy) || 220;
  const u = Math.min(1, (speed * dt) / Math.max(10, left));
  p.h += (dest - p.h) * u;
}
const PARTICLE_CAP = 260;
const FIRE_HOLD = 0.07;
const HIT_FLASH = 0.16;
const POWER_GATE = 0.05;
const RECOIL_DECAY = 7.5;
const CHARGE_DECAY = 1.8;

const PULSE_SPEED = 300;
const GAUSS_SPEED = 420;
const MORTAR_SPEED = 148;
const CRYO_SPEED = 210;
const NAPALM_SPEED = 160;
const PULSE_HIT_R = 12;
const GAUSS_HIT_R = 11;
const CRYO_HIT_R = 13;

const TESLA_CHAIN_HEX = 1.35;
const TESLA_CHAIN_PX = TESLA_CHAIN_HEX * HEX_PX;
const ARC_LIFE = 0.11;
const RAIL_LIFE = 0.09;
const PRISM_LIFE = 0.045;
const RAIL_CHARGE_SEC = 0.52;
const PRISM_RAMP = 0.55;
const SPECIAL_CHARGE_SEC = 4.4;
const JUICE_GATE = 0.98;

const BRUTE_ARMOR = 0.7;
const BOSS_ARMOR = 0.52;
const PIERCE_ARMOR = 0.94;

const COLOR_PULSE = "#3ee8ff";
const COLOR_GAUSS = "#9af7ff";
const COLOR_TESLA = "#c084fc";
const COLOR_RAIL = "#ffe7a8";
const COLOR_MORTAR = "#fb923c";
const COLOR_NAPALM = "#ff6a2a";
const COLOR_CRYO = "#7dd3fc";
const COLOR_PRISM = "#f0abfc";
const COLOR_DEBRIS = "#e2e8f0";

const TURRET_KINDS: ReadonlySet<StructureKind> = new Set([
  "pulse",
  "tesla",
  "railgun",
  "mortar",
  "cryo",
  "prism",
  "emp",
  "flak",
  "missile",
]);

type ProjKind = Projectile["kind"];
type DmgSource = "pulse" | "gauss" | "tesla" | "rail" | "mortar" | "napalm" | "cryo" | "prism" | "emp" | "flak" | "missile";

interface BurnPatch {
  x: number;
  y: number;
  radius: number;
  dps: number;
  life: number;
}

interface PullWell {
  x: number;
  y: number;
  radius: number;
  life: number;
  strength: number;
}

interface MortarFlight {
  ox: number;
  oy: number;
  total: number;
  peak: number;
  well: boolean;
}

const burns: BurnPatch[] = [];
const wells: PullWell[] = [];
const mortarFlights = new Map<string, MortarFlight>();

const FALLBACK_DEF: Record<
  "pulse" | "tesla" | "railgun" | "mortar" | "cryo" | "prism" | "emp" | "flak" | "missile",
  Pick<StructureDef, "fireInterval" | "damage" | "splash" | "chain" | "isTurret">
> = {
  pulse: { fireInterval: 0.45, damage: 9, splash: 0, chain: 0, isTurret: true },
  tesla: { fireInterval: 0.7, damage: 7, splash: 0, chain: 1, isTurret: true },
  railgun: { fireInterval: 1.15, damage: 28, splash: 0, chain: 0, isTurret: true },
  mortar: { fireInterval: 1.35, damage: 16, splash: 1.15, chain: 0, isTurret: true },
  cryo: { fireInterval: 0.34, damage: 3.2, splash: 0, chain: 0, isTurret: true },
  prism: { fireInterval: 0.08, damage: 5.5, splash: 0, chain: 0, isTurret: true },
  emp: { fireInterval: 0.85, damage: 8, splash: 1.1, chain: 0, isTurret: true },
  flak: { fireInterval: 0.55, damage: 7, splash: 1.05, chain: 0, isTurret: true },
  missile: { fireInterval: 1.25, damage: 22, splash: 0.4, chain: 0, isTurret: true },
};

export function turretRange(s: Structure, state?: GameState): number {
  return effectiveRange(s, state) * HEX_SIZE * Math.sqrt(3);
}

export function updateCombat(state: GameState, dt: number): void {
  if (dt <= 0) return;
  decayCombatFx(state, dt);
  updateBurnsAndWells(state, dt);
  updateTurrets(state, dt);
  updateProjectiles(state, dt);
  capParticles(state);
}

function decayCombatFx(state: GameState, dt: number): void {
  for (const s of state.structures.values()) {
    ensureStructureFx(s);
    s.flash = Math.max(0, s.flash - dt);
    if (s.flash <= 0 && s.kind !== "prism") s.firing = false;
    s.recoil = Math.max(0, s.recoil - dt * RECOIL_DECAY);
    if (!TURRET_KINDS.has(s.kind)) continue;
    if (!s.powered || s.powerRatio <= POWER_GATE) {
      s.firing = false;
      s.charge = Math.max(0, s.charge - dt * CHARGE_DECAY);
    }
    if (s.overdriveT == null) s.overdriveT = 0;
    if (s.specialCharge == null) s.specialCharge = 0;
    if (s.overdriveT > 0) s.overdriveT = Math.max(0, s.overdriveT - dt);
    if ((s.empT ?? 0) > 0) s.empT = Math.max(0, s.empT - dt);
  }
  for (const e of state.enemies.slice()) {
    if (e.recoil == null) e.recoil = 0;
    if (e.shred == null) e.shred = 0;
    if (e.burn == null) e.burn = 0;
    if (e.melt == null) e.melt = 0;
    if (e.burn > 0 && e.hp > 0) {
      applyDamage(state, e, 4.2 * dt, "napalm", 0);
    }
  }
}

function ensureStructureFx(s: Structure): void {
  if (s.recoil == null) s.recoil = 0;
  if (s.charge == null) s.charge = 0;
  if (s.branch === undefined) s.branch = null;
  if (s.powerFill == null) s.powerFill = 0;
  if (s.specialCharge == null) s.specialCharge = 0;
  if (s.specialReadyT == null) s.specialReadyT = 0;
  if (s.overdriveT == null) s.overdriveT = 0;
  if (s.netSupplyW == null) s.netSupplyW = 0;
  if (s.netDemandW == null) s.netDemandW = 0;
  if (s.capacitorBacked == null) s.capacitorBacked = false;
}

function updateTurrets(state: GameState, dt: number): void {
  for (const s of state.structures.values()) {
    if (!TURRET_KINDS.has(s.kind) || s.hp <= 0) continue;
    ensureStructureFx(s);

    if (!s.powered || s.powerRatio <= POWER_GATE) {
      s.firing = false;
      if (s.kind === "prism") s.charge = Math.max(0, s.charge - dt * CHARGE_DECAY);
      continue;
    }

    const origin = hexToPixel(s.q, s.r);
    const rangePx = turretRange(s, state);
    const target = findTarget(state, origin.x, origin.y, rangePx);

    if (target) {
      s.angle = Math.atan2(target.y - origin.y, target.x - origin.x);
    }

    tickSpecialCharge(state, s, origin.x, origin.y, rangePx, dt, target);

    if (s.kind === "cryo") {
      armBarrel(state, s);
      tickCryo(state, s, origin.x, origin.y, rangePx, dt, target);
      disarmBarrel();
      continue;
    }
    if (s.kind === "prism") {
      armBarrel(state, s);
      tickPrism(state, s, origin.x, origin.y, rangePx, dt, target);
      disarmBarrel();
      continue;
    }
    if (s.kind === "railgun") {
      armBarrel(state, s);
      tickRailgun(state, s, origin.x, origin.y, rangePx, dt, target);
      disarmBarrel();
      continue;
    }

    const haste = (s.overdriveT > 0 ? 3 : 1) * relayHaste(state, s);
    if (s.cooldown > 0) s.cooldown -= dt * Math.max(POWER_GATE, s.powerRatio) * haste;
    if (s.cooldown > 0 || !target) continue;

    armBarrel(state, s);
    fireTurret(state, s, target, origin.x, origin.y);
    disarmBarrel();
    s.cooldown = fireInterval(s) / haste;
    markFired(s);
    if (s.overdriveT > 0) {
      armBarrel(state, s);
      spawnTracer(state, "pulse", origin.x, origin.y, target.x, target.y, 0.12, "#fef08a", target.id);
      disarmBarrel();
    }
  }
}

function fullyJuiced(s: Structure): boolean {
  return s.powered && s.powerRatio >= JUICE_GATE && (s.powerFill ?? 0) >= JUICE_GATE;
}

function tickSpecialCharge(
  state: GameState,
  s: Structure,
  ox: number,
  oy: number,
  rangePx: number,
  dt: number,
  target: Enemy | null,
): void {
  if (state.phase === "victory" || state.phase === "defeat") return;
  if (!fullyJuiced(s) || !canArmSupercharge(state, s)) {
    s.specialCharge = Math.max(0, (s.specialCharge ?? 0) - dt * 0.12);
    s.specialReadyT = 0;
    return;
  }
  s.specialCharge = Math.min(1, (s.specialCharge ?? 0) + dt / SPECIAL_CHARGE_SEC);
  if (s.specialCharge < 1) {
    s.specialReadyT = 0;
    return;
  }
  s.specialReadyT = (s.specialReadyT ?? 0) + dt;
  if (!target || s.specialReadyT < 1.8) return;
  armBarrel(state, s);
  fireSpecial(state, s, ox, oy, rangePx, target);
  disarmBarrel();
  s.specialCharge = 0;
  s.specialReadyT = 0;
}

export function tryFireSpecial(state: GameState, id: string): string | null {
  const s = state.structures.get(id);
  if (!s || !TURRET_KINDS.has(s.kind)) return "No turret selected";
  if (state.phase !== "combat") return "Specials fire during waves";
  ensureStructureFx(s);
  if (!hasCapacitorBacking(state, s)) return "Needs a Capacitor on this grid";
  if ((s.specialCharge ?? 0) < 0.995) return "Special still charging";
  if (!s.powered || s.powerRatio <= POWER_GATE) {
    return s.kind === "railgun" || s.kind === "prism" || s.kind === "missile" ? "Needs Transformer" : "Turret unpowered";
  }
  const origin = hexToPixel(s.q, s.r);
  const rangePx = turretRange(s, state);
  const target = findTarget(state, origin.x, origin.y, rangePx);
  if (!target) return "No target in range";
  armBarrel(state, s);
  fireSpecial(state, s, origin.x, origin.y, rangePx, target);
  disarmBarrel();
  s.specialCharge = 0;
  s.specialReadyT = 0;
  return null;
}

function fireSpecial(
  state: GameState,
  s: Structure,
  ox: number,
  oy: number,
  rangePx: number,
  target: Enemy,
): void {
  const name = SPECIAL_NAMES[s.kind] ?? "Overcharge";
  spawnFloat(state, ox, oy - 22, name, "#fde68a");
  markFired(s, 1.35);
  if (!Array.isArray(state.sfx)) state.sfx = [];

  if (s.kind === "tesla") {
    state.sfx.push("emp");
    spawnRing(state, ox, oy, COLOR_TESLA, rangePx * 0.42);
    spawnRing(state, ox, oy, "#f5d0fe", rangePx * 0.28);
    addShake(state, 7.4);
    for (const e of state.enemies.slice()) {
      if (e.hp <= 0) continue;
      if (dist(ox, oy, e.x, e.y) > rangePx) continue;
      spawnJaggedArc(state, ox, oy, e.x, e.y, e.id);
      spawnSparks(state, e.x, e.y, COLOR_TESLA, 6);
      applyDamage(state, e, shotDamage(s, state) * 1.55, "tesla", Math.atan2(e.y - oy, e.x - ox));
      e.slow = Math.max(e.slow, 1.7);
    }
    return;
  }

  if (s.kind === "railgun") {
    state.sfx.push("hyperbeam");
    const ang = Math.atan2(target.y - oy, target.x - ox);
    s.angle = ang;
    const reach = rangePx * 1.35;
    const endX = ox + Math.cos(ang) * reach;
    const endY = oy + Math.sin(ang) * reach;
    spawnMuzzle(state, ox, oy, ang, "#fff7d6");
    spawnTracer(state, "rail", ox, oy, endX, endY, 0.12, "#fff4c2", target.id);
    spawnTracer(state, "gauss", ox, oy, endX, endY, 0.1, "#7af0ff", target.id);
    spawnBeamFleck(state, ox, oy, endX, endY, "#fff4c2");
    addShake(state, 14.5);
    const victims = enemiesOnLine(state, ox, oy, endX, endY, 28);
    if (victims.length === 0) victims.push(target);
    for (const e of victims) {
      applyDamage(state, e, shotDamage(s, state) * 2.35, "rail", ang);
      spawnSparks(state, e.x, e.y, "#fff4c2", 7);
    }
    return;
  }

  if (s.kind === "mortar") {
    state.sfx.push("cluster");
    addShake(state, 11.2);
    const nearby = nearestEnemies(state, ox, oy, rangePx, 3, "");
    const shots = nearby.length > 0 ? nearby : [target];
    while (shots.length < 3) shots.push(target);
    for (let i = 0; i < 3; i++) {
      const victim = shots[i] ?? target;
      spawnMortarShell(state, ox, oy, victim, shotDamage(s, state) * 1.15, 1.35, true, false);
      spawnRing(state, victim.x, victim.y, COLOR_MORTAR, 10);
    }
    return;
  }

  if (s.kind === "prism") {
    state.sfx.push("flare");
    addShake(state, 6.8);
    const victims = nearestEnemies(state, ox, oy, rangePx, 3, "");
    if (victims.length === 0) victims.push(target);
    for (const e of victims) {
      spawnTracer(state, "prism", ox, oy, e.x, e.y, 0.22, "#fdf4ff", e.id);
      spawnTracer(state, "prism", ox, oy, e.x, e.y, 0.18, COLOR_PRISM, e.id);
      spawnBeamFleck(state, ox, oy, e.x, e.y, "#f0abfc");
      applyDamage(state, e, shotDamage(s, state) * 2.1, "prism", Math.atan2(e.y - oy, e.x - ox));
    }
    spawnRing(state, ox, oy, "#fdf4ff", 16);
    return;
  }

  if (s.kind === "emp") {
    state.sfx.push("emp");
    addShake(state, 6.4);
    spawnRing(state, ox, oy, "#c084fc", rangePx * 0.4);
    spawnMuzzle(state, ox, oy, s.angle, "#c084fc");
    for (const e of state.enemies.slice()) {
      if (e.hp <= 0) continue;
      if (dist(ox, oy, e.x, e.y) > rangePx) continue;
      spawnJaggedArc(state, ox, oy, e.x, e.y, e.id);
      if (e.shield > 0) e.shield = Math.max(0, e.shield - shotDamage(s, state) * 2.2);
      e.slow = Math.max(e.slow, 1.8);
      applyDamage(state, e, shotDamage(s, state) * 1.4, "emp", Math.atan2(e.y - oy, e.x - ox));
    }
    return;
  }

  if (s.kind === "flak") {
    state.sfx.push("mortar");
    addShake(state, 7.2);
    const nearby = nearestEnemies(state, ox, oy, rangePx, 4, "");
    const shots = nearby.length > 0 ? nearby : [target];
    for (const victim of shots) fireFlak(state, s, ox, oy, victim, shotDamage(s, state) * 1.1);
    return;
  }

  if (s.kind === "missile") {
    state.sfx.push("rail");
    addShake(state, 8.4);
    const nearby = nearestEnemies(state, ox, oy, rangePx, 4, "");
    const shots = nearby.length > 0 ? nearby : [target];
    for (const victim of shots) {
      spawnHoming(state, "missile", ox, oy, victim, shotDamage(s, state) * 1.35, 320, "#fde68a", 0, 2.2);
    }
    return;
  }

  if (s.kind === "cryo") {
    state.sfx.push("freeze");
    addShake(state, 5.6);
    spawnRing(state, ox, oy, COLOR_CRYO, rangePx * 0.4);
    spawnRing(state, ox, oy, "#e0f2fe", rangePx * 0.26);
    spawnMuzzle(state, ox, oy, s.angle, COLOR_CRYO);
    for (const e of state.enemies.slice()) {
      if (e.hp <= 0) continue;
      if (dist(ox, oy, e.x, e.y) > rangePx) continue;
      spawnTracer(state, "cryo", ox, oy, e.x, e.y, 0.16, COLOR_CRYO, e.id);
      e.frozen = Math.max(e.frozen ?? 0, 2);
      e.slow = Math.max(e.slow, 2);
      applyDamage(state, e, shotDamage(s, state) * 1.2, "cryo", Math.atan2(e.y - oy, e.x - ox));
      spawnSparks(state, e.x, e.y, COLOR_CRYO, 5);
    }
    return;
  }

  state.sfx.push("storm");
  s.overdriveT = 1.35;
  addShake(state, 4.2);
  spawnRing(state, ox, oy, "#fef08a", 12);
  spawnSparks(state, ox, oy, COLOR_PULSE, 10);
}

function tickCryo(
  state: GameState,
  s: Structure,
  ox: number,
  oy: number,
  rangePx: number,
  dt: number,
  target: Enemy | null,
): void {
  const fx = effectScale(s.powerRatio);
  if (s.tier >= 1) {
    s.charge = (s.charge ?? 0) + dt * Math.max(POWER_GATE, s.powerRatio);
    if (s.charge >= 2.4) {
      s.charge = 0;
      const novaR = rangePx * (0.72 + 0.28 * fx);
      spawnRing(state, ox, oy, COLOR_CRYO, novaR * 0.42);
      spawnRing(state, ox, oy, "#e0f2fe", novaR * 0.26);
      for (const e of state.enemies.slice()) {
        if (e.hp <= 0) continue;
        if (dist(ox, oy, e.x, e.y) > novaR) continue;
        e.slow = Math.max(e.slow, 1.35 + 0.45 * fx);
        if (Boolean(s.branch) && s.tier >= 1 && s.branch === "a") e.frozen = Math.max(e.frozen ?? 0, 0.35 * fx);
        spawnSparks(state, e.x, e.y, COLOR_CRYO, 2);
      }
    }
  }

  if (Boolean(s.branch) && s.tier >= 1 && s.branch === "b") {
    const lock = pickPermafrostTarget(state, ox, oy, rangePx);
    if (lock) {
      lock.slow = Math.min(lock.slow > 0 && lock.slow <= 1 ? lock.slow : 1, 0.12 + (1 - fx) * 0.3);
      lock.frozen = Math.max(lock.frozen ?? 0, 0.18 * fx);
      s.angle = Math.atan2(lock.y - oy, lock.x - ox);
      spawnTracer(state, "cryo", ox, oy, lock.x, lock.y, 0.08, COLOR_CRYO, lock.id);
      s.firing = true;
    }
  }

  if (s.cooldown > 0) s.cooldown -= dt * Math.max(POWER_GATE, s.powerRatio) * relayHaste(state, s);
  if (!target) {
    if (!(Boolean(s.branch) && s.tier >= 1 && s.branch === "b" && s.firing)) s.firing = false;
    return;
  }

  s.firing = true;
  s.flash = Math.max(s.flash, 0.08);
  if (s.cooldown > 0) return;

  let damage = shotDamage(s, state);
  if (s.branch === "a" && (target.frozen > 0 || target.slow > 0)) damage *= 1.55 + 0.4 * fx;
  spawnCryoShard(state, ox, oy, target, damage, s.branch === "a");
  target.slow = Math.max(target.slow, 1.15 + 0.25 * fx);
  spawnMuzzle(state, ox, oy, s.angle, COLOR_CRYO);
  s.cooldown = fireInterval(s) / relayHaste(state, s);
  markFired(s, 0.55);
}

function pickPermafrostTarget(state: GameState, ox: number, oy: number, rangePx: number): Enemy | null {
  let best: Enemy | null = null;
  let bestScore = -1;
  for (const e of state.enemies) {
    if (e.hp <= 0) continue;
    if (dist(ox, oy, e.x, e.y) > rangePx) continue;
    const score =
      e.speed * 2 +
      e.maxHp * 0.04 +
      (e.kind === "boss" ? 40 : e.kind === "brute" || e.kind === "splitter" ? 18 : e.kind === "leech" ? 14 : 0);
    if (score > bestScore) {
      best = e;
      bestScore = score;
    }
  }
  return best;
}

function tickPrism(
  state: GameState,
  s: Structure,
  ox: number,
  oy: number,
  rangePx: number,
  dt: number,
  target: Enemy | null,
): void {
  if (!target) {
    s.firing = false;
    s.charge = Math.max(0, s.charge - dt * CHARGE_DECAY);
    return;
  }

  const ramps = s.tier >= 1;
  const ramp = s.branch === "b" ? PRISM_RAMP * 1.55 : PRISM_RAMP;
  if (ramps) s.charge = Math.min(1, s.charge + dt * ramp * Math.max(POWER_GATE, s.powerRatio));
  else s.charge = Math.max(0.35, Math.min(0.45, s.charge + dt * 0.2));
  s.firing = true;
  s.flash = Math.max(s.flash, 0.06);
  s.recoil = Math.max(s.recoil, 0.22 + s.charge * 0.35);

  const targets = prismTargets(state, s, ox, oy, rangePx, target);
  const base = shotDamage(s, state);
  const rampMul = ramps ? prismRampMul(s) : 1;
  const dps = base * rampMul * (s.branch === "b" ? 1.12 : 1);
  const thickness = ramps ? 0.35 + s.charge * 1.15 : 0.28;

  for (const victim of targets) {
    const share = targets.length > 1 ? 0.62 : 1;
    let hit = dps * share * dt * Math.max(0.35, s.powerRatio);
    if (victim.kind === "brute" || victim.kind === "boss") hit *= 1.35;
    if (s.branch === "b") {
      victim.melt = Math.min(8, (victim.melt ?? 0) + dt * 3.4 * effectScale(s.powerRatio));
      hit *= 1 + s.charge * 0.85;
    }
    applyDamage(state, victim, hit, "prism", s.angle);
    spawnTracer(state, "prism", ox, oy, victim.x, victim.y, PRISM_LIFE, COLOR_PRISM, victim.id);
    const last = state.projectiles[state.projectiles.length - 1];
    if (last) last.arc = thickness;
    if (Math.random() < 0.45) spawnBeamFleck(state, ox, oy, victim.x, victim.y, COLOR_PRISM);
  }

  if (s.charge > 0.72 && Math.random() < dt * 4) addShake(state, 0.35);
}

function prismRampMul(s: Structure): number {
  const floor = s.branch === "b" ? 0.42 : 0.55;
  const ceil = s.branch === "b" ? 2.35 : 1.7;
  return floor + (ceil - floor) * s.charge;
}

function prismTargets(
  state: GameState,
  s: Structure,
  ox: number,
  oy: number,
  rangePx: number,
  primary: Enemy,
): Enemy[] {
  const out: Enemy[] = [primary];
  if (!(Boolean(s.branch) && s.tier >= 1 && s.branch === "a")) return out;
  const extrasWanted = effectScale(s.powerRatio) >= 0.55 ? 2 : 1;
  const extras = nearestEnemies(state, ox, oy, rangePx, 3, primary.id);
  for (const e of extras) {
    if (out.length >= 1 + extrasWanted) break;
    out.push(e);
  }
  return out;
}

function tickRailgun(
  state: GameState,
  s: Structure,
  ox: number,
  oy: number,
  rangePx: number,
  dt: number,
  target: Enemy | null,
): void {
  const haste = relayHaste(state, s);
  if (s.cooldown > 0) s.cooldown -= dt * Math.max(POWER_GATE, s.powerRatio) * haste;

  if (!target) {
    s.charge = Math.max(0, s.charge - dt * CHARGE_DECAY);
    s.firing = false;
    return;
  }

  if (s.cooldown > 0) {
    s.charge = Math.max(0, s.charge - dt * 0.4);
    return;
  }

  s.firing = true;
  s.flash = Math.max(s.flash, 0.05);
  const chargeRate = Math.max(POWER_GATE, s.powerRatio) * haste / RAIL_CHARGE_SEC;
  s.charge = Math.min(1, s.charge + dt * chargeRate);
  if (s.charge < 1) return;

  fireRailgun(state, s, target, ox, oy, rangePx);
  s.charge = 0;
  s.cooldown = fireInterval(s) / relayHaste(state, s);
  markFired(s, 1);
}

function fireTurret(
  state: GameState,
  s: Structure,
  target: Enemy,
  ox: number,
  oy: number,
): void {
  const damage = shotDamage(s, state);
  spawnMuzzle(state, ox, oy, s.angle, muzzleColor(s));

  switch (s.kind) {
    case "pulse":
      firePulse(state, s, ox, oy, target, damage);
      addShake(state, 0.7);
      break;
    case "tesla":
      fireTesla(state, s, target, damage, ox, oy);
      addShake(state, 1.15);
      break;
    case "mortar":
      fireMortar(state, s, ox, oy, target, damage);
      addShake(state, 6.2);
      break;
    case "emp":
      fireEmp(state, s, target, damage, ox, oy);
      addShake(state, 1.4);
      break;
    case "flak":
      fireFlak(state, s, ox, oy, target, damage);
      addShake(state, 2.2);
      break;
    case "missile":
      fireMissile(state, s, ox, oy, target, damage);
      addShake(state, 2.8);
      break;
    default:
      break;
  }
}

function relayHaste(state: GameState, turret: Structure): number {
  let haste = 1;
  for (const other of state.structures.values()) {
    if (other.kind !== "relay" || !other.powered || other.hp <= 0) continue;
    if (Math.max(Math.abs(other.q - turret.q), Math.abs(other.r - turret.r), Math.abs(other.q + other.r - turret.q - turret.r)) !== 1) continue;
    haste += other.tier >= 2 ? 0.42 : other.tier >= 1 ? 0.3 : 0.22;
  }
  return haste;
}

function fireEmp(state: GameState, s: Structure, target: Enemy, damage: number, ox: number, oy: number): void {
  const breaker = Boolean(s.branch) && s.tier >= 1 && s.branch === "b";
  const cage = Boolean(s.branch) && s.tier >= 1 && s.branch === "a";
  spawnJaggedArc(state, ox, oy, target.x, target.y, target.id);
  const hit = breaker ? damage * 1.35 : damage;
  applyDamage(state, target, hit, "emp", Math.atan2(target.y - oy, target.x - ox));
  if (target.shield > 0) target.shield = Math.max(0, target.shield - hit * (breaker ? 2.4 : 1.6));
  target.slow = Math.max(target.slow, cage ? 1.6 : 0.7);
  if (cage) {
    for (const other of nearestEnemies(state, target.x, target.y, HEX_PX * 1.35, 3, target.id)) {
      const held = barrelShot;
      barrelShot = null;
      spawnJaggedArc(state, target.x, target.y, other.x, other.y, other.id);
      barrelShot = held;
      applyDamage(state, other, damage * 0.55, "emp", Math.atan2(other.y - target.y, other.x - target.x));
      other.slow = Math.max(other.slow, 1.2);
    }
  }
  spawnRing(state, target.x, target.y, "#c084fc", 10);
}

function fireFlak(state: GameState, s: Structure, ox: number, oy: number, target: Enemy, damage: number): void {
  const shred = Boolean(s.branch) && s.tier >= 1 && s.branch === "a";
  const curtain = Boolean(s.branch) && s.tier >= 1 && s.branch === "b";
  spawnMortarShell(state, ox, oy, target, damage, curtain ? 1.45 : shred ? 1.05 : 1.15, false, false);
  const last = state.projectiles[state.projectiles.length - 1];
  if (last) {
    last.kind = "flak";
    last.color = "#fb923c";
    if (curtain) last.concussion = true;
  }
}

function fireMissile(state: GameState, s: Structure, ox: number, oy: number, target: Enemy, damage: number): void {
  const hunter = Boolean(s.branch) && s.tier >= 1 && s.branch === "a";
  const cluster = Boolean(s.branch) && s.tier >= 1 && s.branch === "b";
  const shots = cluster ? 3 : s.tier >= 1 ? 2 : 1;
  const split = shots === 1 ? damage : damage * (cluster ? 0.42 : 0.62);
  const victims = cluster ? nearestEnemies(state, ox, oy, turretRange(s, state), shots, "") : [target];
  while (victims.length < shots) victims.push(target);
  for (let i = 0; i < shots; i++) {
    const victim = victims[i] ?? target;
    spawnHoming(state, "missile", ox, oy, victim, split * (hunter ? 1.25 : 1), hunter ? 340 : 280, "#fde68a", 0, 2.1);
  }
}

function firePulse(
  state: GameState,
  s: Structure,
  ox: number,
  oy: number,
  target: Enemy,
  damage: number,
): void {
  const fx = effectScale(s.powerRatio);
  const gauss = Boolean(s.branch) && s.tier >= 1 && s.branch === "b";
  const gatling = Boolean(s.branch) && s.tier >= 1 && s.branch === "a";
  const twin = s.tier >= 1 && !gatling && !gauss;
  const kind: ProjKind = gauss ? "gauss" : "pulse";
  const color = gauss ? COLOR_GAUSS : COLOR_PULSE;
  const speed = gauss ? GAUSS_SPEED : PULSE_SPEED;
  const shots = gatling ? (fx >= 0.55 ? 4 : 2) : gauss ? (fx >= 0.55 ? 3 : 2) : twin ? 2 : 1;
  const split = shots === 1 ? damage : damage * (gatling ? 0.34 : gauss ? 0.42 : 0.58);
  const spread = gatling ? 0.06 : gauss ? 0.03 : twin ? 0.08 : 0;

  if (gauss) {
    const ang = Math.atan2(target.y - oy, target.x - ox);
    const reach = Math.min(turretRange(s, state), dist(ox, oy, target.x, target.y) + HEX_PX * 1.4);
    const endX = ox + Math.cos(ang) * reach;
    const endY = oy + Math.sin(ang) * reach;
    spawnTracer(state, "gauss", ox, oy, endX, endY, 0.14, COLOR_GAUSS, target.id);
    const victims = enemiesOnLine(state, ox, oy, endX, endY, 12);
    if (victims.length === 0) victims.push(target);
    for (let i = 0; i < victims.length; i++) {
      const e = victims[i]!;
      applyDamage(state, e, split * Math.max(0.55, 1 - i * 0.1), "gauss", ang);
      spawnSparks(state, e.x, e.y, COLOR_GAUSS, 4);
    }
    return;
  }

  for (let i = 0; i < shots; i++) {
    const offset = shots === 1 ? 0 : (i - (shots - 1) / 2) * spread;
    spawnHoming(state, kind, ox, oy, target, split, speed, color, offset, 1.5);
    const last = state.projectiles[state.projectiles.length - 1];
    if (!last) continue;
    if (twin || gatling) last.shred = Math.max(1, Math.round(1 + fx));
    if (gatling && fx >= 0.4) last.ricochet = true;
  }
}

function fireTesla(
  state: GameState,
  s: Structure,
  primary: Enemy,
  damage: number,
  ox: number,
  oy: number,
): void {
  const fx = effectScale(s.powerRatio);
  const jumps = teslaJumps(s, fx);
  const hit = new Set<string>();
  let fromX = ox;
  let fromY = oy;
  let current: Enemy | null = primary;
  let hops = 0;

  while (current) {
    hit.add(current.id);
    if (hops > 0) {
      const held = barrelShot;
      barrelShot = null;
      spawnJaggedArc(state, fromX, fromY, current.x, current.y, current.id);
      barrelShot = held;
    } else {
      spawnJaggedArc(state, fromX, fromY, current.x, current.y, current.id);
    }
    spawnSparks(state, current.x, current.y, COLOR_TESLA, 5);
    const falloff = Math.max(0.45, 1 - hops * 0.08);
    applyDamage(state, current, damage * falloff, "tesla", Math.atan2(current.y - fromY, current.x - fromX));
    if (s.tier >= 1) current.slow = Math.max(current.slow, 0.28 + 0.22 * fx);
    if (Boolean(s.branch) && s.tier >= 1 && s.branch === "b") current.slow = Math.max(current.slow, 1.15 + 0.4 * fx);
    if (Boolean(s.branch) && s.tier >= 1 && s.branch === "a") {
      burns.push({
        x: current.x,
        y: current.y,
        radius: HEX_PX * (0.55 + 0.25 * fx),
        dps: Math.max(2.2, damage * 0.22 * fx),
        life: 1.6 + 0.6 * fx,
      });
      spawnRing(state, current.x, current.y, COLOR_TESLA, 8);
    }
    fromX = current.x;
    fromY = current.y;
    hops += 1;
    if (hops > jumps) break;
    current = nearestUnhit(state, fromX, fromY, TESLA_CHAIN_PX, hit);
  }

  if (Boolean(s.branch) && s.tier >= 1 && s.branch === "b") {
    for (const other of state.structures.values()) {
      if (other.id === s.id || !getDef(other.kind).isTurret) continue;
      const op = hexToPixel(other.q, other.r);
      if (dist(ox, oy, op.x, op.y) > HEX_PX * 2.4) continue;
      if (!hasCapacitorBacking(state, other)) continue;
      other.specialCharge = Math.min(1, (other.specialCharge ?? 0) + 0.08 * fx);
    }
  }
}

function teslaJumps(s: Structure, fx: number): number {
  if (s.tier <= 0) return 1;
  if (s.tier === 1) return fx >= 0.5 ? 3 : 2;
  if (s.branch === "a") return fx >= 0.55 ? 4 : 3;
  return fx >= 0.5 ? 3 : 2;
}

function fireRailgun(
  state: GameState,
  s: Structure,
  target: Enemy,
  ox: number,
  oy: number,
  rangePx: number,
): void {
  const damage = shotDamage(s, state);
  const fx = effectScale(s.powerRatio);
  const pierce = s.tier >= 1;
  const ang = Math.atan2(target.y - oy, target.x - ox);
  s.angle = ang;
  const reach = pierce ? rangePx * 1.08 : Math.min(rangePx, dist(ox, oy, target.x, target.y) + HEX_PX * 0.2);
  const endX = ox + Math.cos(ang) * reach;
  const endY = oy + Math.sin(ang) * reach;
  const width = pierce ? 16 : 10;

  spawnMuzzle(state, ox, oy, ang, COLOR_RAIL);
  spawnTracer(state, pierce ? "gauss" : "rail", ox, oy, endX, endY, RAIL_LIFE, COLOR_RAIL, target.id);
  spawnBeamFleck(state, ox, oy, endX, endY, COLOR_RAIL);
  spawnSparks(state, target.x, target.y, COLOR_RAIL, 8);
  addShake(state, pierce ? 8.4 : 7.2);

  const victims = pierce ? enemiesOnLine(state, ox, oy, endX, endY, width) : [target];
  if (victims.length === 0) victims.push(target);

  for (let i = 0; i < victims.length; i++) {
    const e = victims[i]!;
    const hit = damage * Math.max(0.55, 1 - i * (pierce ? 0.08 : 0.18));
    applyDamage(state, e, hit, pierce ? "gauss" : "rail", ang);
    if (Boolean(s.branch) && s.tier >= 1 && s.branch === "b") {
      e.burn = Math.max(e.burn ?? 0, 2.2 * fx);
      spawnSparks(state, e.x, e.y, COLOR_NAPALM, 3);
    }
    spawnSparks(state, e.x, e.y, COLOR_RAIL, 4);
    if (e.kind === "boss") addShake(state, 9.5);
  }

  if (Boolean(s.branch) && s.tier >= 1 && s.branch === "a") {
    const pullR = HEX_PX * (1.15 + 0.35 * fx);
    for (const e of state.enemies) {
      if (e.hp <= 0) continue;
      const t = projectOnSegment(e.x, e.y, ox, oy, endX, endY);
      const px = ox + (endX - ox) * t;
      const py = oy + (endY - oy) * t;
      if (dist(e.x, e.y, px, py) > pullR) continue;
      pullEnemy(e, px, py, 0.18 * fx);
    }
    spawnRing(state, target.x, target.y, "#c4b5fd", 10);
  }
}

function fireMortar(
  state: GameState,
  s: Structure,
  ox: number,
  oy: number,
  target: Enemy,
  damage: number,
): void {
  const def = turretDef(s.kind);
  const splash = Math.max(0.7, def.splash || 1.15) * (s.branch === "b" ? 1.18 : 1);
  const napalm = Boolean(s.branch) && s.tier >= 1 && s.branch === "a";
  const well = false;
  spawnMortarShell(state, ox, oy, target, damage, splash, napalm, well);
  const last = state.projectiles[state.projectiles.length - 1];
  if (last) {
    last.cluster = s.tier >= 1;
    last.concussion = Boolean(s.branch) && s.tier >= 1 && s.branch === "b";
  }
}

function fireInterval(s: Structure): number {
  const def = turretDef(s.kind);
  let interval = def.fireInterval > 0 ? def.fireInterval : FALLBACK_DEF[turretKey(s.kind)].fireInterval;
  if (s.kind === "pulse" && Boolean(s.branch) && s.tier >= 1 && s.branch === "a") interval *= 0.48;
  if (s.kind === "pulse" && s.tier >= 1 && s.branch !== "a") interval *= 0.92;
  if (s.kind === "cryo" && s.branch === "b") interval *= 0.9;
  if (s.kind === "tesla" && Boolean(s.branch) && s.tier >= 1 && s.branch === "a") interval *= 1.08;
  return interval;
}

function shotDamage(s: Structure, state?: GameState): number {
  const live = effectiveDamage(s, state);
  if (Number.isFinite(live) && live > 0) return live;
  const def = turretDef(s.kind);
  const idx = Math.max(0, Math.min(TIER_DMG_MULT.length - 1, s.tier | 0));
  const base = def.damage > 0 ? def.damage : FALLBACK_DEF[turretKey(s.kind)].damage;
  return base * (TIER_DMG_MULT[idx] ?? 1);
}

function turretDef(kind: StructureKind): StructureDef {
  const d = getDef(kind) as StructureDef | undefined;
  if (d && d.isTurret) return d;
  const key = turretKey(kind);
  const fb = FALLBACK_DEF[key];
  return {
    kind,
    name: kind,
    short: kind,
    blurb: "",
    costIron: 0,
    costCrystal: 0,
    maxHp: 1,
    genW: 0,
    drawW: 0,
    fireDrawW: 0,
    wireRange: 0,
    pipeRange: 0,
    attackRange: 2.4,
    fireInterval: fb.fireInterval,
    damage: fb.damage,
    splash: fb.splash,
    chain: fb.chain,
    isGenerator: false,
    isTurret: true,
    isLoad: true,
    affinity: null,
    affinityMult: 1,
    branches: null,
  };
}

function turretKey(kind: StructureKind): keyof typeof FALLBACK_DEF {
  if (kind === "tesla" || kind === "railgun" || kind === "mortar" || kind === "cryo" || kind === "prism" || kind === "emp" || kind === "flak" || kind === "missile") {
    return kind;
  }
  return "pulse";
}

function markFired(s: Structure, recoil = 1): void {
  s.firing = true;
  s.flash = FIRE_HOLD;
  s.recoil = recoil;
}

function findTarget(state: GameState, ox: number, oy: number, rangePx: number): Enemy | null {
  let best: Enemy | null = null;
  let bestThreat = Infinity;
  let bestDist = Infinity;
  for (const e of state.enemies) {
    if (e.hp <= 0) continue;
    const d = dist(ox, oy, e.x, e.y);
    if (d > rangePx) continue;
    const threat = remainingThreat(e);
    if (threat < bestThreat - 1e-6 || (Math.abs(threat - bestThreat) <= 1e-6 && d < bestDist)) {
      best = e;
      bestThreat = threat;
      bestDist = d;
    }
  }
  return best;
}

/** Smaller = closer to HQ. Remaining path steps first, then pixel distance to HQ. */
function remainingThreat(e: Enemy): number {
  const remain = Math.max(0, e.path.length - e.pathIndex);
  const hq = hexToPixel(0, 0);
  return remain * 10000 + dist(e.x, e.y, hq.x, hq.y);
}

function nearestUnhit(
  state: GameState,
  x: number,
  y: number,
  rangePx: number,
  hit: Set<string>,
): Enemy | null {
  let best: Enemy | null = null;
  let bestD = rangePx;
  for (const e of state.enemies) {
    if (e.hp <= 0 || hit.has(e.id)) continue;
    const d = dist(x, y, e.x, e.y);
    if (d <= bestD) {
      best = e;
      bestD = d;
    }
  }
  return best;
}

function nearestEnemies(
  state: GameState,
  x: number,
  y: number,
  rangePx: number,
  limit: number,
  skipId: string,
): Enemy[] {
  const scored: { e: Enemy; d: number }[] = [];
  for (const e of state.enemies) {
    if (e.hp <= 0 || e.id === skipId) continue;
    const d = dist(x, y, e.x, e.y);
    if (d <= rangePx) scored.push({ e, d });
  }
  scored.sort((a, b) => a.d - b.d);
  return scored.slice(0, limit).map((s) => s.e);
}

function enemiesOnLine(
  state: GameState,
  ax: number,
  ay: number,
  bx: number,
  by: number,
  width: number,
): Enemy[] {
  const hits: { e: Enemy; t: number }[] = [];
  for (const e of state.enemies) {
    if (e.hp <= 0) continue;
    const t = projectOnSegment(e.x, e.y, ax, ay, bx, by);
    const px = ax + (bx - ax) * t;
    const py = ay + (by - ay) * t;
    if (dist(e.x, e.y, px, py) <= width) hits.push({ e, t });
  }
  hits.sort((a, b) => a.t - b.t);
  return hits.map((h) => h.e);
}

function projectOnSegment(
  px: number,
  py: number,
  ax: number,
  ay: number,
  bx: number,
  by: number,
): number {
  const vx = bx - ax;
  const vy = by - ay;
  const len2 = vx * vx + vy * vy;
  if (len2 <= 1e-6) return 0;
  return Math.max(0, Math.min(1, ((px - ax) * vx + (py - ay) * vy) / len2));
}

function spawnHoming(
  state: GameState,
  kind: ProjKind,
  ox: number,
  oy: number,
  target: Enemy,
  damage: number,
  speed: number,
  color: string,
  angleJitter: number,
  life: number,
): void {
  const origin = shotOrigin(ox, oy);
  const ang = Math.atan2(target.y - origin.y, target.x - origin.x) + angleJitter;
  const shot: Projectile = {
    id: uid(kind),
    kind,
    x: origin.x,
    y: origin.y,
    tx: target.x,
    ty: target.y,
    vx: Math.cos(ang) * speed,
    vy: Math.sin(ang) * speed,
    damage,
    splash: 0,
    life,
    targetId: target.id,
    color,
    arc: 0,
  };
  stampBarrel(shot, state, target);
  state.projectiles.push(shot);
}

function spawnCryoShard(
  state: GameState,
  ox: number,
  oy: number,
  target: Enemy,
  damage: number,
  shatter: boolean,
): void {
  spawnHoming(state, "cryo", ox, oy, target, damage, CRYO_SPEED, COLOR_CRYO, 0, 1.4);
  const last = state.projectiles[state.projectiles.length - 1];
  if (last && shatter) last.splash = 0.35;
}

function spawnMortarShell(
  state: GameState,
  ox: number,
  oy: number,
  target: Enemy,
  damage: number,
  splash: number,
  napalm: boolean,
  well: boolean,
): void {
  const origin = shotOrigin(ox, oy);
  const dx = target.x - origin.x;
  const dy = target.y - origin.y;
  const len = Math.hypot(dx, dy) || 1;
  const speed = napalm ? NAPALM_SPEED : MORTAR_SPEED;
  const travel = len / speed;
  const kind: ProjKind = napalm ? "napalm" : "mortar";
  const id = uid(kind);
  const peak = 36 + Math.min(42, len * 0.18);
  mortarFlights.set(id, { ox: origin.x, oy: origin.y, total: len, peak, well });
  const shot: Projectile = {
    id,
    kind,
    x: origin.x,
    y: origin.y,
    tx: target.x,
    ty: target.y,
    vx: (dx / len) * speed,
    vy: (dy / len) * speed,
    damage,
    splash,
    life: travel + 0.4,
    targetId: target.id,
    color: napalm ? COLOR_NAPALM : COLOR_MORTAR,
    arc: 0,
  };
  stampBarrel(shot, state, target);
  state.projectiles.push(shot);
}

function spawnTracer(
  state: GameState,
  kind: ProjKind,
  x: number,
  y: number,
  tx: number,
  ty: number,
  life: number,
  color: string,
  targetId: string | null,
): void {
  const origin = shotOrigin(x, y);
  const shot: Projectile = {
    id: uid(kind),
    kind,
    x: origin.x,
    y: origin.y,
    tx,
    ty,
    vx: 0,
    vy: 0,
    damage: 0,
    splash: 0,
    life,
    targetId,
    color,
    arc: 0,
  };
  const victim = targetId ? state.enemies.find((e) => e.id === targetId) : undefined;
  stampBarrel(shot, state, victim ?? null);
  if (!victim) shot.th = flightAt(state, tx, ty);
  state.projectiles.push(shot);
}

function spawnJaggedArc(
  state: GameState,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  targetId: string,
): void {
  const segs = 5;
  const dx = x1 - x0;
  const dy = y1 - y0;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const origin = shotOrigin(x0, y0);
  const startH = barrelShot?.h ?? flightAt(state, origin.x, origin.y);
  const victim = state.enemies.find((e) => e.id === targetId);
  const endH = victim ? enemyFlightY(state, victim) : flightAt(state, x1, y1);
  let px = origin.x;
  let py = origin.y;
  const held = barrelShot;
  barrelShot = null;
  for (let i = 1; i <= segs; i++) {
    const t = i / segs;
    const jitter = i === segs ? 0 : (Math.random() - 0.5) * 16;
    const qx = origin.x + (x1 - origin.x) * t + nx * jitter;
    const qy = origin.y + (y1 - origin.y) * t + ny * jitter;
    spawnTracer(state, "arc", px, py, qx, qy, ARC_LIFE, COLOR_TESLA, targetId);
    const last = state.projectiles[state.projectiles.length - 1];
    if (last) {
      last.h = startH + (endH - startH) * ((i - 1) / segs);
      last.th = startH + (endH - startH) * t;
    }
    px = qx;
    py = qy;
  }
  barrelShot = held;
}

function updateProjectiles(state: GameState, dt: number): void {
  const keep: Projectile[] = [];
  for (const p of state.projectiles) {
    if (p.arc == null) p.arc = 0;
    if (p.kind === "rail" || p.kind === "arc" || p.kind === "prism" || (p.kind === "gauss" && p.damage <= 0)) {
      p.life -= dt;
      if (p.life > 0) keep.push(p);
      continue;
    }
    if (p.kind === "pulse" || p.kind === "gauss") {
      if (stepHoming(state, p, dt, p.kind === "gauss" ? GAUSS_SPEED : PULSE_SPEED, p.kind === "gauss" ? GAUSS_HIT_R : PULSE_HIT_R)) {
        climbShot(state, p, dt);
        keep.push(p);
      }
      continue;
    }
    if (p.kind === "cryo") {
      if (stepCryo(state, p, dt)) {
        climbShot(state, p, dt);
        keep.push(p);
      }
      continue;
    }
    if (p.kind === "mortar" || p.kind === "napalm" || p.kind === "flak") {
      if (stepMortar(state, p, dt)) {
        climbShot(state, p, dt);
        keep.push(p);
      }
      continue;
    }
    if (p.kind === "missile" || p.kind === "emp") {
      if (stepHoming(state, p, dt, p.kind === "missile" ? 300 : 260, 13)) {
        climbShot(state, p, dt);
        keep.push(p);
      }
      continue;
    }
    keep.push(p);
  }
  state.projectiles = keep;
}

function stepHoming(
  state: GameState,
  p: Projectile,
  dt: number,
  speed: number,
  hitR: number,
): boolean {
  const live = enemyById(state, p.targetId);
  if (live) {
    p.tx = live.x;
    p.ty = live.y;
  }
  aimAt(p, p.tx, p.ty, speed);
  p.x += p.vx * dt;
  p.y += p.vy * dt;
  p.life -= dt;

  const victim =
    live && dist(p.x, p.y, live.x, live.y) <= hitR ? live : nearestEnemy(state, p.x, p.y, hitR);
  if (victim) {
    const source: DmgSource = p.kind === "gauss" ? "gauss" : p.kind === "missile" ? "missile" : p.kind === "emp" ? "emp" : "pulse";
    applyDamage(state, victim, p.damage, source, Math.atan2(p.vy, p.vx));
    if (p.shred) victim.shred = Math.min(8, (victim.shred ?? 0) + p.shred);
    spawnSparks(state, victim.x, victim.y, p.color, 5);
    addShake(state, p.kind === "gauss" ? 1.1 : 0.45);
    if (p.ricochet) {
      const bounce = nearestUnhit(state, victim.x, victim.y, HEX_PX * 1.6, new Set([victim.id]));
      if (bounce) {
        spawnHoming(state, "pulse", victim.x, victim.y, bounce, p.damage * 0.55, PULSE_SPEED, p.color, 0, 1.1);
        const next = state.projectiles[state.projectiles.length - 1];
        if (next) next.shred = p.shred;
      }
    }
    return false;
  }
  if (p.life <= 0) {
    spawnSparks(state, p.x, p.y, p.color, 3);
    return false;
  }
  return true;
}

function stepCryo(state: GameState, p: Projectile, dt: number): boolean {
  const live = enemyById(state, p.targetId);
  if (live) {
    p.tx = live.x;
    p.ty = live.y;
  }
  aimAt(p, p.tx, p.ty, CRYO_SPEED);
  p.x += p.vx * dt;
  p.y += p.vy * dt;
  p.life -= dt;

  const victim =
    live && dist(p.x, p.y, live.x, live.y) <= CRYO_HIT_R ? live : nearestEnemy(state, p.x, p.y, CRYO_HIT_R);
  if (victim) {
    let dmg = p.damage;
    if (p.splash > 0 && victim.slow > 0) dmg *= 1.12;
    applyDamage(state, victim, dmg, "cryo", Math.atan2(p.vy, p.vx));
    victim.slow = Math.max(victim.slow, 1.5);
    if (p.splash > 0) victim.frozen = Math.max(victim.frozen ?? 0, 0.45);
    spawnSparks(state, victim.x, victim.y, COLOR_CRYO, 4);
    spawnRing(state, victim.x, victim.y, COLOR_CRYO, 5);
    return false;
  }
  if (p.life <= 0) return false;
  return true;
}

function stepMortar(state: GameState, p: Projectile, dt: number): boolean {
  const remaining = Math.hypot(p.tx - p.x, p.ty - p.y);
  const speed = p.kind === "napalm" ? NAPALM_SPEED : MORTAR_SPEED;
  p.life -= dt;
  const flight = mortarFlights.get(p.id);
  if (flight) {
    const left = dist(p.x, p.y, p.tx, p.ty);
    const u = Math.max(0, Math.min(1, 1 - left / Math.max(1, flight.total)));
    p.arc = flight.peak * 4 * u * (1 - u);
  } else {
    p.arc = Math.max(p.arc, 28);
  }

  if (remaining <= speed * dt + 4 || p.life <= 0) {
    p.x = p.tx;
    p.y = p.ty;
    p.arc = 0;
    detonateMortar(state, p);
    mortarFlights.delete(p.id);
    return false;
  }
  aimAt(p, p.tx, p.ty, speed);
  p.x += p.vx * dt;
  p.y += p.vy * dt;
  return true;
}

function detonateMortar(state: GameState, p: Projectile): void {
  const radiusPx = p.splash * HEX_PX;
  const napalm = p.kind === "napalm";
  const well = mortarFlights.get(p.id)?.well === true;
  spawnRing(state, p.x, p.y, p.color, napalm ? 10 : 8);
  spawnSparks(state, p.x, p.y, p.color, 12);
  spawnSmoke(state, p.x, p.y, napalm ? 6 : 5);
  spawnDebris(state, p.x, p.y, napalm ? COLOR_NAPALM : "#c4b5a0", 5);
  addShake(state, napalm ? 6.8 : 6.4);

  if (napalm) {
    burns.push({
      x: p.x,
      y: p.y,
      radius: radiusPx * 0.92,
      dps: Math.max(3.5, p.damage * 0.28),
      life: 2.4,
    });
  } else if (well) {
    wells.push({
      x: p.x,
      y: p.y,
      radius: radiusPx * 1.15,
      life: 0.55,
      strength: 86,
    });
  }

  const victims = state.enemies.filter((e) => e.hp > 0 && dist(p.x, p.y, e.x, e.y) <= radiusPx);
  for (const e of victims) {
    if (well) pullEnemy(e, p.x, p.y, 0.42);
    applyDamage(state, e, p.damage, napalm ? "napalm" : p.kind === "flak" ? "flak" : "mortar", Math.atan2(e.y - p.y, e.x - p.x));
    if (napalm) {
      e.slow = Math.max(e.slow, 2.1);
      e.burn = Math.max(e.burn ?? 0, 2.4);
    }
    if (p.concussion) {
      const ang = Math.atan2(e.y - p.y, e.x - p.x);
      e.x += Math.cos(ang) * 16;
      e.y += Math.sin(ang) * 16;
      e.slow = Math.max(e.slow, 1.8);
    }
    spawnSparks(state, e.x, e.y, p.color, 3);
    if (e.kind === "boss") addShake(state, 8);
  }

  if (p.cluster && !p.concussion) {
    for (let i = 0; i < 3; i++) {
      const a = (Math.PI * 2 * i) / 3 + 0.4;
      const bx = p.x + Math.cos(a) * HEX_PX * 0.42;
      const by = p.y + Math.sin(a) * HEX_PX * 0.42;
      spawnRing(state, bx, by, COLOR_MORTAR, 6);
      const bomblets = state.enemies.filter((e) => e.hp > 0 && dist(bx, by, e.x, e.y) <= HEX_PX * 0.55);
      for (const e of bomblets) {
        applyDamage(state, e, p.damage * 0.38, "mortar", a);
      }
    }
  }
}

function updateBurnsAndWells(state: GameState, dt: number): void {
  for (let i = burns.length - 1; i >= 0; i--) {
    const b = burns[i]!;
    b.life -= dt;
    if (b.life <= 0) {
      burns.splice(i, 1);
      continue;
    }
    if (Math.random() < dt * 8) spawnSmoke(state, b.x, b.y, 1);
    for (const e of state.enemies.slice()) {
      if (e.hp <= 0) continue;
      if (dist(b.x, b.y, e.x, e.y) > b.radius) continue;
      e.slow = Math.max(e.slow, 1.35);
      applyDamage(state, e, b.dps * dt, "napalm", 0);
    }
  }

  for (let i = wells.length - 1; i >= 0; i--) {
    const w = wells[i]!;
    w.life -= dt;
    if (w.life <= 0) {
      wells.splice(i, 1);
      continue;
    }
    spawnRing(state, w.x, w.y, "#c4b5fd", 7);
    for (const e of state.enemies) {
      if (e.hp <= 0) continue;
      const d = dist(w.x, w.y, e.x, e.y);
      if (d > w.radius || d < 1) continue;
      const pull = (w.strength * dt * (1 - d / w.radius)) / Math.max(18, d);
      e.x += (w.x - e.x) * pull;
      e.y += (w.y - e.y) * pull;
    }
  }
}

function pullEnemy(e: Enemy, x: number, y: number, amount: number): void {
  e.x += (x - e.x) * amount;
  e.y += (y - e.y) * amount;
}

function aimAt(p: Projectile, tx: number, ty: number, speed: number): void {
  const dx = tx - p.x;
  const dy = ty - p.y;
  const len = Math.hypot(dx, dy) || 1;
  p.vx = (dx / len) * speed;
  p.vy = (dy / len) * speed;
}

function enemyById(state: GameState, id: string | null): Enemy | undefined {
  if (!id) return undefined;
  return state.enemies.find((e) => e.id === id && e.hp > 0);
}

function nearestEnemy(state: GameState, x: number, y: number, rangePx: number): Enemy | undefined {
  let best: Enemy | undefined;
  let bestD = rangePx;
  for (const e of state.enemies) {
    if (e.hp <= 0) continue;
    const d = dist(x, y, e.x, e.y);
    if (d <= bestD) {
      best = e;
      bestD = d;
    }
  }
  return best;
}

function armorMul(enemy: Enemy, source: DmgSource): number {
  if ((enemy.melt ?? 0) >= 4) return 1;
  const pierce = source === "prism" || source === "gauss" || source === "rail";
  let mul = 1;
  if (enemy.kind === "brute" || enemy.kind === "splitter" || enemy.kind === "gunship") mul = pierce || source === "missile" ? PIERCE_ARMOR : BRUTE_ARMOR;
  else if (enemy.kind === "boss") mul = pierce || source === "missile" ? 0.9 : BOSS_ARMOR;
  if (enemy.kind === "flanker" && source === "cryo") mul *= 1.35;
  if ((enemy.kind === "swarmer" || enemy.kind === "shard" || enemy.kind === "drone") && (source === "pulse" || source === "mortar" || source === "napalm" || source === "flak")) {
    mul *= 1.25;
  }
  if ((enemy.kind === "shield" || enemy.kind === "interceptor") && source === "emp") mul *= 1.45;
  const shred = Math.max(0, enemy.shred ?? 0);
  if (shred > 0) mul = Math.min(1, mul + shred * 0.06);
  if ((enemy.melt ?? 0) > 0) mul = Math.min(1, mul + enemy.melt * 0.08);
  return mul;
}

/**
 * Armor, then shield, then hp. Prism/gauss/rail ignore more brute and boss armor.
 * HQ is never damaged here.
 */
function applyDamage(
  state: GameState,
  enemy: Enemy,
  raw: number,
  source: DmgSource,
  hitAngle: number,
): void {
  if (enemy.hp <= 0 || raw <= 0) return;
  let dmg = raw * armorMul(enemy, source);
  enemy.hitFlash = HIT_FLASH;
  enemy.recoil = Math.min(1.4, 0.55 + raw * 0.012);
  enemy.lastHit = source;
  const kick = 3.2 + Math.min(7, raw * 0.08);
  enemy.x += Math.cos(hitAngle) * kick * 0.15;
  enemy.y += Math.sin(hitAngle) * kick * 0.15;

  if (enemy.shield > 0) {
    const shieldMul = source === "tesla" || source === "emp" ? 2.5 : 1;
    const absorbed = Math.min(enemy.shield, dmg * shieldMul);
    enemy.shield -= absorbed;
    dmg -= absorbed / shieldMul;
    if (enemy.shield <= 0) {
      spawnRing(state, enemy.x, enemy.y, "#9ec4ff", 11);
      spawnSparks(state, enemy.x, enemy.y, "#dbeafe", 12);
      spawnFloat(state, enemy.x, enemy.y - 16, "SHIELD BREAK", "#93c5fd");
      if (!Array.isArray(state.sfx)) state.sfx = [];
      state.sfx.push("shatter");
    }
  }
  if (dmg > 0) enemy.hp -= dmg;
  if ((enemy.kind === "brute" || enemy.kind === "splitter" || enemy.kind === "gunship") && (source === "rail" || source === "prism" || source === "gauss" || source === "missile")) {
    enemy.shred = Math.min(8, (enemy.shred ?? 0) + 1.4);
    spawnSparks(state, enemy.x, enemy.y, "#fde68a", 5);
  }

  if (raw >= 1.2) {
    spawnFloat(
      state,
      enemy.x,
      enemy.y - 10,
      `${Math.max(1, Math.round(raw * armorMul(enemy, source)))}`,
      source === "cryo" ? COLOR_CRYO : "#f8fafc",
    );
  }

  if (enemy.kind === "boss" && raw >= 8) addShake(state, 3.6);
  if (enemy.hp <= 0) killEnemy(state, enemy);
}

function killEnemy(state: GameState, enemy: Enemy): void {
  const i = state.enemies.indexOf(enemy);
  if (i < 0) return;
  state.enemies.splice(i, 1);
  state.kills += 1;
  spawnFloat(state, enemy.x, enemy.y - 18, "KILL", "#fde68a");
  spawnSparks(state, enemy.x, enemy.y, "#f8fafc", 8);
  spawnRing(state, enemy.x, enemy.y, "#fde68a", enemy.kind === "boss" ? 14 : 8);
  spawnDebris(state, enemy.x, enemy.y, debrisColor(enemy), enemy.kind === "boss" ? 14 : enemy.kind === "brute" ? 9 : 6);
  spawnFlash(state, enemy.x, enemy.y, "#fff7d6");
  spawnEnemySalvage(state, enemy);
  if (enemy.kind === "boss") {
    addShake(state, 14);
    state.crystal += 8;
    addHqCharge(state, HQ_BOSS_BOUNTY_KJ[enemy.bossId ?? "titan"]);
    spawnFloat(state, enemy.x, enemy.y - 28, "+CORE BOUNTY", "#7af0ff");
    if (!Array.isArray(state.sfx)) state.sfx = [];
    state.sfx.push("boom");
  } else if (enemy.kind === "brute" || enemy.kind === "gunship") addShake(state, 2.4);

  if (enemy.kind === "splitter") {
    const aoe = enemy.lastHit === "mortar" || enemy.lastHit === "napalm" || enemy.lastHit === "tesla" || enemy.lastHit === "cryo" || enemy.lastHit === "flak";
    if (!aoe) spawnShards(state, enemy);
  }
  if (enemy.kind === "carrier") {
    const aoe = enemy.lastHit === "mortar" || enemy.lastHit === "napalm" || enemy.lastHit === "flak" || enemy.lastHit === "tesla";
    if (!aoe) spawnDrones(state, enemy);
  }

  const shatter = (enemy.frozen ?? 0) > 0 || (enemy.slow ?? 0) > 0;
  if (shatter) {
    for (const s of state.structures.values()) {
      if (s.kind !== "cryo" || !s.branch || s.tier < 1 || s.branch !== "a") continue;
      const origin = hexToPixel(s.q, s.r);
      if (dist(origin.x, origin.y, enemy.x, enemy.y) > turretRange(s, state) + HEX_PX) continue;
      spawnRing(state, enemy.x, enemy.y, COLOR_CRYO, 12);
      spawnSparks(state, enemy.x, enemy.y, COLOR_CRYO, 10);
      for (const other of state.enemies.slice()) {
        if (other.hp <= 0) continue;
        if (dist(enemy.x, enemy.y, other.x, other.y) > HEX_PX * 1.15) continue;
        applyDamage(state, other, 7 + (s.powerRatio ?? 0) * 5, "cryo", Math.atan2(other.y - enemy.y, other.x - enemy.x));
      }
      break;
    }
  }

  if ((enemy.melt ?? 0) >= 3) {
    spawnRing(state, enemy.x, enemy.y, COLOR_PRISM, 14);
    spawnSparks(state, enemy.x, enemy.y, "#fdf4ff", 12);
    addShake(state, 4.2);
    for (const other of state.enemies.slice()) {
      if (other.hp <= 0) continue;
      if (dist(enemy.x, enemy.y, other.x, other.y) > HEX_PX * 1.05) continue;
      applyDamage(state, other, 9, "prism", Math.atan2(other.y - enemy.y, other.x - enemy.x));
    }
  }
}

function debrisColor(enemy: Enemy): string {
  if (enemy.kind === "boss") return "#fda4af";
  if (enemy.kind === "brute") return "#c45a4a";
  if (enemy.kind === "shield") return "#6a8cff";
  if (enemy.kind === "flanker") return "#ff8a3d";
  if (enemy.kind === "leech") return "#c084fc";
  if (enemy.kind === "splitter" || enemy.kind === "shard") return "#67e8f9";
  if (enemy.kind === "drone") return "#fb7185";
  if (enemy.kind === "gunship") return "#f97316";
  if (enemy.kind === "interceptor") return "#60a5fa";
  if (enemy.kind === "carrier") return "#a78bfa";
  if (enemy.kind === "disruptor") return "#c084fc";
  return COLOR_DEBRIS;
}

function spawnDrones(state: GameState, parent: Enemy): void {
  for (let i = 0; i < 4; i++) {
    const a = (Math.PI * 2 * i) / 4;
    const hp = Math.max(8, Math.round(parent.maxHp * 0.16));
    state.enemies.push({
      id: uid("e"),
      kind: "drone",
      x: parent.x + Math.cos(a) * 10,
      y: parent.y + Math.sin(a) * 10,
      hp,
      maxHp: hp,
      shield: 0,
      maxShield: 0,
      speed: 70,
      path: parent.path.slice(),
      pathIndex: parent.pathIndex,
      hitFlash: 0,
      slow: 0,
      frozen: 0,
      recoil: 0,
      shred: 0,
      burn: 0,
      melt: 0,
      empT: 0,
      lastHit: "",
      bossId: null,
      abilityT: 0,
    });
  }
  spawnFloat(state, parent.x, parent.y - 20, "SPLIT", "#a78bfa");
}

function spawnShards(state: GameState, parent: Enemy): void {
  for (let i = 0; i < 3; i++) {
    const a = (Math.PI * 2 * i) / 3;
    const hp = Math.max(10, Math.round(parent.maxHp * 0.22));
    state.enemies.push({
      id: uid("e"),
      kind: "shard",
      x: parent.x + Math.cos(a) * 10,
      y: parent.y + Math.sin(a) * 10,
      hp,
      maxHp: hp,
      shield: 0,
      maxShield: 0,
      speed: 58,
      path: parent.path.slice(),
      pathIndex: parent.pathIndex,
      hitFlash: 0,
      slow: 0,
      frozen: 0,
      recoil: 0,
      shred: 0,
      burn: 0,
      melt: 0,
      empT: 0,
      lastHit: "",
      bossId: null,
      abilityT: 0,
    });
  }
  spawnFloat(state, parent.x, parent.y - 20, "SPLIT", "#67e8f9");
}

function addShake(state: GameState, amount: number): void {
  state.shake = Math.max(state.shake, amount);
}

function muzzleColor(s: Structure): string {
  if (s.kind === "tesla") return COLOR_TESLA;
  if (s.kind === "railgun") return COLOR_RAIL;
  if (s.kind === "mortar") return s.branch === "a" ? COLOR_NAPALM : COLOR_MORTAR;
  if (s.kind === "cryo") return COLOR_CRYO;
  if (s.kind === "prism") return COLOR_PRISM;
  if (s.kind === "pulse" && Boolean(s.branch) && s.tier >= 1 && s.branch === "b") return COLOR_GAUSS;
  if (s.kind === "emp") return "#c084fc";
  if (s.kind === "flak") return "#fb923c";
  if (s.kind === "missile") return "#fde68a";
  return COLOR_PULSE;
}

function spawnFloat(state: GameState, x: number, y: number, text: string, color: string): void {
  state.floats.push({ x, y, text, life: 0.85, color });
}

function spawnMuzzle(state: GameState, x: number, y: number, angle: number, color: string): void {
  const origin = shotOrigin(x, y);
  const mx = origin.x + Math.cos(angle) * 2;
  const my = origin.y + Math.sin(angle) * 2;
  const h = barrelShot?.h;
  spawnSparks(state, mx, my, color, 2, h);
  spawnFlash(state, mx, my, color, h);
}

function spawnSparks(state: GameState, x: number, y: number, color: string, n: number, h?: number): void {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2;
    const sp = 40 + Math.random() * 90;
    pushParticle(state, {
      x,
      y,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp,
      life: 0.08 + Math.random() * 0.08,
      maxLife: 0.16,
      size: 1.4 + Math.random() * 1.6,
      color,
      kind: "spark",
      z: 2 + Math.random() * 6,
      vz: 20 + Math.random() * 40,
      h,
    });
  }
}

function spawnSmoke(state: GameState, x: number, y: number, n = 4): void {
  for (let i = 0; i < n; i++) {
    pushParticle(state, {
      x: x + (Math.random() - 0.5) * 8,
      y: y + (Math.random() - 0.5) * 8,
      vx: (Math.random() - 0.5) * 18,
      vy: -12 - Math.random() * 16,
      life: 0.35 + Math.random() * 0.2,
      maxLife: 0.55,
      size: 3 + Math.random() * 3,
      color: "#94a3b8",
      kind: "smoke",
      z: 4 + Math.random() * 8,
      vz: 10 + Math.random() * 18,
    });
  }
}

function spawnRing(state: GameState, x: number, y: number, color: string, size = 6): void {
  pushParticle(state, {
    x,
    y,
    vx: 0,
    vy: 0,
    life: 0.16,
    maxLife: 0.16,
    size,
    color,
    kind: "ring",
    z: 0.4,
    vz: 0,
  });
}

function spawnFlash(state: GameState, x: number, y: number, color: string, h?: number): void {
  pushParticle(state, {
    x,
    y,
    vx: 0,
    vy: 0,
    life: 0.055,
    maxLife: 0.055,
    size: 6,
    color,
    kind: "flash",
    z: 6,
    vz: 0,
    h,
  });
}

function spawnDebris(state: GameState, x: number, y: number, color: string, n: number): void {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2;
    const sp = 30 + Math.random() * 110;
    pushParticle(state, {
      x,
      y,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp,
      life: 0.45 + Math.random() * 0.4,
      maxLife: 0.85,
      size: 1.8 + Math.random() * 2.6,
      color,
      kind: "debris",
      z: 3 + Math.random() * 10,
      vz: 50 + Math.random() * 90,
    });
  }
}

function spawnBeamFleck(
  state: GameState,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  color: string,
): void {
  const t = Math.random();
  pushParticle(state, {
    x: x0 + (x1 - x0) * t,
    y: y0 + (y1 - y0) * t,
    vx: (Math.random() - 0.5) * 20,
    vy: (Math.random() - 0.5) * 20,
    life: 0.07,
    maxLife: 0.07,
    size: 2.2,
    color,
    kind: "beam",
    z: 8,
    vz: 4,
  });
}

function pushParticle(state: GameState, p: Particle): void {
  if (state.particles.length >= PARTICLE_CAP) state.particles.shift();
  state.particles.push(p);
}

function capParticles(state: GameState): void {
  if (state.particles.length > PARTICLE_CAP) {
    state.particles.splice(0, state.particles.length - PARTICLE_CAP);
  }
}

export function forceKillAll(state: GameState): void {
  for (const enemy of state.enemies.slice()) {
    enemy.hp = 0;
    killEnemy(state, enemy);
  }
}
