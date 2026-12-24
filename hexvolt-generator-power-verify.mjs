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
await page.waitForTimeout(250);
const skip = page.getByRole("button", { name: "Skip" });
if (await skip.count()) await skip.click();
await page.waitForTimeout(300);

async function clearWires() {
  await page.evaluate(() => {
    const api = window.__hexvolt;
    while (api.getState().wires.length) {
      api.selectWire(api.getState().wires[0].id);
      api.deleteWire();
    }
  });
}

const setup = await page.evaluate(() => {
  const api = window.__hexvolt;
  api.grant(400, 80, 8);
  api.setHqTier(5);
  api.getState().pendingUnlocks = [];
  api.revealAll();
  const state = api.getState();
  for (let ring = 1; ring <= 2; ring++) {
    for (const tile of [...api.getState().tiles.values()]) {
      if (!tile.claimed && Math.max(Math.abs(tile.q), Math.abs(tile.r), Math.abs(-tile.q - tile.r)) === ring) {
        api.claim(tile.q, tile.r);
      }
    }
  }
  const spots = [...api.getState().tiles.values()]
    .filter((t) => t.claimed && !t.structureId && !t.impassable && t.biome !== "ridge" && t.biome !== "stream")
    .sort((a, b) => Math.hypot(a.q, a.r) - Math.hypot(b.q, b.r));
  const pulseAHex = spots[0];
  const pulseBHex = spots[1];
  const pylonHex = spots[2];
  const radarHex = spots[3];
  if (!pulseAHex || !pulseBHex || !pylonHex || !radarHex) return { error: "missing spots", claimed: spots.length };

  const placed = {
    pulseA: api.place("pulse", pulseAHex.q, pulseAHex.r),
    pulseB: api.place("pulse", pulseBHex.q, pulseBHex.r),
    pylon: api.place("pylon", pylonHex.q, pylonHex.r),
    radar: api.place("radar", radarHex.q, radarHex.r),
  };
  const live = api.getState();
  const pulseA = [...live.structures.values()].find((s) => s.kind === "pulse" && s.q === pulseAHex.q && s.r === pulseAHex.r);
  const pulseB = [...live.structures.values()].find((s) => s.kind === "pulse" && s.q === pulseBHex.q && s.r === pulseBHex.r);
  if (!pulseAHex || !pulseBHex || !pylonHex || !radarHex) return { error: "missing spots after claim", claimed: spots.length };
  const pylon = [...live.structures.values()].find((s) => s.kind === "pylon");
  const radar = [...live.structures.values()].find((s) => s.kind === "radar");
  if (!pulseA || !pulseB || !pylon || !radar) return { error: "place failed", placed };

  const firstWire = api.wire("hq", pulseA.id);
  const secondWire = api.wire("hq", pulseB.id);
  api.setMode("inspect");
  api.tap(0, 0);
  return {
    placed,
    firstWire,
    secondWire,
    hqOut: api.getState().wires.filter((w) => w.a === "hq").length,
    ids: { pulseA: pulseA.id, pulseB: pulseB.id, pylon: pylon.id, radar: radar.id },
    supply: api.getState().grid.supplyW,
  };
});

await page.waitForTimeout(250);
const hqInspect = await page.evaluate(() => ({
  line: document.querySelector(".hv-inspect-line")?.textContent ?? "",
  title: document.querySelector(".hv-inspect h2")?.textContent ?? "",
}));
await page.screenshot({ path: `${outDir}/hexvolt_generator_hq_one_wire.png` });

const wireToast = await page.evaluate(() => {
  window.__hexvolt.setMode("wire");
  return window.__hexvolt.tap(0, 0) ?? "";
});
await page.waitForTimeout(250);
await page.screenshot({ path: `${outDir}/hexvolt_generator_wire_limit_toast.png` });

async function forceFire(ids) {
  await page.evaluate((ids) => {
    const api = window.__hexvolt;
    if (api.getState().phase === "prep") api.startWave();
    const HEX = 28;
    const hexToPixel = (q, r) => ({ x: HEX * Math.sqrt(3) * (q + r / 2), y: HEX * 1.5 * r });
    for (const id of ids) {
      const s = api.getState().structures.get(id);
      if (!s) continue;
      const origin = hexToPixel(s.q, s.r);
      api.getState().enemies.push({
        id: `test_${id}_${Math.random().toString(16).slice(2)}`,
        kind: "brute",
        x: origin.x + 16,
        y: origin.y + 8,
        hp: 400,
        maxHp: 400,
        shield: 0,
        maxShield: 0,
        speed: 4,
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
  }, ids);
  return page.evaluate((ids) => {
    const api = window.__hexvolt;
    for (const id of ids) {
      const s = api.getState().structures.get(id);
      if (s) s.firing = true;
    }
    const wire = api.getState().wires[0];
    if (wire) {
      const a = wire.a;
      const b = wire.b;
      api.selectWire(wire.id);
      api.deleteWire();
      api.wire(a, b);
    }
    return {
      demand: api.getState().grid.demandW,
      supply: api.getState().grid.supplyW,
      brownout: api.getState().grid.brownout,
    };
  }, ids);
}

await clearWires();
const oneTurret = await page.evaluate((ids) => {
  const api = window.__hexvolt;
  const wired = api.wire("hq", ids.pulseA);
  return { wired };
}, setup.ids);
const oneFire = await forceFire([setup.ids.pulseA]);
const afterOne = await page.evaluate((ids) => {
  const api = window.__hexvolt;
  const pulse = api.getState().structures.get(ids.pulseA);
  return {
    supply: api.getState().grid.supplyW,
    demand: api.getState().grid.demandW,
    brownout: api.getState().grid.brownout,
    ratio: pulse?.powerRatio ?? 0,
    powered: pulse?.powered ?? false,
    firing: pulse?.firing ?? false,
  };
}, setup.ids);

await clearWires();
await page.evaluate((ids) => {
  const api = window.__hexvolt;
  api.wire("hq", ids.pylon);
  api.wire(ids.pylon, ids.pulseA);
}, setup.ids);
const pylonFire = await forceFire([setup.ids.pulseA]);
const afterPylon = await page.evaluate((ids) => {
  const api = window.__hexvolt;
  return {
    supply: api.getState().grid.supplyW,
    demand: api.getState().grid.demandW,
    brownout: api.getState().grid.brownout,
    ratio: api.getState().structures.get(ids.pulseA)?.powerRatio ?? 0,
    pylonPowered: api.getState().structures.get(ids.pylon)?.powered ?? false,
    hqOut: api.getState().wires.filter((w) => w.a === "hq").length,
  };
}, setup.ids);

await clearWires();
await page.evaluate((ids) => {
  const api = window.__hexvolt;
  api.wire("hq", ids.pylon);
  api.wire(ids.pylon, ids.pulseA);
  api.wire(ids.pylon, ids.pulseB);
}, setup.ids);
const twoFire = await forceFire([setup.ids.pulseA, setup.ids.pulseB]);
const afterTwo = await page.evaluate((ids) => {
  const api = window.__hexvolt;
  return {
    supply: api.getState().grid.supplyW,
    demand: api.getState().grid.demandW,
    brownout: api.getState().grid.brownout,
    ratioA: api.getState().structures.get(ids.pulseA)?.powerRatio ?? 0,
    ratioB: api.getState().structures.get(ids.pulseB)?.powerRatio ?? 0,
    firingA: api.getState().structures.get(ids.pulseA)?.firing ?? false,
    firingB: api.getState().structures.get(ids.pulseB)?.firing ?? false,
  };
}, setup.ids);

await clearWires();
await page.evaluate((ids) => {
  const api = window.__hexvolt;
  api.wire("hq", ids.pylon);
  api.wire(ids.pylon, ids.pulseA);
  api.wire(ids.pylon, ids.radar);
}, setup.ids);
const radarFire = await forceFire([setup.ids.pulseA]);
const afterRadar = await page.evaluate((ids) => {
  const api = window.__hexvolt;
  return {
    supply: api.getState().grid.supplyW,
    demand: api.getState().grid.demandW,
    brownout: api.getState().grid.brownout,
    turretRatio: api.getState().structures.get(ids.pulseA)?.powerRatio ?? 0,
  };
}, setup.ids);

const secondHq = await page.evaluate((ids) => window.__hexvolt.wire("hq", ids.pulseB), setup.ids);

await page.evaluate(() => {
  window.__hexvolt.setMode("inspect");
  window.__hexvolt.tap(0, 0);
});
await page.waitForTimeout(200);
await page.evaluate(() => {
  const info = document.querySelector(".hv-inspect");
  info?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
});

const errors = logs.filter((l) => l.type === "error" || l.type === "pageerror");
const report = { setup, hqInspect, oneTurret, oneFire, afterOne, pylonFire, afterPylon, twoFire, afterTwo, radarFire, afterRadar, secondHq, wireToast, errors };
fs.writeFileSync(`${outDir}/hexvolt_generator_power_verify.json`, JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));

const fail = [];
if (errors.length) fail.push(`console errors: ${errors.length}`);
if (setup.error) fail.push(setup.error);
if (!setup.firstWire) fail.push("first HQ wire failed");
if (setup.secondWire) fail.push("second HQ wire should be blocked");
if (setup.hqOut !== 1) fail.push(`HQ outgoing ${setup.hqOut}`);
if ((setup.supply ?? 0) > 151) fail.push(`HQ supply ${setup.supply}`);
if (!/1 wire|Relay Pylon/i.test(hqInspect.line)) fail.push(`HQ inspect line: ${hqInspect.line}`);
if (!oneTurret.wired) fail.push("rewire one turret failed");
if (afterOne.ratio < 0.99) fail.push(`one turret ratio ${afterOne.ratio} demand ${afterOne.demand} firing ${afterOne.firing}`);
if ((oneFire?.demand ?? afterOne.demand) < 100) fail.push(`one firing turret demand ${oneFire?.demand ?? afterOne.demand}`);
if (pylonFire?.brownout || afterPylon.ratio < 0.99) fail.push(`pylon hop should stay fully powered: ${JSON.stringify({ pylonFire, afterPylon })}`);
if (!twoFire?.brownout) fail.push(`two turrets should brown out: ${JSON.stringify(twoFire)}`);
if (!radarFire?.brownout) fail.push(`turret plus radar should brown out: ${JSON.stringify(radarFire)}`);
if ((pylonFire?.demand ?? 0) < 120) fail.push(`pylon hop demand ${pylonFire?.demand}`);
if (secondHq) fail.push("HQ accepted a second outgoing wire");
if (!/Relay Pylon|1 wire/i.test(wireToast)) fail.push(`wire toast: ${wireToast}`);

await browser.close();
if (fail.length) {
  console.error(fail.join("\n"));
  process.exit(1);
}
