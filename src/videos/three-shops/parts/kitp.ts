/** Things that many shots share: crowds, robot poses, the look of each place in each week. */
import { BARISTA, CLAUDE, GPT, GROK, local, NADIA } from "../cast";
import { LANE, PAL } from "../palette";
import { AT, K, type Stage } from "../stage";
import { FLOOR, KIOSK, type Station } from "../sets/station";
import { type Market, STALL } from "../sets/market";
import { FRONT, QUAY, type River } from "../sets/river";
import type { Dice, Roll } from "../sets/dice";
import type { Look } from "../three/people";
import { idle, mixP, type Pose, walk } from "../three/pose";
import { clamp01, inOut, lerp, lin, rnd, ss, type V3 } from "../three/kit";
import { steam } from "../three/fx";
export { AT, BARISTA, clamp01, CLAUDE, FLOOR, FRONT, GPT, GROK, idle, inOut, K, KIOSK, LANE, lerp, lin, local, mixP, NADIA, PAL, QUAY, rnd, ss, STALL, steam, walk };
export type { Market, Pose, River, Roll, Stage, Station, V3 };
const mod = (a: number, n: number) => ((a % n) + n) % n;
/** walkers along x (axis 0) or z (axis 1); lanes = the other coordinate; dir 0 = both ways */
export function flow(s: Stage, f: number, n: number, o: { a: number; b: number; lanes: number[]; axis?: 0 | 1; y?: number; seed?: number; speed?: number; dir?: 1 | -1 | 0; spread?: number; look?: Partial<Look>; pose?: (i: number) => Pose; skip?: (p: V3) => boolean; prop?: (i: number, r: ReturnType<Stage["people"]["add"]>) => void }) { const L = o.b - o.a, sd = o.seed ?? 0; for (let i = 0; i < n; i++) { const k = i + sd * 31, dir = o.dir || (i % 2 ? 1 : -1), sp = (o.speed ?? 0.021) * (0.85 + 0.35 * rnd(k, 1)), d = rnd(k, 2) * L + f * sp * dir, u = o.a + mod(d, L), c = o.lanes[i % o.lanes.length] + (rnd(k, 3) - 0.5) * (o.spread ?? 0.9), p: V3 = o.axis ? [c, o.y ?? 0, u] : [u, o.y ?? 0, c]; if (o.skip?.(p)) continue; const lk = local(k, o.look), kd = lk.b.startsWith("kid") ? 0.7 : 1; const r = s.people.add(lk, walk((d * dir) / (1.36 * (lk.s ?? 1) * kd) + rnd(k, 4), 1, { at: p, yaw: o.axis ? (dir > 0 ? 0 : Math.PI) : (dir * Math.PI) / 2, smile: 0.2 + 0.6 * rnd(k, 5), ...o.pose?.(k) })); o.prop?.(k, r); } }
/** people standing in a row behind each other */
export function queue(s: Stage, f: number, n: number, o: { p: V3; d: [number, number]; gap?: number; seed?: number; pose?: (i: number) => Pose }) { const a = Math.atan2(-o.d[0], -o.d[1]), g = o.gap ?? 0.72, l = Math.hypot(...o.d); for (let i = 0; i < n; i++) { const k = i + (o.seed ?? 0) * 31; s.people.add(local(k), idle(f, k, { at: [o.p[0] + (o.d[0] / l) * g * i + 0.08 * Math.sin(k * 5), o.p[1], o.p[2] + (o.d[1] / l) * g * i + 0.08 * Math.cos(k * 3)], yaw: a + 0.25 * (rnd(k, 1) - 0.5), smile: 0.5, ...o.pose?.(i) })); } }
/** the robot sits on a chair 0.49 high */
export const botSit = (o: Pose = {}): Pose => ({ hip: [0, 0, 0], chest: [0.04, 0, 0], aL: [0.13, 0.52, 0.6], aR: [-0.13, 0.52, 0.6], tL: 0.25, tR: 0.25, kL: [0.1, 1, 0.6], kR: [-0.1, 1, 0.6], hL: [0.3, 0.86, 0.34], hR: [-0.3, 0.86, 0.34], ...o });
/** a small wave */
export const wave = (f: number): Pose => ({ hR: [-0.5, 1.62 + 0.03 * Math.sin(f * 0.2), 0.3], fR: [0.35 * Math.sin(f * 0.22), 1, 0.1], pR: [0, 0, 1] });
// ── places by week ──
export function station(s: Stage, f: number, o: { day: number; mood: Parameters<Stage["day"]>[2]; open?: number; hall?: number; shop?: number; train?: number; b?: number; at?: V3; sun?: [number, number]; exp?: number; busy?: number }) { s.go([AT.station[0], FLOOR, AT.station[2]]); const p = s.set<Station>("station"), m = s.day(f, o.day, o.mood, { at: o.at ?? [0, 0, 14], b: o.b ?? 18, mir: FLOOR, train: o.train, sun: o.sun, exp: o.exp, busy: o.busy }); p.set({ week: o.day <= 7 ? 1 : o.day <= 14 ? 2 : o.day <= 21 ? 2 : 4, open: o.open, hall: o.hall ?? 0.35 + 0.65 * Math.min(1, m.win), shop: o.shop ?? 1 }); return p; }
/** ChatGPT and the barista behind the round counter */
export function crew(s: Stage, f: number, gpt: Pose = {}, bar: Pose = {}) { const g = s.people.add(GPT, idle(f, 1, { at: [KIOSK[0] + 0.62, 0.42, KIOSK[2] + 0.95], yaw: 0.35, smile: 0.7, ...gpt })), b = s.people.add(BARISTA, idle(f, 2, { at: [KIOSK[0] - 0.72, 0, KIOSK[2] + 0.72], yaw: -0.35, smile: 0.5, ...bar })); return { g, b }; }
export function market(s: Stage, f: number, o: { day: number; mood: Parameters<Stage["day"]>[2]; lights?: number; light?: number; burn?: number; drawer?: number; stalls?: boolean; lanterns?: number; stains?: number; patio?: boolean; jet?: number; hole?: number; lid?: number; fill?: number; hat?: number; b?: number; at?: V3; wet?: number; flash?: number; exp?: number; busy?: number; mir?: boolean }) { s.go([AT.market[0], 0.06, AT.market[2]]); const p = s.set<Market>("market"); s.day(f, o.day, o.mood, { at: o.at ?? [0, 0, 2], b: o.b ?? 20, mir: o.mir === false ? null : 0.06, flash: o.flash, exp: o.exp, busy: o.busy }); p.set(f, { lights: o.lights ?? 1, stalls: o.stalls, lanterns: o.lanterns, jet: o.jet, lid: o.lid, fill: o.fill ?? (o.day <= 7 ? 0 : o.day <= 18 ? 0.33 : 1), hat: o.hat }); p.kitchen.set(f, { light: o.light ?? 1, burn: o.burn ?? 1, drawer: o.drawer, stains: o.stains ?? (o.day >= 29 ? 0 : 1), patio: o.patio ?? o.day >= 29, hole: o.hole }); return p; }
/** light of the stall and the square */
export const marketLamps = (s: Stage, k = 1, sq = 1) => { s.lamp([STALL[0], 2.6, STALL[2] - 1.5], 9 * k); s.lamp([STALL[0] + 1, 4.2, STALL[2] - 4], 24 * k, "#FF8AC8"); s.lamp([STALL[0] - 0.4, 1.9, STALL[2] + 0.5], 2.2 * k, "#FFB060"); if (sq > 0) { s.lamp([9, 6, 0], 110 * sq); s.lamp([-13, 6, -4], 90 * sq); } };
export function river(s: Stage, f: number, o: { day: number; mood: Parameters<Stage["day"]>[2]; lamps?: number; clean?: number; orbit?: number; shut?: number; run?: number[]; lines?: number; flags?: boolean; uniforms?: boolean; b?: number; at?: V3; sun?: [number, number]; flash?: number; exp?: number; amb?: number; wet?: number; inside?: boolean }) { s.go([AT.river[0], QUAY, AT.river[2]]); const p = s.set<River>("river"), m = s.day(f, o.day, o.mood, { at: o.at ?? [0, 0, 4], b: o.b ?? 20, mir: 0.35, sun: o.sun, flash: o.flash, exp: o.exp }), wk = o.day <= 7 ? 1 : o.day <= 14 ? 2 : o.day <= 21 ? 3 : 4; p.set(f, { lamps: o.lamps ?? Math.min(1, m.win), clean: o.clean ?? 1, orbit: o.orbit ?? (wk >= 3 ? 1 : 0), shut: o.shut ?? (wk >= 3 ? 0 : 1), run: o.run ?? (wk === 1 ? [1] : wk === 2 ? [1, 1, 1, 1, 1, 1] : wk === 3 ? [1, 0, 1, 1] : [0, 1]), lines: o.lines ?? [0.3, 0.8, 0.12, 0.6][wk - 1], flags: o.flags ?? wk === 4, uniforms: o.uniforms ?? wk === 4, fog: s.air.fog, amb: o.amb ?? (m.win > 0.9 ? 0.5 : 0.9) }); if (o.inside !== false) { s.lamp([-15, 2.75, -0.4], 15 * (o.clean ?? 1)); s.lamp([-18.4, 2.75, -1], 10 * (o.clean ?? 1)); } return p; }
export const orbitLamps = (s: Stage, k = 1) => { s.lamp([15, 2.7, 0], 26 * k, "#F0FFE0"); s.lamp([8.4, 3.1, -0.6], 18 * k, "#D8FFC0"); };
/** one of the twelve rolls */
export const roll = (s: Stage, f: number, o: Roll) => { const d = s.set<Dice & { root: import("three").Group }>("dice"); d.root.position.copy(s.base); return d.draw(s, f, o); };
/** THE bridge camera, the same in every bridge shot */
export const BCAM = (f0: number, f1: number) => [K(f0, [-60, 16, 40], [50, 40, 330], 44), K(f1, [-52, 17.5, 56], [50, 40.5, 330], 42.5)];
