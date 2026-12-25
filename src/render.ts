import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { canPlace, effectiveRange, fusionClearanceBlocked, getDef, inFusionClearance, needsClearance, solarMegaRole } from "./buildings";
import { canPipe, isPipeEndpoint } from "./economy";
import { isClaimable } from "./game";
import { canWire, generatorHasFreeOut, isPowerGenerator } from "./power";
import { wireIsHighVoltage } from "./voltage";
import { HEX_DIRS, hexCorners, hexEdgeIndex, hexKey, hexNeighbors, hexToPixel, linkEdgeRoute, PIPE_EDGE_LATERAL, pixelToHex } from "./hex";
import { isBeltKind, previewBeltPorts } from "./conveyors";
import {
  generatorScore,
  isGeneratorKind,
  isWindTunnel,
  prevailingWind,
  spectrumHex,
  terrainFacts,
} from "./terrain";
import { isExplored, isRevealed } from "./vision";

import { FLIGHT_CLEARANCE, diveFlightHeight, flightHeight, groundHeight, hqImpactHeight } from "./flight";
import { SALVAGE_ABSORB_T } from "./salvage";
import { hqDiveAmountLive } from "./enemies";
import { bindMuzzleReader } from "./muzzle";
import { showsPowerBar, turretCapStatus } from "./powerHud";
import {
  animateModel,
  applyHqCharge,
  createBiomeLandmark,
  createCliffSkirt,
  createDune,
  createEnemyModel,
  createSalvagePickup,
  createTileLandmark,
  createPortal,
  createResourceSpire,
  createRidgeRock,
  createStructureModel,
  createWirePulse,
  biomeMaterial,
  hexPrismGeometry,
  tileMaterial,
  tierAccent,
} from "./models3d";
import { chargeFill } from "./hqProgress";
import {
  HEX_SIZE,
  ZOOM_MIN,
  type Camera,
  type GameState,
  type Structure,
  type Tile,
} from "./types";

export interface RenderHandle {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  canvas: HTMLCanvasElement;
}

let handle: RenderHandle | null = null;
const hexMeshes = new Map<string, THREE.Mesh>();
const decor = new Map<string, THREE.Object3D>();
const structMeshes = new Map<string, THREE.Object3D>();
const enemyMeshes = new Map<string, THREE.Object3D>();
const wireMeshes = new Map<string, THREE.Group>();
const pipeMeshes = new Map<string, THREE.Mesh>();
const dropMeshes = new Map<string, THREE.Group>();
const pulseMeshes: THREE.Mesh[] = [];
const fxGroup = new THREE.Group();
const overlayGroup = new THREE.Group();
const terrainGroup = new THREE.Group();
const actorGroup = new THREE.Group();
const cableGroup = new THREE.Group();
let ghostModel: THREE.Object3D | null = null;
let ghostKey = "";
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
let lastSeed = -1;
let lastLandmarkSig = "";
let shakeAmp = 0;
const FLASH_POOL = 16;
const flashLights: THREE.PointLight[] = [];
let flashCursor = 0;
const overlayCache = new Map<string, THREE.Object3D>();
const overlayLive = new Set<string>();
let territorySig = "";
let territoryObj: THREE.Group | null = null;
const shotPool: THREE.Mesh[] = [];
const beamPool: THREE.Line[] = [];
const glowPool: THREE.Mesh[] = [];
const particlePool: THREE.Mesh[] = [];
const packetPool: THREE.Mesh[] = [];
let selectRing: THREE.Mesh | null = null;
let hqShock: THREE.Mesh | null = null;
const tileInstances = new Map<string, THREE.InstancedMesh>();
const tileInstanceSlot = new Map<string, { mesh: THREE.InstancedMesh; index: number }>();
let decorBatch: THREE.Group | null = null;
let decorBatchSig = "";
const tileMatrix = new THREE.Matrix4();
const tileColor = new THREE.Color();
const ANIMATED_DECOR = new Set(["water", "flow", "steam", "foam", "spin", "ring0", "ring1"]);

function ensureFlashLights(scene: THREE.Scene): void {
  if (flashLights.length) return;
  for (let i = 0; i < FLASH_POOL; i++) {
    const light = new THREE.PointLight(0xfff1c2, 0, 40);
    light.castShadow = false;
    scene.add(light);
    flashLights.push(light);
  }
}

function beginFlashLights(): void {
  flashCursor = 0;
}

function useFlashLight(color: number, intensity: number, distance: number, x: number, y: number, z: number): void {
  const light = flashLights[flashCursor];
  flashCursor += 1;
  if (!light) return;
  light.color.setHex(color);
  light.intensity = intensity;
  light.distance = distance;
  light.position.set(x, y, z);
}

function endFlashLights(): void {
  for (let i = flashCursor; i < flashLights.length; i++) flashLights[i]!.intensity = 0;
}

function beginOverlay(): void {
  overlayLive.clear();
}

function endOverlay(): void {
  for (const [key, obj] of overlayCache) {
    if (!overlayLive.has(key)) obj.visible = false;
  }
  if (territoryObj) territoryObj.visible = overlayLive.has("territory");
}

function cachedObject<T extends THREE.Object3D>(key: string, create: () => T): T {
  overlayLive.add(key);
  let obj = overlayCache.get(key) as T | undefined;
  if (!obj) {
    obj = create();
    overlayCache.set(key, obj);
    overlayGroup.add(obj);
  }
  obj.visible = true;
  return obj;
}

function cachedOutline(key: string, tile: Tile, color: number, opacity: number, yOff = 1.6, size = HEX_SIZE * 0.96): void {
  const line = cachedObject(key, () => hexOutline(tile, color, opacity, yOff, size)) as THREE.LineLoop;
  const sig = `${tile.q},${tile.r},${size.toFixed(2)},${tile.elevation.toFixed(3)},${yOff}`;
  if (line.userData.sig !== sig) {
    const next = hexOutline(tile, color, opacity, yOff, size);
    line.geometry.dispose();
    line.geometry = next.geometry;
    (next.material as THREE.Material).dispose();
    line.userData.sig = sig;
  }
  const mat = line.material as THREE.LineBasicMaterial;
  mat.color.setHex(color);
  mat.opacity = opacity;
}

function claimedSignature(state: GameState): string {
  let sig = "";
  for (const tile of state.tiles.values()) sig += tile.claimed ? "1" : "0";
  return sig;
}

function hexWorld(q: number, r: number, elev = 0): THREE.Vector3 {
  const p = hexToPixel(q, r);
  return new THREE.Vector3(p.x, elev * 18, p.y);
}

function tileElev(tile: Tile | undefined): number {
  return (tile?.elevation ?? 0.25) * (26 / 18);
}

export function resizeCanvas(canvas: HTMLCanvasElement): void {
  if (!handle) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  handle.renderer.setPixelRatio(dpr);
  handle.renderer.setSize(w, h, false);
  handle.camera.aspect = w / Math.max(1, h);
  handle.camera.updateProjectionMatrix();
}

export function defaultCamera(): Camera {
  return { x: 0, y: 0, zoom: 0.78, zoomTarget: 0.78, tilt: 0.98 };
}

export function biomeHint(tile: Tile, state: GameState): string {
  if (tile.biome === "ridge") return "Impassable canyon wall · bare rock";
  if (tile.biome === "hq") return "HQ citadel · sheltered core";
  return terrainFacts(tile, state);
}

function ensure(canvas: HTMLCanvasElement): RenderHandle {
  if (handle && handle.canvas === canvas) return handle;
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: "high-performance",
  });
  renderer.setClearColor(0x070b12, 1);
  renderer.debug.checkShaderErrors = false;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = true;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.28;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x070b12, 1600, 4200);

  const camera = new THREE.PerspectiveCamera(48, 1, 2, 3200);
  scene.add(terrainGroup, actorGroup, cableGroup, fxGroup, overlayGroup);

  const hemi = new THREE.HemisphereLight(0xb7dcff, 0x2a1c10, 0.78);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffe2b8, 1.72);
  sun.position.set(180, 320, 90);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.near = 20;
  sun.shadow.camera.far = 900;
  sun.shadow.camera.left = -420;
  sun.shadow.camera.right = 420;
  sun.shadow.camera.top = 420;
  sun.shadow.camera.bottom = -420;
  scene.add(sun);
  const rim = new THREE.DirectionalLight(0x8ad8ff, 0.52);
  rim.position.set(-160, 90, -140);
  scene.add(rim);
  const fill = new THREE.DirectionalLight(0xffc48a, 0.22);
  fill.position.set(40, 60, 180);
  scene.add(fill);
  ensureFlashLights(scene);

  handle = { renderer, scene, camera, canvas };
  resizeCanvas(canvas);
  return handle;
}

function rebuildTerrain(state: GameState): void {
  terrainGroup.clear();
  hexMeshes.clear();
  decor.clear();
  tileInstances.clear();
  tileInstanceSlot.clear();
  decorBatch = null;
  decorBatchSig = "";
  const geo = hexPrismGeometry();
  for (const tile of state.tiles.values()) {
    const elev = Math.max(0.08, tile.elevation);
    const mesh = new THREE.Mesh(geo, tileMaterial(tile.biome, tile.q, tile.r));
    const pos = hexWorld(tile.q, tile.r, 0);
    const bodyH = Math.max(7, elev * 26);
    mesh.position.set(pos.x, bodyH * 0.5, pos.z);
    mesh.scale.set(HEX_SIZE * 0.985, bodyH, HEX_SIZE * 0.985);
    mesh.receiveShadow = true;
    mesh.castShadow = tile.impassable;
    mesh.userData.hex = { q: tile.q, r: tile.r };
    const mat = mesh.material as THREE.MeshStandardMaterial;
    mesh.userData.baseColor = mat.color.clone();
    mesh.userData.baseEmissive = mat.emissive.clone();
    mesh.userData.fog = tile.visible ? 0 : tile.explored ? 0.42 : 1;
    mesh.visible = false;
    hexMeshes.set(hexKey(tile.q, tile.r), mesh);

    const topY = elev * 26;
    if (tile.resource) {
      const spire = createResourceSpire(tile.resource);
      spire.scale.multiplyScalar(tile.resource === "iron" ? 1.12 : 1.05);
      spire.position.set(pos.x, topY, pos.z);
      terrainGroup.add(spire);
      decor.set(`res_${tile.q}_${tile.r}`, spire);
    }
    if (tile.portal) {
      const portal = createPortal();
      portal.position.set(pos.x, topY, pos.z);
      terrainGroup.add(portal);
      decor.set(`portal_${tile.q}_${tile.r}`, portal);
    }
    if (tile.biome === "ridge" || tile.impassable) {
      const rock = createRidgeRock();
      rock.scale.y *= 1.12;
      rock.position.set(pos.x, topY, pos.z);
      terrainGroup.add(rock);
      decor.set(`rock_${tile.q}_${tile.r}`, rock);
    } else if (tile.biome === "desert" && !tile.resource) {
      const dune = createDune();
      dune.position.set(pos.x + 4, topY, pos.z - 3);
      terrainGroup.add(dune);
      decor.set(`dune_${tile.q}_${tile.r}`, dune);
    } else if (!tile.resource && !tile.portal && tile.biome !== "hq") {
      const mark = createBiomeLandmark(tile.biome);
      if (mark) {
        mark.scale.multiplyScalar(1.85);
        mark.position.set(pos.x, topY, pos.z);
        terrainGroup.add(mark);
        decor.set(`mark_${tile.q}_${tile.r}`, mark);
      }
    }
    if (tile.landmark && tile.landmark !== "none") {
      const land = createTileLandmark(tile.landmark);
      if (land) {
        land.scale.multiplyScalar(tile.landmark === "thicket" ? 1.65 : 1.8);
        land.position.set(pos.x, topY, pos.z);
        terrainGroup.add(land);
        decor.set(`land_${tile.q}_${tile.r}`, land);
      }
    }
    addCliffSkirts(state, tile, pos, topY);
  }
  installTileInstances(state);
  lastSeed = state.seed;
}

function installTileInstances(state: GameState): void {
  const byBiome = new Map<string, Tile[]>();
  for (const tile of state.tiles.values()) {
    const list = byBiome.get(tile.biome) ?? [];
    list.push(tile);
    byBiome.set(tile.biome, list);
  }
  const geo = hexPrismGeometry();
  for (const [biome, tiles] of byBiome) {
    const material = biomeMaterial(biome as Tile["biome"]).clone();
    material.color.setHex(0xffffff);
    const mesh = new THREE.InstancedMesh(geo, material, tiles.length);
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    mesh.castShadow = biome === "ridge";
    mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    const hexes: { q: number; r: number }[] = [];
    tiles.forEach((tile, index) => {
      hexes[index] = { q: tile.q, r: tile.r };
      const source = hexMeshes.get(hexKey(tile.q, tile.r));
      if (!source) return;
      source.updateMatrix();
      mesh.setMatrixAt(index, source.matrix);
      const base = (source.userData.baseColor as THREE.Color | undefined) ?? new THREE.Color(0xffffff);
      mesh.setColorAt(index, base);
      tileInstanceSlot.set(hexKey(tile.q, tile.r), { mesh, index });
    });
    mesh.userData.hexes = hexes;
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    terrainGroup.add(mesh);
    tileInstances.set(biome, mesh);
  }
}

function refreshTileInstances(state: GameState): void {
  for (const tile of state.tiles.values()) {
    const slot = tileInstanceSlot.get(hexKey(tile.q, tile.r));
    const source = hexMeshes.get(hexKey(tile.q, tile.r));
    if (!slot || !source) continue;
    const base = source.userData.baseColor as THREE.Color | undefined;
    if (!base) continue;
    const fog = typeof source.userData.fog === "number" ? (source.userData.fog as number) : 0;
    tileColor.copy(base);
    if (!tile.claimed) tileColor.multiplyScalar(0.62);
    tileColor.lerp(fog > 0.7 ? FOG_SLATE : FOG_MIST, fog);
    if (tile.visible && tile.biome === "stream") {
      tileColor.offsetHSL(0, 0.04, 0.02 + Math.sin(state.time * 2.4 + tile.q) * 0.015);
    }
    slot.mesh.setColorAt(slot.index, tileColor);
  }
  for (const mesh of tileInstances.values()) {
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }
}

function decorSignature(state: GameState): string {
  let sig = `${state.mode}:${state.buildKind ?? ""}:`;
  for (const tile of state.tiles.values()) sig += tile.visible ? "2" : tile.explored ? "1" : "0";
  return sig;
}

function animatedDecor(obj: THREE.Object3D): boolean {
  let cur: THREE.Object3D | null = obj;
  while (cur) {
    if (ANIMATED_DECOR.has(cur.name)) return true;
    cur = cur.parent;
  }
  return false;
}

function batchStaticDecor(state: GameState): void {
  if (decorBatch) {
    terrainGroup.remove(decorBatch);
    decorBatch.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (mesh.isMesh) mesh.geometry.dispose();
    });
    decorBatch = null;
  }
  const buckets = new Map<string, { material: THREE.Material; geos: THREE.BufferGeometry[]; shadow: boolean }>();
  for (const root of decor.values()) {
    root.updateWorldMatrix(true, true);
    root.traverse((child) => {
      const mesh = child as THREE.Mesh;
      if (!mesh.isMesh || animatedDecor(mesh)) return;
      mesh.visible = false;
      if (!root.visible) return;
      const material = mesh.material;
      if (Array.isArray(material) || !material) return;
      const std = material as THREE.MeshStandardMaterial;
      const key = [
        std.type,
        std.color?.getHexString?.() ?? "",
        std.emissive?.getHexString?.() ?? "",
        std.emissiveIntensity ?? 0,
        std.roughness ?? 0,
        std.metalness ?? 0,
        std.opacity ?? 1,
        std.transparent ? 1 : 0,
        std.map?.uuid ?? "",
        mesh.castShadow ? 1 : 0,
      ].join("|");
      let bucket = buckets.get(key);
      if (!bucket) {
        bucket = { material: std, geos: [], shadow: mesh.castShadow };
        buckets.set(key, bucket);
      }
      const cloned = mesh.geometry.clone();
      const geo = cloned.index ? cloned.toNonIndexed() : cloned;
      if (geo !== cloned) cloned.dispose();
      geo.applyMatrix4(mesh.matrixWorld);
      bucket.geos.push(geo);
    });
  }
  decorBatch = new THREE.Group();
  decorBatch.name = "decorBatch";
  for (const bucket of buckets.values()) {
    if (!bucket.geos.length) continue;
    const merged = bucket.geos.length === 1 ? bucket.geos[0]! : mergeGeometries(bucket.geos, false);
    for (const geo of bucket.geos) {
      if (geo !== merged) geo.dispose();
    }
    if (!merged) continue;
    const mesh = new THREE.Mesh(merged, bucket.material);
    mesh.castShadow = bucket.shadow;
    mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    decorBatch.add(mesh);
  }
  terrainGroup.add(decorBatch);
  decorBatchSig = decorSignature(state);
}

function addCliffSkirts(state: GameState, tile: Tile, pos: THREE.Vector3, topY: number): void {
  const corners = hexCorners(0, 0, HEX_SIZE * 0.92);
  const group = new THREE.Group();
  let added = 0;
  for (let i = 0; i < 6; i++) {
    const a = corners[i]!;
    const b = corners[(i + 1) % 6]!;
    const mx = (a.x + b.x) * 0.5;
    const mz = (a.y + b.y) * 0.5;
    let neighbor: Tile | undefined;
    let best = Infinity;
    for (const n of hexNeighbors(tile)) {
      const other = state.tiles.get(hexKey(n.q, n.r));
      if (!other) continue;
      const op = hexToPixel(other.q, other.r);
      const d = Math.hypot(op.x - (pos.x + mx), op.y - (pos.z + mz));
      if (d < best) {
        best = d;
        neighbor = other;
      }
    }
    const drop = (tile.elevation - (neighbor?.elevation ?? 0)) * 26;
    if (drop < 4.5) continue;
    const skirt = createCliffSkirt(drop);
    const yaw = Math.atan2(mx, mz);
    skirt.position.set(mx, 0, mz);
    skirt.rotation.y = yaw;
    group.add(skirt);
    added += 1;
  }
  if (!added) return;
  group.position.set(pos.x, topY, pos.z);
  terrainGroup.add(group);
  decor.set(`skirt_${tile.q}_${tile.r}`, group);
}

const FOG_SLATE = new THREE.Color(0x1a2433);
const FOG_MIST = new THREE.Color(0x243044);

function applyFogOfWar(state: GameState): void {
  for (const tile of state.tiles.values()) {
    const key = hexKey(tile.q, tile.r);
    const mesh = hexMeshes.get(key);
    if (!mesh) continue;
    const mat = mesh.material as THREE.MeshStandardMaterial;
    const target = tile.visible ? 0 : tile.explored ? 0.46 : 1;
    const prev = typeof mesh.userData.fog === "number" ? (mesh.userData.fog as number) : target;
    const settled = Math.abs(prev - target) < 0.01;
    const fog = settled ? target : prev + (target - prev) * 0.16;
    mesh.userData.fog = fog;
    const claimedNow = tile.claimed ? 1 : 0;
    const decorKey = `${tile.visible ? 1 : 0}:${tile.explored ? 1 : 0}:${claimedNow}:${state.mode}:${state.buildKind ?? ""}`;
    const fogIdle = settled && mesh.userData.fogKey === decorKey && !(tile.visible && tile.biome === "stream") && tile.visible;
    if (fogIdle) continue;

    const base = mesh.userData.baseColor as THREE.Color | undefined;
    const baseEmissive = mesh.userData.baseEmissive as THREE.Color | undefined;
    if (base) {
      mat.color.copy(base);
      if (!tile.claimed) mat.color.multiplyScalar(0.62);
      mat.color.lerp(fog > 0.7 ? FOG_SLATE : FOG_MIST, fog);
    }
    if (baseEmissive) mat.emissive.copy(baseEmissive).lerp(FOG_SLATE, fog);

    if (tile.visible) {
      mat.emissiveIntensity = tile.claimed ? 0.08 : 0.02;
      if (tile.biome === "stream") {
        mat.emissive.setHex(0x1a6f99);
        mat.emissiveIntensity = 0.18 + Math.sin(state.time * 2.4 + tile.q) * 0.06;
      }
    } else if (tile.explored) {
      mat.emissiveIntensity = 0.03;
    } else {
      mat.emissiveIntensity = 0.01 + Math.sin(state.time * 1.4 + tile.q * 0.7 + tile.r) * 0.008;
    }

    const showDecor = isExplored(tile);
    const placingGen =
      state.mode === "build" &&
      Boolean(state.buildKind) &&
      isGeneratorKind(state.buildKind!) &&
      tile.visible &&
      canPlace(state, state.buildKind!, tile) === null;
    for (const prefix of ["res", "portal", "rock", "dune", "mark", "land", "skirt"]) {
      const obj = decor.get(`${prefix}_${tile.q}_${tile.r}`);
      if (!obj) continue;
      const hideForSpectrum = placingGen && (prefix === "mark" || prefix === "land" || prefix === "dune");
      obj.visible = showDecor && (tile.visible || prefix === "rock" || prefix === "skirt") && !hideForSpectrum;
      obj.traverse((child) => {
        const m = child as THREE.Mesh;
        if (!m.isMesh) return;
        const mats = Array.isArray(m.material) ? m.material : [m.material];
        for (const item of mats) {
          const std = item as THREE.MeshStandardMaterial;
          if (!std || !("opacity" in std)) continue;
          if (tile.visible) {
            if (std.userData.fogBaseOpacity === undefined) std.userData.fogBaseOpacity = std.opacity;
            std.transparent = (std.userData.fogBaseOpacity as number) < 1;
            std.opacity = std.userData.fogBaseOpacity as number;
          } else {
            if (std.userData.fogBaseOpacity === undefined) std.userData.fogBaseOpacity = std.opacity;
            std.transparent = true;
            std.opacity = Math.min(std.userData.fogBaseOpacity as number, 0.28);
          }
        }
      });
    }
    mesh.userData.fogKey = decorKey;
  }
  refreshTileInstances(state);
}

function structureTop(state: GameState, s: Structure): THREE.Vector3 {
  const tile = state.tiles.get(hexKey(s.q, s.r));
  const pos = hexWorld(s.q, s.r, tileElev(tile));
  const anchor = structMeshes.get(s.id)?.getObjectByName("anchor");
  if (anchor) {
    const v = new THREE.Vector3();
    anchor.getWorldPosition(v);
    return v;
  }
  pos.y += s.kind === "pylon" ? 28 : 16;
  return pos;
}

function catenaryPoints(a: THREE.Vector3, b: THREE.Vector3, sag: number, segs = 14): THREE.Vector3[] {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const p = a.clone().lerp(b, t);
    p.y -= Math.sin(Math.PI * t) * sag;
    pts.push(p);
  }
  return pts;
}

function tileSurfaceY(state: GameState, s: Structure): number {
  const tile = state.tiles.get(hexKey(s.q, s.r));
  return hexWorld(s.q, s.r, tileElev(tile)).y;
}

/** Cable path on each tile rim, aimed at the other structure. */
function linkEdgeCurve(
  state: GameState,
  sa: Structure,
  sb: Structure,
  lift: number,
  sag: number,
  lateral = 0,
): THREE.CatmullRomCurve3 {
  const pa = hexToPixel(sa.q, sa.r);
  const pb = hexToPixel(sb.q, sb.r);
  const route = linkEdgeRoute(pa.x, pa.y, pb.x, pb.y, HEX_SIZE, lateral);
  const pts = route.map((p, i) => {
    const t = route.length <= 1 ? 0 : i / (route.length - 1);
    const hex = pixelToHex(p.x, p.y);
    const tile = state.tiles.get(hexKey(hex.q, hex.r));
    const y = hexWorld(hex.q, hex.r, tileElev(tile)).y + lift - Math.sin(Math.PI * t) * sag;
    return new THREE.Vector3(p.x, y, p.y);
  });
  if (pts.length < 2) {
    const fallback = pts[0] ?? new THREE.Vector3(pa.x, tileSurfaceY(state, sa) + lift, pa.y);
    pts.push(fallback.clone(), fallback.clone());
  }
  return new THREE.CatmullRomCurve3(pts);
}

function syncStructures(state: GameState): void {
  const live = new Set<string>();
  for (const s of state.structures.values()) {
    live.add(s.id);
    let obj = structMeshes.get(s.id);
    const mega = s.kind === "solarArray" ? (s.mega ?? solarMegaRole(state, s)) : null;
    const key = `${s.kind}:${s.tier}:${s.branch ?? "-"}:${mega ?? "-"}:${s.beltIn ?? "-"}:${s.beltIn2 ?? "-"}:${s.beltOut ?? "-"}`;
    if (!obj || obj.userData.key !== key) {
      if (obj) actorGroup.remove(obj);
      obj = createStructureModel(s.kind, s.tier, s.branch, mega, true, {
        inn: s.beltIn ?? null,
        inn2: s.beltIn2 ?? null,
        out: s.beltOut ?? null,
      });
      obj.userData.key = key;
      actorGroup.add(obj);
      structMeshes.set(s.id, obj);
    }
    const tile = state.tiles.get(hexKey(s.q, s.r));
    const pos = hexWorld(s.q, s.r, tileElev(tile));
    const drop = Math.max(0, s.dropT ?? 0);
    const bounce = drop > 0 ? Math.sin((1 - drop / 0.46) * Math.PI) * 10 + drop * 16 : 0;
    obj.position.set(pos.x, pos.y + bounce, pos.z);
    const flashBoost = s.flash > 0.28 ? 1 + (s.flash - 0.28) * 0.18 : 1;
    obj.scale.setScalar((drop > 0 ? 0.82 + (1 - drop / 0.46) * 0.18 : 1) * flashBoost);
    obj.userData.biome = tile?.biome ?? "plains";
    const def = getDef(s.kind);
    const muzzle = def.isTurret ? readMuzzlePose(s.id) : null;
    const pitch = def.isTurret ? turretPitch(state, s, muzzle?.y ?? obj.position.y + 12) : 0;
    animateModel(obj, state.time, 0.016, {
      firing: s.firing,
      recoil: s.recoil,
      angle: s.angle,
      pitch,
      unpowered: def.isLoad && !s.powered,
    });
    if (s.kind === "hq") {
      applyHqCharge(obj, chargeFill(state), state.time);
      if (s.flash > 0.12) {
        const punch = Math.min(1, (s.flash - 0.12) / 0.5);
        obj.scale.multiplyScalar(1 + punch * 0.08);
        obj.traverse((child) => {
          const mesh = child as THREE.Mesh;
          if (!mesh.isMesh) return;
          const mat = mesh.material as THREE.MeshStandardMaterial;
          if (mat && "emissiveIntensity" in mat) {
            mat.emissiveIntensity = Math.max(mat.emissiveIntensity ?? 0.4, 0.7 + punch * 2.4);
          }
        });
      }
    }
    if ((s.empT ?? 0) > 0) {
      obj.traverse((child) => {
        const mesh = child as THREE.Mesh;
        if (!mesh.isMesh) return;
        const mat = mesh.material as THREE.MeshStandardMaterial;
        if (mat && "emissiveIntensity" in mat) {
          mat.emissiveIntensity = 0.2 + Math.abs(Math.sin(state.time * 28)) * 1.4;
        }
      });
    }
  }
  for (const [id, obj] of structMeshes) {
    if (!live.has(id)) {
      actorGroup.remove(obj);
      structMeshes.delete(id);
    }
  }
}

function groundYAt(state: GameState, x: number, y: number): number {
  const hex = pixelToHex(x, y);
  const tile = state.tiles.get(hexKey(hex.q, hex.r));
  return groundHeight(tile?.elevation);
}

function flightYAt(state: GameState, x: number, y: number, time: number, seed = 0): number {
  const hex = pixelToHex(x, y);
  const tile = state.tiles.get(hexKey(hex.q, hex.r));
  return flightHeight(tile?.elevation, time, seed);
}

function enemyFlyY(state: GameState, enemy: { id: string; x: number; y: number }): number {
  const hex = pixelToHex(enemy.x, enemy.y);
  const tile = state.tiles.get(hexKey(hex.q, hex.r));
  const hq = state.tiles.get(hexKey(0, 0));
  const live = state.enemies.find((e) => e.id === enemy.id);
  const dive = live ? hqDiveAmountLive(live) : 0;
  return diveFlightHeight(tile?.elevation, state.time, enemy.x * 0.05, dive, hq?.elevation);
}

function readMuzzlePose(id: string): { x: number; y: number; z: number } | null {
  const obj = structMeshes.get(id);
  if (!obj) return null;
  obj.updateWorldMatrix(true, true);
  const tips: THREE.Object3D[] = [];
  obj.traverse((child) => {
    if (child.name === "muzzle") tips.push(child);
  });
  if (tips.length === 0) return null;
  const origin = new THREE.Vector3();
  obj.getWorldPosition(origin);
  let best = tips[0]!;
  let bestD = -1;
  const wp = new THREE.Vector3();
  for (const tip of tips) {
    tip.getWorldPosition(wp);
    const d = Math.hypot(wp.x - origin.x, wp.z - origin.z);
    if (d > bestD) {
      bestD = d;
      best = tip;
    }
  }
  best.getWorldPosition(wp);
  return { x: wp.x, y: wp.y, z: wp.z };
}

bindMuzzleReader(readMuzzlePose);

function turretPitch(state: GameState, s: { id: string; q: number; r: number; kind: string }, muzzleY: number): number {
  const origin = hexToPixel(s.q, s.r);
  const structure = state.structures.get(s.id);
  const rangePx = structure ? effectiveRange(structure, state) * HEX_SIZE * Math.sqrt(3) : 180;
  let best: (typeof state.enemies)[number] | null = null;
  let bestD = Infinity;
  for (const enemy of state.enemies) {
    if (enemy.hp <= 0) continue;
    const d = Math.hypot(enemy.x - origin.x, enemy.y - origin.y);
    if (d > rangePx || d >= bestD) continue;
    bestD = d;
    best = enemy;
  }
  if (!best) return 0.1;
  const dest = enemyFlyY(state, best);
  const horiz = Math.max(14, bestD);
  return Math.max(-0.62, Math.min(0.78, Math.atan2(dest - muzzleY, horiz)));
}

function makeFlightKit(kind: string): THREE.Group {
  const wrap = new THREE.Group();
  wrap.userData.kind = kind;
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(kind === "boss" ? 18 : kind === "gunship" || kind === "carrier" ? 13 : 9.2, 20),
    new THREE.MeshBasicMaterial({ color: 0x020617, transparent: true, opacity: 0.52, depthWrite: false }),
  );
  shadow.name = "flightShadow";
  shadow.rotation.x = -Math.PI / 2;
  wrap.add(shadow);
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(kind === "boss" ? 14.2 : 7.4, kind === "boss" ? 17.2 : 9.4, 22),
    new THREE.MeshBasicMaterial({ color: 0x7af0ff, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false }),
  );
  ring.name = "flightRing";
  ring.rotation.x = -Math.PI / 2;
  wrap.add(ring);
  const drop = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, -FLIGHT_CLEARANCE, 0)]),
    new THREE.LineBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.55 }),
  );
  drop.name = "flightDrop";
  wrap.add(drop);
  const bar = new THREE.Group();
  bar.name = "hpBar";
  const back = new THREE.Mesh(
    new THREE.PlaneGeometry(kind === "boss" ? 34 : 22, 3.2),
    new THREE.MeshBasicMaterial({ color: 0x020617, transparent: true, opacity: 0.96, depthWrite: false, side: THREE.DoubleSide }),
  );
  const fill = new THREE.Mesh(
    new THREE.PlaneGeometry(kind === "boss" ? 32.2 : 20.6, 2.2),
    new THREE.MeshBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.98, depthWrite: false, side: THREE.DoubleSide }),
  );
  fill.name = "hpFill";
  bar.add(back, fill);
  wrap.add(bar);
  return wrap;
}

function syncEnemies(state: GameState): void {
  const live = new Set<string>();
  for (const e of state.enemies) {
    live.add(e.id);
    let wrap = enemyMeshes.get(e.id);
    if (!wrap) {
      wrap = makeFlightKit(e.kind);
      const model = createEnemyModel(e.kind, e.bossId);
      model.name = "enemyModel";
      wrap.add(model);
      actorGroup.add(wrap);
      enemyMeshes.set(e.id, wrap);
    }
    const ground = groundYAt(state, e.x, e.y);
    const dive = hqDiveAmountLive(e);
    const fly = enemyFlyY(state, e);
    wrap.position.set(e.x, fly, e.y);
    const fogHex = pixelToHex(e.x, e.y);
    const fogTile = state.tiles.get(hexKey(fogHex.q, fogHex.r));
    wrap.visible = isRevealed(fogTile);
    const model = wrap.getObjectByName("enemyModel");
    if (model) {
      if (dive > 0.02) {
        model.rotation.y = Math.atan2(-e.x, -e.y);
        model.rotation.x = dive * 0.72;
      } else {
        model.rotation.x = 0;
        if (e.pathIndex < e.path.length) {
          const wp = e.path[e.pathIndex]!;
          const dest = hexToPixel(wp.q, wp.r);
          model.rotation.y = Math.atan2(dest.x - e.x, dest.y - e.y);
        }
      }
    }
    wrap.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mat = (child as THREE.Mesh).material as THREE.MeshStandardMaterial;
        if (mat && "emissiveIntensity" in mat) {
          mat.emissiveIntensity = e.hitFlash > 0 ? 1.6 : mat.emissiveIntensity;
        }
      }
    });
    const kick = e.recoil * 2.2;
    wrap.position.x -= kick;
    const shadow = wrap.getObjectByName("flightShadow");
    const ring = wrap.getObjectByName("flightRing");
    const drop = wrap.getObjectByName("flightDrop");
    const localGround = ground - fly;
    if (shadow) {
      shadow.position.y = localGround + 0.35;
      const shadowMat = (shadow as THREE.Mesh).material as THREE.MeshBasicMaterial;
      shadowMat.opacity = 0.52 * (1 - dive * 0.55);
    }
    if (ring) {
      ring.position.y = localGround + 0.55;
      const ringMat = (ring as THREE.Mesh).material as THREE.MeshBasicMaterial;
      ringMat.opacity = 0.55 * (1 - dive * 0.7);
    }
    if (drop) {
      const geo = (drop as THREE.Line).geometry;
      geo.setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, localGround + 0.4, 0)]);
    }
    const bar = wrap.getObjectByName("hpBar");
    if (bar) {
      bar.position.set(0, e.kind === "boss" ? 34 : 22, 0);
      if (handle) bar.quaternion.copy(handle.camera.quaternion);
      const fill = bar.getObjectByName("hpFill") as THREE.Mesh | undefined;
      if (fill) {
        const pct = Math.max(0, Math.min(1, e.hp / Math.max(1, e.maxHp)));
        fill.scale.x = Math.max(0.04, pct);
        fill.position.x = -((e.kind === "boss" ? 32.2 : 20.6) * (1 - pct)) / 2;
        const mat = fill.material as THREE.MeshBasicMaterial;
        mat.color.setHex(pct > 0.45 ? 0x34d399 : pct > 0.2 ? 0xfbbf24 : 0xf43f5e);
      }
    }
    const shield = wrap.getObjectByName("shield");
    if (shield) shield.visible = e.shield > 0.4;
    if (model) animateModel(model, state.time, 0.016, { recoil: e.recoil });
  }
  for (const [id, obj] of enemyMeshes) {
    if (!live.has(id)) {
      actorGroup.remove(obj);
      enemyMeshes.delete(id);
    }
  }
}

function syncDrops(state: GameState): void {
  const live = new Set<string>();
  const drops = Array.isArray(state.drops) ? state.drops : [];
  for (const drop of drops) {
    live.add(drop.id);
    let obj = dropMeshes.get(drop.id);
    if (!obj) {
      obj = createSalvagePickup(drop.size);
      obj.userData.baseScale = obj.scale.x;
      actorGroup.add(obj);
      dropMeshes.set(drop.id, obj);
    }
    const tile = state.tiles.get(hexKey(drop.q, drop.r));
    const ground = (tile?.elevation ?? 0.25) * 26;
    const t = Math.min(1, drop.age / SALVAGE_ABSORB_T);
    const ease = t * t * (3 - 2 * t);
    const hq = hexToPixel(0, 0);
    const x = drop.x + (hq.x - drop.x) * ease;
    const z = drop.y + (hq.y - drop.y) * ease;
    const hop = Math.sin(t * Math.PI) * (drop.size === "core" ? 18 : 14);
    obj.position.set(x, ground + 6.2 + hop, z);
    const baseScale = typeof obj.userData.baseScale === "number" ? obj.userData.baseScale : 1;
    obj.scale.setScalar(baseScale * Math.max(0.18, 1 - ease * 0.82));
    obj.visible = Boolean(tile && (tile.visible || tile.explored));
    animateModel(obj, state.time + drop.age, 0.016);
  }
  for (const [id, obj] of dropMeshes) {
    if (!live.has(id)) {
      actorGroup.remove(obj);
      dropMeshes.delete(id);
    }
  }
}

function wirePalette(tier: number, hv = false): { core: number; glow: number } {
  if (hv) return { core: 0xf5d0fe, glow: 0xe879f9 };
  if (tier === 3) return { core: 0xf3e8ff, glow: 0xc084fc };
  if (tier === 2) return { core: 0x7af0ff, glow: 0x22d3ee };
  return { core: 0xffc078, glow: 0xf59e0b };
}

function disposeWireGroup(group: THREE.Group): void {
  group.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.isMesh) mesh.geometry.dispose();
  });
}

function syncCables(state: GameState): void {
  const liveW = new Set<string>();
  for (const w of state.wires) {
    liveW.add(w.id);
    const sa = state.structures.get(w.a);
    const sb = state.structures.get(w.b);
    if (!sa || !sb) continue;
    const hv = wireIsHighVoltage(state, w);
    const radius = hv ? 1.72 : w.tier === 3 ? 1.85 : w.tier === 2 ? 1.5 : 1.2;
    const selected = state.selectedWireId === w.id;
    const sig = `${w.a}:${w.b}:${w.tier}:${hv ? 1 : 0}:${selected ? 1 : 0}:${sa.q},${sa.r}:${sb.q},${sb.r}`;
    let group = wireMeshes.get(w.id);
    let curve = group?.userData.curve as THREE.CatmullRomCurve3 | undefined;
    const rebuild = !group || group.userData.sig !== sig || !curve;
    if (rebuild) curve = linkEdgeCurve(state, sa, sb, 8.6, 1.6);
    const tubular = Math.max(22, ((curve?.points.length ?? 2) - 1) * 3);
    const coreGeo = rebuild ? new THREE.TubeGeometry(curve!, tubular, selected ? radius * 1.55 : radius, 6, false) : null;
    const haloGeo = rebuild ? new THREE.TubeGeometry(curve!, tubular, selected ? radius * 5.2 : radius * 2.35, 8, false) : null;
    const hitGeo = rebuild ? new THREE.TubeGeometry(curve!, Math.max(18, tubular - 4), 5.2, 8, false) : null;
    if (!group) {
      group = new THREE.Group();
      const pal = wirePalette(w.tier, hv);
      const core = new THREE.Mesh(
        coreGeo!,
        new THREE.MeshStandardMaterial({
          color: pal.core,
          emissive: pal.glow,
          emissiveIntensity: 0.2,
          metalness: 0.55,
          roughness: 0.42,
        }),
      );
      core.name = "core";
      const halo = new THREE.Mesh(
        haloGeo!,
        new THREE.MeshBasicMaterial({
          color: pal.glow,
          transparent: true,
          opacity: 0,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        }),
      );
      halo.name = "halo";
      const hit = new THREE.Mesh(
        hitGeo!,
        new THREE.MeshBasicMaterial({
          transparent: true,
          opacity: 0,
          depthWrite: false,
        }),
      );
      hit.name = "hit";
      hit.userData.wireId = w.id;
      group.add(core, halo, hit);
      cableGroup.add(group);
      wireMeshes.set(w.id, group);
    } else if (rebuild && coreGeo && haloGeo && hitGeo) {
      const core = group.getObjectByName("core") as THREE.Mesh;
      const halo = group.getObjectByName("halo") as THREE.Mesh;
      let hit = group.getObjectByName("hit") as THREE.Mesh | undefined;
      core.geometry.dispose();
      halo.geometry.dispose();
      core.geometry = coreGeo;
      halo.geometry = haloGeo;
      if (!hit) {
        hit = new THREE.Mesh(
          hitGeo,
          new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }),
        );
        hit.name = "hit";
        group.add(hit);
      } else {
        hit.geometry.dispose();
        hit.geometry = hitGeo;
      }
      hit.userData.wireId = w.id;
    }
    group.userData.sig = sig;
    group.userData.curve = curve;
    if (!curve) continue;
    const core = group.getObjectByName("core") as THREE.Mesh;
    const halo = group.getObjectByName("halo") as THREE.Mesh;
    const coreMat = core.material as THREE.MeshStandardMaterial;
    const haloMat = halo.material as THREE.MeshBasicMaterial;
    const pal = wirePalette(w.tier, hv);
    const powered = w.flowW > 0.4 || w.load > 0.01 || sa.powered || sb.powered;
    if (w.overloaded || w.load > 1) {
      const flash = 0.55 + Math.sin(state.time * 16) * 0.45;
      coreMat.color.setHex(0xff6b7a);
      coreMat.emissive.setHex(0xff3355);
      coreMat.emissiveIntensity = 0.7 + flash;
      coreMat.metalness = 0.35;
      coreMat.roughness = 0.28;
      haloMat.color.setHex(0xff3355);
      haloMat.opacity = 0.28 + flash * 0.22;
      halo.visible = true;
    } else if (!powered) {
      coreMat.color.setHex(hv ? 0x5b3a62 : w.tier === 3 ? 0x6b6280 : w.tier === 2 ? 0x3a5560 : 0x6a4a32);
      coreMat.emissive.setHex(0x000000);
      coreMat.emissiveIntensity = 0;
      coreMat.metalness = 0.35;
      coreMat.roughness = 0.72;
      haloMat.opacity = 0;
      halo.visible = false;
    } else {
      const load = Math.min(1.2, w.load);
      const spark = w.load > 0.82 ? Math.sin(state.time * (10 + load * 8)) * 0.25 : 0;
      coreMat.color.setHex(pal.core);
      coreMat.emissive.setHex(w.load > 0.82 ? 0xffd080 : pal.glow);
      coreMat.emissiveIntensity = 0.85 + load * 0.9 + spark;
      coreMat.metalness = 0.45;
      coreMat.roughness = 0.22;
      haloMat.color.setHex(w.load > 0.82 ? 0xffc14d : pal.glow);
      haloMat.opacity = 0.16 + load * 0.28 + Math.max(0, spark) * 0.2;
      halo.visible = true;
    }
    if (state.selectedWireId === w.id) {
      const pulse = 0.55 + Math.sin(state.time * 8.4) * 0.18;
      coreMat.emissive.setHex(0xfde68a);
      coreMat.emissiveIntensity = Math.max(coreMat.emissiveIntensity, 1.55);
      haloMat.color.setHex(0xfde68a);
      haloMat.opacity = pulse;
      halo.visible = true;
    }
    const chevrons = ensureChevrons(group, pal.glow);
    const travel = (state.time * 0.62) % 1;
    for (let i = 0; i < chevrons.children.length; i++) {
      const holder = chevrons.children[i] as THREE.Group;
      const t = (travel + i / chevrons.children.length) % 1;
      const t2 = Math.min(0.985, t + 0.04);
      const p = curve.getPointAt(t);
      const p2 = curve.getPointAt(t2);
      holder.position.copy(p);
      holder.position.y += 2.6;
      holder.lookAt(p2.x, p2.y + 2.6, p2.z);
      const cone = holder.children[0] as THREE.Mesh;
      const mat = cone.material as THREE.MeshBasicMaterial;
      mat.color.setHex(state.selectedWireId === w.id ? 0xffffff : powered ? 0xfff6d0 : 0xe8eef6);
      mat.opacity = powered ? 0.96 : 0.78;
    }
  }
  for (const [id, group] of wireMeshes) {
    if (!liveW.has(id)) {
      cableGroup.remove(group);
      disposeWireGroup(group);
      wireMeshes.delete(id);
    }
  }

  const liveP = new Set<string>();
  for (const p of state.pipes) {
    liveP.add(p.id);
    const sa = state.structures.get(p.a);
    const sb = state.structures.get(p.b);
    if (!sa || !sb) continue;
    const selected = state.selectedPipeId === p.id;
    const sig = `${p.a}:${p.b}:${selected ? 1 : 0}:${sa.q},${sa.r}:${sb.q},${sb.r}`;
    let mesh = pipeMeshes.get(p.id);
    if (!mesh || mesh.userData.sig !== sig) {
      const curve = linkEdgeCurve(state, sa, sb, 5.1, 1.1, PIPE_EDGE_LATERAL);
      const geo = new THREE.TubeGeometry(curve, 14, selected ? 1.35 : 0.9, 5, false);
      const hitGeo = new THREE.TubeGeometry(curve, 12, 4.8, 6, false);
      if (mesh) {
        mesh.geometry.dispose();
        mesh.geometry = geo;
        let hit = mesh.getObjectByName("hit") as THREE.Mesh | undefined;
        if (!hit) {
          hit = new THREE.Mesh(hitGeo, new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }));
          hit.name = "hit";
          mesh.add(hit);
        } else {
          hit.geometry.dispose();
          hit.geometry = hitGeo;
        }
        hit.userData.pipeId = p.id;
      } else {
        mesh = new THREE.Mesh(
          geo,
          new THREE.MeshStandardMaterial({ color: 0xc4a06a, metalness: 0.45, roughness: 0.4 }),
        );
        const hit = new THREE.Mesh(hitGeo, new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }));
        hit.name = "hit";
        hit.userData.pipeId = p.id;
        mesh.add(hit);
        cableGroup.add(mesh);
        pipeMeshes.set(p.id, mesh);
      }
      mesh.userData.sig = sig;
    }
    const mat = mesh.material as THREE.MeshStandardMaterial;
    if (selected) {
      mat.color.setHex(0xfde68a);
      mat.emissive.setHex(0xfbbf24);
      mat.emissiveIntensity = 0.85 + Math.sin(state.time * 8) * 0.2;
    } else {
      mat.color.setHex(0xc4a06a);
      mat.emissive.setHex(0x000000);
      mat.emissiveIntensity = 0;
    }
  }
  for (const [id, mesh] of pipeMeshes) {
    if (!liveP.has(id)) {
      cableGroup.remove(mesh);
      mesh.geometry.dispose();
      pipeMeshes.delete(id);
    }
  }

  while (pulseMeshes.length < state.pulses.length) {
    const m = createWirePulse();
    cableGroup.add(m);
    pulseMeshes.push(m);
  }
  for (let i = 0; i < pulseMeshes.length; i++) {
    const mesh = pulseMeshes[i]!;
    const pulse = state.pulses[i];
    if (!pulse) {
      mesh.visible = false;
      continue;
    }
    const wire = state.wires.find((w) => w.id === pulse.wireId);
    const sa = wire ? state.structures.get(wire.a) : undefined;
    const sb = wire ? state.structures.get(wire.b) : undefined;
    if (!wire || !sa || !sb) {
      mesh.visible = false;
      continue;
    }
    const curve = linkEdgeCurve(state, sa, sb, 8.6, 1.6);
    const t = ((pulse.t % 1) + 1) % 1;
    const p = curve.getPointAt(t);
    mesh.visible = true;
    mesh.position.copy(p);
    const pal = wirePalette(wire.tier);
    const mat = mesh.material as THREE.MeshBasicMaterial;
    if (wire.overloaded || wire.load > 1) mat.color.setHex(0xff6b7a);
    else mat.color.setHex(pal.core);
    const pulseScale = 0.9 + Math.min(1.1, wire.load) * 0.55;
    mesh.scale.set(0.85 * pulseScale, 0.85 * pulseScale, 1.85 * pulseScale);
    const look = t + (pulse.speed >= 0 ? 0.04 : -0.04);
    const t2 = Math.max(0, Math.min(1, look));
    mesh.lookAt(curve.getPointAt(t2));
  }
}

function ensureChevrons(group: THREE.Group, color: number): THREE.Group {
  let pack = group.getObjectByName("chevrons") as THREE.Group | null;
  if (pack) return pack;
  pack = new THREE.Group();
  pack.name = "chevrons";
  for (let i = 0; i < 5; i++) {
    const holder = new THREE.Group();
    const mat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 1,
      depthWrite: false,
    });
    const cone = new THREE.Mesh(new THREE.ConeGeometry(2.7, 6.4, 3), mat);
    cone.rotation.x = Math.PI / 2;
    cone.renderOrder = 6;
    const tail = new THREE.Mesh(new THREE.ConeGeometry(2.15, 5.2, 3), mat);
    tail.rotation.x = Math.PI / 2;
    tail.position.z = 3.1;
    tail.renderOrder = 6;
    holder.add(cone, tail);
    pack.add(holder);
  }
  group.add(pack);
  return pack;
}

function pooledFx<T extends THREE.Object3D>(pool: T[], index: number, create: () => T): T {
  while (pool.length <= index) {
    const obj = create();
    pool.push(obj);
    fxGroup.add(obj);
  }
  const obj = pool[index]!;
  obj.visible = true;
  return obj;
}

function hideFx(pool: THREE.Object3D[], used: number): void {
  for (let i = used; i < pool.length; i++) pool[i]!.visible = false;
}

function placeBeam(mesh: THREE.Mesh, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, radius: number, length: number): void {
  mesh.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  mesh.scale.set(radius, Math.max(1, length), radius);
  mesh.lookAt(x1, y1, z1);
  mesh.rotateX(Math.PI / 2);
}

function syncFx(state: GameState): void {
  beginFlashLights();
  const flashPos = new THREE.Vector3();
  for (const s of state.structures.values()) {
    if (!s.firing) continue;
    const obj = structMeshes.get(s.id);
    const muzzle = obj?.getObjectByName("muzzle");
    if (!muzzle) continue;
    muzzle.getWorldPosition(flashPos);
    useFlashLight(0xfff1c2, 2.6, 30, flashPos.x, flashPos.y, flashPos.z);
  }
  const hqStruct = [...state.structures.values()].find((s) => s.kind === "hq");
  if (hqStruct && hqStruct.flash > 0.14) {
    const hqTile = state.tiles.get(hexKey(0, 0));
    const hqPix = hexToPixel(0, 0);
    const impactH = hqImpactHeight(hqTile?.elevation);
    const punch = Math.min(1, hqStruct.flash / 0.52);
    useFlashLight(0xffb347, 4.8 * punch, 78, hqPix.x, impactH + 6, hqPix.y);
    useFlashLight(0x7af0ff, 3.2 * punch, 62, hqPix.x, impactH + 10, hqPix.y);
    if (!hqShock) {
      hqShock = new THREE.Mesh(
        new THREE.RingGeometry(1, 1.28, 28),
        new THREE.MeshBasicMaterial({
          color: 0xffe7a8,
          transparent: true,
          opacity: 0.72,
          side: THREE.DoubleSide,
          depthWrite: false,
          toneMapped: false,
        }),
      );
      hqShock.rotation.x = -Math.PI / 2;
      fxGroup.add(hqShock);
    }
    const shockR = 10 + (1 - punch) * 18;
    hqShock.visible = true;
    hqShock.scale.setScalar(shockR);
    hqShock.position.set(hqPix.x, impactH + 1.2, hqPix.y);
    (hqShock.material as THREE.MeshBasicMaterial).opacity = 0.72 * punch;
  } else if (hqShock) {
    hqShock.visible = false;
  }
  endFlashLights();

  let shotUsed = 0;
  let beamUsed = 0;
  let glowUsed = 0;
  for (const pr of state.projectiles) {
    const color = pr.color;
    if (pr.kind === "rail" || pr.kind === "arc" || pr.kind === "prism" || (pr.kind === "gauss" && pr.damage <= 0)) {
      const y0 = pr.h ?? flightYAt(state, pr.x, pr.y, state.time);
      const y1 = pr.th ?? flightYAt(state, pr.tx, pr.ty, state.time);
      const line = pooledFx(beamPool, beamUsed, () => {
        const geo = new THREE.BufferGeometry();
        geo.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array(6), 3));
        return new THREE.Line(geo, new THREE.LineBasicMaterial({ transparent: true, opacity: 0.98, toneMapped: false }));
      });
      beamUsed += 1;
      const pos = line.geometry.getAttribute("position") as THREE.BufferAttribute;
      pos.setXYZ(0, pr.x, y0, pr.y);
      pos.setXYZ(1, pr.tx, y1, pr.ty);
      pos.needsUpdate = true;
      (line.material as THREE.LineBasicMaterial).color.set(color);
      const beamLen = Math.max(1, Math.hypot(pr.tx - pr.x, pr.ty - pr.y, y1 - y0));
      const glow = pooledFx(glowPool, glowUsed, () =>
        new THREE.Mesh(
          new THREE.CylinderGeometry(1, 1, 1, 6),
          new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.72, depthWrite: false, toneMapped: false }),
        ),
      );
      glowUsed += 1;
      (glow.material as THREE.MeshBasicMaterial).color.set(color);
      (glow.material as THREE.MeshBasicMaterial).opacity = 0.72;
      placeBeam(glow, pr.x, y0, pr.y, pr.tx, y1, pr.ty, pr.kind === "rail" ? 1.7 : 1.05, beamLen);
      if (pr.kind === "prism" && (pr.arc ?? 0) > 0.4) {
        const thick = pooledFx(glowPool, glowUsed, () =>
          new THREE.Mesh(
            new THREE.CylinderGeometry(1, 1, 1, 6),
            new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.4, depthWrite: false }),
          ),
        );
        glowUsed += 1;
        (thick.material as THREE.MeshBasicMaterial).color.set(color);
        (thick.material as THREE.MeshBasicMaterial).opacity = 0.28 + Math.min(0.4, pr.arc * 0.2);
        placeBeam(thick, pr.x, y0, pr.y, pr.tx, y1, pr.ty, 0.35 + pr.arc * 0.55, beamLen);
      }
    } else {
      const mesh = pooledFx(shotPool, shotUsed, () =>
        new THREE.Mesh(new THREE.SphereGeometry(1, 8, 8), new THREE.MeshBasicMaterial({ toneMapped: false })),
      ) as THREE.Mesh;
      shotUsed += 1;
      const radius = pr.kind === "mortar" || pr.kind === "napalm" ? 3.1 : pr.kind === "missile" ? 2.8 : 2.7;
      mesh.scale.setScalar(radius);
      (mesh.material as THREE.MeshBasicMaterial).color.set(color);
      const y0 = pr.h ?? flightYAt(state, pr.x, pr.y, state.time);
      const y1 = pr.th ?? flightYAt(state, pr.tx, pr.ty, state.time);
      const arcY = pr.kind === "mortar" || pr.kind === "napalm" || pr.kind === "flak" ? y0 + (pr.arc ?? 0) : y0;
      mesh.position.set(pr.x, arcY, pr.y);
      if (pr.kind === "missile" || pr.kind === "pulse" || pr.kind === "gauss" || pr.kind === "cryo") {
        mesh.lookAt(pr.tx, y1, pr.ty);
      }
      if (pr.ox != null && pr.oy != null && pr.oh != null) {
        const trailLen = Math.hypot(pr.x - pr.ox, pr.y - pr.oy, arcY - pr.oh);
        if (trailLen > 2) {
          const trail = pooledFx(glowPool, glowUsed, () =>
            new THREE.Mesh(
              new THREE.CylinderGeometry(1, 0.45, 1, 6),
              new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.82, depthWrite: false, toneMapped: false }),
            ),
          );
          glowUsed += 1;
          (trail.material as THREE.MeshBasicMaterial).color.set(color);
          placeBeam(trail, pr.ox, pr.oh, pr.oy, pr.x, arcY, pr.y, 0.85, trailLen);
        }
      }
    }
  }
  hideFx(shotPool, shotUsed);
  hideFx(beamPool, beamUsed);
  hideFx(glowPool, glowUsed);

  let particleUsed = 0;
  for (const p of state.particles) {
    const mesh = pooledFx(particlePool, particleUsed, () =>
      new THREE.Mesh(
        new THREE.SphereGeometry(1, 6, 6),
        new THREE.MeshBasicMaterial({ transparent: true, side: THREE.DoubleSide }),
      ),
    );
    particleUsed += 1;
    const wantRing = p.kind === "ring";
    if (mesh.userData.ring !== wantRing) {
      mesh.geometry.dispose();
      mesh.geometry = wantRing ? new THREE.RingGeometry(0.6, 1, 16) : new THREE.SphereGeometry(1, 6, 6);
      mesh.userData.ring = wantRing;
    }
    const size = wantRing ? p.size : Math.max(0.6, p.size * 0.35);
    mesh.scale.setScalar(size);
    const mat = mesh.material as THREE.MeshBasicMaterial;
    mat.color.set(p.color);
    mat.opacity = Math.max(0, p.life / p.maxLife);
    const py = p.h != null ? p.h + (p.z ?? 0) * 0.15 : flightYAt(state, p.x, p.y, state.time) - 8 + (p.z ?? 0);
    mesh.position.set(p.x, py, p.y);
    mesh.rotation.x = wantRing ? -Math.PI / 2 : 0;
  }
  hideFx(particlePool, particleUsed);

  let packetUsed = 0;
  for (const pk of state.packets) {
    const mesh = pooledFx(packetPool, packetUsed, () =>
      new THREE.Mesh(
        new THREE.OctahedronGeometry(1),
        new THREE.MeshStandardMaterial({ metalness: 0.2, roughness: 0.35 }),
      ),
    );
    packetUsed += 1;
    mesh.scale.setScalar(pk.refined ? 2.8 : 2.1);
    const mat = mesh.material as THREE.MeshStandardMaterial;
    mat.color.setHex(pk.kind === "crystal" ? 0xd7a6ff : pk.kind === "rare" ? 0x7dffd2 : 0xdfe7f2);
    mat.emissive.setHex(pk.refined ? 0xf59e0b : pk.kind === "crystal" ? 0xa86bff : 0x88ccee);
    mat.emissiveIntensity = pk.refined ? 1.15 : 0.8;
    mesh.position.set(pk.x, 18, pk.y);
  }
  hideFx(packetPool, packetUsed);

  if (state.selectedHex) {
    const tile = state.tiles.get(hexKey(state.selectedHex.q, state.selectedHex.r));
    const p = hexWorld(state.selectedHex.q, state.selectedHex.r, tileElev(tile));
    const selectedStruct = state.selectedStructureId ? state.structures.get(state.selectedStructureId) : undefined;
    const ringColor = selectedStruct ? tierAccent(selectedStruct.tier, selectedStruct.branch) : 0xf4fbff;
    if (!selectRing) {
      selectRing = new THREE.Mesh(
        new THREE.RingGeometry(HEX_SIZE * 0.72, HEX_SIZE * 0.86, 6),
        new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }),
      );
      selectRing.rotation.x = -Math.PI / 2;
      selectRing.rotation.z = Math.PI / 6;
      fxGroup.add(selectRing);
    }
    selectRing.visible = true;
    (selectRing.material as THREE.MeshBasicMaterial).color.setHex(ringColor);
    selectRing.position.set(p.x, p.y + 1.2, p.z);
  } else if (selectRing) {
    selectRing.visible = false;
  }
}

function clearanceFill(tile: Tile, color: number): THREE.Mesh {
  const p = hexToPixel(tile.q, tile.r);
  const mesh = new THREE.Mesh(
    new THREE.CircleGeometry(HEX_SIZE * 0.78, 6),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.62, depthWrite: false, side: THREE.DoubleSide }),
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.rotation.z = Math.PI / 6;
  mesh.position.set(p.x, tile.elevation * 26 + 1.4, p.y);
  return mesh;
}

function hexOutline(tile: Tile, color: number, opacity: number, yOff = 1.6, size = HEX_SIZE * 0.96): THREE.LineLoop {
  const p = hexToPixel(tile.q, tile.r);
  const y = tile.elevation * 26 + yOff;
  const pts = hexCorners(p.x, p.y, size).map((c) => new THREE.Vector3(c.x, y, c.y));
  const geo = new THREE.BufferGeometry().setFromPoints(pts);
  const line = new THREE.LineLoop(
    geo,
    new THREE.LineBasicMaterial({ color, transparent: true, opacity, depthWrite: false }),
  );
  return line;
}

function territoryEdges(state: GameState): THREE.Group {
  const group = new THREE.Group();
  group.name = "territoryPerimeter";
  const core: number[] = [];
  const glow: number[] = [];
  const pushRibbon = (bucket: number[], ax: number, ay: number, az: number, bx: number, by: number, bz: number, half: number) => {
    const dx = bx - ax;
    const dz = bz - az;
    const len = Math.hypot(dx, dz) || 1;
    const px = (-dz / len) * half;
    const pz = (dx / len) * half;
    bucket.push(
      ax - px, ay, az - pz,
      ax + px, ay, az + pz,
      bx + px, by, bz + pz,
      ax - px, ay, az - pz,
      bx + px, by, bz + pz,
      bx - px, by, bz - pz,
    );
  };
  for (const tile of state.tiles.values()) {
    if (!tile.claimed) continue;
    const p = hexToPixel(tile.q, tile.r);
    const y = tile.elevation * 26 + 0.72;
    const corners = hexCorners(p.x, p.y, HEX_SIZE * 0.99);
    const neigh = hexNeighbors(tile);
    for (let i = 0; i < 6; i++) {
      const n = neigh[i]!;
      const nt = state.tiles.get(hexKey(n.q, n.r));
      if (nt?.claimed) continue;
      const np = hexToPixel(n.q, n.r);
      let best = 0;
      let bestD = Infinity;
      for (let c = 0; c < 6; c++) {
        const midX = (corners[c]!.x + corners[(c + 1) % 6]!.x) / 2;
        const midZ = (corners[c]!.y + corners[(c + 1) % 6]!.y) / 2;
        const d = Math.hypot(midX - np.x, midZ - np.y);
        if (d < bestD) {
          bestD = d;
          best = c;
        }
      }
      const a = corners[best]!;
      const b = corners[(best + 1) % 6]!;
      pushRibbon(glow, a.x, y - 0.04, a.y, b.x, y - 0.04, b.y, 1.85);
      pushRibbon(core, a.x, y + 0.06, a.y, b.x, y + 0.06, b.y, 0.78);
    }
  }
  const addMesh = (positions: number[], color: number, opacity: number, order: number) => {
    if (positions.length === 0) return;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    const mesh = new THREE.Mesh(
      geo,
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity,
        depthWrite: false,
        depthTest: true,
        side: THREE.DoubleSide,
        toneMapped: false,
      }),
    );
    mesh.renderOrder = order;
    mesh.frustumCulled = false;
    group.add(mesh);
  };
  addMesh(glow, 0x166534, 0.85, 4);
  addMesh(core, 0x39ff6a, 1, 5);
  return group;
}

function addSelectedPowerFx(state: GameState): void {
  const sid = state.selectedStructureId;
  if (!sid) return;
  const s = state.structures.get(sid);
  if (!s) return;
  const tile = state.tiles.get(hexKey(s.q, s.r));
  const p = hexWorld(s.q, s.r, tileElev(tile));
  const def = getDef(s.kind);

  if (showsPowerBar(s) || s.kind === "capacitor") {
    const fill = Math.max(0.02, Math.min(1, s.powerFill ?? 0));
    const full = fill >= 0.98;
    const shimmer = full ? 0.92 : 0.55 + Math.sin(state.time * 9) * 0.22;
    const color = full ? 0xfbbf24 : 0x22d3ee;
    const arc = cachedObject("power-arc", () => {
      const mesh = new THREE.Mesh(
        new THREE.RingGeometry(HEX_SIZE * 0.58, HEX_SIZE * 0.74, 40, 1, -Math.PI / 2, Math.PI * 2 * fill),
        new THREE.MeshBasicMaterial({
          color,
          transparent: true,
          opacity: shimmer,
          side: THREE.DoubleSide,
          depthWrite: false,
        }),
      );
      mesh.rotation.x = -Math.PI / 2;
      return mesh;
    }) as THREE.Mesh;
    const fillKey = fill.toFixed(2);
    if (arc.userData.fill !== fillKey) {
      arc.geometry.dispose();
      arc.geometry = new THREE.RingGeometry(HEX_SIZE * 0.58, HEX_SIZE * 0.74, 40, 1, -Math.PI / 2, Math.PI * 2 * fill);
      arc.userData.fill = fillKey;
    }
    const arcMat = arc.material as THREE.MeshBasicMaterial;
    arcMat.color.setHex(color);
    arcMat.opacity = shimmer;
    arc.position.set(p.x, p.y + 1.6, p.z);
  }

  if (def.isTurret) {
    const cap = turretCapStatus(state, s);
    if (!cap.backed) {
      const pulse = 0.28 + Math.sin(state.time * 3.4) * 0.1;
      const warn = cachedObject("power-nocap", () => {
        const mesh = new THREE.Mesh(
          new THREE.RingGeometry(HEX_SIZE * 0.78, HEX_SIZE * 1.02, 36),
          new THREE.MeshBasicMaterial({
            color: 0xfb7185,
            transparent: true,
            opacity: pulse,
            side: THREE.DoubleSide,
            depthWrite: false,
          }),
        );
        mesh.rotation.x = -Math.PI / 2;
        return mesh;
      }) as THREE.Mesh;
      const warnMat = warn.material as THREE.MeshBasicMaterial;
      warnMat.color.setHex(0xfb7185);
      warnMat.opacity = pulse;
      warn.position.set(p.x, p.y + 1.9, p.z);
    } else if ((s.specialCharge ?? 0) > 0.02) {
      const ready = (s.specialCharge ?? 0) >= 0.995;
      const pulse = 0.35 + Math.sin(state.time * (ready ? 8.5 : 4.2)) * (ready ? 0.28 : 0.12);
      const aura = cachedObject("power-aura", () => {
        const mesh = new THREE.Mesh(
          new THREE.RingGeometry(HEX_SIZE * 0.78, HEX_SIZE * 1.02, 36),
          new THREE.MeshBasicMaterial({
            color: 0xf59e0b,
            transparent: true,
            opacity: pulse,
            side: THREE.DoubleSide,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          }),
        );
        mesh.rotation.x = -Math.PI / 2;
        return mesh;
      }) as THREE.Mesh;
      const auraMat = aura.material as THREE.MeshBasicMaterial;
      auraMat.color.setHex(ready ? 0xfde68a : 0xf59e0b);
      auraMat.opacity = pulse;
      aura.position.set(p.x, p.y + 1.9, p.z);
    }
  }
}

function hologramize(root: THREE.Object3D, ok: boolean): void {
  const color = ok ? 0x7af0ff : 0xff5d7a;
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh) return;
    mesh.material = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
    });
    mesh.castShadow = false;
    mesh.renderOrder = 4;
  });
  root.scale.setScalar(1.18);
}

function clearOverlay(): void {
  for (const child of [...overlayGroup.children]) {
    if (child === ghostModel) {
      overlayGroup.remove(child);
      continue;
    }
    child.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (mesh.isMesh || (obj as THREE.Line).isLine || (obj as THREE.LineSegments).isLineSegments) {
        (mesh.geometry as THREE.BufferGeometry | undefined)?.dispose();
        const mat = mesh.material;
        if (Array.isArray(mat)) mat.forEach((item) => item.dispose());
        else mat?.dispose();
      }
    });
    overlayGroup.remove(child);
  }
}

function syncOverlay(state: GameState): void {
  beginOverlay();
  const nextTerritory = claimedSignature(state);
  if (!territoryObj || nextTerritory !== territorySig) {
    if (territoryObj) {
      overlayGroup.remove(territoryObj);
      territoryObj.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.isMesh) {
          mesh.geometry.dispose();
          const mat = mesh.material;
          if (Array.isArray(mat)) mat.forEach((item) => item.dispose());
          else mat?.dispose();
        }
      });
    }
    territoryObj = territoryEdges(state);
    territorySig = nextTerritory;
    overlayGroup.add(territoryObj);
  }
  overlayLive.add("territory");
  territoryObj.visible = true;
  addSelectedPowerFx(state);
  addBeltSideGlow(state);

  const pulse = 0.45 + Math.sin(state.time * 4.2) * 0.35;
  const showClaims = true;
  if (showClaims) {
    for (const tile of state.tiles.values()) {
      if (!isClaimable(state, tile) || !isRevealed(tile)) continue;
      cachedOutline(`claim:${tile.q},${tile.r}`, tile, 0xffd36a, 0.35 + pulse * 0.55, 2.1, HEX_SIZE * 0.9);
    }
  }

  if (state.mode === "wire" || state.mode === "pipe") {
    for (const tile of state.tiles.values()) {
      if (!tile.claimed || !tile.visible) continue;
      cachedOutline(`linkgrid:${tile.q},${tile.r}`, tile, 0x7dd3fc, 0.28, 1.8, HEX_SIZE * 0.98);
    }
    const fromId = state.mode === "wire" ? state.wireFromId : state.pipeFromId;
    const from = fromId ? state.structures.get(fromId) : undefined;
    for (const s of state.structures.values()) {
      const tile = state.tiles.get(hexKey(s.q, s.r));
      if (!tile?.visible) continue;
      let ok = true;
      if (fromId && state.mode === "wire") {
        ok = canWire(state, fromId, s.id) === null || canPipe(state, fromId, s.id) === null;
        if (s.id === fromId) ok = true;
      } else if (fromId) {
        ok = canPipe(state, fromId, s.id) === null;
        if (s.id === fromId) ok = true;
      } else {
        ok = true;
      }
      const genFull = state.mode === "wire" && isPowerGenerator(s) && !generatorHasFreeOut(state, s.id);
      if (fromId && !ok) {
        cachedOutline(`linkbad:${tile.q},${tile.r}`, tile, genFull ? 0xf97316 : 0x334155, genFull ? 0.7 : 0.22, 1.6, HEX_SIZE * 0.86);
        continue;
      }
      if (!fromId && genFull) {
        cachedOutline(`linkfull:${tile.q},${tile.r}`, tile, 0xf97316, 0.88, 2.4, HEX_SIZE * 0.9);
        continue;
      }
      const color = s.id === fromId ? 0xfde68a : s.kind === "extractor" ? 0xffb04a : 0x00f0ff;
      cachedOutline(`linkok:${tile.q},${tile.r}`, tile, color, fromId ? 0.98 : 0.72, 2.6, HEX_SIZE * 0.9);
      if (from && s.id !== from.id && ok) {
        const lateral = state.mode === "pipe" ? PIPE_EDGE_LATERAL : 0;
        const lift = state.mode === "pipe" ? 5.1 : 8.6;
        const curve = linkEdgeCurve(state, from, s, lift, state.mode === "pipe" ? 1.1 : 1.6, lateral);
        for (let i = 1; i <= 4; i++) {
          const t = (state.time * 0.55 + i / 5) % 1;
          const p = curve.getPointAt(t);
          const ahead = curve.getPointAt(Math.min(1, t + 0.05));
          const cone = cachedObject(`preview-cone:${s.id}:${i}`, () => {
            const mesh = new THREE.Mesh(
              new THREE.ConeGeometry(1.45, 4.0, 6),
              new THREE.MeshBasicMaterial({ color: 0xfde68a, transparent: true, opacity: 0.98 }),
            );
            return mesh;
          }) as THREE.Mesh;
          cone.position.copy(p);
          cone.lookAt(ahead);
          cone.rotateX(Math.PI / 2);
        }
        const preview = cachedObject(`preview-line:${s.id}`, () => {
          const geo = new THREE.BufferGeometry();
          geo.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array(33 * 3), 3));
          return new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0x7af0ff, transparent: true, opacity: 0.78 }));
        }) as THREE.Line;
        const pts = curve.getPoints(32);
        const attr = preview.geometry.getAttribute("position") as THREE.BufferAttribute;
        for (let pi = 0; pi < pts.length; pi++) {
          const pt = pts[pi]!;
          attr.setXYZ(pi, pt.x, pt.y, pt.z);
        }
        attr.needsUpdate = true;
      }
    }
    if (from) {
      const tile = state.tiles.get(hexKey(from.q, from.r));
      if (tile) {
        const pos = hexWorld(from.q, from.r, tileElev(tile));
        const pulse = 0.55 + Math.sin(state.time * 6.4) * 0.35;
        const ring = cachedObject("link-from-ring", () => {
          const mesh = new THREE.Mesh(
            new THREE.RingGeometry(HEX_SIZE * 0.7, HEX_SIZE * 0.98, 6),
            new THREE.MeshBasicMaterial({
              color: 0xfde68a,
              transparent: true,
              opacity: pulse,
              depthWrite: false,
              side: THREE.DoubleSide,
            }),
          );
          mesh.rotation.x = -Math.PI / 2;
          mesh.rotation.z = Math.PI / 6;
          return mesh;
        }) as THREE.Mesh;
        (ring.material as THREE.MeshBasicMaterial).opacity = pulse;
        ring.position.set(pos.x, pos.y + 3.2, pos.z);
        const beacon = cachedObject("link-from-beacon", () =>
          new THREE.Mesh(
            new THREE.CylinderGeometry(0.7, 1.8, 18, 8, 1, true),
            new THREE.MeshBasicMaterial({
              color: 0xfde68a,
              transparent: true,
              opacity: 0.4,
              blending: THREE.AdditiveBlending,
              depthWrite: false,
              side: THREE.DoubleSide,
            }),
          ),
        ) as THREE.Mesh;
        (beacon.material as THREE.MeshBasicMaterial).opacity = 0.34 + pulse * 0.2;
        beacon.position.set(pos.x, pos.y + 14, pos.z);
      }
    }
  }

  if (state.mode === "build" && state.buildKind) {
    const generator = isGeneratorKind(state.buildKind);
    for (const tile of state.tiles.values()) {
      if (!tile.visible) continue;
      if (canPlace(state, state.buildKind, tile) !== null) continue;
      const glow = 0.72 + Math.sin(state.time * 5.2 + tile.q) * 0.18;
      const score = generator ? generatorScore(state, state.buildKind, tile) : 0.5;
      const color = generator ? spectrumHex(score) : 0x7af0ff;
      cachedOutline(`build:${tile.q},${tile.r}`, tile, color, 0.98, 2.4, HEX_SIZE * 0.94);
      const tint = hexWorld(tile.q, tile.r, tileElev(tile));
      const lift = generator ? 4.2 : 2.6;
      const ring = cachedObject(`build-ring:${tile.q},${tile.r}`, () => {
        const mesh = new THREE.Mesh(
          new THREE.RingGeometry(HEX_SIZE * 0.74, HEX_SIZE * 0.96, 6),
          new THREE.MeshBasicMaterial({
            color,
            transparent: true,
            opacity: glow,
            depthWrite: false,
            side: THREE.DoubleSide,
          }),
        );
        mesh.rotation.x = -Math.PI / 2;
        mesh.rotation.z = Math.PI / 6;
        return mesh;
      }) as THREE.Mesh;
      const ringMat = ring.material as THREE.MeshBasicMaterial;
      ringMat.color.setHex(color);
      ringMat.opacity = glow;
      ring.position.set(tint.x, tint.y + lift, tint.z);
      const pad = cachedObject(`build-pad:${tile.q},${tile.r}`, () => {
        const mesh = new THREE.Mesh(
          new THREE.CircleGeometry(HEX_SIZE * 0.72, 6),
          new THREE.MeshBasicMaterial({
            color,
            transparent: true,
            opacity: 0.4,
            depthWrite: false,
            side: THREE.DoubleSide,
          }),
        );
        mesh.rotation.x = -Math.PI / 2;
        mesh.rotation.z = Math.PI / 6;
        return mesh;
      }) as THREE.Mesh;
      const padMat = pad.material as THREE.MeshBasicMaterial;
      padMat.color.setHex(color);
      padMat.opacity = generator ? 0.42 + score * 0.28 : 0.28 + glow * 0.12;
      pad.position.set(tint.x, tint.y + lift - 0.25, tint.z);
    }
  }

  addWindStreaks(state);

  addSolarBeams(state);
  addClearancePreview(state);

  const pending = state.pendingBuildHex ?? state.hoverHex;
  if (state.mode === "build" && state.buildKind && pending) {
    const tile = state.tiles.get(hexKey(pending.q, pending.r));
    const ok = tile && tile.visible && canPlace(state, state.buildKind, pending) === null;
    if (tile && ok) {
      cachedOutline(`pending:${tile.q},${tile.r}`, tile, 0xfde68a, 0.98, 2.4, HEX_SIZE * 0.96);
      const beltPorts = isBeltKind(state.buildKind) ? previewBeltPorts(state, pending, state.buildKind) : { inn: 3, inn2: 4, out: 0 };
      const key = `${state.buildKind}:${beltPorts.inn ?? "-"}:${beltPorts.inn2 ?? "-"}:${beltPorts.out ?? "-"}`;
      if (!ghostModel || ghostKey !== key) {
        if (ghostModel) overlayGroup.remove(ghostModel);
        ghostModel = createStructureModel(state.buildKind, 0, null, null, true, beltPorts);
        ghostKey = key;
        hologramize(ghostModel, true);
      }
      const pos = hexWorld(tile.q, tile.r, tileElev(tile));
      ghostModel.position.set(pos.x, pos.y + 2.4 + Math.sin(state.time * 2.4) * 0.8, pos.z);
      overlayGroup.add(ghostModel);
      const beam = cachedObject("pending-beam", () =>
        new THREE.Mesh(
          new THREE.CylinderGeometry(1.1, 3.4, 22, 10, 1, true),
          new THREE.MeshBasicMaterial({
            color: 0x7af0ff,
            transparent: true,
            opacity: 0.28,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            side: THREE.DoubleSide,
          }),
        ),
      ) as THREE.Mesh;
      beam.position.set(pos.x, pos.y + 14, pos.z);
      const def = getDef(state.buildKind);
      const range = def.isTurret ? def.attackRange : def.wireRange;
      if (range > 0) {
        const ring = cachedObject("pending-range", () => {
          const mesh = new THREE.Mesh(
            new THREE.RingGeometry(1, 1.08, 48),
            new THREE.MeshBasicMaterial({
              color: 0x5ef0ff,
              transparent: true,
              opacity: 0.45,
              side: THREE.DoubleSide,
              depthWrite: false,
            }),
          );
          mesh.rotation.x = -Math.PI / 2;
          return mesh;
        }) as THREE.Mesh;
        ring.scale.setScalar(range * HEX_SIZE * 1.55);
        ring.position.set(pos.x, pos.y + 1.4, pos.z);
      }
    }
  } else if (ghostModel) {
    overlayGroup.remove(ghostModel);
    ghostModel = null;
    ghostKey = "";
  }
  endOverlay();
}

function addBeltSideGlow(state: GameState): void {
  if (state.mode !== "inspect" || !state.selectedStructureId) return;
  const belt = state.structures.get(state.selectedStructureId);
  if (!belt || !isBeltKind(belt.kind)) return;
  const tile = state.tiles.get(hexKey(belt.q, belt.r));
  if (!tile) return;
  const p = hexToPixel(belt.q, belt.r);
  const y = tile.elevation * 26 + 5.2;
  const corners = hexCorners(p.x, p.y, HEX_SIZE * 1.06);
  const pulse = 0.62 + Math.sin(state.time * 6.2) * 0.32;
  for (let dir = 0; dir < 6; dir++) {
    const edge = hexEdgeIndex(dir);
    const a = corners[edge]!;
    const b = corners[(edge + 1) % 6]!;
    const mx = (a.x + b.x) / 2;
    const mz = (a.y + b.y) / 2;
    const dx = b.x - a.x;
    const dz = b.y - a.y;
    const len = Math.hypot(dx, dz) || 1;
    const input = belt.beltIn === dir || belt.beltIn2 === dir;
    const output = belt.beltOut === dir;
    const color = input ? 0x34d399 : output ? 0xfbbf24 : 0x7af0ff;
    const bar = cachedObject(`belt-side:${belt.id}:${dir}`, () => {
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(1, 1.6, 1),
        new THREE.MeshBasicMaterial({
          color,
          transparent: true,
          opacity: 0.96,
          depthWrite: false,
          depthTest: false,
          blending: THREE.AdditiveBlending,
        }),
      );
      mesh.renderOrder = 8;
      return mesh;
    }) as THREE.Mesh;
    const mat = bar.material as THREE.MeshBasicMaterial;
    mat.color.setHex(color);
    mat.opacity = input || output ? 0.98 : 0.55 + pulse * 0.42;
    bar.position.set(mx, y, mz);
    bar.rotation.set(0, Math.atan2(dx, dz), 0);
    bar.scale.set(input || output ? 4.2 : 3.4, 1.15 + pulse * 0.25, len * 0.98);
  }
}

function addSolarBeams(state: GameState): void {
  for (const s of state.structures.values()) {
    if (s.kind !== "solarArray" || s.mega !== "wing") continue;
    const core = hexNeighbors(s)
      .map((n) => {
        const tile = state.tiles.get(hexKey(n.q, n.r));
        return tile?.structureId ? state.structures.get(tile.structureId) : undefined;
      })
      .find((other) => other?.kind === "solarArray" && other.mega === "core");
    if (!core) continue;
    const a = structureTop(state, s);
    const b = structureTop(state, core);
    const beam = cachedObject(`solar:${s.id}`, () => {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array(6), 3));
      return new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0xfde68a, transparent: true, opacity: 0.6 }));
    }) as THREE.Line;
    const attr = beam.geometry.getAttribute("position") as THREE.BufferAttribute;
    attr.setXYZ(0, a.x, a.y, a.z);
    attr.setXYZ(1, b.x, b.y, b.z);
    attr.needsUpdate = true;
    (beam.material as THREE.LineBasicMaterial).opacity = 0.55 + Math.sin(state.time * 4) * 0.12;
  }
}

function addClearancePreview(state: GameState): void {
  const kind = state.buildKind;
  const hex = state.pendingBuildHex ?? state.hoverHex;
  if (state.mode === "build" && kind && needsClearance(kind) && hex) {
    const blocked = fusionClearanceBlocked(state, hex);
    for (const n of hexNeighbors(hex)) {
      const tile = state.tiles.get(hexKey(n.q, n.r));
      if (!tile) continue;
      const occupied = Boolean(tile.structureId);
      cachedOutline(`clear-a:${tile.q},${tile.r}`, tile, occupied || blocked ? 0xfb7185 : 0x4ade80, 1, 2.8, HEX_SIZE * 0.96);
      cachedOutline(`clear-b:${tile.q},${tile.r}`, tile, occupied || blocked ? 0xf43f5e : 0x86efac, 0.9, 3.4, HEX_SIZE * 0.82);
      const fill = cachedObject(`clear-fill:${tile.q},${tile.r}`, () => clearanceFill(tile, occupied || blocked ? 0xf43f5e : 0x22c55e)) as THREE.Mesh;
      (fill.material as THREE.MeshBasicMaterial).color.setHex(occupied || blocked ? 0xf43f5e : 0x22c55e);
    }
  }
  for (const s of state.structures.values()) {
    if (s.kind !== "fusion" && s.kind !== "nuclear") continue;
    for (const n of hexNeighbors(s)) {
      const tile = state.tiles.get(hexKey(n.q, n.r));
      if (!tile?.visible) continue;
      if (state.mode === "build" && state.buildKind && !inFusionClearance(state, n) && canPlace(state, state.buildKind, n) === null) continue;
      cachedOutline(`reactor:${tile.q},${tile.r}`, tile, 0xfb7185, 0.28, 1.8, HEX_SIZE * 0.88);
    }
  }
}

function addWindStreaks(state: GameState): void {
  const wind = prevailingWind(state.seed);
  const dir = HEX_DIRS[wind]!;
  const from = hexToPixel(0, 0);
  const to = hexToPixel(dir.q, dir.r);
  const dx = to.x - from.x;
  const dz = to.y - from.y;
  const len = Math.hypot(dx, dz) || 1;
  const ux = dx / len;
  const uz = dz / len;
  const showAll = state.buildKind === "windTurbine" && state.mode === "build";
  for (const tile of state.tiles.values()) {
    if (!tile.visible && !tile.explored) continue;
    const tunnel = isWindTunnel(state, tile);
    if (!tunnel && !(showAll && generatorScore(state, "windTurbine", tile) >= 0.82)) continue;
    const pos = hexWorld(tile.q, tile.r, tileElev(tile));
    for (let i = 0; i < (tunnel ? 4 : 3); i++) {
      const drift = ((state.time * (tunnel ? 22 : 14) + i * 6 + tile.q * 3) % 26) - 13;
      const streak = cachedObject(`wind:${tile.q},${tile.r}:${i}`, () =>
        new THREE.Mesh(
          new THREE.BoxGeometry(tunnel ? 11 : 7.2, tunnel ? 0.42 : 0.28, tunnel ? 0.42 : 0.28),
          new THREE.MeshBasicMaterial({
            color: 0xf0f9ff,
            transparent: true,
            opacity: tunnel ? 0.82 : 0.48,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          }),
        ),
      ) as THREE.Mesh;
      streak.position.set(pos.x + ux * drift, pos.y + 8.4 + i * 1.35, pos.z + uz * drift);
      streak.rotation.y = Math.atan2(-uz, ux);
    }
  }
}

function updateCamera(state: GameState, cam: Camera, w: number, h: number): void {
  if (!handle) return;
  if (!Number.isFinite(cam.zoomTarget)) cam.zoomTarget = cam.zoom;
  cam.zoom += (cam.zoomTarget - cam.zoom) * 0.18;
  shakeAmp = Math.max(shakeAmp * 0.86, state.shake);
  const shakeX = shakeAmp ? (Math.random() - 0.5) * shakeAmp * 1.8 : 0;
  const shakeY = shakeAmp ? (Math.random() - 0.5) * shakeAmp * 1.2 : 0;
  const dist = 720 / Math.max(ZOOM_MIN, cam.zoom);
  const tilt = cam.tilt;
  handle.camera.position.set(
    cam.x + shakeX,
    90 + dist * Math.sin(tilt),
    cam.y + dist * Math.cos(tilt) + shakeY,
  );
  handle.camera.lookAt(cam.x, 8, cam.y);
  handle.camera.aspect = w / Math.max(1, h);
  handle.camera.updateProjectionMatrix();
}

export function render(canvas: HTMLCanvasElement, state: GameState, cam: Camera): void {
  const hnd = ensure(canvas);
  const landmarkSig = [...state.tiles.values()].map((t) => t.landmark).join("");
  if (state.seed !== lastSeed || hexMeshes.size !== state.tiles.size || landmarkSig !== lastLandmarkSig) {
    rebuildTerrain(state);
    lastLandmarkSig = landmarkSig;
  }
  applyFogOfWar(state);
  if (decorSignature(state) !== decorBatchSig) batchStaticDecor(state);
  for (const obj of decor.values()) {
    if (obj.visible) animateModel(obj, state.time, 0.016);
  }
  syncStructures(state);
  syncEnemies(state);
  syncDrops(state);
  syncCables(state);
  syncFx(state);
  syncOverlay(state);
  updateCamera(state, cam, canvas.clientWidth, canvas.clientHeight);
  hnd.renderer.render(hnd.scene, hnd.camera);
}

export interface OverlayBadge {
  id: string;
  x: number;
  y: number;
  kind: "resource" | "claim" | "build" | "overcharge";
  label: string;
  sub: string;
  ok: boolean;
  icon?: string;
  costIron?: number;
  costCrystal?: number;
}

export function worldToScreen(
  canvas: HTMLCanvasElement,
  x: number,
  y: number,
  z: number,
): { x: number; y: number; visible: boolean } | null {
  if (!handle) return null;
  const v = new THREE.Vector3(x, y, z);
  v.project(handle.camera);
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  return {
    x: (v.x * 0.5 + 0.5) * w,
    y: (-v.y * 0.5 + 0.5) * h,
    visible: v.z < 1 && v.x >= -1.2 && v.x <= 1.2 && v.y >= -1.2 && v.y <= 1.2,
  };
}

export function collectOverlays(canvas: HTMLCanvasElement, state: GameState, _cam: Camera): OverlayBadge[] {
  const out: OverlayBadge[] = [];
  const target = state.pendingBuildHex ?? state.hoverHex;
  if (state.mode === "build" && state.buildKind && target) {
    const tile = state.tiles.get(hexKey(target.q, target.r));
    if (tile && isRevealed(tile) && canPlace(state, state.buildKind, target) === null) {
      const def = getDef(state.buildKind);
      const why = canPlace(state, state.buildKind, target);
      const p = hexToPixel(tile.q, tile.r);
      const scr = worldToScreen(canvas, p.x, tile.elevation * 26 + 22, p.y);
      if (scr?.visible) {
        out.push({
          id: "build",
          x: scr.x,
          y: scr.y,
          kind: "build",
          label: why === "Hex is unclaimed" ? "Unclaimed" : def.short,
          sub: "",
          ok: why === null,
          icon: state.buildKind,
          costIron: why === "Hex is unclaimed" ? undefined : def.costIron,
          costCrystal: why === "Hex is unclaimed" ? undefined : def.costCrystal,
        });
      }
    }
  }
  const selected = state.selectedStructureId ? state.structures.get(state.selectedStructureId) : undefined;
  if (selected && getDef(selected.kind).isTurret && state.mode === "inspect") {
    const tile = state.tiles.get(hexKey(selected.q, selected.r));
    if (tile && isRevealed(tile)) {
      const cap = turretCapStatus(state, selected);
      const p = hexToPixel(tile.q, tile.r);
      const scr = worldToScreen(canvas, p.x, tile.elevation * 26 + 28, p.y);
      if (scr?.visible) {
        out.push({
          id: "overcharge",
          x: scr.x,
          y: scr.y,
          kind: "overcharge",
          label: cap.backed ? "Overcharge · Cap backed" : "Overcharge · Need Cap",
          sub: "",
          ok: cap.backed,
          icon: cap.backed ? "capacitor" : selected.kind,
        });
      }
    }
  }
  return out;
}

export function pickPipe(
  canvas: HTMLCanvasElement,
  clientX: number,
  clientY: number,
): { pipeId: string; end: "a" | "b"; dist: number } | null {
  if (!handle) return null;
  const rect = canvas.getBoundingClientRect();
  pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointer, handle.camera);
  const tubes: THREE.Object3D[] = [];
  for (const mesh of pipeMeshes.values()) {
    const hit = mesh.getObjectByName("hit");
    if (hit) tubes.push(hit);
  }
  const hits = raycaster.intersectObjects(tubes, false);
  const pipeId = hits[0]?.object.userData.pipeId as string | undefined;
  if (!pipeId) return null;
  const pt = hits[0]!.point;
  return { pipeId, end: pt.x + pt.z >= 0 ? "b" : "a", dist: hits[0]!.distance };
}

export function pickWire(
  canvas: HTMLCanvasElement,
  clientX: number,
  clientY: number,
): { wireId: string; end: "a" | "b"; dist: number } | null {
  if (!handle) return null;
  const rect = canvas.getBoundingClientRect();
  pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointer, handle.camera);
  const tubes: THREE.Object3D[] = [];
  for (const group of wireMeshes.values()) {
    const hit = group.getObjectByName("hit");
    if (hit) tubes.push(hit);
  }
  const hits = raycaster.intersectObjects(tubes, false);
  const wireId = hits[0]?.object.userData.wireId as string | undefined;
  if (!wireId) return null;
  const pt = hits[0]!.point;
  return { wireId, end: pt.x + pt.z >= 0 ? "b" : "a", dist: hits[0]!.distance };
}

export function pickHex(
  canvas: HTMLCanvasElement,
  clientX: number,
  clientY: number,
  _cam: Camera,
): { q: number; r: number } | null {
  if (!handle) return null;
  const rect = canvas.getBoundingClientRect();
  pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointer, handle.camera);
  const hits = raycaster.intersectObjects([...tileInstances.values()], false);
  const hit = hits[0];
  if (hit && hit.instanceId != null) {
    const hexes = hit.object.userData.hexes as { q: number; r: number }[] | undefined;
    const hex = hexes?.[hit.instanceId];
    if (hex) return hex;
  }
  const pt = new THREE.Vector3();
  if (raycaster.ray.intersectPlane(groundPlane, pt)) {
    let best: { q: number; r: number } | null = null;
    let bestD = HEX_SIZE * 1.2;
    for (const mesh of hexMeshes.values()) {
      const d = Math.hypot(mesh.position.x - pt.x, mesh.position.z - pt.z);
      if (d < bestD) {
        bestD = d;
        best = mesh.userData.hex;
      }
    }
    return best;
  }
  return null;
}

export function structureModelInfo(id: string): { key: string; barrels: string[]; nodes: string[] } | null {
  const obj = structMeshes.get(id);
  if (!obj) return null;
  const barrels: string[] = [];
  const nodes: string[] = [];
  obj.traverse((child) => {
    if (!child.name) return;
    nodes.push(child.name);
    if (child.name === "barrel" || child.name.startsWith("barrel")) barrels.push(child.name);
  });
  return { key: String(obj.userData.key ?? ""), barrels, nodes };
}

export function screenToWorld(
  canvas: HTMLCanvasElement,
  clientX: number,
  clientY: number,
): { x: number; y: number } | null {
  if (!handle) return null;
  const rect = canvas.getBoundingClientRect();
  pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointer, handle.camera);
  const pt = new THREE.Vector3();
  if (!raycaster.ray.intersectPlane(groundPlane, pt)) return null;
  return { x: pt.x, y: pt.z };
}
