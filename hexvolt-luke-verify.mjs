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

const mapInfo = await page.evaluate(() => {
  const state = window.__hexvolt.getState();
  const tiles = [...state.tiles.values()];
  const biomes = {};
  const landmarks = {};
  let maxElev = 0;
  let minElev = 99;
  const dirs = [
    [1, 0],
    [1, -1],
    [0, -1],
    [-1, 0],
    [-1, 1],
    [0, 1],
  ];
  const at = (q, r) => state.tiles.get(`${q},${r}`);
  const wall = (t) => t && (t.biome === "ridge" || t.biome === "highland" || t.elevation >= 1.15);
  let windTunnels = 0;
  for (const t of tiles) {
    biomes[t.biome] = (biomes[t.biome] || 0) + 1;
    landmarks[t.landmark] = (landmarks[t.landmark] || 0) + 1;
    maxElev = Math.max(maxElev, t.elevation);
    minElev = Math.min(minElev, t.elevation);
    if (t.biome === "ridge" || t.biome === "hq" || t.biome === "stream") continue;
    for (let i = 0; i < 3; i++) {
      const a = at(t.q + dirs[i][0], t.r + dirs[i][1]);
      const b = at(t.q + dirs[i + 3][0], t.r + dirs[i + 3][1]);
      if (a && b && (a.biome === "ridge" || a.impassable) && (b.biome === "ridge" || b.impassable)) {
        windTunnels += 1;
        break;
      }
    }
  }
  return { biomes, landmarks, maxElev, minElev, windTunnels, seed: state.seed };
});

const tunnelFocus = await page.evaluate(() => {
  const api = window.__hexvolt;
  api.revealAll();
  const state = api.getState();
  const dirs = [
    [1, 0],
    [1, -1],
    [0, -1],
    [-1, 0],
    [-1, 1],
    [0, 1],
  ];
  const at = (q, r) => state.tiles.get(`${q},${r}`);
  const wall = (t) => t && (t.biome === "ridge" || t.biome === "highland" || t.elevation >= 1.15);
  const mountain = (t) => t && (t.biome === "ridge" || t.impassable);
  const tunnel = [...state.tiles.values()].find((t) => {
    if (t.biome === "ridge" || t.biome === "hq" || t.biome === "stream") return false;
    for (let i = 0; i < 3; i++) {
      const a = at(t.q + dirs[i][0], t.r + dirs[i][1]);
      const b = at(t.q + dirs[i + 3][0], t.r + dirs[i + 3][1]);
      if (mountain(a) && mountain(b)) return true;
    }
    return false;
  });
  const focus = tunnel || [...state.tiles.values()].find((t) => t.biome === "ridge");
  const size = 28;
  const x = size * (Math.sqrt(3) * focus.q + (Math.sqrt(3) / 2) * focus.r);
  const y = size * ((3 / 2) * focus.r);
  api.setCam(x, y, 1.05);
  return { q: focus.q, r: focus.r, biome: focus.biome, elev: focus.elevation };
});
await page.waitForTimeout(500);
await page.screenshot({ path: `${outDir}/hexvolt_luke_terrain_wind_tunnel.png` });

await page.evaluate(() => {
  const api = window.__hexvolt;
  const state = api.getState();
  const tile =
    [...state.tiles.values()].find((t) => t.landmark === "geothermal") ||
    [...state.tiles.values()].find((t) => t.biome === "highland") ||
    [...state.tiles.values()].find((t) => t.biome === "plains");
  api.setMode("inspect");
  api.tap(tile.q, tile.r);
});
await page.waitForTimeout(250);
const inspect = await page.evaluate(() => ({
  title: document.querySelector(".hv-inspect h2")?.textContent ?? "",
  line: document.querySelector(".hv-inspect-line")?.textContent ?? "",
  body: document.body.innerText,
}));

const claimInfo = await page.evaluate(() => {
  const api = window.__hexvolt;
  api.grant(8000, 400, 20);
  api.revealAll();
  let claimed = 0;
  for (let pass = 0; pass < 18; pass++) {
    const state = api.getState();
    const frontier = [...state.tiles.values()].filter((t) => {
      if (t.claimed || t.impassable || t.biome === "ridge") return false;
      const dirs = [
        [1, 0],
        [1, -1],
        [0, -1],
        [-1, 0],
        [-1, 1],
        [0, 1],
      ];
      return dirs.some(([dq, dr]) => state.tiles.get(`${t.q + dq},${t.r + dr}`)?.claimed);
    });
    for (const t of frontier) {
      const err = api.claim(t.q, t.r);
      if (!err) claimed += 1;
    }
  }
  return { claimed, claimedNow: [...api.getState().tiles.values()].filter((t) => t.claimed).length };
});

const spectrum = await page.evaluate(() => {
  const api = window.__hexvolt;
  api.setBuild("windTurbine");
  api.setZoom(0.62);
  const state = api.getState();
  const dirs = [
    [1, 0],
    [1, -1],
    [0, -1],
    [-1, 0],
    [-1, 1],
    [0, 1],
  ];
  const at = (q, r) => state.tiles.get(`${q},${r}`);
  const wall = (t) => t && (t.biome === "ridge" || t.biome === "highland" || t.elevation >= 1.15);
  document.querySelector(".hv-inspect .hv-close")?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  const mountain = (t) => t && (t.biome === "ridge" || t.impassable);
  const tunnel = [...state.tiles.values()].find((t) => {
    if (!t.claimed || t.impassable || t.structureId || t.biome === "ridge" || t.biome === "stream") return false;
    for (let i = 0; i < 3; i++) {
      const a = at(t.q + dirs[i][0], t.r + dirs[i][1]);
      const b = at(t.q + dirs[i + 3][0], t.r + dirs[i + 3][1]);
      if (mountain(a) && mountain(b)) return true;
    }
    return false;
  });
  const focus = tunnel || [...state.tiles.values()].find((t) => t.claimed && t.biome === "highland" && !t.structureId);
  if (focus) {
    const size = 28;
    const x = size * (Math.sqrt(3) * focus.q + (Math.sqrt(3) / 2) * focus.r);
    const y = size * ((3 / 2) * focus.r);
    api.setCam(x, y, 0.78);
    api.tap(focus.q, focus.r);
  }
  return {
    tunnel: tunnel ? { q: tunnel.q, r: tunnel.r } : null,
    focus: focus ? { q: focus.q, r: focus.r, biome: focus.biome } : null,
    pending: api.getState().pendingBuildHex,
  };
});
await page.waitForTimeout(400);
const spectrumUi = await page.evaluate(() => ({
  confirm: document.querySelector(".hv-confirm")?.classList.contains("is-on") ?? false,
  pill: document.querySelector(".hv-eff")?.textContent ?? "",
  badges: [...document.querySelectorAll(".hv-synergy, .hv-eff")].map((n) => n.textContent),
  body: document.body.innerText,
}));
await page.screenshot({ path: `${outDir}/hexvolt_luke_wind_spectrum.png` });

const solar = await page.evaluate(() => {
  const api = window.__hexvolt;
  document.querySelector(".hv-inspect .hv-close")?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  api.setBuild("solarArray");
  api.setZoom(0.62);
  return { mode: api.getState().mode, kind: api.getState().buildKind };
});
await page.waitForTimeout(350);
await page.screenshot({ path: `${outDir}/hexvolt_luke_solar_spectrum.png` });

await page.evaluate(() => {
  const api = window.__hexvolt;
  document.querySelector(".hv-inspect .hv-close")?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  api.setMode("inspect");
  api.setWave(4);
  api.startWave();
  api.revealAll();
  api.setCam(0, 0, 1.35);
  const open = [...api.getState().tiles.values()]
    .filter((t) => t.biome !== "ridge" && !t.impassable && Math.abs(t.q) + Math.abs(t.r) <= 4 && !(t.q === 0 && t.r === 0))
    .sort((a, b) => Math.abs(a.q) + Math.abs(a.r) - (Math.abs(b.q) + Math.abs(b.r)));
  const kinds = ["swarmer", "brute", "shield", "leech", "flanker", "splitter", "boss"];
  kinds.forEach((kind, i) => {
    const spot = open[i] || { q: 1, r: 0 };
    api.spawn(kind, spot.q, spot.r);
  });
});
await page.waitForTimeout(550);
const combat = await page.evaluate(() => {
  const state = window.__hexvolt.getState();
  return {
    phase: state.phase,
    kinds: [...new Set(state.enemies.map((e) => e.kind))],
    bossBar: document.querySelector(".hv-boss")?.classList.contains("is-on") ?? false,
    bossName: document.querySelector(".hv-boss-name")?.textContent ?? "",
  };
});
await page.screenshot({ path: `${outDir}/hexvolt_luke_combat_archetypes.png` });

const spoilers = /peaks here|peaks at|Best for|Great for|Wind [Tt]urbine peaks|Solar Array peaks|Water Mill peaks|Best on/;
const errors = logs.filter((l) => l.type === "error" || l.type === "pageerror");
const checks = {
  hasRidge: (mapInfo.biomes.ridge || 0) > 0,
  hasHighland: (mapInfo.biomes.highland || 0) > 0,
  hasStream: (mapInfo.biomes.stream || 0) > 0,
  hasWindTunnel: mapInfo.windTunnels > 0,
  hasThicket: (mapInfo.landmarks.thicket || 0) > 0,
  hasRapids: (mapInfo.landmarks.rapids || 0) > 0,
  elevationDrama: mapInfo.maxElev - mapInfo.minElev > 1.0,
  inspectClean: !spoilers.test(inspect.line) && !spoilers.test(inspect.title),
  claimedLand: claimInfo.claimedNow > 12,
  windConfirm: spectrumUi.confirm && /\d+ W/.test(spectrumUi.pill),
  spectrumClean: !spoilers.test(spectrumUi.body),
  solarSelected: solar.kind === "solarArray",
  combatKinds: ["swarmer", "brute", "shield", "leech", "flanker", "splitter", "boss"].every((k) => combat.kinds.includes(k)),
  bossBar: combat.bossBar && /TITAN|LEVIATHAN/.test(combat.bossName),
  noConsoleErrors: errors.length === 0,
};

const failed = Object.entries(checks).filter(([, ok]) => !ok);
const report = { checks, failed: failed.map(([k]) => k), mapInfo, tunnelFocus, inspect, claimInfo, spectrum, spectrumUi, solar, combat, errors };
console.log(JSON.stringify(report, null, 2));
await browser.close();
if (failed.length) process.exit(1);
