/** Scene 1: eleven seconds. Lamp, depot, lift, bedroom, midnight street, and the first pass behind the wall. */
import { MAYOR, NELL, THEO } from "../cast";
import { CITY } from "../sets/city";
import { hall, LIFT, type Hall } from "../sets/civic";
import { dep, TX, TZ, type Depot } from "../sets/depot";
import { TSPOT, type TheoRoom } from "../sets/homes";
import { lampAt, type Pier } from "../sets/pier";
import { phone } from "../sets/props";
import { HEART, sw, type SwitchRoom } from "../sets/switch";
import { steam } from "../three/fx";
import { clack, clamp01, e, idle, inHand, K, MOTH, num, PI, type Portal, pulse, say, shake, type Shot, span, type V3 } from "./kit";
void phone; void CITY;
const HEAD: V3 = dep(TX(0) + 6.99, 1.02, TZ(3)), L0 = say(4, "trapped"), LY = (f: number) => num(f, [600, 9.5], [L0 + 2, LIFT.stuck]), CAB = (f: number): V3 => hall(LIFT.x, LY(f) + 2.36, LIFT.z), NL: V3 = [TSPOT.light[0], TSPOT.light[1] + 0.09, TSPOT.light[2]], L19 = lampAt(19);
/** same way round the wall in shots 7 and 82 */
export const BEHIND = (a: number) => [K(a, sw(-1.25, 1.66, 1.35), HEART, 36), K(a + 62, sw(1.35, 1.60, 3.05), sw(3.2, 1.5, 0.9), 40), K(a + 132, sw(3.75, 1.55, 2.95), sw(3.85, 1.45, 0.2), 42), K(a + 204, sw(4.75, 1.50, 1.75), sw(3.75, 1.40, 0.1), 42)];
export const S1K: Shot = { n: 1, a: 0, b: 0, draw: () => 0, keys: [
  K(0, sw(2.35, 2.05, 2.75), sw(-2.7, 1.66, 0.05), 40), K(275, sw(0.15, 1.70, 1.45), HEART, 34), K(400, sw(-0.95, 1.62, 0.9), HEART, 30),
  K(412, dep(34.6, 4.4, 9.4), dep(20, 1.6, 2.4), 40), K(500, dep(34.2, 2.6, 3.4), dep(24, 1.2, -1.6), 38), K(560, dep(33.0, 1.7, -0.4), HEAD, 34), K(600, dep(31.6, 1.35, -1.6), HEAD, 34),
  K(612, hall(0.9, 37.0, 4.55), hall(0.05, 11, 2.7), 46), K(705, hall(1.35, 29.0, 4.75), hall(0.0, 20.8, 2.65), 46), K(782, hall(1.15, 25.9, 4.35), hall(0, 22.6, 2.6), 42),
  K(792, [-5.75, 7.62, 68.05], [-7.65, 7.12, 66.6], 34), K(880, [-6.15, 7.52, 67.6], [-7.55, 7.24, 66.5], 32), K(934, [-6.55, 7.46, 67.25], NL, 30),
  K(946, [0.35, 8.6, 135.4], [0.30, 0, 134.6], 42), K(1060, [-0.75, 12.4, 138.4], [0.25, 0, 134.6], 40), K(1190, [-0.45, 11.0, 137.6], [0.5, 0.3, 134.3], 38),
  ...BEHIND(1216), K(1480, sw(6.1, 2.1, 0.1), sw(9.5, 2.3, -1.6), 44), K(1545, sw(9.6, 3.1, -1.05), sw(30, 2.6, 0), 46), K(1584, sw(19, 2.4, 3), sw(60, 1.5, 6), 48),
] };
export const D1: Portal[] = [{ f: 404, a: HEART, c: "moth" }, { f: 605, a: HEAD, c: "moth" }, { f: 786, a: CAB, c: "moth" }, { f: 938, a: NL, b: [L19[0], L19[1], L19[2]], rev: true, c: "moth", i: 24, o: 34 }, { f: 1196, a: L19, b: HEART, rev: true, c: "moth" }];
const lift = (f: number, s: import("../stage").Stage, T: import("./kit").Things) => { const H = s.place<Hall>("hall"), t = f - L0; H.y = LY(f) + shake(t, 0.05); H.tilt = shake(t, 0.012, 1.1); H.moth = e(f, L0 + 6, L0 + 18); H.lamp = f < L0 ? 1 : f < L0 + 6 ? 0.1 : 1; const at = H.floor(), r = s.people.add(MAYOR, idle(f, 2, { at: [at[0] - 0.12, at[1] + 0.03, at[2] + 0.1], yaw: 0.5, hR: [-0.17, 1.47, 0.13], fR: [0.1, 1, -0.1], pR: [1, 0, 0], eR: [-1, -0.6, 0], hL: [0.42, 1.06, 0.3 * e(f, L0, L0 + 20)], head: [-0.5 * e(f, L0 + 8, L0 + 30), 0.1, 0] })); T.hold(T.phone.root, r, "R", inHand([0, 0.02, 0.035], [0, PI, 0])); };
export const S1: Shot[] = [
  S1K,
  span(0, 404, (f, s) => { const R = s.place<SwitchRoom>("sw"), fold = e(f, say(2, "says") - 4, say(2, "you") + 26); R.warm = 0.34; s.tune.hemi = 0.5; s.tune.sun = 0.35; R.key = [0, 1, 2].map(() => ({ at: 1, turn: 0 })); R.m = { ...R.m, open: 0.92 - 0.84 * fold, k: 1 - 0.18 * fold, beat: 0.22 * (1 - fold), yaw: 0.2 * Math.sin(f * 0.012) }; }),
  span(404, 605, (f, s) => { const D = s.place<Depot>("depot"), on = say(3, "already") - 4; D.lamp = 0.05; s.tune.exp = 1.15; const k = clack(f, on); for (const [i, q] of D.tr.entries()) { q.k = 0; q.inK = i % 9 === 4 ? 0.05 : 0; } D.tr[3 * 5] = { go: 0, eye: MOTH, k, inK: 0.25 * clamp01((f - on) / 20) }; }),
  span(605, 786, (f, s, T) => { lift(f, s, T); }),
  span(786, 938, (f, s) => { const R = s.place<TheoRoom>("theo"), on = say(5, "it's") + 4, k = e(f, on, on + 14), up = e(f, on + 6, on + 44); R.nl = { moth: k, k: 0.5 + 0.7 * k, open: 0.2 + 0.7 * e(f, on + 4, on + 50), lean: 0 }; R.quiltUp = 0.15 + 0.85 * up; s.tune.sun = 0.8; const y = 6.2 + 0.545; s.people.add(THEO, { at: [-8.12, y, 66.73], yaw: PI / 2, hip: [0, -0.80, 0], chest: [-0.12, 0.10, 0], head: [0.06, 0.55 * k, 0], aL: [0.09, 0.05, 0.8], aR: [-0.09, 0.05, 0.8], hL: [0.16, 0.30 + 0.27 * up, 0.27], hR: [-0.16, 0.30 + 0.27 * up, 0.27], fL: [0, 0.9, 0.3], fR: [0, 0.9, 0.3], pL: [0, 0, -1], pR: [0, 0, -1], brow: 0.75 * k, smile: 0.1, look: [0.7 * k, 0.05], blink: 0 }); }),
  span(938, 1196, (f, s) => { const P = s.place<Pier>("pier"); s.tune.wet = 1; P.l.forEach((l, i) => { l.k = i > 16 ? (i === 19 ? 1 : 0.03) : 0.85; l.m = i === 19 ? 1 : 0; }); P.wing[19] = { open: 0.75, beat: 0.1 }; P.row = 1.7; const p: V3 = [0.12, 0, 134.7]; s.people.add(NELL, idle(f, 4, { at: p, yaw: 0.35, head: [-0.12, 0.1, 0], hL: [0.2, 0.93, 0.13], hR: [-0.2, 0.93, 0.13] })); steam(s.steam, f, [p[0] + 0.05, 1.62, p[2] + 0.2], { n: 4, h: 0.4, w: 0.16, a: 0.10, c: "#9FDCFF" }); }),
  span(1196, 1584, (f, s) => { const R = s.place<SwitchRoom>("sw"); R.warm = 0.55; R.m = { ...R.m, open: 0.55 + 0.1 * Math.sin(f * 0.02), k: 0.95 }; s.tune.exp = 1 + 0.12 * pulse(f, 1290, 1480); }),
];
