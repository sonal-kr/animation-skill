/** TOMAS, the night guard: head, hair, cap, and his whole body in the poses of the film. Units: 1 = 11.2 cm, head centre = origin. */
import { ADULT, hairMesh, handMesh, headMesh } from "../../mercy/sculpt/people";
import { child, type ChildOpt, EASY, FLAT, GRIP, type Limb } from "../../mercy/sculpt/children";
import { cap, D, ell, fbm3, len, polygonise, rgb, save, sm, U, type V } from "../../mercy/sculpt/sdf";
import { TOMAS } from "../../../src/videos/norhaven/three/cast";
export const jobs: Record<string, () => void> = {};
const S = 0.112, H = 0.048, L = (a: V, b: V, c: V): Limb => ({ a, b, c }), sh = (k: number): V => [k * 1.02, -2.08, -0.24], hip = (k: number): V => [k * 0.44, -4.75, -0.2], stand = (k: number, w = 0): Limb => L(hip(k), [k * (0.48 + w * 0.5), -7.65, -0.08], [k * (0.46 + w), -10.22, -0.22]);
jobs["t-head"] = () => headMesh("t-head", { ...ADULT, ...TOMAS.face } as never, S, 0.021);
jobs["t-hair"] = () => hairMesh("t-hair", { ...ADULT, ...TOMAS.face } as never, { n: 620, len: (_a: number, up: number) => 0.36 + 0.10 * up, wave: 0.10, curl: 0.8, seg: 7, r: 0.046, c: ["#C9CCD4", "#AEB3BF", "#E4E6EA"], part: 0.3, fall: [0, -0.7, -0.4], back: 0.9, seed: 17, lift: 0.03, line: 0.72, stray: 0.03 }, S);
const CUP = { curl: [[0.75, 0.95, 0.45], [0.80, 1.0, 0.45], [0.86, 1.02, 0.48], [0.92, 1.05, 0.5]], spread: 0.15, thumb: [0.8, 0.35, 0.55] as [number, number, number] };
const base: Partial<ChildOpt> = { wear: "jacket", wool: true, top: "#1C3F9C", low: "#2A3558", trim: "#FDD43B", button: "#FDD43B", sock: "#22315C", shoe: "#3A2A26", skin: TOMAS.hand, tall: 1.42, seed: 41, legs: [stand(1), stand(-1)], feet: [[0.16, 0, 1], [-0.16, 0, 1]] };
const LOWR = L(sh(1), [1.46, -3.55, -0.10], [1.36, -4.95, 0.35]), LOWL = L(sh(-1), [-1.46, -3.55, -0.10], [-1.36, -4.95, 0.35]), DR = { pose: EASY, y: [-0.02, -0.96, 0.2] as V, z: [-0.95, 0, 0.1] as V }, DL = { pose: EASY, y: [0.02, -0.96, 0.2] as V, z: [0.95, 0, 0.1] as V };
const BODY: Record<string, Partial<ChildOpt>> = {
  // right hand holds a cup in front of the chest, left hand in reach of the flask
  "t-cup": { arms: [L(sh(1), [1.50, -3.55, 0.30], [0.72, -3.22, 1.75]), LOWL], hands: [{ pose: CUP, y: [-0.72, 0.10, 0.55], z: [-0.35, 0.15, -0.90] }, DL] },
  // pouring: flask in the left hand above the cup in the right
  "t-pour": { arms: [L(sh(1), [1.52, -3.62, 0.40], [0.75, -3.75, 1.90]), L(sh(-1), [-1.62, -3.05, 0.60], [-0.55, -2.55, 1.95])], hands: [{ pose: CUP, y: [-0.72, 0.05, 0.60], z: [-0.35, 0.10, -0.92] }, { pose: GRIP, y: [0.75, 0.10, 0.55], z: [0.30, -0.15, -0.92] }] },
  "t-stand": { arms: [LOWR, LOWL], hands: [DR, DL] },
  // left wrist up, he reads his watch
  "t-watch": { arms: [L(sh(1), [1.50, -3.55, 0.30], [0.95, -3.62, 1.75]), L(sh(-1), [-1.60, -3.10, 0.55], [-0.35, -2.75, 1.72])], hands: [{ pose: CUP, y: [-0.60, 0.05, 0.75], z: [-0.45, 0.10, -0.85] }, { pose: EASY, y: [0.95, -0.02, 0.25], z: [0.1, -0.95, 0.2] }] },
  "t-step": { arms: [L(sh(1), [1.42, -3.50, -0.60], [1.30, -4.95, -0.65]), L(sh(-1), [-1.42, -3.50, 0.45], [-1.20, -4.75, 1.35])], hands: [{ pose: EASY, y: [0, -0.96, 0.10], z: [-0.95, 0, 0.1] }, { pose: EASY, y: [0.1, -0.75, 0.60], z: [0.95, 0, -0.1] }], legs: [L(hip(1), [0.48, -7.45, 1.00], [0.46, -10.12, 1.15]), L(hip(-1), [-0.48, -7.45, -0.45], [-0.46, -9.86, -1.60])], feet: [[0.1, 0.12, 1], [-0.1, -0.50, 0.87]] },
  // both hands round a cup, knees bent
  "t-sit": { arms: [L(sh(1), [1.52, -3.75, 0.45], [0.66, -3.72, 2.00]), L(sh(-1), [-1.52, -3.75, 0.45], [-0.66, -3.72, 2.00])], hands: [{ pose: CUP, y: [-0.55, 0.12, 0.80], z: [-0.75, 0.15, -0.55] }, { pose: CUP, y: [0.55, 0.12, 0.80], z: [0.75, 0.15, -0.55] }], legs: [L(hip(1), [0.62, -5.05, 3.05], [0.60, -7.45, 3.15]), L(hip(-1), [-0.62, -5.05, 3.05], [-0.60, -7.45, 3.30])], feet: [[0.16, 0, 1], [-0.16, 0, 1]] },
  // on the slide: arms up in the air
  "t-slide": { arms: [L([1.0, -1.98, -0.2], [2.05, -1.05, 0.20], [2.25, 0.85, 0.50]), L([-1.0, -1.98, -0.2], [-2.05, -1.05, 0.20], [-2.25, 0.85, 0.50])], hands: [{ pose: FLAT, y: [0.15, 0.97, 0.1], z: [-0.2, -0.05, 0.97] }, { pose: FLAT, y: [-0.15, 0.97, 0.1], z: [0.2, -0.05, 0.97] }], legs: [L(hip(1), [0.60, -5.02, 2.6], [0.62, -6.10, 4.75]), L(hip(-1), [-0.60, -5.02, 2.6], [-0.62, -6.05, 4.70])], feet: [[0.15, 0.80, 0.55], [-0.15, 0.80, 0.55]] },
  // two cups, one in each hand
  "t-two": { arms: [L(sh(1), [1.55, -3.55, 0.35], [1.15, -3.45, 2.00]), L(sh(-1), [-1.55, -3.55, 0.35], [-1.15, -3.45, 2.00])], hands: [{ pose: CUP, y: [-0.55, 0.10, 0.80], z: [-0.65, 0.15, -0.70] }, { pose: CUP, y: [0.55, 0.10, 0.80], z: [0.65, 0.15, -0.70] }] },
};
for (const [k, o] of Object.entries(BODY)) jobs[k] = () => child(k, { ...base, ...o } as ChildOpt, S, H);
// a flat work cap with a short peak, and the thick knitted scarf
jobs["t-cap"] = () => save("t-cap", polygonise((x, y, z) => { let d = ell(x, y, z, [0, 0.74, -0.16], [1.02, 0.52, 1.14]); d = U(d, ell(x, y, z, [0, 0.96, 0.02], [0.98, 0.26, 1.10]), 0.25); d = Math.max(d, 0.50 + 0.10 * z - y); d = D(d, ell(x, y, z, [0, 0.36, -0.12], [0.93, 0.62, 1.05]), 0.04); const pk = Math.max(ell(x, (y - 0.60 + 0.16 * z + 0.10 * x * x) * 2.6, z, [0, 0, 0.92], [0.70, 0.13, 0.62]), 0.55 - z); d = U(d, pk, 0.05); d += 0.012 * Math.sin(Math.atan2(x, z) * 8) * sm(0.6, 1.0, y); return d; }, [-1.3, 0.2, -1.6], [1.3, 1.5, 1.8], 0.030, (x, y, z) => { const n = 0.88 + 0.2 * fbm3(x * 9, y * 9, z * 9, 3), c = rgb("#1D3E96"); return [c[0] * n, c[1] * n, c[2] * n, 0]; }), S);
jobs["t-scarf"] = () => save("t-scarf", polygonise((x, y, z) => { const a = Math.atan2(x, z + 0.22), R = len(x * 0.96, z + 0.22); let d = len(R - 0.66, (y + 1.58 + 0.10 * Math.cos(a)) * 0.80) - 0.235; d = U(d, len(R - 0.72, (y + 1.86 + 0.06 * Math.sin(a * 2)) * 0.9) - 0.20, 0.06); const e = cap(x, y, z, [0.34, -1.85, 0.62], [0.50, -3.35, 0.86], 0.24, 0.27); d = U(d, Math.max(len((x - 0.42 - 0.1 * (-1.9 - y) * 0.6) / 1.5, z - 0.68 + 0.13 * (y + 2) * 1) - 0.13, y + 1.75, -3.45 - y, e - 0.4), 0.08); d += 0.020 * Math.sin((a * 22 + y * 6)) + 0.03 * (fbm3(x * 2, y * 2, z * 2, 2) - 0.5); return d; }, [-1.3, -3.7, -1.4], [1.4, -1.0, 1.5], 0.036, (x, y, z) => { const c = rgb(Math.sin(y * 5.2) > 0.55 ? "#F3F6FF" : "#FDC22B"), n = 0.85 + 0.25 * fbm3(x * 8, y * 8, z * 8, 3); return [c[0] * n, c[1] * n, c[2] * n, 1]; }), S);
// a gloved hand with one finger out, for the switch in shot 79 (wrist at the origin, finger +y)
jobs["t-press"] = () => handMesh("t-press", { curl: [[0.12, 0.18, 0.10], [0.95, 1.15, 0.6], [1.05, 1.2, 0.62], [1.1, 1.2, 0.62]], spread: 0.1, thumb: [0.8, 0.55, 0.6], stub: -0.22 }, { skin: "#FFFFFF", nail: "#FFFFFF" }, 0.185);
