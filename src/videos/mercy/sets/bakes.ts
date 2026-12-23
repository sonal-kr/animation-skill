/** What the light baker makes. sun = towards the sun or moon, lamp = one warm lamp, glow = what the third channel means. */
import type * as THREE from "three";
import type { Piece, V3 } from "../three/geo";
import { buildClass } from "./class-geo";
import { buildKitchen, buildParlour } from "./home-geo";
import { buildBlockers, buildHall } from "./hall-geo";
import { buildLab } from "./lab-geo";
import { buildLoom } from "./loom-geo";
import { buildTower } from "./tower-geo";
import { buildVault } from "./vault-geo";
import { buildVillage } from "./village-geo";
import { buildYard } from "./yard-geo";
export interface BakeSet { build: () => Piece[]; blockers?: () => THREE.BufferGeometry; sun: V3; lamp: V3; glow: "lanterns" | "open"; range: number }
export const SETS: Record<string, BakeSet> = {
  hall: { build: buildHall, blockers: buildBlockers, sun: [-0.66, 0.42, -0.5], lamp: [0, 2.86, -14.62], glow: "lanterns", range: 70 },
  lab: { build: buildLab, sun: [-0.86, 0.42, 0.28], lamp: [0, 3.3, 0.3], glow: "open", range: 12 },
  tower: { build: buildTower, sun: [-0.52, 0.62, -0.58], lamp: [0, -50, 0], glow: "open", range: 90 },
  yard: { build: buildYard, sun: [-0.55, 0.70, 0.46], lamp: [0, -50, 0], glow: "open", range: 32 },
  class: { build: buildClass, sun: [-0.80, 0.52, 0.10], lamp: [0, -50, 0], glow: "open", range: 12 },
  loom: { build: buildLoom, sun: [-0.72, 0.62, 0.22], lamp: [0, 6.6, -1.0], glow: "open", range: 20 },
  village: { build: buildVillage, sun: [-0.56, 0.70, 0.44], lamp: [0, -50, 0], glow: "open", range: 90 },
  vault: { build: buildVault, sun: [0.0, 0.3, 0.95], lamp: [0, 3.1, 1.4], glow: "open", range: 12 },
  kitchen: { build: buildKitchen, sun: [-0.78, 0.52, 0.30], lamp: [0, -50, 0], glow: "open", range: 9 },
  parlour: { build: buildParlour, sun: [-0.84, 0.46, 0.16], lamp: [0.95, 0.35, -2.0], glow: "open", range: 9 },
};
