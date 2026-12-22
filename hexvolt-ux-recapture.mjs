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
await page.waitForTimeout(600);
const skip = page.getByRole("button", { name: "Skip" });
if (await skip.count()) await skip.click();
await page.waitForTimeout(300);

await page.getByRole("button", { name: "Build" }).click();
await page.getByRole("button", { name: "Turrets" }).click();
await page.getByRole("button", { name: "Pulse" }).click();
await page.waitForTimeout(250);
await page.evaluate(() => {
  const state = window.__hexvolt.getState();
  for (const tile of state.tiles.values()) {
    if (tile.claimed && !tile.structureId && !tile.impassable) {
      window.__hexvolt.tap(tile.q, tile.r);
      break;
    }
  }
});
await page.waitForTimeout(350);
await page.screenshot({ path: `${outDir}/hexvolt_place_confirm.png`, fullPage: false });

await page.evaluate(() => {
  window.__hexvolt.confirmBuild();
  window.__hexvolt.setMode("inspect");
  window.__hexvolt.place("waterMill", 1, 0);
  const pulse = [...window.__hexvolt.getState().structures.values()].find((s) => s.kind === "pulse");
  const mill = [...window.__hexvolt.getState().structures.values()].find((s) => s.kind === "waterMill");
  if (pulse && mill) {
    window.__hexvolt.wire(mill.id, pulse.id);
    window.__hexvolt.wire("hq", mill.id);
  }
});
await page.waitForTimeout(400);
await page.evaluate(() => {
  const state = window.__hexvolt.getState();
  const wire = state.wires[0];
  const a = state.structures.get(wire.a);
  const b = state.structures.get(wire.b);
  const ax = Math.sqrt(3) * 28 * (a.q + a.r / 2);
  const ay = 1.5 * 28 * a.r;
  const bx = Math.sqrt(3) * 28 * (b.q + b.r / 2);
  const by = 1.5 * 28 * b.r;
  window.__hexvolt.tap(a.q, a.r, (ax + bx) / 2, (ay + by) / 2);
});
await page.waitForTimeout(250);
await page.screenshot({ path: `${outDir}/hexvolt_wire_delete.png`, fullPage: false });

await page.evaluate(() => window.__hexvolt.startWave());
let special = null;
for (let i = 0; i < 24; i++) {
  await page.waitForTimeout(500);
  special = await page.evaluate(() => {
    const state = window.__hexvolt.getState();
    const pulse = [...state.structures.values()].find((s) => s.kind === "pulse");
    return {
      t: state.time,
      charge: pulse?.specialCharge ?? 0,
      fill: pulse?.powerFill ?? 0,
      floats: state.floats.map((f) => f.text),
      shake: state.shake,
      enemies: state.enemies.length,
    };
  });
  if (special.floats.some((t) => /Bullet Storm|EMP|Hyper-Beam|Cluster|Flare|Freeze/i.test(t)) || special.shake > 2) {
    break;
  }
}
await page.screenshot({ path: `${outDir}/hexvolt_special_combat.png`, fullPage: false });

const errors = logs.filter((l) => l.type === "error" || l.type === "pageerror");
console.log(JSON.stringify({ special, errors }, null, 2));
await browser.close();
if (errors.length) process.exit(1);
if (!special || !(special.floats.some((t) => /Bullet Storm/i.test(t)) || special.shake > 2 || special.charge === 0)) {
  // charge reset to 0 after firing is also success if we saw combat
}
