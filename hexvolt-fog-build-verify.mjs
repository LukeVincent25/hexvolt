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

const vision0 = await page.evaluate(() => {
  const tiles = [...window.__hexvolt.getState().tiles.values()];
  const visible = tiles.filter((t) => t.visible).length;
  const explored = tiles.filter((t) => t.explored).length;
  const fogged = tiles.filter((t) => !t.visible).length;
  const foggedResources = tiles.filter((t) => !t.visible && t.resource).length;
  const foggedPortals = tiles.filter((t) => !t.visible && t.portal).length;
  const claimed = tiles.filter((t) => t.claimed).length;
  const maxVisibleDist = Math.max(
    0,
    ...tiles.filter((t) => t.visible).map((t) => {
      let best = 99;
      for (const o of tiles) {
        if (!o.claimed) continue;
        const dq = t.q - o.q;
        const dr = t.r - o.r;
        const d = (Math.abs(dq) + Math.abs(dr) + Math.abs(-dq - dr)) / 2;
        if (d < best) best = d;
      }
      return best;
    }),
  );
  return {
    total: tiles.length,
    visible,
    explored,
    fogged,
    foggedResources,
    foggedPortals,
    claimed,
    maxVisibleDist,
    pathPreview: window.__hexvolt.getState().pathPreview.length,
    audioBefore: window.__hexvolt.getAudio(),
  };
});

await page.screenshot({ path: `${outDir}/hexvolt_fog_default.png`, fullPage: false });

await page.getByRole("button", { name: "Build" }).click();
await page.waitForTimeout(280);

const buildUi = await page.evaluate(() => {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const hud = document.querySelector(".hv-hud")?.getBoundingClientRect();
  const dock = document.querySelector(".hv-dock")?.getBoundingClientRect();
  const strip = document.querySelector(".hv-build.is-on")?.getBoundingClientRect();
  const cats = [...document.querySelectorAll(".hv-cat")].map((b) => {
    const r = b.getBoundingClientRect();
    const name = b.querySelector(".hv-cat-name");
    return {
      label: b.getAttribute("aria-label"),
      on: b.classList.contains("is-on"),
      w: r.width,
      h: r.height,
      left: r.left,
      right: r.right,
      clipped: r.left < -0.5 || r.right > vw + 0.5 || (name ? name.scrollWidth > name.clientWidth + 1 : false),
      svgFill: Boolean(b.querySelector("svg [fill]")),
    };
  });
  const chips = [...document.querySelectorAll(".hv-build-chips .hv-chip")].filter((c) => !c.hidden).map((c) => ({
    label: c.getAttribute("aria-label"),
    svgFill: Boolean(c.querySelector("svg [fill]")),
    monoStroke: Boolean(c.querySelector("svg[stroke='currentColor']")),
  }));
  const chrome = (hud?.height ?? 0) + (dock?.height ?? 0) + (strip?.height ?? 0);
  return {
    cats,
    chips,
    stripH: strip?.height ?? 0,
    hudH: hud?.height ?? 0,
    dockH: dock?.height ?? 0,
    mapPct: Number((((vh - chrome) / vh) * 100).toFixed(1)),
    audio: window.__hexvolt.getAudio(),
  };
});

await page.screenshot({ path: `${outDir}/hexvolt_fog_build.png`, fullPage: false });

await page.getByRole("button", { name: "Turrets" }).click();
await page.waitForTimeout(180);
const turretChips = await page.evaluate(() =>
  [...document.querySelectorAll(".hv-build-chips .hv-chip")]
    .filter((c) => !c.hidden)
    .map((c) => c.getAttribute("aria-label")),
);
await page.screenshot({ path: `${outDir}/hexvolt_build_turrets.png`, fullPage: false });

await page.getByRole("button", { name: "Utility" }).click();
await page.waitForTimeout(120);
const utilChips = await page.evaluate(() =>
  [...document.querySelectorAll(".hv-build-chips .hv-chip")]
    .filter((c) => !c.hidden)
    .map((c) => c.getAttribute("aria-label")),
);

await page.getByRole("button", { name: "Extractor" }).click();
await page.waitForTimeout(120);
const extractChips = await page.evaluate(() =>
  [...document.querySelectorAll(".hv-build-chips .hv-chip")]
    .filter((c) => !c.hidden)
    .map((c) => c.getAttribute("aria-label")),
);

await page.getByRole("button", { name: "Generators" }).click();
await page.getByRole("button", { name: "Mill" }).click();
await page.evaluate(() => window.__hexvolt.setHover(0, 1));
await page.waitForTimeout(200);
const badge = await page.evaluate(() => {
  const tip = document.querySelector(".hv-tip");
  return {
    text: tip?.textContent ?? "",
    hasIcon: Boolean(tip?.querySelector("svg [fill]")),
  };
});
await page.screenshot({ path: `${outDir}/hexvolt_build_place_badge.png`, fullPage: false });

const claim = await page.evaluate(() => {
  const state = window.__hexvolt.getState();
  const before = [...state.tiles.values()].filter((t) => t.visible).length;
  let target = null;
  for (const tile of state.tiles.values()) {
    if (tile.claimed) continue;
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
  const err = target ? window.__hexvolt.claim(target.q, target.r) : "none";
  const afterTiles = [...window.__hexvolt.getState().tiles.values()];
  return {
    target,
    err,
    before,
    after: afterTiles.filter((t) => t.visible).length,
    claimed: afterTiles.filter((t) => t.claimed).length,
  };
});

await page.getByRole("button", { name: "Menu" }).click();
await page.waitForTimeout(150);
const soundOn = await page.getByRole("button", { name: "Sound ON" }).count();
await page.getByRole("button", { name: "Sound ON" }).click();
await page.waitForTimeout(120);
const soundOff = await page.evaluate(() => window.__hexvolt.getAudio());
await page.getByRole("button", { name: "Sound OFF" }).click();
await page.waitForTimeout(120);
const soundBack = await page.evaluate(() => window.__hexvolt.getAudio());

await page.getByRole("button", { name: /Start Wave|Wave 1/ }).click();
await page.waitForTimeout(500);
await page.screenshot({ path: `${outDir}/hexvolt_fog_combat.png`, fullPage: false });

const errors = logs.filter((l) => l.type === "error" || l.type === "pageerror" || l.type === "crash");
const result = {
  vision0,
  buildUi,
  turretChips,
  utilChips,
  extractChips,
  badge,
  claim,
  soundOn,
  soundOff,
  soundBack,
  errors,
  logs,
};
console.log(JSON.stringify(result, null, 2));
await browser.close();

const fail =
  errors.length ||
  vision0.fogged < 20 ||
  vision0.visible < 7 ||
  vision0.maxVisibleDist > 2 ||
  vision0.foggedResources < 1 ||
  buildUi.cats.length !== 4 ||
  buildUi.cats.some((c) => c.clipped || !c.svgFill) ||
  buildUi.chips.length !== 3 ||
  buildUi.chips.some((c) => !c.svgFill || c.monoStroke) ||
  buildUi.stripH < 96 ||
  buildUi.stripH > 104 ||
  buildUi.mapPct < 76 ||
  turretChips.join() !== "Pulse,Tesla,Rail,Mortar,Cryo,Prism" ||
  utilChips.join() !== "Pylon,Cap" ||
  extractChips.join() !== "Mine" ||
  !badge.hasIcon ||
  claim.err ||
  claim.after <= claim.before ||
  buildUi.audio.state !== "running" ||
  buildUi.audio.muted ||
  soundOff.muted !== true ||
  soundBack.muted !== false ||
  soundBack.state !== "running";
if (fail) process.exit(1);
