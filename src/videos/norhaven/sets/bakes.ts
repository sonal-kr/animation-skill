/** What the light baker makes. sun = towards the sun, lamp = one warm lamp, range = furthest corner in metres. */
import type * as THREE from "three";
import type { Piece, V3 } from "../three/geo";
import { buildCity } from "./city-geo";
import { buildGate } from "./gate-geo";
import { buildDepot, buildHall, buildLab, buildLibrary, buildPrint, buildTunnel } from "./rooms-geo";
import { buildStreet } from "./street-geo";
import { buildCells, buildTower } from "./tower-geo";
import { buildBridge, buildCanal, buildFarm, buildMarket, buildPlay, buildRoof, buildSea } from "./town-geo";
import { buildTram } from "./tram-geo";
export interface BakeSet { build: () => Piece[]; blockers?: () => THREE.BufferGeometry; sun: V3; lamp: V3; glow: "open"; range: number; rays?: number }
const N: V3 = [0, -900, 0], OUT: V3 = [-0.5, 0.62, 0.6];
export const SETS: Record<string, BakeSet> = {
  city: { build: buildCity, sun: OUT, lamp: N, glow: "open", range: 400, rays: 40 },
  gate: { build: buildGate, sun: [0.5, 0.6, 0.6], lamp: N, glow: "open", range: 360 },
  street: { build: buildStreet, sun: OUT, lamp: N, glow: "open", range: 70 },
  tower: { build: buildTower, sun: OUT, lamp: [30, 142, -30], glow: "open", range: 160 },
  market: { build: buildMarket, sun: OUT, lamp: N, glow: "open", range: 190 },
  play: { build: buildPlay, sun: [0.5, 0.6, 0.6], lamp: N, glow: "open", range: 240 },
  bridge: { build: buildBridge, sun: OUT, lamp: N, glow: "open", range: 540, rays: 32 },
  roof: { build: buildRoof, sun: OUT, lamp: N, glow: "open", range: 130 },
  farm: { build: buildFarm, sun: OUT, lamp: N, glow: "open", range: 200 },
  sea: { build: buildSea, sun: OUT, lamp: N, glow: "open", range: 370 },
  canal: { build: buildCanal, sun: OUT, lamp: N, glow: "open", range: 200 },
  tram: { build: buildTram, sun: [0.4, 0.8, 0.45], lamp: [0, 2.7, 0], glow: "open", range: 12 },
  cells: { build: buildCells, sun: [-0.3, 0.5, -0.8], lamp: [0, 2.4, 0], glow: "open", range: 12 },
  hall: { build: buildHall, sun: [-0.30, 0.92, 0.24], lamp: [0, 3.4, 2.4], glow: "open", range: 18 },
  library: { build: buildLibrary, sun: [-0.62, 0.66, -0.42], lamp: [0, 3.0, 0], glow: "open", range: 16 },
  print: { build: buildPrint, sun: [0.4, 0.5, 0.75], lamp: [0, 3.4, -6.2], glow: "open", range: 32 },
  depot: { build: buildDepot, sun: [-0.86, 0.48, 0.10], lamp: [0, 3, 6], glow: "open", range: 34 },
  tunnel: { build: buildTunnel, sun: [0, 0.2, 1], lamp: [0, 3.6, -6], glow: "open", range: 64 },
  lab: { build: buildLab, sun: [-0.82, 0.52, 0.22], lamp: [0, 3.9, 0.4], glow: "open", range: 12 },
};
