/** Test pictures: frame 900000 + 100 x number. Never part of the film. */
import type * as THREE from "three";
import { DAY88 } from "./blocks";
import { K } from "./three/kit";
import { MOOD } from "./sets/sky";
import { MAKERS } from "./sets/index";
import { type Shot, Stage } from "./stage";
const T = (n: number, draw: (f: number, s: Stage) => void): Shot => ({ a: 900000 + n * 100, b: 900100 + n * 100, draw });
export const LOOKS: Shot[] = [
  T(0, (f, s) => { const c = s.city; c.set(f, { mood: MOOD.night, key: "night", look: [0, 0, 0], r: 380, at: DAY88 }); c.cam([K(f, [40, 620, 190], [0, 0, 10], 42)], f, { near: 4, hand: 0 }); c.grade({ ao: 6, vignette: 0.5 }); }),
  T(1, (f, s) => { const c = s.city; c.set(f, { mood: MOOD.summer, key: "summer", look: [0, 0, 0], r: 380, at: 13000 }); c.cam([K(f, [-160, 210, 560], [20, 20, 0], 40)], f, { near: 2, hand: 0 }); c.grade({ ao: 6, vignette: 0.45 }); }),
  T(2, (f, s) => { const c = s.city; c.set(f, { mood: MOOD.dawn, key: "dawn", look: [0, 0, -40], r: 60, at: 13000, dust: 0.6 }); c.cam([K(f, [2.6, 1.9, 40], [-1, 6, -40], 48)], f, { near: 0.2, hand: 0 }); c.grade({ ao: 0.8 }); }),
  T(3, (f, s) => { const c = s.city; c.set(f, { mood: MOOD.black, key: "black", look: [0, 0, -40], r: 60, at: 41000, frost: 0.6 }); c.cam([K(f, [2.6, 1.9, 40], [-1, 6, -40], 48)], f, { near: 0.2, hand: 0 }); c.grade({ ao: 0.8 }); }),
  T(4, (f, s) => { const c = s.city; c.set(f, { mood: MOOD.dawn, key: "dawn", look: [0, 0, 8], r: 8, at: 13000 }); for (const w of [0, 1, 2] as const) s.bot(w, f, { x: -1.3 + w * 1.3, z: 8, yaw: (1 - w) * 0.25, R: w === 0 ? { p: [-0.36, 1.42, 0.28], f: [0, 1, 0.1], n: [0, 0, 1], g: "open" } : null }); s.teams[0].put([-2.6, 0, 7], 0.4); s.teams[1].put([2.4, 0, 6.6], -0.3, 0.2); c.cam([K(f, [0, 1.45, 14.2], [0, 1.0, 8], 30)], f, { hand: 0, focus: [0, 1.2, 8], blur: 0.22 }); c.faceAt([1, 2.6, 12.5], 5, "#FFE4C4"); c.grade({ ao: 0.25 }); }),
  T(5, (f, s) => { const c = s.city; c.set(f, { mood: MOOD.night, key: "night", look: [0, 0, 8], r: 8, at: 13000, lamp: { x: 0, z: 0, r: 900, k: 0.8 } }); s.bot(2, f, { x: 0, z: 8, yaw: 0.35, head: [0.1, 0.05, 0] }); c.cam([K(f, [0.35, 1.62, 9.5], [0, 1.42, 8], 34)], f, { hand: 0, focus: [0.02, 1.55, 8.1], blur: 0.3 }); c.faceAt([1, 2.0, 9.6], 1.2, "#FFD0A0"); c.grade({ ao: 0.12 }); }),
  T(6, (f, s) => { const c = s.city; c.set(f, { mood: MOOD.dawn, key: "dawn", look: [0, 0, 8], r: 8, at: 13000 }); s.tomas.pose(f, { body: "t-cup", x: 0, z: 8, yaw: 0.2, smile: 0.35, head: [0.02, -0.15, 0.02], flask: true }); c.cam([K(f, [0.25, 1.5, 10.6], [0, 1.15, 8], 38)], f, { hand: 0, focus: [0, 1.5, 8.1], blur: 0.3 }); c.faceAt([0.9, 2.1, 10.2], 2.2, "#FFE4C4"); c.grade({ ao: 0.12 }); }),
  T(7, (f, s) => { const c = s.city; c.set(f, { mood: MOOD.storm, key: "storm", look: [0, 0, 8], r: 40, at: 22000, wet: 1, rain: 1 }); s.bot(2, f, { x: 0.4, z: 26, yaw: 0.3, crouch: 0.05, lean: 0.12, head: [0, 0.35, 0], light: 0.35 }); c.cam([K(f, [2.6, 1.5, 33], [-0.5, 3.4, 4], 44)], f, { near: 0.2, hand: 0 }); c.grade({ ao: 0.5 }); }),
];
export const createLookDev = (r: THREE.WebGLRenderer, env: THREE.Texture) => new Stage(r, env).load(LOOKS, { sets: Object.keys(MAKERS), tomas: ["t-cup"] }, MAKERS, env);
