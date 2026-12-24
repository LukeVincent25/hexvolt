/** Long-press detail copy for environment tiles, labels, and stat chips. */

import {
  generatorScore,
  hydroDrop,
  hydroNarrows,
  isLeeward,
  isSolarShadowed,
  isWindTunnel,
  landmarkLabel,
} from "./terrain";
import type { GameState, Landmark, StructureKind, Tile } from "./types";

export type TerrainTrait =
  | "elev"
  | "biome"
  | "landmark"
  | "resource"
  | "wind"
  | "sun"
  | "river"
  | "vent"
  | "efficiency"
  | "shade"
  | "lee"
  | "tunnel";

export interface TerrainCardCopy {
  title: string;
  badge: string;
  body: string;
  extras: string[];
}

function biomeName(tile: Tile): string {
  if (tile.biome === "plains") return "Plains";
  if (tile.biome === "desert") return "Salt Flats";
  if (tile.biome === "stream") return "River";
  if (tile.biome === "highland") return "Mesa";
  if (tile.biome === "ridge") return "Canyon";
  return "HQ";
}

function elevBand(tile: Tile): string {
  if (tile.elevation >= 1.5) return "high cliff";
  if (tile.elevation >= 1.05) return "raised mesa";
  if (tile.elevation <= 0.12) return "low basin";
  return "rolling ground";
}

function pct(score: number): string {
  return `${Math.round(score * 100)}%`;
}

function scoreLine(state: GameState, tile: Tile, kind: StructureKind, label: string): string {
  return `${label} efficiency on this hex is ${pct(generatorScore(state, kind, tile))}.`;
}

export function terrainTraitCopy(state: GameState, tile: Tile, trait: TerrainTrait): TerrainCardCopy {
  if (trait === "elev") {
    const high = tile.biome === "highland" || tile.elevation >= 0.95;
    return {
      title: "Elevation",
      badge: tile.elevation.toFixed(2),
      body: `This hex sits at elevation ${tile.elevation.toFixed(2)}, ${elevBand(tile)}. Higher ground lifts turret range and damage, and exposed crests feed Wind Turbines. Low basins stay sheltered and usually score poorly for wind and solar.`,
      extras: [
        high ? "High ground: turrets gain +20% range and +15% damage." : "Not high ground: turrets use their base range and damage.",
        "Wind Turbines and Solar Arrays both gain output as elevation rises toward a mesa.",
        "Geothermal Wells and Nuclear Cores prefer highland rock.",
      ],
    };
  }
  if (trait === "biome") {
    const body =
      tile.biome === "stream"
        ? "River hexes carry current. Water Mills and Tidal Arrays only generate here, and rapids or a pinched channel push them to peak output. Most other buildings cannot sit in moving water."
        : tile.biome === "desert"
          ? "Salt Flats are open glare with little shade. Solar Arrays peak here, and Wind Turbines still work but score below an exposed mesa."
          : tile.biome === "highland"
            ? "Mesas are exposed crests. Wind Turbines, Solar Arrays, Geothermal Wells, and Nuclear Cores all score well, and turrets gain high-ground range and damage."
            : tile.biome === "ridge"
              ? "Canyon walls are bare rock. They block wind and sun on neighboring hexes and are usually impassable for building."
              : tile.biome === "hq"
                ? "The HQ hex is the base core. It anchors wires, conveyor deliveries, and the starting claim."
                : "Plains are open grass. Solar Arrays and Wind Turbines run at a steady mid output unless shade, lee, or a thicket cuts them down.";
    return {
      title: biomeName(tile),
      badge: "Biome",
      body,
      extras: [
        scoreLine(state, tile, "windTurbine", "Wind Turbine"),
        scoreLine(state, tile, "solarArray", "Solar Array"),
        tile.biome === "stream" ? scoreLine(state, tile, "waterMill", "Water Mill") : "Water Mills and Tidal Arrays need a river hex.",
      ],
    };
  }
  if (trait === "landmark") {
    return landmarkCopy(tile.landmark);
  }
  if (trait === "resource") {
    const name = tile.resource === "crystal" ? "Crystal vein" : tile.resource === "rare" ? "Rare core" : "Iron deposit";
    const rate = tile.resource === "crystal" ? "0.55 crystal per second" : tile.resource === "rare" ? "0.35 rare cores per second" : "1.6 iron per second";
    return {
      title: name,
      badge: "Deposit",
      body: `An Extractor on this hex mines the deposit at ${rate} once it is powered and belted back to HQ. A nearby Ore Refinery raises that yield. Crystal and rare veins also help Fusion Reactors and Nuclear Cores.`,
      extras: [
        "Extractors must sit on iron, crystal, or rare.",
        "Ore Refineries boost adjacent extractors.",
        "Conveyor belts carry the ore home. Without a configured belt route the mine cannot deliver.",
      ],
    };
  }
  if (trait === "wind" || trait === "tunnel" || trait === "lee") {
    const tunnel = isWindTunnel(state, tile);
    const lee = isLeeward(state, tile);
    return {
      title: tunnel ? "Channeled wind" : lee ? "Sheltered lee" : "Wind",
      badge: pct(generatorScore(state, "windTurbine", tile)),
      body: tunnel
        ? "Canyon walls on opposite sides funnel airflow across this hex. Wind Turbines treat a wind tunnel as a peak site."
        : lee
          ? "A high wall stands upwind, so this hex sits in the lee. Wind Turbines lose most of their output here unless the hex is also a wind tunnel."
          : "Wind output follows exposure. Mesas and open crests keep airflow strong. Rivers, canyon floors, thickets, and crowded walls cut it.",
      extras: [
        scoreLine(state, tile, "windTurbine", "Wind Turbine"),
        "Highland and ridge exposure raise the score.",
        "Dense thickets and sheltered lee drop it sharply.",
      ],
    };
  }
  if (trait === "sun" || trait === "shade") {
    const shade = isSolarShadowed(state, tile);
    return {
      title: shade ? "Cliff shade" : "Sun",
      badge: pct(generatorScore(state, "solarArray", tile)),
      body: shade
        ? "A taller cliff or mesa toward the sun throws this hex into shade. Solar Arrays drop to a fraction of their open-sky output."
        : "Solar output follows open sky. Salt flats, desert glare, and high mesas score highest. Cliff shade, thickets, and canyon walls cut the panels.",
      extras: [
        scoreLine(state, tile, "solarArray", "Solar Array"),
        "Seven linked Solar Arrays fuse into a Mega-Array with a 1.6× core bonus.",
        "Rivers and canyon floors are poor solar sites.",
      ],
    };
  }
  if (trait === "river") {
    const fast = tile.landmark === "rapids" || hydroDrop(state, tile) || hydroNarrows(state, tile);
    return {
      title: fast ? "Rapids" : "River",
      badge: tile.biome === "stream" ? "Current" : "Dry",
      body: fast
        ? "Fast current, a drop, or a pinched channel spins Water Mills and Tidal Arrays at peak output."
        : tile.biome === "stream"
          ? "This reach has moving water. Mills and tidal arrays generate here, and a nearby drop or narrows raises the score."
          : "This hex is dry. Water Mills and Tidal Arrays cannot generate here.",
      extras: [
        tile.biome === "stream" ? scoreLine(state, tile, "waterMill", "Water Mill") : "Place hydro generators on river hexes.",
        tile.biome === "stream" ? scoreLine(state, tile, "tidal", "Tidal Array") : "Tidal Arrays unlock at Base Tier 2.",
        "Fusion Reactors like a neighboring river for cooling.",
      ],
    };
  }
  if (trait === "vent") {
    return {
      title: "Geothermal vent",
      badge: pct(generatorScore(state, "geothermal", tile)),
      body: "Steam fissures and nearby vents feed Geothermal Wells and Fusion Reactors. A well sitting on the vent itself runs at full heat. Highland rock also holds useful ground heat.",
      extras: [
        scoreLine(state, tile, "geothermal", "Geothermal Well"),
        scoreLine(state, tile, "fusion", "Fusion Reactor"),
        "Rivers cool fusion, but a steam plant on open water loses heat.",
      ],
    };
  }
  return {
    title: "Efficiency",
    badge: "Output",
    body: "Efficiency is how well this hex suits the selected generator. The rating scales Watt output up to the 150 W rated cap: a poor site can fall to 40% of base Watts, and a good site reaches full output for one turret.",
    extras: [
      scoreLine(state, tile, "windTurbine", "Wind Turbine"),
      scoreLine(state, tile, "solarArray", "Solar Array"),
      scoreLine(state, tile, "geothermal", "Geothermal Well"),
    ],
  };
}

function landmarkCopy(landmark: Landmark): TerrainCardCopy {
  const title = landmarkLabel(landmark) || "Landmark";
  if (landmark === "geothermal") {
    return {
      title,
      badge: "Vent",
      body: "A geothermal vent is a steam fissure. Geothermal Wells and Fusion Reactors peak on the vent, and neighboring hexes still draw useful heat.",
      extras: ["Geothermal Wells unlock at Base Tier 2.", "Fusion Reactors unlock at Base Tier 3 and need six empty neighbors."],
    };
  }
  if (landmark === "saltflat") {
    return {
      title,
      badge: "Solar",
      body: "A solar salt flat throws extra glare onto panels. Solar Arrays peak here the same way they do on open desert.",
      extras: ["Solar Arrays gain output from salt glare and open sky.", "Cliff shade still cancels the bonus."],
    };
  }
  if (landmark === "rapids") {
    return {
      title,
      badge: "Hydro",
      body: "Hydro rapids are whitewater. Water Mills and Tidal Arrays spin at peak output on this hex.",
      extras: ["Water Mills can be built from the start.", "Tidal Arrays unlock at Base Tier 2."],
    };
  }
  if (landmark === "bridge") {
    return {
      title,
      badge: "Span",
      body: "A river bridge is a stone span. It marks a crossing and does not change generator output by itself.",
      extras: ["River current still decides Water Mill and Tidal Array output."],
    };
  }
  if (landmark === "relic") {
    return {
      title,
      badge: "Relic",
      body: "A ruined relay relic can be salvaged when the hex is claimed. The salvage pays iron and crystal once.",
      extras: ["Claim the hex to recover the relic."],
    };
  }
  if (landmark === "capacitor") {
    return {
      title,
      badge: "Coil",
      body: "An ancient capacitor comes online when the hex is claimed and adds 40 W to the HQ bus.",
      extras: ["The bonus stays on the HQ after the landmark is claimed."],
    };
  }
  if (landmark === "thicket") {
    return {
      title,
      badge: "Canopy",
      body: "Dense thicket canopy shades panels and breaks wind. Solar Arrays and Wind Turbines both score poorly here.",
      extras: ["Clearer plains or a mesa are better generator sites."],
    };
  }
  return {
    title: "Landmark",
    badge: "Terrain",
    body: "This hex has no special landmark. Biome, elevation, wind, sun, and deposits still change what you should build.",
    extras: [],
  };
}

export function terrainOverviewCopy(state: GameState, tile: Tile): TerrainCardCopy {
  const bits = [biomeName(tile), elevBand(tile)];
  if (tile.landmark !== "none") bits.push(landmarkLabel(tile.landmark));
  if (tile.resource) bits.push(tile.resource === "iron" ? "iron deposit" : tile.resource === "crystal" ? "crystal vein" : "rare core");
  return {
    title: biomeName(tile),
    badge: "Terrain",
    body: `This hex is ${bits.join(", ")}. Hold any terrain label or stat chip to read what that trait does, which buildings benefit, and how it changes output.`,
    extras: [
      scoreLine(state, tile, "windTurbine", "Wind Turbine"),
      scoreLine(state, tile, "solarArray", "Solar Array"),
      tile.biome === "stream" ? scoreLine(state, tile, "tidal", "Tidal Array") : scoreLine(state, tile, "geothermal", "Geothermal Well"),
    ],
  };
}
