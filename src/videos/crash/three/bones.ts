/** The skeletons: joint positions in the sculpting pose (metres, feet at y = 0, facing +z, left hand at +x). Shared by the sculptor (Node) and the film. */
export type V3 = [number, number, number];
export const J = { hips: 0, chest: 1, head: 2, uaL: 3, faL: 4, haL: 5, uaR: 6, faR: 7, haR: 8, thL: 9, shL: 10, ftL: 11, thR: 12, shR: 13, ftR: 14 } as const;
export const NJ = 15;
export interface Skeleton { hips: V3; chest: V3; head: V3; sho: V3; elb: V3; wri: V3; leg: V3; kne: V3; ank: V3; /** size of the head sculpture and where its middle sits */ headK: number; headAt: V3; hand: number; tall: number }
const A = (40 * Math.PI) / 180, s = Math.sin(A), c = Math.cos(A);
const arm = (x: number, y: number, z: number, u: number, f: number) => ({ sho: [x, y, z] as V3, elb: [x + s * u, y - c * u, z] as V3, wri: [x + s * (u + f), y - c * (u + f), z] as V3 });
export const ADULT: Skeleton = { hips: [0, 0.93, 0], chest: [0, 1.06, 0], head: [0, 1.45, 0], ...arm(0.172, 1.36, -0.012, 0.265, 0.245), leg: [0.092, 0.885, 0], kne: [0.098, 0.485, 0.012], ank: [0.1, 0.085, -0.012], headK: 0.122, headAt: [0, 1.6, 0.012], hand: 0.168, tall: 1.76 };
export const KID: Skeleton = { hips: [0, 0.6, 0], chest: [0, 0.69, 0], head: [0, 0.965, 0], ...arm(0.122, 0.905, -0.008, 0.178, 0.165), leg: [0.066, 0.57, 0], kne: [0.07, 0.315, 0.008], ank: [0.072, 0.06, -0.008], headK: 0.112, headAt: [0, 1.105, 0.01], hand: 0.125, tall: 1.24 };
/** the small robot: big head, short legs, long arms */
export const ROBOT: Skeleton = { hips: [0, 0.4, 0], chest: [0, 0.46, 0], head: [0, 0.79, 0], ...arm(0.205, 0.7, 0, 0.175, 0.165), leg: [0.088, 0.36, 0], kne: [0.092, 0.215, 0.008], ank: [0.094, 0.065, 0], headK: 0.2, headAt: [0, 1.0, 0.01], hand: 0.13, tall: 1.24 };
