/** Shared enemy flight height. Skims just above mid-height terrain and structures. */

/** World units above the local hex surface. Mid-height guns and HQ hull sit well below this. */
export const FLIGHT_CLEARANCE = 56;

/** HQ core/hull impact altitude above the HQ hex surface. */
export const HQ_HULL_CLEARANCE = 22;

export function groundHeight(elevation: number | undefined): number {
  return (elevation ?? 0.25) * 26;
}

export function flightHeight(elevation: number | undefined, time = 0, seed = 0): number {
  return groundHeight(elevation) + FLIGHT_CLEARANCE + Math.sin(time * 3.4 + seed) * 2.4;
}

export function hqImpactHeight(elevation: number | undefined): number {
  return groundHeight(elevation) + HQ_HULL_CLEARANCE;
}

/** Smooth 0..1 ease so a dive drops harder as the enemy closes on the HQ hull. */
export function diveEase(dive: number): number {
  const u = Math.max(0, Math.min(1, dive));
  return u * u * (3 - 2 * u);
}

/** Cruise altitude, interpolating down into the HQ hull while `dive` is active. */
export function diveFlightHeight(
  elevation: number | undefined,
  time: number,
  seed: number,
  dive: number,
  hqElevation?: number,
): number {
  const cruise = flightHeight(elevation, time, seed);
  const k = diveEase(dive);
  if (k <= 0) return cruise;
  const impact = hqImpactHeight(hqElevation ?? elevation);
  return cruise + (impact - cruise) * k;
}
