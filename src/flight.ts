/** Shared enemy flight height. Kept just above the tallest highland turbine blades. */

/** World units above the local hex surface. Highland T2 blade tips sit near 96. */
export const FLIGHT_CLEARANCE = 120;

export function groundHeight(elevation: number | undefined): number {
  return (elevation ?? 0.25) * 26;
}

export function flightHeight(elevation: number | undefined, time = 0, seed = 0): number {
  return groundHeight(elevation) + FLIGHT_CLEARANCE + Math.sin(time * 3.4 + seed) * 2.4;
}
