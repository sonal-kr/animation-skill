/** Where everything in Kestrel Bay stands. One set of coordinates for the whole film, so the camera can really fly from any place to any other. x east, y up, z south (the sea). Metres. */
import { clamp01, lerp, noise3, smooth, type V3 } from "../three/kit";
export const SEA = -3;
/** centres (floor level) of the places one can enter */
export const AT = {
  /** pier: street runs along +z, houses on the west side, sea on the east */ pier: [0, 0, 0] as V3, house: [-4, 0, 68.5] as V3,
  /** round switch house at the end of the pier */ sw: [0, 0.5, 157] as V3,
  hall: [-64, 9, -168] as V3, cafe: [-64, 9, -120] as V3, depot: [78, 6, -128] as V3,
  /** harbour basin and the ship */ harbour: [330, 0, 26] as V3, ship: [352, -3, 62] as V3,
  hosp: [-290, 82, -350] as V3, flat: [-150, 26, -78] as V3, roof: [-108, 0, -150] as V3,
  /** story teller's attic: far from everything, only reached through a light */ attic: [0, -400, 0] as V3,
};
/** the high bridge across the inlet: deck height and line */
export const HB = { z: -196, y: 36, x0: 96, x1: 264 };
export const INLET = 182;
const flatAt: [number, number, number, number, number][] = [ // x, z, height, inner radius, outer radius
  [AT.hall[0], AT.hall[2] + 18, AT.hall[1] - 0.45, 50, 82], [AT.depot[0], AT.depot[2], AT.depot[1] - 0.5, 50, 78], [AT.hosp[0], AT.hosp[2], AT.hosp[1] - 0.1, 50, 100],
];
/** height of the ground */
export function H(x: number, z: number) {
  if (z > 0) return SEA - 2; const t = clamp01(-z / 540), n = noise3(x * 0.006 + 4, 0.3, z * 0.006) - 0.5, m = noise3(x * 0.017, 2.1, z * 0.017) - 0.5;
  let h = 2 + 98 * Math.pow(smooth(0.02, 1, t), 1.15) * (1 + 0.75 * n) + 10 * m * smooth(0.05, 0.3, t); h += 34 * Math.exp(-(((x + 290) / 130) ** 2) - ((z + 360) / 120) ** 2) + 26 * Math.exp(-(((x - 420) / 140) ** 2) - ((z + 330) / 150) ** 2);
  for (const [a, b, y, r0, r1] of flatAt) { const d = Math.hypot(x - a, z - b); if (d < r1) h = lerp(y, h, smooth(r0, r1, d)); }
  const c = Math.abs(x - INLET - 10 * Math.sin(z / 70)); if (z > -430) h = lerp(SEA - 3, h, smooth(24, 46, c) * 0.55 + smooth(40, 130, c) * 0.45); else h = lerp(SEA - 3 + (-430 - z) * 0.3, h, smooth(20, 90, c));
  if (x > 210) h = lerp(h, 1.5, smooth(-70, -20, z)); if (z > -16) h = Math.min(h, 1.5); return h;
}
/** keep city houses away from here: x, z, radius */
export const CLEAR: [number, number, number][] = [[AT.hall[0], AT.hall[2], 26], [AT.hall[0], AT.hall[2] + 30, 27], [AT.depot[0], AT.depot[2], 47], [AT.depot[0] + 34, AT.depot[2] - 30, 30], [AT.hosp[0], AT.hosp[2], 60], [AT.flat[0], AT.flat[2], 9], [AT.roof[0], AT.roof[2], 21], [0, -4, 15]];
