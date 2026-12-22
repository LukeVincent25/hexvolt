/** Barrel-tip lookup filled by the renderer so combat can spawn shots without a circular import. */

export interface MuzzlePose {
  x: number;
  y: number;
  z: number;
}

type MuzzleReader = (id: string) => MuzzlePose | null;

let reader: MuzzleReader = () => null;

export function bindMuzzleReader(next: MuzzleReader): void {
  reader = next;
}

export function muzzleWorld(id: string): MuzzlePose | null {
  return reader(id);
}
