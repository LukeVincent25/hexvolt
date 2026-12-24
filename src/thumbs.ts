import * as THREE from "three";
import { createStructureModel } from "./models3d";
import type { StructureKind, WireTier } from "./types";

export type ThumbKey = StructureKind | `wire${WireTier}` | "pipe" | `${StructureKind}:a` | `${StructureKind}:b`;

const cache = new Map<string, string>();
const listeners = new Set<() => void>();
let warming = false;
let warmed = false;

const STRUCTURES: StructureKind[] = [
  "hq",
  "waterMill",
  "windTurbine",
  "solarArray",
  "fusion",
  "geothermal",
  "tidal",
  "nuclear",
  "pylon",
  "capacitor",
  "transformer",
  "extractor",
  "relay",
  "radar",
  "refinery",
  "beacon",
  "pulse",
  "tesla",
  "railgun",
  "mortar",
  "cryo",
  "prism",
  "emp",
  "flak",
  "missile",
  "conveyor",
  "merger",
];

const PATH_KINDS: StructureKind[] = ["pulse", "tesla", "railgun", "mortar", "cryo", "prism", "emp", "flak", "missile"];

const WIRE_COLOR: Record<WireTier, number> = {
  1: 0xf59e0b,
  2: 0x38bdf8,
  3: 0xc084fc,
};

function cableThumb(color: number, radius: number): THREE.Group {
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-9, 1.1, 0.2),
    new THREE.Vector3(-3.4, 3.4, 2.2),
    new THREE.Vector3(2.8, 2.1, -1.6),
    new THREE.Vector3(9, 1.3, 0.4),
  ]);
  const group = new THREE.Group();
  const core = new THREE.Mesh(
    new THREE.TubeGeometry(curve, 28, radius, 8, false),
    new THREE.MeshStandardMaterial({
      color,
      metalness: 0.72,
      roughness: 0.26,
      emissive: color,
      emissiveIntensity: 0.42,
    }),
  );
  const halo = new THREE.Mesh(
    new THREE.TubeGeometry(curve, 24, radius * 2.1, 8, false),
    new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
    }),
  );
  group.add(halo, core);
  return group;
}

function pipeThumb(): THREE.Group {
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-8.5, 1.4, 0),
    new THREE.Vector3(-2.2, 2.6, 1.8),
    new THREE.Vector3(3.4, 1.8, -1.2),
    new THREE.Vector3(8.5, 1.5, 0.2),
  ]);
  const group = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.TubeGeometry(curve, 26, 1.15, 10, false),
    new THREE.MeshStandardMaterial({
      color: 0x34d399,
      metalness: 0.55,
      roughness: 0.32,
      emissive: 0x059669,
      emissiveIntensity: 0.28,
    }),
  );
  const collar = new THREE.Mesh(
    new THREE.TorusGeometry(1.45, 0.28, 8, 16),
    new THREE.MeshStandardMaterial({
      color: 0xa7f3d0,
      metalness: 0.7,
      roughness: 0.22,
      emissive: 0x34d399,
      emissiveIntensity: 0.3,
    }),
  );
  collar.rotation.y = Math.PI / 2;
  collar.position.set(-8.5, 1.4, 0);
  group.add(body, collar);
  return group;
}

function isolateThumbGeometry(root: THREE.Object3D): void {
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh || !mesh.geometry) return;
    mesh.geometry = mesh.geometry.clone();
  });
}

function makeModel(key: ThumbKey): { root: THREE.Group; disposeGeo: boolean } {
  if (key === "pipe") return { root: pipeThumb(), disposeGeo: true };
  if (key === "wire1" || key === "wire2" || key === "wire3") {
    const tier = Number(key.slice(-1)) as WireTier;
    return { root: cableThumb(WIRE_COLOR[tier], tier === 3 ? 0.72 : tier === 2 ? 0.58 : 0.46), disposeGeo: true };
  }
  if (key.endsWith(":a") || key.endsWith(":b")) {
    const kind = key.slice(0, -2) as StructureKind;
    const branch = key.endsWith(":a") ? "a" : "b";
    const root = createStructureModel(kind, 1, branch, null, false);
    for (const child of root.children) {
      if (child.name !== "head") child.visible = false;
    }
    isolateThumbGeometry(root);
    return { root, disposeGeo: true };
  }
  const root = createStructureModel(key as StructureKind, 0, null, null, false);
  isolateThumbGeometry(root);
  return { root, disposeGeo: true };
}

function disposeRoot(root: THREE.Object3D, disposeGeo: boolean): void {
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh) return;
    if (disposeGeo) mesh.geometry.dispose();
    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    for (const mat of mats) mat.dispose();
  });
}

function visibleBounds(root: THREE.Object3D): THREE.Box3 {
  const box = new THREE.Box3();
  root.updateWorldMatrix(true, true);
  root.traverse((obj) => {
    let node: THREE.Object3D | null = obj;
    while (node) {
      if (!node.visible) return;
      node = node.parent;
    }
    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh || !mesh.geometry) return;
    if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
    const local = mesh.geometry.boundingBox;
    if (!local) return;
    box.union(local.clone().applyMatrix4(mesh.matrixWorld));
  });
  if (box.isEmpty()) box.setFromObject(root);
  return box;
}

function fitCamera(camera: THREE.PerspectiveCamera, root: THREE.Object3D, pathThumb = false): void {
  const box = pathThumb ? visibleBounds(root) : new THREE.Box3().setFromObject(root);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  root.position.sub(center);
  root.position.y += size.y * 0.08;
  const radius = Math.max(size.x, size.y, size.z, 1) * (pathThumb ? 0.52 : 0.58);
  const dist = radius / Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5));
  if (pathThumb) camera.position.set(dist * 0.92, dist * 0.42, dist * 0.55);
  else camera.position.set(dist * 0.78, dist * 0.62, dist * 0.78);
  camera.near = Math.max(0.1, dist / 40);
  camera.far = dist * 8;
  camera.lookAt(0, size.y * 0.04, 0);
  camera.updateProjectionMatrix();
}

function renderThumb(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera,
  key: ThumbKey,
): string | null {
  const { root, disposeGeo } = makeModel(key);
  scene.add(root);
  fitCamera(camera, root, key.endsWith(":a") || key.endsWith(":b"));
  renderer.render(scene, camera);
  const url = renderer.domElement.toDataURL("image/png");
  scene.remove(root);
  disposeRoot(root, disposeGeo);
  return url.startsWith("data:image/png") ? url : null;
}

function notify(): void {
  for (const listener of listeners) listener();
}

export function thumbUrl(key: string): string | null {
  return cache.get(key) ?? null;
}

export function onThumbsReady(listener: () => void): void {
  listeners.add(listener);
  if (warmed) listener();
}

export function warmThumbs(): void {
  if (warming || warmed) return;
  warming = true;
  const keys: ThumbKey[] = [
    ...STRUCTURES,
    ...PATH_KINDS.flatMap((kind) => [`${kind}:a`, `${kind}:b`] as ThumbKey[]),
    "wire1",
    "wire2",
    "wire3",
    "pipe",
  ];
  let renderer: THREE.WebGLRenderer | null = null;
  try {
    renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      preserveDrawingBuffer: true,
      powerPreference: "low-power",
    });
  } catch {
    warming = false;
    return;
  }
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(1);
  renderer.setSize(160, 160, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.48;

  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight(0xf2fbff, 0x243044, 1.55));
  const keyLight = new THREE.DirectionalLight(0xffffff, 2.15);
  keyLight.position.set(8, 14, 10);
  scene.add(keyLight);
  const fill = new THREE.DirectionalLight(0xfff1c2, 0.85);
  fill.position.set(4, 3, 12);
  scene.add(fill);
  const rim = new THREE.DirectionalLight(0x67e8f9, 1.05);
  rim.position.set(-10, 6, -8);
  scene.add(rim);
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 240);

  let index = 0;
  const step = () => {
    if (!renderer) return;
    const key = keys[index];
    if (!key) {
      renderer.dispose();
      warmed = true;
      warming = false;
      notify();
      return;
    }
    try {
      const url = renderThumb(renderer, scene, camera, key);
      if (url) cache.set(key, url);
    } catch {
      /* keep SVG fallback for this key */
    }
    index += 1;
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
