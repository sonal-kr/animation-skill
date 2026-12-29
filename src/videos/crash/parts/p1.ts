/** S01 The offer: ferry, falling towers, tunnel, key; then day 1 out of the dark. */
import { nearT } from "./tower";
import { heightOf, type Hall, TOWERS } from "../sets/floor";
import { ctrl, CT, type Ctrl } from "../sets/ctrl";
import { ferryM, FER, type Ferry, SEATS } from "../sets/river";
import { tun, type Tunnel, vau, type Vault, VT } from "../sets/under";
import { PELL } from "../market";
import { HANG, HOLD, noor, phoneM, reach, riders, savings, UP, WORKER } from "./folk";
import { add, bwalk, cams, clamp01, type Cut, dive, e, from, idle, K, lerp, mat, mix, num, PI, pulse, rnd, say, shake, type Shot, shot, span, THREE, view, v3, V, type V3, way } from "./kit";
void heightOf; void TOWERS; void savings; void idle; void mat; void rnd; void add; void UP; void nearT;
const F = from, fer = ferryM, HERO = 21, SH = SEATS[HERO], sat = (f: number): V3 => v3(new THREE.Vector3(SH.x - 0.02, FER.fl, SH.z).applyMatrix4(fer(f)));
const phonePane = (f: number) => { const M = phoneM(sat(f), PI / 2, true), p = new THREE.Vector3(0, 0.026, 0.0056).applyMatrix4(M), n = new THREE.Vector3(0, 0, 1).transformDirection(M), u = new THREE.Vector3(0, 1, 0).transformDirection(M); return { p: v3(p), n: v3(n), up: v3(u), h: 0.104 }; };
export const CLICK = say(4, "cheap") + 14;
/** cube on the vault table, the place of the three silhouettes, the cup beside Pell's tower */
const CUBE: V3 = vau(-0.05, VT.th + 0.30, 0.25), SIL = [V(-2.1, 0, 20), V(0, 0, 20), V(2.1, 0, 20)]; export const CUP: V3 = [PELL[0] + 0.17, 0.002, PELL[2] + 0.05];
const CIN6 = vau(3.5, 0, 0.2), YC = -PI / 2 + 0.25, MOUTH: V3 = [CIN6[0] + Math.sin(YC) * 0.1, CIN6[1] + 1.52, CIN6[2] + Math.cos(YC) * 0.1];
export const C1: Cut[] = [
  dive(F(2), phonePane, view([0, 4.6, 40], [0, 0, -1], 3), { asp: 0.76, corner: 0.12, c: "#FFC22E", k: 1.4, i: 44 }),
  dive(F(3), { p: [0, 0.03, 0], n: [0, 1, 0], up: [0, 0, -1], h: 13 }, view(tun(0, 2.2, 3.4), [0, 0, -1], 4.6), { asp: 1, round: 1, c: "#CFF2FF", k: 0.8, i: 34 }),
  dive(F(4), { p: tun(0, 2.2, -70 + 0.27), n: [0, 0, 1], h: 0.64 }, view(ctrl(2.35, 1.72, 1.55), [0.30, -0.10, 1], 0.8), { asp: 1, round: 1, c: "#46FF9E", k: 0.8, i: 30 }),
  { f: CLICK + 3, dark: 5, back: 26 },
  dive(F(6), () => ({ p: [0, 1.06 + 0.02, BOT5(F(6)).z - 0.42 - 0.215], n: [0, 0, -1], h: 0.42 }), view(vau(0, 1.55, 3.6), [0, -0.06, -1], 1.5), { asp: 1, c: "#FFC22E", k: 1.2, rim: "#FFE9A8", solid: true }),
  dive(say(6, "one", 2) - 4, { p: MOUTH, n: [Math.sin(YC), 0.0, Math.cos(YC)], h: 0.05 }, view([0, 1.7, 34], [0, 0, -1], 2.2), { asp: 2.2, c: "#FF5A1C", k: 2, i: 40 }),
  dive(F(8), { p: [CUP[0], CUP[1] + 0.079, CUP[2]], n: [0, 1, 0], up: [-1, 0, 0], h: 0.066 }, view([520, -1.7, 66], [-1, 0, 0.0], 3.2), { asp: 1, round: 1, c: "#3A1E10", k: 1, i: 44, o: 44 }),
];
const BOT5 = (f: number) => bwalk(f, [0, 0, 52], [0, 0, 30], F(5) - 40, F(5) + 268);
const H = (x: number, y: number, z: number): V3 => [x, y, z];
export const S1K = cams(
  K(0, [10.0, 2.45, 0.1], [2, 2.0, 0], 48, { on: fer }), K(70, [8.3, 2.4, 0.05], [0, 1.95, -0.1], 48, { on: fer }), K(176, [4.2, 2.42, 0.0], [-3, 1.95, -0.6], 46, { on: fer }), K(232, [2.3, 2.62, -0.45], [1.5, 1.95, -1.5], 44, { on: fer }), K(268, [1.12, 2.62, -1.02], [1.85, 1.85, -1.5], 42, { on: fer }), K(300, [1.0, 2.5, -1.3], [1.85, 1.8, -1.5], 42, { on: fer }),
  K(330, H(0, 4.8, 38), H(0, 6, 0), 58), K(400, H(0.4, 3.4, 20), H(-1.2, 6.4, -10), 60), K(460, H(-1.6, 5.4, 4), H(3, 6.0, -20), 60), K(520, H(0.0, 11, -0.6), H(0, 2, -3.0), 56), K(556, H(0, 11.5, 0.2), H(0, 0, -0.1), 54),
  K(596, tun(0, 2.0, -2), tun(0, 2.0, -30), 62), K(690, tun(0, 2.1, -64), tun(0, 2.2, -72), 54),
  K(726, ctrl(1.75, 1.78, 1.25), ctrl(2.75, 1.58, 3.0), 38), K(820, ctrl(2.05, 1.72, 1.75), ctrl(2.96, 1.55, 3.0), 32, { ap: 0.010 }), K(CLICK, ctrl(2.55, 1.60, 2.52), ctrl(2.97, 1.52, 3.0), 30, { ap: 0.012 }),
  K(CLICK + 4, H(0, 1.3, 25), H(0, 1.6, 48), 46), K(1060, H(-1.9, 1.25, 25.5), H(0.1, 1.5, 44), 44), K(1200, H(-1.2, 1.35, 25.6), H(0, 1.35, 33), 40), K(1310, H(0, 1.2, 27.0), H(0, 1.1, 30), 36),
  K(1360, vau(-0.35, 1.5, 2.3), vau(0, 1.30, 0), 38, { ap: 0.008 }), K(1470, vau(0.45, 1.42, 1.75), vau(-0.05, 1.26, 0.2), 34, { ap: 0.010 }), K(1522, vau(1.1, 1.55, 1.8), vau(2.2, 1.45, 0.4), 38), K(1580, vau(1.75, 1.62, 0.85), vau(3.5, 1.52, 0.2), 32), K(1645, vau(2.15, 1.58, 0.62), MOUTH, 28, { ap: 0.006 }),
  K(1690, H(0, 1.3, 25.6), H(0, 1.75, 16), 44), K(1750, H(0, 1.2, 25.0), H(0, 1.8, 16), 44), K(1900, H(0.5, 1.15, 24.9), H(0, 1.55, 18), 44), K(2030, H(-0.4, 1.1, 24.4), H(-0.2, 1.5, 18), 42), K(2090, H(-12, 2.6, 41), H(-30, 0.4, 46), 44), K(2150, H(-27.6, 0.9, 46.9), H(PELL[0], 0.06, PELL[2]), 36), K(2200, H(PELL[0] + 0.62, 0.30, PELL[2] + 0.42), H(PELL[0] + 0.08, 0.05, PELL[2]), 34),
);
const three = (f: number, s: import("../stage").Stage, T: import("./kit").Things, o: (w: 0 | 1 | 2) => Partial<Parameters<typeof T.bot>[2]> & { x: number; z: number; yaw: number }) => { for (const w of [0, 1, 2] as const) T.bot(w, f, { ...o(w) } as Parameters<typeof T.bot>[2], s); };
export const S1: Shot[] = [
  S1K,
  shot(1, (f, s, T) => { s.sky("sparkle"); s.sharp = 14; const t0 = say(1, "offer") - 8, on = (_i: number, row: number) => e(f, t0 + row * 4, t0 + row * 4 + 9); s.place<Ferry>("ferry"); riders(f, s, T, fer(f), { on, hero: { [HERO]: { ...WORKER, noHead: f > F(2) - 25 } } }); for (let r = 0; r < FER.rows; r++) { const k = on(0, r); if (k > 0.05) for (const z of [-2, 2]) { const p = v3(new THREE.Vector3(8.9 - r * 1.42, 1.85, z).applyMatrix4(fer(f))); s.glow(p, 0.05 * k, "#FFC22E"); if (r % 5 === 2) s.lamp(p, 2.2 * k, "#FFC040", 3.5); } } T.gulls.flock(f, [10, 9, 96], 9, 18, 1, 1.3); }),
  shot(2, (f, s, T) => { s.sky("sparkle"); s.sharp = 60; const h = s.place<Hall>("hall"); h.shake = pulse(f, 330, 520, 20, 40); h.life = 0.9; h.run = e(f, 330, 380); void T; }),
  shot(3, (f, s) => { const U = s.place<Tunnel>("tunnel"); U.shut = 1; U.gateZ = -70; void f; }),
  span(F(4), CLICK + 3, (f, s, T) => { s.sky("sparkle"); const C = s.place<Ctrl>("ctrl"); C.keyIn = 1; C.turn = e(f, CLICK - 12, CLICK); C.lamps = 0.5; hand4(f, s, T, C.turn); const h = s.place<Hall>("hall"); h.redK = 1; }),
  span(CLICK + 3, F(6), (f, s, T) => { s.sky("morning"); s.sharp = 34; s.sharpAt = [0, 0, 30]; const h = s.place<Hall>("hall"), t = f - 960; h.redK = 0; h.dark = 1 - e(t, 6, 60); h.pulse = { x: 0, z: 50, r: t * 0.6, k: 1.1 * pulse(f, 966, 1090, 20, 60), c: "#FFF2D8" }; h.door = 1 - e(f, 1040, 1130); const up = e(f, say(5, "crash") - 14, say(5, "crash") + 20) * (1 - e(f, 1282, 1312)); three(f, s, T, (w) => { const b = BOT5(f); return { ...b, x: (1 - w) * -1.25, z: b.z + Math.abs(w - 1) * 0.55, head: [0, -0.55 * up], L: { ...HOLD.L!, p: [0.225, 1.02, 0.42] }, R: { ...HOLD.R!, p: [-0.225, 1.02, 0.42] }, joy: w === 0 ? 0.25 : 0, open: 1 + 0.1 * up } as never; }); for (const w of [0, 1, 2] as const) { const b = BOT5(f), z = b.z + Math.abs(w - 1) * 0.55 - 0.42; T.cubeAt(w, [(1 - w) * -1.25, 1.08, z], 0.42); s.lamp([(1 - w) * -1.25, 1.1, z - 0.3], 2.4, ["#2FF0B4", "#FFC22E", "#FF5A1C"][w], 4); } }),
  span(F(6), say(6, "one", 2) - 4, (f, s, T) => { const U = s.place<Vault>("vault"), t = say(6, "half"), k = f - t, gap = f < t ? 0 : 0.10 * (1 - Math.exp(-k / 7)) + 0.015; U.fill = 1; T.cubeM[1].uniforms.cr.value = e(f, t - 26, t); const b = shake(k, 0.02), dz = CUBE; const r = 0.16 * e(f, t, t + 16); if (f < t) T.cubeAt(1, [dz[0], dz[1] + 0.01 * Math.sin(f * 0.06), dz[2]], 0.44); else { T.halfCube(1, [dz[0], dz[1] + b - 0.04 * e(f, t, t + 20), dz[2]], 0.44, -1, gap, [0, 0, r]); T.halfCube(1, [dz[0], dz[1] - b - 0.06 * e(f, t, t + 24), dz[2]], 0.44, 1, gap, [0, 0, -r]); if (k < 40) { s.shine(dz, 2.4, 0.8 * Math.exp(-k / 9), "#FFD98A", 1.6); for (let i = 0; i < 26; i++) { const a = i * 2.4, v = 0.03 * (0.4 + rnd(i, 1)); s.shine([dz[0] + Math.cos(a) * v * k, dz[1] + 0.03 * (rnd(i, 2) - 0.2) * k - 0.0009 * k * k, dz[2] + Math.sin(a) * v * k], 0.035, 1 - k / 40, "#FFE2A0", 2); } } }
    const sad = e(f, t, t + 20); T.bot(1, f, { x: vau(0, 0, 0)[0] - 0.1, y: vau(0, 0, 0)[1], z: vau(0, 0, 0)[2] - 1.95 + 0.0, yaw: 0, L: { p: [0.42, 1.02, 0.30], f: [-0.2, -0.2, 1], n: [0, -1, 0], g: "flat" }, R: { p: [-0.42, 1.02, 0.30], f: [0.2, -0.2, 1], n: [0, -1, 0], g: "flat" }, lean: 0.10, head: [0.05, 0.22], open: 1 + 0.25 * sad, tilt: -0.25 + 0.9 * sad, dark: 0.5 }, s);
    const c = e(f, say(6, "allowed") - 22, say(6, "lie") - 4); T.bot(2, f, { x: CIN6[0], y: CIN6[1], z: CIN6[2], yaw: YC, R: reach(HANG(-1), { p: [-0.10, 1.44, 0.25], f: [0.75, 0.55, -0.1], n: [0.1, -0.1, -1], g: "flat", e: [-1, -0.7, 0] }, c * (1 - e(f, 1628, 1650))), mouth: 1.1 * (1 - 0.75 * c) + 0.8 * e(f, 1630, 1650), head: [0, 0.05], tilt: -0.3 + 0.6 * c, dark: 0.7 }, s); s.lamp(add(CIN6, [-0.9, 1.9, 0.9]), 3, "#FFB070", 4); }),
  span(say(6, "one", 2) - 4, F(8), (f, s, T) => { s.sky("night"); s.sharp = 40; const h = s.place<Hall>("hall"), cr = say(6, "actually"), lit = e(f, say(7, "saved") - 30, say(7, "city")); h.redK = 0; h.dark = 1 - 0.35 * lit; s.tune.exp = 1.12; const back = 1 - e(f, say(7, "saved") - 40, say(7, "saved") + 20); s.glow([0, 3.2, 8], 9 * back, "#4FA0F0"); s.lamp([0, 6, 7], 170 * back, "#7FC4FF", 34); s.lamp([-6, 9, -2], 170 * back, "#7FC4FF", 34); s.lamp([6, 9, -2], 170 * back, "#7FC4FF", 34); s.shine([0, 2.4, 6], [22, 9], 0.55 * back, "#3F90E8", 1); h.own = (i, q, t) => (Math.abs(t.x) < 7 && t.z < 8 && t.z > -12 ? q * (1 - 0.82 * fallIn(f - cr - (i % 5) * 3)) : q); h.pulse = { x: 0, z: -6, r: 5, k: 3.4 * back, c: "#7FC4FF" };
    const sl = e(f, say(7, "two") - 10, say(7, "same") + 10), g = 1 - e(f, 1660, 1700); void g; const X = [lerp(-2.1, 0.95, sl), lerp(0, -1.7, sl), lerp(2.1, 1.0, sl)], first = f < F(7) - 40; three(f, s, T, (w) => ({ x: first ? (w === 1 ? 0 : 99) : X[w], y: first && w !== 1 ? -50 : 0, z: SIL[w][2] + (w === 0 ? -0.35 * sl : 0), yaw: 0, light: 0.0, dark: 0, ...(sl > 0 && sl < 1 ? { side: 0.05 * Math.sin(sl * PI) } : {}) })); void SIL;
    pell(T, f); s.spotAt([PELL[0] + 3.5, 6, PELL[2] + 1.5], PELL, 16 * lit, "#FFE2B0", 0.10, 0.9); s.glow([PELL[0], 0.3, PELL[2]], 0.02 * lit, "#FFD08A"); }, ),
];
const fallIn = (t: number) => { const u = clamp01(t / 42); return u * u; };
/** the coffee cup that stands beside Pell's tower; two when business is best */
export const pell = (T: import("./kit").Things, f: number) => { T.cupAt(mat(CUP, [0, 0.4, 0], 1), "#FFFFFF"); COFFEE.push([CUP[0], CUP[1] + 0.078, CUP[2]]); if (f > 14300 && f < 28000) T.cupAt(mat([CUP[0], CUP[1] + 0.105, CUP[2]], [0, 1.2, 0], 1), "#FFFFFF"); };
export const COFFEE: V3[] = [];
/** Noor's hand on the key: used in the first minute and again when it really happens */
export function hand4(f: number, s: import("../stage").Stage, T: import("./kit").Things, turn: number) { const at = ctrl(3.18, 0, 2.38), yaw = -0.18, q = CT.lock, l: V3 = [q[0], q[1] - 0.02, q[2] - 0.075], loc = (p: V3): V3 => { const c = Math.cos(yaw), n = Math.sin(yaw), x = p[0] - at[0], z = p[2] - at[2]; return [x * c - z * n, p[1] - at[1], x * n + z * c]; }, w = loc([l[0] - 0.02, l[1] - 0.09, l[2] - 0.085]); noor(f, s, at, yaw, { hR: w, fR: [0.25 + 0.35 * turn, 0.75 - 0.3 * turn, 0.6], pR: [0.9, -0.1 - 0.5 * turn, 0.1], eR: [-0.8, -0.6, -0.2], head: [0.10, 0.18, 0], look: [-0.25, -0.25], brow: 0.55, smile: -0.2, hL: [0.2, 0.95, 0.2] }); void T; void num; void way; void mix; }
