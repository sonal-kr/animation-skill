/** Finding towers and places on the floor. */
import { TOWERS } from "../sets/floor";
import type { V3 } from "../three/kit";
/** number of the tower that stands closest to a point */
export const nearT = (x: number, z: number, not: number[] = []) => { let b = 0, d = 1e9; TOWERS.forEach((t, i) => { const q = Math.hypot(t.x - x, t.z - z); if (q < d && i < 460 && !not.includes(i)) { d = q; b = i; } }); return b; };
export const tAt = (i: number, y = 0): V3 => [TOWERS[i].x, y, TOWERS[i].z];
