/** The people of Parts 6 to 8 as plain numbers, read by the sculptor and by the film. */
import type { Cast, FaceNums } from "./cast";
const BIG: FaceNums = { eye: [0.335, 0.05, 0.62], er: 0.225, open: 0.115, tilt: 0.02, jaw: 0.55, jawY: -0.58, chin: -0.98, cheek: 0.24, cheekY: -0.34, nose: 1.15, noseW: 1.1, noseY: -0.33, mouthY: -0.66, mouthW: 0.235, lip: 1, brow: 0.05, age: 0.4, neck: 0.37, skin: "#E9B391", blush: "#DE6C58", lipC: "#C65A58", freckle: 0, fore: 0.55 };
export const CAST3: Record<string, Cast> = {
  /** 41, a fisherman, salt in the beard, the family freckles */
  jonah: { face: { ...BIG, skin: "#E0AE8C", blush: "#D28A70", lipC: "#B8685E", open: 0.108, tilt: -0.05, jaw: 0.575, chin: -1.0, nose: 1.14, noseW: 1.08, lip: 0.82, brow: 0.045, age: 0.62, freckle: 0.7, neck: 0.39, scalp: "#7E3414", line: 0.66 }, iris: "#2E8F8B", brow: { c: "#7A361A", w: 1.4, n: 56, y: 0.375 }, lash: 14, hand: "#DDA582" },
  /** she only lives in the photograph */
  wife: { face: { ...BIG, skin: "#D9A27C", blush: "#D0705A", lipC: "#B8504E", er: 0.238, open: 0.126, tilt: 0.06, jaw: 0.50, chin: -0.93, cheek: 0.265, nose: 0.96, noseW: 1.0, lip: 1.12, brow: 0.01, age: 0.1, neck: 0.33, scalp: "#2A1810", line: 0.62 }, iris: "#5A3A1E", brow: { c: "#2A1810", w: 1.0, n: 46, y: 0.385 }, lash: 30, hand: "#D9A27C" },
  /** 79: the tide has been in his room for years */
  gramps: { face: { ...BIG, skin: "#9A6A48", blush: "#94503C", lipC: "#8A5046", er: 0.226, open: 0.108, jaw: 0.54, chin: -0.97, nose: 1.18, noseW: 1.28, lip: 1.02, age: 1, neck: 0.34, scalp: "#8A6248", line: 0.76 }, iris: "#4A2E1A", brow: { c: "#E8E4DE", w: 1.6, n: 60, y: 0.375 }, lash: 12, hairRough: 0.6, hand: "#9A6A48" },
  daughter: { face: { ...BIG, skin: "#A5714C", blush: "#A85642", lipC: "#9C4E48", er: 0.234, open: 0.122, tilt: 0.05, jaw: 0.51, chin: -0.94, cheek: 0.258, nose: 1.02, noseW: 1.16, lip: 1.2, brow: 0.01, age: 0.35, neck: 0.33, scalp: "#17110E", line: 0.64 }, iris: "#4A2E1A", brow: { c: "#17110E", w: 1.0, n: 46, y: 0.385 }, lash: 26, hairRough: 0.5, hand: "#A5714C" },
  /** the same father at 78, on his last morning */
  oldfather: { face: { ...BIG, skin: "#DDB093", blush: "#C98472", lipC: "#B4766C", er: 0.222, open: 0.104, tilt: -0.02, jaw: 0.525, chin: -1.0, cheek: 0.20, nose: 1.16, noseW: 1.06, mouthW: 0.262, lip: 0.62, brow: 0.05, age: 1, freckle: 0.55, neck: 0.33, scalp: "#D8A98C", line: 0.78 }, iris: "#2E8F8B", brow: { c: "#EDEAE4", w: 1.4, n: 52, y: 0.375 }, lash: 10, hairRough: 0.6, hand: "#DDB093" },
  /** 38: warm, pleasant, and nothing behind it */
  father: { face: { ...BIG, skin: "#E6B08E", blush: "#DC7460", lipC: "#C0605A", er: 0.232, open: 0.120, tilt: 0.02, jaw: 0.565, chin: -0.98, cheek: 0.25, nose: 1.08, noseW: 1.0, mouthW: 0.275, lip: 0.74, brow: 0.03, age: 0.25, freckle: 0.7, neck: 0.37, scalp: "#8A3C18", line: 0.65 }, iris: "#2E8F8B", brow: { c: "#8A4222", w: 1.15, n: 52, y: 0.38 }, lash: 18, hand: "#E6B08E" },
};
