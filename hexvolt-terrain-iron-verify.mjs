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

await page.goto(url, { waitUntil: "networkidle", timeout: 30000 });
await page.waitForTimeout(1400);
const skip = page.getByRole("button", { name: "Skip" });
if (await skip.count()) await skip.click();
await page.waitForTimeout(300);

const boot = await page.evaluate(() => {
  const api = window.__hexvolt;
  api.revealAll();
  const state = api.getState();
  const tiles = [...state.tiles.values()];
  const iron = tiles.filter((t) => t.resource === "iron");
  const near = iron.filter((t) => {
    const d = (Math.abs(t.q) + Math.abs(t.r) + Math.abs(-t.q - t.r)) / 2;
    return d >= 2 && d <= 3;
  });
  const biomes = {};
  for (const t of tiles) biomes[t.biome] = (biomes[t.biome] ?? 0) + 1;
  const landmarks = {};
  for (const t of tiles) landmarks[t.landmark] = (landmarks[t.landmark] ?? 0) + 1;
  return {
    seed: state.seed,
    iron: iron.map((t) => ({ q: t.q, r: t.r })),
    near,
    biomes,
    landmarks,
    drops: state.drops?.length ?? -1,
  };
});

await page.evaluate(() => {
  const api = window.__hexvolt;
  const iron = [...api.getState().tiles.values()].find((t) => t.resource === "iron" && Math.hypot(t.q, t.r) < 4);
  const pix = iron ? { x: iron.q, y: iron.r } : { x: 0, y: 0 };
  const x = 28 * (Math.sqrt(3) * pix.x + (Math.sqrt(3) / 2) * pix.y);
  const y = 28 * 1.5 * pix.y;
  api.setCam(x * 0.35, y * 0.35, 0.72);
});
await page.waitForTimeout(500);
await page.screenshot({ path: `${outDir}/hexvolt-terrain-overview.png` });

const combat = await page.evaluate(() => {
  const api = window.__hexvolt;
  api.revealAll();
  api.spawn("swarmer", 1, 0);
  api.spawn("brute", 0, 1);
  api.spawn("shield", -1, 1);
  api.slay();
  const state = api.getState();
  return {
    kills: state.kills,
    iron: state.iron,
    drops: state.drops.map((d) => ({ id: d.id, q: d.q, r: d.r, x: d.x, y: d.y, amount: d.amount, size: d.size })),
  };
});
await page.waitForTimeout(700);
const dropFocus = combat.drops[0];
if (dropFocus) {
  await page.evaluate((d) => {
    window.__hexvolt.setCam(d.x, d.y, 1.85);
  }, dropFocus);
}
await page.waitForTimeout(400);
await page.screenshot({ path: `${outDir}/hexvolt-iron-drops.png` });

const beforeIron = await page.evaluate(() => Math.floor(window.__hexvolt.getState().iron));
const collect = await page.evaluate((d) => {
  const api = window.__hexvolt;
  const tile = api.getState().tiles.get(`${d.q},${d.r}`);
  const elev = (tile?.elevation ?? 0.25) * 26;
  const scr = api.project(d.x, elev + 8, d.y);
  return { scr, selectedBefore: api.getState().selectedHex };
}, dropFocus);
if (collect.scr) {
  const box = await page.locator("#game").boundingBox();
  const x = (box?.x ?? 0) + collect.scr.x;
  const y = (box?.y ?? 0) + collect.scr.y;
  await page.touchscreen.tap(x, y);
}
await page.waitForTimeout(180);
const after = await page.evaluate(() => {
  const state = window.__hexvolt.getState();
  return {
    iron: Math.floor(state.iron),
    drops: state.drops.length,
    floats: state.floats.map((f) => f.text),
    selected: state.selectedHex,
    hud: document.querySelector(".hv-iron")?.textContent ?? "",
  };
});
await page.screenshot({ path: `${outDir}/hexvolt-iron-collect.png` });
await page.waitForTimeout(1400);

await page.evaluate(() => {
  const api = window.__hexvolt;
  api.grant(80, 0, 0);
  api.setBuild("windTurbine");
  api.setCam(0, 0, 0.95);
});
await page.waitForTimeout(500);
await page.screenshot({ path: `${outDir}/hexvolt-spectrum-terrain.png` });

const errors = logs.filter((l) => l.type === "error" || l.type === "pageerror");
const result = { boot, combat, beforeIron, collect, after, errors, logs: logs.slice(0, 30) };
fs.writeFileSync(`${outDir}/hexvolt-terrain-iron-verify.json`, JSON.stringify(result, null, 2));
console.log(JSON.stringify(result, null, 2));
await browser.close();
if (errors.length) process.exit(2);
if (!boot.near.length) process.exit(3);
if (!combat.drops.length) process.exit(4);
if (!(after.iron > beforeIron)) process.exit(5);
if (!after.floats.some((t) => t.includes("Fe"))) process.exit(6);
