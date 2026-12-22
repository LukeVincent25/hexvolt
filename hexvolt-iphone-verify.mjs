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

await page.goto(url, { waitUntil: "networkidle", timeout: 30000 });
await page.waitForTimeout(1200);

const canvasInfo = await page.evaluate(() => {
  const canvas = document.querySelector("#game");
  const gl = canvas?.getContext("webgl2") || canvas?.getContext("webgl");
  return {
    hasCanvas: Boolean(canvas),
    w: canvas?.width ?? 0,
    h: canvas?.height ?? 0,
    clientW: canvas?.clientWidth ?? 0,
    clientH: canvas?.clientHeight ?? 0,
    webgl: Boolean(gl),
    renderer: gl ? gl.getParameter(gl.RENDERER) : null,
    state: window.__hexvolt?.getState
      ? {
          tiles: window.__hexvolt.getState().tiles.size,
          seed: window.__hexvolt.getState().seed,
          hq: window.__hexvolt.getState().hqHp,
          paths: window.__hexvolt.getState().pathPreview.length,
        }
      : null,
  };
});

await page.screenshot({ path: `${outDir}/hexvolt3d_load.png`, fullPage: false });

const skip = page.getByRole("button", { name: "Skip" });
if (await skip.count()) await skip.click();
await page.waitForTimeout(400);
await page.screenshot({ path: `${outDir}/hexvolt3d_map.png`, fullPage: false });
await page.getByRole("button", { name: "+" }).click();
await page.getByRole("button", { name: "+" }).click();
await page.waitForTimeout(250);
await page.screenshot({ path: `${outDir}/hexvolt3d_hq.png`, fullPage: false });
await page.getByRole("button", { name: "−" }).click();
await page.getByRole("button", { name: "−" }).click();

await page.getByRole("button", { name: "Build" }).click();
await page.waitForTimeout(200);
await page.locator(".hv-build").evaluate((el) => {
  el.scrollLeft = el.scrollWidth;
});
await page.waitForTimeout(150);
await page.screenshot({ path: `${outDir}/hexvolt3d_build.png`, fullPage: false });

await page.getByRole("button", { name: "Wire" }).click();
await page.waitForTimeout(200);
await page.screenshot({ path: `${outDir}/hexvolt3d_wire.png`, fullPage: false });

await page.getByRole("button", { name: "Inspect" }).click();
await page.getByRole("button", { name: "Send Wave Early" }).click();
await page.waitForTimeout(7000);
await page.screenshot({ path: `${outDir}/hexvolt3d_combat.png`, fullPage: false });

const after = await page.evaluate(() => {
  const s = window.__hexvolt.getState();
  return {
    phase: s.phase,
    wave: s.wave,
    enemies: s.enemies.length,
    structures: s.structures.size,
    biomes: [...s.tiles.values()].reduce((acc, t) => {
      acc[t.biome] = (acc[t.biome] || 0) + 1;
      return acc;
    }, {}),
  };
});

const errors = logs.filter((l) => l.type === "error" || l.type === "pageerror" || l.type === "crash");
const webglErrors = logs.filter((l) => /webgl|three|shader|framebuffer/i.test(l.text));
console.log(JSON.stringify({ canvasInfo, after, errors, webglErrors, logs }, null, 2));
await browser.close();
if (errors.length || !canvasInfo.webgl || !canvasInfo.state) process.exit(1);
