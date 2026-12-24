# HexVolt

Mobile-first hex-tile power-grid tower defense. Play in iPhone Safari or add it to the Home Screen.

## Play

```bash
npm install
npm run dev
```

Open the local URL on your phone. Use **New Map** to reroll the seed.

## Loop

1. **Expand** territory out from HQ.
2. Place biome generators. Each plant is rated **150 W** — enough for one firing turret (120 W) plus a Relay Pylon hop. Poor terrain can drop output below that. Baseline output still works off-biome.
3. **Wire** generators, pylons, capacitors, extractors, and turrets. Each generator (including HQ) sends power on **only 1 wire**. Branch through Relay Pylons. Unpowered guns do not fire. Advanced turrets need a Transformer for high voltage.
4. **Convey** extractors back to HQ on full-hex belts so iron and crystal flow into stores. Belts auto-align and curve with the path; tap a side to retune.
5. Watch **Supply / Demand**. If demand wins, the grid brownouts and fire-rate drops.
6. Send waves and hold the HQ.

Hold-drag a wire or pipe to reroute it, or drag off a node to disconnect.

## Scripts

- `npm run dev` — local server on port 4173
- `npm run build` — typecheck and production bundle
- `npm run preview` — serve the production build
