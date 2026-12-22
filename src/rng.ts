/** Mulberry32 seeded PRNG. */
export function mulberry32(seed: number): () => number {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

export function hash2(q: number, r: number, seed: number): number {
  let h = seed | 0;
  h = Math.imul(h ^ (q * 374761393), 668265263);
  h = Math.imul(h ^ (r * 1274126177), 2246822519);
  h ^= h >>> 13;
  return (h >>> 0) / 4294967296;
}

export function valueNoise(q: number, r: number, seed: number): number {
  const x = q * 0.55 + r * 0.28;
  const y = r * 0.62;
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const fx = x - x0;
  const fy = y - y0;
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  const n00 = hash2(x0, y0, seed);
  const n10 = hash2(x0 + 1, y0, seed);
  const n01 = hash2(x0, y0 + 1, seed);
  const n11 = hash2(x0 + 1, y0 + 1, seed);
  const nx0 = n00 + (n10 - n00) * sx;
  const nx1 = n01 + (n11 - n01) * sx;
  return nx0 + (nx1 - nx0) * sy;
}

export function fbm(q: number, r: number, seed: number): number {
  return (
    valueNoise(q, r, seed) * 0.55 +
    valueNoise(q * 2.1, r * 2.1, seed + 19) * 0.3 +
    valueNoise(q * 4.3, r * 4.3, seed + 47) * 0.15
  );
}

export function pick<T>(rng: () => number, arr: T[]): T {
  return arr[Math.floor(rng() * arr.length)]!;
}

export function shuffle<T>(rng: () => number, arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = a[i]!;
    a[i] = a[j]!;
    a[j] = tmp;
  }
  return a;
}
