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

const dock = await page.evaluate(() => {
  const buttons = [...document.querySelectorAll(".hv-dock button")].map((b) => ({
    text: (b.textContent || "").replace(/\s+/g, " ").trim(),
    label: b.getAttribute("aria-label") || "",
  }));
  return {
    buttons,
    wireDock: buttons.some((b) => /^wire$/i.test(b.text) || /^wire$/i.test(b.label)),
    build: buttons.some((b) => /build/i.test(b.text) || /build/i.test(b.label)),
    wave: buttons.some((b) => /wave/i.test(b.text) || /wave/i.test(b.label)),
  };
});

await page.getByRole("button", { name: "Build", exact: true }).click();
await page.waitForTimeout(250);
await page.getByRole("button", { name: "Wires & Pipes" }).click();
await page.waitForTimeout(200);

const links = await page.evaluate(() => {
  const chips = [...document.querySelectorAll(".hv-build-chips .hv-chip")].filter((n) => !n.hidden);
  return chips.map((c) => ({
    label: c.getAttribute("aria-label") || "",
    text: (c.textContent || "").replace(/\s+/g, " ").trim(),
    hidden: c.hidden,
  }));
});
await page.screenshot({ path: `${outDir}/hexvolt_wires_pipes_build.png` });

async function closeOverlays() {
  await page.evaluate(() => {
    document.querySelector(".hv-stat-tip .hv-close")?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    document.querySelector(".hv-info-card .hv-close")?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  });
  await page.waitForTimeout(80);
}

async function ensureBuildOpen() {
  await closeOverlays();
  const open = await page.evaluate(() => document.querySelector(".hv-build")?.classList.contains("is-on"));
  if (!open) {
    await page.getByRole("button", { name: "Build", exact: true }).click();
    await page.waitForTimeout(150);
  }
}

async function longPress(locator, ms = 460) {
  const box = await locator.boundingBox();
  if (!box) throw new Error("missing box");
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.waitForTimeout(ms);
}

const copper = page.getByRole("button", { name: "Copper Wire" });
await longPress(copper);
await page.waitForTimeout(180);
const copperCard = await page.evaluate(() => ({
  on: Boolean(document.querySelector(".hv-info.is-on")),
  title: document.querySelector(".hv-info-card h2")?.textContent ?? "",
  squares: [...document.querySelectorAll(".hv-info-stats .hv-stat-sq")].map((n) => ({
    kind: n.dataset.kind,
    label: n.querySelector(".hv-stat-lab")?.textContent ?? "",
    value: n.querySelector(".hv-stat-val")?.textContent ?? "",
  })),
  mode: window.__hexvolt.getState().mode,
}));
await page.screenshot({ path: `${outDir}/hexvolt_longpress_copper_stats.png` });

const powerSq = page.locator(".hv-info-stats .hv-stat-power").first();
await page.mouse.up();
await page.waitForTimeout(80);
await longPress(powerSq, 420);
await page.waitForTimeout(160);
const statTip = await page.evaluate(() => ({
  on: Boolean(document.querySelector(".hv-stat-tip.is-on")),
  title: document.querySelector(".hv-stat-tip-card h2")?.textContent ?? "",
  body: document.querySelector(".hv-stat-tip-body")?.textContent ?? "",
  infoStill: Boolean(document.querySelector(".hv-info.is-on")),
}));
await page.screenshot({ path: `${outDir}/hexvolt_stat_tip_power.png` });
await page.mouse.up();
await page.locator(".hv-stat-tip .hv-close").click();
await page.waitForTimeout(120);
await page.locator(".hv-info-card .hv-close").click();
await page.waitForTimeout(120);

const pipeChip = page.getByRole("button", { name: "Resource Pipe" });
await longPress(pipeChip);
await page.waitForTimeout(180);
const pipeCard = await page.evaluate(() => ({
  on: Boolean(document.querySelector(".hv-info.is-on")),
  title: document.querySelector(".hv-info-card h2")?.textContent ?? "",
  squares: document.querySelectorAll(".hv-info-stats .hv-stat-sq").length,
}));
await page.mouse.up();
await page.evaluate(() => {
  document.querySelector(".hv-stat-tip .hv-close")?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  document.querySelector(".hv-info-card .hv-close")?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
});
await page.waitForTimeout(120);

const setup = await page.evaluate(() => {
  const api = window.__hexvolt;
  const state = api.getState();
  const HEX = [
    { q: 1, r: 0 },
    { q: 1, r: -1 },
    { q: 0, r: -1 },
    { q: -1, r: 0 },
    { q: -1, r: 1 },
    { q: 0, r: 1 },
  ];
  const key = (q, r) => `${q},${r}`;
  const dist = (a, b) => {
    const dq = a.q - b.q;
    const dr = a.r - b.r;
    return (Math.abs(dq) + Math.abs(dr) + Math.abs(-dq - dr)) / 2;
  };
  const neighbors = (h) => HEX.map((d) => ({ q: h.q + d.q, r: h.r + d.r }));
  const iron = [...state.tiles.values()]
    .filter((t) => t.resource === "iron" && !t.impassable)
    .sort((a, b) => dist(a, { q: 0, r: 0 }) - dist(b, { q: 0, r: 0 }))[0];
  if (!iron) return { error: "no iron" };

  const path = [];
  let cur = { q: iron.q, r: iron.r };
  const guard = new Set();
  while (!(cur.q === 0 && cur.r === 0) && guard.size < 40) {
    guard.add(key(cur.q, cur.r));
    path.push(cur);
    const opts = neighbors(cur)
      .map((n) => state.tiles.get(key(n.q, n.r)))
      .filter((t) => t && !t.impassable)
      .sort((a, b) => dist(a, { q: 0, r: 0 }) - dist(b, { q: 0, r: 0 }));
    const next = opts[0];
    if (!next) break;
    cur = { q: next.q, r: next.r };
  }
  path.reverse();
  const claims = [];
  for (const hex of path) {
    const tile = api.getState().tiles.get(key(hex.q, hex.r));
    if (tile && !tile.claimed) {
      const err = api.claim(hex.q, hex.r);
      claims.push({ hex, err });
      if (err) return { error: `claim ${hex.q},${hex.r}: ${err}`, claims };
    }
  }
  const placeEx = api.place("extractor", iron.q, iron.r);
  if (placeEx) return { error: `extractor: ${placeEx}`, iron, claims };

  const afterEx = api.getState();
  const extractor = [...afterEx.structures.values()].find((s) => s.kind === "extractor");
  let pylon = null;
  if (dist(extractor, { q: 0, r: 0 }) > 3.05) {
    const candidates = [...afterEx.tiles.values()].filter(
      (t) => t.claimed && !t.structureId && !t.impassable && dist(t, extractor) <= 3.4 && dist(t, { q: 0, r: 0 }) <= 3.05,
    );
    candidates.sort((a, b) => dist(a, extractor) + dist(a, { q: 0, r: 0 }) - (dist(b, extractor) + dist(b, { q: 0, r: 0 })));
    const spot = candidates[0];
    if (!spot) return { error: "no pylon spot", extractor };
    const err = api.place("pylon", spot.q, spot.r);
    if (err) return { error: `pylon: ${err}`, spot };
    pylon = [...api.getState().structures.values()].find((s) => s.kind === "pylon");
  }

  const pulseSpot = [...api.getState().tiles.values()].find(
    (t) => t.claimed && !t.structureId && !t.impassable && dist(t, { q: 0, r: 0 }) === 1,
  );
  if (!pulseSpot) return { error: "no pulse spot" };
  const pulseErr = api.place("pulse", pulseSpot.q, pulseSpot.r);
  if (pulseErr) return { error: `pulse: ${pulseErr}` };
  const pulse = [...api.getState().structures.values()].find((s) => s.kind === "pulse");

  const wires = [];
  if (pylon) {
    wires.push({ a: "hq", b: pylon.id, ok: api.wire("hq", pylon.id) });
    wires.push({ a: pylon.id, b: extractor.id, ok: api.wire(pylon.id, extractor.id) });
  } else {
    wires.push({ a: "hq", b: extractor.id, ok: api.wire("hq", extractor.id) });
  }
  return {
    iron: { q: iron.q, r: iron.r },
    extractor: { id: extractor.id, q: extractor.q, r: extractor.r },
    pylon: pylon ? { id: pylon.id, q: pylon.q, r: pylon.r } : null,
    pulse: { id: pulse.id, q: pulse.q, r: pulse.r },
    wires,
    claims,
  };
});

if (setup.error) {
  console.log(JSON.stringify({ dock, links, copperCard, statTip, pipeCard, setup, errors: logs.filter((l) => l.type === "error" || l.type === "pageerror") }, null, 2));
  await browser.close();
  process.exit(1);
}

await ensureBuildOpen();
await page.getByRole("button", { name: "Wires & Pipes" }).click();
await page.getByRole("button", { name: "Resource Pipe" }).click();
await page.waitForTimeout(150);
const pipeMode = await page.evaluate(() => ({
  mode: window.__hexvolt.getState().mode,
  prompt: document.querySelector(".hv-link-prompt")?.textContent ?? "",
  promptOn: document.querySelector(".hv-link-prompt")?.classList.contains("is-on") ?? false,
}));

const pipeConnect = await page.evaluate((setup) => {
  const api = window.__hexvolt;
  const first = api.tap(setup.extractor.q, setup.extractor.r);
  const mid = setup.pylon ? api.tap(setup.pylon.q, setup.pylon.r) : api.tap(0, 0);
  const last = setup.pylon ? api.tap(0, 0) : null;
  const state = api.getState();
  return {
    first,
    mid,
    last,
    pipes: state.pipes.map((p) => ({ id: p.id, a: p.a, b: p.b })),
    prompt: document.querySelector(".hv-link-prompt")?.textContent ?? "",
  };
}, setup);

const ironBefore = await page.evaluate(() => window.__hexvolt.getState().iron);
await page.waitForTimeout(2800);
const flow = await page.evaluate((setup) => {
  const state = window.__hexvolt.getState();
  const extractor = state.structures.get(setup.extractor.id);
  return {
    packets: state.packets.length,
    iron: state.iron,
    powered: extractor?.powered ?? false,
    pipes: state.pipes.length,
    pipeMeshesHint: state.pipes.length > 0,
  };
}, setup);
flow.ironBefore = ironBefore;
await page.screenshot({ path: `${outDir}/hexvolt_pipe_flow.png` });

await page.evaluate(() => window.__hexvolt.setMode("inspect"));
await page.waitForTimeout(120);
const pipeSelect = await page.evaluate((setup) => {
  const api = window.__hexvolt;
  const state = api.getState();
  const pipe = state.pipes[0];
  const a = state.structures.get(pipe.a);
  const b = state.structures.get(pipe.b);
  const hexToPixel = (q, r) => ({
    x: 28 * (Math.sqrt(3) * q + (Math.sqrt(3) / 2) * r),
    y: 28 * ((3 / 2) * r),
  });
  const pa = hexToPixel(a.q, a.r);
  const pb = hexToPixel(b.q, b.r);
  const mx = (pa.x + pb.x) / 2;
  const my = (pa.y + pb.y) / 2;
  const msg = api.tap(a.q, a.r, mx, my);
  return { msg, selectedPipeId: api.getState().selectedPipeId };
}, setup);
await page.waitForTimeout(250);
const pipeInspect = await page.evaluate(() => ({
  selectedPipeId: window.__hexvolt.getState().selectedPipeId,
  inspectOn: document.querySelector(".hv-inspect")?.classList.contains("is-on") ?? false,
  deleteText: [...document.querySelectorAll("button")].some((btn) => (btn.textContent || "").includes("Delete Pipe") && !btn.hidden),
  squares: document.querySelectorAll(".hv-inspect-stats .hv-stat-sq").length,
}));
await page.screenshot({ path: `${outDir}/hexvolt_pipe_selected.png` });

await ensureBuildOpen();
await page.getByRole("button", { name: "Wires & Pipes" }).click();
await page.getByRole("button", { name: "Copper Wire" }).click();
await page.waitForTimeout(120);
const wireConnect = await page.evaluate((setup) => {
  const api = window.__hexvolt;
  const before = api.getState().wires.length;
  const first = api.tap(0, 0);
  const prompt = document.querySelector(".hv-link-prompt")?.textContent ?? "";
  const second = api.tap(setup.pulse.q, setup.pulse.r);
  const state = api.getState();
  const pulse = state.structures.get(setup.pulse.id);
  return {
    first,
    prompt,
    second,
    before,
    wires: state.wires.length,
    powered: pulse?.powered ?? false,
    powerRatio: pulse?.powerRatio ?? 0,
    received: pulse ? true : false,
  };
}, setup);
await page.waitForTimeout(400);
await page.evaluate((setup) => {
  window.__hexvolt.setMode("inspect");
  window.__hexvolt.tap(setup.pulse.q, setup.pulse.r);
}, setup);
await page.waitForTimeout(200);
const turretInspect = await page.evaluate(() => ({
  title: document.querySelector(".hv-inspect h2")?.textContent ?? "",
  squares: [...document.querySelectorAll(".hv-inspect-stats .hv-stat-sq")].map((n) => ({
    kind: n.dataset.kind,
    label: n.querySelector(".hv-stat-lab")?.textContent ?? "",
    value: n.querySelector(".hv-stat-val")?.textContent ?? "",
  })),
  badge: document.querySelector(".hv-inspect .hv-badge")?.textContent ?? "",
}));
await page.screenshot({ path: `${outDir}/hexvolt_turret_stat_squares.png` });

const dmgSq = page.locator(".hv-inspect-stats .hv-stat-damage").first();
await longPress(dmgSq, 420);
await page.waitForTimeout(160);
const inspectTip = await page.evaluate(() => ({
  on: Boolean(document.querySelector(".hv-stat-tip.is-on")),
  title: document.querySelector(".hv-stat-tip-card h2")?.textContent ?? "",
  body: document.querySelector(".hv-stat-tip-body")?.textContent ?? "",
}));
await page.screenshot({ path: `${outDir}/hexvolt_stat_tip_damage.png` });
await page.mouse.up();
await page.locator(".hv-stat-tip .hv-close").click();

const errors = logs.filter((l) => l.type === "error" || l.type === "pageerror");
const result = {
  dock,
  links,
  copperCard,
  statTip,
  pipeCard,
  setup,
  pipeMode,
  pipeConnect,
  flow,
  pipeSelect,
  pipeInspect,
  wireConnect,
  turretInspect,
  inspectTip,
  errors,
};
console.log(JSON.stringify(result, null, 2));
await browser.close();

const labels = links.map((c) => c.label);
const fail =
  errors.length ||
  dock.wireDock ||
  !dock.build ||
  !dock.wave ||
  !labels.includes("Copper Wire") ||
  !labels.includes("HV Armored Cable") ||
  !labels.includes("Superconductor Conduit") ||
  !labels.includes("Resource Pipe") ||
  !copperCard.on ||
  !/Copper/i.test(copperCard.title) ||
  copperCard.squares.length < 3 ||
  copperCard.mode === "wire" ||
  !statTip.on ||
  !/Power/i.test(statTip.title) ||
  !statTip.infoStill ||
  !pipeCard.on ||
  !/Resource Pipe/i.test(pipeCard.title) ||
  pipeMode.mode !== "pipe" ||
  !pipeConnect.pipes.length ||
  flow.pipes < 1 ||
  !flow.powered ||
  !(flow.packets > 0 || flow.iron > flow.ironBefore) ||
  !pipeSelect.selectedPipeId ||
  !pipeInspect.deleteText ||
  wireConnect.wires <= wireConnect.before ||
  !wireConnect.powered ||
  turretInspect.squares.length < 4 ||
  !inspectTip.on ||
  !/Damage/i.test(inspectTip.title);

if (fail) process.exit(1);
