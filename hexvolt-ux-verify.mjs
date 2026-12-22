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
page.on("crash", () => logs.push({ type: "crash", text: "page crashed" }));

await page.goto(url, { waitUntil: "networkidle", timeout: 30000 });
await page.waitForTimeout(700);
const skip = page.getByRole("button", { name: "Skip" });
if (await skip.count()) await skip.click();
await page.waitForTimeout(400);

const dock = await page.evaluate(() => {
  const buttons = [...document.querySelectorAll(".hv-dock button")].map((b) => ({
    label: (b.getAttribute("aria-label") || b.textContent || "").trim(),
    text: (b.textContent || "").trim(),
  }));
  const labels = buttons.map((b) => b.label);
  return {
    buttons,
    hasInspect: labels.some((l) => /inspect/i.test(l)),
    hasExpand: labels.some((l) => /expand|claim/i.test(l)),
    hasUpgrade: labels.some((l) => /upgrade/i.test(l)),
    hasPipe: labels.some((l) => /^pipe$/i.test(l)),
    hasBuild: labels.some((l) => /^build$/i.test(l)),
    hasWire: labels.some((l) => /^wire$/i.test(l)),
    hasWave: labels.some((l) => /wave/i.test(l)),
    count: buttons.length,
    dockH: document.querySelector(".hv-dock")?.getBoundingClientRect().height ?? 0,
    hudH: document.querySelector(".hv-hud")?.getBoundingClientRect().height ?? 0,
  };
});
await page.screenshot({ path: `${outDir}/hexvolt_dock_three.png`, fullPage: false });

const frontier = await page.evaluate(() => {
  const state = window.__hexvolt.getState();
  const ironBefore = state.iron;
  let target = null;
  for (const tile of state.tiles.values()) {
    if (tile.claimed || !tile.visible) continue;
    const adj = [
      [1, 0],
      [1, -1],
      [0, -1],
      [-1, 0],
      [-1, 1],
      [0, 1],
    ].some(([dq, dr]) => state.tiles.get(`${tile.q + dq},${tile.r + dr}`)?.claimed);
    if (adj) {
      target = { q: tile.q, r: tile.r };
      break;
    }
  }
  if (!target) return { error: "no frontier" };
  window.__hexvolt.tap(target.q, target.r);
  const after = window.__hexvolt.getState();
  const tile = after.tiles.get(`${target.q},${target.r}`);
  return {
    target,
    claimed: Boolean(tile?.claimed),
    ironBefore,
    ironAfter: after.iron,
    selected: after.selectedHex,
  };
});
await page.waitForTimeout(250);
const expandUi = await page.evaluate(() => {
  const inspect = document.querySelector(".hv-inspect.is-on");
  const expand = [...document.querySelectorAll(".hv-inspect button")].find((b) => /Expand/i.test(b.textContent || ""));
  return {
    inspectOn: Boolean(inspect),
    title: document.querySelector(".hv-inspect h2")?.textContent ?? "",
    line: document.querySelector(".hv-inspect-line")?.textContent ?? "",
    expandText: expand?.textContent ?? "",
    expandHidden: expand ? expand.hidden : true,
  };
});
await page.screenshot({ path: `${outDir}/hexvolt_expand_strip.png`, fullPage: false });

const claimed = await page.evaluate(() => {
  const before = window.__hexvolt.getState();
  const hex = before.selectedHex;
  const ironBefore = before.iron;
  const msg = window.__hexvolt.expandSelected();
  const after = window.__hexvolt.getState();
  const tile = hex ? after.tiles.get(`${hex.q},${hex.r}`) : null;
  return { msg, claimed: Boolean(tile?.claimed), ironBefore, ironAfter: after.iron };
});

await page.getByRole("button", { name: "Build" }).click();
await page.waitForTimeout(200);
await page.getByRole("button", { name: "Turrets" }).click();
await page.waitForTimeout(120);
await page.getByRole("button", { name: "Pulse" }).click();
await page.waitForTimeout(250);

const placePreview = await page.evaluate(() => {
  const state = window.__hexvolt.getState();
  const before = state.structures.size;
  let valid = null;
  let invalid = null;
  for (const tile of state.tiles.values()) {
    if (!tile.claimed || tile.structureId || tile.impassable) continue;
    if (!valid) valid = { q: tile.q, r: tile.r };
  }
  for (const tile of state.tiles.values()) {
    if (!tile.claimed) {
      invalid = { q: tile.q, r: tile.r };
      break;
    }
  }
  if (invalid) window.__hexvolt.tap(invalid.q, invalid.r);
  const afterInvalid = window.__hexvolt.getState();
  const pendingAfterInvalid = afterInvalid.pendingBuildHex;
  if (valid) window.__hexvolt.tap(valid.q, valid.r);
  const afterValid = window.__hexvolt.getState();
  return {
    before,
    afterTap: afterValid.structures.size,
    pending: afterValid.pendingBuildHex,
    pendingAfterInvalid,
    valid,
    invalid,
    mode: afterValid.mode,
    buildKind: afterValid.buildKind,
  };
});
await page.waitForTimeout(300);
const confirmUi = await page.evaluate(() => {
  const confirm = document.querySelector(".hv-confirm.is-on");
  const btn = document.querySelector(".hv-confirm-build");
  return {
    on: Boolean(confirm),
    text: btn?.textContent ?? "",
    cancel: Boolean(document.querySelector(".hv-confirm-cancel")),
  };
});
await page.screenshot({ path: `${outDir}/hexvolt_place_confirm.png`, fullPage: false });

const placed = await page.evaluate(() => {
  const before = window.__hexvolt.getState().structures.size;
  const msg = window.__hexvolt.confirmBuild();
  const after = window.__hexvolt.getState();
  return {
    msg,
    before,
    after: after.structures.size,
    pending: after.pendingBuildHex,
    drop: [...after.structures.values()].some((s) => (s.dropT ?? 0) > 0),
  };
});
await page.waitForTimeout(200);

const powerSetup = await page.evaluate(() => {
  const api = window.__hexvolt;
  api.setMode("inspect");
  const millErr = api.place("waterMill", 1, 0);
  const pulse = [...api.getState().structures.values()].find((s) => s.kind === "pulse");
  const mill = [...api.getState().structures.values()].find((s) => s.kind === "waterMill");
  const wired = pulse && mill ? api.wire(mill.id, pulse.id) && api.wire("hq", mill.id) : false;
  return { millErr, pulse: pulse?.id ?? null, mill: mill?.id ?? null, wired };
});
await page.waitForTimeout(900);

const hqInspect = await page.evaluate(() => {
  window.__hexvolt.tap(0, 0);
  return true;
});
await page.waitForTimeout(250);
const utilUi = await page.evaluate(() => {
  const util = document.querySelector(".hv-inspect .hv-meter-box:not([hidden]) .hv-meter-label");
  const labels = [...document.querySelectorAll(".hv-inspect .hv-meter-label")].map((n) => n.textContent);
  return {
    title: document.querySelector(".hv-inspect h2")?.textContent ?? "",
    labels,
    util: labels.find((t) => /Utilization/i.test(t || "")) ?? "",
  };
});
await page.screenshot({ path: `${outDir}/hexvolt_hq_utilization.png`, fullPage: false });

const turretInspect = await page.evaluate(() => {
  const pulse = [...window.__hexvolt.getState().structures.values()].find((s) => s.kind === "pulse");
  if (pulse) window.__hexvolt.tap(pulse.q, pulse.r);
  return pulse ? { q: pulse.q, r: pulse.r } : null;
});
await page.waitForTimeout(700);
const turretUi = await page.evaluate(() => {
  const labels = [...document.querySelectorAll(".hv-inspect .hv-meter-label")].map((n) => n.textContent);
  const upgrade = [...document.querySelectorAll(".hv-inspect button")].find((b) => /Upgrade/i.test(b.textContent || ""));
  const tiers = [...document.querySelectorAll(".hv-tier")].map((n) => n.textContent);
  return {
    title: document.querySelector(".hv-inspect h2")?.textContent ?? "",
    labels,
    power: labels.find((t) => /Power:/i.test(t || "")) ?? "",
    special: labels.find((t) => /Special:/i.test(t || "")) ?? "",
    upgrade: upgrade?.textContent ?? "",
    tiers,
  };
});
await page.screenshot({ path: `${outDir}/hexvolt_turret_power.png`, fullPage: false });

const wireUi = await page.evaluate(() => {
  const state = window.__hexvolt.getState();
  const wire = state.wires[0];
  if (!wire) return { error: "no wire" };
  const a = state.structures.get(wire.a);
  const b = state.structures.get(wire.b);
  if (!a || !b) return { error: "missing ends" };
  const ax = Math.sqrt(3) * 28 * (a.q + a.r / 2);
  const ay = 1.5 * 28 * a.r;
  const bx = Math.sqrt(3) * 28 * (b.q + b.r / 2);
  const by = 1.5 * 28 * b.r;
  const mx = (ax + bx) / 2;
  const my = (ay + by) / 2;
  window.__hexvolt.setMode("inspect");
  window.__hexvolt.tap(a.q, a.r, mx, my);
  const after = window.__hexvolt.getState();
  return {
    wireId: wire.id,
    selected: after.selectedWireId,
    selectedStructure: after.selectedStructureId,
    flow: wire.flowW,
    cap: wire.capacityW,
  };
});
await page.waitForTimeout(250);
const wireStrip = await page.evaluate(() => {
  const del = [...document.querySelectorAll(".hv-inspect button")].find((b) => /Delete Wire/i.test(b.textContent || ""));
  const line = document.querySelector(".hv-inspect-line")?.textContent ?? "";
  return {
    title: document.querySelector(".hv-inspect h2")?.textContent ?? "",
    line,
    deleteText: del?.textContent ?? "",
    deleteHidden: del ? del.hidden : true,
    inspectOn: Boolean(document.querySelector(".hv-inspect.is-on")),
  };
});
await page.screenshot({ path: `${outDir}/hexvolt_wire_delete.png`, fullPage: false });

const deleted = await page.evaluate(() => {
  const before = window.__hexvolt.getState().wires.length;
  const ironBefore = window.__hexvolt.getState().iron;
  const msg = window.__hexvolt.deleteWire();
  const after = window.__hexvolt.getState();
  return { msg, before, after: after.wires.length, ironBefore, ironAfter: after.iron };
});

await page.evaluate(() => {
  const api = window.__hexvolt;
  const pulse = [...api.getState().structures.values()].find((s) => s.kind === "pulse");
  const mill = [...api.getState().structures.values()].find((s) => s.kind === "waterMill");
  if (pulse && mill) {
    api.wire(mill.id, pulse.id);
    api.wire("hq", mill.id);
  }
  api.startWave();
});
await page.waitForTimeout(5200);
const special = await page.evaluate(() => {
  const pulse = [...window.__hexvolt.getState().structures.values()].find((s) => s.kind === "pulse");
  return {
    phase: window.__hexvolt.getState().phase,
    specialCharge: pulse?.specialCharge ?? 0,
    powerFill: pulse?.powerFill ?? 0,
    floats: window.__hexvolt.getState().floats.map((f) => f.text),
    shake: window.__hexvolt.getState().shake,
  };
});
await page.screenshot({ path: `${outDir}/hexvolt_special_combat.png`, fullPage: false });

const errors = logs.filter((l) => l.type === "error" || l.type === "pageerror" || l.type === "crash");
const result = {
  dock,
  frontier,
  expandUi,
  claimed,
  placePreview,
  confirmUi,
  placed,
  powerSetup,
  hqInspect,
  utilUi,
  turretInspect,
  turretUi,
  wireUi,
  wireStrip,
  deleted,
  special,
  errors,
};
console.log(JSON.stringify(result, null, 2));
await browser.close();

const fail =
  errors.length ||
  dock.count !== 3 ||
  dock.hasInspect ||
  dock.hasExpand ||
  dock.hasUpgrade ||
  dock.hasPipe ||
  !dock.hasBuild ||
  !dock.hasWire ||
  !dock.hasWave ||
  frontier.claimed ||
  frontier.ironAfter !== frontier.ironBefore ||
  !expandUi.inspectOn ||
  expandUi.expandHidden ||
  !/Expand ·/.test(expandUi.expandText) ||
  !claimed.claimed ||
  claimed.ironAfter >= claimed.ironBefore ||
  placePreview.afterTap !== placePreview.before ||
  !placePreview.pending ||
  placePreview.pendingAfterInvalid ||
  !confirmUi.on ||
  !/Build Pulse/.test(confirmUi.text) ||
  placed.after !== placed.before + 1 ||
  placed.pending ||
  !/Utilization/.test(utilUi.util) ||
  !/Power:/.test(turretUi.power) ||
  !/Special:/.test(turretUi.special) ||
  !/Upgrade/.test(turretUi.upgrade) ||
  wireUi.selected !== wireUi.wireId ||
  wireStrip.deleteHidden ||
  !/Delete Wire/.test(wireStrip.deleteText) ||
  deleted.after !== deleted.before - 1;
if (fail) process.exit(1);
