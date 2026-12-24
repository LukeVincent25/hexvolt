import * as THREE from "three";
import { beltCurveLocal, beltTurns } from "./conveyors";
import {
  HEX_SIZE,
  type Biome,
  type EnemyKind,
  type ResourceKind,
  type StructureKind,
  type TurretBranch,
} from "./types";

/** World hex radius. Tile meshes use a unit prism scaled by this. */
const HEX_R = HEX_SIZE;

const geoCache = new Map<string, THREE.BufferGeometry>();
const biomeMats = new Map<Biome, THREE.MeshStandardMaterial>();

type SpinAxis = "x" | "y" | "z";

interface MatOpts {
  metal?: number;
  rough?: number;
  emissive?: number;
  eInt?: number;
  opacity?: number;
  side?: THREE.Side;
}

function cachedGeo(key: string, make: () => THREE.BufferGeometry): THREE.BufferGeometry {
  let g = geoCache.get(key);
  if (!g) {
    g = make();
    geoCache.set(key, g);
  }
  return g;
}

function boxGeo(w: number, h: number, d: number): THREE.BufferGeometry {
  return cachedGeo(`box:${w}:${h}:${d}`, () => new THREE.BoxGeometry(w, h, d));
}

function cylGeo(rt: number, rb: number, h: number, seg = 8): THREE.BufferGeometry {
  return cachedGeo(`cyl:${rt}:${rb}:${h}:${seg}`, () => new THREE.CylinderGeometry(rt, rb, h, seg));
}

function hexGeo(r: number, h: number): THREE.BufferGeometry {
  return cachedGeo(`hex:${r}:${h}`, () => new THREE.CylinderGeometry(r, r * 1.04, h, 6, 1));
}

function sphGeo(r: number, w = 10, h = 8): THREE.BufferGeometry {
  return cachedGeo(`sph:${r}:${w}:${h}`, () => new THREE.SphereGeometry(r, w, h));
}

function coneGeo(r: number, h: number, seg = 7): THREE.BufferGeometry {
  return cachedGeo(`cone:${r}:${h}:${seg}`, () => new THREE.ConeGeometry(r, h, seg));
}

function torusGeo(r: number, tube: number, rad = 8, tub = 16): THREE.BufferGeometry {
  return cachedGeo(`tor:${r}:${tube}:${rad}:${tub}`, () => new THREE.TorusGeometry(r, tube, rad, tub));
}

function octGeo(r: number): THREE.BufferGeometry {
  return cachedGeo(`oct:${r}`, () => new THREE.OctahedronGeometry(r, 0));
}

function icoGeo(r: number): THREE.BufferGeometry {
  return cachedGeo(`ico:${r}`, () => new THREE.IcosahedronGeometry(r, 0));
}

function tetraGeo(r: number): THREE.BufferGeometry {
  return cachedGeo(`tet:${r}`, () => new THREE.TetrahedronGeometry(r, 0));
}

function dodecaGeo(r: number): THREE.BufferGeometry {
  return cachedGeo(`dod:${r}`, () => new THREE.DodecahedronGeometry(r, 0));
}

function std(color: number, opts: MatOpts = {}): THREE.MeshStandardMaterial {
  const opacity = opts.opacity;
  const transparent = opacity !== undefined && opacity < 1;
  const mat = new THREE.MeshStandardMaterial({
    color,
    metalness: opts.metal ?? 0.42,
    roughness: opts.rough ?? 0.4,
    emissive: opts.emissive ?? 0x000000,
    emissiveIntensity: opts.eInt ?? (opts.emissive ? 0.55 : 0),
    transparent,
    opacity: opacity ?? 1,
    side: opts.side ?? THREE.FrontSide,
    depthWrite: transparent ? (opacity ?? 1) > 0.55 : true,
  });
  mat.userData.baseColor = color;
  mat.userData.baseEmissive = opts.emissive ?? 0x000000;
  mat.userData.baseEmissiveIntensity = mat.emissiveIntensity;
  mat.userData.baseOpacity = opacity ?? 1;
  return mat;
}

function mesh(
  geo: THREE.BufferGeometry,
  mat: THREE.Material,
  x = 0,
  y = 0,
  z = 0,
  shadow = true,
): THREE.Mesh {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = shadow;
  m.receiveShadow = shadow;
  return m;
}

function put<T extends THREE.Object3D>(parent: THREE.Object3D, child: T): T {
  parent.add(child);
  return child;
}

function addAnchor(root: THREE.Group, y: number): void {
  const anchor = new THREE.Object3D();
  anchor.name = "anchor";
  anchor.position.set(0, y, 0);
  root.add(anchor);
}

function markSpin(obj: THREE.Object3D, axis: SpinAxis, speed: number): void {
  obj.name = "spin";
  obj.userData.spinAxis = axis;
  obj.userData.spinSpeed = speed;
}

const FLAT_RING = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI / 2);
const Y_AXIS = new THREE.Vector3(0, 1, 0);

function markFlatRing(obj: THREE.Object3D, name: string, speed: number): void {
  obj.name = name;
  obj.userData.flatRing = true;
  obj.userData.spinAxis = "y";
  obj.userData.spinSpeed = speed;
  obj.quaternion.copy(FLAT_RING);
}

function strut(
  ax: number,
  ay: number,
  az: number,
  bx: number,
  by: number,
  bz: number,
  thickness: number,
  mat: THREE.Material,
): THREE.Mesh {
  const dx = bx - ax;
  const dy = by - ay;
  const dz = bz - az;
  const len = Math.max(0.001, Math.hypot(dx, dy, dz));
  const m = mesh(boxGeo(thickness, len, thickness), mat, (ax + bx) / 2, (ay + by) / 2, (az + bz) / 2);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(dx / len, dy / len, dz / len));
  return m;
}

function hexCorner(i: number, radius: number, y: number): THREE.Vector3 {
  const angle = (Math.PI / 180) * (60 * i - 30);
  return new THREE.Vector3(radius * Math.cos(angle), y, radius * Math.sin(angle));
}

function pushTri(pos: number[], nrm: number[], a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3): void {
  const ab = new THREE.Vector3().subVectors(b, a);
  const ac = new THREE.Vector3().subVectors(c, a);
  const n = new THREE.Vector3().crossVectors(ab, ac).normalize();
  pos.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
  nrm.push(n.x, n.y, n.z, n.x, n.y, n.z, n.x, n.y, n.z);
}

function pushQuad(
  pos: number[],
  nrm: number[],
  a: THREE.Vector3,
  b: THREE.Vector3,
  c: THREE.Vector3,
  d: THREE.Vector3,
): void {
  pushTri(pos, nrm, a, b, c);
  pushTri(pos, nrm, a, c, d);
}

/** Unit hex prism (radius 1, height 1, centered) with a top chamfer. Pointy-top, matching hex.ts. */
function buildBeveledHex(): THREE.BufferGeometry {
  const pos: number[] = [];
  const nrm: number[] = [];
  const r = 1;
  const bevel = 0.16;
  const yb = -0.5;
  const ym = 0.5 - bevel;
  const yt = 0.5;
  const rt = r - bevel;
  const bot: THREE.Vector3[] = [];
  const mid: THREE.Vector3[] = [];
  const top: THREE.Vector3[] = [];
  for (let i = 0; i < 6; i++) {
    bot.push(hexCorner(i, r, yb));
    mid.push(hexCorner(i, r, ym));
    top.push(hexCorner(i, rt, yt));
  }
  const botC = new THREE.Vector3(0, yb, 0);
  const topC = new THREE.Vector3(0, yt, 0);
  for (let i = 0; i < 6; i++) {
    const j = (i + 1) % 6;
    pushTri(pos, nrm, botC, bot[j]!, bot[i]!);
    pushQuad(pos, nrm, bot[i]!, bot[j]!, mid[j]!, mid[i]!);
    pushQuad(pos, nrm, mid[i]!, mid[j]!, top[j]!, top[i]!);
    pushTri(pos, nrm, topC, top[i]!, top[j]!);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(nrm, 3));
  g.computeBoundingSphere();
  return g;
}

export function hexPrismGeometry(): THREE.BufferGeometry {
  return cachedGeo("hexPrismUnit", buildBeveledHex);
}

const biomeMaps = new Map<Biome, { map: THREE.CanvasTexture; rough: THREE.CanvasTexture }>();

function hashTile(q: number, r: number, salt: number): number {
  const n = Math.sin(q * 127.1 + r * 311.7 + salt * 74.7) * 43758.5453;
  return n - Math.floor(n);
}

function paintBiomeCanvas(biome: Biome, rough: boolean): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return canvas;
  const base =
    biome === "stream"
      ? rough
        ? "#6a6a6a"
        : "#2f86a8"
      : biome === "desert"
        ? rough
          ? "#c8b48a"
          : "#d7a24c"
        : biome === "highland"
          ? rough
            ? "#8a8070"
            : "#b08458"
          : biome === "ridge"
            ? rough
              ? "#9a9084"
              : "#7a7066"
            : biome === "hq"
              ? rough
                ? "#6a7388"
                : "#2c4268"
              : rough
                ? "#7d8a62"
                : "#3f8f58";
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 64, 64);
  for (let y = 0; y < 64; y++) {
    for (let x = 0; x < 64; x++) {
      const n = hashTile(x, y, biome.length + (rough ? 9 : 3));
      const strata = biome === "highland" || biome === "ridge" ? Math.sin(y * 0.55 + n * 2) * 18 : 0;
      const v = Math.floor((n - 0.5) * (rough ? 70 : 46) + strata);
      const img = ctx.getImageData(x, y, 1, 1);
      img.data[0] = Math.max(0, Math.min(255, (img.data[0] ?? 0) + v));
      img.data[1] = Math.max(0, Math.min(255, (img.data[1] ?? 0) + v));
      img.data[2] = Math.max(0, Math.min(255, (img.data[2] ?? 0) + Math.floor(v * 0.7)));
      ctx.putImageData(img, x, y);
    }
  }
  if (!rough && (biome === "plains" || biome === "highland")) {
    ctx.fillStyle = "rgba(20, 48, 24, 0.18)";
    for (let i = 0; i < 18; i++) {
      ctx.fillRect((i * 17) % 64, (i * 29) % 64, 2, 3);
    }
  }
  if (!rough && biome === "desert") {
    ctx.strokeStyle = "rgba(255, 236, 190, 0.28)";
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.moveTo(0, 8 + i * 12);
      ctx.bezierCurveTo(20, 4 + i * 12, 40, 14 + i * 12, 64, 8 + i * 12);
      ctx.stroke();
    }
  }
  return canvas;
}

function biomeTextures(biome: Biome): { map: THREE.CanvasTexture; rough: THREE.CanvasTexture } {
  const cached = biomeMaps.get(biome);
  if (cached) return cached;
  const map = new THREE.CanvasTexture(paintBiomeCanvas(biome, false));
  const rough = new THREE.CanvasTexture(paintBiomeCanvas(biome, true));
  for (const tex of [map, rough]) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(2.4, 2.4);
    tex.needsUpdate = true;
  }
  map.colorSpace = THREE.SRGBColorSpace;
  const packed = { map, rough };
  biomeMaps.set(biome, packed);
  return packed;
}

export function biomeMaterial(biome: Biome): THREE.MeshStandardMaterial {
  const cached = biomeMats.get(biome);
  if (cached) return cached;
  let mat: THREE.MeshStandardMaterial;
  switch (biome) {
    case "stream":
      mat = std(0x3a4a52, { metal: 0.16, rough: 0.62, emissive: 0x123040, eInt: 0.12 });
      break;
    case "desert":
      mat = std(0xd4a24a, { metal: 0.08, rough: 0.72, emissive: 0x7a4a10, eInt: 0.1 });
      break;
    case "highland":
      mat = std(0x8a6848, { metal: 0.08, rough: 0.78, emissive: 0x3a2818, eInt: 0.08 });
      break;
    case "ridge":
      mat = std(0x4e4842, { metal: 0.12, rough: 0.9, emissive: 0x2a2218, eInt: 0.06 });
      break;
    case "hq":
      mat = std(0x2a3d62, { metal: 0.42, rough: 0.34, emissive: 0x12304a, eInt: 0.22 });
      break;
    default:
      mat = std(0x2f7348, { metal: 0.04, rough: 0.82 });
      break;
  }
  const maps = biomeTextures(biome);
  mat.map = maps.map;
  mat.roughnessMap = maps.rough;
  mat.color.setHex(0xffffff);
  biomeMats.set(biome, mat);
  return mat;
}

export function tileMaterial(biome: Biome, q: number, r: number): THREE.MeshStandardMaterial {
  const mat = biomeMaterial(biome).clone();
  const n = hashTile(q, r, 4);
  mat.color.setHex(0xffffff);
  mat.color.offsetHSL((n - 0.5) * 0.03, (n - 0.5) * 0.08, (hashTile(q, r, 8) - 0.5) * 0.1);
  mat.map = biomeTextures(biome).map;
  mat.roughnessMap = biomeTextures(biome).rough;
  return mat;
}

function pad(radius: number, height: number, color: number): THREE.Mesh {
  return mesh(hexGeo(radius, height), std(color, { metal: 0.55, rough: 0.38 }), 0, height / 2, 0);
}

/** Architectural deck that fills ~91% of the hex without crossing into neighbors. */
const PLINTH_R = HEX_R * 0.94;

function hexPlinth(accent: number, tier: number): THREE.Group {
  const g = new THREE.Group();
  g.name = "plinth";
  const deck = std(0x5c6b80, { metal: 0.58, rough: 0.38 });
  const alloy = std(0x8ea0b8, { metal: 0.7, rough: 0.28 });
  const dark = std(0x243044, { metal: 0.5, rough: 0.42 });
  const trim = std(accent, { emissive: accent, eInt: 0.9, metal: 0.22, rough: 0.2 });
  const hazard = std(0xf59e0b, { emissive: 0xd97706, eInt: 0.45, metal: 0.18, rough: 0.42 });
  const bolt = std(0xb7c2ce, { metal: 0.84, rough: 0.24 });
  const plate = mesh(hexGeo(PLINTH_R, 1.25), deck, 0, 0.62, 0);
  plate.rotation.y = -Math.PI / 6;
  g.add(plate);
  const inset = mesh(hexGeo(PLINTH_R * 0.78, 0.42), alloy, 0, 1.38, 0);
  inset.rotation.y = -Math.PI / 6;
  g.add(inset);
  const recess = mesh(hexGeo(PLINTH_R * 0.42, 0.28), dark, 0, 1.62, 0);
  recess.rotation.y = -Math.PI / 6;
  g.add(recess);
  for (let i = 0; i < 6; i++) {
    const corner = (Math.PI / 3) * i - Math.PI / 6;
    const edge = corner + Math.PI / 6;
    const cx = Math.cos(corner) * PLINTH_R * 0.9;
    const cz = Math.sin(corner) * PLINTH_R * 0.9;
    const h = 3.4 + tier * 0.55;
    g.add(mesh(boxGeo(2.35, h, 2.35), alloy, cx, 1.2 + h / 2, cz));
    g.add(mesh(boxGeo(1.35, 0.42, 1.35), trim, cx, 1.2 + h + 0.15, cz, false));
    g.add(mesh(cylGeo(0.32, 0.32, 0.22, 6), bolt, cx * 0.72, 1.72, cz * 0.72, false));
    const ap = PLINTH_R * Math.cos(Math.PI / 6);
    const ex = Math.cos(edge) * ap * 0.98;
    const ez = Math.sin(edge) * ap * 0.98;
    const strip = mesh(boxGeo(PLINTH_R * 0.62, 0.28, 0.62), trim, ex, 1.22, ez, false);
    strip.rotation.y = -edge;
    g.add(strip);
    const chev = mesh(boxGeo(2.8, 0.14, 0.85), hazard, ex * 0.78, 1.48, ez * 0.78, false);
    chev.rotation.y = -edge + 0.55;
    g.add(chev);
    const rail = mesh(boxGeo(PLINTH_R * 0.5, 0.35, 0.45), alloy, ex * 0.55, 1.7, ez * 0.55);
    rail.rotation.y = -edge;
    g.add(rail);
  }
  return g;
}

function footprintRadius(root: THREE.Object3D): number {
  root.updateWorldMatrix(true, true);
  const box = new THREE.Box3().setFromObject(root);
  if (box.isEmpty()) return HEX_R * 0.4;
  return Math.max(Math.abs(box.min.x), Math.abs(box.max.x), Math.abs(box.min.z), Math.abs(box.max.z), 4);
}

function seatOnHex(root: THREE.Group, accent: number, tier: number, kind: StructureKind): THREE.Group {
  const wrap = new THREE.Group();
  wrap.userData.kind = root.userData.kind;
  wrap.userData.tier = root.userData.tier ?? tier;
  wrap.userData.branch = root.userData.branch;
  wrap.userData.hqTier = root.userData.hqTier;
  const radius = footprintRadius(root);
  const target = HEX_R * 0.86;
  const cap =
    kind === "windTurbine"
      ? 1.22
      : kind === "pylon"
        ? 1.62
        : kind === "hq"
          ? 1.12
          : kind === "solarArray"
            ? 1.28
            : kind === "conveyor" || kind === "merger"
              ? 1.02
              : 1.55;
  const scale =
    kind === "conveyor" || kind === "merger"
      ? Math.min(cap, target / Math.max(radius, 1))
      : Math.min(cap, Math.max(1, target / radius));
  root.scale.multiplyScalar(scale);
  root.position.y = 1.45;
  wrap.add(hexPlinth(accent, tier));
  wrap.add(root);
  return wrap;
}

const PLINTH_ACCENT: Partial<Record<StructureKind, number>> = {
  hq: 0x4de4ff,
  waterMill: 0x6ad4ff,
  windTurbine: 0xb7f5c8,
  solarArray: 0xffd27a,
  fusion: 0xff7a3d,
  pylon: 0x7af0ff,
  capacitor: 0x4de4ff,
  extractor: 0xffb04a,
  pulse: 0x3ee8ff,
  tesla: 0xd2b4ff,
  railgun: 0xffe08a,
  mortar: 0xfb923c,
  cryo: 0x7dd3fc,
  prism: 0xf0abfc,
  geothermal: 0xff7a3d,
  tidal: 0x38bdf8,
  nuclear: 0xa3e635,
  relay: 0xfacc15,
  radar: 0x67e8f9,
  refinery: 0xfbbf24,
  beacon: 0x34d399,
  transformer: 0xe879f9,
  emp: 0xc084fc,
  flak: 0xfb923c,
  missile: 0xfde68a,
  conveyor: 0xf59e0b,
  merger: 0xfbbf24,
};

const HQ_TIER_GLOW = [0x4de4ff, 0xffb020, 0xff2a85, 0xf8fafc];

export function createHQ(tier = 0): THREE.Group {
  const t = Math.max(0, Math.min(3, Math.floor(tier)));
  const glow = HQ_TIER_GLOW[t] ?? 0x4de4ff;
  const g = new THREE.Group();
  g.userData.kind = "hq";
  g.userData.hqTier = t;
  const armor = std(0x2c3e5c, { metal: 0.68, rough: 0.3 });
  const armorHi = std(0x3d5478, { metal: 0.62, rough: 0.28 });
  const dark = std(0x1a2436, { metal: 0.5, rough: 0.42 });
  const trim = std(0x8aa0b8, { metal: 0.75, rough: 0.25 });
  const conduit = std(glow, { emissive: glow, eInt: 0.85 + t * 0.18, metal: 0.22, rough: 0.2 });

  g.add(pad(HEX_R * 0.78, 2.4, 0x1c283c));
  g.add(mesh(hexGeo(HEX_R * 0.62, 5.2), armor, 0, 5.0, 0));
  g.add(mesh(hexGeo(HEX_R * 0.48, 4.4), armorHi, 0, 9.6, 0));
  g.add(mesh(hexGeo(HEX_R * 0.32, 3.6 + t * 0.6), armor, 0, 13.6 + t * 0.4, 0));
  g.add(mesh(cylGeo(3.4, 4.2, 2.2, 8), dark, 0, 16.4 + t * 0.5, 0));

  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i + Math.PI / 6;
    const x = Math.cos(a) * HEX_R * 0.58;
    const z = Math.sin(a) * HEX_R * 0.58;
    g.add(mesh(boxGeo(3.2, 7.4 + t * 1.1, 3.2), armorHi, x, 5.6 + t * 0.4, z));
    g.add(mesh(boxGeo(2.2, 1.4, 2.2), trim, x, 9.6 + t * 0.8, z));
    g.add(mesh(boxGeo(0.5, 1.6 + t * 0.4, 1.8), conduit, x * 1.08, 6.4, z * 1.08, false));
  }

  if (t >= 1) {
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i;
      const x = Math.cos(a) * HEX_R * 0.42;
      const z = Math.sin(a) * HEX_R * 0.42;
      g.add(mesh(cylGeo(0.38, 0.5, 8.4, 6), trim, x, 14.8, z));
      g.add(mesh(boxGeo(0.42, 5.2, 0.42), conduit, x * 1.12, 12.4, z * 1.12, false));
    }
  }
  if (t >= 2) {
    for (let i = 0; i < 4; i++) {
      const a = (Math.PI / 2) * i + Math.PI / 4;
      const x = Math.cos(a) * HEX_R * 0.7;
      const z = Math.sin(a) * HEX_R * 0.7;
      g.add(mesh(cylGeo(1.15, 1.45, 16.5, 7), armorHi, x, 10.4, z));
      g.add(mesh(octGeo(1.15), conduit, x, 19.2, z, false));
      g.add(mesh(boxGeo(0.38, 9.4, 0.38), conduit, x * 0.72, 12.8, z * 0.72, false));
    }
  }
  if (t >= 3) {
    g.add(mesh(cylGeo(1.6, 2.1, 18.5, 8), armor, -HEX_R * 0.28, 12.2, HEX_R * 0.22));
    g.add(mesh(cylGeo(1.6, 2.1, 18.5, 8), armor, HEX_R * 0.28, 12.2, -HEX_R * 0.22));
    const halo = mesh(torusGeo(7.4, 0.28, 8, 20), std(0xf8fafc, { emissive: 0x7af0ff, eInt: 1.35, metal: 0.2 }), 0, 22.4, 0, false);
    halo.rotation.x = Math.PI / 2;
    markSpin(halo, "y", 0.85);
    g.add(halo);
  }

  const core = mesh(
    icoGeo(3.6 + t * 0.35),
    std(0x9af6ff, { metal: 0.15, rough: 0.12, emissive: glow, eInt: 1.35 + t * 0.12 }),
    0,
    18.6 + t * 0.8,
    0,
    false,
  );
  core.name = "core";
  g.add(core);
  const coreRing = mesh(torusGeo(4.6 + t * 0.3, 0.28, 6, 14), std(glow, { emissive: glow, eInt: 0.8, metal: 0.3 }), 0, 18.6 + t * 0.8, 0, false);
  coreRing.rotation.x = Math.PI / 2;
  g.add(coreRing);

  const ring0 = mesh(torusGeo(HEX_R * 0.5, 0.38, 8, 20), std(glow, { metal: 0.35, rough: 0.22, emissive: glow, eInt: 0.95 }), 0, 12.2, 0, false);
  markFlatRing(ring0, "ring0", 0.9);
  const ring1 = mesh(
    torusGeo(HEX_R * 0.34, 0.3, 8, 18),
    std(t >= 2 ? glow : 0xffd27a, { metal: 0.4, rough: 0.22, emissive: t >= 2 ? glow : 0xffb020, eInt: 0.85 }),
    0,
    16.8 + t * 0.4,
    0,
    false,
  );
  markFlatRing(ring1, "ring1", -1.35);
  g.add(ring0, ring1);

  const chargeRing = mesh(
    torusGeo(HEX_R * 0.78, 0.72, 8, 28),
    std(glow, { metal: 0.18, rough: 0.16, emissive: glow, eInt: 1.15, opacity: 0.72 }),
    0,
    3.35,
    0,
    false,
  );
  markFlatRing(chargeRing, "chargeRing", 0.55);
  g.add(chargeRing);

  g.add(mesh(cylGeo(0.45, 0.7, 6.5 + t * 1.4, 6), trim, 0, 22.4 + t * 1.1, 0));
  g.add(mesh(octGeo(1.1 + t * 0.12), conduit, 0, 26.0 + t * 1.6, 0, false));
  addAnchor(g, 26.4 + t * 1.8);
  return g;
}

export function applyHqCharge(root: THREE.Object3D, fill: number, time: number): void {
  const ring = root.getObjectByName("chargeRing");
  if (!ring) return;
  const f = Math.max(0, Math.min(1, fill));
  const pulse = 0.72 + Math.sin(time * (2.1 + f * 4.4)) * (0.16 + f * 0.38);
  ring.scale.setScalar(0.9 + f * 0.16);
  const meshRing = ring as THREE.Mesh;
  if (meshRing.isMesh && meshRing.material instanceof THREE.MeshStandardMaterial) {
    meshRing.material.transparent = true;
    meshRing.material.opacity = 0.55 + f * 0.4;
    meshRing.material.emissiveIntensity = (0.95 + f * 2.1) * pulse;
  }
}

function createWaterMill(tier: number): THREE.Group {
  const g = new THREE.Group();
  g.userData.kind = "waterMill";
  const stone = std(0x4a5c68, { metal: 0.28, rough: 0.62 });
  const wood = std(0x6a5340, { metal: 0.12, rough: 0.7 });
  const metal = std(0x8aa0b0, { metal: 0.7, rough: 0.3 });
  g.add(pad(HEX_R * 0.8, 1.8, 0x24343c));
  g.add(mesh(boxGeo(18, 8.4, 13), stone, -2.4, 5.8, 0));
  g.add(mesh(boxGeo(18.8, 1.3, 13.6), wood, -2.4, 10.4, 0));
  g.add(mesh(boxGeo(3.2, 2.4, 2.2), std(0x1a3040, { metal: 0.3, rough: 0.4 }), -2.2, 6.4, 4.4));
  g.add(mesh(boxGeo(8.5, 1.2, 2.4), metal, 6.4, 3.4, 0));

  const spin = new THREE.Group();
  spin.position.set(7.6, 8.2, 0);
  const rim = mesh(torusGeo(6.1, 0.42, 6, 14), metal, 0, 0, 0);
  rim.rotation.y = Math.PI / 2;
  spin.add(rim);
  put(spin, mesh(cylGeo(0.7, 0.7, 2.4, 8), metal, 0, 0, 0)).rotation.z = Math.PI / 2;
  for (let i = 0; i < 8; i++) {
    const paddle = mesh(boxGeo(0.45, 5.4, 1.7), wood, 0, 0, 0);
    paddle.rotation.x = (i * Math.PI) / 4;
    paddle.position.y = Math.cos((i * Math.PI) / 4) * 3.1;
    paddle.position.z = Math.sin((i * Math.PI) / 4) * 3.1;
    spin.add(paddle);
  }
  markSpin(spin, "x", 1.7);
  g.add(spin);

  if (tier >= 1) {
    g.add(mesh(boxGeo(4.2, 3.4, 3.6), stone, -6.4, 4.0, 4.6));
    g.add(mesh(cylGeo(1.1, 1.1, 3.2, 8), std(0x6ad4ff, { emissive: 0x2288aa, eInt: 0.55, metal: 0.3 }), 1.4, 10.6, -2.2));
    const spinB = new THREE.Group();
    spinB.position.set(7.6, 8.2, -5.4);
    const rimB = mesh(torusGeo(4.6, 0.34, 6, 12), metal, 0, 0, 0);
    rimB.rotation.y = Math.PI / 2;
    spinB.add(rimB);
    for (let i = 0; i < 6; i++) {
      const paddle = mesh(boxGeo(0.38, 4.2, 1.3), wood, 0, 0, 0);
      paddle.rotation.x = (i * Math.PI) / 3;
      paddle.position.y = Math.cos((i * Math.PI) / 3) * 2.3;
      paddle.position.z = Math.sin((i * Math.PI) / 3) * 2.3;
      spinB.add(paddle);
    }
    markSpin(spinB, "x", 2.15);
    g.add(spinB);
    g.add(mesh(cylGeo(1.4, 1.6, 2.8, 8), std(0x6ad4ff, { emissive: 0x2288aa, eInt: 0.7, metal: 0.3 }), -0.4, 11.2, 3.4));
  }
  if (tier >= 2) {
    g.add(mesh(boxGeo(12.4, 0.7, 9.6), metal, -2.2, 10.0, 0));
    const glow = mesh(sphGeo(1.3, 8, 6), std(0x6ad4ff, { emissive: 0x4de4ff, eInt: 0.9 }), -2.2, 11.4, 0, false);
    glow.name = "core";
    g.add(glow);
    const aura = mesh(torusGeo(8.4, 0.22, 6, 16), std(0x6ad4ff, { emissive: 0x4de4ff, eInt: 0.8 }), 0, 2.2, 0, false);
    aura.rotation.x = Math.PI / 2;
    markSpin(aura, "y", 0.8);
    g.add(aura);
  }
  addAnchor(g, 12.5);
  return g;
}

function createWindTurbine(tier: number): THREE.Group {
  const g = new THREE.Group();
  g.userData.kind = "windTurbine";
  const mastH = 38;
  const white = std(0xdde6ee, { metal: 0.35, rough: 0.38 });
  const dark = std(0x2a3344, { metal: 0.55, rough: 0.35 });
  g.add(pad(HEX_R * 0.8, 1.8, 0x243028));
  g.add(mesh(boxGeo(34, 5.6, 20), dark, 0, 4.4, -2.2));
  g.add(mesh(boxGeo(35.2, 1.25, 21.2), white, 0, 7.6, -2.2));
  const mast = mesh(cylGeo(1.15, 2.15, mastH, 8), white, 0, mastH / 2 + 1.2, 0);
  mast.name = "mast";
  g.add(mast);
  g.add(mesh(cylGeo(2.6, 3.1, 2.2, 8), dark, 0, 2.4, 0));

  const hub = new THREE.Group();
  hub.name = "hub";
  hub.position.set(0, mastH + 1.4, 1.6);
  hub.add(mesh(boxGeo(3.4, 2.6, 4.6), dark, 0, 0, -1.4));
  hub.add(mesh(sphGeo(1.5, 8, 6), white, 0, 0, 1.1));

  const spin = new THREE.Group();
  spin.position.set(0, 0, 1.5);
  const bladeLen = 22 + tier * 1.1;
  for (let i = 0; i < 3; i++) {
    const holder = new THREE.Group();
    holder.rotation.z = (i * Math.PI * 2) / 3;
    holder.add(mesh(boxGeo(1.15, bladeLen, 0.28), white, 0, bladeLen * 0.48, 0));
    holder.add(mesh(boxGeo(1.6, 2.2, 0.4), dark, 0, 1.4, 0));
    spin.add(holder);
  }
  markSpin(spin, "z", 2.6);
  hub.add(spin);
  g.add(hub);

  if (tier >= 1) {
    g.add(mesh(boxGeo(2.2, 1.1, 2.2), std(0xb7f5c8, { emissive: 0x3dcc88, eInt: 0.45 }), 0, 8, 0, false));
    const hubB = new THREE.Group();
    hubB.position.set(0, mastH - 6.5, -1.8);
    hubB.add(mesh(boxGeo(2.6, 2.0, 3.2), dark, 0, 0, 0.6));
    const spinB = new THREE.Group();
    spinB.position.set(0, 0, -1.4);
    const bladeB = 10.5;
    for (let i = 0; i < 3; i++) {
      const holder = new THREE.Group();
      holder.rotation.z = (i * Math.PI * 2) / 3 + 0.4;
      holder.add(mesh(boxGeo(0.9, bladeB, 0.24), white, 0, bladeB * 0.48, 0));
      spinB.add(holder);
    }
    markSpin(spinB, "z", -2.9);
    hubB.add(spinB);
    g.add(hubB);
  }
  if (tier >= 2) {
    put(
      g,
      mesh(torusGeo(2.4, 0.22, 6, 12), std(0xb7f5c8, { emissive: 0x5dffb0, eInt: 0.7 }), 0, mastH * 0.55, 0, false),
    ).rotation.x = Math.PI / 2;
    const aura = mesh(torusGeo(7.6, 0.2, 6, 16), std(0xb7f5c8, { emissive: 0x5dffb0, eInt: 0.75 }), 0, 3.2, 0, false);
    aura.rotation.x = Math.PI / 2;
    markSpin(aura, "y", 0.7);
    g.add(aura);
  }
  addAnchor(g, mastH + 3.2);
  g.userData.mastH = mastH;
  return g;
}

function createSolar(tier: number): THREE.Group {
  const g = new THREE.Group();
  g.userData.kind = "solarArray";
  const frame = std(0x2a3348, { metal: 0.6, rough: 0.35 });
  const panel = std(0x1a3a6a, { metal: 0.92, rough: 0.12, emissive: 0x224488, eInt: 0.22 });
  const cell = std(0x3a6aaa, { metal: 0.88, rough: 0.1, emissive: 0x3366aa, eInt: 0.18 });
  g.add(pad(HEX_R * 0.8, 1.6, 0x2a2418));
  g.add(mesh(boxGeo(2.2, 4.4, 2.2), frame, 0, 3.2, 0));
  put(g, mesh(cylGeo(0.45, 0.45, 10, 6), frame, -6.2, 4.2, 3.4)).rotation.z = 0.5;
  put(g, mesh(cylGeo(0.45, 0.45, 10, 6), frame, 6.2, 4.2, 3.4)).rotation.z = -0.5;

  const rack = new THREE.Group();
  rack.position.set(0, 6.6, 0);
  rack.rotation.x = -0.22;
  const cols = tier >= 2 ? 3 : 2;
  const rows = 2;
  const span = HEX_R * 1.52;
  const pw = span / cols - 1.05;
  const pd = HEX_R * 0.5;
  const sx = pw + 1.05;
  const sz = pd + 1.0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = (c - (cols - 1) / 2) * sx;
      const z = (r - (rows - 1) / 2) * sz;
      rack.add(mesh(boxGeo(pw, 0.38, pd), panel, x, 0, z));
      rack.add(mesh(boxGeo(pw * 0.9, 0.1, pd * 0.88), cell, x, 0.26, z, false));
    }
  }
  rack.add(mesh(boxGeo(cols * sx + 0.9, 0.46, rows * sz + 0.9), frame, 0, -0.24, 0));
  if (tier >= 1) markSpin(rack, "y", 0.35);
  g.add(rack);
  if (tier >= 1) {
    const core = mesh(octGeo(1.2), std(0xffd27a, { emissive: 0xffb020, eInt: 0.8 }), 0, 5.4, -4.2, false);
    core.name = "core";
    g.add(core);
    g.add(mesh(cylGeo(0.7, 0.9, 3.4, 8), frame, 0, 6.2, 0));
    g.add(mesh(boxGeo(2.4, 0.4, 2.4), std(0xffd27a, { emissive: 0xffb020, eInt: 0.55 }), 0, 8.1, 0, false));
  }
  if (tier >= 2) {
    const aura = mesh(torusGeo(9.2, 0.22, 6, 16), std(0xffd27a, { emissive: 0xffb020, eInt: 0.8 }), 0, 2.0, 0, false);
    aura.rotation.x = Math.PI / 2;
    markSpin(aura, "y", 0.65);
    g.add(aura);
  }
  addAnchor(g, 11.5);
  return g;
}

function createSolarCore(tier: number): THREE.Group {
  const g = new THREE.Group();
  g.userData.kind = "solarArray";
  const steel = std(0x8ea0b8, { metal: 0.72, rough: 0.26 });
  const glow = std(0xffd27a, { emissive: 0xffb020, eInt: 1.25, metal: 0.18, rough: 0.18 });
  g.add(pad(HEX_R * 0.78, 1.6, 0x2a2418));
  g.add(mesh(cylGeo(3.4, 4.8, 26 + tier * 2, 8), steel, 0, 14.5, 0));
  const receiver = mesh(sphGeo(4.4, 12, 10), glow, 0, 29 + tier, 0, false);
  receiver.name = "core";
  g.add(receiver);
  const ring = mesh(torusGeo(5.4, 0.3, 8, 16), glow, 0, 29 + tier, 0, false);
  ring.rotation.x = Math.PI / 2;
  markSpin(ring, "y", 0.9);
  g.add(ring);
  if (tier >= 1) g.add(mesh(cylGeo(2.2, 2.8, 6.4, 8), steel, 0, 34 + tier, 0));
  addAnchor(g, 36 + tier);
  return g;
}

function createSolarWing(tier: number): THREE.Group {
  const g = new THREE.Group();
  g.userData.kind = "solarArray";
  const frame = std(0x2a3348, { metal: 0.6, rough: 0.34 });
  const mirror = std(0xe0f2fe, { metal: 0.95, rough: 0.08, emissive: 0x7dd3fc, eInt: 0.42 });
  g.add(pad(HEX_R * 0.78, 1.4, 0x2a2418));
  g.add(mesh(cylGeo(1.2, 1.6, 5.4, 8), frame, 0, 3.5, 0));
  const dish = new THREE.Group();
  dish.position.set(0, 6.4, 0);
  dish.rotation.x = -0.78;
  dish.add(mesh(boxGeo(20.5, 0.42, 16.5), frame, 0, 0, 0));
  dish.add(mesh(boxGeo(18.8, 0.16, 14.8), mirror, 0, 0.3, 0, false));
  if (tier >= 1) dish.add(mesh(boxGeo(16, 0.12, 0.5), std(0xffd27a, { emissive: 0xffb020, eInt: 0.8 }), 0, 0.42, 0, false));
  g.add(dish);
  addAnchor(g, 11);
  return g;
}

function createFusion(tier: number): THREE.Group {
  const g = new THREE.Group();
  g.userData.kind = "fusion";
  const hull = std(0x2a3348, { metal: 0.62, rough: 0.32 });
  const dark = std(0x1a2230, { metal: 0.5, rough: 0.4 });
  const glow = std(0xff7a3d, { metal: 0.18, rough: 0.16, emissive: 0xff6a22, eInt: 1.15 });
  g.add(pad(HEX_R * 0.7, 1.8, 0x241810));
  g.add(mesh(cylGeo(7.4, 8.2, 4.2, 8), hull, 0, 3.4, 0));
  g.add(mesh(cylGeo(5.2, 6.0, 5.6, 8), dark, 0, 8.0, 0));
  const core = mesh(sphGeo(2.8, 12, 10), glow, 0, 8.4, 0, false);
  core.name = "core";
  g.add(core);
  const ring = mesh(torusGeo(4.4, 0.28, 6, 16), std(0xffd27a, { emissive: 0xffb020, eInt: 0.9 }), 0, 8.4, 0, false);
  ring.rotation.x = Math.PI / 2;
  markSpin(ring, "y", 1.1);
  g.add(ring);
  g.add(mesh(cylGeo(1.1, 1.4, 7.2, 7), hull, -5.4, 7.2, 3.2));
  g.add(mesh(cylGeo(1.1, 1.4, 7.2, 7), hull, 5.4, 7.2, -3.2));
  if (tier >= 1) {
    g.add(mesh(cylGeo(1.3, 1.6, 9.4, 7), hull, 5.2, 8.4, 3.4));
    g.add(mesh(cylGeo(1.3, 1.6, 9.4, 7), hull, -5.2, 8.4, -3.4));
    g.add(mesh(torusGeo(6.2, 0.22, 6, 16), glow, 0, 5.6, 0, false)).rotation.x = Math.PI / 2;
  }
  if (tier >= 2) {
    const aura = mesh(torusGeo(9.4, 0.24, 6, 18), std(0xffd27a, { emissive: 0xff8a3d, eInt: 0.95 }), 0, 2.2, 0, false);
    aura.rotation.x = Math.PI / 2;
    markSpin(aura, "y", 0.7);
    g.add(aura);
    g.add(mesh(octGeo(1.3), glow, 0, 13.4, 0, false));
  }
  addAnchor(g, 14.2);
  return g;
}

function createPylon(tier: number): THREE.Group {
  const g = new THREE.Group();
  g.userData.kind = "pylon";
  const steel = std(0x8aa0b8, { metal: 0.78, rough: 0.28 });
  const dark = std(0x3a4658, { metal: 0.6, rough: 0.4 });
  const h = 36 + tier * 3;
  g.add(pad(HEX_R * 0.4, 1.5, 0x222830));

  const base = 7.2;
  const top = 2.1;
  const legs: [number, number][] = [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ];
  for (const [sx, sz] of legs) {
    g.add(strut(sx * base, 1.5, sz * base, sx * top, h, sz * top, 0.55, steel));
  }
  const levels = 5;
  for (let i = 1; i <= levels; i++) {
    const t = i / (levels + 0.4);
    const y = 1.5 + (h - 1.5) * t;
    const w = base + (top - base) * t;
    g.add(strut(-w, y, -w, w, y, -w, 0.32, dark));
    g.add(strut(w, y, -w, w, y, w, 0.32, dark));
    g.add(strut(w, y, w, -w, y, w, 0.32, dark));
    g.add(strut(-w, y, w, -w, y, -w, 0.32, dark));
    if (i < levels) {
      const t2 = (i + 1) / (levels + 0.4);
      const y2 = 1.5 + (h - 1.5) * t2;
      const w2 = base + (top - base) * t2;
      g.add(strut(-w, y, -w, w2, y2, -w2, 0.22, steel));
      g.add(strut(w, y, w, -w2, y2, w2, 0.22, steel));
    }
  }
  g.add(mesh(boxGeo(6.4, 0.5, 0.7), steel, 0, h - 1.2, 0));
  g.add(mesh(boxGeo(0.7, 0.5, 6.4), steel, 0, h - 1.2, 0));
  for (const x of [-2.4, 0, 2.4]) {
    g.add(mesh(cylGeo(0.35, 0.45, 2.4, 6), std(0xc9d4e0, { metal: 0.3, rough: 0.25 }), x, h + 0.4, 0));
    g.add(mesh(sphGeo(0.55, 6, 5), std(0x4de4ff, { emissive: 0x4de4ff, eInt: 0.7 }), x, h + 1.8, 0, false));
  }
  const core = mesh(octGeo(1.0), std(0x7af0ff, { emissive: 0x4de4ff, eInt: 0.9 }), 0, h + 2.6, 0, false);
  core.name = "core";
  g.add(core);
  if (tier >= 1) {
    g.add(mesh(boxGeo(9.2, 0.45, 0.7), steel, 0, h - 6.4, 0));
    g.add(mesh(boxGeo(0.7, 0.45, 9.2), steel, 0, h - 6.4, 0));
    for (const x of [-3.6, 3.6]) {
      g.add(mesh(cylGeo(0.32, 0.4, 2.2, 6), std(0xc9d4e0, { metal: 0.3, rough: 0.25 }), x, h - 5.2, 0));
    }
  }
  if (tier >= 2) {
    const dish = mesh(cylGeo(2.4, 0.4, 1.1, 10), std(0x7af0ff, { emissive: 0x4de4ff, eInt: 0.7, metal: 0.3 }), 0, h + 4.2, 0, false);
    markSpin(dish, "y", 1.4);
    g.add(dish);
    const halo = mesh(torusGeo(3.6, 0.2, 6, 14), std(0x7af0ff, { emissive: 0x4de4ff, eInt: 0.85 }), 0, h + 3.4, 0, false);
    halo.rotation.x = Math.PI / 2;
    markSpin(halo, "y", 1.1);
    g.add(halo);
  }
  addAnchor(g, h + 2.2);
  return g;
}

function createCapacitor(tier: number): THREE.Group {
  const g = new THREE.Group();
  g.userData.kind = "capacitor";
  const body = std(0x2a3348, { metal: 0.58, rough: 0.36 });
  const metal = std(0x8a93a3, { metal: 0.75, rough: 0.28 });
  g.add(pad(HEX_R * 0.58, 1.6, 0x1c2430));
  g.add(mesh(boxGeo(12.5, 6.5, 9.5), body, 0, 4.8, 0));
  g.add(mesh(boxGeo(13.2, 0.8, 10.2), metal, 0, 8.3, 0));
  g.add(mesh(cylGeo(1.6, 1.8, 5.5, 8), metal, -4.2, 11.2, 0));
  g.add(mesh(cylGeo(1.6, 1.8, 5.5, 8), metal, 4.2, 11.2, 0));

  const cells = 3 + (tier >= 1 ? 1 : 0);
  for (let i = 0; i < cells; i++) {
    const x = (i - (cells - 1) / 2) * 3.1;
    const cell = mesh(
      cylGeo(1.15, 1.15, 5.8, 8),
      std(0x7af0ff, { metal: 0.2, rough: 0.18, emissive: 0x4de4ff, eInt: 0.85, opacity: 0.88 }),
      x,
      6.2,
      5.4,
      false,
    );
    if (i === 0) cell.name = "core";
    g.add(cell);
    g.add(mesh(cylGeo(1.3, 1.3, 0.4, 8), metal, x, 9.2, 5.4));
  }
  if (tier >= 1) {
    const halo = mesh(torusGeo(5.8, 0.22, 6, 14), std(0x4de4ff, { emissive: 0x4de4ff, eInt: 0.7 }), 0, 12.6, 0, false);
    halo.rotation.x = Math.PI / 2;
    markSpin(halo, "y", 1.3);
    g.add(halo);
  }
  if (tier >= 2) {
    put(
      g,
      mesh(torusGeo(5.4, 0.28, 6, 14), std(0x4de4ff, { emissive: 0x4de4ff, eInt: 0.75 }), 0, 10.4, 0, false),
    ).rotation.x = Math.PI / 2;
    g.add(mesh(cylGeo(1.8, 2.0, 6.4, 8), metal, 0, 12.4, 0));
    const shield = mesh(torusGeo(7.2, 0.26, 6, 16), std(0x7af0ff, { emissive: 0x4de4ff, eInt: 0.9 }), 0, 3.4, 0, false);
    shield.rotation.x = Math.PI / 2;
    markSpin(shield, "y", 0.9);
    g.add(shield);
  }
  addAnchor(g, 14.5);
  return g;
}

function createExtractor(tier: number): THREE.Group {
  const g = new THREE.Group();
  g.userData.kind = "extractor";
  const rust = std(0x6a5438, { metal: 0.4, rough: 0.5 });
  const metal = std(0xb0b8c0, { metal: 0.72, rough: 0.28 });
  g.add(pad(HEX_R * 0.8, 1.7, 0x2a2418));
  g.add(mesh(boxGeo(32, 6.4, 22), rust, -1.2, 4.8, 0));
  g.add(mesh(boxGeo(5.5, 3.4, 5.5), std(0x3a3028, { metal: 0.45, rough: 0.45 }), -3.4, 7.2, 0));
  g.add(mesh(cylGeo(1.8, 2.2, 3.2, 8), metal, 3.6, 6.4, 0));
  g.add(mesh(boxGeo(2.2, 5.5, 2.2), rust, 3.6, 9.4, 0));

  const spin = new THREE.Group();
  spin.position.set(3.6, 4.2, 0);
  spin.add(mesh(coneGeo(1.7, 6.4, 7), metal, 0, -1.2, 0));
  spin.add(mesh(cylGeo(0.45, 0.7, 3.2, 6), metal, 0, 2.4, 0));
  for (let i = 0; i < 3; i++) {
    const tooth = mesh(boxGeo(0.35, 2.4, 0.7), metal, 0, -2.4, 0);
    tooth.rotation.y = (i * Math.PI * 2) / 3;
    tooth.position.x = Math.cos((i * Math.PI * 2) / 3) * 1.1;
    tooth.position.z = Math.sin((i * Math.PI * 2) / 3) * 1.1;
    spin.add(tooth);
  }
  markSpin(spin, "y", 4.2);
  g.add(spin);

  put(g, mesh(cylGeo(0.7, 0.7, 6.5, 6), metal, -5.4, 6.8, 3.2)).rotation.z = 0.7;
  if (tier >= 1) {
    g.add(mesh(boxGeo(3.4, 2.2, 3.4), rust, 5.2, 3.4, -3.6));
    const spinB = new THREE.Group();
    spinB.position.set(-3.8, 4.0, -3.2);
    spinB.add(mesh(coneGeo(1.35, 5.2, 7), metal, 0, -1.0, 0));
    spinB.add(mesh(cylGeo(0.38, 0.55, 2.6, 6), metal, 0, 2.0, 0));
    markSpin(spinB, "y", -4.6);
    g.add(spinB);
    g.add(mesh(cylGeo(1.4, 1.7, 2.6, 8), metal, -3.8, 6.2, -3.2));
  }
  if (tier >= 2) {
    const core = mesh(octGeo(1.15), std(0xe0c090, { emissive: 0xc9a06a, eInt: 0.7 }), -3.4, 9.4, 0, false);
    core.name = "core";
    g.add(core);
    g.add(mesh(boxGeo(4.6, 3.8, 4.2), std(0x3a3028, { metal: 0.5, rough: 0.4 }), 4.8, 8.6, 2.6));
    g.add(mesh(cylGeo(0.7, 0.9, 3.4, 8), std(0x7dffd2, { emissive: 0x34d399, eInt: 0.85 }), 4.8, 11.4, 2.6, false));
  }
  addAnchor(g, 13.2);
  return g;
}

function turretPalette(kind: StructureKind): { body: number; accent: number; glow: number } {
  switch (kind) {
    case "tesla":
      return { body: 0x6a5890, accent: 0xc084fc, glow: 0xd2b4ff };
    case "railgun":
      return { body: 0x7a7048, accent: 0xffe08a, glow: 0xffe7a8 };
    case "mortar":
      return { body: 0x7a604c, accent: 0xff9a5a, glow: 0xfb923c };
    case "cryo":
      return { body: 0x4d7388, accent: 0x9ad8ff, glow: 0x7dd3fc };
    case "prism":
      return { body: 0x74507c, accent: 0xff6ad5, glow: 0xf0abfc };
    case "emp":
      return { body: 0x5c4a86, accent: 0xc084fc, glow: 0xe9d5ff };
    case "flak":
      return { body: 0x7a5840, accent: 0xfb923c, glow: 0xfdba74 };
    case "missile":
      return { body: 0x6e6848, accent: 0xfde68a, glow: 0xfbbf24 };
    default:
      return { body: 0x4d7388, accent: 0x7af0ff, glow: 0x3ee8ff };
  }
}

function addBarrel(
  head: THREE.Group,
  length: number,
  radius: number,
  mat: THREE.Material,
  x: number,
  y: number,
  z: number,
  name = "barrel",
): THREE.Group {
  const barrel = new THREE.Group();
  barrel.name = name;
  barrel.position.set(x, y, z);
  barrel.userData.restX = x;
  barrel.userData.restY = y;
  barrel.userData.restZ = z;
  const tube = mesh(cylGeo(radius * 0.85, radius, length, 8), mat, 0, 0, length / 2);
  tube.rotation.x = Math.PI / 2;
  barrel.add(tube);
  head.add(barrel);
  return barrel;
}

function addMuzzle(parent: THREE.Object3D, z: number, color: number): void {
  const muzzle = new THREE.Object3D();
  muzzle.name = "muzzle";
  muzzle.position.set(0, 0, z);
  const glow = mesh(sphGeo(0.55, 6, 5), std(color, { emissive: color, eInt: 0.9, metal: 0.1, rough: 0.2 }), 0, 0, 0, false);
  glow.name = "muzzleGlow";
  muzzle.add(glow);
  parent.add(muzzle);
}

function turretPedestal(kind: StructureKind, tier: number): { root: THREE.Group; head: THREE.Group } {
  const pal = turretPalette(kind);
  const root = new THREE.Group();
  root.userData.kind = kind;
  root.add(pad(HEX_R * 0.78, 1.8, 0x5c6d82));
  root.add(mesh(cylGeo(10.4, 12.2, 3.8, 8), std(0x6a7c90, { metal: 0.58, rough: 0.36 }), 0, 3.4, 0));
  root.add(mesh(cylGeo(7.6, 8.6, 2.4, 8), std(pal.body, { metal: 0.55, rough: 0.34 }), 0, 6.2, 0));
  if (tier >= 1) {
    root.add(mesh(boxGeo(10.4, 1.1, 10.4), std(0x445066, { metal: 0.7, rough: 0.3 }), 0, 5.0, 0));
  }
  const head = new THREE.Group();
  head.name = "head";
  head.position.y = 8.2;
  root.add(head);
  return { root, head };
}

function createPulseTurret(tier: number, branch: TurretBranch | null): THREE.Group {
  const { root, head } = turretPedestal("pulse", tier);
  const pal = turretPalette("pulse");
  const metal = std(0x8aa0b8, { metal: 0.72, rough: 0.26 });
  const pathGlow = branch === "a" ? 0xfb7185 : branch === "b" ? 0x67e8f9 : pal.glow;
  const accent = std(branch === "a" ? 0xf43f5e : branch === "b" ? 0x22d3ee : pal.accent, {
    metal: 0.45,
    rough: 0.22,
    emissive: pathGlow,
    eInt: 0.7,
  });
  head.add(mesh(boxGeo(5.6, 3.2, 5.2), std(pal.body, { metal: 0.55, rough: 0.32 }), 0, 0.4, 0));
  head.add(mesh(boxGeo(4.2, 1.1, 3.4), metal, 0, 2.2, -0.4));

  const gauss = Boolean(branch) && tier >= 1 && branch === "b";
  const rotary = Boolean(branch) && tier >= 1 && branch === "a";
  const twin = tier >= 1 && !rotary && !gauss;
  const len = gauss ? 18.5 : 11 + tier * 0.8;
  const rad = gauss ? 0.85 : 1.05;
  if (!rotary) {
    const barrel = addBarrel(head, len, rad, metal, twin ? -1.15 : 0, 0.5, 2.2);
    put(barrel, mesh(cylGeo(rad * 1.25, rad * 1.25, 1.4, 8), accent, 0, 0, 1.2)).rotation.x = Math.PI / 2;
    addMuzzle(barrel, len + 0.4, pal.glow);
    if (gauss) {
      barrel.add(mesh(boxGeo(0.35, 0.35, len * 0.9), accent, 0.9, 0, len * 0.45, false));
      barrel.add(mesh(boxGeo(0.35, 0.35, len * 0.9), accent, -0.9, 0, len * 0.45, false));
    }
  }

  if (twin) {
    const barrelR = addBarrel(head, len * 0.96, rad * 0.92, metal, 1.15, 0.5, 2.2, "barrelR");
    put(barrelR, mesh(cylGeo(rad * 1.15, rad * 1.15, 1.2, 8), accent, 0, 0, 1.1)).rotation.x = Math.PI / 2;
    addMuzzle(barrelR, len * 0.96 + 0.3, pal.glow);
    head.add(mesh(boxGeo(6.4, 2.4, 1.1), metal, 0, 0.2, -2.6));
    head.add(mesh(boxGeo(1.1, 2.8, 3.6), metal, -3.4, 0.4, -0.4));
    head.add(mesh(boxGeo(1.1, 2.8, 3.6), metal, 3.4, 0.4, -0.4));
  }
  if (rotary) {
    const cluster = new THREE.Group();
    cluster.position.set(0, 0.5, 2.0);
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      const tube = addBarrel(cluster, len * 1.05, 0.62, metal, Math.cos(a) * 2.05, Math.sin(a) * 2.05, 0, `barrel${i}`);
      tube.userData.restX = Math.cos(a) * 2.05;
      tube.userData.restY = Math.sin(a) * 2.05;
      addMuzzle(tube, len * 1.05 + 0.3, pal.glow);
    }
    markSpin(cluster, "z", 8.5);
    head.add(cluster);
    put(head, mesh(cylGeo(3.2, 3.2, 2.2, 8), accent, 0, 0.5, 1.4)).rotation.x = Math.PI / 2;
    head.add(mesh(boxGeo(7.4, 2.2, 2.4), metal, 0, -0.4, -2.4));
  }
  if (gauss) {
    const crystal = mesh(octGeo(2.2), std(0x9af7ff, { emissive: 0x3ee8ff, eInt: 1.0, metal: 0.15 }), 0, 3.2, -1.2, false);
    crystal.name = "core";
    head.add(crystal);
    head.add(mesh(boxGeo(7.2, 1.4, 2.2), metal, 0, -1.4, -1.8));
  } else if (tier >= 1 && !twin) {
    head.add(mesh(boxGeo(6.4, 2.4, 1.1), metal, 0, 0.2, -2.6));
  }
  addAnchor(root, 14);
  return root;
}

function createTeslaTurret(tier: number, branch: TurretBranch | null): THREE.Group {
  const { root, head } = turretPedestal("tesla", tier);
  const pal = turretPalette("tesla");
  const metal = std(0x8a7aaa, { metal: 0.65, rough: 0.3 });
  const coil = std(pal.accent, { metal: 0.35, rough: 0.22, emissive: pal.glow, eInt: 0.8 });
  head.add(mesh(cylGeo(2.4, 3.0, 2.6, 8), std(pal.body, { metal: 0.5, rough: 0.34 }), 0, 0.2, 0));

  const storm = Boolean(branch) && tier >= 1 && branch === "a";
  const stun = Boolean(branch) && tier >= 1 && branch === "b";
  const forked = tier >= 1 && !storm && !stun;
  const mastH = stun ? 14 : 10 + tier * 1.2;
  const barrel = new THREE.Group();
  barrel.name = "barrel";
  barrel.position.set(0, 1.4, 0);
  barrel.userData.restX = 0;
  barrel.userData.restY = 1.4;
  barrel.userData.restZ = 0;
  barrel.userData.recoilAxis = "y";
  barrel.add(mesh(cylGeo(0.7, 1.1, mastH, 7), metal, 0, mastH / 2, 0));
  const rings = 3 + tier + (storm ? 2 : 0);
  for (let i = 0; i < rings; i++) {
    const y = 2.2 + i * (mastH / (rings + 0.4));
    const ring = mesh(torusGeo(1.7 + (i % 2) * 0.25, 0.22, 6, 12), coil, 0, y, 0, false);
    ring.rotation.x = Math.PI / 2;
    barrel.add(ring);
  }
  const orbR = stun ? 2.6 : 1.7 + tier * 0.2;
  const orb = mesh(icoGeo(orbR), std(pal.glow, { emissive: pal.glow, eInt: 1.15, metal: 0.15, rough: 0.12 }), 0, mastH + 0.6, 0, false);
  orb.name = "core";
  barrel.add(orb);
  head.add(barrel);

  const muzzle = new THREE.Object3D();
  muzzle.name = "muzzle";
  muzzle.position.set(0, mastH + 0.6, 0);
  barrel.add(muzzle);

  if (forked) {
    for (const x of [-2.6, 2.6]) {
      head.add(mesh(cylGeo(0.35, 0.5, 7.2, 6), metal, x, 3.8, 0.4));
      head.add(mesh(sphGeo(0.75, 7, 6), coil, x, 7.6, 0.4, false));
    }
    put(head, mesh(torusGeo(2.8, 0.2, 6, 12), coil, 0, 2.0, 0, false)).rotation.x = Math.PI / 2;
  }
  if (storm) {
    for (const x of [-3.2, 3.2]) {
      head.add(mesh(cylGeo(0.4, 0.55, 6.5, 6), metal, x, 3.4, 0));
      head.add(mesh(sphGeo(0.9, 7, 6), coil, x, 6.8, 0, false));
    }
    head.add(mesh(cylGeo(0.4, 0.55, 6.5, 6), metal, 0, 3.4, -3.2));
    head.add(mesh(sphGeo(0.9, 7, 6), coil, 0, 6.8, -3.2, false));
  }
  if (stun) {
    put(head, mesh(torusGeo(3.4, 0.28, 6, 14), coil, 0, 2.2, 0, false)).rotation.x = Math.PI / 2;
    const halo = mesh(torusGeo(4.2, 0.18, 6, 14), coil, 0, 4.4, 0, false);
    halo.rotation.x = Math.PI / 2;
    markSpin(halo, "y", 1.6);
    head.add(halo);
  }
  addAnchor(root, 8.2 + mastH + 3);
  return root;
}

function createRailgun(tier: number, branch: TurretBranch | null): THREE.Group {
  const { root, head } = turretPedestal("railgun", tier);
  const pal = turretPalette("railgun");
  const metal = std(0x9aa0a8, { metal: 0.78, rough: 0.24 });
  const accent = std(pal.accent, { metal: 0.5, rough: 0.2, emissive: pal.glow, eInt: 0.6 });
  head.add(mesh(boxGeo(6.2, 3.4, 6.4), std(pal.body, { metal: 0.55, rough: 0.32 }), 0, 0.3, -0.4));

  const lance = Boolean(branch) && tier >= 1 && branch === "a";
  const over = Boolean(branch) && tier >= 1 && branch === "b";
  const len = lance ? 20 : 15 + tier;
  const barrel = new THREE.Group();
  barrel.name = "barrel";
  barrel.position.set(0, 0.6, 2.4);
  barrel.userData.restX = 0;
  barrel.userData.restY = 0.6;
  barrel.userData.restZ = 2.4;
  barrel.add(mesh(boxGeo(0.45, 0.7, len), metal, -1.15, 0, len / 2));
  barrel.add(mesh(boxGeo(0.45, 0.7, len), metal, 1.15, 0, len / 2));
  barrel.add(mesh(boxGeo(1.6, 0.35, len * 0.92), accent, 0, 0, len / 2, false));
  barrel.add(mesh(boxGeo(3.4, 1.6, 2.2), metal, 0, 0, 1.0));
  addMuzzle(barrel, len + 0.3, pal.glow);
  head.add(barrel);

  if (tier >= 1) {
    head.add(mesh(boxGeo(1.2, 2.8, 5.4), metal, -3.4, 0.2, 0.4));
    head.add(mesh(boxGeo(1.2, 2.8, 5.4), metal, 3.4, 0.2, 0.4));
    for (let i = 0; i < 4; i++) {
      head.add(mesh(boxGeo(0.28, 2.2, 1.6), metal, -4.2, 0.4, -1.6 + i * 1.1));
      head.add(mesh(boxGeo(0.28, 2.2, 1.6), metal, 4.2, 0.4, -1.6 + i * 1.1));
    }
  }
  if (over) {
    const capL = mesh(cylGeo(1.3, 1.3, 4.2, 8), accent, -2.8, 2.4, -1.6, false);
    const capR = mesh(cylGeo(1.3, 1.3, 4.2, 8), accent, 2.8, 2.4, -1.6, false);
    capL.name = "core";
    head.add(capL, capR);
    barrel.add(mesh(boxGeo(2.2, 0.28, len * 0.8), std(0xff7a4a, { emissive: 0xff5522, eInt: 0.9 }), 0, 0.7, len * 0.45, false));
  } else if (lance) {
    put(barrel, mesh(coneGeo(0.7, 2.4, 6), accent, 0, 0, len + 0.6)).rotation.x = Math.PI / 2;
    const coil = mesh(torusGeo(2.2, 0.18, 6, 12), std(0xc4b5fd, { emissive: 0x8b5cf6, eInt: 0.9 }), 0, 0, len * 0.55, false);
    markSpin(coil, "z", 2.4);
    barrel.add(coil);
  }
  addAnchor(root, 14.5);
  return root;
}

function createMortar(tier: number, branch: TurretBranch | null): THREE.Group {
  const { root, head } = turretPedestal("mortar", tier);
  const pal = turretPalette("mortar");
  const metal = std(0x8a8078, { metal: 0.6, rough: 0.34 });
  const napalm = Boolean(branch) && tier >= 1 && branch === "a";
  const well = Boolean(branch) && tier >= 1 && branch === "b";
  const accentCol = napalm ? 0xff6a2a : pal.accent;
  const accent = std(accentCol, { metal: 0.4, rough: 0.24, emissive: accentCol, eInt: 0.6 });
  head.add(mesh(cylGeo(3.4, 4.0, 2.4, 8), std(pal.body, { metal: 0.5, rough: 0.36 }), 0, 0.2, 0));

  const barrel = new THREE.Group();
  barrel.name = "barrel";
  barrel.position.set(0, 1.2, 0.4);
  barrel.rotation.x = -0.85;
  barrel.userData.restX = 0;
  barrel.userData.restY = 1.2;
  barrel.userData.restZ = 0.4;
  const bore = well ? 2.5 : 2.0 + tier * 0.15;
  const len = 7.5 + tier * 0.6;
  const tube = mesh(cylGeo(bore * 0.82, bore, len, 8), metal, 0, 0, len / 2);
  tube.rotation.x = Math.PI / 2;
  barrel.add(tube);
  barrel.add(mesh(torusGeo(bore * 0.95, 0.22, 6, 12), accent, 0, 0, len, false));
  addMuzzle(barrel, len + 0.2, accentCol);
  head.add(barrel);

  if (tier >= 1) {
    head.add(mesh(boxGeo(8.2, 2.6, 1.0), metal, 0, 0.6, -3.4));
    addBarrel(head, 5.4, 1.05, metal, -2.3, 1.0, 0.2, "barrelL");
    addBarrel(head, 5.4, 1.05, metal, 2.3, 1.0, 0.2, "barrelR");
    const left = head.getObjectByName("barrelL");
    const right = head.getObjectByName("barrelR");
    if (left) left.rotation.x = -0.85;
    if (right) right.rotation.x = -0.85;
  }
  if (napalm) {
    head.add(mesh(cylGeo(1.2, 1.2, 3.6, 8), accent, -3.4, 1.6, -1.2));
    head.add(mesh(cylGeo(1.2, 1.2, 3.6, 8), accent, 3.4, 1.6, -1.2));
    addBarrel(head, 6.2, 1.3, metal, 0, 1.0, 0.2, "barrelB");
    const extra = head.getObjectByName("barrelB");
    if (extra) extra.rotation.x = -0.85;
  }
  if (well) {
    const core = mesh(sphGeo(1.8, 8, 6), std(0x6a40aa, { emissive: 0x8844ff, eInt: 1.0, metal: 0.2 }), 0, 3.4, -1.6, false);
    core.name = "core";
    head.add(core);
    head.add(mesh(torusGeo(2.6, 0.2, 6, 12), accent, 0, 3.4, -1.6, false));
    const shock = mesh(torusGeo(4.4, 0.22, 6, 14), accent, 0, 0.6, 0, false);
    shock.rotation.x = Math.PI / 2;
    markSpin(shock, "y", 1.5);
    head.add(shock);
  }
  addAnchor(root, 15);
  return root;
}

function createCryo(tier: number, branch: TurretBranch | null): THREE.Group {
  const { root, head } = turretPedestal("cryo", tier);
  const pal = turretPalette("cryo");
  const metal = std(0xa8c4d4, { metal: 0.55, rough: 0.28 });
  const iceGlow = branch === "a" ? 0xfda4af : branch === "b" ? 0xa5f3fc : pal.glow;
  const ice = std(branch === "a" ? 0xfb7185 : branch === "b" ? 0x67e8f9 : pal.accent, {
    metal: 0.2,
    rough: 0.16,
    emissive: iceGlow,
    eInt: 0.85,
  });
  head.add(mesh(boxGeo(5.8, 3.0, 5.0), std(pal.body, { metal: 0.48, rough: 0.32 }), 0, 0.3, 0));
  head.add(mesh(cylGeo(1.3, 1.3, 3.4, 8), ice, -2.6, 1.8, -1.4, false));
  head.add(mesh(cylGeo(1.3, 1.3, 3.4, 8), ice, 2.6, 1.8, -1.4, false));

  const shatter = Boolean(branch) && tier >= 1 && branch === "a";
  const web = Boolean(branch) && tier >= 1 && branch === "b";
  const len = web ? 9 : 11 + tier * 0.5;
  const barrel = addBarrel(head, len, web ? 1.6 : 1.15, metal, 0, 0.5, 2.0);
  put(barrel, mesh(coneGeo(web ? 2.4 : 1.5, 2.2, 7), ice, 0, 0, len + 0.4, false)).rotation.x = Math.PI / 2;
  addMuzzle(barrel, len + 1.2, pal.glow);

  if (tier >= 1) {
    const core = mesh(octGeo(1.35), ice, 0, 2.6, -1.6, false);
    core.name = "core";
    head.add(core);
    const nova = mesh(torusGeo(3.8, 0.22, 6, 14), ice, 0, 0.5, 0.6, false);
    nova.rotation.x = Math.PI / 2;
    markSpin(nova, "y", 1.2);
    head.add(nova);
  }
  if (shatter) {
    for (let i = 0; i < 4; i++) {
      const shard = mesh(tetraGeo(0.9), ice, 0, 0, 0, false);
      const a = (i * Math.PI) / 2;
      shard.position.set(Math.cos(a) * 1.8, 1.6, 1.2);
      head.add(shard);
    }
  }
  if (web) {
    head.add(mesh(torusGeo(4.4, 0.28, 6, 14), ice, 0, 0.4, 1.2, false));
    addBarrel(head, 11.2, 0.85, metal, -2.8, 0.5, 1.8, "barrelL");
    addBarrel(head, 11.2, 0.85, metal, 2.8, 0.5, 1.8, "barrelR");
    const dish = mesh(cylGeo(3.4, 0.6, 1.1, 10), ice, 0, 4.2, -1.8, false);
    markSpin(dish, "y", 1.8);
    head.add(dish);
    head.add(mesh(octGeo(1.8), ice, 0, 5.4, -1.8, false));
  }
  addAnchor(root, 14);
  return root;
}

function createPrism(tier: number, branch: TurretBranch | null): THREE.Group {
  const { root, head } = turretPedestal("prism", tier);
  const pal = turretPalette("prism");
  const metal = std(0x8a7098, { metal: 0.6, rough: 0.28 });
  const split = Boolean(branch) && tier >= 1 && branch === "a";
  const melt = Boolean(branch) && tier >= 1 && branch === "b";
  const glowCol = melt ? 0xff7a4a : pal.glow;
  const crystalMat = std(glowCol, { metal: 0.12, rough: 0.1, emissive: glowCol, eInt: 1.05 });
  head.add(mesh(boxGeo(5.4, 3.0, 5.4), std(pal.body, { metal: 0.5, rough: 0.3 }), 0, 0.3, 0));

  const crystalR = 1.5 + tier * 0.35 + (melt ? 0.7 : 0);
  const core = mesh(octGeo(crystalR), crystalMat, 0, 2.4, -0.4, false);
  core.name = "core";
  head.add(core);

  const len = 10 + tier;
  const barrel = addBarrel(head, len, 0.7, metal, 0, 0.6, 2.2);
  barrel.add(mesh(octGeo(1.05), crystalMat, 0, 0, len + 0.2, false));
  addMuzzle(barrel, len + 0.8, glowCol);

  if (tier >= 1) {
    put(head, mesh(torusGeo(2.4, 0.2, 6, 12), crystalMat, 0, 2.4, -0.4, false)).rotation.x = Math.PI / 2;
    put(head, mesh(torusGeo(3.1, 0.16, 6, 12), crystalMat, 0, 2.4, -0.4, false)).rotation.x = Math.PI / 2;
    head.add(mesh(boxGeo(0.35, 2.6, 0.35), metal, -2.6, 1.4, -1.8));
    head.add(mesh(boxGeo(0.35, 2.6, 0.35), metal, 2.6, 1.4, -1.8));
  }
  if (split) {
    addBarrel(head, len * 0.85, 0.5, metal, -2.0, 0.5, 1.8, "barrelL");
    addBarrel(head, len * 0.85, 0.5, metal, 2.0, 0.5, 1.8, "barrelR");
    head.add(mesh(octGeo(0.9), crystalMat, -2.0, 1.8, 0.4, false));
    head.add(mesh(octGeo(0.9), crystalMat, 2.0, 1.8, 0.4, false));
  }
  if (melt) {
    head.add(mesh(cylGeo(1.6, 1.8, 2.4, 8), std(0xff7a4a, { emissive: 0xff5522, eInt: 0.9 }), 0, 0.2, -2.6, false));
    const solar = mesh(octGeo(2.1), std(0xffe08a, { emissive: 0xffb020, eInt: 1.15 }), 0, 4.2, -0.4, false);
    solar.name = "core";
    head.add(solar);
  }
  addAnchor(root, 15);
  return root;
}

function createGeothermal(tier: number): THREE.Group {
  const g = new THREE.Group();
  g.userData.kind = "geothermal";
  const rock = std(0x4a2a1c, { metal: 0.22, rough: 0.62 });
  const steel = std(0x8aa0b8, { metal: 0.7, rough: 0.28 });
  const glow = std(0xff7a3d, { metal: 0.16, rough: 0.18, emissive: 0xff5a1f, eInt: 1.15 });
  g.add(pad(HEX_R * 0.78, 1.6, 0x241810));
  g.add(mesh(cylGeo(9.2, 10.4, 3.6, 8), rock, 0, 3.1, 0));
  g.add(mesh(cylGeo(4.6, 5.8, 14 + tier * 2, 8), steel, 0, 11.2, 0));
  const vent = mesh(cylGeo(2.8, 3.2, 2.6, 8), glow, 0, 19.2 + tier, 0, false);
  vent.name = "core";
  g.add(vent);
  const steam = mesh(sphGeo(3.1, 8, 6), std(0xffe7c2, { emissive: 0xffb060, eInt: 0.85, opacity: 0.5 }), 0, 22.6 + tier, 0, false);
  g.add(steam);
  g.add(mesh(cylGeo(1.4, 1.8, 11.2, 7), steel, -7.0, 8.6, 2.8));
  g.add(mesh(cylGeo(1.4, 1.8, 11.2, 7), steel, 7.0, 8.6, -2.8));
  g.add(mesh(boxGeo(3.2, 1.2, 8.4), rock, 0, 4.4, 7.2));
  if (tier >= 1) {
    const ring = mesh(torusGeo(7.2, 0.28, 6, 16), glow, 0, 7.2, 0, false);
    ring.rotation.x = Math.PI / 2;
    markSpin(ring, "y", 0.7);
    g.add(ring);
  }
  if (tier >= 2) g.add(mesh(cylGeo(2.6, 3.0, 7.2, 8), steel, 0, 25 + tier, 0));
  addAnchor(g, 26 + tier);
  return g;
}

function createTidal(tier: number): THREE.Group {
  const g = new THREE.Group();
  g.userData.kind = "tidal";
  const hull = std(0x164e63, { metal: 0.55, rough: 0.32 });
  const blade = std(0x7dd3fc, { metal: 0.62, rough: 0.2, emissive: 0x22d3ee, eInt: 0.55 });
  g.add(pad(HEX_R * 0.78, 1.4, 0x0f2a33));
  g.add(mesh(boxGeo(20.4, 2.6, 10.2), hull, 0, 2.8, 0));
  g.add(mesh(boxGeo(4.2, 6.4, 3.2), hull, -8.2, 5.4, 0));
  g.add(mesh(boxGeo(4.2, 6.4, 3.2), hull, 8.2, 5.4, 0));
  const rotor = new THREE.Group();
  rotor.position.set(0, 8.2, 0);
  markSpin(rotor, "z", 2.4 + tier * 0.4);
  const blades = 4 + (tier >= 1 ? 1 : 0);
  for (let i = 0; i < blades; i++) {
    const a = (i / blades) * Math.PI * 2;
    const arm = mesh(boxGeo(1.4, 11.4, 0.5), blade, Math.cos(a) * 4.2, Math.sin(a) * 4.2, 0, false);
    arm.rotation.z = a;
    rotor.add(arm);
  }
  rotor.add(mesh(cylGeo(1.8, 1.8, 2.0, 8), hull, 0, 0, 0));
  g.add(rotor);
  if (tier >= 1) g.add(mesh(boxGeo(18.2, 1.4, 2.6), blade, 0, 4.0, 6.2, false));
  if (tier >= 2) {
    const ring = mesh(torusGeo(8.4, 0.24, 6, 16), blade, 0, 8.2, 0, false);
    markSpin(ring, "z", -1.2);
    g.add(ring);
  }
  addAnchor(g, 16);
  return g;
}

function createNuclear(tier: number): THREE.Group {
  const g = new THREE.Group();
  g.userData.kind = "nuclear";
  const hull = std(0x1f2933, { metal: 0.68, rough: 0.3 });
  const dark = std(0x111827, { metal: 0.5, rough: 0.4 });
  const glow = std(0xa3e635, { metal: 0.14, rough: 0.16, emissive: 0x84cc16, eInt: 1.25 });
  g.add(pad(HEX_R * 0.72, 1.8, 0x142016));
  g.add(mesh(cylGeo(9.2, 10.2, 5.6, 8), hull, 0, 4.2, 0));
  g.add(mesh(cylGeo(5.8, 6.8, 10.2, 8), dark, 0, 11.4, 0));
  const core = mesh(sphGeo(3.8, 12, 10), glow, 0, 12.6, 0, false);
  core.name = "core";
  g.add(core);
  const ring = mesh(torusGeo(6.0, 0.32, 6, 18), glow, 0, 12.6, 0, false);
  ring.rotation.x = Math.PI / 2;
  markSpin(ring, "y", 0.85);
  g.add(ring);
  g.add(mesh(cylGeo(1.8, 2.4, 16.4, 8), hull, -7.2, 10.4, 3.6));
  g.add(mesh(cylGeo(1.8, 2.4, 16.4, 8), hull, 7.2, 10.4, -3.6));
  g.add(mesh(cylGeo(2.6, 1.6, 2.2, 8), glow, -7.2, 19.2, 3.6, false));
  g.add(mesh(cylGeo(2.6, 1.6, 2.2, 8), glow, 7.2, 19.2, -3.6, false));
  if (tier >= 1) {
    g.add(mesh(cylGeo(1.8, 2.3, 17.4, 8), hull, 7.0, 11.0, 3.8));
    g.add(mesh(cylGeo(1.8, 2.3, 17.4, 8), hull, -7.0, 11.0, -3.8));
  }
  if (tier >= 2) {
    const aura = mesh(torusGeo(10.4, 0.28, 6, 18), glow, 0, 2.6, 0, false);
    aura.rotation.x = Math.PI / 2;
    markSpin(aura, "y", 0.55);
    g.add(aura);
  }
  addAnchor(g, 22);
  return g;
}

function createRelay(tier: number): THREE.Group {
  const g = new THREE.Group();
  g.userData.kind = "relay";
  const steel = std(0x8aa0b8, { metal: 0.72, rough: 0.26 });
  const glow = std(0xfacc15, { metal: 0.2, rough: 0.18, emissive: 0xf59e0b, eInt: 1.15 });
  g.add(pad(HEX_R * 0.7, 1.5, 0x241c10));
  g.add(mesh(cylGeo(2.4, 4.2, 12.4, 6), steel, 0, 7.4, 0));
  g.add(mesh(boxGeo(1.1, 14.2, 1.1), steel, -5.4, 8.6, 0));
  g.add(mesh(boxGeo(1.1, 14.2, 1.1), steel, 5.4, 8.6, 0));
  g.add(mesh(boxGeo(12.2, 0.7, 0.7), glow, 0, 12.4, 0, false));
  const dish = mesh(cylGeo(9.4, 1.6, 2.8, 12), glow, 0, 16.2, 0, false);
  dish.rotation.x = 0.55;
  g.add(dish);
  g.add(mesh(boxGeo(0.5, 7.2, 0.5), steel, 0, 19.2, 0));
  const core = mesh(sphGeo(2.2, 8, 6), glow, 0, 18.4, 0, false);
  core.name = "core";
  g.add(core);
  g.add(mesh(boxGeo(10.4, 1.1, 2.2), glow, 0, 9.2, 0, false));
  if (tier >= 1) g.add(mesh(torusGeo(6.2, 0.24, 6, 14), glow, 0, 9.6, 0, false)).rotation.x = Math.PI / 2;
  if (tier >= 2) {
    const ring = mesh(torusGeo(9.2, 0.26, 6, 16), glow, 0, 2.4, 0, false);
    ring.rotation.x = Math.PI / 2;
    markSpin(ring, "y", 1.1);
    g.add(ring);
  }
  addAnchor(g, 22);
  return g;
}

function createRadar(tier: number): THREE.Group {
  const g = new THREE.Group();
  g.userData.kind = "radar";
  const steel = std(0x64748b, { metal: 0.7, rough: 0.28 });
  const glow = std(0x67e8f9, { metal: 0.16, rough: 0.16, emissive: 0x22d3ee, eInt: 1.15 });
  g.add(pad(HEX_R * 0.7, 1.5, 0x12202a));
  g.add(mesh(cylGeo(2.2, 3.6, 22 + tier * 2, 8), steel, 0, 12.4, 0));
  g.add(mesh(boxGeo(10.2, 1.6, 10.2), steel, 0, 4.4, 0));
  const dish = new THREE.Group();
  dish.position.set(0, 25 + tier, 0);
  markSpin(dish, "y", 1.4);
  const plate = mesh(cylGeo(11.6, 1.8, 2.2, 16), glow, 0, 0, 0, false);
  plate.rotation.x = 0.85;
  dish.add(plate);
  dish.add(mesh(boxGeo(0.55, 0.55, 12.4), steel, 0, 0.8, 5.2));
  g.add(dish);
  const core = mesh(sphGeo(1.8, 8, 6), glow, 0, 25 + tier, 0, false);
  core.name = "core";
  g.add(core);
  addAnchor(g, 30 + tier);
  return g;
}

function createRefinery(tier: number): THREE.Group {
  const g = new THREE.Group();
  g.userData.kind = "refinery";
  const hull = std(0x3f2a12, { metal: 0.5, rough: 0.38 });
  const steel = std(0x94a3b8, { metal: 0.68, rough: 0.28 });
  const glow = std(0xfbbf24, { metal: 0.2, rough: 0.2, emissive: 0xf59e0b, eInt: 0.95 });
  g.add(pad(HEX_R * 0.78, 1.5, 0x241808));
  g.add(mesh(boxGeo(18.6, 8.4, 14.8), hull, 0, 5.6, 0));
  g.add(mesh(cylGeo(3.2, 3.8, 18 + tier, 8), steel, -5.6, 14.2, -2.8));
  g.add(mesh(cylGeo(2.6, 3.2, 15 + tier, 8), steel, 5.8, 12.4, 3.0));
  g.add(mesh(cylGeo(2.2, 2.6, 2.4, 8), glow, -5.6, 24.2 + tier, -2.8, false));
  g.add(mesh(boxGeo(7.2, 3.6, 4.6), steel, 0, 10.6, -4.8));
  g.add(mesh(boxGeo(14.4, 1.2, 2.2), glow, 0, 9.6, 6.4, false));
  const core = mesh(sphGeo(2.2, 8, 6), glow, 0, 10.2, 1.2, false);
  core.name = "core";
  g.add(core);
  if (tier >= 1) g.add(mesh(boxGeo(12.2, 1.4, 2.6), glow, 0, 9.0, 6.0, false));
  if (tier >= 2) g.add(mesh(cylGeo(1.6, 1.9, 7.4, 7), steel, 0, 14.2, 0));
  addAnchor(g, 26);
  return g;
}

function createBeacon(tier: number): THREE.Group {
  const g = new THREE.Group();
  g.userData.kind = "beacon";
  const steel = std(0x94a3b8, { metal: 0.7, rough: 0.26 });
  const glow = std(0x34d399, { metal: 0.16, rough: 0.16, emissive: 0x10b981, eInt: 1.25 });
  g.add(pad(HEX_R * 0.68, 1.5, 0x102018));
  g.add(mesh(cylGeo(2.4, 4.0, 20 + tier * 2, 8), steel, 0, 11.4, 0));
  g.add(mesh(boxGeo(8.4, 1.8, 8.4), steel, 0, 4.2, 0));
  const lamp = mesh(sphGeo(4.2, 10, 8), glow, 0, 23.4 + tier, 0, false);
  lamp.name = "core";
  g.add(lamp);
  const ring = mesh(torusGeo(6.4, 0.32, 6, 16), glow, 0, 23.4 + tier, 0, false);
  ring.rotation.x = Math.PI / 2;
  markSpin(ring, "y", 0.8);
  g.add(ring);
  g.add(mesh(cylGeo(0.4, 0.4, 8.4, 6), glow, 4.6, 14.2, 0, false));
  g.add(mesh(cylGeo(0.4, 0.4, 8.4, 6), glow, -4.6, 14.2, 0, false));
  if (tier >= 1) g.add(mesh(cylGeo(1.4, 1.7, 4.8, 7), steel, 0, 22.6 + tier, 0));
  if (tier >= 2) {
    const aura = mesh(torusGeo(9.4, 0.24, 6, 16), glow, 0, 2.4, 0, false);
    aura.rotation.x = Math.PI / 2;
    markSpin(aura, "y", 0.6);
    g.add(aura);
  }
  addAnchor(g, 28 + tier);
  return g;
}

function createEmp(tier: number, branch: TurretBranch | null): THREE.Group {
  const { root, head } = turretPedestal("emp", tier);
  const pal = turretPalette("emp");
  const cage = Boolean(branch) && tier >= 1 && branch === "a";
  const breaker = Boolean(branch) && tier >= 1 && branch === "b";
  const glowCol = breaker ? 0x60a5fa : pal.glow;
  const glow = std(glowCol, { metal: 0.14, rough: 0.14, emissive: glowCol, eInt: 1.1 });
  head.add(mesh(boxGeo(5.4, 2.8, 5.4), std(pal.body, { metal: 0.52, rough: 0.3 }), 0, 0.3, 0));
  const core = mesh(sphGeo(cage ? 2.4 : 1.8, 10, 8), glow, 0, 2.6, 0, false);
  core.name = "core";
  head.add(core);
  const ring = mesh(torusGeo(cage ? 4.2 : 3.2, 0.22, 6, 16), glow, 0, 2.6, 0, false);
  ring.rotation.x = Math.PI / 2;
  markSpin(ring, "y", cage ? 1.6 : 1.1);
  head.add(ring);
  if (breaker) {
    const barrel = addBarrel(head, 14.5, 0.85, std(0x93c5fd, { metal: 0.6, rough: 0.22 }), 0, 0.6, 2.2);
    head.add(mesh(octGeo(1.6), glow, 0, 0.6, 16.4, false));
    addMuzzle(barrel, 15.2, glowCol);
    head.add(mesh(boxGeo(7.4, 1.4, 2.4), std(0x1e3a8a, { metal: 0.5, rough: 0.3 }), 0, -0.6, -2.2));
  } else {
    const muzzle = new THREE.Object3D();
    muzzle.name = "muzzle";
    muzzle.position.set(0, 2.6, 0);
    head.add(muzzle);
  }
  if (cage) {
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      head.add(mesh(cylGeo(0.42, 0.55, 7.2, 6), glow, Math.cos(a) * 4.2, 2.0, Math.sin(a) * 4.2, false));
    }
    const cageRing = mesh(torusGeo(4.4, 0.22, 6, 16), glow, 0, 5.2, 0, false);
    cageRing.rotation.x = Math.PI / 2;
    markSpin(cageRing, "y", -1.4);
    head.add(cageRing);
  }
  addAnchor(root, 14);
  return root;
}

function createFlak(tier: number, branch: TurretBranch | null): THREE.Group {
  const { root, head } = turretPedestal("flak", tier);
  const pal = turretPalette("flak");
  const shred = Boolean(branch) && tier >= 1 && branch === "a";
  const curtain = Boolean(branch) && tier >= 1 && branch === "b";
  const metal = std(0x94a3b8, { metal: 0.7, rough: 0.26 });
  const accent = std(curtain ? 0xfdba74 : pal.accent, { metal: 0.4, rough: 0.22, emissive: pal.glow, eInt: 0.7 });
  head.add(mesh(boxGeo(6.2, 3.0, 5.4), std(pal.body, { metal: 0.52, rough: 0.32 }), 0, 0.3, 0));
  const barrels = shred ? 6 : curtain ? 3 : 2;
  for (let i = 0; i < barrels; i++) {
    const x = (i - (barrels - 1) / 2) * (shred ? 1.25 : 2.3);
    const barrel = addBarrel(head, curtain ? 7.6 : shred ? 10.4 : 9.6, shred ? 0.48 : curtain ? 0.95 : 0.72, metal, x, 0.5, 2.0, i === 0 ? "barrel" : `barrel${i}`);
    addMuzzle(barrel, curtain ? 8.4 : shred ? 11.2 : 10.4, pal.glow);
  }
  if (curtain) {
    head.add(mesh(boxGeo(10.2, 1.6, 3.0), accent, 0, 2.0, -1.6));
    head.add(mesh(cylGeo(2.4, 2.8, 1.4, 10), accent, 0, 2.6, 0.4, false));
  }
  if (shred) {
    const drum = mesh(cylGeo(2.1, 2.1, 3.0, 8), accent, 0, 2.6, -1.8, false);
    markSpin(drum, "z", 4.2);
    head.add(drum);
    head.add(mesh(boxGeo(8.6, 1.1, 1.4), metal, 0, 0.2, -3.0));
  }
  addAnchor(root, 14);
  return root;
}

function createMissile(tier: number, branch: TurretBranch | null): THREE.Group {
  const { root, head } = turretPedestal("missile", tier);
  const pal = turretPalette("missile");
  const hunter = Boolean(branch) && tier >= 1 && branch === "a";
  const cluster = Boolean(branch) && tier >= 1 && branch === "b";
  const metal = std(0xcbd5e1, { metal: 0.72, rough: 0.24 });
  const accent = std(hunter ? 0xfde68a : pal.accent, { metal: 0.35, rough: 0.2, emissive: pal.glow, eInt: 0.75 });
  head.add(mesh(boxGeo(6.4, 3.2, 6.2), std(pal.body, { metal: 0.52, rough: 0.32 }), 0, 0.4, 0));
  const racks = cluster ? 4 : hunter ? 1 : 2;
  for (let i = 0; i < racks; i++) {
    const x = (i - (racks - 1) / 2) * (cluster ? 2.0 : 2.6);
    const tube = addBarrel(head, hunter ? 15.2 : cluster ? 8.4 : 9.2, hunter ? 1.05 : 0.7, metal, x, 0.7, 2.2, i === 0 ? "barrel" : `barrel${i}`);
    tube.add(mesh(coneGeo(hunter ? 1.15 : 0.7, hunter ? 2.8 : 2.2, 7), accent, 0, 0, hunter ? 16.4 : cluster ? 9.4 : 10.2, false));
    addMuzzle(tube, hunter ? 17.2 : cluster ? 10.2 : 11.0, pal.glow);
  }
  if (cluster) {
    head.add(mesh(boxGeo(10.4, 1.8, 3.8), accent, 0, 2.4, -1.4));
    head.add(mesh(boxGeo(9.2, 2.2, 2.2), metal, 0, 0.2, -3.2));
  }
  if (hunter) {
    const lens = mesh(sphGeo(1.8, 8, 6), accent, 0, 3.2, -1.6, false);
    lens.name = "core";
    head.add(lens);
    head.add(mesh(boxGeo(2.2, 4.4, 2.2), metal, 0, 2.4, -3.0));
  }
  addAnchor(root, 15);
  return root;
}

export function tierAccent(tier: number, branch: TurretBranch | null): number {
  if (tier >= 2) return branch === "b" ? 0x10b981 : 0xf43f5e;
  if (tier >= 1) return 0xf59e0b;
  return 0x38bdf8;
}

export function createTierKit(tier: number, branch: TurretBranch | null): THREE.Group {
  const color = tierAccent(tier, branch);
  const g = new THREE.Group();
  g.name = "tierKit";
  const ring = mesh(
    torusGeo(12.4, 0.72, 8, 24),
    std(color, { metal: 0.22, rough: 0.14, emissive: color, eInt: 2.15 }),
    0,
    0.7,
    0,
    false,
  );
  ring.rotation.x = Math.PI / 2;
  ring.name = "tierRing";
  g.add(ring);
  const trim = mesh(
    torusGeo(8.2, 0.22, 6, 18),
    std(color, { metal: 0.4, rough: 0.2, emissive: color, eInt: 1.25 }),
    0,
    3.1,
    0,
    false,
  );
  trim.rotation.x = Math.PI / 2;
  trim.name = "tierTrim";
  g.add(trim);
  const pips = tier >= 2 ? 3 : tier >= 1 ? 2 : 1;
  for (let i = 0; i < pips; i++) {
    const a = -Math.PI / 2 + (i - (pips - 1) / 2) * 0.46;
    const pip = mesh(octGeo(1.15), std(color, { metal: 0.3, rough: 0.18, emissive: color, eInt: 1.7 }), Math.cos(a) * 11.2, 1.7, Math.sin(a) * 11.2, false);
    pip.name = `tierPip${i}`;
    g.add(pip);
  }
  return g;
}

export interface BeltModelPorts {
  inn: number | null;
  inn2: number | null;
  out: number | null;
}

function oppositeVisual(dir: number): number {
  return (dir + 3) % 6;
}

function beltYaw(dir: number): number {
  const step = [
    { q: 1, r: 0 },
    { q: 1, r: -1 },
    { q: 0, r: -1 },
    { q: -1, r: 0 },
    { q: -1, r: 1 },
    { q: 0, r: 1 },
  ][((dir % 6) + 6) % 6]!;
  const x = Math.sqrt(3) * step.q + (Math.sqrt(3) / 2) * step.r;
  const z = (3 / 2) * step.r;
  return Math.atan2(x, z);
}

function addBeltRun(
  g: THREE.Group,
  inn: number,
  out: number,
  chevronMat: THREE.Material,
  railMat: THREE.Material,
  runnerMat: THREE.Material,
): void {
  const samples = beltCurveLocal(inn, out, HEX_R * 0.9, beltTurns(inn, out) ? 14 : 8);
  const pts = samples.map((p) => new THREE.Vector3(p.x, 1.78, p.z));
  if (pts.length < 2) return;
  const curve = new THREE.CatmullRomCurve3(pts);
  const runner = new THREE.Mesh(new THREE.TubeGeometry(curve, 22, 3.15, 7, false), runnerMat);
  runner.name = "beltRunner";
  runner.castShadow = false;
  g.add(runner);
  for (const side of [-1, 1]) {
    const railPts = samples.map((p, i) => {
      const yaw = p.yaw;
      const nx = Math.cos(yaw) * 4.55 * side;
      const nz = -Math.sin(yaw) * 4.55 * side;
      return new THREE.Vector3(p.x + nx, 2.02, p.z + nz);
    });
    if (railPts.length >= 2) {
      const rail = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(railPts), 18, 0.42, 5, false), railMat);
      rail.castShadow = false;
      g.add(rail);
    }
  }
  const chevrons = 5;
  for (let i = 0; i < chevrons; i++) {
    const chev = mesh(boxGeo(3.8, 0.26, 2.6), chevronMat, 0, 2.18, 0, false);
    chev.name = "beltChevron";
    chev.userData.slot = i;
    chev.userData.curve = samples.map((p) => ({ x: p.x, z: p.z, yaw: p.yaw }));
    g.add(chev);
  }
}

function createTransformer(tier: number): THREE.Group {
  const g = new THREE.Group();
  g.userData.kind = "transformer";
  const body = std(0x2a2438, { metal: 0.58, rough: 0.34 });
  const metal = std(0x9aa3b5, { metal: 0.76, rough: 0.26 });
  g.add(pad(HEX_R * 0.56, 1.55, 0x1a1624));
  g.add(mesh(boxGeo(13.4, 6.2, 9.2), body, 0, 4.6, 0));
  g.add(mesh(boxGeo(14.1, 0.7, 9.8), metal, 0, 8.0, 0));
  g.add(mesh(cylGeo(2.1, 2.3, 7.4, 10), std(0xc084fc, { metal: 0.28, rough: 0.22, emissive: 0xa855f7, eInt: 0.55 }), -3.4, 11.4, 0));
  g.add(mesh(cylGeo(2.1, 2.3, 7.4, 10), std(0xf0abfc, { metal: 0.28, rough: 0.22, emissive: 0xe879f9, eInt: 0.7 }), 3.4, 11.4, 0));
  g.add(mesh(cylGeo(0.55, 0.7, 2.6, 8), metal, -3.4, 16.1, 0));
  g.add(mesh(cylGeo(0.55, 0.7, 2.6, 8), metal, 3.4, 16.1, 0));
  const lv = mesh(sphGeo(0.85, 8, 6), std(0xf59e0b, { emissive: 0xf59e0b, eInt: 1.05 }), -5.6, 6.4, 4.8, false);
  lv.name = "lvPort";
  g.add(lv);
  const hv = mesh(sphGeo(0.95, 8, 6), std(0xe879f9, { emissive: 0xd946ef, eInt: 1.25 }), 5.6, 6.4, 4.8, false);
  hv.name = "hvPort";
  g.add(hv);
  const core = mesh(octGeo(1.15), std(0xf5d0fe, { emissive: 0xe879f9, eInt: 1.15 }), 0, 9.4, 0, false);
  core.name = "core";
  markSpin(core, "y", 1.6 + tier * 0.3);
  g.add(core);
  if (tier >= 1) {
    const halo = mesh(torusGeo(4.4, 0.18, 6, 16), std(0xe879f9, { emissive: 0xd946ef, eInt: 0.9 }), 0, 9.2, 0, false);
    halo.rotation.x = Math.PI / 2;
    markSpin(halo, "y", 1.1);
    g.add(halo);
  }
  addAnchor(g, 16.8);
  return g;
}

function createConveyor(tier: number, ports: BeltModelPorts | null, merger: boolean): THREE.Group {
  const g = new THREE.Group();
  g.userData.kind = merger ? "merger" : "conveyor";
  const deck = mesh(hexGeo(HEX_R * 0.98, 1.15), std(0x3f4a3a, { metal: 0.38, rough: 0.52 }), 0, 0.7, 0);
  deck.rotation.y = Math.PI / 6;
  g.add(deck);
  const belt = mesh(hexGeo(HEX_R * 0.78, 0.42), std(0x1f2933, { metal: 0.22, rough: 0.62 }), 0, 1.45, 0);
  belt.rotation.y = Math.PI / 6;
  belt.name = "beltDeck";
  g.add(belt);
  const runnerMat = std(0x1f2937, { metal: 0.32, rough: 0.48, emissive: 0x334155, eInt: 0.18 });
  const railMat = std(0xcbd5e1, { metal: 0.72, rough: 0.26 });
  const chevronMat = std(0xfbbf24, { metal: 0.2, rough: 0.3, emissive: 0xf59e0b, eInt: 0.85 });
  const out = ports?.out ?? null;
  const inn = ports?.inn ?? null;
  const inn2 = merger ? (ports?.inn2 ?? null) : null;
  if (inn != null && out != null && inn !== out) addBeltRun(g, inn, out, chevronMat, railMat, runnerMat);
  if (inn2 != null && out != null && inn2 !== out) addBeltRun(g, inn2, out, chevronMat, railMat, runnerMat);
  if ((inn == null || out == null) && inn2 == null) {
    const runYaw = out != null ? beltYaw(out) : inn != null ? beltYaw(oppositeVisual(inn)) : 0;
    const runner = mesh(boxGeo(9.2, 0.55, HEX_R * 1.55), runnerMat, 0, 1.72, 0, false);
    runner.rotation.y = runYaw;
    runner.name = "beltRunner";
    g.add(runner);
  }
  const mark = (dir: number | null, color: number, name: string) => {
    if (dir == null) return;
    const yaw = beltYaw(dir);
    const arrow = mesh(boxGeo(3.2, 0.7, 7.4), std(color, { metal: 0.25, rough: 0.32, emissive: color, eInt: 0.9 }), Math.sin(yaw) * 11.5, 2.15, Math.cos(yaw) * 11.5, false);
    arrow.rotation.y = yaw;
    arrow.name = name;
    g.add(arrow);
  };
  mark(inn, 0x34d399, "beltIn");
  if (merger) mark(inn2, 0x6ee7b7, "beltIn2");
  mark(out, 0xf59e0b, "beltOut");
  if (tier >= 1) {
    const lamp = mesh(sphGeo(1.1), std(0x7af0ff, { emissive: 0x22d3ee, eInt: 1.2 }), 0, 2.6, 0, false);
    lamp.name = "core";
    g.add(lamp);
  }
  return g;
}

export function createStructureModel(
  kind: StructureKind,
  tier: number,
  branch: TurretBranch | null,
  mega: "core" | "wing" | null = null,
  seated = true,
  belt: BeltModelPorts | null = null,
): THREE.Group {
  const hq = kind === "hq";
  const raw = Math.max(0, Math.floor(tier));
  const t = hq ? Math.min(3, Math.round((Math.min(9, raw) * 3) / 9)) : Math.max(0, Math.min(2, raw));
  let root: THREE.Group;
  switch (kind) {
    case "hq":
      root = createHQ(t);
      break;
    case "waterMill":
      root = createWaterMill(t);
      break;
    case "windTurbine":
      root = createWindTurbine(t);
      break;
    case "solarArray":
      root = mega === "core" ? createSolarCore(t) : mega === "wing" ? createSolarWing(t) : createSolar(t);
      break;
    case "fusion":
      root = createFusion(Math.min(2, t));
      break;
    case "pylon":
      root = createPylon(t);
      break;
    case "capacitor":
      root = createCapacitor(t);
      break;
    case "extractor":
      root = createExtractor(t);
      break;
    case "pulse":
      root = createPulseTurret(t, branch);
      break;
    case "tesla":
      root = createTeslaTurret(t, branch);
      break;
    case "railgun":
      root = createRailgun(t, branch);
      break;
    case "mortar":
      root = createMortar(t, branch);
      break;
    case "cryo":
      root = createCryo(t, branch);
      break;
    case "prism":
      root = createPrism(t, branch);
      break;
    case "geothermal":
      root = createGeothermal(t);
      break;
    case "tidal":
      root = createTidal(t);
      break;
    case "nuclear":
      root = createNuclear(t);
      break;
    case "relay":
      root = createRelay(t);
      break;
    case "radar":
      root = createRadar(t);
      break;
    case "refinery":
      root = createRefinery(t);
      break;
    case "beacon":
      root = createBeacon(t);
      break;
    case "emp":
      root = createEmp(t, branch);
      break;
    case "flak":
      root = createFlak(t, branch);
      break;
    case "missile":
      root = createMissile(t, branch);
      break;
    case "transformer":
      root = createTransformer(t);
      break;
    case "conveyor":
      root = createConveyor(t, belt, false);
      break;
    case "merger":
      root = createConveyor(t, belt, true);
      break;
    default:
      root = createPylon(t);
      break;
  }
  if (kind !== "conveyor" && kind !== "merger") root.add(createTierKit(Math.min(2, t), branch));
  root.userData.tier = t;
  root.userData.branch = branch;
  if (!seated) return root;
  return seatOnHex(root, PLINTH_ACCENT[kind] ?? 0x7af0ff, t, kind);
}

export function createResourceSpire(kind: ResourceKind): THREE.Group {
  const g = new THREE.Group();
  g.userData.kind = `resource:${kind}`;
  if (kind === "iron") {
    const dark = std(0x2a3036, { metal: 0.72, rough: 0.42 });
    const iron = std(0x8d97a3, { metal: 0.88, rough: 0.28, emissive: 0x6d7c8c, eInt: 0.22 });
    const gleam = std(0xd5dee8, { metal: 0.94, rough: 0.16, emissive: 0xb7c6d6, eInt: 0.38 });
    const seam = std(0xffb04a, { metal: 0.28, rough: 0.22, emissive: 0xff7a18, eInt: 1.55 });
    const steel = std(0xc5d0dc, { metal: 0.7, rough: 0.22, emissive: 0x8aa0b8, eInt: 0.55 });
    g.add(mesh(hexGeo(8.6, 1.6), std(0x1c2228, { metal: 0.4, rough: 0.7 }), 0, 0.8, 0));
    const boulders: [number, number, number, number, number, number][] = [
      [0.2, 4.6, 0.1, 4.6, 5.4, 4.2],
      [3.8, 3.4, 1.6, 3.2, 3.8, 2.8],
      [-3.6, 3.1, -1.2, 3.0, 3.4, 2.7],
      [1.5, 2.8, -3.4, 2.6, 2.8, 2.4],
      [-2.4, 2.5, 3.2, 2.4, 2.6, 2.2],
      [0.4, 6.8, -0.6, 2.2, 3.2, 2.0],
    ];
    for (const [x, y, z, sx, sy, sz] of boulders) {
      const rock = mesh(dodecaGeo(1), iron, x, y, z);
      rock.scale.set(sx, sy, sz);
      rock.rotation.set(x * 0.08, z * 0.12, y * 0.04);
      g.add(rock);
      const cap = mesh(icoGeo(0.7), gleam, x * 0.7, y + sy * 0.42, z * 0.7, false);
      cap.scale.set(sx * 0.42, sy * 0.22, sz * 0.42);
      g.add(cap);
    }
    const veins: [number, number, number, number][] = [
      [0.4, 5.2, 1.6, 0.2],
      [-1.8, 3.8, 0.4, -0.5],
      [2.2, 3.6, -1.4, 0.7],
      [-0.6, 6.4, -1.1, 0.1],
    ];
    for (const [x, y, z, rot] of veins) {
      const crack = mesh(boxGeo(3.4, 0.28, 0.42), seam, x, y, z, false);
      crack.rotation.y = rot;
      crack.name = "core";
      g.add(crack);
      g.add(mesh(boxGeo(2.2, 0.16, 0.22), steel, x, y + 0.22, z, false));
    }
    g.add(mesh(dodecaGeo(1.5), dark, 4.6, 1.6, -2.8));
    g.add(mesh(dodecaGeo(1.2), dark, -4.4, 1.4, 2.6));
  } else if (kind === "crystal") {
    const glow = std(0xd7b6ff, {
      metal: 0.12,
      rough: 0.08,
      emissive: 0xb56bff,
      eInt: 1.2,
      opacity: 0.82,
    });
    const cyan = std(0x9af6ff, {
      metal: 0.1,
      rough: 0.08,
      emissive: 0x22d3ee,
      eInt: 1.05,
      opacity: 0.78,
    });
    const socket = std(0x1a1424, { metal: 0.28, rough: 0.7 });
    g.add(mesh(hexGeo(7.8, 1.5), socket, 0, 0.75, 0));
    g.add(mesh(dodecaGeo(2.4), socket, -2.6, 1.8, 1.4));
    g.add(mesh(dodecaGeo(2.1), socket, 2.8, 1.6, -1.6));
    const spires: [number, number, number, number, number, THREE.MeshStandardMaterial][] = [
      [0.1, 8.4, 0.0, 1.5, 9.6, glow],
      [3.1, 6.2, 1.2, 1.05, 6.8, cyan],
      [-3.0, 5.8, -1.1, 1.0, 6.2, glow],
      [1.3, 5.4, -3.0, 0.85, 5.4, cyan],
      [-1.5, 5.0, 3.0, 0.8, 5.0, glow],
      [2.2, 4.4, 2.6, 0.7, 4.2, cyan],
    ];
    for (const [x, y, z, r, h, mat] of spires) {
      const shard = mesh(octGeo(r), mat, x, y, z, false);
      shard.scale.set(0.55, h / (r * 2), 0.55);
      shard.rotation.z = x * 0.06;
      shard.rotation.x = z * 0.05;
      if (x === 0.1) shard.name = "core";
      g.add(shard);
    }
  } else {
    const glow = std(0x7dffd2, { metal: 0.18, rough: 0.1, emissive: 0x2dffb8, eInt: 1.35 });
    const gold = std(0xffe08a, { metal: 0.78, rough: 0.16, emissive: 0xffc040, eInt: 0.7 });
    g.add(mesh(hexGeo(8.0, 2.2), std(0x163028, { metal: 0.45, rough: 0.36 }), 0, 1.1, 0));
    g.add(mesh(cylGeo(1.15, 1.7, 10.5, 6), gold, 0, 7.2, 0));
    const core = mesh(icoGeo(3.6), glow, 0, 14.6, 0, false);
    core.name = "core";
    g.add(core);
    const ring = mesh(torusGeo(5.0, 0.28, 8, 18), glow, 0, 14.6, 0, false);
    markFlatRing(ring, "ring0", 1.1);
    g.add(ring);
    const ring2 = mesh(torusGeo(3.6, 0.18, 6, 16), gold, 0, 14.6, 0, false);
    markFlatRing(ring2, "ring1", -1.4);
    g.add(ring2);
    g.add(mesh(octGeo(1.6), gold, 3.6, 10.4, 0.6, false));
    g.add(mesh(octGeo(1.4), glow, -3.2, 9.6, -0.8, false));
  }
  g.scale.setScalar(2.55);
  return g;
}

function addPine(g: THREE.Group, x: number, z: number, h: number, tilt: number, leaf: THREE.Material, bark: THREE.Material): void {
  const trunk = mesh(cylGeo(0.28, 0.42, h * 0.42, 5), bark, x, h * 0.2, z, false);
  trunk.rotation.z = tilt;
  g.add(trunk);
  const layers = 3;
  for (let i = 0; i < layers; i++) {
    const canopy = mesh(coneGeo(1.7 - i * 0.28, h * 0.38, 6), leaf, x + tilt * 1.4, h * 0.38 + i * h * 0.2, z, false);
    canopy.rotation.z = tilt * 0.6;
    g.add(canopy);
  }
}

export function createBiomeLandmark(biome: Biome): THREE.Group | null {
  if (biome === "plains") {
    const g = new THREE.Group();
    g.userData.kind = "landmark:plains";
    const grass = std(0x5eae58, { metal: 0.03, rough: 0.86, emissive: 0x245828, eInt: 0.12 });
    const grassHi = std(0x7dcc68, { metal: 0.03, rough: 0.8 });
    const pebble = std(0x8a8478, { metal: 0.08, rough: 0.9 });
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2 + 0.3;
      const rad = 3.2 + (i % 3) * 1.5;
      const blade = mesh(coneGeo(0.55, 2.1 + (i % 3) * 0.35, 4), i % 2 ? grass : grassHi, Math.cos(a) * rad, 1.05, Math.sin(a) * rad, false);
      blade.rotation.z = Math.cos(a) * 0.28;
      blade.rotation.x = Math.sin(a) * 0.16;
      g.add(blade);
    }
    g.add(mesh(dodecaGeo(0.7), pebble, 4.4, 0.45, -2.2, false));
    g.add(mesh(dodecaGeo(0.5), pebble, -3.8, 0.35, 3.1, false));
    g.add(mesh(icoGeo(0.42), pebble, 1.2, 0.3, 4.6, false));
    const mound = mesh(sphGeo(3.4, 7, 5), std(0x3d7a45, { metal: 0.03, rough: 0.9 }), -1.2, 0.15, -0.6, false);
    mound.scale.set(1.3, 0.18, 1.05);
    g.add(mound);
    return g;
  }
  if (biome === "stream") {
    const g = new THREE.Group();
    g.userData.kind = "landmark:stream";
    const bank = std(0x6a5a48, { metal: 0.08, rough: 0.88 });
    const pebble = std(0x8d8478, { metal: 0.1, rough: 0.84 });
    const water = std(0x6ad8ff, {
      metal: 0.28,
      rough: 0.08,
      emissive: 0x2eb6ea,
      eInt: 0.95,
      opacity: 0.86,
    });
    const flow = std(0xd7f6ff, { metal: 0.05, rough: 0.1, emissive: 0x7dd3fc, eInt: 0.7, opacity: 0.45 });
    const left = mesh(boxGeo(3.2, 1.5, 12.5), bank, -6.2, 0.35, 0, false);
    left.rotation.z = 0.28;
    const right = mesh(boxGeo(3.2, 1.5, 12.5), bank, 6.2, 0.35, 0, false);
    right.rotation.z = -0.28;
    g.add(left, right);
    const surface = mesh(cylGeo(6.4, 6.8, 0.22, 14), water, 0, 0.15, 0, false);
    surface.name = "water";
    g.add(surface);
    for (let i = 0; i < 3; i++) {
      const streak = mesh(boxGeo(4.6, 0.06, 0.28), flow, -1.2 + i * 1.1, 0.32, -2.4 + i * 2.2, false);
      streak.name = "flow";
      streak.userData.flow = i;
      g.add(streak);
    }
    g.add(mesh(dodecaGeo(0.7), pebble, -5.4, 0.7, 3.4, false));
    g.add(mesh(dodecaGeo(0.55), pebble, 5.2, 0.62, -2.8, false));
    g.add(mesh(icoGeo(0.4), pebble, 4.6, 0.5, 3.6, false));
    const reed = std(0x2f7a58, { metal: 0.04, rough: 0.74 });
    g.add(mesh(cylGeo(0.16, 0.22, 4.4, 4), reed, -5.6, 2.2, -3.2, false));
    g.add(mesh(cylGeo(0.14, 0.2, 3.6, 4), reed, 5.5, 1.9, 2.4, false));
    return g;
  }
  if (biome === "highland") {
    const g = new THREE.Group();
    g.userData.kind = "landmark:highland";
    const sand = std(0xb08958, { metal: 0.06, rough: 0.82 });
    const basalt = std(0x4a4038, { metal: 0.12, rough: 0.86 });
    const rim = std(0xc4a06a, { metal: 0.08, rough: 0.7 });
    const strata: [number, number, number][] = [
      [0, 1.1, 7.4],
      [0, 2.5, 6.6],
      [0, 3.8, 5.7],
    ];
    for (const [x, y, r] of strata) {
      g.add(mesh(cylGeo(r, r * 1.04, 1.15, 6), y > 3 ? rim : y > 2 ? sand : basalt, x, y, 0.2, false));
    }
    const lip = mesh(boxGeo(11.5, 0.7, 1.3), rim, 0, 4.5, 5.2, false);
    g.add(lip);
    g.add(mesh(boxGeo(1.2, 0.7, 10.2), basalt, -5.4, 4.4, 0, false));
    g.add(mesh(dodecaGeo(1.5), basalt, 3.4, 4.8, -2.2, false));
    g.add(mesh(dodecaGeo(1.1), sand, -2.8, 4.6, 2.4, false));
    return g;
  }
  return null;
}

export function createPortal(): THREE.Group {
  const g = new THREE.Group();
  g.userData.kind = "portal";
  const holo = std(0xff5d7a, { metal: 0.15, rough: 0.18, emissive: 0xff3355, eInt: 1.15, opacity: 0.82 });
  const inner = std(0xff8aa0, {
    metal: 0.1,
    rough: 0.12,
    emissive: 0xff5577,
    eInt: 0.9,
    opacity: 0.35,
    side: THREE.DoubleSide,
  });
  g.add(mesh(hexGeo(6.4, 1.2), std(0x2a1420, { metal: 0.4, rough: 0.4 }), 0, 0.6, 0));
  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI * 2) / 3;
    g.add(mesh(boxGeo(1.1, 8.5, 1.1), std(0x4a2030, { metal: 0.5, rough: 0.35 }), Math.cos(a) * 6.2, 5.0, Math.sin(a) * 6.2));
  }
  const ring0 = mesh(torusGeo(7.4, 0.42, 8, 22), holo, 0, 9.2, 0, false);
  markFlatRing(ring0, "ring0", 0.8);
  const ring1 = mesh(torusGeo(5.6, 0.28, 8, 18), holo, 0, 9.2, 0, false);
  markFlatRing(ring1, "ring1", -1.2);
  const disc = mesh(cylGeo(5.2, 5.2, 0.18, 16), inner, 0, 9.2, 0, false);
  const core = mesh(icoGeo(1.6), std(0xffd0dc, { emissive: 0xff5d7a, eInt: 1.3, metal: 0.1 }), 0, 9.2, 0, false);
  core.name = "core";
  const spin = new THREE.Group();
  markSpin(spin, "y", 0.55);
  spin.position.y = 9.2;
  spin.add(mesh(boxGeo(0.25, 0.25, 10.4), holo, 0, 0, 0, false));
  spin.add(mesh(boxGeo(10.4, 0.25, 0.25), holo, 0, 0, 0, false));
  g.add(ring0, ring1, disc, core, spin);
  return g;
}

export function createEnemyModel(kind: EnemyKind, bossId: "titan" | "leviathan" | "dreadnought" | null = null): THREE.Group {
  const g = new THREE.Group();
  g.userData.kind = kind;
  g.userData.bossId = bossId;
  switch (kind) {
    case "swarmer": {
      const shell = std(0xff5d7a, { metal: 0.42, rough: 0.32, emissive: 0xaa2244, eInt: 0.48 });
      const dark = std(0x2a1218, { metal: 0.5, rough: 0.38 });
      g.add(mesh(boxGeo(5.4, 1.5, 7.2), shell, 0, 3.4, 0));
      g.add(mesh(boxGeo(3.2, 1.2, 2.4), dark, 0, 4.5, 1.6));
      g.add(mesh(sphGeo(0.7, 6, 5), std(0xffe0e8, { emissive: 0xff5d7a, eInt: 1.1 }), 0, 4.4, 3.4, false));
      const spin = new THREE.Group();
      spin.position.y = 5.6;
      for (const [x, z] of [
        [-2.8, -2.2],
        [2.8, -2.2],
        [-2.8, 2.2],
        [2.8, 2.2],
      ] as const) {
        spin.add(mesh(cylGeo(1.45, 1.45, 0.14, 8), dark, x, 0, z));
      }
      markSpin(spin, "y", 12);
      g.add(spin);
      break;
    }
    case "brute": {
      const armor = std(0xb84a3c, { metal: 0.68, rough: 0.28 });
      const dark = std(0x4a201c, { metal: 0.55, rough: 0.36 });
      const plate = std(0xe8c07a, { metal: 0.72, rough: 0.22, emissive: 0x8a5a18, eInt: 0.22 });
      g.add(mesh(boxGeo(9.2, 6.0, 11.4), armor, 0, 5.6, 0));
      g.add(mesh(boxGeo(7.0, 2.8, 5.6), dark, 0, 9.4, 1.0));
      g.add(mesh(boxGeo(11.2, 1.6, 3.4), plate, 0, 7.2, 0.2));
      g.add(mesh(boxGeo(2.6, 4.4, 2.6), dark, -4.0, 2.6, 3.2));
      g.add(mesh(boxGeo(2.6, 4.4, 2.6), dark, 4.0, 2.6, 3.2));
      g.add(mesh(boxGeo(2.6, 4.4, 2.6), dark, -4.0, 2.6, -3.2));
      g.add(mesh(boxGeo(2.6, 4.4, 2.6), dark, 4.0, 2.6, -3.2));
      g.add(mesh(boxGeo(1.6, 0.7, 3.0), std(0xff8866, { emissive: 0xff4422, eInt: 0.85 }), 0, 9.6, 3.8, false));
      break;
    }
    case "shield": {
      const body = std(0x6a8cff, { metal: 0.45, rough: 0.3, emissive: 0x3355aa, eInt: 0.35 });
      g.add(mesh(cylGeo(2.6, 3.2, 4.8, 6), body, 0, 3.8, 0));
      g.add(mesh(hexGeo(3.6, 1.4), std(0x2a3a68, { metal: 0.5, rough: 0.35 }), 0, 6.6, 0));
      const bubble = mesh(
        sphGeo(6.4, 6, 5),
        std(0x9ec4ff, { metal: 0.08, rough: 0.08, emissive: 0x6aa0ff, eInt: 0.7, opacity: 0.3, side: THREE.DoubleSide }),
        0,
        5.2,
        0,
        false,
      );
      bubble.name = "shield";
      g.add(bubble);
      const hexRing = mesh(torusGeo(6.6, 0.18, 6, 6), std(0xb9d4ff, { emissive: 0x6aa0ff, eInt: 0.9 }), 0, 5.2, 0, false);
      markFlatRing(hexRing, "ring0", 0.7);
      g.add(hexRing);
      break;
    }
    case "flanker": {
      const hull = std(0xff8a3d, { metal: 0.42, rough: 0.28, emissive: 0xaa4410, eInt: 0.35 });
      const dark = std(0x4a2810, { metal: 0.5, rough: 0.38 });
      const body = mesh(coneGeo(2.1, 10.4, 5), hull, 0, 5.4, 1.0);
      body.rotation.x = Math.PI / 2;
      g.add(body);
      g.add(mesh(boxGeo(8.8, 0.28, 2.2), hull, 0, 5.2, -0.4));
      g.add(mesh(cylGeo(1.6, 1.8, 0.5, 10), std(0x7af0ff, { emissive: 0x22d3ee, eInt: 0.8, opacity: 0.55 }), 0, 3.6, 0, false));
      g.add(mesh(boxGeo(1.4, 1.2, 2.8), dark, 0, 5.8, -2.6));
      g.add(mesh(sphGeo(0.5, 6, 5), std(0xffe0b0, { emissive: 0xff8a3d, eInt: 1.0 }), 0, 5.6, 4.8, false));
      break;
    }
    case "leech": {
      const hull = std(0x7c3aed, { metal: 0.4, rough: 0.3, emissive: 0x5b21b6, eInt: 0.55 });
      const dark = std(0x2e1064, { metal: 0.5, rough: 0.36 });
      g.add(mesh(octGeo(3.4), hull, 0, 5.0, 0));
      g.add(mesh(cylGeo(0.5, 0.7, 4.8, 6), dark, 0, 2.4, 0));
      const pulse = mesh(torusGeo(4.6, 0.22, 8, 16), std(0xc084fc, { emissive: 0xa855f7, eInt: 1.1 }), 0, 5.0, 0, false);
      pulse.name = "emp";
      markFlatRing(pulse, "ring0", 1.6);
      g.add(pulse);
      g.add(mesh(sphGeo(0.8, 6, 5), std(0xf5d0fe, { emissive: 0xc084fc, eInt: 1.2 }), 0, 5.2, 2.8, false));
      break;
    }
    case "splitter": {
      const crystal = std(0x67e8f9, { metal: 0.18, rough: 0.16, emissive: 0x22d3ee, eInt: 0.7 });
      const dark = std(0x164e63, { metal: 0.4, rough: 0.32 });
      g.add(mesh(octGeo(4.2), crystal, 0, 6.2, 0));
      g.add(mesh(boxGeo(3.2, 4.6, 3.2), dark, -3.4, 3.2, 0));
      g.add(mesh(boxGeo(3.2, 4.6, 3.2), dark, 3.4, 3.2, 0));
      g.add(mesh(tetraGeo(2.2), crystal, 0, 11.2, 0, false));
      break;
    }
    case "shard": {
      const crystal = std(0xa5f3fc, { metal: 0.16, rough: 0.14, emissive: 0x67e8f9, eInt: 0.85 });
      g.add(mesh(tetraGeo(2.4), crystal, 0, 3.6, 0, false));
      g.add(mesh(octGeo(1.3), crystal, 0, 2.2, 0));
      break;
    }
    case "boss": {
      const dread = bossId === "dreadnought";
      const leviathan = bossId === "leviathan";
      const hull = std(dread ? 0x1c1917 : leviathan ? 0x1e1b4b : 0x6a2030, { metal: 0.7, rough: 0.28 });
      const dark = std(dread ? 0x0c0a09 : leviathan ? 0x0f172a : 0x2a1018, { metal: 0.55, rough: 0.38 });
      const glow = std(dread ? 0xf97316 : leviathan ? 0x818cf8 : 0xff4d6d, {
        metal: 0.25,
        rough: 0.2,
        emissive: dread ? 0xea580c : leviathan ? 0x6366f1 : 0xff3355,
        eInt: 0.95,
      });
      g.add(mesh(boxGeo(dread ? 18.5 : 14.5, dread ? 7.4 : 6.2, dread ? 28 : 22), hull, 0, 6.0, 0));
      g.add(mesh(boxGeo(10.2, 3.6, 9.0), dark, 0, 10.2, -1.4));
      g.add(mesh(boxGeo(dread ? 22 : 16.5, 2.4, 4.8), hull, 0, 6.8, 2.2));
      g.add(mesh(boxGeo(3.6, 2.8, 7.2), dark, -8.0, 6.2, 1.0));
      g.add(mesh(boxGeo(3.6, 2.8, 7.2), dark, 8.0, 6.2, 1.0));
      put(g, mesh(cylGeo(1.2, 1.5, 6.2, 7), dark, -4.6, 7.0, 9.2)).rotation.x = Math.PI / 2;
      put(g, mesh(cylGeo(1.2, 1.5, 6.2, 7), dark, 4.6, 7.0, 9.2)).rotation.x = Math.PI / 2;
      if (dread) {
        g.add(mesh(boxGeo(5.2, 5.0, 12.4), dark, -12.4, 7.8, -2.2));
        g.add(mesh(boxGeo(5.2, 5.0, 12.4), dark, 12.4, 7.8, -2.2));
        g.add(mesh(cylGeo(1.9, 2.4, 10.4, 8), hull, 0, 16.2, -4.2));
        g.add(mesh(boxGeo(8.4, 2.2, 6.2), hull, 0, 12.4, 6.4));
        g.add(mesh(cylGeo(1.4, 1.7, 7.2, 7), dark, -6.2, 8.2, 11.2)).rotation.x = Math.PI / 2;
        g.add(mesh(cylGeo(1.4, 1.7, 7.2, 7), dark, 6.2, 8.2, 11.2)).rotation.x = Math.PI / 2;
      }
      const core = mesh(icoGeo(dread ? 3.2 : 2.6), glow, 0, dread ? 14.2 : 12.6, -1.2, false);
      core.name = "core";
      g.add(core);
      const ring = mesh(torusGeo(dread ? 6.2 : 4.8, 0.3, 6, 14), glow, 0, dread ? 14.2 : 12.6, -1.2, false);
      markFlatRing(ring, "ring0", 1.4);
      g.add(ring);
      const bubble = mesh(
        sphGeo(dread ? 16.4 : 13.4, 12, 8),
        std(dread ? 0xfdba74 : leviathan ? 0xa5b4fc : 0xff8aa0, {
          metal: 0.05,
          rough: 0.1,
          emissive: dread ? 0xea580c : leviathan ? 0x6366f1 : 0xff4d6d,
          eInt: 0.4,
          opacity: 0.18,
          side: THREE.DoubleSide,
        }),
        0,
        7.6,
        0,
        false,
      );
      bubble.name = "shield";
      g.add(bubble);
      break;
    }
    case "drone": {
      const shell = std(0xfb7185, { metal: 0.42, rough: 0.3, emissive: 0xbe123c, eInt: 0.62 });
      const dark = std(0x2a1218, { metal: 0.5, rough: 0.38 });
      g.add(mesh(boxGeo(5.4, 1.6, 7.0), shell, 0, 3.4, 0));
      g.add(mesh(boxGeo(3.2, 1.2, 2.4), dark, 0, 4.6, 1.4));
      g.add(mesh(sphGeo(0.7, 6, 5), std(0xffe0e8, { emissive: 0xfb7185, eInt: 1.2 }), 0, 4.2, 3.4, false));
      const spin = new THREE.Group();
      spin.position.y = 5.2;
      for (const [x, z] of [
        [-3.0, -2.4],
        [3.0, -2.4],
        [-3.0, 2.4],
        [3.0, 2.4],
      ] as const) {
        spin.add(mesh(cylGeo(1.55, 1.55, 0.16, 8), dark, x, 0, z));
        spin.add(mesh(boxGeo(0.28, 0.12, 2.6), shell, x, 0.08, z, false));
      }
      markSpin(spin, "y", 14);
      g.add(spin);
      break;
    }
    case "gunship": {
      const armor = std(0xf97316, { metal: 0.68, rough: 0.28 });
      const dark = std(0x431407, { metal: 0.55, rough: 0.36 });
      g.add(mesh(boxGeo(12.2, 5.2, 18.4), armor, 0, 5.8, 0));
      g.add(mesh(boxGeo(8.2, 2.8, 7.2), dark, 0, 9.2, -1.4));
      g.add(mesh(boxGeo(16.4, 0.7, 4.0), armor, 0, 6.0, 0.4));
      g.add(mesh(cylGeo(1.3, 1.6, 5.4, 7), dark, -4.0, 5.6, 8.4)).rotation.x = Math.PI / 2;
      g.add(mesh(cylGeo(1.3, 1.6, 5.4, 7), dark, 4.0, 5.6, 8.4)).rotation.x = Math.PI / 2;
      const rotor = new THREE.Group();
      rotor.position.y = 8.4;
      markSpin(rotor, "y", 10);
      rotor.add(mesh(boxGeo(16.4, 0.18, 1.1), dark, 0, 0, -2.2));
      rotor.add(mesh(boxGeo(1.1, 0.18, 16.4), dark, 0, 0, -2.2));
      g.add(rotor);
      g.add(mesh(sphGeo(0.9, 6, 5), std(0xffedd5, { emissive: 0xf97316, eInt: 1.1 }), 0, 9.4, 3.8, false));
      break;
    }
    case "interceptor": {
      const body = std(0x60a5fa, { metal: 0.45, rough: 0.28, emissive: 0x2563eb, eInt: 0.5 });
      g.add(mesh(coneGeo(2.8, 13.2, 6), body, 0, 5.4, 1.4)).rotation.x = Math.PI / 2;
      g.add(mesh(boxGeo(12.4, 0.36, 3.0), body, 0, 5.2, -0.8));
      g.add(mesh(boxGeo(2.2, 2.4, 3.4), body, 0, 6.6, -3.4));
      const bubble = mesh(
        sphGeo(7.4, 8, 6),
        std(0xbfdbfe, { metal: 0.08, rough: 0.08, emissive: 0x60a5fa, eInt: 0.85, opacity: 0.38, side: THREE.DoubleSide }),
        0,
        5.4,
        0,
        false,
      );
      bubble.name = "shield";
      g.add(bubble);
      break;
    }
    case "carrier": {
      const hull = std(0xa78bfa, { metal: 0.42, rough: 0.3, emissive: 0x7c3aed, eInt: 0.55 });
      const dark = std(0x2e1064, { metal: 0.5, rough: 0.36 });
      g.add(mesh(boxGeo(11.2, 5.0, 14.6), hull, 0, 5.8, 0));
      g.add(mesh(boxGeo(5.0, 3.8, 5.0), dark, -5.4, 4.6, 0));
      g.add(mesh(boxGeo(5.0, 3.8, 5.0), dark, 5.4, 4.6, 0));
      g.add(mesh(boxGeo(3.2, 2.2, 6.4), dark, 0, 4.2, 6.2));
      g.add(mesh(octGeo(2.8), hull, 0, 9.6, 0, false));
      g.add(mesh(sphGeo(1.1, 6, 5), std(0xf5d0fe, { emissive: 0xc084fc, eInt: 1.1 }), 0, 9.8, 2.4, false));
      break;
    }
    case "disruptor": {
      const hull = std(0xc084fc, { metal: 0.4, rough: 0.3, emissive: 0x7e22ce, eInt: 0.65 });
      const dark = std(0x3b0764, { metal: 0.5, rough: 0.36 });
      g.add(mesh(octGeo(4.4), hull, 0, 5.6, 0));
      g.add(mesh(cylGeo(0.7, 1.0, 6.2, 6), dark, 0, 2.6, 0));
      g.add(mesh(sphGeo(1.0, 6, 5), std(0xf5d0fe, { emissive: 0xc084fc, eInt: 1.2 }), 0, 5.8, 3.4, false));
      const pulse = mesh(torusGeo(6.2, 0.28, 8, 16), std(0xe9d5ff, { emissive: 0xc084fc, eInt: 1.2 }), 0, 5.6, 0, false);
      pulse.name = "emp";
      markFlatRing(pulse, "ring0", 1.8);
      g.add(pulse);
      const halo = mesh(torusGeo(4.4, 0.18, 8, 14), std(0xf5d0fe, { emissive: 0xe9d5ff, eInt: 1.0 }), 0, 5.6, 0, false);
      halo.rotation.x = Math.PI / 2;
      markSpin(halo, "y", 2.2);
      g.add(halo);
      break;
    }
  }
  const scale =
    kind === "boss"
      ? bossId === "dreadnought"
        ? 2.35
        : 2.05
      : kind === "brute" || kind === "splitter" || kind === "gunship" || kind === "carrier"
        ? 1.78
        : kind === "shard" || kind === "drone"
          ? 1.28
          : 1.62;
  g.scale.setScalar(scale);
  return g;
}

export function createTileLandmark(landmark: string): THREE.Group | null {
  if (landmark === "none") return null;
  const g = new THREE.Group();
  g.userData.kind = `landmark:${landmark}`;
  if (landmark === "geothermal") {
    const rock = std(0x4a2a1c, { metal: 0.16, rough: 0.82 });
    const crust = std(0x6a3a24, { metal: 0.12, rough: 0.74 });
    const lava = std(0xff5a1f, { metal: 0.08, rough: 0.28, emissive: 0xff3b00, eInt: 1.25 });
    const ember = std(0xffb060, { metal: 0.05, rough: 0.2, emissive: 0xff7a20, eInt: 0.9, opacity: 0.55 });
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      const chunk = mesh(dodecaGeo(1.7), i % 2 ? rock : crust, Math.cos(a) * 5.2, 1.3, Math.sin(a) * 5.2, false);
      chunk.scale.set(1.15, 0.7, 0.9);
      chunk.rotation.y = a;
      g.add(chunk);
    }
    const pool = mesh(cylGeo(2.4, 2.8, 0.7, 8), lava, 0, 0.7, 0, false);
    pool.name = "core";
    g.add(pool);
    const fissure = mesh(boxGeo(6.4, 0.22, 0.45), lava, 0.4, 1.05, 0.2, false);
    fissure.rotation.y = 0.6;
    fissure.name = "core";
    g.add(fissure);
    g.add(mesh(boxGeo(4.2, 0.18, 0.35), lava, -0.6, 1.02, -1.1, false)).rotation.y = -0.8;
    for (let i = 0; i < 3; i++) {
      const steam = mesh(sphGeo(1.3 - i * 0.18, 6, 5), ember, (i - 1) * 1.1, 3.2 + i * 1.3, (i % 2) * 0.6, false);
      steam.name = "steam";
      steam.userData.steam = i;
      g.add(steam);
    }
    return g;
  }
  if (landmark === "saltflat") {
    const salt = std(0xf4efe2, { metal: 0.18, rough: 0.22, emissive: 0xf5e6b0, eInt: 0.28 });
    const crust = std(0xe7d7a8, { metal: 0.12, rough: 0.4 });
    const rock = std(0x8a7358, { metal: 0.1, rough: 0.8 });
    const plate = mesh(cylGeo(7.2, 7.4, 0.28, 6), crust, 0, 0.2, 0, false);
    g.add(plate);
    g.add(mesh(octGeo(1.5), salt, 2.6, 1.1, -1.4, false));
    g.add(mesh(octGeo(1.15), salt, -2.4, 0.9, 1.8, false));
    g.add(mesh(tetraGeo(1.05), salt, 0.3, 1.2, 2.4, false));
    g.add(mesh(boxGeo(3.2, 0.18, 0.7), salt, -0.4, 0.42, -2.6, false));
    g.add(mesh(dodecaGeo(1.3), rock, 4.2, 1.0, 2.6, false));
    g.add(mesh(dodecaGeo(0.9), rock, -4.0, 0.8, -2.2, false));
    return g;
  }
  if (landmark === "rapids") {
    const foam = std(0xe8fbff, { metal: 0.04, rough: 0.16, emissive: 0xbfefff, eInt: 0.75, opacity: 0.78 });
    const mist = std(0xd8f4ff, { metal: 0.02, rough: 0.1, emissive: 0x9ad8f0, eInt: 0.35, opacity: 0.32 });
    const spots: [number, number, number, number][] = [
      [2.2, 0.85, -1.4, 1.5],
      [-2.4, 0.7, 1.6, 1.2],
      [0.4, 1.0, 2.4, 1.05],
      [-0.8, 0.8, -2.2, 0.9],
      [1.4, 0.75, 0.6, 0.8],
    ];
    for (const [x, y, z, s] of spots) {
      const puff = mesh(sphGeo(s, 6, 5), foam, x, y, z, false);
      puff.name = "foam";
      g.add(puff);
    }
    const haze = mesh(sphGeo(2.4, 7, 5), mist, 0.2, 2.2, 0.1, false);
    haze.name = "steam";
    g.add(haze);
    return g;
  }
  if (landmark === "thicket") {
    const bark = std(0x3a281c, { metal: 0.06, rough: 0.9 });
    const pine = std(0x1a5c3c, { metal: 0.03, rough: 0.8, emissive: 0x0d3b28, eInt: 0.12 });
    const teal = std(0x1f6a58, { metal: 0.03, rough: 0.78, emissive: 0x134e44, eInt: 0.1 });
    const moss = std(0x3d5a38, { metal: 0.04, rough: 0.88 });
    const trees: [number, number, number, number][] = [
      [0.2, -0.4, 8.4, 0.04],
      [3.4, 1.6, 6.6, -0.12],
      [-3.2, 1.8, 7.2, 0.1],
      [2.2, -3.2, 5.8, 0.16],
      [-2.6, -2.8, 6.4, -0.08],
      [4.4, -1.4, 5.2, 0.06],
      [-4.2, -0.6, 5.6, -0.14],
    ];
    trees.forEach(([x, z, h, tilt], i) => addPine(g, x, z, h, tilt, i % 2 ? pine : teal, bark));
    const boulder = mesh(dodecaGeo(1.5), moss, 1.1, 1.0, 2.4, false);
    boulder.scale.set(1.2, 0.7, 1);
    g.add(boulder);
    g.add(mesh(dodecaGeo(1.05), moss, -2.2, 0.7, -1.2, false));
    return g;
  }
  if (landmark === "bridge") {
    const stone = std(0x8a8178, { metal: 0.28, rough: 0.55 });
    const neon = std(0x7af0ff, { emissive: 0x22d3ee, eInt: 0.8 });
    g.add(mesh(boxGeo(16.5, 1.1, 6.4), stone, 0, 1.1, 0));
    g.add(mesh(boxGeo(16.8, 0.22, 0.35), neon, 0, 1.8, 3.0, false));
    g.add(mesh(boxGeo(16.8, 0.22, 0.35), neon, 0, 1.8, -3.0, false));
    return g;
  }
  if (landmark === "relic") {
    const rust = std(0x8a6a4a, { metal: 0.45, rough: 0.5 });
    const glow = std(0xfde68a, { emissive: 0xf59e0b, eInt: 0.7 });
    g.add(mesh(cylGeo(1.4, 1.8, 7.2, 6), rust, 0, 3.8, 0));
    g.add(mesh(boxGeo(5.4, 0.5, 0.5), rust, 0, 6.4, 0));
    g.add(mesh(octGeo(1.3), glow, 0, 8.0, 0, false));
    return g;
  }
  if (landmark === "capacitor") {
    const shell = std(0x334155, { metal: 0.55, rough: 0.32 });
    const glow = std(0x7af0ff, { emissive: 0x22d3ee, eInt: 0.9 });
    g.add(mesh(cylGeo(2.4, 2.6, 6.4, 8), shell, 0, 3.4, 0));
    const ring = mesh(torusGeo(2.8, 0.18, 8, 14), glow, 0, 4.6, 0, false);
    markFlatRing(ring, "ring0", 1.1);
    g.add(ring);
    return g;
  }
  return null;
}

export function createWirePulse(): THREE.Mesh {
  const mat = new THREE.MeshBasicMaterial({
    color: 0xf4feff,
    transparent: true,
    opacity: 0.95,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const m = new THREE.Mesh(octGeo(2.15), mat);
  m.scale.set(0.85, 0.85, 1.85);
  return m;
}

export function createRidgeRock(): THREE.Group {
  const g = new THREE.Group();
  g.userData.kind = "ridgeRock";
  const rock = std(0x5c564e, { metal: 0.1, rough: 0.92 });
  const dark = std(0x3e3934, { metal: 0.12, rough: 0.9 });
  const slate = std(0x7d868e, { metal: 0.16, rough: 0.7 });
  const snow = std(0xe7eef4, { metal: 0.04, rough: 0.55, emissive: 0xc5d4e0, eInt: 0.18 });
  const peak = mesh(coneGeo(4.6, 16.5, 5), rock, 0.2, 8.4, 0.1);
  peak.rotation.y = 0.35;
  const peakB = mesh(coneGeo(3.2, 12.2, 5), dark, 4.2, 6.4, -2.4);
  peakB.rotation.set(0.08, 0.7, 0.12);
  const peakC = mesh(tetraGeo(4.4), slate, -3.8, 6.6, 2.2);
  peakC.scale.set(1, 1.7, 0.85);
  peakC.rotation.z = 0.18;
  g.add(peak, peakB, peakC);
  const capA = mesh(coneGeo(1.7, 3.2, 5), snow, 0.2, 15.4, 0.1, false);
  const capB = mesh(coneGeo(1.2, 2.4, 5), snow, 4.1, 11.6, -2.3, false);
  g.add(capA, capB);
  const buttress = mesh(boxGeo(3.2, 5.4, 2.2), dark, -1.6, 2.8, -3.4);
  buttress.rotation.y = 0.4;
  g.add(buttress);
  g.add(mesh(boxGeo(2.4, 3.6, 1.8), rock, 2.6, 2.0, 3.2));
  const talus: [number, number, number, number][] = [
    [5.4, 1.1, 2.2, 1.3],
    [-5.2, 0.9, -1.6, 1.1],
    [1.4, 0.8, 5.0, 0.9],
    [-2.2, 0.7, 4.4, 0.75],
  ];
  for (const [x, y, z, s] of talus) {
    const stone = mesh(dodecaGeo(s), dark, x, y, z, false);
    stone.scale.set(1.1, 0.7, 0.9);
    g.add(stone);
  }
  g.scale.setScalar(2.35);
  return g;
}

export function createDune(): THREE.Group {
  const g = new THREE.Group();
  g.userData.kind = "dune";
  const sand = std(0xc4924a, { metal: 0.04, rough: 0.88 });
  const sandHi = std(0xe0b86a, { metal: 0.03, rough: 0.8 });
  const rock = std(0x8a6a48, { metal: 0.08, rough: 0.84 });
  const ridge = mesh(sphGeo(5.4, 8, 6), sand, 0, 1.5, 0, false);
  ridge.scale.set(1.55, 0.42, 0.72);
  ridge.rotation.y = 0.45;
  const ridgeB = mesh(sphGeo(3.8, 7, 5), sandHi, 2.4, 1.15, -2.2, false);
  ridgeB.scale.set(1.35, 0.36, 0.62);
  ridgeB.rotation.y = -0.3;
  const ripple = mesh(boxGeo(8.2, 0.45, 1.3), sandHi, -0.6, 0.7, 2.4, false);
  ripple.rotation.y = 0.35;
  g.add(ridge, ridgeB, ripple);
  g.add(mesh(dodecaGeo(1.4), rock, -3.6, 1.1, -2.4, false));
  g.add(mesh(tetraGeo(1.1), rock, 4.2, 0.9, 2.2, false));
  g.scale.setScalar(2.25);
  return g;
}

export function createCliffSkirt(drop: number): THREE.Group {
  const g = new THREE.Group();
  g.userData.kind = "cliff";
  const h = Math.max(3.2, drop);
  const strata = [
    std(0x5a4636, { metal: 0.08, rough: 0.9 }),
    std(0x6e5640, { metal: 0.07, rough: 0.86 }),
    std(0x4a3c32, { metal: 0.1, rough: 0.92 }),
  ];
  const bands = 3;
  for (let i = 0; i < bands; i++) {
    const bh = h / bands;
    const slab = mesh(boxGeo(HEX_R * 0.98, bh * 0.96, 2.4), strata[i]!, 0, -h + bh * (i + 0.5), 0, false);
    g.add(slab);
  }
  return g;
}

export function createSalvagePickup(size: "scrap" | "core" | "shower"): THREE.Group {
  const g = new THREE.Group();
  g.userData.kind = "salvage";
  const iron = std(0xe4edf5, { metal: 0.92, rough: 0.18, emissive: 0xc5d4e4, eInt: 0.7 });
  const dark = std(0x6a7684, { metal: 0.8, rough: 0.3, emissive: 0x3a4654, eInt: 0.25 });
  const rim = std(0xffd089, { metal: 0.45, rough: 0.16, emissive: 0xffb040, eInt: 1.25 });
  const scale = size === "shower" ? 2.15 : size === "core" ? 2.45 : 1.85;
  const body = new THREE.Group();
  body.name = "spin";
  body.userData.spinAxis = "y";
  body.userData.spinSpeed = size === "scrap" ? 1.6 : 1.15;
  if (size === "scrap") {
    const chunk = mesh(dodecaGeo(3.1), iron, 0, 0.4, 0, false);
    chunk.scale.set(1.2, 0.78, 0.95);
    body.add(chunk);
    body.add(mesh(tetraGeo(1.7), dark, 1.8, 0.6, 0.5, false));
  } else if (size === "core") {
    const ingot = mesh(boxGeo(5.6, 2.3, 2.9), iron, 0, 0.5, 0, false);
    ingot.rotation.y = 0.3;
    body.add(ingot);
    body.add(mesh(boxGeo(4.1, 1.7, 2.3), dark, 0.4, 2.1, 0.2, false));
    body.add(mesh(octGeo(1.4), rim, -1.6, 1.8, 0.7, false));
  } else {
    body.add(mesh(boxGeo(4.6, 1.9, 2.5), iron, 0, 0.5, 0, false));
    body.add(mesh(dodecaGeo(1.9), dark, 2.1, 0.9, 0.9, false));
    body.add(mesh(tetraGeo(1.5), rim, -1.8, 1.1, -0.6, false));
  }
  const glint = mesh(boxGeo(1.6, 0.12, 0.18), rim, 0.4, 1.1, 0.7, false);
  glint.name = "core";
  body.add(glint);
  g.add(body);
  const beacon = mesh(
    torusGeo(size === "core" ? 3.6 : 2.9, 0.18, 6, 16),
    std(0xffd089, { metal: 0.3, rough: 0.2, emissive: 0xffb24a, eInt: 0.95, opacity: 0.85 }),
    0,
    -1.4,
    0,
    false,
  );
  markFlatRing(beacon, "ring0", 1.3);
  g.add(beacon);
  const halo = mesh(
    torusGeo(size === "core" ? 4.3 : 3.5, 0.1, 6, 16),
    std(0xd7e2ee, { metal: 0.4, rough: 0.18, emissive: 0xc5d4e4, eInt: 0.55, opacity: 0.55 }),
    0,
    -1.2,
    0,
    false,
  );
  markFlatRing(halo, "ring1", -0.8);
  g.add(halo);
  const beaconCore = mesh(
    sphGeo(1.15, 8, 6),
    std(0xffe7b0, { metal: 0.1, rough: 0.12, emissive: 0xffc056, eInt: 1.4, opacity: 0.9 }),
    0,
    2.6,
    0,
    false,
  );
  beaconCore.name = "core";
  g.add(beaconCore);
  g.scale.setScalar(scale);
  return g;
}

function eachStandardMaterial(root: THREE.Object3D, fn: (mat: THREE.MeshStandardMaterial, mesh: THREE.Mesh) => void): void {
  root.traverse((obj) => {
    const m = obj as THREE.Mesh;
    if (!m.isMesh) return;
    const mats = Array.isArray(m.material) ? m.material : [m.material];
    for (const mat of mats) {
      if (mat instanceof THREE.MeshStandardMaterial) fn(mat, m);
    }
  });
}

function applySpin(obj: THREE.Object3D, time: number): void {
  const speed = (obj.userData.spinSpeed as number | undefined) ?? 2.2;
  if (obj.userData.flatRing) {
    obj.quaternion.setFromAxisAngle(Y_AXIS, time * speed);
    obj.quaternion.multiply(FLAT_RING);
    return;
  }
  const axis = (obj.userData.spinAxis as SpinAxis | undefined) ?? "z";
  obj.rotation[axis] = time * speed;
}

function applyHighlandTurbine(root: THREE.Object3D): void {
  if (root.userData.kind !== "windTurbine") return;
  // Highland tiles sit higher (elev ~0.58–0.88 → y ~10–16). Plains top out near y 8.6.
  const highland = root.userData.biome === "highland" || root.position.y >= 9.2;
  const mast = root.getObjectByName("mast");
  const hub = root.getObjectByName("hub");
  const anchor = root.getObjectByName("anchor");
  const baseH = (root.userData.mastH as number | undefined) ?? 38;
  const scale = highland ? 1.38 : 1;
  if (mast) {
    mast.scale.y = scale;
    mast.position.y = (baseH * scale) / 2 + 1.2;
  }
  if (hub) hub.position.y = baseH * scale + 1.4;
  if (anchor) anchor.position.y = baseH * scale + 3.2;
}

export function animateModel(
  root: THREE.Object3D,
  time: number,
  _dt: number,
  state?: { firing?: boolean; recoil?: number; angle?: number; pitch?: number; unpowered?: boolean },
): void {
  applyHighlandTurbine(root);

  root.traverse((obj) => {
    if (obj.name === "spin" || obj.name === "ring0" || obj.name === "ring1") applySpin(obj, time);
    if (obj.name === "water") {
      obj.position.y = 0.15 + Math.sin(time * 2.2 + obj.id) * 0.06;
      const mat = (obj as THREE.Mesh).material;
      if (mat instanceof THREE.MeshStandardMaterial) {
        mat.emissiveIntensity = 0.5 + Math.sin(time * 3.1) * 0.16;
      }
    }
    if (obj.name === "beltChevron") {
      const slot = (obj.userData.slot as number | undefined) ?? 0;
      const curve = obj.userData.curve as { x: number; z: number; yaw: number }[] | undefined;
      if (curve && curve.length >= 2) {
        const t = ((time * 0.42 + slot / 5) % 1 + 1) % 1;
        const idx = t * (curve.length - 1);
        const i0 = Math.floor(idx);
        const i1 = Math.min(curve.length - 1, i0 + 1);
        const f = idx - i0;
        const a = curve[i0]!;
        const b = curve[i1]!;
        obj.position.x = a.x + (b.x - a.x) * f;
        obj.position.z = a.z + (b.z - a.z) * f;
        obj.rotation.y = a.yaw + (b.yaw - a.yaw) * f;
      } else {
        const yaw = (obj.userData.yaw as number | undefined) ?? 0;
        const travel = -HEX_R * 0.72 + ((time * 10 + slot * 7.2) % (HEX_R * 1.44));
        obj.position.x = Math.sin(yaw) * travel;
        obj.position.z = Math.cos(yaw) * travel;
      }
    }
    if (obj.name === "flow") {
      const i = (obj.userData.flow as number | undefined) ?? 0;
      obj.position.z = -2.4 + ((time * 3.4 + i * 2.2) % 7) - 1.2;
    }
    if (obj.name === "foam") {
      if (obj.userData.baseY === undefined) obj.userData.baseY = obj.position.y;
      const pulse = 0.86 + Math.sin(time * 5.2 + obj.id) * 0.16;
      obj.scale.setScalar(pulse);
      obj.position.y = (obj.userData.baseY as number) + Math.sin(time * 4.4 + obj.id) * 0.12;
    }
    if (obj.name === "steam") {
      const i = (obj.userData.steam as number | undefined) ?? 0;
      obj.position.y = 3.1 + i * 1.25 + ((time * 1.4 + i) % 2.4);
      const mat = (obj as THREE.Mesh).material;
      if (mat instanceof THREE.MeshStandardMaterial) {
        mat.opacity = 0.22 + Math.sin(time * 2.4 + i) * 0.1;
        mat.transparent = true;
      }
    }
  });

  const pulse = 0.72 + Math.sin(time * 3.1) * 0.28;
  const cores: THREE.Object3D[] = [];
  root.traverse((obj) => {
    if (obj.name === "core") cores.push(obj);
  });
  for (const core of cores) {
    if (core.userData.baseScaleX === undefined) {
      core.userData.baseScaleX = core.scale.x;
      core.userData.baseScaleY = core.scale.y;
      core.userData.baseScaleZ = core.scale.z;
    }
    const pulseS = 0.94 + pulse * 0.1;
    core.scale.set(
      (core.userData.baseScaleX as number) * pulseS,
      (core.userData.baseScaleY as number) * pulseS,
      (core.userData.baseScaleZ as number) * pulseS,
    );
    const meshCore = core as THREE.Mesh;
    if (meshCore.isMesh && meshCore.material instanceof THREE.MeshStandardMaterial) {
      const baseInt = (meshCore.material.userData.baseEmissiveIntensity as number | undefined) ?? 1;
      meshCore.material.emissiveIntensity = baseInt * (0.75 + pulse * 0.55);
    }
  }

  const head = root.getObjectByName("head");
  if (head && state?.angle !== undefined) {
    // Combat stores atan2(dy, dx): 0 faces +X. Three.js yaw 0 faces +Z.
    // YXZ so pitch raises the +Z barrel after the head has yawed toward the target.
    head.rotation.order = "YXZ";
    head.rotation.y = Math.PI / 2 - state.angle;
    head.rotation.x = -(state.pitch ?? 0);
  }

  const recoil = state?.recoil ?? 0;
  root.traverse((obj) => {
    if (obj.name !== "barrel" && !obj.name.startsWith("barrel")) return;
    const restX = (obj.userData.restX as number | undefined) ?? obj.position.x;
    const restY = (obj.userData.restY as number | undefined) ?? obj.position.y;
    const restZ = (obj.userData.restZ as number | undefined) ?? obj.position.z;
    obj.userData.restX = restX;
    obj.userData.restY = restY;
    obj.userData.restZ = restZ;
    obj.position.set(restX, restY, restZ);
    const kick = recoil * 2.6;
    if (obj.userData.recoilAxis === "y") obj.position.y -= kick * 0.45;
    else obj.translateZ(-kick);
  });

  const firing = state?.firing ?? false;
  const unpowered = state?.unpowered ?? false;
  const touchMats = unpowered || firing || Boolean(root.userData.wasUnpowered) || Boolean(root.userData.wasFiring);
  if (touchMats) {
    eachStandardMaterial(root, (mat, m) => {
      const baseInt = (mat.userData.baseEmissiveIntensity as number | undefined) ?? mat.emissiveIntensity;
      if (mat.userData.baseColor === undefined) mat.userData.baseColor = mat.color.getHex();
      const baseColor = mat.userData.baseColor as number;
      if (m.name !== "core") mat.emissiveIntensity = baseInt;
      mat.color.setHex(baseColor);
      if (firing && (m.name === "muzzleGlow" || m.parent?.name === "muzzle")) {
        mat.emissiveIntensity = baseInt * 1.8 + 0.4;
      }
      if (unpowered) {
        mat.emissiveIntensity *= 0.12;
        mat.color.multiplyScalar(0.42);
      }
    });
  }
  root.userData.wasUnpowered = unpowered;
  root.userData.wasFiring = firing;
}
