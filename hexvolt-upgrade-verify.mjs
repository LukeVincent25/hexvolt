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
const newGame = page.getByRole("button", { name: "New Game" });
if (await newGame.count()) await newGame.click();
await page.waitForTimeout(200);
const skip = page.getByRole("button", { name: "Skip" });
if (await skip.count()) await skip.click();
await page.waitForTimeout(300);

const setup = await page.evaluate(() => {
  const api = window.__hexvolt;
  api.grant(200, 40, 4);
  const state = api.getState();
  const spot = [...state.tiles.values()].find(
    (t) => t.claimed && !t.structureId && !t.impassable && Math.max(Math.abs(t.q), Math.abs(t.r), Math.abs(-t.q - t.r)) === 1,
  );
  if (!spot) return { error: "no pulse spot" };
  const err = api.place("pulse", spot.q, spot.r);
  if (err) return { error: err, spot };
  const pulse = [...api.getState().structures.values()].find((s) => s.kind === "pulse");
  const wired = api.wire("hq", pulse.id);
  api.getState().selectedStructureId = pulse.id;
  api.getState().selectedHex = { q: pulse.q, r: pulse.r };
  api.tap(pulse.q, pulse.r);
  return {
    pulse: { id: pulse.id, q: pulse.q, r: pulse.r },
    wired,
    iron: api.getState().iron,
    crystal: api.getState().crystal,
  };
});

if (setup.error) {
  console.log(JSON.stringify({ setup, errors: logs.filter((l) => l.type === "error" || l.type === "pageerror") }, null, 2));
  await browser.close();
  process.exit(1);
}

await page.waitForTimeout(4200);
await page.evaluate(() => window.__hexvolt.setZoom(1.85));
await page.waitForTimeout(200);

async function snapshot(label) {
  return page.evaluate((label) => {
    const api = window.__hexvolt;
    const state = api.getState();
    const pulse = [...state.structures.values()].find((s) => s.kind === "pulse");
    const btn = [...document.querySelectorAll(".hv-inspect-actions .hv-btn")].find((b) => /upgrade|specialize|max tier/i.test(b.textContent || ""));
    return {
      label,
      tier: pulse?.tier ?? null,
      branch: pulse?.branch ?? null,
      powered: pulse?.powered ?? false,
      powerRatio: pulse?.powerRatio ?? 0,
      drawIdleHint: pulse ? pulse.tier : null,
      firing: pulse?.firing ?? false,
      inspect: document.querySelector(".hv-inspect-line")?.textContent ?? "",
      meta: document.querySelector(".hv-inspect-meta")?.textContent ?? "",
      upgrade: (btn?.textContent || "").replace(/\s+/g, " ").trim(),
      model: pulse ? api.modelInfo(pulse.id) : null,
      projectiles: state.projectiles.map((p) => ({ kind: p.kind, shred: p.shred ?? 0, ricochet: Boolean(p.ricochet) })),
      enemies: state.enemies.map((e) => ({ hp: e.hp, shred: e.shred ?? 0 })),
    };
  }, label);
}

const t1 = await snapshot("t1");
await page.screenshot({ path: `${outDir}/hexvolt_upgrade_t1.png` });
await page.evaluate(() => document.querySelector(".hv-close")?.dispatchEvent(new MouseEvent("click", { bubbles: true })));
await page.waitForTimeout(200);
await page.screenshot({ path: `${outDir}/hexvolt_upgrade_t1_model.png` });
await page.evaluate((id) => {
  const api = window.__hexvolt;
  const pulse = api.getState().structures.get(id);
  if (pulse) api.tap(pulse.q, pulse.r);
}, setup.pulse.id);
await page.waitForTimeout(200);

const clickUpgrade = await page.evaluate(() => {
  const btn = [...document.querySelectorAll(".hv-inspect-actions .hv-btn")].find((b) => /upgrade/i.test(b.textContent || ""));
  btn?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  return (btn?.textContent || "").replace(/\s+/g, " ").trim();
});
await page.waitForTimeout(500);
await page.evaluate((id) => {
  const api = window.__hexvolt;
  const pulse = api.getState().structures.get(id);
  if (pulse) {
    api.getState().selectedStructureId = pulse.id;
    api.tap(pulse.q, pulse.r);
  }
}, setup.pulse.id);
await page.waitForTimeout(250);
const t2 = await snapshot("t2");
await page.screenshot({ path: `${outDir}/hexvolt_upgrade_t2.png` });
await page.evaluate(() => document.querySelector(".hv-close")?.dispatchEvent(new MouseEvent("click", { bubbles: true })));
await page.waitForTimeout(200);
await page.screenshot({ path: `${outDir}/hexvolt_upgrade_t2_model.png` });
await page.evaluate((id) => {
  const api = window.__hexvolt;
  const pulse = api.getState().structures.get(id);
  if (pulse) api.tap(pulse.q, pulse.r);
}, setup.pulse.id);
await page.waitForTimeout(200);

const specialize = await page.evaluate(() => {
  const btn = [...document.querySelectorAll(".hv-inspect-actions .hv-btn")].find((b) => /specialize|upgrade/i.test(b.textContent || ""));
  btn?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  return (btn?.textContent || "").replace(/\s+/g, " ").trim();
});
await page.waitForTimeout(200);
const branchUi = await page.evaluate(() => ({
  hidden: document.querySelector(".hv-branch")?.hidden ?? true,
  a: document.querySelector(".hv-branch-a")?.textContent ?? "",
  b: document.querySelector(".hv-branch-b")?.textContent ?? "",
}));
await page.screenshot({ path: `${outDir}/hexvolt_upgrade_specialize.png` });
await page.locator(".hv-branch-a").click();
await page.waitForTimeout(500);
await page.evaluate((id) => {
  const api = window.__hexvolt;
  const pulse = api.getState().structures.get(id);
  if (pulse) {
    api.getState().selectedStructureId = pulse.id;
    api.tap(pulse.q, pulse.r);
  }
}, setup.pulse.id);
await page.waitForTimeout(250);
const t3 = await snapshot("t3");
await page.screenshot({ path: `${outDir}/hexvolt_upgrade_t3.png` });
await page.evaluate(() => document.querySelector(".hv-close")?.dispatchEvent(new MouseEvent("click", { bubbles: true })));
await page.waitForTimeout(200);
await page.screenshot({ path: `${outDir}/hexvolt_upgrade_t3_model.png` });

await page.evaluate((pulse) => {
  const api = window.__hexvolt;
  api.startWave();
  const state = api.getState();
  const HEX = 28;
  const hexToPixel = (q, r) => ({
    x: HEX * Math.sqrt(3) * (q + r / 2),
    y: HEX * 1.5 * r,
  });
  const origin = hexToPixel(pulse.q, pulse.r);
  for (let i = 0; i < 3; i++) {
    state.enemies.push({
      id: `test_e_${i}`,
      kind: i === 0 ? "brute" : "swarmer",
      x: origin.x + 18 + i * 10,
      y: origin.y + 8,
      hp: 80,
      maxHp: 80,
      shield: 0,
      maxShield: 0,
      speed: 8,
      path: [{ q: 0, r: 0 }],
      pathIndex: 0,
      hitFlash: 0,
      slow: 0,
      frozen: 0,
      recoil: 0,
      shred: 0,
      burn: 0,
      melt: 0,
    });
  }
}, setup.pulse);
await page.waitForTimeout(2200);
const combat = await page.evaluate(() => {
  const api = window.__hexvolt;
  const state = api.getState();
  const pulse = [...state.structures.values()].find((s) => s.kind === "pulse");
  return {
    phase: state.phase,
    enemies: state.enemies.length,
    kills: state.kills,
    firing: pulse?.firing ?? false,
    projectiles: state.projectiles.map((p) => ({ kind: p.kind, shred: p.shred ?? 0, ricochet: Boolean(p.ricochet) })),
    shreds: state.enemies.map((e) => e.shred ?? 0),
    model: pulse ? api.modelInfo(pulse.id) : null,
    tier: pulse?.tier ?? null,
    branch: pulse?.branch ?? null,
  };
});
await page.screenshot({ path: `${outDir}/hexvolt_upgrade_combat.png` });

const errors = logs.filter((l) => l.type === "error" || l.type === "pageerror");
const result = { setup, clickUpgrade, t1, t2, specialize, branchUi, t3, combat, errors };
fs.writeFileSync(`${outDir}/hexvolt_upgrade_verify.json`, JSON.stringify(result, null, 2));
console.log(JSON.stringify(result, null, 2));

const fail = [];
if (errors.length) fail.push(`console errors: ${errors.length}`);
if (t1.tier !== 0) fail.push("expected T1");
if (!/Twin barrels \+ Armor Shred/.test(t1.upgrade) || !/0W/.test(t1.upgrade)) fail.push(`T1 upgrade text: ${t1.upgrade}`);
if ((t1.model?.barrels.length ?? 0) !== 1) fail.push(`T1 barrels ${JSON.stringify(t1.model?.barrels)}`);
if (t2.tier !== 1) fail.push(`T2 tier ${t2.tier}`);
if ((t2.model?.barrels.length ?? 0) < 2) fail.push(`T2 barrels ${JSON.stringify(t2.model?.barrels)}`);
if (!/Gatling Ricochet|Specialize/.test(`${t2.upgrade} ${t2.inspect}`)) fail.push(`T2 preview ${t2.upgrade} ${t2.inspect}`);
if (t3.tier !== 2 || t3.branch !== "a") fail.push(`T3 ${t3.tier} ${t3.branch}`);
if ((t3.model?.barrels.length ?? 0) < 4) fail.push(`T3 barrels ${JSON.stringify(t3.model?.barrels)}`);
if (combat.kills < 1 && combat.enemies < 1) fail.push("combat did not start");
if (!(combat.projectiles.some((p) => p.shred > 0 || p.ricochet) || combat.shreds.some((n) => n > 0) || combat.kills > 0 || combat.firing)) {
  fail.push(`no upgraded combat behavior: ${JSON.stringify(combat)}`);
}
if (!/0W · Twin barrels \+ Armor Shred/.test(t1.upgrade)) fail.push("T1 watt/behavior preview missing");
if (t2.upgrade.includes("Specialize · Specialize")) fail.push(`duplicate specialize label: ${t2.upgrade}`);

await browser.close();
if (fail.length) {
  console.error(fail.join("\n"));
  process.exit(1);
}
