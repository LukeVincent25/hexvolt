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
2. Place biome generators: Water Mill on streams (450 W), Wind on plains (500 W), Solar on desert (650 W). Baseline output still works off-biome.
3. **Wire** generators, pylons, capacitors, extractors, and turrets. Unpowered guns do not fire.
4. **Convey** extractors back to HQ on full-hex belts so iron and crystal flow into stores. Belts auto-align and curve with the path; tap a side to retune.
5. Watch **Supply / Demand**. If demand wins, the grid brownouts and fire-rate drops.
6. Send waves and hold the HQ.

Hold-drag a wire or pipe to reroute it, or drag off a node to disconnect.

## Scripts

- `npm run dev` — local server on port 4173
- `npm run build` — typecheck and production bundle
- `npm run preview` — serve the production build
