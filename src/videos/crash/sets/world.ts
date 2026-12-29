/** Where everything in Auren stands. x east, y up, z south. Metres. The Exchange is the middle of the world, on a round island in the river. */
import { lerp, smooth, type V3 } from "../three/kit";
export const RIVER = -4;
/** hall: inner radius, outer radius, wall height, top of the dome, island */
export const HALL = { r: 62, R: 67, wall: 34, dome: 54, isle: 88 };
/** height of the red line */
export const RED_Y = 8;
export const AT = {
  /** control room: floor middle; its window looks south into the hall, its back window north over the river */ ctrl: [0, 24, -59.5] as V3,
  /** glass bridge across the hall */ bridge: [0, 25, 16] as V3,
  doors: [0, 0, 64.5] as V3, square: [0, 0, 186] as V3, bank: [0, 0, 226] as V3, cafe: [-50, 0, 176] as V3, archive: [54, 9, 186] as V3, apart: [-118, 0, 158] as V3, factory: [0, 0, -186] as V3, stadium: [250, 0, -300] as V3, houses: [-470, 0, -420] as V3,
  /** places reached only through a gate */ vault: [0, -300, 0] as V3, press: [300, -300, 0] as V3, lab: [600, -300, 0] as V3, tunnel: [900, -300, 0] as V3,
};
const A = Math.abs;
export const riverC = (x: number) => 70 * Math.sin(x / 380) * smooth(170, 460, A(x)), riverW = (x: number) => lerp(135, 66, smooth(130, 340, A(x)));
/** 1 = land, 0 = water; the island is land */
export const land = (x: number, z: number) => Math.hypot(x, z) < HALL.isle || A(z - riverC(x)) > riverW(x);
export const PITCH = 52, STREET = 13;
/** keep city houses away from here: x0, x1, z0, z1 */
export const CLEAR: [number, number, number, number][] = [[-72, 78, 128, 262], [-152, -72, 128, 186], [-40, 40, -236, -128], [178, 322, -372, -228], [-560, -380, -500, -340]];
