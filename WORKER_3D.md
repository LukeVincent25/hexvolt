# HexVolt 3D overhaul worker rules

Repo: `/agent/repos/tmp-9d22d3c6e82d03a4`
Branch: `cursor/hexvolt-power-grid-td-a5ed`

## Hard rules
- ONLY create/edit the files listed in your assignment.
- Do not git commit, push, or change branches.
- `src/types.ts` is already updated. Read it. Do not edit it.
- Keep existing export names unless your brief adds new ones.
- TypeScript strict. Three.js is installed.

## New shared facts
- Biomes: plains, desert, stream, hq, ridge (impassable canyon), highland (windy plateau).
- Resources: iron (Alloy, near HQ), crystal, rare (deep).
- Enemies add `boss`. Tiles have `elevation` and `impassable`.
- Turrets: pulse, tesla, railgun, mortar, cryo, prism.
- Turret `tier` 0 = L1, 1 = L2, 2 = L3. L3 requires `branch` `"a"` or `"b"`.
- Wire tiers 1/2/3: Copper 600 W, HV 1800 W, Superconductor 5200 W.
- Structures have `branch`, `recoil`, `charge`. Enemies have `recoil`.
- GameState has `rare`, `wireTier`, `pendingBranchId`.
- Camera has `tilt`.

When done, reply with files written, exports, and assumptions.
