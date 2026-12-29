/** Shortcuts for writing shots. */
import * as THREE from "three";
import { from, say, SHOT, to } from "../cues";
import type { DieState } from "../sets/dice";
import { type Cut, type Gate, K, type Key, type KeyOpt, type Pane, type Shot, type Stage } from "../stage";
import { clamp01, lerp, rnd, ss, type V3 } from "../three/kit";
import type { Look } from "../three/people";
import { idle, mixP, type Pose, sit, talk, walk } from "../three/pose";
import { inHand, mat, type Things } from "../things";
export { clamp01, from, K, lerp, rnd, say, SHOT, ss, to, inHand, mat, idle, mixP, sit, talk, walk, THREE }; export type { Cut, DieState, Gate, Key, KeyOpt, Look, Pane, Pose, Shot, Stage, Things, V3 };
export const PI = Math.PI;
/** several shots drawn by one function, so that nothing changes between them */
export const span = (a: number, b: number, draw: (f: number, s: Stage, T: Things) => void): Shot => ({ n: 0, a, b, draw: (f, s) => draw(f, s, s.place<Things>("things")) });
/** 0 to 1 between frames a and b, soft at both ends */
export const e = (f: number, a: number, b: number) => ss(f, a, b);
/** up at a, down at b */
export const pulse = (f: number, a: number, b: number, i = 20, o = 20) => ss(f, a, a + i) * (1 - ss(f, b - o, b));
export const mix = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
/** straight way through points at given frames, soft at every stop */
export const way = (f: number, ...k: [number, V3][]): V3 => { if (f <= k[0][0]) return k[0][1]; for (let i = 1; i < k.length; i++) if (f < k[i][0]) return mix(k[i - 1][1], k[i][1], ss(f, k[i - 1][0], k[i][0])); return k[k.length - 1][1]; };
export const num = (f: number, ...k: [number, number][]): number => way(f, ...k.map(([a, v]) => [a, [v, 0, 0]] as [number, V3]))[0];
/** a heavy lamp or lever: snaps on with a flash and settles */
export const clack = (f: number, a: number) => (f < a ? 0 : 1 + 1.1 * Math.exp(-(f - a) / 9) - (f - a < 2 ? 0.5 : 0));
/** a short tremble that dies away */
export const shake = (t: number, k = 1, w = 1.4) => (t < 0 ? 0 : k * Math.exp(-t / 13) * Math.sin(t * w));
/** world point as seen by a person: use for hands. kid = true for Theo */
export const loc = (at: V3, yaw: number, p: V3, sc = 1, kid = false): V3 => { const c = Math.cos(yaw), s = Math.sin(yaw), x = p[0] - at[0], z = p[2] - at[2], k = 1 / (sc * (kid ? 0.70455 : 1)); return [(x * c - z * s) * k, (p[1] - at[1]) * k, (x * s + z * c) * k]; };
/** turn that makes a person at a face b */
export const face = (a: V3, b: V3) => Math.atan2(b[0] - a[0], b[2] - a[2]);
/** two bones for a hand on a point: palm offset so that the fingertips and not the wrist arrive */
export const tip = (at: V3, yaw: number, p: V3, o: { sc?: number; kid?: boolean; back?: number; from?: V3 } = {}): V3 => { const q = loc(at, yaw, p, o.sc, o.kid), d = o.back ?? 0.13, sh = o.from ?? [q[0] > 0 ? 0.17 : -0.17, 1.36, 0], l = Math.hypot(q[0] - sh[0], q[1] - sh[1], q[2] - sh[2]) || 1; return [q[0] - ((q[0] - sh[0]) / l) * d, q[1] - ((q[1] - sh[1]) / l) * d, q[2] - ((q[2] - sh[2]) / l) * d]; };
/** walk along a line: position, turn and phase for frame f; v metres per frame */
export const stroll = (f: number, a: V3, b: V3, f0: number, v: number, o: Pose = {}, seed = 0): Pose => { const L = Math.hypot(b[0] - a[0], b[2] - a[2]), d = Math.max(0, Math.min(L, (f - f0) * v)), k = d / L, go = clamp01(Math.min(d, L - d) / 0.35), kk = clamp01(v / 0.026) ** 0.5, w = walk((f - f0) * v / (1.35 * kk) + seed, kk); const p: V3 = mix(a, b, k), base = go < 1 ? mixP(idle(f, seed), w, go) : w; return { at: p, yaw: face(a, b), ...base, ...o }; };
/** jumps from contact to contact, metres; returns the place and the way rolled */
export const hops = (f: number, P: { f: number; p: V3; h?: number }[]): { p: V3; d: number } => { let d = 0; if (f <= P[0].f) return { p: P[0].p, d }; for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], L = Math.hypot(b.p[0] - a.p[0], b.p[2] - a.p[2]); if (f < b.f) { const t = (f - a.f) / (b.f - a.f), h = b.h ?? 0; return { p: [lerp(a.p[0], b.p[0], t), lerp(a.p[1], b.p[1], h < 0 ? t * t : t) + (h > 0 ? 4 * h * t * (1 - t) : 0), lerp(a.p[2], b.p[2], t)], d: d + L * t }; } d += L; } return { p: P[P.length - 1].p, d }; };
export type Kind = "good" | "bad" | "disaster" | "great";
/** what the die and its ring show: ring from the word "odds", number on the spoken number, then the reaction */
export const roll = (f: number, o: { ring: number; odds: number; oddsAt: number; roll: number; num: number; at: number; end: number; kind: Kind }): Omit<DieState, "p" | "r"> => { const on = ss(f, o.ring, o.ring + 34), off = 1 - ss(f, o.end - 26, o.end), lit = ss(f, o.at - 5, o.at + 7), g = ss(f, o.at + 6, o.at + 46), bad = o.kind === "bad" ? g : o.kind === "disaster" ? 0.55 * g : 0; const spin = f >= o.roll && f < o.at + 6 ? clamp01((f - o.roll) / (o.at - 6 - o.roll)) : f >= o.at + 6 ? 1 : 0; const turns = (o.num / 100 + 2) * (1 - Math.pow(1 - spin, 2.4));
  return { k: 1 + (o.kind === "good" ? 0.7 * g : 0) + (o.kind === "great" ? 0.8 * g : 0), odds: o.odds * ss(f, o.oddsAt - 26, o.oddsAt + 6), ring: on, ringK: on * off, oddsK: ss(f, o.oddsAt - 4, o.oddsAt + 10) * off, bead: f >= o.roll ? (turns % 1) * 100 : undefined, num: o.num, ink: o.kind === "great" ? 1 : 0, numK: lit * (1 - ss(f, o.end - 18, o.end + 6)), grey: bad, crack: o.kind === "disaster" ? ss(f, o.at + 8, o.at + 20) : 0, burst: o.kind === "great" ? Math.max(0, 0.45 * ss(f, o.at, o.at + 8) - 0.37 * ss(f, o.at + 10, o.at + 70)) : 0 }; };
export const M4 = () => new THREE.Matrix4();
/** matrix of a person standing somewhere */
export const stand = (at: V3, yaw: number, s = 1) => new THREE.Matrix4().compose(new THREE.Vector3(...at), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw), new THREE.Vector3(s, s, s));
export const v3 = (v: THREE.Vector3): V3 => [v.x, v.y, v.z];
/** a shot n drawn from its first to its last frame */
export const shot = (n: number, draw: (f: number, s: Stage, T: Things) => void, m = n): Shot => span(from(n), to(m), draw);
/** camera keys only */
export const cams = (...keys: Key[]): Shot => ({ n: 0, a: 0, b: 0, keys, draw: () => 0 });
/** a gate at frame f: dive into pane a and come out of pane b */
export const dive = (f: number, a: Gate["a"], b: Gate["b"], o: Partial<Gate> = {}): Gate => ({ f, a, b, ...o });
/** back out: a is the view one leaves, b the surface that shows it in the next place */
export const out = (f: number, a: Gate["a"], b: Gate["b"], o: Partial<Gate> = {}): Gate => ({ f, a, b, rev: true, ...o });
/** a pane that hangs in the air of the next place at p and through which one travels along d; h = how tall the part of the world is that fits in it */
export const view = (p: V3, d: V3, h = 2, up?: V3): Pane => ({ p, n: [-d[0], -d[1], -d[2]], h, up });
/** robots walk: distance and turn along a line */
export const bwalk = (f: number, a: V3, b: V3, f0: number, f1: number) => { const L = Math.hypot(b[0] - a[0], b[2] - a[2]), k = clamp01((f - f0) / (f1 - f0)), p = mix(a, b, k); return { x: p[0], y: p[1], z: p[2], yaw: Math.atan2(b[0] - a[0], b[2] - a[2]), ...(k > 0 && k < 1 ? { walk: L * k, stride: 0.6 } : {}) }; };
export const V = (x: number, y: number, z: number): V3 => [x, y, z];
export const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
