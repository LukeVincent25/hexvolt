import { chromium } from "playwright";
import fs from "node:fs";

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
  recordVideo: { dir: "/tmp/hexvolt-hq-video", size: { width: 390, height: 844 } },
  userAgent:
    "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
});
const page = await context.newPage();
await page.goto("http://127.0.0.1:4173/", { waitUntil: "networkidle", timeout: 30000 });
await page.evaluate(async () => {
  const regs = await navigator.serviceWorker?.getRegistrations?.();
  if (regs) for (const reg of regs) await reg.unregister();
});
await page.reload({ waitUntil: "networkidle" });
await page.waitForTimeout(600);
const skip = page.getByRole("button", { name: "Skip" });
if (await skip.count()) await skip.click();
await page.waitForTimeout(400);

await page.evaluate(() => window.__hexvolt.tap(0, 0));
await page.waitForTimeout(1000);

await page.getByRole("button", { name: "Build", exact: true }).click();
await page.waitForTimeout(280);
await page.getByRole("button", { name: "Turrets" }).click();
await page.waitForTimeout(700);

const mortar = page.locator(".hv-chip-turrets").filter({ hasText: "Mortar" });
const box = await mortar.boundingBox();
if (box) {
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.waitForTimeout(520);
  await page.mouse.up();
}
await page.waitForTimeout(800);
await page.locator(".hv-info-card .hv-close").click();
await page.waitForTimeout(220);

await page.getByRole("button", { name: "Utility" }).click();
await page.waitForTimeout(650);
await page.screenshot({ path: `${outDir}/hexvolt_hq_locked_capacitor.png` });
await page.getByRole("button", { name: "Wires & Pipes" }).click();
await page.waitForTimeout(650);
await page.locator(".hv-build .hv-collapse").click();
await page.waitForTimeout(220);

await page.getByRole("button", { name: /WAVE/i }).click();
await page.waitForTimeout(650);
await page.evaluate(() => window.__hexvolt.tap(0, 0));
await page.waitForTimeout(2000);

async function chargeTo(target) {
  while (true) {
    const charge = await page.evaluate(() => window.__hexvolt.getState().hqChargeKJ);
    if (charge >= target) break;
    const step = Math.min(180, target - charge);
    await page.evaluate((kj) => window.__hexvolt.chargeHq(kj), step);
    await page.waitForTimeout(220);
  }
}

await chargeTo(2320);
await page.waitForTimeout(350);
await page.screenshot({ path: `${outDir}/hexvolt_hq_t1_core_near_full.png` });

const remain = await page.evaluate(() => Math.max(0, 2500 - window.__hexvolt.getState().hqChargeKJ + 12));
await page.evaluate((kj) => {
  window.__hexvolt.chargeHq(kj);
  window.__hexvolt.tap(0, 0);
}, remain);
await page.waitForTimeout(1600);
await page.screenshot({ path: `${outDir}/hexvolt_hq_t2_unlock_toast.png` });

await page.waitForTimeout(3200);
await page.evaluate(() => document.querySelector(".hv-inspect .hv-close")?.dispatchEvent(new MouseEvent("click", { bubbles: true })));
await page.waitForTimeout(180);
await page.evaluate(() => window.__hexvolt.setZoom(1.7));
await page.waitForTimeout(350);

await page.evaluate(() => {
  const state = window.__hexvolt.getState();
  state.phase = "prep";
  state.enemies = [];
  state.spawnQueue = [];
});
await page.waitForTimeout(280);
await page.getByRole("button", { name: "Build", exact: true }).click();
await page.waitForTimeout(220);
await page.getByRole("button", { name: "Turrets" }).click();
await page.waitForTimeout(850);

const video = page.video();
await context.close();
await browser.close();
const src = await video.path();
fs.copyFileSync(src, `${outDir}/hexvolt_hq_core_fill_to_tier2.webm`);
console.log(src);
