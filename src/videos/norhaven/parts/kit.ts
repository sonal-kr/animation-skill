/** Shortcuts for writing shots. at(n, w) = frame of shot n plus w (word offsets are printed by scripts/norhaven/timeline.py). */
import { SHOT } from "../cues";
import type { Shot, Stage } from "../stage";
import { K, ss, inOut, lerp, clamp01, type Key, type V3 } from "../three/kit";
import { TowerRoom } from "../sets/tower";
export const at = (n: number, w = 0) => SHOT[n].a + w, end = (n: number, w = 0) => SHOT[n].b + w;
export const shot = (n: number, draw: (f: number, s: Stage, t: number) => void): Shot => ({ a: SHOT[n].a, b: SHOT[n].b, draw: (f, s) => draw(f, s, f - SHOT[n].a) });
export const mix = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
export const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const T = TowerRoom.at;
/** the whole map from above */
export const MAP: { p: V3; l: V3; fov: number } = { p: [0, 850, 250], l: [0, 0, 18], fov: 43 };
/** straight camera between two views */
export const move = (a: number, b: number, p0: V3, l0: V3, f0: number, p1: V3, l1: V3, f1 = f0): Key[] => [K(a, p0, l0, f0), K(b, p1, l1, f1)];
/** a short tremble that dies away */
export const shake = (t: number, k = 1) => (t < 0 ? 0 : k * Math.exp(-t / 9) * Math.sin(t * 1.9));
/** 0 to 1 to 0, a small hop */
export const hop = (t: number, len: number) => (t <= 0 || t >= len ? 0 : Math.sin((t / len) * Math.PI));
export { K, ss, inOut, lerp, clamp01 }; export type { V3, Shot, Stage };
