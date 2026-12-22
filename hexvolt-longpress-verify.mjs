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
await page.waitForTimeout(700);
const skip = page.getByRole("button", { name: "Skip" });
if (await skip.count()) await skip.click();
await page.waitForTimeout(400);
await page.screenshot({ path: `${outDir}/hexvolt_cyber_hud.png` });

async function longPress(locator) {
  const box = await locator.boundingBox();
  if (!box) throw new Error("missing box");
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.waitForTimeout(460);
}

await page.getByRole("button", { name: "Build", exact: true }).click();
await page.waitForTimeout(250);
await page.screenshot({ path: `${outDir}/hexvolt_cyber_build.png` });

const mill = page.locator(".hv-chip-generators").filter({ hasText: "Mill" });
await longPress(mill);
await page.waitForTimeout(200);
const buildCard = await page.evaluate(() => ({
  on: Boolean(document.querySelector(".hv-info.is-on")),
  title: document.querySelector(".hv-info-card h2")?.textContent ?? "",
  body: document.querySelector(".hv-info-body")?.textContent ?? "",
  extras: [...document.querySelectorAll(".hv-info-extra")].map((n) => n.textContent),
  buildKind: window.__hexvolt.getState().buildKind,
}));
await page.screenshot({ path: `${outDir}/hexvolt_longpress_build.png` });
await page.mouse.up();
await page.waitForTimeout(80);
const afterBuildHold = await page.evaluate(() => window.__hexvolt.getState().buildKind);
await page.locator(".hv-info-card .hv-close").click();
await page.waitForTimeout(150);

await mill.click();
await page.waitForTimeout(200);
await page.evaluate(() => {
  for (const tile of window.__hexvolt.getState().tiles.values()) {
    if (tile.claimed && !tile.structureId && !tile.impassable && tile.biome === "stream") {
      window.__hexvolt.tap(tile.q, tile.r);
      return;
    }
  }
  for (const tile of window.__hexvolt.getState().tiles.values()) {
    if (tile.claimed && !tile.structureId && !tile.impassable) {
      window.__hexvolt.tap(tile.q, tile.r);
      return;
    }
  }
});
await page.waitForTimeout(250);
await page.screenshot({ path: `${outDir}/hexvolt_cyber_confirm.png` });
await page.locator(".hv-confirm-cancel").click();
await page.waitForTimeout(150);
await page.getByRole("button", { name: "Build", exact: true }).click();
await page.waitForTimeout(150);

await page.getByRole("button", { name: "Wire", exact: true }).click();
await page.waitForTimeout(250);
const copper = page.locator(".hv-wire-chip").filter({ hasText: "Copper" });
await longPress(copper);
await page.waitForTimeout(200);
const wireCard = await page.evaluate(() => ({
  on: Boolean(document.querySelector(".hv-info.is-on")),
  title: document.querySelector(".hv-info-card h2")?.textContent ?? "",
  body: document.querySelector(".hv-info-body")?.textContent ?? "",
  stats: [...document.querySelectorAll(".hv-info-stat")].map((n) => n.textContent),
  wireTier: window.__hexvolt.getState().wireTier,
}));
await page.screenshot({ path: `${outDir}/hexvolt_longpress_wire.png` });
await page.mouse.up();
await page.locator(".hv-info").click({ position: { x: 12, y: 80 } });
await page.waitForTimeout(150);

await page.getByRole("button", { name: "Wire", exact: true }).click();
await page.waitForTimeout(150);
await page.evaluate(() => {
  window.__hexvolt.place("pulse", 0, 1);
  window.__hexvolt.setMode("inspect");
});
await page.waitForTimeout(200);

const hqPoint = await page.evaluate(() => {
  const canvas = document.querySelector("#game");
  const rect = canvas.getBoundingClientRect();
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
});
await page.mouse.move(hqPoint.x, hqPoint.y);
await page.mouse.down();
await page.waitForTimeout(460);
const placedCard = await page.evaluate(() => ({
  on: Boolean(document.querySelector(".hv-info.is-on")),
  title: document.querySelector(".hv-info-card h2")?.textContent ?? "",
  live: document.querySelector(".hv-info-live")?.textContent ?? "",
  tier: document.querySelector(".hv-info-tier")?.textContent ?? "",
  selected: window.__hexvolt.getState().selectedStructureId,
}));
await page.screenshot({ path: `${outDir}/hexvolt_longpress_building.png` });
await page.mouse.up();
await page.waitForTimeout(120);
const afterPlacedHold = await page.evaluate(() => window.__hexvolt.getState().selectedStructureId);
await page.locator(".hv-info-card .hv-close").click();
await page.waitForTimeout(120);

await page.evaluate(() => window.__hexvolt.tap(0, 0));
await page.waitForTimeout(250);
await page.screenshot({ path: `${outDir}/hexvolt_cyber_inspector.png` });

const fonts = await page.evaluate(() => {
  const hud = getComputedStyle(document.querySelector(".hv-stat-i"));
  const title = getComputedStyle(document.querySelector(".hv-mode"));
  return { hud: hud.fontFamily, dock: title.fontFamily };
});

const errors = logs.filter((l) => l.type === "error" || l.type === "pageerror");
const result = { buildCard, afterBuildHold, wireCard, placedCard, afterPlacedHold, fonts, errors };
console.log(JSON.stringify(result, null, 2));
await browser.close();

const fail =
  errors.length ||
  !buildCard.on ||
  !/Water Mill/i.test(buildCard.title) ||
  buildCard.buildKind ||
  afterBuildHold ||
  !wireCard.on ||
  !/Copper/i.test(wireCard.title) ||
  !placedCard.on ||
  !/Headquarters/i.test(placedCard.title) ||
  afterPlacedHold ||
  !/JetBrains Mono/i.test(fonts.hud) ||
  !/Orbitron/i.test(fonts.dock);
if (fail) process.exit(1);
