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
await page.waitForTimeout(800);
const skip = page.getByRole("button", { name: "Skip" });
if (await skip.count()) await skip.click();
await page.waitForTimeout(350);

async function measure(label) {
  return page.evaluate((name) => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const hud = document.querySelector(".hv-hud")?.getBoundingClientRect();
    const dock = document.querySelector(".hv-dock")?.getBoundingClientRect();
    const strip = [...document.querySelectorAll(".hv-strip.is-on")][0]?.getBoundingClientRect();
    const inspect = document.querySelector(".hv-inspect.is-on")?.getBoundingClientRect();
    const floats = [...document.querySelectorAll(".hv-float, .hv-tip")].map((n) => n.textContent);
    const labels = ["Crystal", "Rare Core", "Alloy", "+ Claim"].filter((t) =>
      [...document.querySelectorAll(".hv-floats *")].some((n) => (n.textContent || "").includes(t)),
    );
    const clipped = [...document.querySelectorAll("button")].filter((b) => {
      if (b.closest(".hv-strip")) return false;
      const r = b.getBoundingClientRect();
      if (r.width < 1 || r.height < 1) return false;
      const style = getComputedStyle(b);
      if (style.display === "none" || style.visibility === "hidden") return false;
      return r.right > vw + 0.5 || r.left < -0.5 || r.bottom > vh + 0.5 || r.top < -0.5;
    }).map((b) => b.getAttribute("aria-label") || b.textContent);
    const chrome = (hud?.height ?? 0) + (dock?.height ?? 0) + (strip?.height ?? 0);
    return {
      name,
      vw,
      vh,
      hudH: hud?.height ?? 0,
      dockH: dock?.height ?? 0,
      stripH: strip?.height ?? 0,
      inspectOn: Boolean(inspect),
      inspectH: inspect?.height ?? 0,
      floats,
      labels,
      clipped,
      mapPct: Number((((vh - chrome) / vh) * 100).toFixed(1)),
      wave: document.querySelector(".hv-wave-label")?.textContent ?? "",
      canvasTouch: getComputedStyle(document.querySelector("#game")).touchAction,
    };
  }, label);
}

const def = await measure("default");
await page.screenshot({ path: `${outDir}/hexvolt_hud_default.png`, fullPage: false });

await page.getByRole("button", { name: "Build" }).click();
await page.waitForTimeout(250);
const build = await measure("build");
await page.screenshot({ path: `${outDir}/hexvolt_hud_build.png`, fullPage: false });

await page.getByRole("button", { name: "Build" }).click();
await page.waitForTimeout(200);
await page.locator("#game").click({ position: { x: 195, y: 430 } });
await page.waitForTimeout(250);
const inspect = await measure("inspect");
await page.screenshot({ path: `${outDir}/hexvolt_hud_inspect.png`, fullPage: false });

await page.getByRole("button", { name: "Close inspector" }).click();
await page.getByRole("button", { name: /Start Wave|Wave 1/ }).click();
await page.waitForTimeout(400);
const combat = await measure("combat");
await page.screenshot({ path: `${outDir}/hexvolt_hud_combat.png`, fullPage: false });

const errors = logs.filter((l) => l.type === "error" || l.type === "pageerror" || l.type === "crash");
const result = { def, build, inspect, combat, errors, logs };
console.log(JSON.stringify(result, null, 2));
await browser.close();

const fail =
  errors.length ||
  def.hudH > 56 ||
  def.dockH > 52 ||
  def.floats.length ||
  def.labels.length ||
  def.clipped.length ||
  def.mapPct < 85 ||
  def.inspectOn ||
  build.stripH > 76 ||
  build.inspectOn ||
  build.mapPct < 75 ||
  build.clipped.length ||
  !inspect.inspectOn ||
  inspect.floats.length ||
  combat.mapPct < 85 ||
  combat.stripH > 0 ||
  combat.clipped.length ||
  def.canvasTouch !== "none";
if (fail) process.exit(1);
