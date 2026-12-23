/** S01 The email: cold open on day 88, then day 1. */
import { DAY88, colOf, rowOf } from "../blocks";
import { BAKE, rnd } from "../three/kit";
import { type Gate } from "../sets/gate";
import { MOOD, mixMood } from "../sets/sky";
import type { Street } from "../sets/street";
import { LAMP } from "../sets/street-geo";
import type { TowerRoom } from "../sets/tower";
import type { DataLine } from "../sets/town";
import { at, clamp01, end, K, lerp, mix, MAP, shake, shot, ss, T, type Stage, type V3 } from "./kit";

const NIGHT = { mood: MOOD.night, key: "night" };
/** the three round the letter, Juniper left, Ledger in the middle, Cinder right (seen from +z) */
export function council(s: Stage, f: number, look: V3 | null, o: { r?: number; light?: number; hand?: number } = {}) { const r = o.r ?? 1.5; ([0, 1, 2] as const).forEach((w) => { const a = [1.0, 0, -1.0][w] + Math.PI, p = T(Math.sin(a) * r * (w === 0 ? 1.18 : 1), 0, Math.cos(a) * r), up = o.hand ?? 0; s.bot(w, f, { x: p[0], y: p[1], z: p[2], yaw: a + Math.PI, look: look ?? undefined, light: o.light ?? 1, R: w === 0 && up > 0 ? { p: [-0.20 - 0.08 * up, 0.95 + 0.40 * up, 0.30], f: [0, 1, 0.15], n: [0, 0, 1], g: "open" } : w === 1 ? { p: [-0.12, 1.12, 0.30], f: [0.35, 0.5, 0.8], n: [0.2, 0.9, -0.3], g: "pinch" } : null }); }); }
export const P1 = [
  shot(1, (f, s, t) => {
    const c = s.city, out = ss(f, at(1, 176), end(1, 46)); c.set(f, { ...NIGHT, look: [30, out > 0.4 ? 0 : 138, -30], r: out > 0.4 ? 300 : 14, at: DAY88, frost: 0.4 }); const tw = s.set<TowerRoom>("tower"); tw.key.intensity = 9; const L = T(0, 1.12, 0.25); tw.envelope.pose(f, { p: L, r: [-0.25, 0.15 * Math.sin(t * 0.02), 0], open: ss(f, at(1, 132), at(1, 196)), k: 1 + 1.6 * (1 - ss(f, 0, 40)), s: 0.92 }); council(s, f, add3(L, [0, 0.1 * ss(f, at(1, 150), at(1, 200)), 0]));
    c.cam([K(0, T(0.02, 1.16, 0.62), T(0, 1.12, 0.25), 50), K(46, T(0.50, 1.40, 1.85), T(0, 1.16, 0.2), 46), K(110, T(1.63, 1.66, 3.95), T(0, 1.32, 0), 42), K(176, T(2.50, 1.95, 6.05), T(0, 1.42, 0), 41), K(222, T(8.1, 5.2, 19.6), T(0, 1.6, 0), 44), K(270, T(24, 26, 93), T(0, -22, 0), 48), K(332, T(42, 74, 238), T(-10, -88, -6), 50)], f, { near: out > 0.12 ? 0.6 : 0.05, hand: 0.006, focus: out > 0.02 ? undefined : L, blur: 0.16 }); c.grade({ ao: out > 0.3 ? 3 : 0.22, exposure: 1.06 + 1.3 * Math.pow(1 - clamp01(t / 26), 2), bloom: 1 + 1.2 * (1 - clamp01(t / 40)) });
  }),
  shot(2, (f, s, t) => { // a test of the ending: the dark edge runs over the city and snaps back
    const c = s.city, k = ss(f, at(2, 38), at(2, 158)), back = t >= 186; c.set(f, { ...NIGHT, look: [0, 0, 0], r: 380, fog: 0.12, at: DAY88, frost: 0.3, over: (b) => { const u = (colOf(b) * 0.80 + rowOf(b) * 0.34 + rnd(b, 5) * 0.8) / 12.6; const lost = !back && k * 1.12 > u; return lost ? [0, 0] : null; } }); BAKE.uWin.value *= back ? 1.35 - 0.35 * clamp01((t - 186) / 14) : 1; c.cam([K(at(2), [MAP.p[0] - 30, MAP.p[1] - 60, MAP.p[2]], MAP.l, MAP.fov), K(end(2), [MAP.p[0] + 26, MAP.p[1] - 150, MAP.p[2] - 20], MAP.l, MAP.fov)], f, { near: 20, hand: 0 }); c.grade({ ao: 6, vignette: 0.55 });
  }),
  shot(3, (f, s) => { // very small in front of a very big gate
    const c = s.city; c.set(f, { ...NIGHT, look: [0, 0, -326], r: 22, at: DAY88, frost: 0.7, flakes: 0.35 }); s.set<Gate>("gate").pose(f, { bar: ["#9CC8FF", 0.35] }); const up = ss(f, at(3, 0), at(3, 34)), p: V3 = [0.9, 0, -327.4]; s.bot(0, f, { x: p[0], z: p[2], yaw: Math.PI, head: [0, -0.42], lean: -0.05, R: { p: [-0.12, 1.25 + 0.62 * up, 0.24], f: [0.1, 1, 0.1], n: [0, 0, 1], g: "hold" }, L: { p: [0.12, 1.25 + 0.62 * up, 0.24], f: [-0.1, 1, 0.1], n: [0, 0, 1], g: "hold" } }); s.letter.pose(f, { p: [p[0], 1.52 + 0.62 * up, p[2] - 0.26], r: [0, Math.PI, 0], k: 0.5 + 0.8 * up, s: 1.3 }); c.cam([K(at(3), [2.2, 0.75, -318.2], [0.2, 4.7, -334], 50), K(end(3), [1.9, 0.8, -319.4], [0.2, 4.9, -334], 49)], f, { hand: 0.004 }); c.grade({ ao: 0.4 });
  }),
  shot(4, (f, s, t) => { // up the post, and the lamp throws its light at us
    const c = s.city, on = t < 60 ? 0 : t < 64 ? 1.5 : t < 69 ? 0.25 : t < 72 ? 1.3 : 1 + 0.5 * Math.exp(-(t - 72) / 16); c.set(f, { ...NIGHT, look: [LAMP[0], 2, LAMP[2]], r: 12, at: DAY88, frost: 0.7 }); s.set<Street>("street").pose(f, { lamp: on, marks: 0 }); const cl = ss(f, at(4, -20), at(4, 50)), y = lerp(1.5, 3.38, cl), sw = Math.sin(cl * Math.PI * 3) * 0.16 * (1 - cl), z = LAMP[2]; s.bot(2, f, { x: LAMP[0] - 0.05, y, z: z - 0.30, yaw: 0.10 + sw, crouch: 0.16, side: -0.1, look: [LAMP[0] + 0.6, 5.3, z], R: { p: [-0.02, 1.52 + 0.1 * Math.sin(t * 0.2) * (1 - cl), 0.27], f: [0.5, 0.6, 0.5], n: [0.6, 0, 0.6], g: "hold" }, L: t < 52 ? { p: [0.08, 1.30, 0.28], f: [-0.5, 0.6, 0.5], n: [-0.6, 0, 0.6], g: "hold" } : { p: [0.48, 1.86, 0.30], f: [0.6, 0.7, 0.2], n: [-0.2, 0.6, 0.6], g: "open" }, feet: [[0.10, 0.22, 0.26], [-0.10, 0.10, 0.28]], light: 0.9 }); c.faceAt([LAMP[0] + 2.0, 3.6, z + 2.4], 5, "#FFD9A8"); c.cam([K(at(4), [LAMP[0] + 3.9, 1.55, z + 5.0], [LAMP[0] + 0.1, 3.3, z], 42), K(end(4), [LAMP[0] + 3.3, 1.75, z + 4.2], [LAMP[0] + 0.3, 4.4, z], 44)], f, { hand: 0.01 }); c.grade({ ao: 0.35, bloom: 1 + 0.8 * Math.max(0, on - 1) });
  }),
  shot(5, (f, s, t) => { // beside the runaway light; black before it hits
    const c = s.city, B = s.set<DataLine>("bridge"), u = lerp(0.02, 0.60, Math.pow(clamp01(t / 122), 1.35)), h = B.at(u), g = B.at(Math.min(0.7, u + 0.10)); c.set(f, { ...NIGHT, look: h, r: 40, at: DAY88 }); s.set<Gate>("gate").pose(f, {}); B.pose(f, u, 1.25, 0.10); const e = 1 - ss(f, at(5, 60), at(5, 122)); c.cam([K(f, [h[0] + 1.9 + 1.3 * e, h[1] + 0.95 + 0.5 * e, h[2] + 3.4], [h[0] * 0.5 + g[0] * 0.5 - 0.4, h[1] * 0.5 + g[1] * 0.5 - 0.1, h[2] * 0.5 + g[2] * 0.5], 60 + 8 * (1 - e))], f, { near: 0.1, hand: 0.03, roll: 0.05 * Math.sin(t * 0.05) }); c.grade({ ao: 0.5, fade: t >= 120 ? 1 : 0, bloom: 1.25 });
  }),
  shot(6, (f, s, t) => { // day one: brand new, still wrapped, no light anywhere
    const c = s.city; c.set(f, { mood: mixMood(MOOD.blue, MOOD.dawn, 0.62), key: "dawn", look: [-6, 0, 14], r: 17, dust: 0.5, over: () => [0, 0] }); s.set<Street>("street").pose(f, { wrap: true }); c.cam([K(at(6), [-1.4, 1.30, 33.5], [-6.4, 1.35, 12], 42), K(at(6, 230), [-2.5, 1.32, 27.6], [-7.2, 1.2, 12], 42), K(end(6), [-4.0, 1.24, 21.9], [-6.7, 1.55, 2], 43)], f, { hand: 0.008 }); c.grade({ ao: 0.4, fade: 1 - ss(f, at(6), at(6, 46)), saturation: 1.0 });
  }),
  shot(7, (f, s, t) => { // the gate from inside, and under it the shadow of two human shoes
    const c = s.city, m = { ...MOOD.dawn, dir: [0.10, 0.155, -0.98] as V3, sun: 4.6 }; c.set(f, { mood: m, key: "dawn", look: [-1.2, 0, -328], r: 11, dust: 0.7, over: () => [0, 0] }); s.set<Gate>("gate").pose(f, { min: 370, bar: ["#FFE2B0", 0.5] }); s.tomas.pose(f, { body: "t-stand", x: -1.5 + 0.05 * Math.sin(t * 0.01), z: -339.0, yaw: 0, head: [0.02, 0.10 * Math.sin(t * 0.008), 0] }); if (t < 262) c.cam([K(at(7), [2.4, 2.6, -311], [0, 5.2, -334], 46), K(at(7, 262), [1.8, 1.7, -314.6], [-0.3, 4.6, -334], 46)], f, { hand: 0.006 }); else c.cam([K(at(7, 262), [-0.2, 0.36, -326.4], [-1.4, 0.55, -334], 40), K(at(7, 450), [-0.5, 0.40, -327.6], [-1.45, 0.62, -334], 39), K(end(7), [-0.9, 0.92, -329.2], [-1.5, 1.28, -338], 36)], f, { hand: 0.004, focus: [-1.4, 0.4, -333.4], blur: 0.12 }); c.grade({ ao: 0.4, exposure: 1.0 });
  }),
];
const add3 = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; void mix; void shake;
