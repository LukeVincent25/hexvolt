import { chromium } from "playwright";
import fs from "node:fs";

const url = process.env.HEXVOLT_URL ?? "http://127.0.0.1:4173/";
const outDir = "/opt/cursor/artifacts";
fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({
  headless: true,
  args: ["--use-gl=angle", "--enable-webgl", "--ignore-gpu-blocklist", "--autoplay-policy=no-user-gesture-required"],
});
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
  userAgent:
    "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
});
const page = await context.newPage();
const logs = [];
page.on("console", (msg) => logs.push({ type: msg.type(), text: msg.text() }));
page.on("pageerror", (err) => logs.push({ type: "pageerror", text: String(err) }));

await page.goto(url, { waitUntil: "networkidle", timeout: 30000 });
await page.evaluate(async () => {
  const regs = await navigator.serviceWorker?.getRegistrations?.();
  if (regs) for (const reg of regs) await reg.unregister();
});
await page.reload({ waitUntil: "networkidle" });
await page.waitForTimeout(700);
const skip = page.getByRole("button", { name: "Skip" });
if (await skip.count()) await skip.click();
await page.waitForTimeout(300);

async function closeOverlays() {
  await page.evaluate(() => {
    document.querySelector(".hv-stat-tip .hv-close")?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    document.querySelector(".hv-info-card .hv-close")?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  });
  await page.waitForTimeout(80);
}

async function ensureBuildOpen() {
  await closeOverlays();
  const open = await page.evaluate(() => document.querySelector(".hv-build")?.classList.contains("is-on"));
  if (!open) {
    await page.getByRole("button", { name: "Build", exact: true }).click();
    await page.waitForTimeout(180);
  }
}

async function longPress(locator) {
  const box = await locator.boundingBox();
  if (!box) throw new Error("missing box");
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.waitForTimeout(480);
}

const hqTap = await page.evaluate(() => {
  window.__hexvolt.tap(0, 0);
  return true;
});
await page.waitForTimeout(280);
const hqInspect = await page.evaluate(() => {
  const inspect = document.querySelector(".hv-inspect");
  const upgrade = [...document.querySelectorAll(".hv-inspect-actions .hv-btn")].find((b) => /upgrade/i.test(b.textContent || ""));
  return {
    on: inspect?.classList.contains("is-on") ?? false,
    title: document.querySelector(".hv-inspect h2")?.textContent ?? "",
    badge: document.querySelector(".hv-inspect .hv-badge")?.textContent ?? "",
    line: document.querySelector(".hv-inspect-line")?.textContent ?? "",
    meta: document.querySelector(".hv-inspect-meta")?.textContent ?? "",
    coreHidden: document.querySelector(".hv-core-box")?.hidden ?? true,
    coreLabel: document.querySelector(".hv-core-box .hv-meter-label")?.textContent ?? "",
    coreRate: document.querySelector(".hv-core-box .hv-meter-sub")?.textContent ?? "",
    unlocks: document.querySelector(".hv-core-unlocks")?.textContent ?? "",
    upgradeHidden: upgrade ? upgrade.hidden || upgrade.offsetParent === null : true,
    hqTier: window.__hexvolt.getState().hqTier,
    charge: window.__hexvolt.getState().hqChargeKJ,
    model: window.__hexvolt.modelInfo("hq"),
  };
});
await page.screenshot({ path: `${outDir}/hexvolt_hq_core_inspect.png` });

await page.evaluate(() => document.querySelector(".hv-close")?.dispatchEvent(new MouseEvent("click", { bubbles: true })));
await page.waitForTimeout(150);
await page.evaluate(() => window.__hexvolt.setZoom(1.7));
await page.waitForTimeout(200);
await page.screenshot({ path: `${outDir}/hexvolt_hq_t1_model.png` });

await ensureBuildOpen();
await page.getByRole("button", { name: "Turrets" }).click();
await page.waitForTimeout(180);
const turretLocks = await page.evaluate(() => {
  const chips = [...document.querySelectorAll(".hv-build-chips .hv-chip")].filter((n) => !n.hidden);
  return chips.map((c) => ({
    text: (c.textContent || "").replace(/\s+/g, " ").trim(),
    locked: c.classList.contains("is-techlock"),
    lock: c.querySelector(".hv-chip-lock")?.textContent ?? "",
  }));
});
await page.screenshot({ path: `${outDir}/hexvolt_hq_locked_turrets.png` });

const mortar = page.locator(".hv-chip-turrets").filter({ hasText: "Mortar" });
await longPress(mortar);
await page.waitForTimeout(180);
const mortarCard = await page.evaluate(() => ({
  on: Boolean(document.querySelector(".hv-info.is-on")),
  title: document.querySelector(".hv-info-card h2")?.textContent ?? "",
  extras: [...document.querySelectorAll(".hv-info-extra")].map((n) => n.textContent),
  buildKind: window.__hexvolt.getState().buildKind,
}));
await page.screenshot({ path: `${outDir}/hexvolt_hq_locked_mortar_info.png` });
await page.mouse.up();
await page.waitForTimeout(80);
await closeOverlays();

await mortar.click();
await page.waitForTimeout(180);
const mortarTap = await page.evaluate(() => ({
  buildKind: window.__hexvolt.getState().buildKind,
  toast: document.querySelector(".hv-toast")?.textContent ?? "",
}));

await page.getByRole("button", { name: "Wires & Pipes" }).click();
await page.waitForTimeout(180);
const wireLocks = await page.evaluate(() => {
  const chips = [...document.querySelectorAll(".hv-build-chips .hv-chip")].filter((n) => !n.hidden);
  return chips.map((c) => ({
    text: (c.textContent || "").replace(/\s+/g, " ").trim(),
    locked: c.classList.contains("is-techlock"),
    lock: c.querySelector(".hv-chip-lock")?.textContent ?? "",
  }));
});
await page.screenshot({ path: `${outDir}/hexvolt_hq_locked_wires.png` });

await page.getByRole("button", { name: "Generators" }).click();
await page.waitForTimeout(160);
const genLocks = await page.evaluate(() => {
  const chips = [...document.querySelectorAll(".hv-build-chips .hv-chip")].filter((n) => !n.hidden);
  return chips.map((c) => ({
    text: (c.textContent || "").replace(/\s+/g, " ").trim(),
    locked: c.classList.contains("is-techlock"),
    lock: c.querySelector(".hv-chip-lock")?.textContent ?? "",
  }));
});

await page.evaluate(() => {
  document.querySelector(".hv-build .hv-collapse")?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
});
await page.waitForTimeout(150);

const beforeWave = await page.evaluate(() => ({
  charge: window.__hexvolt.getState().hqChargeKJ,
  phase: window.__hexvolt.getState().phase,
}));
await page.getByRole("button", { name: /Start Wave|WAVE/i }).click();
await page.waitForTimeout(2600);
const duringWave = await page.evaluate(() => {
  window.__hexvolt.tap(0, 0);
  const state = window.__hexvolt.getState();
  return {
    phase: state.phase,
    charge: state.hqChargeKJ,
    rate: state.hqChargeRateW,
    supply: state.grid.supplyW,
    demand: state.grid.demandW,
  };
});
await page.waitForTimeout(220);
const waveInspect = await page.evaluate(() => ({
  coreLabel: document.querySelector(".hv-core-box .hv-meter-label")?.textContent ?? "",
  coreRate: document.querySelector(".hv-core-box .hv-meter-sub")?.textContent ?? "",
  fill: document.querySelector(".hv-core-box .hv-meter-fill")?.style.width ?? "",
}));
await page.screenshot({ path: `${outDir}/hexvolt_hq_wave_charging.png` });

const tierUp = await page.evaluate(() => {
  const api = window.__hexvolt;
  api.chargeHq(2600);
  api.tap(0, 0);
  const state = api.getState();
  return {
    hqTier: state.hqTier,
    charge: state.hqChargeKJ,
    toast: state.toast,
    hp: state.hqHp,
    maxHp: state.hqMaxHp,
  };
});
await page.waitForTimeout(350);
const tierModel = await page.evaluate(() => window.__hexvolt.modelInfo("hq"));
const tierToast = await page.evaluate(() => ({
  toast: document.querySelector(".hv-toast")?.textContent ?? "",
  toastOn: document.querySelector(".hv-toast")?.classList.contains("is-on") ?? false,
  badge: document.querySelector(".hv-inspect .hv-badge")?.textContent ?? "",
  coreLabel: document.querySelector(".hv-core-box .hv-meter-label")?.textContent ?? "",
  unlocks: document.querySelector(".hv-core-unlocks")?.textContent ?? "",
}));
await page.screenshot({ path: `${outDir}/hexvolt_hq_tier2_toast.png` });

await page.evaluate(() => document.querySelector(".hv-close")?.dispatchEvent(new MouseEvent("click", { bubbles: true })));
await page.waitForTimeout(120);
await page.screenshot({ path: `${outDir}/hexvolt_hq_t2_model.png` });

await page.evaluate(() => {
  const state = window.__hexvolt.getState();
  state.phase = "prep";
  state.enemies = [];
  state.spawnQueue = [];
});
await page.waitForTimeout(200);
await ensureBuildOpen();
await page.getByRole("button", { name: "Turrets" }).click();
await page.waitForTimeout(180);
const afterT2 = await page.evaluate(() => {
  const chips = [...document.querySelectorAll(".hv-build-chips .hv-chip")].filter((n) => !n.hidden);
  return {
    hqTier: window.__hexvolt.getState().hqTier,
    chips: chips.map((c) => ({
      text: (c.textContent || "").replace(/\s+/g, " ").trim(),
      locked: c.classList.contains("is-techlock"),
      lock: c.querySelector(".hv-chip-lock")?.textContent ?? "",
    })),
  };
});
await page.screenshot({ path: `${outDir}/hexvolt_hq_t2_turrets.png` });

const errors = logs.filter((l) => l.type === "error" || l.type === "pageerror");
const mortarLocked = turretLocks.find((c) => /mortar/i.test(c.text));
const railLocked = turretLocks.find((c) => /rail/i.test(c.text));
const pulseOpen = turretLocks.find((c) => /pulse/i.test(c.text));
const hvLocked = wireLocks.find((c) => /HV/i.test(c.text));
const scLocked = wireLocks.find((c) => /Super|SC/i.test(c.text));
const fusionLocked = genLocks.find((c) => /Fusion/i.test(c.text));
const mortarOpen = afterT2.chips.find((c) => /mortar/i.test(c.text));
const railStillLocked = afterT2.chips.find((c) => /rail/i.test(c.text));

const checks = {
  hqTap,
  hqInspectOn: hqInspect.on,
  hqNoUpgrade: hqInspect.upgradeHidden,
  hqCoreBar: !hqInspect.coreHidden && /Core Charge/.test(hqInspect.coreLabel) && /2,500 kJ/.test(hqInspect.coreLabel),
  hqUnlocks: /HV Wire/.test(hqInspect.unlocks) && /Capacitor/.test(hqInspect.unlocks),
  hqChargeRing: Boolean(hqInspect.model?.nodes?.includes("chargeRing")),
  mortarLocked: Boolean(mortarLocked?.locked && /REQ: HQ TIER 2/.test(mortarLocked.lock)),
  railLocked: Boolean(railLocked?.locked && /REQ: HQ TIER 3/.test(railLocked.lock)),
  pulseOpen: Boolean(pulseOpen && !pulseOpen.locked),
  mortarLongPress: mortarCard.on && /Plasma Mortar/.test(mortarCard.title) && mortarCard.extras.some((e) => /REQ: HQ TIER 2/.test(e || "")),
  mortarTapDenied: mortarTap.buildKind !== "mortar",
  hvLocked: Boolean(hvLocked?.locked && /REQ: HQ TIER 2/.test(hvLocked.lock)),
  scLocked: Boolean(scLocked?.locked && /REQ: HQ TIER 3/.test(scLocked.lock)),
  fusionLocked: Boolean(fusionLocked?.locked && /REQ: HQ TIER 3/.test(fusionLocked.lock)),
  waveCharged: duringWave.phase === "combat" && duringWave.charge > beforeWave.charge && duringWave.rate > 0,
  waveRateUi: /\+\d+ W charging/.test(waveInspect.coreRate),
  tier2: tierUp.hqTier === 2 && /BASE TIER 2 REACHED/.test(tierUp.toast) && /NEW TECH UNLOCKED/.test(tierUp.toast),
  tierToastUi: tierToast.toastOn && /BASE TIER 2 REACHED/.test(tierToast.toast),
  t2Model: tierModel?.key === "hq:1:-",
  mortarUnlocked: Boolean(mortarOpen && !mortarOpen.locked),
  railStillLocked: Boolean(railStillLocked?.locked),
  noConsoleErrors: errors.length === 0,
};

const failed = Object.entries(checks).filter(([, ok]) => !ok);
const report = {
  checks,
  failed: failed.map(([k]) => k),
  hqInspect,
  turretLocks,
  mortarCard,
  mortarTap,
  wireLocks,
  genLocks,
  beforeWave,
  duringWave,
  waveInspect,
  tierUp,
  tierModel,
  tierToast,
  afterT2,
  errors,
};
console.log(JSON.stringify(report, null, 2));
await browser.close();
if (failed.length) process.exit(1);
