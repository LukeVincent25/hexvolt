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
await page.waitForTimeout(900);

const skip = page.getByRole("button", { name: "Skip" });
if (await skip.count()) await skip.click();
await page.waitForTimeout(300);

const boot = await page.evaluate(() => {
  const s = window.__hexvolt.getState();
  const canvas = document.querySelector("#game");
  const gl = canvas?.getContext("webgl2") || canvas?.getContext("webgl");
  return {
    phase: s.phase,
    wave: s.wave,
    prepLeft: s.prepLeft,
    tiles: s.tiles.size,
    webgl: Boolean(gl),
    startText: document.querySelector(".hv-start-label")?.textContent ?? "",
    prepUi: document.body.innerText.includes("Prep "),
    sendEarly: document.body.innerText.includes("Send Wave Early"),
    lockHidden: !document.querySelector(".hv-lock")?.classList.contains("is-on"),
    touchAction: getComputedStyle(canvas).touchAction,
  };
});

await page.waitForTimeout(2500);
const afterWait = await page.evaluate(() => {
  const s = window.__hexvolt.getState();
  return { phase: s.phase, wave: s.wave };
});

await page.screenshot({ path: `${outDir}/hexvolt_playtest_ui_claim.png`, fullPage: false });
await page.getByRole("button", { name: "Expand" }).click();
await page.waitForTimeout(250);
await page.screenshot({ path: `${outDir}/hexvolt_playtest_expand.png`, fullPage: false });
await page.getByRole("button", { name: "Inspect" }).click();

const setup = await page.evaluate(() => {
  const api = window.__hexvolt;
  const s = api.getState();
  const tiles = [...s.tiles.values()];
  const claimed = tiles.filter((t) => t.claimed);
  const claimable = tiles.filter((t) => {
    if (t.claimed) return false;
    const neigh = [
      [1, 0],
      [1, -1],
      [0, -1],
      [-1, 0],
      [-1, 1],
      [0, 1],
    ];
    return neigh.some(([dq, dr]) => s.tiles.get(`${t.q + dq},${t.r + dr}`)?.claimed);
  });
  const firstClaim = claimable.find((t) => !t.impassable && t.biome !== "ridge") ?? claimable[0];
  if (firstClaim) api.claim(firstClaim.q, firstClaim.r);

  const open = [...api.getState().tiles.values()].filter(
    (t) => t.claimed && !t.structureId && !t.impassable && t.biome !== "ridge" && t.biome !== "hq",
  );
  const stream = open.find((t) => t.biome === "stream") ?? open[0];
  const plains = open.find((t) => t.q !== stream.q || t.r !== stream.r) ?? open[1];
  const third = open.find((t) => (t.q !== stream.q || t.r !== stream.r) && (t.q !== plains.q || t.r !== plains.r)) ?? open[2];
  const millErr = stream ? api.place(stream.biome === "stream" ? "waterMill" : "windTurbine", stream.q, stream.r) : "no mill hex";
  const pylonErr = plains ? api.place("pylon", plains.q, plains.r) : "no pylon hex";
  const gunErr = third ? api.place("pulse", third.q, third.r) : "no gun hex";
  const ids = [...api.getState().structures.keys()];
  const mill = [...api.getState().structures.values()].find((x) => x.kind !== "hq" && x.kind !== "pylon" && x.kind !== "pulse");
  const pylon = [...api.getState().structures.values()].find((x) => x.kind === "pylon");
  const gun = [...api.getState().structures.values()].find((x) => x.kind === "pulse");
  const w1 = mill ? api.wire("hq", mill.id) : false;
  const w2 = mill && pylon ? api.wire(mill.id, pylon.id) : pylon ? api.wire("hq", pylon.id) : false;
  const w3 = pylon && gun ? api.wire(pylon.id, gun.id) : gun ? api.wire("hq", gun.id) : false;

  const gunStruct = gun;
  if (gunStruct) {
    gunStruct.tier = 1;
  }
  return {
    firstClaim,
    millErr,
    pylonErr,
    gunErr,
    w1,
    w2,
    w3,
    ids,
    wires: api.getState().wires.length,
    pulses: api.getState().pulses.length,
    flow: api.getState().wires.map((w) => ({ id: w.id, flowW: w.flowW, load: w.load, tier: w.tier })),
    gun: gunStruct ? { id: gunStruct.id, q: gunStruct.q, r: gunStruct.r, tier: gunStruct.tier } : null,
  };
});

await page.evaluate(() => {
  const api = window.__hexvolt;
  const s = api.getState();
  s.selectedHex = null;
  s.selectedStructureId = null;
  s.mode = "build";
  s.buildKind = "tesla";
  const open = [...s.tiles.values()].find((t) => t.claimed && !t.structureId && !t.impassable && t.biome !== "ridge");
  if (open) s.hoverHex = { q: open.q, r: open.r };
  api.setZoom(1.35);
});
await page.getByRole("button", { name: "Build" }).click();
await page.getByRole("button", { name: "Tesla" }).click();
await page.waitForTimeout(400);
await page.screenshot({ path: `${outDir}/hexvolt_playtest_build_ghost.png`, fullPage: false });

await page.evaluate(() => {
  const api = window.__hexvolt;
  const s = api.getState();
  s.mode = "inspect";
  s.buildKind = null;
  const gun = [...s.structures.values()].find((x) => x.kind === "pulse");
  if (gun) {
    gun.tier = 2;
    gun.branch = "a";
    s.selectedHex = { q: gun.q, r: gun.r };
    s.selectedStructureId = gun.id;
    api.setHover(gun.q, gun.r);
    const cam = api.getCam();
    cam.x = 18;
    cam.y = 22;
  }
  api.setZoom(2.15);
});
await page.waitForTimeout(350);
await page.screenshot({ path: `${outDir}/hexvolt_playtest_tier_a.png`, fullPage: false });

await page.evaluate(() => {
  const api = window.__hexvolt;
  const s = api.getState();
  const gun = [...s.structures.values()].find((x) => x.kind === "pulse");
  if (gun) gun.branch = "b";
});
await page.waitForTimeout(250);
await page.screenshot({ path: `${outDir}/hexvolt_playtest_tier_b.png`, fullPage: false });

await page.getByRole("button", { name: /Start Wave/ }).click();
await page.waitForTimeout(500);
const combat = await page.evaluate(() => {
  const s = window.__hexvolt.getState();
  return {
    phase: s.phase,
    wave: s.wave,
    mode: s.mode,
    lock: document.querySelector(".hv-lock")?.classList.contains("is-on") ?? false,
    lockText: document.querySelector(".hv-lock")?.textContent ?? "",
    startHidden: document.querySelector(".hv-start")?.hidden ?? false,
    buildDisabled: document.querySelector('.hv-mode[aria-label="Build"]')?.disabled ?? false,
  };
});

await page.getByRole("button", { name: "Build" }).click({ force: true });
await page.waitForTimeout(200);
const lockedTap = await page.evaluate(() => window.__hexvolt.getState().mode);

await page.evaluate(() => {
  const api = window.__hexvolt;
  const gun = [...api.getState().structures.values()].find((x) => x.kind === "pulse");
  if (gun) {
    api.setHover(gun.q, gun.r);
    const cam = api.getCam();
    cam.x = gun.q * 42;
    cam.y = gun.r * 36;
  }
  const s = api.getState();
  s.selectedHex = null;
  s.selectedStructureId = null;
  api.setZoom(3.6);
});
await page.waitForTimeout(1800);
await page.screenshot({ path: `${outDir}/hexvolt_playtest_wires_zoom.png`, fullPage: false });

const zoomBtn = await page.evaluate(() => window.__hexvolt.getCam().zoom);
await page.getByRole("button", { name: "Zoom in" }).click();
await page.waitForTimeout(250);
const zoomAfterIn = await page.evaluate(() => window.__hexvolt.getCam().zoomTarget);
await page.getByRole("button", { name: "Zoom out" }).click();
await page.getByRole("button", { name: "Zoom out" }).click();
await page.waitForTimeout(250);
const zoomAfterOut = await page.evaluate(() => window.__hexvolt.getCam().zoomTarget);

const after = await page.evaluate(() => {
  const s = window.__hexvolt.getState();
  return {
    phase: s.phase,
    wave: s.wave,
    enemies: s.enemies.length,
    structures: s.structures.size,
    wires: s.wires.length,
    pulses: s.pulses.length,
    zoom: window.__hexvolt.getCam().zoom,
  };
});

const errors = logs.filter((l) => l.type === "error" || l.type === "pageerror" || l.type === "crash");
const result = {
  boot,
  afterWait,
  setup,
  combat,
  lockedTap,
  zoomBtn,
  zoomAfterIn,
  zoomAfterOut,
  after,
  errors,
  logs: logs.filter((l) => l.type !== "debug"),
};
console.log(JSON.stringify(result, null, 2));
await browser.close();

const fail =
  errors.length ||
  !boot.webgl ||
  boot.phase !== "prep" ||
  boot.wave !== 0 ||
  afterWait.wave !== 0 ||
  afterWait.phase !== "prep" ||
  boot.prepUi ||
  boot.sendEarly ||
  !boot.startText.includes("Start Wave") ||
  boot.touchAction !== "none" ||
  combat.phase !== "combat" ||
  !combat.lock ||
  !combat.lockText.includes("Wave Active") ||
  lockedTap !== "inspect" ||
  setup.wires < 1;
if (fail) process.exit(1);
