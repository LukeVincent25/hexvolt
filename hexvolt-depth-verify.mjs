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
  for (const t of tiles) {
    biomes[t.biome] = (biomes[t.biome] || 0) + 1;
    landmarks[t.landmark] = (landmarks[t.landmark] || 0) + 1;
    maxElev = Math.max(maxElev, t.elevation);
    minElev = Math.min(minElev, t.elevation);
  }
  return {
    biomes,
    landmarks,
    maxElev,
    minElev,
    maxWaves: state.maxWaves,
    intelOn: document.querySelector(".hv-intel")?.classList.contains("is-on") ?? false,
    intelText: document.querySelector(".hv-intel")?.textContent ?? "",
    pathLines: document.querySelectorAll("[data-path], .hv-path").length,
  };
});

await page.evaluate(() => {
  window.__hexvolt.revealAll();
  window.__hexvolt.setZoom(0.42);
});
await page.waitForTimeout(400);
await page.screenshot({ path: `${outDir}/hexvolt_depth_terrain_overview.png` });

const landmarkShot = await page.evaluate(() => {
  const tiles = [...window.__hexvolt.getState().tiles.values()];
  const pick = (pred) => tiles.find(pred);
  const geo = pick((t) => t.landmark === "geothermal");
  const salt = pick((t) => t.landmark === "saltflat");
  const rapids = pick((t) => t.landmark === "rapids");
  const relic = pick((t) => t.landmark === "relic" || t.landmark === "capacitor");
  const mesa = pick((t) => t.biome === "highland");
  const focus = geo || mesa || salt || rapids || relic;
  if (focus) {
    window.__hexvolt.tap(focus.q, focus.r);
    window.__hexvolt.setZoom(1.55);
  }
  return {
    geo: geo ? { q: geo.q, r: geo.r } : null,
    salt: salt ? { q: salt.q, r: salt.r } : null,
    rapids: rapids ? { q: rapids.q, r: rapids.r } : null,
    relic: relic ? { q: relic.q, r: relic.r, landmark: relic.landmark } : null,
    mesa: mesa ? { q: mesa.q, r: mesa.r, elev: mesa.elevation } : null,
  };
});
await page.waitForTimeout(350);
await page.screenshot({ path: `${outDir}/hexvolt_depth_landmark_close.png` });

await page.evaluate(() => {
  window.__hexvolt.setZoom(0.78);
  window.__hexvolt.tap(0, 0);
});
await page.waitForTimeout(200);
await page.screenshot({ path: `${outDir}/hexvolt_depth_wave_intel.png` });
await page.evaluate(() => document.querySelector(".hv-inspect .hv-close")?.dispatchEvent(new MouseEvent("click", { bubbles: true })));
await page.waitForSelector(".hv-intel.is-on .hv-intel-chip", { timeout: 3000 });

const intelChip = page.locator(".hv-intel-chip").first();
const intelBox = await intelChip.boundingBox();
if (intelBox) {
  await page.mouse.move(intelBox.x + intelBox.width / 2, intelBox.y + intelBox.height / 2);
  await page.mouse.down();
  await page.waitForTimeout(480);
  await page.mouse.up();
}
await page.waitForTimeout(250);
const intelCard = await page.evaluate(() => ({
  on: Boolean(document.querySelector(".hv-info.is-on")),
  title: document.querySelector(".hv-info-card h2")?.textContent ?? "",
  extras: [...document.querySelectorAll(".hv-info-extra")].map((n) => n.textContent),
}));
await page.screenshot({ path: `${outDir}/hexvolt_depth_enemy_intel_card.png` });
await page.evaluate(() => document.querySelector(".hv-info-card .hv-close")?.dispatchEvent(new MouseEvent("click", { bubbles: true })));
await page.waitForTimeout(120);

const synergy = await page.evaluate(() => {
  const api = window.__hexvolt;
  const state = api.getState();
  api.grant(200, 40, 4);
  const mesa = [...state.tiles.values()].find((t) => t.biome === "highland" && !t.impassable && !t.structureId);
  const near = [...state.tiles.values()].find((t) => t.claimed && !t.impassable && t.biome !== "hq" && !t.structureId && t.biome !== "ridge");
  const hex = mesa || near;
  if (!hex) return { ok: false };
  hex.claimed = true;
  api.setBuild("pulse");
  api.tap(hex.q, hex.r);
  return {
    ok: true,
    hex: { q: hex.q, r: hex.r, biome: hex.biome, elev: hex.elevation },
    pending: api.getState().pendingBuildHex,
  };
});
await page.waitForTimeout(250);
const confirmUi = await page.evaluate(() => ({
  on: document.querySelector(".hv-confirm")?.classList.contains("is-on") ?? false,
  badges: [...document.querySelectorAll(".hv-synergy")].map((n) => n.textContent),
  label: document.querySelector(".hv-confirm-build")?.textContent ?? "",
}));
await page.screenshot({ path: `${outDir}/hexvolt_depth_synergy_confirm.png` });

await page.evaluate(() => {
  const api = window.__hexvolt;
  api.confirmBuild();
  api.setWave(4);
  api.startWave();
  api.revealAll();
  api.setZoom(1.15);
  const spots = [
    ["swarmer", 2, 0],
    ["brute", 2, 1],
    ["shield", 1, 2],
    ["leech", 0, 2],
    ["flanker", -1, 2],
    ["splitter", -2, 1],
    ["boss", -2, 0],
  ];
  for (const [kind, q, r] of spots) api.spawn(kind, q, r);
});
await page.waitForTimeout(500);
const combat = await page.evaluate(() => {
  const state = window.__hexvolt.getState();
  return {
    phase: state.phase,
    kinds: [...new Set(state.enemies.map((e) => e.kind))],
    boss: state.enemies.find((e) => e.kind === "boss")
      ? {
          hp: state.enemies.find((e) => e.kind === "boss").hp,
          shield: state.enemies.find((e) => e.kind === "boss").shield,
          bossId: state.enemies.find((e) => e.kind === "boss").bossId,
        }
      : null,
    bossBar: document.querySelector(".hv-boss")?.classList.contains("is-on") ?? false,
    bossName: document.querySelector(".hv-boss-name")?.textContent ?? "",
    shieldEnemy: state.enemies.some((e) => e.kind === "shield" && e.shield > 0),
  };
});
await page.screenshot({ path: `${outDir}/hexvolt_depth_combat_archetypes.png` });

const errors = logs.filter((l) => l.type === "error" || l.type === "pageerror");
const checks = {
  maxWaves15: mapInfo.maxWaves === 15,
  hasHighland: (mapInfo.biomes.highland || 0) > 0,
  hasRidge: (mapInfo.biomes.ridge || 0) > 0,
  hasStream: (mapInfo.biomes.stream || 0) > 0,
  hasGeothermal: (mapInfo.landmarks.geothermal || 0) > 0,
  hasSaltflat: (mapInfo.landmarks.saltflat || 0) > 0,
  hasRapids: (mapInfo.landmarks.rapids || 0) > 0,
  hasRelic: (mapInfo.landmarks.relic || 0) + (mapInfo.landmarks.capacitor || 0) > 0,
  elevationDrama: mapInfo.maxElev - mapInfo.minElev > 1.0,
  intelOn: mapInfo.intelOn && /INTEL/.test(mapInfo.intelText),
  intelCard: intelCard.on && /Swarmer|Juggernaut|Strider|Leech|Skimmer|Fracture|Titan|Leviathan|Volt/.test(intelCard.title),
  intelCounter: intelCard.extras.some((e) => /Counter:/.test(e || "")),
  synergyConfirm: confirmUi.on && confirmUi.badges.some((b) => /HIGH GROUND/.test(b || "")),
  combatKinds: ["swarmer", "brute", "shield", "leech", "flanker", "splitter", "boss"].every((k) => combat.kinds.includes(k)),
  bossBar: combat.bossBar && /TITAN|LEVIATHAN/.test(combat.bossName),
  noConsoleErrors: errors.length === 0,
};

const failed = Object.entries(checks).filter(([, ok]) => !ok);
const report = { checks, failed: failed.map(([k]) => k), mapInfo, landmarkShot, intelCard, synergy, confirmUi, combat, errors };
console.log(JSON.stringify(report, null, 2));
await browser.close();
if (failed.length) process.exit(1);
