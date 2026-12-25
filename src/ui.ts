import { branchChoices, canPlace, getDef, needsBranch, sellValue, upgradeCost } from "./buildings";
import {
  HQ_TIER_ROMAN,
  UNLOCK_CARDS,
  chargeFill,
  formatKJ,
  kindUnlocked,
  nextHqThreshold,
  structureUpgradeNeed,
  wireUnlocked,
} from "./hqProgress";
import { beltConfigHint, isBeltKind } from "./conveyors";
import { hvPowerHint } from "./voltage";
import { storeCapacity, wattDelta } from "./upgrades";
import { buildInfoCard, enemyInfoCard, pipeInfoCard, placedInfoCard, terrainInfoCard, wireInfoCard, type InfoCardModel } from "./infoCards";
import { CURRENCY_SVG, costBits, currencyIcon, payNode } from "./currency";
import { FLIGHT_CLEARANCE } from "./flight";
import type { TerrainTrait } from "./terrainCards";
import { ENEMY_INTEL, bossName, upcomingWaveIndex } from "./enemyIntel";
import { waveIntel } from "./enemies";
import { generatorScore, isGeneratorKind, landmarkLabel, projectedWatts, spectrumCss, synergyBadges } from "./terrain";
import { SPECIAL_NAMES, generatorUtilization, peakDrawW, receivedPowerW, showsPowerBar, superchargeHudLabel, turretCapStatus } from "./powerHud";
import type { UiHandlers } from "./contracts";
import { claimCost, extractorLinked } from "./economy";
import { buildLocked, isClaimable } from "./game";
import { GENERATOR_WIRE_FULL, generatorHasFreeOut, isPowerGenerator, outgoingWireCount } from "./power";
import { latestSave, listSaves, saveLabel, SAVE_SLOTS, type SaveSlot } from "./save";
import { formatWatts, hexKey, hexToPixel, pixelToHex } from "./hex";
import { BUILD_ICONS } from "./icons";
import { collectOverlays, worldToScreen } from "./render";
import { inspectStats, statIcon, type StatSquare } from "./statSquares";
import { onThumbsReady, thumbUrl, warmThumbs } from "./thumbs";
import { isExplored } from "./vision";
import {
  WIRE_TIERS,
  tierAccentCss,
  type Biome,
  type Camera,
  type EnemyKind,
  type GameState,
  type Mode,
  type Structure,
  type StructureKind,
  type WireTier,
} from "./types";

const ONBOARD_KEY = "hexvolt-onboard";
type BuildCategory = "generators" | "utility" | "extractor" | "conveyors" | "turrets";
type LinkTool = "wire1" | "wire2" | "wire3" | "pipe";

const BUILD_CATEGORIES: { id: BuildCategory; label: string; short: string; icon: string; kinds: StructureKind[] }[] = [
  { id: "generators", label: "Generators", short: "Gen", icon: "catGenerators", kinds: ["waterMill", "windTurbine", "solarArray", "geothermal", "tidal", "fusion", "nuclear"] },
  { id: "utility", label: "Utility", short: "Util", icon: "catUtility", kinds: ["pylon", "capacitor", "transformer", "relay", "radar", "refinery", "beacon"] },
  { id: "extractor", label: "Extractor", short: "Mine", icon: "catExtractor", kinds: ["extractor"] },
  { id: "conveyors", label: "Conveyors", short: "Belt", icon: "catConveyors", kinds: ["conveyor", "merger"] },
  { id: "turrets", label: "Turrets", short: "Guns", icon: "catTurrets", kinds: ["pulse", "tesla", "mortar", "cryo", "emp", "flak", "railgun", "prism", "missile"] },
];

const BUILD_ORDER: StructureKind[] = BUILD_CATEGORIES.flatMap((c) => c.kinds);

function categoryOf(kind: StructureKind): BuildCategory {
  for (const cat of BUILD_CATEGORIES) {
    if (cat.kinds.includes(kind)) return cat.id;
  }
  return "generators";
}

const CHIP_NAME: Record<StructureKind, string> = {
  hq: "HQ",
  waterMill: "Mill",
  windTurbine: "Wind",
  solarArray: "Solar",
  fusion: "Fusion",
  geothermal: "Geo",
  tidal: "Tidal",
  nuclear: "Core",
  pylon: "Pylon",
  capacitor: "Cap",
  extractor: "Mine",
  relay: "Relay",
  radar: "Radar",
  refinery: "Refine",
  beacon: "Beacon",
  pulse: "Pulse",
  tesla: "Tesla",
  railgun: "Rail",
  mortar: "Mortar",
  cryo: "Cryo",
  prism: "Prism",
  emp: "EMP",
  flak: "Flak",
  missile: "Seeker",
  conveyor: "Belt",
  merger: "Merge",
  transformer: "Xfmr",
};

const ICONS: Record<string, string> = {
  inspect: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="6.2"/><path d="M16 16.5 20.2 20.7"/></svg>`,
  build: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 20h16"/><path d="M7 20V10l5-4 5 4v10"/><path d="M10 20v-5h4v5"/></svg>`,
  wire: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 12c3-6 5 6 8 0s5 6 8 0"/><circle cx="4" cy="12" r="1.4" fill="currentColor"/><circle cx="20" cy="12" r="1.4" fill="currentColor"/></svg>`,
  pipe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 8h7v8H4z"/><path d="M13 10h7v4h-7"/><path d="M11 12h2"/></svg>`,
  expand: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3.4 19.2 7.5v9L12 20.6 4.8 16.5v-9z"/><path d="M12 8.2v7.6M8.2 12h7.6"/></svg>`,
  upgrade: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 19V6"/><path d="M6.5 11.5 12 6l5.5 5.5"/></svg>`,
  ...BUILD_ICONS,
  sound: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 10v4h3.2L12 18V6L7.2 10H4z"/><path d="M15.2 9.2a4 4 0 0 1 0 5.6M17.6 7a7 7 0 0 1 0 10"/></svg>`,
  mute: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 10v4h3.2L12 18V6L7.2 10H4z"/><path d="m16 10 5 5M21 10l-5 5"/></svg>`,
  speed: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 12a7 7 0 1 0 2-4.9"/><path d="M5 5v4h4"/><path d="M12 12l3.2-2"/></svg>`,
  reroll: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 12a8 8 0 1 1-2.2-5.5"/><path d="M20 5v5h-5"/></svg>`,
  iron: CURRENCY_SVG.iron,
  crystal: CURRENCY_SVG.crystal,
  rare: CURRENCY_SVG.rare,
  more: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="6" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="18" cy="12" r="1.7"/></svg>`,
  close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6 6 18"/></svg>`,
  hq: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3 20 8v8l-8 5-8-5V8z"/><circle cx="12" cy="12" r="2.4"/></svg>`,
};

const MODES: { mode: Mode; label: string; aria: string }[] = [
  { mode: "build", label: "Build", aria: "Build" },
  { mode: "wire", label: "Wires", aria: "Wires" },
];

const ONBOARD = [
  { title: "Claim the frontier", body: "Tap a glowing frontier hex to preview the cost, then tap it again to claim it. Long-press any tile for details." },
  { title: "Power the guns", body: "Open Wires, tap a source, then tap a target. Each generator sends only 1 wire — branch with a Relay Pylon. Tap a wire to flip its flow." },
  { title: "Hold the HQ", body: "Waves launch when the countdown ends. You can keep building, wiring, and collecting iron during the fight." },
];

const DRAWER_MODES: Mode[] = ["build", "wire", "pipe"];

interface UiRefs {
  root: HTMLElement;
  iron: HTMLElement;
  crystal: HTMLElement;
  rare: HTMLElement;
  gridText: HTMLElement;
  waveTimer: HTMLElement;
  menuBtn: HTMLButtonElement;
  menu: HTMLElement;
  muteBtn: HTMLButtonElement;
  speedBtn: HTMLButtonElement;
  toast: HTMLElement;
  inspect: HTMLElement;
  inspectTitle: HTMLElement;
  inspectBadge: HTMLElement;
  inspectIcon: HTMLElement;
  inspectLine: HTMLElement;
  inspectMeta: HTMLElement;
  inspectChips: HTMLElement;
  inspectTiers: HTMLElement;
  inspectStats: HTMLElement;
  hpBox: HTMLElement;
  hpLabel: HTMLElement;
  hpFill: HTMLElement;
  powerBox: HTMLElement;
  powerLabel: HTMLElement;
  powerFill: HTMLElement;
  specialBox: HTMLElement;
  specialLabel: HTMLElement;
  specialFill: HTMLElement;
  utilBox: HTMLElement;
  utilLabel: HTMLElement;
  utilFill: HTMLElement;
  utilAffinity: HTMLElement;
  coreBox: HTMLElement;
  coreLabel: HTMLElement;
  coreFill: HTMLElement;
  coreRate: HTMLElement;
  coreUnlocks: HTMLElement;
  confirm: HTMLElement;
  confirmBtn: HTMLButtonElement;
  confirmCancel: HTMLButtonElement;
  confirmBadges: HTMLElement;
  confirmIcon: HTMLElement;
  confirmName: HTMLElement;
  intel: HTMLElement;
  intelWave: HTMLElement;
  intelChips: HTMLElement;
  bossBar: HTMLElement;
  bossName: HTMLElement;
  bossFill: HTMLElement;
  bossHp: HTMLElement;
  closeBtn: HTMLButtonElement;
  upgradeBtn: HTMLButtonElement;
  sellBtn: HTMLButtonElement;
  wireUpgradeBtn: HTMLButtonElement;
  deleteWireBtn: HTMLButtonElement;
  deletePipeBtn: HTMLButtonElement;
  expandBtn: HTMLButtonElement;
  pipeHqBtn: HTMLButtonElement;
  beltInBtn: HTMLButtonElement;
  beltIn2Btn: HTMLButtonElement;
  beltOutBtn: HTMLButtonElement;
  specialBtn: HTMLButtonElement;
  unlock: HTMLElement;
  unlockTitle: HTMLElement;
  unlockList: HTMLElement;
  unlockBtn: HTMLButtonElement;
  branchA: HTMLButtonElement;
  branchB: HTMLButtonElement;
  branchBox: HTMLElement;
  build: HTMLElement;
  wires: HTMLElement;
  linkPrompt: HTMLElement;
  wireChips: Map<WireTier, HTMLButtonElement>;
  pipeChip: HTMLButtonElement;
  chips: Map<StructureKind, HTMLButtonElement>;
  cats: Map<BuildCategory, HTMLButtonElement>;
  modes: Map<Mode, HTMLButtonElement>;
  onboard: HTMLElement;
  onboardStep: HTMLElement;
  onboardTitle: HTMLElement;
  onboardBody: HTMLElement;
  onboardNext: HTMLButtonElement;
  end: HTMLElement;
  endTitle: HTMLElement;
  endWaves: HTMLElement;
  endKills: HTMLElement;
  endBuilt: HTMLElement;
  floats: HTMLElement;
  info: HTMLElement;
  infoCard: HTMLElement;
  infoIcon: HTMLElement;
  infoTitle: HTMLElement;
  infoBadge: HTMLElement;
  infoTier: HTMLElement;
  infoStats: HTMLElement;
  infoLive: HTMLElement;
  infoBody: HTMLElement;
  infoExtras: HTMLElement;
  infoClose: HTMLButtonElement;
  statTip: HTMLElement;
  statTipCard: HTMLElement;
  statTipIcon: HTMLElement;
  statTipTitle: HTMLElement;
  statTipBody: HTMLElement;
  statTipClose: HTMLButtonElement;
  hqBar: HTMLElement;
  hqTrail: HTMLElement;
  hqFill: HTMLElement;
  hqHp: HTMLElement;
  hqWarn: HTMLElement;
  hqEnergy: HTMLElement;
  hqEnergyFill: HTMLElement;
  hqEnergyLabel: HTMLElement;
  hqVignette: HTMLElement;
}

let handlers: UiHandlers | null = null;
let refs: UiRefs | null = null;
let liveState: GameState | null = null;
let muted = false;
let onboardStep = 0;
let startView: "title" | "load" | "save" | null = "title";
let startRoot: HTMLElement | null = null;
let startTitle: HTMLElement | null = null;
let startSlots: HTMLElement | null = null;
let continueBtn: HTMLButtonElement | null = null;
let toastTimer = 0;
let lastToast = "";
let drawerOpen = false;
let inspectOpen = false;
let menuOpen = false;
let buildCategory: BuildCategory = "generators";
const floatNodes = new Map<string, HTMLElement>();
let infoOpen:
  | { kind: "build"; id: StructureKind }
  | { kind: "wire"; id: WireTier }
  | { kind: "pipe" }
  | { kind: "placed"; id: string }
  | { kind: "enemy"; id: EnemyKind }
  | { kind: "terrain"; q: number; r: number; trait: TerrainTrait }
  | null =
  null;
let lastHud = { hp: "", iron: "", crystal: "", rare: "", grid: "", wave: "" };
const liveStat = new WeakMap<HTMLElement, StatSquare>();
let lastHqHp = -1;
let hqTrailPct = 100;
let hqHitTimer = 0;

const HQ_DANGER_RATIO = 0.35;
const HQ_CRITICAL_RATIO = 0.2;
const HQ_MID_RATIO = 0.55;

function biomeLabel(b: Biome): string {
  if (b === "plains") return "Plains";
  if (b === "desert") return "Salt Flats";
  if (b === "stream") return "River";
  if (b === "highland") return "Mesa";
  if (b === "ridge") return "Canyon";
  return "HQ";
}

function formatClock(seconds: number): string {
  const total = Math.max(0, Math.ceil(seconds));
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

function chargeRatio(state: GameState, structureId: string): number | null {
  const s = state.structures.get(structureId);
  if (!s) return null;
  const def = getDef(s.kind);
  if (s.kind === "hq") return chargeFill(state);
  if (s.kind === "capacitor") {
    const cap = Math.max(1, storeCapacity(s));
    return Math.max(0, Math.min(1, s.storedJ / cap));
  }
  if (def.isTurret || def.isLoad || s.kind === "extractor") {
    return Math.max(0, Math.min(1, s.powerFill ?? 0));
  }
  return null;
}

function chipWatts(kind: StructureKind): number {
  const d = getDef(kind);
  if (d.isGenerator) return d.genW;
  const peak = d.drawW + d.fireDrawW;
  return peak > 0 ? peak : d.drawW;
}

function fillCost(node: HTMLElement, iron: number, crystal: number, rare = 0, prefix?: string): void {
  node.replaceChildren();
  if (prefix) node.append(document.createTextNode(prefix));
  node.append(payNode(costBits(iron, crystal, rare)));
}

function setText(node: HTMLElement, value: string): void {
  if (node.textContent !== value) node.textContent = value;
}

const CURRENCY_ICONS = {
  iron: CURRENCY_SVG.iron,
  crystal: CURRENCY_SVG.crystal,
  rare: CURRENCY_SVG.rare,
  bolt: CURRENCY_SVG.watts,
};

const currencyState = {
  iron: { shown: 168, pending: 0, lastFlush: 0 },
  crystal: { shown: 24, pending: 0, lastFlush: 0 },
  rare: { shown: 0, pending: 0, lastFlush: 0 },
};

function currencyPill(kind: "iron" | "crystal" | "rare", value: string): HTMLElement {
  const pill = el("span", `hv-cur hv-cur-${kind}`);
  const ico = el("span", "hv-cur-ico");
  ico.innerHTML = CURRENCY_ICONS[kind];
  const val = el("b", "hv-cur-val", value);
  pill.append(ico, val);
  return pill;
}

function spawnCurrencyDelta(pill: HTMLElement, delta: number): void {
  if (!delta) return;
  const kind = pill.classList.contains("hv-cur-crystal") ? "crystal" : pill.classList.contains("hv-cur-rare") ? "rare" : "iron";
  const node = el("span", `hv-cur-delta ${delta > 0 ? "is-gain" : "is-spend"}`);
  node.append(currencyIcon(kind), document.createTextNode(`${delta > 0 ? "+" : ""}${delta}`));
  const root = pill.closest(".hv-root") ?? document.body;
  const pillRect = pill.getBoundingClientRect();
  const rootRect = root.getBoundingClientRect();
  const hudBottom = pill.closest(".hv-hud")?.getBoundingClientRect().bottom ?? pillRect.bottom;
  node.style.left = `${pillRect.left - rootRect.left + pillRect.width / 2}px`;
  node.style.top = `${hudBottom - rootRect.top + 4}px`;
  root.append(node);
  window.setTimeout(() => node.remove(), 1900);
  pill.classList.remove(delta > 0 ? "is-gain" : "is-spend");
  void pill.offsetWidth;
  pill.classList.add(delta > 0 ? "is-gain" : "is-spend");
}

function syncCurrency(pill: HTMLElement, value: number, kind: "iron" | "crystal" | "rare"): void {
  const slot = currencyState[kind];
  const val = pill.querySelector(".hv-cur-val");
  if (val && val.textContent !== String(value) && slot.shown === value) {
    /* keep displayed value until batch flush */
  }
  if (slot.shown === value && slot.pending === 0) {
    if (val) val.textContent = String(value);
    return;
  }
  const delta = value - slot.shown - slot.pending;
  if (delta === 0) {
    if (val) val.textContent = String(slot.shown);
    return;
  }
  const now = performance.now();
  if (delta > 0 && delta < 4) {
    slot.pending += delta;
    if (now - slot.lastFlush < 700) {
      if (val) val.textContent = String(slot.shown);
      return;
    }
    const batched = slot.pending;
    slot.shown += batched;
    slot.pending = 0;
    slot.lastFlush = now;
    if (val) val.textContent = String(slot.shown);
    spawnCurrencyDelta(pill, batched);
    return;
  }
  if (slot.pending) {
    slot.shown += slot.pending;
    spawnCurrencyDelta(pill, slot.pending);
    slot.pending = 0;
  }
  const jump = value - slot.shown;
  slot.shown = value;
  slot.lastFlush = now;
  if (val) val.textContent = String(value);
  if (jump) spawnCurrencyDelta(pill, jump);
}

function fillBranchCard(card: HTMLButtonElement, pending: Structure, branch: "a" | "b", locked: boolean): void {
  const choices = branchChoices(pending.kind);
  const choice = choices?.[branch === "a" ? 0 : 1];
  const cost = upgradeCost(pending);
  const key = `${pending.kind}:${branch}`;
  card.disabled = locked || Boolean(pending.branch);
  card.classList.toggle("is-locked", Boolean(pending.branch && pending.branch !== branch));
  card.classList.toggle("is-active", pending.branch === branch);
  const stamp = `${key}:${pending.tier}:${pending.branch ?? ""}`;
  if (card.dataset.key === stamp) return;
  card.dataset.key = stamp;
  const thumb = thumbNode(`${pending.kind}:${branch}`, pending.kind);
  const name = el("strong", undefined, choice?.name ?? (branch === "a" ? "Path A" : "Path B"));
  const effect = el("span", "hv-branch-effect", choice?.effect ?? "");
  const delta = el("span", "hv-branch-delta");
  delta.append(payNode({ watts: Math.abs(wattDelta(pending, branch)), prefix: wattDelta(pending, branch) > 0 ? "+" : wattDelta(pending, branch) < 0 ? "−" : "" }));
  const price = el("span", "hv-branch-cost");
  if (!pending.branch && cost) price.append(payNode(costBits(cost.iron, cost.crystal, cost.rare ?? 0)));
  const stateLabel = pending.branch === branch ? "Active" : pending.branch ? "Locked" : branch === "a" ? "Path A" : "Path B";
  card.replaceChildren(thumb, el("span", "hv-branch-kicker", stateLabel), name, effect, delta, price);
}

function flashText(node: HTMLElement, value: string, key: keyof typeof lastHud): void {
  if (lastHud[key] === value) {
    setText(node, value);
    return;
  }
  const changed = lastHud[key] !== "";
  lastHud[key] = value;
  setText(node, value);
  if (!changed) return;
  node.classList.remove("is-pop");
  void node.offsetWidth;
  node.classList.add("is-pop");
}

function hapticPop(): void {
  try {
    navigator.vibrate?.(12);
  } catch {
    /* no haptics */
  }
}

function fillInfoCard(model: InfoCardModel): void {
  if (!refs) return;
  refs.infoIcon.innerHTML = ICONS[model.icon] ?? "";
  refs.infoIcon.className = `hv-info-ico hv-info-${model.categoryId}`;
  setText(refs.infoTitle, model.name);
  setText(refs.infoBadge, model.category);
  refs.infoBadge.className = `hv-badge hv-info-badge hv-info-${model.categoryId}`;
  if (model.tierLabel) {
    refs.infoTier.hidden = false;
    setText(refs.infoTier, model.tierLabel);
    refs.infoTier.className = `hv-info-tier ${model.tierClass ?? ""}`;
  } else {
    refs.infoTier.hidden = true;
  }
  syncStatGrid(refs.infoStats, model.stats);
  if (model.live) {
    refs.infoLive.hidden = false;
    setText(refs.infoLive, model.live);
  } else {
    refs.infoLive.hidden = true;
  }
  setText(refs.infoBody, model.body);
  refs.infoExtras.replaceChildren(
    ...model.extras.map((line) => {
      const p = el("p", "hv-info-extra", line);
      return p;
    }),
  );
  refs.infoCard.className = `hv-info-card hv-glass hv-info-${model.categoryId}`;
}

function openInfo(model: InfoCardModel, next: typeof infoOpen): void {
  if (!refs) return;
  infoOpen = next;
  fillInfoCard(model);
  setClass(refs.info, "is-on", true);
  refs.infoCard.classList.remove("is-glitch");
  void refs.infoCard.offsetWidth;
  refs.infoCard.classList.add("is-glitch");
  hapticPop();
  handlers?.onInfoOpen?.();
}

export function closeInfoCard(): void {
  infoOpen = null;
  if (!refs) return;
  setClass(refs.info, "is-on", false);
  closeStatTip();
}

export function openPlacedInfo(state: GameState, structure: { id: string }): void {
  const live = state.structures.get(structure.id);
  if (!live) return;
  openInfo(placedInfoCard(state, live), { kind: "placed", id: live.id });
}

function refreshInfoCard(state: GameState): void {
  if (!infoOpen || !refs) return;
  if (infoOpen.kind === "placed") {
    const s = state.structures.get(infoOpen.id);
    if (!s) {
      closeInfoCard();
      return;
    }
    fillInfoCard(placedInfoCard(state, s));
    return;
  }
  if (infoOpen.kind === "terrain") {
    const tile = state.tiles.get(hexKey(infoOpen.q, infoOpen.r));
    if (!tile) {
      closeInfoCard();
      return;
    }
    fillInfoCard(terrainInfoCard(state, tile, infoOpen.trait));
  }
}

function closeStatTip(): void {
  if (!refs) return;
  setClass(refs.statTip, "is-on", false);
}

function openStatTip(stat: StatSquare): void {
  if (!refs) return;
  refs.statTipIcon.innerHTML = statIcon(stat.kind);
  refs.statTipIcon.className = `hv-stat-tip-ico hv-stat-${stat.kind}`;
  setText(refs.statTipTitle, stat.title);
  setText(refs.statTipBody, stat.body);
  refs.statTipCard.className = `hv-stat-tip-card hv-glass hv-stat-${stat.kind}`;
  setClass(refs.statTip, "is-on", true);
  hapticPop();
  handlers?.onInfoOpen?.();
}

function bindStatLongPress(node: HTMLElement, stat: StatSquare): void {
  let timer = 0;
  let startX = 0;
  let startY = 0;
  let held = false;
  let tracking = false;
  const clear = () => {
    tracking = false;
    window.clearTimeout(timer);
  };
  node.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    tracking = true;
    held = false;
    startX = e.clientX;
    startY = e.clientY;
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      if (!tracking) return;
      held = true;
      const live = liveStat.get(node) ?? stat;
      if (live.trait && liveState?.selectedHex) {
        openTerrainInfo(liveState, liveState.selectedHex.q, liveState.selectedHex.r, live.trait);
        return;
      }
      openStatTip(live);
    }, 380);
  });
  node.addEventListener("pointermove", (e) => {
    if (!tracking) return;
    if (Math.hypot(e.clientX - startX, e.clientY - startY) > 10) clear();
  });
  node.addEventListener("pointerup", (e) => {
    e.stopPropagation();
    clear();
  });
  node.addEventListener("pointercancel", clear);
  node.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    held = false;
  });
  node.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    e.stopPropagation();
  });
}

function syncStatGrid(container: HTMLElement, stats: StatSquare[]): void {
  const key = stats.map((s) => `${s.kind}:${s.label}`).join("|");
  const nodes = [...container.querySelectorAll<HTMLElement>(".hv-stat-sq")];
  const same = container.dataset.key === key && nodes.length === stats.length;
  if (!same) {
    container.dataset.key = key;
    container.dataset.count = String(stats.length);
    container.hidden = stats.length === 0;
    container.replaceChildren(
      ...stats.map((stat) => {
        const sq = el("button", `hv-stat-sq hv-stat-${stat.kind}`);
        sq.type = "button";
        sq.dataset.kind = stat.kind;
        sq.dataset.label = stat.label;
        sq.setAttribute("aria-label", `${stat.title}: ${stat.value}`);
        const ico = el("span", "hv-stat-ico");
        ico.innerHTML = statIcon(stat.kind);
        const value = el("b", "hv-stat-val");
        fillStatValue(value, stat);
        const label = el("span", "hv-stat-lab", stat.label);
        sq.append(ico, value, label);
        liveStat.set(sq, stat);
        bindStatLongPress(sq, stat);
        return sq;
      }),
    );
    return;
  }
  stats.forEach((stat, i) => {
    const sq = nodes[i];
    if (!sq) return;
    liveStat.set(sq, stat);
    const value = sq.querySelector(".hv-stat-val");
    if (value) fillStatValue(value as HTMLElement, stat);
    sq.setAttribute("aria-label", `${stat.title}: ${stat.value}`);
  });
}

function bindLongPress(node: HTMLElement, onHold: () => void, onTap: () => void): void {
  let timer = 0;
  let startX = 0;
  let startY = 0;
  let held = false;
  let tracking = false;
  let moved = false;
  const clear = () => {
    tracking = false;
    window.clearTimeout(timer);
  };
  node.addEventListener("pointerdown", (e) => {
    tracking = true;
    held = false;
    moved = false;
    startX = e.clientX;
    startY = e.clientY;
    try {
      node.setPointerCapture(e.pointerId);
    } catch {
      /* capture unsupported */
    }
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      if (!tracking || moved) return;
      held = true;
      onHold();
    }, 400);
  });
  node.addEventListener("pointermove", (e) => {
    if (!tracking) return;
    if (Math.hypot(e.clientX - startX, e.clientY - startY) > 10) {
      moved = true;
      clear();
    }
  });
  node.addEventListener("pointerup", clear);
  node.addEventListener("pointercancel", () => {
    moved = true;
    clear();
  });
  node.addEventListener("click", (e) => {
    if (held || moved) {
      e.preventDefault();
      e.stopPropagation();
      held = false;
      moved = false;
      return;
    }
    onTap();
  });
  node.addEventListener("contextmenu", (e) => e.preventDefault());
}

function setClass(node: HTMLElement, name: string, on: boolean): void {
  node.classList.toggle(name, on);
}

function dismissedOnboard(): boolean {
  try {
    return localStorage.getItem(ONBOARD_KEY) === "1";
  } catch {
    return false;
  }
}

function persistOnboard(): void {
  try {
    localStorage.setItem(ONBOARD_KEY, "1");
  } catch {
    /* private mode */
  }
}

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function icon(name: string): HTMLElement {
  const span = el("span", "hv-svg");
  span.innerHTML = ICONS[name] ?? "";
  span.setAttribute("aria-hidden", "true");
  return span;
}

function thumbNode(key: string, fallback: string): HTMLElement {
  const wrap = el("span", "hv-chip-thumb");
  wrap.dataset.thumb = key;
  const url = thumbUrl(key);
  if (url) {
    const img = document.createElement("img");
    img.src = url;
    img.alt = "";
    img.draggable = false;
    wrap.append(img);
  } else {
    wrap.append(icon(fallback));
  }
  return wrap;
}

function applyThumbs(): void {
  for (const node of document.querySelectorAll<HTMLElement>("[data-thumb]")) {
    const key = node.dataset.thumb;
    const url = key ? thumbUrl(key) : null;
    if (!url) continue;
    const img = document.createElement("img");
    img.src = url;
    img.alt = "";
    img.draggable = false;
    node.replaceChildren(img);
  }
}

function unlockThumbKey(cardKey: string, iconName: string): string {
  if (cardKey === "wire2" || cardKey === "wire3") return cardKey;
  if (cardKey === "upgrade2" || cardKey === "upgrade3" || cardKey === "hq4") return "hq";
  return iconName;
}

function btn(className: string, label: string): HTMLButtonElement {
  const b = el("button", className);
  b.type = "button";
  b.setAttribute("aria-label", label);
  return b;
}

function renderOnboard(): void {
  if (!refs) return;
  const show = onboardStep >= 1 && onboardStep <= 3 && !dismissedOnboard();
  setClass(refs.onboard, "is-on", show);
  if (!show) return;
  const step = ONBOARD[onboardStep - 1];
  if (!step) return;
  setText(refs.onboardStep, `Step ${onboardStep} / 3`);
  setText(refs.onboardTitle, step.title);
  setText(refs.onboardBody, step.body);
  refs.onboardNext.replaceChildren(document.createTextNode(onboardStep >= 3 ? "Done" : "Next"));
}

function dismissOnboard(): void {
  persistOnboard();
  onboardStep = 0;
  renderOnboard();
  handlers?.onDismissOnboard();
}

function setMenuOpen(on: boolean): void {
  menuOpen = on;
  if (!refs) return;
  setClass(refs.menu, "is-on", on);
  refs.menuBtn.setAttribute("aria-expanded", on ? "true" : "false");
}

export function collapseChrome(): void {
  drawerOpen = false;
  setMenuOpen(false);
}

export function openInspectPanel(): void {
  inspectOpen = true;
}

export function closeInspectPanel(): void {
  inspectOpen = false;
}

export function inspectPanelOpen(): boolean {
  return inspectOpen;
}

function selectedTerrain(): { state: GameState; tile: NonNullable<ReturnType<GameState["tiles"]["get"]>> } | null {
  if (!liveState) return null;
  const hex = liveState.selectedHex ?? liveState.pendingBuildHex;
  if (!hex) return null;
  const tile = liveState.tiles.get(hexKey(hex.q, hex.r));
  if (!tile) return null;
  return { state: liveState, tile };
}

export function openTerrainInfo(state: GameState, q: number, r: number, trait?: TerrainTrait): void {
  const tile = state.tiles.get(hexKey(q, r));
  if (!tile) return;
  state.selectedHex = { q, r };
  state.selectedStructureId = tile.structureId;
  if (state.mode !== "build") state.mode = "inspect";
  openInfo(terrainInfoCard(state, tile, trait), { kind: "terrain", q, r, trait: trait ?? "biome" });
}

function fillStatValue(value: HTMLElement, stat: StatSquare): void {
  if (stat.pay) {
    value.replaceChildren(payNode(stat.pay));
    return;
  }
  if (stat.kind === "power" && /\d/.test(stat.value) && !stat.value.includes("J")) {
    value.replaceChildren(currencyIcon("watts"), document.createTextNode(stat.value));
    return;
  }
  setText(value, stat.value);
}

function bindEnvHold(host: HTMLElement): void {
  let timer = 0;
  let startX = 0;
  let startY = 0;
  let held = false;
  let trait: TerrainTrait | undefined;
  const clear = () => window.clearTimeout(timer);
  host.addEventListener("pointerdown", (e) => {
    const chip = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-trait]");
    if (!chip || !host.contains(chip)) return;
    held = false;
    trait = chip.dataset.trait as TerrainTrait | undefined;
    startX = e.clientX;
    startY = e.clientY;
    clear();
    timer = window.setTimeout(() => {
      held = true;
      const picked = selectedTerrain();
      if (picked && trait) openTerrainInfo(picked.state, picked.tile.q, picked.tile.r, trait);
    }, 380);
  });
  host.addEventListener("pointermove", (e) => {
    if (Math.hypot(e.clientX - startX, e.clientY - startY) > 10) clear();
  });
  host.addEventListener("pointerup", clear);
  host.addEventListener("pointercancel", clear);
  host.addEventListener("click", (e) => {
    if (!held) return;
    e.preventDefault();
    e.stopPropagation();
    held = false;
  });
}

function hqTone(ratio: number): "ok" | "mid" | "danger" | "critical" {
  if (ratio <= HQ_CRITICAL_RATIO) return "critical";
  if (ratio <= HQ_DANGER_RATIO) return "danger";
  if (ratio <= HQ_MID_RATIO) return "mid";
  return "ok";
}

function syncHqBar(state: GameState): void {
  if (!refs) return;
  const maxHp = Math.max(1, state.hqMaxHp);
  const hp = Math.max(0, state.hqHp);
  const ratio = hp / maxHp;
  const pct = Math.max(0, Math.min(100, ratio * 100));
  const tone = hqTone(ratio);
  const ended = state.phase === "victory" || state.phase === "defeat";
  const danger = !ended && (tone === "danger" || tone === "critical");
  const critical = !ended && tone === "critical";

  refs.hqFill.style.width = `${pct}%`;
  refs.hqBar.setAttribute("aria-valuenow", String(Math.ceil(hp)));
  refs.hqBar.setAttribute("aria-valuemax", String(Math.ceil(maxHp)));
  refs.hqBar.dataset.tone = tone;
  setText(refs.hqHp, `${Math.ceil(hp)}`);
  setClass(refs.hqBar, "is-ok", tone === "ok");
  setClass(refs.hqBar, "is-mid", tone === "mid");
  setClass(refs.hqBar, "is-danger", danger);
  setClass(refs.hqBar, "is-critical", critical);
  setClass(refs.root, "is-hq-danger", danger);
  setClass(refs.root, "is-hq-critical", critical);
  refs.hqWarn.hidden = !danger;
  setText(refs.hqWarn, critical ? "CRITICAL" : "WARNING");
  const dangerAmt = ended ? 0 : Math.max(0, (HQ_DANGER_RATIO - ratio) / HQ_DANGER_RATIO);
  refs.hqVignette.style.setProperty("--hq-danger", dangerAmt.toFixed(3));

  if (lastHqHp >= 0 && hp < lastHqHp - 0.04) {
    const prevPct = Math.max(pct, Math.min(100, (lastHqHp / maxHp) * 100), hqTrailPct);
    refs.hqTrail.style.transition = "none";
    refs.hqTrail.style.width = `${prevPct}%`;
    void refs.hqTrail.offsetWidth;
    refs.hqTrail.style.transition = "";
    refs.hqBar.classList.remove("is-hit");
    void refs.hqBar.offsetWidth;
    refs.hqBar.classList.add("is-hit");
    window.clearTimeout(hqHitTimer);
    hqHitTimer = window.setTimeout(() => {
      if (!refs) return;
      refs.hqTrail.style.width = `${pct}%`;
      refs.hqBar.classList.remove("is-hit");
    }, 80);
    hqTrailPct = pct;
  } else if (lastHqHp < 0 || hp >= lastHqHp - 0.04) {
    refs.hqTrail.style.width = `${pct}%`;
    hqTrailPct = pct;
  }
  lastHqHp = hp;

  const need = nextHqThreshold(state.hqTier);
  const maxed = need === null;
  const fill = Math.max(0, Math.min(1, chargeFill(state)));
  const energyPct = Math.round(fill * 100);
  refs.hqEnergyFill.style.width = `${energyPct}%`;
  refs.hqEnergy.setAttribute("aria-valuenow", String(energyPct));
  refs.hqEnergy.setAttribute(
    "aria-valuetext",
    maxed ? "Maximum base tier" : `${formatKJ(state.hqChargeKJ)} of ${formatKJ(need)} kilojoules`,
  );
  setClass(refs.hqEnergy, "is-max", maxed);
  setClass(refs.hqEnergy, "is-hot", !maxed && fill >= 0.7);
  setClass(refs.hqEnergy, "is-ready", !maxed && fill >= 0.999);
  setText(refs.hqEnergyLabel, maxed ? "MAX" : `${energyPct}%`);
}

function fillHpBar(hp: number, maxHp: number): void {
  if (!refs) return;
  const pct = Math.round(Math.max(0, Math.min(1, hp / Math.max(1, maxHp))) * 100);
  refs.hpBox.hidden = false;
  setText(refs.hpLabel, `HP ${Math.ceil(hp)} / ${Math.ceil(maxHp)}`);
  refs.hpFill.style.width = `${pct}%`;
  refs.hpFill.className = `hv-meter-fill is-hp${pct <= 25 ? " is-hot" : ""}`;
}

function fillInspect(state: GameState): void {
  if (!refs) return;
  const hex = state.selectedHex;
  const sid = state.selectedStructureId;
  const structure = sid ? state.structures.get(sid) : undefined;
  const tile = hex
    ? state.tiles.get(hexKey(hex.q, hex.r))
    : structure
      ? state.tiles.get(hexKey(structure.q, structure.r))
      : undefined;
  const wire = state.selectedWireId ? state.wires.find((w) => w.id === state.selectedWireId) : undefined;
  const pipe = state.selectedPipeId ? state.pipes.find((p) => p.id === state.selectedPipeId) : undefined;
  const linkSelected = Boolean(wire || pipe);
  if (!tile && !linkSelected) inspectOpen = false;
  const show = Boolean(tile || wire || pipe) && (inspectOpen || linkSelected);
  setClass(refs.inspect, "is-on", show);
  if (!show) {
    refs.powerBox.hidden = true;
    refs.specialBox.hidden = true;
    refs.utilBox.hidden = true;
    refs.coreBox.hidden = true;
    refs.hpBox.hidden = true;
    refs.inspectTiers.hidden = true;
    refs.inspectStats.hidden = true;
    refs.inspectChips.hidden = true;
    refs.inspectChips.dataset.key = "";
    refs.specialBtn.hidden = true;
    refs.beltInBtn.hidden = true;
    refs.beltIn2Btn.hidden = true;
    refs.beltOutBtn.hidden = true;
    return;
  }

  refs.inspectTiers.hidden = true;
  refs.beltInBtn.hidden = true;
  refs.beltIn2Btn.hidden = true;
  refs.beltOutBtn.hidden = true;
  refs.hpBox.hidden = true;
  refs.powerBox.hidden = true;
  refs.specialBox.hidden = true;
  refs.utilBox.hidden = true;
  refs.coreBox.hidden = true;
  refs.specialBtn.hidden = true;
  setText(refs.inspectLine, "");
  setText(refs.inspectMeta, "");
  refs.coreUnlocks.hidden = true;
  refs.utilAffinity.hidden = true;

  const stats = inspectStats(state);
  refs.inspectStats.hidden = stats.length === 0;
  if (stats.length) syncStatGrid(refs.inspectStats, stats);

  if (!tile && pipe) {
    refs.inspectChips.hidden = true;
    refs.inspectChips.dataset.key = "";
    setText(refs.inspectTitle, "Pipe");
    refs.inspectIcon.innerHTML = ICONS.pipe ?? "";
    setText(refs.inspectBadge, "LINK");
    refs.inspectBadge.className = "hv-badge is-on";
    refs.inspectBadge.style.borderColor = "";
    refs.inspectBadge.style.color = "";
  } else if (!tile && wire) {
    refs.inspectChips.hidden = true;
    refs.inspectChips.dataset.key = "";
    setText(refs.inspectTitle, WIRE_TIERS[wire.tier].short);
    refs.inspectIcon.innerHTML = ICONS.wire ?? "";
    setText(refs.inspectBadge, wire.overloaded ? "HOT" : `T${wire.tier}`);
    refs.inspectBadge.className = `hv-badge ${wire.overloaded ? "is-off" : "is-on"}`;
    refs.inspectBadge.style.borderColor = "";
    refs.inspectBadge.style.color = "";
  } else if (tile) {
    const def = structure ? getDef(structure.kind) : null;
    const fogged = !isExplored(tile);
    setText(
      refs.inspectTitle,
      fogged ? "Fog" : def ? def.name : landmarkLabel(tile.landmark) || biomeLabel(tile.biome),
    );
    refs.inspectIcon.innerHTML = fogged
      ? (ICONS.inspect ?? "")
      : (ICONS[structure?.kind ?? (tile.resource === "iron" ? "iron" : tile.resource === "crystal" ? "crystal" : tile.resource === "rare" ? "rare" : "inspect")] ?? "");

    if (structure) {
      const powered = structure.powered || def?.isGenerator === true || isBeltKind(structure.kind);
      setText(refs.inspectBadge, structure.kind === "hq" ? `T${state.hqTier}` : powered ? "ON" : "OFF");
      refs.inspectBadge.className = `hv-badge ${powered || structure.kind === "hq" ? "is-on" : "is-off"}`;
      refs.inspectBadge.style.borderColor = tierAccentCss(structure.tier, structure.branch);
      refs.inspectBadge.style.color = tierAccentCss(structure.tier, structure.branch);
    } else if (fogged) {
      setText(refs.inspectBadge, "FOG");
      refs.inspectBadge.className = "hv-badge";
      refs.inspectBadge.style.borderColor = "";
      refs.inspectBadge.style.color = "";
    } else if (isClaimable(state, tile) && !tile.claimed) {
      const cost = claimCost(state, tile);
      refs.inspectBadge.replaceChildren(payNode(costBits(cost.iron, cost.crystal)));
      refs.inspectBadge.className = "hv-badge is-claim";
      refs.inspectBadge.style.borderColor = "";
      refs.inspectBadge.style.color = "";
    } else {
      setText(refs.inspectBadge, tile.claimed ? "OWNED" : "WILD");
      refs.inspectBadge.className = "hv-badge";
      refs.inspectBadge.style.borderColor = "";
      refs.inspectBadge.style.color = "";
    }

    if (structure && def) {
      refs.inspectChips.hidden = true;
      refs.inspectChips.dataset.key = "";
      fillHpBar(structure.kind === "hq" ? state.hqHp : structure.hp, structure.kind === "hq" ? state.hqMaxHp : structure.maxHp);
      refs.inspectTiers.hidden = false;
      const tierKey = structure.kind === "hq" ? `hq:${state.hqTier}` : `${structure.id}:${structure.tier}`;
      if (refs.inspectTiers.dataset.key !== tierKey) {
        refs.inspectTiers.dataset.key = tierKey;
        if (structure.kind === "hq") {
          refs.inspectTiers.replaceChildren(
            ...[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => {
              const pip = el("span", `hv-tier hv-tier-${Math.min(3, Math.ceil(n / 3))}${n === state.hqTier ? " is-on" : n < state.hqTier ? " is-done" : ""}`, `T${n}`);
              return pip;
            }),
          );
        } else {
          const current = structure.tier >= 2 ? 3 : structure.tier >= 1 ? 2 : 1;
          refs.inspectTiers.replaceChildren(
            ...[1, 2, 3].map((n) => {
              const pip = el("span", `hv-tier hv-tier-${n}${n === current ? " is-on" : n < current ? " is-done" : ""}`, `T${n}`);
              return pip;
            }),
          );
        }
      }
    } else {
      refs.inspectChips.hidden = true;
      refs.inspectChips.dataset.key = "";
      refs.inspectChips.replaceChildren();
    }

    if (structure && def && !fogged) {
      if (structure.kind === "hq") {
        const need = nextHqThreshold(state.hqTier);
        const fill = Math.round(chargeFill(state) * 100);
        refs.coreBox.hidden = false;
        setText(
          refs.coreLabel,
          need === null ? `${formatKJ(state.hqChargeKJ)} kJ` : `${formatKJ(state.hqChargeKJ)} / ${formatKJ(need)} kJ`,
        );
        refs.coreFill.style.width = `${fill}%`;
        refs.coreFill.className = `hv-meter-fill is-core${fill >= 100 ? " is-full" : fill >= 70 ? " is-hot" : " is-filling"}`;
        refs.coreRate.replaceChildren();
        refs.coreRate.append(payNode({ watts: Math.round(state.hqChargeRateW), prefix: "+" }));
        if (need !== null) {
          refs.coreRate.append(document.createTextNode(fill >= 100 ? " · tier ready" : " · charging"));
        }
      } else if (def.isGenerator) {
        const util = generatorUtilization(state, structure, tile);
        refs.utilBox.hidden = false;
        const pct = Math.round(util.pct);
        refs.utilLabel.replaceChildren(
          document.createTextNode(`${pct}% · ${Math.round(util.drawnW)} / `),
          payNode({ watts: Math.round(util.maxW) }),
        );
        refs.utilFill.style.width = `${Math.max(0, Math.min(100, util.pct))}%`;
        refs.utilFill.className = `hv-meter-fill is-util ${util.overload || util.pct > 95 ? "is-hot" : util.pct >= 70 ? "is-warm" : "is-ok"}`;
      } else if (showsPowerBar(structure)) {
        const peak = peakDrawW(structure);
        const recv = receivedPowerW(structure);
        const pct = Math.round(Math.max(0, Math.min(1, structure.powerFill ?? 0)) * 100);
        const unit = structure.kind === "capacitor" ? "J" : "W";
        refs.powerBox.hidden = false;
        if (unit === "W") {
          refs.powerLabel.replaceChildren(
            document.createTextNode(`${Math.round(recv)} / `),
            payNode({ watts: Math.round(peak) }),
          );
        } else {
          setText(refs.powerLabel, `${Math.round(recv)} / ${Math.round(peak)} ${unit}`);
        }
        refs.powerFill.style.width = `${pct}%`;
        refs.powerFill.className = `hv-meter-fill is-charge${pct >= 100 ? " is-full" : " is-filling"}`;
        if (def.isTurret) {
          const cap = turretCapStatus(state, structure);
          const sp = Math.round(Math.max(0, Math.min(1, structure.specialCharge ?? 0)) * 100);
          refs.specialBox.hidden = false;
          setText(refs.specialLabel, cap.backed ? `Special: ${sp}% · Cap backed` : "Special: Need Cap");
          refs.specialFill.style.width = cap.backed ? `${sp}%` : "0%";
          refs.specialFill.className = `hv-meter-fill is-special${cap.backed && sp >= 100 ? " is-ready" : ""}${cap.backed ? "" : " is-locked"}`;
          refs.specialBtn.hidden = !cap.backed || sp < 100;
        }
      }
    }
  }

  const locked = buildLocked(state);
  const canAct = Boolean(structure) && structure?.kind !== "hq";
  refs.upgradeBtn.hidden = !canAct;
  refs.sellBtn.hidden = !canAct;
  refs.wireUpgradeBtn.hidden = !wire;
  refs.deleteWireBtn.hidden = !wire;
  refs.deletePipeBtn.hidden = !pipe;
  const frontier = Boolean(tile && !structure && !wire && !pipe && isClaimable(state, tile) && !tile.claimed);
  refs.expandBtn.hidden = !frontier;
  const extractor = structure?.kind === "extractor" ? structure : undefined;
  const needsPipe = Boolean(extractor && !extractorLinked(state, extractor.id));
  refs.pipeHqBtn.hidden = !needsPipe;
  const belt = structure && isBeltKind(structure.kind) ? structure : undefined;
  refs.beltInBtn.hidden = true;
  refs.beltOutBtn.hidden = true;
  refs.beltIn2Btn.hidden = true;
  refs.inspectLine.hidden = true;
  if (belt) {
    setText(refs.inspectLine, beltConfigHint(belt));
    refs.inspectLine.hidden = false;
  } else if (needsPipe) {
    setText(refs.inspectLine, "Lay conveyors to HQ");
    refs.inspectLine.hidden = false;
  } else if (structure) {
    const hvHint = hvPowerHint(state, structure);
    if (hvHint) {
      setText(refs.inspectLine, hvHint);
      refs.inspectLine.hidden = false;
    } else if (isPowerGenerator(structure)) {
      const out = outgoingWireCount(state, structure.id);
      setText(
        refs.inspectLine,
        generatorHasFreeOut(state, structure.id)
          ? `Wire out ${out}/1 · branch extra loads with a Relay Pylon`
          : GENERATOR_WIRE_FULL,
      );
      refs.inspectLine.hidden = false;
    } else if (getDef(structure.kind).isTurret) {
      const cap = turretCapStatus(state, structure);
      setText(refs.inspectLine, cap.backed ? "Overcharge · Capacitor backed" : "Overcharge needs a Capacitor on this grid");
      refs.inspectLine.hidden = false;
    }
  }
  refs.upgradeBtn.disabled = locked;
  refs.sellBtn.disabled = locked;
  refs.deleteWireBtn.disabled = locked;
  refs.deletePipeBtn.disabled = locked;
  refs.expandBtn.disabled = locked;
  refs.pipeHqBtn.disabled = locked;
  refs.specialBtn.disabled = state.phase !== "combat";
  if (frontier && tile) {
    const cost = claimCost(state, tile);
    refs.expandBtn.disabled = locked || state.iron < cost.iron || state.crystal < cost.crystal;
    refs.expandBtn.replaceChildren(icon("expand"), payNode(costBits(cost.iron, cost.crystal)));
  }
  if (wire) {
    if (wire.tier >= 3) {
      refs.wireUpgradeBtn.hidden = true;
    } else {
      const nextTier = (wire.tier + 1) as WireTier;
      const next = WIRE_TIERS[nextTier];
      if (!wireUnlocked(state, nextTier)) {
        refs.wireUpgradeBtn.hidden = true;
      } else {
        refs.wireUpgradeBtn.disabled = locked || state.iron < next.costIron || state.crystal < next.costCrystal;
        fillCost(refs.wireUpgradeBtn, next.costIron, next.costCrystal, 0, "Upgrade · ");
      }
    }
  }
  const pending = state.pendingBranchId ? state.structures.get(state.pendingBranchId) : structure;
  const choices = pending ? branchChoices(pending.kind) : null;
  const showBranch = Boolean(choices && pending && (state.pendingBranchId === pending.id || needsBranch(pending) || pending.branch));
  refs.branchBox.hidden = !showBranch;
  if (showBranch && choices && pending) {
    fillBranchCard(refs.branchA, pending, "a", locked);
    fillBranchCard(refs.branchB, pending, "b", locked);
  }
  const choosing = Boolean(showBranch && pending && !pending.branch);
  if (choosing) refs.inspectStats.hidden = true;
  setClass(refs.inspect, "is-fork", choosing);
  if (structure && needsBranch(structure)) refs.upgradeBtn.hidden = true;
  if (canAct && structure) {
    const cost = upgradeCost(structure);
    if (!cost) {
      refs.upgradeBtn.hidden = true;
    } else {
      const rare = cost.rare ?? 0;
      const need = structureUpgradeNeed(structure.tier + 1);
      if (state.hqTier < need) {
        refs.upgradeBtn.hidden = true;
      } else {
        refs.upgradeBtn.disabled = locked || state.iron < cost.iron || state.crystal < cost.crystal || state.rare < rare;
        const deltaW = wattDelta(structure);
        refs.upgradeBtn.replaceChildren(
          document.createTextNode("Upgrade · "),
          payNode(costBits(cost.iron, cost.crystal, rare)),
          payNode({ watts: Math.abs(deltaW), prefix: deltaW > 0 ? "+" : deltaW < 0 ? "−" : "" }),
        );
      }
    }
    const refund = sellValue(structure);
    refs.sellBtn.replaceChildren(document.createTextNode("Sell · "), payNode(costBits(refund.iron, refund.crystal)));
  }
}

function categoryHasUnlock(state: GameState, cat: (typeof BUILD_CATEGORIES)[number]): boolean {
  return cat.kinds.some((kind) => kindUnlocked(state, kind));
}

function refreshBuildCats(state?: GameState): void {
  if (!refs) return;
  const live = state;
  if (live && !categoryHasUnlock(live, BUILD_CATEGORIES.find((c) => c.id === buildCategory) ?? BUILD_CATEGORIES[0]!)) {
    buildCategory = BUILD_CATEGORIES.find((c) => categoryHasUnlock(live, c))?.id ?? "generators";
  }
  for (const cat of BUILD_CATEGORIES) {
    const pill = refs.cats.get(cat.id);
    if (!pill) continue;
    const open = !live || categoryHasUnlock(live, cat);
    pill.hidden = !open;
    setClass(pill, "is-on", open && buildCategory === cat.id);
    pill.setAttribute("aria-pressed", open && buildCategory === cat.id ? "true" : "false");
  }
  for (const kind of BUILD_ORDER) {
    const chip = refs.chips.get(kind);
    if (!chip) continue;
    const unlocked = !live || kindUnlocked(live, kind);
    chip.hidden = !unlocked || categoryOf(kind) !== buildCategory;
  }
  for (const chip of refs.wireChips.values()) chip.hidden = true;
  refs.pipeChip.hidden = true;
}

function syncChips(state: GameState): void {
  if (!refs) return;
  refreshBuildCats(state);
  for (const kind of BUILD_ORDER) {
    const chip = refs.chips.get(kind);
    if (!chip) continue;
    const d = getDef(kind);
    setClass(chip, "is-sel", state.buildKind === kind);
    setClass(chip, "is-poor", state.iron < d.costIron || state.crystal < d.costCrystal);
    setClass(chip, "is-new", state.newTech.includes(kind));
    const badge = chip.querySelector(".hv-new-dot") as HTMLElement | null;
    if (badge) badge.hidden = !state.newTech.includes(kind);
  }
  for (const [tier, chip] of refs.wireChips) {
    setClass(chip, "is-new", state.newTech.includes(`wire${tier}`));
    const badge = chip.querySelector(".hv-new-dot") as HTMLElement | null;
    if (badge) badge.hidden = !state.newTech.includes(`wire${tier}`);
  }
}

function syncFloats(state: GameState, cam: Camera): void {
  if (!refs) return;
  const canvas = document.querySelector<HTMLCanvasElement>("#game");
  if (!canvas) return;
  const badges = collectOverlays(canvas, state, cam);
  const live = new Set<string>();
  for (const badge of badges) {
    live.add(badge.id);
    let node = floatNodes.get(badge.id);
    if (!node) {
      node = el("div", "hv-tip");
      refs.floats.append(node);
      floatNodes.set(badge.id, node);
    }
    node.className = `hv-tip${badge.ok ? "" : " is-bad"}${badge.kind === "overcharge" ? " is-overcharge" : ""}`;
    let tipY = badge.y;
    if (badge.kind === "overcharge") {
      const inspectBox = refs.inspect.classList.contains("is-on") ? refs.inspect.getBoundingClientRect() : null;
      if (inspectBox && inspectBox.height > 0) tipY = Math.min(tipY, inspectBox.top - 8);
      tipY = Math.max(tipY, 78);
    }
    node.style.transform = `translate(${badge.x}px, ${tipY}px) translate(-50%, -120%)`;
    const floatKey = `${badge.icon ?? ""}|${badge.label}|${badge.costIron ?? ""}|${badge.costCrystal ?? ""}`;
    if (node.dataset.key !== floatKey) {
      node.dataset.key = floatKey;
      node.replaceChildren();
      if (badge.icon) node.append(icon(badge.icon));
      node.append(document.createTextNode(badge.label));
      if (badge.costIron != null) node.append(payNode(costBits(badge.costIron, badge.costCrystal ?? 0)));
    }
  }
  if (state.mode === "inspect" && state.selectedHex && !state.selectedStructureId) {
    const tile = state.tiles.get(hexKey(state.selectedHex.q, state.selectedHex.r));
    if (tile && isClaimable(state, tile) && !tile.claimed) {
      const cost = claimCost(state, tile);
      const pix = hexToPixel(tile.q, tile.r);
      const scr = worldToScreen(canvas, pix.x, (tile.elevation ?? 0.25) * 26 + 22, pix.y);
      if (scr?.visible) {
        live.add("claim");
        let node = floatNodes.get("claim");
        if (!node) {
          node = el("div", "hv-tip");
          refs.floats.append(node);
          floatNodes.set("claim", node);
        }
        node.className = "hv-tip";
        node.style.transform = `translate(${scr.x}px, ${scr.y}px) translate(-50%, -120%)`;
        const floatKey = `claim|${cost.iron}|${cost.crystal}`;
        if (node.dataset.key !== floatKey) {
          node.dataset.key = floatKey;
          node.replaceChildren(icon("expand"), document.createTextNode("Tap again"), payNode(costBits(cost.iron, cost.crystal)));
        }
      }
    }
  }
  for (const [id, node] of floatNodes) {
    if (!live.has(id)) {
      node.remove();
      floatNodes.delete(id);
    }
  }
  syncCombatFloats(state, canvas);
}

const chargeBarNodes = new Map<string, HTMLElement>();

function syncChargeBars(state: GameState): void {
  const host = refs;
  if (!host) return;
  const canvas = document.querySelector<HTMLCanvasElement>("#game");
  if (!canvas) return;
  const live = new Set<string>();
  for (const s of state.structures.values()) {
    const fill = chargeRatio(state, s.id);
    if (fill === null) continue;
    const tile = state.tiles.get(hexKey(s.q, s.r));
    if (!tile?.visible) continue;
    live.add(s.id);
    let node = chargeBarNodes.get(s.id);
    if (!node) {
      node = el("div", "hv-charge");
      node.append(el("i"));
      host.floats.append(node);
      chargeBarNodes.set(s.id, node);
    }
    const pix = hexToPixel(s.q, s.r);
    const y = (tile.elevation ?? 0.25) * 26 + 1.6;
    const scr = worldToScreen(canvas, pix.x, y, pix.y + 18);
    if (!scr?.visible) {
      node.hidden = true;
      continue;
    }
    node.hidden = false;
    node.style.transform = `translate(${scr.x}px, ${scr.y + 2}px) translate(-50%, 0)`;
    node.classList.toggle("is-full", fill >= 0.98);
    const turret = getDef(s.kind).isTurret;
    const cap = turret ? turretCapStatus(state, s) : null;
    node.classList.toggle("is-nocap", Boolean(turret && cap && !cap.backed));
    node.classList.toggle("is-oc", Boolean(turret && cap?.backed && (s.specialCharge ?? 0) > 0.02));
    node.title = turret ? (cap?.backed ? "Overcharge · Capacitor backed" : "Overcharge needs a Capacitor") : "";
    const bar = node.firstElementChild as HTMLElement | null;
    if (bar) bar.style.width = `${Math.round(fill * 100)}%`;
  }
  for (const [id, node] of chargeBarNodes) {
    if (!live.has(id)) {
      node.remove();
      chargeBarNodes.delete(id);
    }
  }
}

const combatFloatNodes = new Map<string, HTMLElement>();

function syncCombatFloats(state: GameState, canvas: HTMLCanvasElement): void {
  const host = refs;
  if (!host) return;
  const live = new Set<string>();
  state.floats.forEach((f, i) => {
    const id = `fx-${i}-${f.text}-${Math.round(f.x)}`;
    live.add(id);
    let node = combatFloatNodes.get(id);
    if (!node) {
      node = el("div", "hv-combat-float");
      host.floats.append(node);
      combatFloatNodes.set(id, node);
    }
    const hex = pixelToHex(f.x, f.y);
    const tile = state.tiles.get(hexKey(hex.q, hex.r));
    const y = (tile?.elevation ?? 0.25) * 26 + FLIGHT_CLEARANCE + 16;
    const scr = worldToScreen(canvas, f.x, y, f.y);
    if (!scr) {
      node.hidden = true;
      return;
    }
    node.hidden = !scr.visible;
    node.style.color = f.color;
    node.style.opacity = String(Math.max(0, Math.min(1, f.life / 0.35)));
    node.style.transform = `translate(${scr.x}px, ${scr.y}px) translate(-50%, -120%)`;
    node.replaceChildren();
    if (f.icon === "iron" || f.icon === "crystal" || f.icon === "rare" || f.icon === "watts") node.append(currencyIcon(f.icon));
    node.append(document.createTextNode(f.text));
  });
  for (const [id, node] of combatFloatNodes) {
    if (!live.has(id)) {
      node.remove();
      combatFloatNodes.delete(id);
    }
  }
}

function stripShell(title: string): { wrap: HTMLElement; collapse: HTMLButtonElement } {
  const wrap = el("div", "hv-strip hv-glass");
  const collapse = btn("hv-collapse", "Collapse");
  collapse.append(document.createTextNode("⌄"));
  wrap.append(collapse);
  void title;
  return { wrap, collapse };
}

export function mount(root: HTMLElement, nextHandlers: UiHandlers): void {
  handlers = nextHandlers;
  root.replaceChildren();
  floatNodes.clear();
  drawerOpen = false;
  inspectOpen = false;
  menuOpen = false;
  buildCategory = "generators";
  lastHqHp = -1;
  hqTrailPct = 100;
  window.clearTimeout(hqHitTimer);

  const wrap = el("div", "hv-root");

  const hqVignette = el("div", "hv-hq-vignette");
  hqVignette.setAttribute("aria-hidden", "true");

  const hqBar = el("div", "hv-hqbar");
  hqBar.setAttribute("role", "meter");
  hqBar.setAttribute("aria-label", "HQ health");
  hqBar.setAttribute("aria-valuemin", "0");
  hqBar.setAttribute("aria-valuemax", "140");
  hqBar.setAttribute("aria-valuenow", "140");
  hqBar.dataset.tone = "ok";
  const hqTrack = el("div", "hv-hqbar-track");
  const hqTrail = el("div", "hv-hqbar-trail");
  const hqFill = el("div", "hv-hqbar-fill");
  const hqScan = el("div", "hv-hqbar-scan");
  const hqMeta = el("div", "hv-hqbar-meta");
  const hqKicker = el("span", "hv-hqbar-kicker", "HQ");
  const hqHp = el("span", "hv-hqbar-hp", "140");
  const hqWarn = el("span", "hv-hqbar-warn", "WARNING");
  hqWarn.hidden = true;
  hqMeta.append(hqKicker, hqHp, hqWarn);
  hqTrack.append(hqTrail, hqFill, hqScan, hqMeta);
  const hqEnergy = el("div", "hv-hqenergy");
  hqEnergy.setAttribute("role", "meter");
  hqEnergy.setAttribute("aria-label", "Base upgrade energy");
  hqEnergy.setAttribute("aria-valuemin", "0");
  hqEnergy.setAttribute("aria-valuemax", "100");
  hqEnergy.setAttribute("aria-valuenow", "0");
  const hqEnergyTrack = el("div", "hv-hqenergy-track");
  const hqEnergyFill = el("div", "hv-hqenergy-fill");
  const hqEnergyMeta = el("div", "hv-hqenergy-meta");
  const hqEnergyKicker = el("span", "hv-hqenergy-kicker", "ENERGY");
  const hqEnergyLabel = el("span", "hv-hqenergy-label", "0%");
  hqEnergyMeta.append(hqEnergyKicker, hqEnergyLabel);
  hqEnergyTrack.append(hqEnergyFill, hqEnergyMeta);
  hqEnergy.append(hqEnergyTrack);
  hqBar.append(hqTrack, hqEnergy);

  const hud = el("header", "hv-hud hv-glass");
  const stats = el("div", "hv-stats-inline");
  const iron = currencyPill("iron", "168");
  const crystal = currencyPill("crystal", "24");
  const rare = currencyPill("rare", "0");
  const gridText = el("span", "hv-stat-i hv-grid-readout");
  const gridIco = el("span", "hv-cur-ico");
  const gridVal = el("span", "hv-grid-val", "300/0W");
  const gridCap = el("span", "hv-grid-cap", "");
  gridCap.hidden = true;
  gridIco.innerHTML = CURRENCY_ICONS.bolt;
  gridText.append(gridIco, gridVal, gridCap);
  const waveTimer = el("span", "hv-stat-i hv-wave-timer", "WAVE 1 · 1:20");
  stats.append(iron, crystal, rare, gridText, waveTimer);

  const menuBtn = btn("hv-icon-btn", "Menu");
  menuBtn.append(icon("more"));
  menuBtn.setAttribute("aria-expanded", "false");
  const menu = el("div", "hv-menu hv-glass");
  const newBtn = btn("hv-menu-item", "Reroll");
  newBtn.append(icon("reroll"), el("span", undefined, "Reroll"));
  const muteBtn = btn("hv-menu-item", "Sound ON");
  muteBtn.append(icon("sound"), el("span", undefined, "Sound ON"));
  const speedBtn = btn("hv-menu-item", "Speed 1x");
  speedBtn.append(icon("speed"), el("span", undefined, "1x"));
  newBtn.addEventListener("click", () => {
    handlers?.onNewMap();
    setMenuOpen(false);
  });
  const saveBtn = btn("hv-menu-item", "Save");
  saveBtn.append(el("span", undefined, "Save"));
  const menuHomeBtn = btn("hv-menu-item", "Main Menu");
  menuHomeBtn.append(el("span", undefined, "Main Menu"));
  saveBtn.addEventListener("click", () => {
    setMenuOpen(false);
    openSaveView("save");
  });
  menuHomeBtn.addEventListener("click", () => {
    setMenuOpen(false);
    handlers?.onMainMenu?.();
  });
  muteBtn.addEventListener("click", () => handlers?.onMute());
  speedBtn.addEventListener("click", () => handlers?.onSpeed?.());
  menuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    setMenuOpen(!menuOpen);
  });
  menu.append(newBtn, saveBtn, menuHomeBtn, muteBtn, speedBtn);
  hud.append(stats, menuBtn);

  const zoom = el("div", "hv-zoom");
  const zoomIn = btn("hv-zoom-btn", "Zoom in");
  zoomIn.append(el("span", undefined, "+"));
  const zoomOut = btn("hv-zoom-btn", "Zoom out");
  zoomOut.append(el("span", undefined, "−"));
  zoomIn.addEventListener("click", () => handlers?.onZoom(1));
  zoomOut.addEventListener("click", () => handlers?.onZoom(-1));
  zoom.append(zoomIn, zoomOut);

  const toast = el("div", "hv-toast hv-glass");
  const floats = el("div", "hv-floats");

  const inspect = el("aside", "hv-inspect hv-glass");
  const inspectTop = el("div", "hv-inspect-top");
  const inspectIcon = el("span", "hv-inspect-ico");
  const inspectTitle = el("h2", undefined, "Hex");
  const inspectBadge = el("span", "hv-badge", "Claimed");
  const closeBtn = btn("hv-close", "Close inspector");
  closeBtn.append(icon("close"));
  closeBtn.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
  });
  closeBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    closeInspectPanel();
    handlers?.onDismissInspect?.();
  });
  inspectTop.append(inspectIcon, inspectTitle, inspectBadge, closeBtn);
  const inspectLine = el("p", "hv-inspect-line", "");
  const inspectMeta = el("p", "hv-inspect-meta", "");
  inspectLine.hidden = true;
  inspectMeta.hidden = true;
  const inspectChips = el("div", "hv-inspect-chips");
  inspectChips.hidden = true;
  const inspectTiers = el("div", "hv-tiers");
  inspectTiers.hidden = true;
  const inspectStatsEl = el("div", "hv-stat-grid hv-inspect-stats");
  inspectStatsEl.hidden = true;
  const hpBox = el("div", "hv-meter-box");
  const hpLabel = el("div", "hv-meter-label", "0 / 0");
  const hpTrack = el("div", "hv-meter");
  const hpFill = el("div", "hv-meter-fill is-hp");
  hpTrack.append(hpFill);
  hpBox.append(hpLabel, hpTrack);
  hpBox.hidden = true;
  const powerBox = el("div", "hv-meter-box");
  const powerLabel = el("div", "hv-meter-label", "Power: 0 / 0");
  const powerTrack = el("div", "hv-meter");
  const powerFill = el("div", "hv-meter-fill is-charge");
  powerTrack.append(powerFill);
  powerBox.append(powerLabel, powerTrack);
  const specialBox = el("div", "hv-meter-box");
  const specialLabel = el("div", "hv-meter-label", "Special: 0%");
  const specialTrack = el("div", "hv-meter");
  const specialFill = el("div", "hv-meter-fill is-special");
  specialTrack.append(specialFill);
  specialBox.append(specialLabel, specialTrack);
  const utilBox = el("div", "hv-meter-box");
  const utilLabel = el("div", "hv-meter-label", "Utilization: 0%");
  const utilTrack = el("div", "hv-meter");
  const utilFill = el("div", "hv-meter-fill is-util");
  utilTrack.append(utilFill);
  const utilAffinity = el("div", "hv-meter-sub", "");
  utilBox.append(utilLabel, utilTrack, utilAffinity);
  const coreBox = el("div", "hv-meter-box hv-core-box");
  const coreLabel = el("div", "hv-meter-label", "Core Charge · 0 / 2,500 kJ");
  const coreTrack = el("div", "hv-meter hv-core-meter");
  const coreFill = el("div", "hv-meter-fill is-core");
  coreTrack.append(coreFill);
  const coreRate = el("div", "hv-meter-sub", "0 W");
  const coreUnlocks = el("div", "hv-core-unlocks", "");
  coreUnlocks.hidden = true;
  coreBox.append(coreLabel, coreTrack, coreRate);
  powerBox.hidden = true;
  specialBox.hidden = true;
  utilBox.hidden = true;
  coreBox.hidden = true;
  const inspectActions = el("div", "hv-inspect-actions");
  const upgradeBtn = btn("hv-btn hv-btn-cyan", "Upgrade");
  upgradeBtn.append(document.createTextNode("Upgrade"));
  const sellBtn = btn("hv-btn", "Sell");
  sellBtn.append(document.createTextNode("Sell"));
  const wireUpgradeBtn = btn("hv-btn hv-btn-cyan", "Upgrade cable");
  wireUpgradeBtn.append(document.createTextNode("Upgrade cable"));
  const deleteWireBtn = btn("hv-btn hv-btn-danger", "Delete Wire");
  deleteWireBtn.append(document.createTextNode("Delete Wire"));
  const deletePipeBtn = btn("hv-btn hv-btn-danger", "Delete Pipe");
  deletePipeBtn.append(document.createTextNode("Delete Pipe"));
  deletePipeBtn.hidden = true;
  const expandBtn = btn("hv-btn hv-btn-cyan", "Expand");
  expandBtn.append(document.createTextNode("Expand"));
  expandBtn.hidden = true;
  const pipeHqBtn = btn("hv-btn hv-btn-cyan", "Need conveyors");
  pipeHqBtn.append(document.createTextNode("Need belts"));
  pipeHqBtn.hidden = true;
  const beltInBtn = btn("hv-btn hv-btn-cyan", "Set Input");
  beltInBtn.append(document.createTextNode("Set Input"));
  beltInBtn.hidden = true;
  const beltIn2Btn = btn("hv-btn hv-btn-cyan", "Set Input 2");
  beltIn2Btn.append(document.createTextNode("Set Input 2"));
  beltIn2Btn.hidden = true;
  const beltOutBtn = btn("hv-btn hv-btn-cyan", "Set Output");
  beltOutBtn.append(document.createTextNode("Set Output"));
  beltOutBtn.hidden = true;
  const specialBtn = btn("hv-btn hv-btn-cyan hv-special-btn", "Overdrive");
  specialBtn.append(document.createTextNode("Overdrive"));
  specialBtn.hidden = true;
  upgradeBtn.addEventListener("click", () => handlers?.onUpgrade());
  sellBtn.addEventListener("click", () => handlers?.onSell());
  wireUpgradeBtn.addEventListener("click", () => handlers?.onUpgradeWire?.());
  deleteWireBtn.addEventListener("click", () => handlers?.onDeleteWire?.());
  deletePipeBtn.addEventListener("click", () => handlers?.onDeletePipe?.());
  expandBtn.addEventListener("click", () => handlers?.onExpand?.());
  pipeHqBtn.addEventListener("click", () => handlers?.onPipeHq?.());
  beltInBtn.addEventListener("click", () => handlers?.onBeltPort?.("in"));
  beltIn2Btn.addEventListener("click", () => handlers?.onBeltPort?.("in2"));
  beltOutBtn.addEventListener("click", () => handlers?.onBeltPort?.("out"));
  specialBtn.addEventListener("click", () => handlers?.onSpecial?.());
  inspectActions.append(specialBtn, upgradeBtn, sellBtn, beltInBtn, beltIn2Btn, beltOutBtn, wireUpgradeBtn, deleteWireBtn, deletePipeBtn, expandBtn, pipeHqBtn);
  const branchBox = el("div", "hv-branch");
  const branchA = btn("hv-branch-card hv-branch-a", "Path A");
  const branchB = btn("hv-branch-card hv-branch-b", "Path B");
  branchA.addEventListener("click", () => handlers?.onBranch?.("a"));
  branchB.addEventListener("click", () => handlers?.onBranch?.("b"));
  branchBox.append(branchA, branchB);
  inspect.append(inspectTop, inspectLine, inspectTiers, inspectChips, hpBox, coreBox, powerBox, specialBox, utilBox, inspectStatsEl, branchBox, inspectActions);
  bindLongPress(
    inspectTop,
    () => {
      if (!liveState) return;
      if (liveState.selectedStructureId) {
        const structure = liveState.structures.get(liveState.selectedStructureId);
        if (structure) openPlacedInfo(liveState, structure);
        return;
      }
      if (liveState.selectedHex) openTerrainInfo(liveState, liveState.selectedHex.q, liveState.selectedHex.r);
    },
    () => undefined,
  );
  const confirm = el("div", "hv-confirm hv-glass");
  const confirmHead = el("div", "hv-confirm-head");
  const confirmIcon = el("span", "hv-confirm-ico");
  const confirmName = el("strong", "hv-confirm-name", "Build");
  confirmHead.append(confirmIcon, confirmName);
  const confirmBtn = btn("hv-confirm-build", "Confirm build");
  confirmBtn.append(document.createTextNode("BUILD"));
  const confirmCancel = btn("hv-confirm-cancel", "Cancel build");
  confirmCancel.append(document.createTextNode("CANCEL"));
  const stopConfirmPointer = (e: Event) => {
    e.stopPropagation();
  };
  confirmBtn.addEventListener("pointerdown", stopConfirmPointer);
  confirmBtn.addEventListener("pointerup", stopConfirmPointer);
  confirmCancel.addEventListener("pointerdown", stopConfirmPointer);
  confirmCancel.addEventListener("pointerup", stopConfirmPointer);
  confirmBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    handlers?.onConfirmBuild?.();
  });
  confirmCancel.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    handlers?.onCancelBuild?.();
  });
  const confirmBadges = el("div", "hv-confirm-badges");
  const confirmActions = el("div", "hv-confirm-actions");
  confirmActions.append(confirmCancel, confirmBtn);
  confirm.append(confirmHead, confirmBadges, confirmActions);
  bindEnvHold(confirmBadges);

  const intel = el("div", "hv-intel hv-glass");
  const intelWave = el("div", "hv-intel-wave", "WAVE INTEL");
  const intelChips = el("div", "hv-intel-chips");
  intel.append(intelWave, intelChips);

  const bossBar = el("div", "hv-boss hv-glass");
  const bossNameEl = el("div", "hv-boss-name", "BOSS");
  const bossTrack = el("div", "hv-boss-track");
  const bossFill = el("div", "hv-boss-fill");
  const bossHp = el("div", "hv-boss-hp", "");
  bossTrack.append(bossFill);
  bossBar.append(bossNameEl, bossTrack, bossHp);

  const buildShell = stripShell("Build");
  const build = buildShell.wrap;
  build.classList.add("hv-build");
  buildShell.collapse.setAttribute("aria-label", "Close build menu");
  buildShell.collapse.replaceChildren(icon("close"));
  const buildTop = el("div", "hv-build-top");
  buildTop.append(buildShell.collapse);
  const catsEl = el("div", "hv-build-cats");
  const cats = new Map<BuildCategory, HTMLButtonElement>();
  for (const cat of BUILD_CATEGORIES) {
    const pill = btn(`hv-cat hv-cat-${cat.id}`, cat.label);
    pill.append(icon(cat.icon), el("span", "hv-cat-name", cat.short));
    pill.setAttribute("aria-pressed", cat.id === "generators" ? "true" : "false");
    pill.setAttribute("aria-label", cat.label);
    pill.addEventListener("click", () => {
      handlers?.onUiClick?.();
      buildCategory = cat.id;
      refreshBuildCats(liveState ?? undefined);
    });
    cats.set(cat.id, pill);
    catsEl.append(pill);
  }
  buildTop.append(catsEl);
  const chipRow = el("div", "hv-build-chips");
  const chips = new Map<StructureKind, HTMLButtonElement>();
  for (const kind of BUILD_ORDER) {
    const d = getDef(kind);
    const chip = btn(`hv-chip hv-chip-${categoryOf(kind)}`, CHIP_NAME[kind]);
    chip.append(
      thumbNode(kind, kind),
      el("span", "hv-chip-name", getDef(kind).name),
      payNode(costBits(d.costIron, d.costCrystal), "hv-chip-cost hv-pay"),
      payNode({ watts: chipWatts(kind), prefix: getDef(kind).isGenerator ? "+" : "" }, "hv-chip-watts hv-pay"),
      el("span", "hv-new-dot", "NEW"),
    );
    const newEl = chip.querySelector(".hv-new-dot") as HTMLElement | null;
    if (newEl) newEl.hidden = true;
    chip.title = `${getDef(kind).name} · ${chipWatts(kind)} W`;
    chip.hidden = categoryOf(kind) !== "generators";
    bindLongPress(
      chip,
      () => openInfo(buildInfoCard(kind), { kind: "build", id: kind }),
      () => {
        buildCategory = categoryOf(kind);
        drawerOpen = true;
        handlers?.onBuild(kind);
      },
    );
    chips.set(kind, chip);
    chipRow.append(chip);
  }
  const wireChips = new Map<WireTier, HTMLButtonElement>();
  for (const tier of [1, 2, 3] as WireTier[]) {
    const def = WIRE_TIERS[tier];
    const chipName = tier === 3 ? "Super" : def.short;
    const chip = btn(`hv-chip hv-wire-chip hv-wire-t${tier} hv-chip-links`, def.name);
    chip.append(
      thumbNode(`wire${tier}`, "wire"),
      el("span", "hv-chip-name", def.name),
      payNode({ watts: def.capacityW }, "hv-chip-cost hv-pay"),
      el("span", "hv-new-dot", "NEW"),
    );
    const wireNew = chip.querySelector(".hv-new-dot") as HTMLElement | null;
    if (wireNew) wireNew.hidden = true;
    chip.hidden = true;
    bindLongPress(
      chip,
      () => openInfo(wireInfoCard(tier), { kind: "wire", id: tier }),
      () => {
        drawerOpen = false;
        handlers?.onWireTier?.(tier);
      },
    );
    wireChips.set(tier, chip);
  }
  const pipeChip = btn("hv-chip hv-chip-links hv-pipe-chip", "Resource Pipe");
  pipeChip.append(thumbNode("pipe", "pipe"), el("span", "hv-chip-name", "Resource Pipe"), el("span", "hv-chip-cost", "Free"));
  pipeChip.hidden = true;
  build.append(buildTop, chipRow);
  buildShell.collapse.addEventListener("click", () => {
    collapseChrome();
    handlers?.onMode("inspect");
  });

  const wires = el("div", "hv-wires");
  const linkPrompt = el("div", "hv-link-bar hv-glass");
  const linkDone = btn("hv-link-x", "Done");
  linkDone.append(icon("close"));
  const linkText = el("span", "hv-link-text", "1 · Tap source");
  const linkHint = el("span", "hv-link-hint", "1 wire per generator · branch with a Pylon");
  const linkCancel = btn("hv-link-cancel", "Cancel");
  linkCancel.append(document.createTextNode("Cancel"));
  linkCancel.hidden = true;
  linkCancel.addEventListener("click", () => {
    if (!liveState) return;
    liveState.wireFromId = null;
    liveState.pipeFromId = null;
  });
  const linkDelete = btn("hv-link-del", "Delete link");
  linkDelete.append(icon("close"), el("span", undefined, "Delete"));
  linkDone.addEventListener("click", () => {
    collapseChrome();
    handlers?.onMode("inspect");
    handlers?.onDismissInspect?.();
  });
  linkDelete.addEventListener("click", () => {
    if (liveState?.selectedPipeId) handlers?.onDeletePipe?.();
    else handlers?.onDeleteWire?.();
  });
  linkPrompt.append(linkDone, linkText, linkHint, linkCancel, linkDelete);

  const dock = el("nav", "hv-dock");
  const modes = new Map<Mode, HTMLButtonElement>();
  for (const m of MODES) {
    const b = btn("hv-mode", m.aria);
    b.append(icon(m.mode === "wire" ? "wire" : m.mode), el("span", undefined, m.label));
    b.addEventListener("click", () => {
      setMenuOpen(false);
      const active = b.classList.contains("is-on");
      if (active) {
        collapseChrome();
        handlers?.onMode("inspect");
        handlers?.onDismissInspect?.();
        return;
      }
      handlers?.onDismissInspect?.();
      if (m.mode === "wire") {
        drawerOpen = false;
        handlers?.onMode("wire");
        return;
      }
      drawerOpen = true;
      handlers?.onMode("build");
    });
    modes.set(m.mode, b);
    dock.append(b);
  }
  const onboard = el("div", "hv-onboard");
  const card = el("div", "hv-card hv-glass");
  const onboardStepEl = el("div", "hv-step", "Step 1 / 3");
  const onboardTitle = el("h2", undefined, ONBOARD[0]!.title);
  const onboardBody = el("p", undefined, ONBOARD[0]!.body);
  const onboardActions = el("div", "hv-card-actions");
  const skipBtn = btn("hv-btn", "Skip");
  skipBtn.append(document.createTextNode("Skip"));
  const onboardNext = btn("hv-btn hv-btn-cyan", "Next");
  onboardNext.append(document.createTextNode("Next"));
  skipBtn.addEventListener("click", () => dismissOnboard());
  onboardNext.addEventListener("click", () => {
    if (onboardStep >= 3) dismissOnboard();
    else setOnboarding(onboardStep + 1);
  });
  onboardActions.append(skipBtn, onboardNext);
  card.append(onboardStepEl, onboardTitle, onboardBody, onboardActions);
  onboard.append(card);

  const end = el("div", "hv-end");
  const endCard = el("div", "hv-card hv-glass");
  const endTitle = el("h2", undefined, "Victory");
  const endStats = el("div", "hv-end-stats");
  const mkEnd = (label: string): { box: HTMLElement; val: HTMLElement } => {
    const box = el("div", "hv-end-stat");
    const val = el("b", undefined, "0");
    box.append(val, el("span", undefined, label));
    return { box, val };
  };
  const waves = mkEnd("Waves");
  const kills = mkEnd("Kills");
  const built = mkEnd("Built");
  endStats.append(waves.box, kills.box, built.box);
  const retry = btn("hv-btn hv-btn-cyan", "Retry");
  retry.append(document.createTextNode("Retry"));
  retry.addEventListener("click", () => handlers?.onRetry());
  const endNew = btn("hv-btn", "New Game");
  endNew.append(document.createTextNode("New Game"));
  endNew.addEventListener("click", () => handlers?.onNewGame?.());
  const endMenu = btn("hv-btn", "Main Menu");
  endMenu.append(document.createTextNode("Main Menu"));
  endMenu.addEventListener("click", () => handlers?.onMainMenu?.());
  const endActions = el("div", "hv-card-actions hv-end-actions");
  endActions.append(retry, endNew, endMenu);
  endCard.append(endTitle, endStats, endActions);
  end.append(endCard);

  const start = el("div", "hv-start");
  const startCard = el("div", "hv-card hv-glass hv-start-card");
  const startKicker = el("div", "hv-step", "HEXVOLT");
  const startHeading = el("h2", undefined, "Hold the grid");
  const startBody = el("p", undefined, "Claim hexes, power the guns, and survive every wave.");
  continueBtn = btn("hv-btn hv-btn-cyan", "Continue");
  continueBtn.append(document.createTextNode("Continue"));
  const newGameBtn = btn("hv-btn hv-btn-cyan", "New Game");
  newGameBtn.append(document.createTextNode("New Game"));
  const loadBtn = btn("hv-btn", "Load Game");
  loadBtn.append(document.createTextNode("Load Game"));
  continueBtn.addEventListener("click", () => handlers?.onContinue?.());
  newGameBtn.addEventListener("click", () => handlers?.onNewGame?.());
  loadBtn.addEventListener("click", () => openSaveView("load"));
  startTitle = el("div", "hv-start-actions");
  startTitle.append(startKicker, startHeading, startBody, continueBtn, newGameBtn, loadBtn);
  startSlots = el("div", "hv-save-list");
  startCard.append(startTitle, startSlots);
  start.append(startCard);
  startRoot = start;

  const info = el("div", "hv-info");
  const infoCard = el("div", "hv-info-card hv-glass");
  const infoTop = el("div", "hv-info-top");
  const infoIcon = el("span", "hv-info-ico");
  const infoTitle = el("h2", undefined, "Info");
  const infoBadge = el("span", "hv-badge", "Build");
  const infoTier = el("span", "hv-info-tier", "T1");
  infoTier.hidden = true;
  const infoClose = btn("hv-close", "Close info");
  infoClose.append(icon("close"));
  infoClose.addEventListener("click", (e) => {
    e.stopPropagation();
    closeInfoCard();
    handlers?.onUiClick?.();
  });
  infoTop.append(infoIcon, infoTitle, infoBadge, infoTier, infoClose);
  const infoStats = el("div", "hv-stat-grid hv-info-stats");
  const infoLive = el("p", "hv-info-live", "");
  infoLive.hidden = true;
  const infoBody = el("p", "hv-info-body", "");
  const infoExtras = el("div", "hv-info-extras");
  infoCard.append(infoTop, infoStats, infoLive, infoBody, infoExtras);
  info.append(infoCard);
  let overlayArmed = false;
  info.addEventListener("pointerdown", (e) => {
    overlayArmed = e.target === info;
  });
  info.addEventListener("click", (e) => {
    if (overlayArmed && e.target === info) closeInfoCard();
    overlayArmed = false;
  });

  const statTip = el("div", "hv-stat-tip");
  const statTipCard = el("div", "hv-stat-tip-card hv-glass");
  const statTipTop = el("div", "hv-stat-tip-top");
  const statTipIcon = el("span", "hv-stat-tip-ico");
  const statTipTitle = el("h2", undefined, "Stat");
  const statTipClose = btn("hv-close", "Close stat");
  statTipClose.append(icon("close"));
  statTipClose.addEventListener("click", (e) => {
    e.stopPropagation();
    closeStatTip();
    handlers?.onUiClick?.();
  });
  statTipTop.append(statTipIcon, statTipTitle, statTipClose);
  const statTipBody = el("p", "hv-stat-tip-body", "");
  statTipCard.append(statTipTop, statTipBody);
  statTip.append(statTipCard);
  let statTipArmed = false;
  statTip.addEventListener("pointerdown", (e) => {
    e.stopPropagation();
    statTipArmed = e.target === statTip;
  });
  statTip.addEventListener("click", (e) => {
    e.stopPropagation();
    if (statTipArmed && e.target === statTip) closeStatTip();
    statTipArmed = false;
  });

  const unlock = el("div", "hv-unlock");
  const unlockCard = el("div", "hv-unlock-card hv-glass");
  const unlockKicker = el("div", "hv-unlock-kicker", "TECH UNLOCKED");
  const unlockTitle = el("h2", "hv-unlock-title", "HQ TIER II");
  const unlockList = el("div", "hv-unlock-list");
  const unlockBtn = btn("hv-btn hv-btn-cyan hv-unlock-btn", "Continue");
  unlockBtn.append(document.createTextNode("CONTINUE"));
  unlockBtn.addEventListener("click", () => handlers?.onDismissUnlock?.());
  unlockCard.append(unlockKicker, unlockTitle, unlockList, unlockBtn);
  unlock.append(unlockCard);

  wrap.append(hqVignette, hqBar, hud, menu, zoom, toast, floats, inspect, confirm, intel, bossBar, build, linkPrompt, dock, info, statTip, unlock, onboard, end, start);
  root.append(wrap);

  refs = {
    root: wrap,
    iron,
    crystal,
    rare,
    gridText,
    waveTimer,
    menuBtn,
    menu,
    muteBtn,
    speedBtn,
    toast,
    inspect,
    inspectTitle,
    inspectBadge,
    inspectIcon,
    inspectLine,
    inspectMeta,
    inspectChips,
    inspectTiers,
    inspectStats: inspectStatsEl,
    hpBox,
    hpLabel,
    hpFill,
    powerBox,
    powerLabel,
    powerFill,
    specialBox,
    specialLabel,
    specialFill,
    utilBox,
    utilLabel,
    utilFill,
    utilAffinity,
    coreBox,
    coreLabel,
    coreFill,
    coreRate,
    coreUnlocks,
    confirm,
    confirmBtn,
    confirmCancel,
    confirmBadges,
    confirmIcon,
    confirmName,
    intel,
    intelWave,
    intelChips,
    bossBar,
    bossName: bossNameEl,
    bossFill,
    bossHp,
    closeBtn,
    upgradeBtn,
    sellBtn,
    wireUpgradeBtn,
    deleteWireBtn,
    deletePipeBtn,
    expandBtn,
    pipeHqBtn,
    beltInBtn,
    beltIn2Btn,
    beltOutBtn,
    specialBtn,
    unlock,
    unlockTitle,
    unlockList,
    unlockBtn,
    branchA,
    branchB,
    branchBox,
    build,
    wires,
    linkPrompt,
    wireChips,
    pipeChip,
    chips,
    cats,
    modes,
    onboard,
    onboardStep: onboardStepEl,
    onboardTitle,
    onboardBody,
    onboardNext,
    end,
    endTitle,
    endWaves: waves.val,
    endKills: kills.val,
    endBuilt: built.val,
    floats,
    info,
    infoCard,
    infoIcon,
    infoTitle,
    infoBadge,
    infoTier,
    infoStats,
    infoLive,
    infoBody,
    infoExtras,
    infoClose,
    statTip,
    statTipCard,
    statTipIcon,
    statTipTitle,
    statTipBody,
    statTipClose,
    hqBar,
    hqTrail,
    hqFill,
    hqHp,
    hqWarn,
    hqEnergy,
    hqEnergyFill,
    hqEnergyLabel,
    hqVignette,
  };

  setMutedUi(muted);
  setOnboarding(0);
  showStartMenu();
  onThumbsReady(applyThumbs);
  warmThumbs();
}

function syncUnlock(state: GameState): void {
  if (!refs) return;
  const tier = state.pendingUnlocks[0];
  const show = Boolean(tier);
  setClass(refs.unlock, "is-on", show);
  if (!tier) {
    refs.unlockList.dataset.key = "";
    return;
  }
  const roman = HQ_TIER_ROMAN[tier] ?? String(tier);
  setText(refs.unlockTitle, `HQ TIER ${roman} UNLOCKED`);
  const key = String(tier);
  if (refs.unlockList.dataset.key === key) return;
  refs.unlockList.dataset.key = key;
  const cards = UNLOCK_CARDS[tier as 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10] ?? [];
  refs.unlockList.classList.toggle("is-dense", cards.length > 6);
  refs.unlockList.replaceChildren(
    ...cards.map((card) => {
      const row = el("div", "hv-unlock-row");
      const ico = thumbNode(unlockThumbKey(card.key, card.icon), card.icon);
      ico.classList.add("hv-unlock-ico");
      row.append(ico, el("strong", undefined, card.name), el("span", undefined, card.blurb));
      return row;
    }),
  );
}

export function sync(state: GameState, cam: Camera): void {
  if (!refs) return;
  liveState = state;

  syncHqBar(state);
  syncCurrency(refs.iron, Math.floor(state.iron), "iron");
  syncCurrency(refs.crystal, Math.floor(state.crystal), "crystal");
  syncCurrency(refs.rare, Math.floor(state.rare), "rare");
  const gridVal = refs.gridText.querySelector<HTMLElement>(".hv-grid-val");
  if (gridVal) flashText(gridVal, `${Math.round(state.grid.supplyW)}/${Math.round(state.grid.demandW)}W`, "grid");
  const gridCap = refs.gridText.querySelector<HTMLElement>(".hv-grid-cap");
  const capHud = superchargeHudLabel(state);
  if (gridCap) {
    gridCap.hidden = !capHud;
    setText(gridCap, capHud);
    setClass(gridCap, "is-missing", (state.grid.turretsMissingCap ?? 0) > 0);
    setClass(gridCap, "is-ok", (state.grid.turretsMissingCap ?? 0) === 0 && capHud.length > 0);
  }
  setClass(refs.gridText, "is-brownout", state.grid.brownout && !state.grid.overload);
  setClass(refs.gridText, "is-overload", state.grid.overload);
  setClass(refs.gridText, "is-need-cap", (state.grid.turretsMissingCap ?? 0) > 0);

  const waveN = state.phase === "prep" ? Math.min(state.maxWaves, state.wave + 1) : Math.max(1, state.wave);
  const locked = buildLocked(state);
  if (state.phase === "prep") {
    flashText(refs.waveTimer, `WAVE ${waveN} · ${formatClock(state.prepLeft)}`, "wave");
  } else if (state.phase === "combat") {
    flashText(refs.waveTimer, `WAVE ${waveN}`, "wave");
  } else {
    flashText(refs.waveTimer, state.phase === "victory" ? "CLEAR" : "OFFLINE", "wave");
  }
  if (locked) {
    drawerOpen = false;
    setMenuOpen(false);
  }
  setClass(refs.root, "is-locked", locked);
  setClass(refs.root, "is-menu", startView !== null);
  const speedLabel = `${state.speed === 2 ? 2 : 1}x`;
  if (refs.speedBtn.dataset.speed !== speedLabel) {
    refs.speedBtn.dataset.speed = speedLabel;
    refs.speedBtn.replaceChildren(icon("speed"), el("span", undefined, speedLabel));
    refs.speedBtn.setAttribute("aria-label", `Speed ${state.speed}x`);
  }

  for (const [mode, button] of refs.modes) {
    const on = mode === "wire" ? state.mode === "wire" || state.mode === "pipe" : drawerOpen && state.mode === "build";
    setClass(button, "is-on", on);
    button.disabled = locked;
  }

  const drawer = drawerOpen && !locked && state.mode === "build";
  const placing = !locked && state.mode === "build" && Boolean(state.buildKind);
  setClass(refs.build, "is-on", drawer);
  setClass(refs.root, "is-building", drawer);
  setClass(refs.root, "is-placing", placing);
  syncChips(state);
  for (const [tier, chip] of refs.wireChips) {
    setClass(chip, "is-sel", state.mode === "wire" && state.wireTier === tier);
  }
  setClass(refs.pipeChip, "is-sel", state.mode === "pipe");
  const linking = !locked && (state.mode === "wire" || state.mode === "pipe");
  setClass(refs.linkPrompt, "is-on", linking);
  const linkText = refs.linkPrompt.querySelector(".hv-link-text");
  const linkHint = refs.linkPrompt.querySelector(".hv-link-hint") as HTMLElement | null;
  const linkCancel = refs.linkPrompt.querySelector(".hv-link-cancel") as HTMLButtonElement | null;
  const linkDelete = refs.linkPrompt.querySelector(".hv-link-del") as HTMLButtonElement | null;
  const linkingFrom = Boolean(state.wireFromId || state.pipeFromId);
  if (linkText) {
    const from = state.wireFromId ? state.structures.get(state.wireFromId) : undefined;
    const prompt = linkingFrom
      ? isPowerGenerator(from)
        ? "2 · Tap destination · generator 1 wire"
        : "2 · Tap destination"
      : state.selectedWireId
        ? "Flow reversed · tap Delete"
        : state.selectedPipeId
          ? "Pipe selected · tap Delete"
          : "1 · Tap source";
    if (linkText.textContent !== prompt) linkText.textContent = prompt;
  }
  if (linkHint) {
    const from = state.wireFromId ? state.structures.get(state.wireFromId) : undefined;
    const hint =
      state.mode === "wire" && isPowerGenerator(from) && state.wireFromId && !generatorHasFreeOut(state, state.wireFromId)
        ? GENERATOR_WIRE_FULL
        : state.mode === "wire"
          ? "1 wire per generator · branch with a Pylon"
          : "Tap wire to flip";
    if (linkHint.textContent !== hint) linkHint.textContent = hint;
    linkHint.hidden = Boolean(state.selectedWireId || state.selectedPipeId);
  }
  if (linkCancel) linkCancel.hidden = !linkingFrom;
  if (linkDelete) linkDelete.hidden = !state.selectedWireId && !state.selectedPipeId;
  setClass(refs.linkPrompt, "is-step2", linkingFrom);

  setClass(refs.confirm, "is-on", placing && !drawer);
  if (placing) {
    const thumbKey =
      state.mode === "pipe" ? "pipe" : state.mode === "wire" ? `wire${state.wireTier}` : (state.buildKind ?? "pulse");
    const fallback = state.mode === "pipe" ? "pipe" : state.mode === "wire" ? "wire" : (state.buildKind ?? "build");
    if (refs.confirmIcon.dataset.thumb !== thumbKey) {
      refs.confirmIcon.dataset.thumb = thumbKey;
      refs.confirmIcon.replaceChildren(thumbNode(thumbKey, fallback));
    }
    const placeName =
      state.mode === "pipe"
        ? "Resource Pipe"
        : state.mode === "wire"
          ? WIRE_TIERS[state.wireTier].name
          : getDef(state.buildKind!).name;
    setText(refs.confirmName, placeName);
    refs.confirmBtn.hidden = true;
    if (state.mode === "build" && state.buildKind) {
      const def = getDef(state.buildKind);
      const hover = state.hoverHex;
      const tile = hover ? state.tiles.get(hexKey(hover.q, hover.r)) : undefined;
      const badges = synergyBadges(state.buildKind, tile);
      const chips: HTMLElement[] = [el("span", "hv-synergy", "TAP HEXES")];
      for (const text of badges) {
        const chip = el("span", "hv-synergy", text);
        chip.dataset.trait = text.includes("HIGH GROUND") ? "elev" : text.includes("RESOURCE") ? "resource" : text.includes("HEAT") ? "vent" : text.includes("CURRENT") ? "river" : "efficiency";
        chips.push(chip);
      }
      if (tile && isGeneratorKind(state.buildKind) && canPlace(state, state.buildKind, tile) === null) {
        const score = generatorScore(state, state.buildKind, tile);
        const watts = projectedWatts(state, state.buildKind, tile, def.genW);
        const pill = el("span", "hv-eff");
        pill.dataset.trait = "efficiency";
        pill.append(payNode({ watts }));
        pill.style.setProperty("--eff", spectrumCss(score));
        chips.push(pill);
      } else {
        const costChip = el("span", "hv-eff");
        costChip.append(payNode(costBits(def.costIron, def.costCrystal)));
        chips.push(costChip);
      }
      const badgeKey = `${state.buildKind}:${hover?.q ?? "-"},${hover?.r ?? "-"}:${chips.map((chip) => chip.textContent).join("|")}`;
      if (refs.confirmBadges.dataset.key !== badgeKey) {
        refs.confirmBadges.dataset.key = badgeKey;
        refs.confirmBadges.replaceChildren(...chips);
      }
      refs.confirmBadges.hidden = false;
    } else {
      const status =
        state.mode === "pipe"
          ? state.pipeFromId
            ? "PIPE · ●"
            : "PIPE"
          : state.mode === "wire"
            ? state.wireFromId
              ? `${WIRE_TIERS[state.wireTier].short} · ●`
              : WIRE_TIERS[state.wireTier].short
            : "";
      if (refs.confirmBadges.dataset.key !== `status:${status}`) {
        refs.confirmBadges.dataset.key = `status:${status}`;
        refs.confirmBadges.replaceChildren(...(status ? [el("span", "hv-synergy", status)] : []));
      }
      refs.confirmBadges.hidden = !status;
    }
  } else {
    refs.confirmBadges.hidden = true;
    refs.confirmBtn.hidden = true;
  }

  syncIntel(state);
  syncBossBar(state);
  syncUnlock(state);

  fillInspect(state);
  refreshInfoCard(state);
  syncFloats(state, cam);
  syncChargeBars(state);
  setClass(refs.powerFill, "is-overcharge", (refs.powerFill.style.width || "") === "100%");
  setClass(refs.specialFill, "is-overcharge", (refs.specialFill.style.width || "") === "100%");

  if (state.toastT > 0 && state.toast && state.toast !== lastToast) showToast(state.toast);
  if (state.toastT <= 0) lastToast = "";

  const ended = state.phase === "victory" || state.phase === "defeat";
  setClass(refs.end, "is-on", ended);
  setClass(refs.end, "is-win", state.phase === "victory");
  setClass(refs.end, "is-lose", state.phase === "defeat");
  if (ended) {
    setText(refs.endTitle, state.phase === "victory" ? "Victory" : "Defeat");
    setText(refs.endWaves, String(state.phase === "victory" ? state.maxWaves : Math.max(1, state.wave)));
    setText(refs.endKills, String(state.kills));
    setText(refs.endBuilt, String(state.built));
  }
}

export function showToast(msg: string): void {
  if (!refs) return;
  lastToast = msg;
  setText(refs.toast, msg);
  setClass(refs.toast, "is-on", true);
  setClass(refs.toast, "is-tier", msg.startsWith("BASE TIER"));
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    if (refs) {
      setClass(refs.toast, "is-on", false);
      setClass(refs.toast, "is-tier", false);
    }
  }, msg.startsWith("BASE TIER") ? 4600 : 2200);
}

export function setOnboarding(step: number): void {
  onboardStep = step;
  renderOnboard();
}

function syncIntel(state: GameState): void {
  if (!refs) return;
  const inspectOn = refs.inspect.classList.contains("is-on");
  const confirmOn = refs.confirm.classList.contains("is-on");
  const unlockOn = refs.unlock.classList.contains("is-on");
  const buildOn = refs.build.classList.contains("is-on");
  const show = state.phase === "prep" && !inspectOn && !confirmOn && !unlockOn && !buildOn;
  setClass(refs.intel, "is-on", show);
  if (!show) return;
  const wave = upcomingWaveIndex(state);
  setText(refs.intelWave, `WAVE ${wave} INTEL`);
  const groups = waveIntel(state);
  const key = groups.map((g) => `${g.kind}:${g.count}`).join("|");
  if (refs.intelChips.dataset.key === key) return;
  refs.intelChips.dataset.key = key;
  refs.intelChips.replaceChildren(
    ...groups.map((group) => {
      const intel = ENEMY_INTEL[group.kind];
      const chip = btn("hv-intel-chip", intel.name);
      chip.style.setProperty("--intel", intel.color);
      chip.append(el("span", "hv-intel-name", intel.name.split(" ")[0] ?? intel.name), el("span", "hv-intel-count", `×${group.count}`));
      bindLongPress(
        chip,
        () => openInfo(enemyInfoCard(group.kind, wave, group.kind === "boss" ? (wave >= 20 ? "dreadnought" : wave >= 10 ? "leviathan" : "titan") : null), { kind: "enemy", id: group.kind }),
        () => openInfo(enemyInfoCard(group.kind, wave, group.kind === "boss" ? (wave >= 20 ? "dreadnought" : wave >= 10 ? "leviathan" : "titan") : null), { kind: "enemy", id: group.kind }),
      );
      return chip;
    }),
  );
}

function syncBossBar(state: GameState): void {
  if (!refs) return;
  const boss = state.enemies.find((e) => e.kind === "boss" && e.hp > 0);
  setClass(refs.bossBar, "is-on", Boolean(boss) && state.phase === "combat");
  if (!boss) return;
  setText(refs.bossName, bossName(boss.bossId).toUpperCase());
  const pct = Math.max(0, Math.min(100, (boss.hp / Math.max(1, boss.maxHp)) * 100));
  refs.bossFill.style.width = `${pct}%`;
  const shield = boss.maxShield > 0 ? ` · SH ${Math.ceil(boss.shield)}` : "";
  setText(refs.bossHp, `${Math.ceil(boss.hp)} / ${Math.ceil(boss.maxHp)}${shield}`);
}

export function readingOverlayOpen(): boolean {
  if (!refs) return false;
  return (
    startView !== null ||
    (inspectOpen && refs.inspect.classList.contains("is-on")) ||
    refs.info.classList.contains("is-on") ||
    refs.statTip.classList.contains("is-on")
  );
}

export function startMenuOpen(): boolean {
  return startView !== null;
}

export function showStartMenu(): void {
  openSaveView("title");
}

export function hideStartMenu(): void {
  startView = null;
  if (startRoot) setClass(startRoot, "is-on", false);
}

export function beginOnboarding(): void {
  if (!dismissedOnboard()) setOnboarding(1);
  else setOnboarding(0);
}

function openSaveView(view: "title" | "load" | "save"): void {
  startView = view;
  if (!startRoot || !startTitle || !startSlots || !continueBtn) return;
  setClass(startRoot, "is-on", true);
  const latest = latestSave();
  continueBtn.hidden = !latest;
  continueBtn.disabled = !latest;
  startTitle.hidden = view !== "title";
  startSlots.hidden = view === "title";
  if (view === "title") return;
  const saves = new Map(listSaves().map((meta) => [meta.slot, meta]));
  const back = btn("hv-btn", "Back");
  back.append(document.createTextNode("Back"));
  back.addEventListener("click", () => {
    if (view === "save") hideStartMenu();
    else openSaveView("title");
  });
  const heading = el("h2", undefined, view === "save" ? "Save game" : "Load game");
  const rows: HTMLElement[] = [heading];
  for (const slot of SAVE_SLOTS) {
    const meta = saves.get(slot);
    const row = btn("hv-btn hv-save-slot", slot === "auto" ? "Autosave" : `Slot ${slot}`);
    const name = slot === "auto" ? "Autosave" : `Slot ${slot}`;
    row.replaceChildren(el("strong", undefined, name), el("span", undefined, meta ? saveLabel(meta) : "Empty"));
    row.disabled = view === "load" && !meta;
    row.addEventListener("click", () => {
      if (view === "save") handlers?.onSaveSlot?.(slot);
      else if (meta) handlers?.onLoadSlot?.(slot);
    });
    rows.push(row);
  }
  rows.push(back);
  startSlots.replaceChildren(...rows);
}

export function refreshStartMenu(): void {
  if (startView) openSaveView(startView);
}

export function setMutedUi(nextMuted: boolean): void {
  muted = nextMuted;
  if (!refs) return;
  refs.muteBtn.replaceChildren(icon(muted ? "mute" : "sound"), el("span", undefined, muted ? "Sound OFF" : "Sound ON"));
  refs.muteBtn.setAttribute("aria-label", muted ? "Sound OFF" : "Sound ON");
  setClass(refs.muteBtn, "is-off", muted);
}
