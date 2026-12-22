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
await page.waitForTimeout(800);
const skip = page.getByRole("button", { name: "Skip" });
if (await skip.count()) await skip.click();
await page.waitForTimeout(400);

function overlaps(a, b) {
  if (!a || !b) return false;
  return !(a.right <= b.left || a.left >= b.right || a.bottom <= b.top || a.top >= b.bottom);
}

async function box(sel) {
  return page.evaluate((selector) => {
    const node = document.querySelector(selector);
    if (!node) return null;
    const style = getComputedStyle(node);
    if (style.display === "none" || style.visibility === "hidden" || Number(style.opacity) === 0) return null;
    const r = node.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return null;
    return { left: r.left, top: r.top, right: r.right, bottom: r.bottom, width: r.width, height: r.height };
  }, sel);
}

const playBoxes = {
  hud: await box(".hv-hud"),
  intel: await box(".hv-intel"),
  dock: await box(".hv-dock"),
  zoom: await box(".hv-zoom"),
};
const intelHudOverlap = overlaps(playBoxes.intel, playBoxes.hud);
const intelDockOverlap = overlaps(playBoxes.intel, playBoxes.dock);

await page.getByRole("button", { name: "Build", exact: true }).click();
await page.waitForTimeout(250);
await page.waitForFunction(() => document.querySelectorAll(".hv-build .hv-chip-thumb img").length >= 3, null, { timeout: 12000 }).catch(() => {});
await page.waitForTimeout(400);

const buildState = await page.evaluate(() => {
  const build = document.querySelector(".hv-build");
  const intel = document.querySelector(".hv-intel");
  const cats = [...document.querySelectorAll(".hv-cat")].filter((n) => !n.hidden);
  const chips = [...document.querySelectorAll(".hv-build .hv-chip")].filter((n) => !n.hidden);
  const text = document.body.innerText;
  return {
    buildOn: build?.classList.contains("is-on") ?? false,
    buildH: build?.getBoundingClientRect().height ?? 0,
    intelOn: intel?.classList.contains("is-on") ?? false,
    intelDisplay: intel ? getComputedStyle(intel).display : "",
    cats: cats.map((n) => n.getAttribute("aria-label") || n.textContent),
    chips: chips.map((n) => ({
      name: n.querySelector(".hv-chip-name")?.textContent ?? "",
      img: Boolean(n.querySelector("img")),
      lock: n.querySelector(".hv-chip-lock")?.textContent ?? "",
    })),
    req: /REQ:\s*HQ TIER/i.test(text),
    lockedNames: chips.map((n) => n.querySelector(".hv-chip-name")?.textContent ?? ""),
  };
});

const buildBox = await box(".hv-build");
const catBoxes = await page.evaluate(() =>
  [...document.querySelectorAll(".hv-cat")]
    .filter((n) => !n.hidden)
    .map((n) => {
      const r = n.getBoundingClientRect();
      return { left: r.left, top: r.top, right: r.right, bottom: r.bottom };
    }),
);
const intelBoxWhileBuild = await box(".hv-intel");
const catIntelOverlap = catBoxes.some((cat) => overlaps(cat, intelBoxWhileBuild));
const buildIntelOverlap = overlaps(buildBox, intelBoxWhileBuild);

await page.screenshot({ path: `${outDir}/hexvolt_build_sheet_3d.png`, fullPage: false });

await page.evaluate(() => window.__hexvolt.revealAll());
await page.locator(".hv-build .hv-chip-generators").filter({ hasText: "Solar Array" }).first().click();
await page.waitForTimeout(350);

const placeState = await page.evaluate(() => {
  const build = document.querySelector(".hv-build");
  const confirm = document.querySelector(".hv-confirm");
  const intel = document.querySelector(".hv-intel");
  return {
    buildOn: build?.classList.contains("is-on") ?? false,
    confirmOn: confirm?.classList.contains("is-on") ?? false,
    confirmText: confirm?.innerText ?? "",
    intelOn: intel?.classList.contains("is-on") ?? false,
    mode: window.__hexvolt.getState().mode,
    kind: window.__hexvolt.getState().buildKind,
    cats: [...document.querySelectorAll(".hv-cat-name")].map((n) => n.textContent),
    placing: document.querySelector(".hv-root")?.classList.contains("is-placing") ?? false,
  };
});
await page.screenshot({ path: `${outDir}/hexvolt_place_mode.png`, fullPage: false });

const millHex = await page.evaluate(() => {
  const state = window.__hexvolt.getState();
  window.__hexvolt.revealAll();
  for (const tile of state.tiles.values()) {
    if (tile.claimed && !tile.structureId && tile.biome !== "ridge" && !(tile.q === 0 && tile.r === 0)) {
      return { q: tile.q, r: tile.r };
    }
  }
  return null;
});
if (millHex) {
  await page.evaluate((hex) => {
    const state = window.__hexvolt.getState();
    const tile = [...state.tiles.values()].find((t) => t.q === hex.q && t.r === hex.r);
    if (tile && !tile.claimed) window.__hexvolt.claim(hex.q, hex.r);
    window.__hexvolt.tap(hex.q, hex.r);
  }, millHex);
  await page.waitForTimeout(250);
}
const afterHex = await page.evaluate(() => ({
  pending: window.__hexvolt.getState().pendingBuildHex,
  confirmText: document.querySelector(".hv-confirm")?.innerText ?? "",
  buildOn: document.querySelector(".hv-build")?.classList.contains("is-on") ?? false,
  watts: Boolean(document.querySelector(".hv-confirm .hv-eff")),
  buildBtn: [...document.querySelectorAll(".hv-confirm-build")].some((n) => !n.hidden && /BUILD/i.test(n.textContent || "")),
}));

await page.locator(".hv-confirm-cancel").click();
await page.waitForTimeout(200);
const afterCancel = await page.evaluate(() => ({
  mode: window.__hexvolt.getState().mode,
  kind: window.__hexvolt.getState().buildKind,
  confirmOn: document.querySelector(".hv-confirm")?.classList.contains("is-on") ?? false,
  buildOn: document.querySelector(".hv-build")?.classList.contains("is-on") ?? false,
}));

await page.evaluate(() => window.__hexvolt.tap(0, 0));
await page.waitForTimeout(280);
const hqMenu = await page.evaluate(() => {
  const inspect = document.querySelector(".hv-inspect");
  const text = inspect?.innerText ?? "";
  return {
    on: inspect?.classList.contains("is-on") ?? false,
    title: document.querySelector(".hv-inspect h2")?.textContent ?? "",
    text,
    prose: /next base tier|unlocks|surplus|tap a|charges during|supply surplus/i.test(text),
    hp: Boolean(document.querySelector(".hv-inspect .hv-meter-fill.is-hp")),
    core: document.querySelector(".hv-core-box .hv-meter-label")?.textContent ?? "",
    stats: [...document.querySelectorAll(".hv-inspect .hv-stat-lab")].map((n) => n.textContent),
    pips: document.querySelectorAll(".hv-inspect .hv-tier").length,
  };
});
await page.screenshot({ path: `${outDir}/hexvolt_hq_clean.png`, fullPage: false });

await page.evaluate(() => window.__hexvolt.setHqTier(2));
await page.waitForTimeout(400);
const unlock = await page.evaluate(() => {
  const modal = document.querySelector(".hv-unlock");
  return {
    on: modal?.classList.contains("is-on") ?? false,
    title: document.querySelector(".hv-unlock-title")?.textContent ?? "",
    rows: [...document.querySelectorAll(".hv-unlock-row")].map((n) => ({
      name: n.querySelector("strong")?.textContent ?? "",
      img: Boolean(n.querySelector("img")),
      blurb: n.querySelector("span:last-child")?.textContent ?? "",
    })),
    tier: window.__hexvolt.getState().hqTier,
  };
});
await page.screenshot({ path: `${outDir}/hexvolt_tech_unlock.png`, fullPage: false });

await page.locator(".hv-unlock-btn").click();
await page.waitForTimeout(200);
await page.getByRole("button", { name: "Build", exact: true }).click();
await page.waitForTimeout(200);
await page.locator(".hv-cat-turrets").click();
await page.waitForTimeout(200);
const afterUnlockBuild = await page.evaluate(() => {
  const chips = [...document.querySelectorAll(".hv-build .hv-chip")].filter((n) => !n.hidden);
  return {
    names: chips.map((n) => n.querySelector(".hv-chip-name")?.textContent ?? ""),
    news: chips.filter((n) => n.classList.contains("is-new")).map((n) => n.querySelector(".hv-chip-name")?.textContent ?? ""),
    req: /REQ:\s*HQ TIER/i.test(document.body.innerText),
  };
});

await page.evaluate(() => {
  window.__hexvolt.grant(200, 40, 0);
  const state = window.__hexvolt.getState();
  let spot = null;
  for (const tile of state.tiles.values()) {
    if (tile.claimed && !tile.structureId && tile.biome !== "ridge" && !(tile.q === 0 && tile.r === 0)) {
      spot = { q: tile.q, r: tile.r };
      break;
    }
  }
  if (!spot) {
    for (const tile of state.tiles.values()) {
      if (!tile.structureId && tile.biome !== "ridge" && Math.abs(tile.q) + Math.abs(tile.r) > 0) {
        window.__hexvolt.claim(tile.q, tile.r);
        spot = { q: tile.q, r: tile.r };
        break;
      }
    }
  }
  if (spot) window.__hexvolt.place("pulse", spot.q, spot.r);
  window.__hexvolt.setMode("inspect");
  if (spot) window.__hexvolt.tap(spot.q, spot.r);
});
await page.waitForTimeout(280);
const turretMenu = await page.evaluate(() => {
  const inspect = document.querySelector(".hv-inspect");
  const text = inspect?.innerText ?? "";
  return {
    on: inspect?.classList.contains("is-on") ?? false,
    title: document.querySelector(".hv-inspect h2")?.textContent ?? "",
    text,
    prose: /next:|tap a|long-press|unlocks|behavior/i.test(text),
    stats: document.querySelectorAll(".hv-inspect .hv-stat-sq").length,
    power: Boolean(document.querySelector(".hv-power-box, .hv-inspect .hv-meter-fill.is-charge")),
  };
});
await page.screenshot({ path: `${outDir}/hexvolt_turret_clean.png`, fullPage: false });

const inspectTop = page.locator(".hv-inspect-top");
const topBox = await inspectTop.boundingBox();
if (topBox) {
  await page.mouse.move(topBox.x + 40, topBox.y + topBox.height / 2);
  await page.mouse.down();
  await page.waitForTimeout(480);
  await page.mouse.up();
}
await page.waitForTimeout(250);
const longPress = await page.evaluate(() => ({
  on: document.querySelector(".hv-info")?.classList.contains("is-on") ?? false,
  title: document.querySelector(".hv-info-card h2")?.textContent ?? "",
  body: document.querySelector(".hv-info-body")?.textContent ?? "",
}));
await page.screenshot({ path: `${outDir}/hexvolt_turret_longpress.png`, fullPage: false });

const errors = logs.filter((l) => l.type === "error" || l.type === "pageerror");
const result = {
  playBoxes,
  intelHudOverlap,
  intelDockOverlap,
  buildState,
  catIntelOverlap,
  buildIntelOverlap,
  intelBoxWhileBuild,
  placeState,
  millHex,
  afterHex,
  afterCancel,
  hqMenu,
  unlock,
  afterUnlockBuild,
  turretMenu,
  longPress,
  errors,
  logs: logs.filter((l) => l.type !== "debug" && l.type !== "log").slice(0, 20),
};
fs.writeFileSync(`${outDir}/hexvolt_build_ux_verify.json`, JSON.stringify(result, null, 2));
console.log(JSON.stringify(result, null, 2));
await browser.close();

const fail =
  intelHudOverlap ||
  intelDockOverlap ||
  !buildState.buildOn ||
  buildState.buildH < 500 ||
  buildState.intelOn ||
  catIntelOverlap ||
  buildIntelOverlap ||
  buildState.req ||
  buildState.chips.some((c) => /fusion|mortar|capacitor|rail|cryo|prism/i.test(c.name)) ||
  buildState.chips.filter((c) => c.img).length < 3 ||
  placeState.buildOn ||
  !placeState.confirmOn ||
  !placeState.placing ||
  !afterHex.pending ||
  !afterHex.watts ||
  !afterHex.buildBtn ||
  hqMenu.prose ||
  !hqMenu.hp ||
  !unlock.on ||
  turretMenu.prose ||
  !longPress.on ||
  errors.length > 0;
process.exit(fail ? 1 : 0);
