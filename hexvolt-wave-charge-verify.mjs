import { chromium } from "playwright";
import fs from "node:fs";

const url = process.env.HEXVOLT_URL ?? "http://127.0.0.1:4173/";
const outDir = "/opt/cursor/artifacts";
fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({
  headless: true,
  args: ["--use-gl=angle", "--enable-webgl", "--ignore-gpu-blocklist"],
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
page.on("crash", () => logs.push({ type: "crash", text: "page crashed" }));

await page.addInitScript(() => {
  localStorage.setItem("hexvolt-onboard", "1");
});
await page.goto(url, { waitUntil: "networkidle", timeout: 30000 });
await page.waitForTimeout(900);

const skip = page.getByRole("button", { name: "Skip" });
if (await skip.count()) await skip.click();
await page.waitForTimeout(300);

const ui = await page.evaluate(() => {
  const text = document.body.innerText;
  const buttons = [...document.querySelectorAll("button")].map((b) => ({
    label: (b.getAttribute("aria-label") || b.textContent || "").trim(),
    hidden: b.hidden || getComputedStyle(b).display === "none",
  }));
  const timer = document.querySelector(".hv-wave-timer")?.textContent?.trim() ?? "";
  const bars = [...document.querySelectorAll(".hv-charge")].map((node) => ({
    text: node.textContent ?? "",
    html: node.innerHTML,
    hidden: node.hidden,
    w: node.getBoundingClientRect().width,
    h: node.getBoundingClientRect().height,
    fill: node.querySelector("i")?.style.width ?? "",
  }));
  const state = window.__hexvolt.getState();
  return {
    text,
    buttons,
    timer,
    bars,
    phase: state.phase,
    wave: state.wave,
    prepLeft: state.prepLeft,
    speed: state.speed,
    iron: state.iron,
    structures: [...state.structures.values()].map((s) => ({ id: s.id, kind: s.kind, q: s.q, r: s.r, powerFill: s.powerFill })),
  };
});

const pauseButtons = ui.buttons.filter((b) => /pause/i.test(b.label));
const startButtons = ui.buttons.filter((b) => /start wave|launch wave|send wave/i.test(b.label));
const bodyHasPause = /\bPause\b/i.test(ui.text);
const bodyHasStart = /Start Wave|Launch Wave/i.test(ui.text);

await page.screenshot({ path: `${outDir}/hexvolt_wave_timer_start.png` });

const setup = await page.evaluate(() => {
  const api = window.__hexvolt;
  api.revealAll();
  api.grant(80, 20, 0);
  const state = api.getState();
  const hexDist = (a, b) => {
    const dq = a.q - b.q;
    const dr = a.r - b.r;
    return (Math.abs(dq) + Math.abs(dr) + Math.abs(dq + dr)) / 2;
  };
  const neighbors = (h) => [
    { q: h.q + 1, r: h.r },
    { q: h.q + 1, r: h.r - 1 },
    { q: h.q, r: h.r - 1 },
    { q: h.q - 1, r: h.r },
    { q: h.q - 1, r: h.r + 1 },
    { q: h.q, r: h.r + 1 },
  ];
  const claimPath = (target) => {
    const guard = new Set();
    const walk = (hex) => {
      const key = `${hex.q},${hex.r}`;
      if (guard.has(key)) return false;
      guard.add(key);
      const tile = api.getState().tiles.get(key);
      if (!tile) return false;
      if (tile.claimed) return true;
      const open = neighbors(hex).some((n) => api.getState().tiles.get(`${n.q},${n.r}`)?.claimed);
      if (!open) {
        const step = neighbors(hex).sort((a, b) => hexDist(a, { q: 0, r: 0 }) - hexDist(b, { q: 0, r: 0 }))[0];
        if (!step || !walk(step)) return false;
      }
      return !api.claim(hex.q, hex.r);
    };
    return walk(target);
  };
  const ironTiles = [...state.tiles.values()].filter((t) => t.resource === "iron");
  ironTiles.sort((a, b) => hexDist(a, { q: 0, r: 0 }) - hexDist(b, { q: 0, r: 0 }));
  let placed = null;
  const placeErrors = [];
  for (const tile of ironTiles) {
    if (!claimPath(tile)) {
      placeErrors.push({ q: tile.q, r: tile.r, err: "claim" });
      continue;
    }
    const err = api.place("extractor", tile.q, tile.r);
    if (!err) {
      placed = { q: tile.q, r: tile.r };
      break;
    }
    placeErrors.push({ q: tile.q, r: tile.r, err });
  }
  const after = api.getState();
  const extractor = [...after.structures.values()].find((s) => s.kind === "extractor");
  let wired = false;
  let piped = false;
  let pylon = null;
  if (extractor) {
    wired = api.wire("hq", extractor.id);
    piped = api.pipe(extractor.id, "hq");
    if (!wired || !piped) {
      const span = hexDist(extractor, { q: 0, r: 0 });
      const seat = [...api.getState().tiles.values()].find((t) => {
        if (!t.claimed || t.structureId || t.resource) return false;
        const dHq = hexDist(t, { q: 0, r: 0 });
        const dEx = hexDist(t, extractor);
        return dHq >= 1 && dHq <= 2 && dEx >= 1 && dEx < span;
      });
      if (seat && !api.place("pylon", seat.q, seat.r)) {
        const relay = [...api.getState().structures.values()].find((s) => s.kind === "pylon");
        if (relay) {
          pylon = { q: seat.q, r: seat.r, id: relay.id };
          wired = api.wire("hq", relay.id) && api.wire(relay.id, extractor.id);
          piped = api.pipe(extractor.id, relay.id) && api.pipe(relay.id, "hq");
        }
      }
    }
  }
  const open = [...after.tiles.values()].find((t) => t.claimed && !t.structureId && t.resource == null && Math.hypot(t.q, t.r) <= 1.1);
  let turret = null;
  if (open) {
    const err = api.place("pulse", open.q, open.r);
    if (!err) {
      const pulse = [...api.getState().structures.values()].find((s) => s.kind === "pulse");
      if (pulse) {
        api.wire("hq", pulse.id);
        turret = { q: open.q, r: open.r, id: pulse.id };
      }
    }
  }
  api.setCam(0, 0, 1.15);
  return {
    placed,
    wired,
    piped,
    pylon,
    turret,
    iron: api.getState().iron,
    prepLeft: api.getState().prepLeft,
    extractorId: extractor?.id ?? null,
    placeErrors: placeErrors.slice(0, 6),
  };
});

await page.waitForFunction(
  () => window.__hexvolt.getState().iron > 0 && window.__hexvolt.getState().phase === "prep",
  undefined,
  { timeout: 1000 },
).catch(() => undefined);
const ironBeforePump = await page.evaluate(() => window.__hexvolt.getState().iron);
await page.waitForFunction(
  (before) => {
    const state = window.__hexvolt.getState();
    return state.phase === "prep" && state.iron > before;
  },
  ironBeforePump,
  { timeout: 25000 },
).catch(() => undefined);
const mid = await page.evaluate(() => {
  const state = window.__hexvolt.getState();
  const bars = [...document.querySelectorAll(".hv-charge")].map((node) => ({
    text: (node.textContent ?? "").trim(),
    childText: [...node.childNodes].some((n) => n.nodeType === Node.TEXT_NODE && n.textContent.trim()),
    hidden: node.hidden,
    w: Math.round(node.getBoundingClientRect().width),
    h: Math.round(node.getBoundingClientRect().height),
    fill: node.querySelector("i")?.style.width ?? "",
    full: node.classList.contains("is-full"),
  }));
  return {
    timer: document.querySelector(".hv-wave-timer")?.textContent?.trim() ?? "",
    phase: state.phase,
    prepLeft: state.prepLeft,
    iron: state.iron,
    speed: state.speed,
    bars,
    visibleBars: bars.filter((b) => !b.hidden).length,
    barHasText: bars.some((b) => b.text || b.childText),
  };
});

await page.screenshot({ path: `${outDir}/hexvolt_charge_bars_countdown.png` });

const launch = await page.waitForFunction(
  () => {
    const state = window.__hexvolt.getState();
    return state.phase === "combat" && state.wave === 1;
  },
  undefined,
  { timeout: 180000 },
).then(() => true).catch(() => false);

await page.waitForTimeout(600);
const after = await page.evaluate(() => {
  const state = window.__hexvolt.getState();
  return {
    timer: document.querySelector(".hv-wave-timer")?.textContent?.trim() ?? "",
    phase: state.phase,
    wave: state.wave,
    prepLeft: state.prepLeft,
    enemies: state.enemies.length,
    spawn: state.spawnQueue.length,
    iron: state.iron,
    buttons: [...document.querySelectorAll("button")].map((b) => (b.getAttribute("aria-label") || b.textContent || "").trim()),
  };
});

await page.screenshot({ path: `${outDir}/hexvolt_wave1_autolaunch.png` });

const errors = logs.filter((l) => l.type === "error" || l.type === "pageerror" || l.type === "crash");
const result = {
  uiStart: {
    timer: ui.timer,
    phase: ui.phase,
    prepLeft: ui.prepLeft,
    speed: ui.speed,
    pauseButtons,
    startButtons,
    bodyHasPause,
    bodyHasStart,
    startBars: ui.bars,
  },
  setup,
  mid,
  launch,
  after,
  errors,
  warnings: logs.filter((l) => l.type === "warning"),
  timerCountedDown: mid.prepLeft < ui.prepLeft - 1 && /WAVE 1 · 0:\d\d/.test(mid.timer),
  ironRose: mid.iron > setup.iron && Boolean(setup.placed) && setup.wired && setup.piped,
};
fs.writeFileSync(`${outDir}/hexvolt_wave_charge_verify.json`, JSON.stringify(result, null, 2));
console.log(JSON.stringify(result, null, 2));
await browser.close();

const ok =
  pauseButtons.length === 0 &&
  startButtons.length === 0 &&
  !bodyHasPause &&
  !bodyHasStart &&
  ui.speed !== 0 &&
  result.timerCountedDown &&
  launch &&
  after.phase === "combat" &&
  after.wave === 1 &&
  mid.visibleBars > 0 &&
  !mid.barHasText &&
  result.ironRose &&
  errors.length === 0;
if (!ok) process.exit(1);
