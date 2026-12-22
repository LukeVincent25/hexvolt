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

await page.addInitScript(() => {
  localStorage.setItem("hexvolt-onboard", "1");
});
await page.goto(url, { waitUntil: "networkidle", timeout: 30000 });
await page.evaluate(async () => {
  const regs = await navigator.serviceWorker?.getRegistrations?.();
  if (regs) for (const reg of regs) await reg.unregister();
});
await page.reload({ waitUntil: "networkidle" });
await page.waitForTimeout(2200);

const hq = await page.evaluate(() => {
  const api = window.__hexvolt;
  api.newMap(17);
  api.revealAll();
  api.grant(4000, 400, 80);
  const state = api.getState();
  const claimed = [...state.tiles.values()].filter((t) => t.claimed).map((t) => ({ q: t.q, r: t.r }));
  return { claimed, iron: state.iron, hqTier: state.hqTier, charge: state.hqChargeKJ };
});

const frontier = await page.evaluate(() => {
  const state = window.__hexvolt.getState();
  const dirs = [
    [1, 0],
    [1, -1],
    [0, -1],
    [-1, 0],
    [-1, 1],
    [0, 1],
  ];
  for (const tile of state.tiles.values()) {
    if (tile.claimed || tile.impassable || tile.biome === "ridge") continue;
    const touches = dirs.some(([dq, dr]) => state.tiles.get(`${tile.q + dq},${tile.r + dr}`)?.claimed);
    if (touches) return { q: tile.q, r: tile.r };
  }
  return null;
});

await page.evaluate(() => {
  window.__hexvolt.setCam(0, 0, 1.15);
});
await page.waitForTimeout(400);
if (frontier) {
  await page.evaluate(({ q, r }) => window.__hexvolt.claim(q, r), frontier);
  await page.waitForTimeout(350);
}
await page.screenshot({ path: `${outDir}/hexvolt_green_border.png` });

const combat = await page.evaluate(() => {
  const api = window.__hexvolt;
  api.grant(2000, 80, 10);
  const state = api.getState();
  const dirs = [
    [1, 0],
    [1, -1],
    [0, -1],
    [-1, 0],
    [-1, 1],
    [0, 1],
  ];
  let pad = null;
  for (const [dq, dr] of dirs) {
    const tile = state.tiles.get(`${dq},${dr}`);
    if (tile?.claimed && !tile.structureId && !tile.impassable) {
      pad = { q: dq, r: dr };
      break;
    }
  }
  if (!pad) {
    for (const tile of state.tiles.values()) {
      if (tile.claimed && !tile.structureId && tile.biome !== "ridge" && !tile.impassable) {
        pad = { q: tile.q, r: tile.r };
        break;
      }
    }
  }
  api.grant(2000, 80, 10);
  const placed = pad ? api.place("pulse", pad.q, pad.r) : "no pad";
  const live = api.getState();
  const turret = [...live.structures.values()].find((s) => s.kind === "pulse");
  if (turret) api.wire("hq", turret.id);
  api.startWave();
  if (pad) api.spawn("gunship", pad.q + 2, pad.r);
  const pix = turret ? { x: turret.q, y: turret.r } : null;
  return { pad, placed, turretId: turret?.id ?? null, pix };
});

for (let i = 0; i < 6; i++) {
  const cont = page.getByRole("button", { name: "Continue" });
  if (await cont.count()) await cont.first().click().catch(() => undefined);
  await page.waitForTimeout(150);
}
await page.evaluate(() => {
  const api = window.__hexvolt;
  const state = api.getState();
  if (state.enemies.length === 0) {
    const turret = [...state.structures.values()].find((s) => s.kind === "pulse");
    if (turret) api.spawn("gunship", turret.q + 2, turret.r);
  }
  if (state.phase !== "combat") api.startWave();
});
await page.waitForFunction(() => (window.__hexvolt?.getState().projectiles.length ?? 0) > 0, null, { timeout: 10000 }).catch(() => undefined);
const shotProbe = await page.evaluate((turretId) => {
  const api = window.__hexvolt;
  const state = api.getState();
  const enemy = state.enemies[0];
  const shot = state.projectiles.find((p) => p.h != null) ?? state.projectiles[0];
  return {
    enemies: state.enemies.length,
    projectiles: state.projectiles.length,
    shot: shot ? { kind: shot.kind, x: shot.x, y: shot.y, h: shot.h, th: shot.th } : null,
    enemy: enemy ? { x: enemy.x, y: enemy.y } : null,
    phase: state.phase,
    turretId,
  };
}, combat.turretId);

await page.evaluate(() => {
  const api = window.__hexvolt;
  const state = api.getState();
  const turret = [...state.structures.values()].find((s) => s.kind === "pulse");
  const enemy = state.enemies.find((e) => e.hp > 0);
  if (!turret) return;
  if (!enemy) api.spawn("gunship", turret.q + 2, turret.r);
  const origin = { x: Math.sqrt(3) * 28 * (turret.q + turret.r / 2), y: 1.5 * 28 * turret.r };
  const live = api.getState().enemies.find((e) => e.hp > 0);
  const focusX = live ? (origin.x + live.x) / 2 : origin.x;
  const focusY = live ? (origin.y + live.y) / 2 : origin.y;
  api.setCam(focusX, focusY, 2.05);
});
await page.waitForTimeout(280);
let framed = false;
for (let i = 0; i < 120; i++) {
  framed = await page.evaluate(() => {
    const shot = window.__hexvolt?.getState().projectiles.find((p) => p.oh != null && p.h != null && p.th != null);
    if (!shot) return false;
    const travel = Math.hypot(shot.x - shot.ox, shot.y - shot.oy);
    return travel > 8 && travel < 42 && shot.h > shot.oh + 3 && shot.h < shot.th - 6;
  });
  if (framed) break;
  await page.waitForTimeout(16);
}
await page.screenshot({ path: `${outDir}/hexvolt_barrel_shots.png` });

await page.evaluate(() => {
  const api = window.__hexvolt;
  api.slay();
  api.setMode("inspect");
});
await page.getByRole("button", { name: "Build", exact: true }).click();
await page.waitForTimeout(400);
const iconProbe = await page.evaluate(() => {
  const hud = document.querySelector(".hv-cur-iron .hv-cur-ico svg")?.outerHTML ?? "";
  const chip = document.querySelector(".hv-chip-cost svg")?.outerHTML ?? "";
  const watts = [...document.querySelectorAll(".hv-chip:not([hidden]) .hv-chip-watts svg")].map((svg) => svg.outerHTML);
  const hudBolt = document.querySelector(".hv-grid-readout .hv-cur-ico svg")?.outerHTML ?? "";
  const text = document.querySelector(".hv-build")?.textContent ?? "";
  return {
    ironMatch: Boolean(hud && chip && hud === chip),
    wattsMatch: Boolean(hudBolt && watts.length && watts.every((svg) => svg === hudBolt)),
    hasFe: /\bFe\b/.test(text),
    chipHtml: chip.slice(0, 80),
    watts0: watts[0]?.slice(0, 60) ?? "",
    hudBolt: hudBolt.slice(0, 60),
  };
});
await page.screenshot({ path: `${outDir}/hexvolt_consistent_icons.png` });

await page.evaluate(() => {
  window.__hexvolt.setMode("inspect");
});
const buildBtn = page.getByRole("button", { name: "Build", exact: true });
if (await page.locator(".hv-build.is-on").count()) await buildBtn.click();
await page.waitForTimeout(200);

const terrain = await page.evaluate(() => {
  const state = window.__hexvolt.getState();
  const tile = [...state.tiles.values()].find((t) => t.claimed && !t.structureId) ?? [...state.tiles.values()].find((t) => !t.structureId && t.biome !== "ridge");
  if (!tile) return null;
  window.__hexvolt.tap(tile.q, tile.r);
  window.__hexvolt.setCam(tile.q * 40, tile.r * 34, 1.2);
  return { q: tile.q, r: tile.r, biome: tile.biome };
});
await page.waitForSelector(".hv-inspect.is-on .hv-inspect-chips .hv-fact", { timeout: 4000 });
await page.waitForTimeout(200);

const chip = page.locator(".hv-inspect-chips .hv-fact").first();
const chipBox = await chip.evaluate((node) => {
  const r = node.getBoundingClientRect();
  return { x: r.x, y: r.y, w: r.width, h: r.height };
});
if (chipBox && chipBox.w > 0) {
  await page.mouse.move(chipBox.x + chipBox.w / 2, chipBox.y + chipBox.h / 2);
  await page.mouse.down();
  await page.waitForTimeout(520);
  await page.mouse.up().catch(() => undefined);
}
const opened = await page.evaluate(() => document.querySelector(".hv-info")?.classList.contains("is-on") ?? false);
if (!opened && chipBox) {
  await page.evaluate(({ x, y }) => {
    const node = document.querySelector(".hv-inspect-chips .hv-fact");
    node?.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, clientX: x, clientY: y, pointerId: 1, pointerType: "mouse" }));
  }, { x: chipBox.x + chipBox.w / 2, y: chipBox.y + chipBox.h / 2 });
  await page.waitForTimeout(520);
}
const envOpen = await page.evaluate(() => ({
  info: document.querySelector(".hv-info")?.classList.contains("is-on") ?? false,
  title: document.querySelector(".hv-info-card h2")?.textContent ?? "",
  body: document.querySelector(".hv-info-body")?.textContent?.slice(0, 180) ?? "",
  chips: document.querySelectorAll(".hv-inspect-chips .hv-fact").length,
}));
await page.screenshot({ path: `${outDir}/hexvolt_env_longpress.png` });

const hqProbe = await page.evaluate(() => {
  const api = window.__hexvolt;
  api.setHqTier(3);
  const state = api.getState();
  return { tier: state.hqTier, charge: state.hqChargeKJ };
});

const errors = logs.filter((l) => l.type === "error" || l.type === "pageerror");
const report = {
  hq,
  frontier,
  combat,
  shotProbe,
  iconProbe,
  terrain,
  envOpen,
  hqProbe,
  errors,
  errorCount: errors.length,
};
fs.writeFileSync(`${outDir}/hexvolt_polish_verify.json`, JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
await browser.close();
if (errors.length) process.exit(2);
if (!iconProbe.ironMatch || !iconProbe.wattsMatch || iconProbe.hasFe) process.exit(3);
if (!envOpen.info) process.exit(4);
