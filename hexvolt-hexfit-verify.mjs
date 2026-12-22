import { chromium } from "playwright";
import fs from "node:fs";

const url = process.env.HEXVOLT_URL ?? "http://127.0.0.1:4173/";
const outDir = "/opt/cursor/artifacts";
fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({
  headless: true,
  args: ["--use-gl=angle", "--enable-webgl", "--ignore-gpu-blocklist"],
});
const page = await browser.newPage({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
  userAgent:
    "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
});
const logs = [];
page.on("console", (msg) => logs.push({ type: msg.type(), text: msg.text() }));
page.on("pageerror", (err) => logs.push({ type: "pageerror", text: String(err) }));

await page.addInitScript(() => localStorage.setItem("hexvolt-onboard", "1"));
await page.goto(url, { waitUntil: "networkidle", timeout: 30000 });
await page.waitForTimeout(700);
const skip = page.getByRole("button", { name: "Skip" });
if (await skip.count()) await skip.click();

const hud = await page.evaluate(() => {
  const buttons = [...document.querySelectorAll("button")].map((b) => (b.getAttribute("aria-label") || b.textContent || "").trim());
  return {
    timer: document.querySelector(".hv-wave-timer")?.textContent?.trim() ?? "",
    buttons,
    pause: buttons.some((b) => /pause/i.test(b)),
    start: buttons.some((b) => /start wave|launch wave/i.test(b)),
    dock: buttons.filter((b) => b === "Build" || b === "Wires & Pipes"),
  };
});

await page.screenshot({ path: `${outDir}/hexvolt_fullhex_board.png` });

const placed = await page.evaluate(() => {
  const api = window.__hexvolt;
  api.revealAll();
  api.grant(400, 40, 2);
  api.setCam(0, 0, 1.35);
  const state = api.getState();
  const hexDist = (a, b) => (Math.abs(a.q - b.q) + Math.abs(a.r - b.r) + Math.abs(a.q + a.r - b.q - b.r)) / 2;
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
  const tiles = [...state.tiles.values()];
  const iron = tiles.filter((t) => t.resource === "iron").sort((a, b) => hexDist(a, { q: 0, r: 0 }) - hexDist(b, { q: 0, r: 0 }))[0];
  if (iron) claimPath(iron);
  const open = (pred) => tiles.find((t) => t.claimed && !t.structureId && pred(t));
  const results = {};
  if (iron) results.extractor = api.place("extractor", iron.q, iron.r);
  const solar = open((t) => t.biome !== "ridge" && t.biome !== "stream" && !t.resource && hexDist(t, { q: 0, r: 0 }) <= 2);
  if (solar) results.solar = api.place("solarArray", solar.q, solar.r);
  const wind = [...api.getState().tiles.values()].find((t) => t.claimed && !t.structureId && t.biome !== "ridge" && !t.resource && hexDist(t, { q: 0, r: 0 }) === 1);
  if (wind) results.wind = api.place("windTurbine", wind.q, wind.r);
  const gun = [...api.getState().tiles.values()].find((t) => t.claimed && !t.structureId && !t.resource && hexDist(t, { q: 0, r: 0 }) === 1);
  if (gun) results.pulse = api.place("pulse", gun.q, gun.r);
  const live = api.getState();
  return {
    results,
    kinds: [...live.structures.values()].map((s) => s.kind),
    pulse: [...live.structures.values()].find((s) => s.kind === "pulse") ?? null,
    iron: [...live.structures.values()].find((s) => s.kind === "extractor") ?? null,
  };
});

await page.waitForTimeout(400);
await page.screenshot({ path: `${outDir}/hexvolt_fullhex_buildings.png` });

await page.getByRole("button", { name: "Build", exact: true }).click();
await page.waitForTimeout(250);
const buildSheet = await page.evaluate(() => {
  const open = document.querySelector(".hv-build")?.classList.contains("is-on");
  const cats = [...document.querySelectorAll(".hv-cat")].map((n) => n.getAttribute("aria-label"));
  return { open, cats };
});
await page.screenshot({ path: `${outDir}/hexvolt_build_no_wires.png` });
await page.getByRole("button", { name: "Build", exact: true }).click();
await page.waitForTimeout(150);

await page.getByRole("button", { name: "Wires & Pipes" }).click();
await page.waitForTimeout(250);
const linkUi = await page.evaluate(() => ({
  buildOpen: document.querySelector(".hv-build")?.classList.contains("is-on") ?? false,
  linkOn: document.querySelector(".hv-link-bar")?.classList.contains("is-on") ?? false,
  text: document.querySelector(".hv-link-text")?.textContent ?? "",
  mode: window.__hexvolt.getState().mode,
}));

async function tapHex(q, r) {
  const point = await page.evaluate(({ q, r }) => {
    const size = 28;
    const x = size * (Math.sqrt(3) * q + (Math.sqrt(3) / 2) * r);
    const z = size * (1.5 * r);
    const tile = window.__hexvolt.getState().tiles.get(`${q},${r}`);
    const y = (tile?.elevation ?? 0.25) * 26 + 10;
    const scr = window.__hexvolt.project(x, y, z);
    return scr;
  }, { q, r });
  if (!point?.visible) return { point, ok: false };
  await page.mouse.click(point.x, point.y);
  await page.waitForTimeout(180);
  return { point, ok: true };
}

const hqTap = await tapHex(0, 0);
const pulse = placed.pulse;
const pulseTap = pulse ? await tapHex(pulse.q, pulse.r) : null;
await page.waitForTimeout(200);
const linked = await page.evaluate(() => {
  const state = window.__hexvolt.getState();
  const pulse = [...state.structures.values()].find((s) => s.kind === "pulse");
  return {
    wires: state.wires.map((w) => ({ a: w.a, b: w.b })),
    pipes: state.pipes.length,
    powered: pulse?.powered ?? null,
    mode: state.mode,
  };
});

await page.screenshot({ path: `${outDir}/hexvolt_directional_wire.png` });

const flip = await page.evaluate(() => {
  const state = window.__hexvolt.getState();
  const wire = state.wires[0];
  if (!wire) return null;
  const a = state.structures.get(wire.a);
  const b = state.structures.get(wire.b);
  if (!a || !b) return null;
  const size = 28;
  const ax = size * (Math.sqrt(3) * a.q + (Math.sqrt(3) / 2) * a.r);
  const az = size * (1.5 * a.r);
  const bx = size * (Math.sqrt(3) * b.q + (Math.sqrt(3) / 2) * b.r);
  const bz = size * (1.5 * b.r);
  const y = 18;
  return window.__hexvolt.project((ax + bx) / 2, y, (az + bz) / 2);
});
if (flip?.visible) {
  await page.mouse.click(flip.x, flip.y);
  await page.waitForTimeout(250);
}
const flipped = await page.evaluate(() => {
  const state = window.__hexvolt.getState();
  const pulse = [...state.structures.values()].find((s) => s.kind === "pulse");
  return {
    wires: state.wires.map((w) => ({ a: w.a, b: w.b })),
    powered: pulse?.powered ?? null,
    toast: state.toast,
    deleteVisible: !document.querySelector(".hv-link-del")?.hidden,
  };
});

if (pulse) {
  await tapHex(0, 0);
  await tapHex(pulse.q, pulse.r);
  await page.waitForTimeout(150);
}
const stillOne = await page.evaluate(() => window.__hexvolt.getState().wires.length);

await page.screenshot({ path: `${outDir}/hexvolt_wire_flipped.png` });

const bars = await page.evaluate(() => {
  const nodes = [...document.querySelectorAll(".hv-charge")];
  return {
    count: nodes.length,
    text: nodes.some((n) => (n.textContent || "").trim().length > 0),
    sample: nodes.slice(0, 3).map((n) => ({
      w: Math.round(n.getBoundingClientRect().width),
      h: Math.round(n.getBoundingClientRect().height),
      hidden: n.hidden,
    })),
  };
});

const errors = logs.filter((l) => l.type === "error" || l.type === "pageerror");
const result = { hud, placed: { results: placed.results, kinds: placed.kinds }, buildSheet, linkUi, hqTap, pulseTap, linked, flip, flipped, stillOne, bars, errors };
fs.writeFileSync(`${outDir}/hexvolt_hexfit_verify.json`, JSON.stringify(result, null, 2));
console.log(JSON.stringify(result, null, 2));
await browser.close();

const ok =
  !hud.pause &&
  !hud.start &&
  hud.timer.startsWith("WAVE 1") &&
  hud.dock.includes("Build") &&
  hud.dock.includes("Wires & Pipes") &&
  buildSheet.open &&
  !buildSheet.cats.some((c) => /wire|pipe/i.test(c || "")) &&
  linkUi.linkOn &&
  !linkUi.buildOpen &&
  linkUi.mode === "wire" &&
  linked.wires.length === 1 &&
  linked.wires[0].a === "hq" &&
  flipped.wires.length === 1 &&
  flipped.wires[0].b === "hq" &&
  flipped.powered === false &&
  stillOne === 1 &&
  bars.count > 0 &&
  !bars.text &&
  errors.length === 0;
if (!ok) process.exit(1);
