/** The people of Parts 3 to 5 as plain numbers. The sculptor (Node) and the film (browser) both read this, so a face is the same everywhere. Units: 1 = half a head. */
type V = [number, number, number];
export interface FaceNums { eye: V; er: number; open: number; tilt: number; jaw: number; jawY: number; chin: number; cheek: number; cheekY: number; nose: number; noseW: number; noseY: number; mouthY: number; mouthW: number; lip: number; brow: number; age: number; neck: number; skin: string; blush: string; lipC: string; freckle: number; fore: number; scalp?: string; line?: number }
const KID: FaceNums = { eye: [0.345, -0.05, 0.60], er: 0.262, open: 0.155, tilt: 0.05, jaw: 0.50, jawY: -0.50, chin: -0.80, cheek: 0.30, cheekY: -0.40, nose: 0.82, noseW: 0.95, noseY: -0.31, mouthY: -0.585, mouthW: 0.185, lip: 0.92, brow: 0, age: 0, neck: 0.30, skin: "#E9B391", blush: "#DE6C58", lipC: "#C65A58", freckle: 1, fore: 0.56 };
const BIG: FaceNums = { ...KID, eye: [0.335, 0.05, 0.62], er: 0.225, open: 0.115, tilt: 0.02, jaw: 0.55, jawY: -0.58, chin: -0.98, cheek: 0.24, cheekY: -0.34, nose: 1.15, noseW: 1.1, noseY: -0.33, mouthY: -0.66, mouthW: 0.235, lip: 1, brow: 0.05, age: 0.4, neck: 0.37, freckle: 0, fore: 0.55 };
const ROWE = { skin: "#E9B391", blush: "#DE6C58", lipC: "#C65A58" };
export interface Cast { face: FaceNums; iris: string; brow: { c: string; w: number; n: number; y: number }; lash: number; hairRough?: number; hand: string }
export const CAST: Record<string, Cast> = {
  /** 26, auburn, the family freckles */
  nell: { face: { ...BIG, ...ROWE, er: 0.240, open: 0.132, tilt: 0.05, jaw: 0.495, chin: -0.92, cheek: 0.265, nose: 0.94, noseW: 0.94, mouthW: 0.215, lip: 1.12, brow: 0.01, age: 0, freckle: 0.8, neck: 0.33, scalp: "#7E3414", line: 0.61 }, iris: "#2E8F8B", brow: { c: "#7A361A", w: 0.95, n: 46, y: 0.385 }, lash: 32, hand: "#E9B391" },
  /** the first Ida at 74 and 82: the same eyes, the same curl, silver now */
  oldida: { face: { ...BIG, ...ROWE, skin: "#E8BCA2", blush: "#D08E7A", er: 0.232, open: 0.112, tilt: -0.02, jaw: 0.50, chin: -0.93, cheek: 0.255, cheekY: -0.38, nose: 1.0, noseW: 1.0, mouthW: 0.215, lip: 0.86, brow: 0.02, age: 1, freckle: 0.7, neck: 0.30, scalp: "#B9A79C", line: 0.63 }, iris: "#2E8F8B", brow: { c: "#C9A48E", w: 0.8, n: 34, y: 0.375 }, lash: 18, hand: "#E0AD92" },
  theo: { face: { ...KID, jaw: 0.52, cheek: 0.285, scalp: "#7E3414", line: 0.64 }, iris: "#2E8F8B", brow: { c: "#8A4222", w: 1.05, n: 40, y: 0.315 }, lash: 22, hand: "#E9B391" },
  /** 17: between child and grown-up */
  mara: { face: { ...KID, ...ROWE, eye: [0.340, 0.0, 0.61], er: 0.248, open: 0.142, tilt: 0.07, jaw: 0.505, jawY: -0.54, chin: -0.875, cheek: 0.262, cheekY: -0.36, nose: 0.92, noseW: 0.93, noseY: -0.325, mouthY: -0.625, mouthW: 0.205, lip: 1.08, neck: 0.31, freckle: 1, scalp: "#7E3414", line: 0.61 }, iris: "#2E8F8B", brow: { c: "#7A361A", w: 1.05, n: 46, y: 0.35 }, lash: 32, hand: "#E9B391" },
  nurse: { face: { ...BIG, skin: "#8A5A3E", blush: "#8E4436", lipC: "#9A4F46", er: 0.236, open: 0.128, tilt: 0.05, jaw: 0.51, chin: -0.93, cheek: 0.26, nose: 0.98, noseW: 1.18, lip: 1.22, brow: 0.01, age: 0.1, freckle: 0, scalp: "#17110E", line: 0.64 }, iris: "#3A2416", brow: { c: "#17110E", w: 1.0, n: 46, y: 0.385 }, lash: 28, hairRough: 0.5, hand: "#8A5A3E" },
  /** the kind doctor of 2094 */
  docd: { face: { ...BIG, skin: "#D9A681", blush: "#B96A54", lipC: "#A85C52", jaw: 0.57, chin: -1.0, nose: 1.2, noseW: 1.12, mouthW: 0.245, age: 0.8, scalp: "#6E6660", line: 0.72 }, iris: "#5A4A2A", brow: { c: "#8A8078", w: 1.5, n: 54, y: 0.375 }, lash: 14, hairRough: 0.6, hand: "#D9A681" },
  mother: { face: { ...BIG, skin: "#5A3826", blush: "#6A3226", lipC: "#7A3A34", er: 0.236, open: 0.120, tilt: 0.05, jaw: 0.51, chin: -0.94, cheek: 0.265, nose: 0.96, noseW: 1.28, lip: 1.28, brow: 0.01, age: 0, scalp: "#0E0B09", line: 0.66 }, iris: "#2A1A12", brow: { c: "#0E0B09", w: 1.0, n: 44, y: 0.385 }, lash: 26, hairRough: 0.7, hand: "#5A3826" },
};
