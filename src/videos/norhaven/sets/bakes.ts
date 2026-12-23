/** What the light baker makes. sun = towards the sun, lamp = one warm lamp, range = furthest corner in metres. */
import type * as THREE from "three";
import type { Piece, V3 } from "../three/geo";
import { buildCity } from "./city-geo";
export interface BakeSet { build: () => Piece[]; blockers?: () => THREE.BufferGeometry; sun: V3; lamp: V3; glow: "open"; range: number; rays?: number }
export const SETS: Record<string, BakeSet> = {
  city: { build: buildCity, sun: [-0.5, 0.62, 0.6], lamp: [0, -900, 0], glow: "open", range: 400, rays: 40 },
};
