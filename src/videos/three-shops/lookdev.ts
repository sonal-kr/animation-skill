import type * as THREE from "three";
import type { World } from "./three/engine";
import { BARISTA, CLAUDE, GPT, GREEN, GROK, local, NADIA, NEIGHBOUR, NURSE, OLDMAN } from "./cast";
import { type Shot, Stage, K } from "./stage";
import { idle, sit, walk } from "./three/pose";
/** 0 robots, 100 heroes, 200 crowd, 300 faces; 1000.. the bay by day and mood */
const SH: Shot[] = [
  { n: 0, a: 0, b: 100, draw: (f, s) => { s.go([0, 2.5, -6]); s.day(f, 1, f % 100 < 50 ? "day" : "night", { b: 5, mir: null }); [GPT, CLAUDE, GROK].forEach((o, i) => s.people.add(o, idle(f, i, { at: [(i - 1) * 1.05, 0, 0], yaw: (1 - i) * 0.25, smile: [0.3, 0.6, 1][i] }))); s.cam([K(0, [0, 1.3, 4.6], [0, 0.66, 0], 26)], f); } },
  { n: 1, a: 100, b: 200, draw: (f, s) => { s.go([0, 2.5, -6]); s.day(f, 1, f % 100 < 50 ? "golden" : "dusk", { b: 5, mir: null }); [NADIA, GREEN, BARISTA, NURSE, OLDMAN, NEIGHBOUR].forEach((o, i) => s.people.add(o, i === 0 ? walk(0.15, 1, { at: [(i - 2.5) * 0.85, 0, 0], smile: 0.8 }) : idle(f, i, { at: [(i - 2.5) * 0.85, 0, 0], smile: 0.5, ...(i === 1 ? { hR: [-0.2, 1.45, 0.42] } : i === 4 ? sit(0.45) : {}) }))); s.cam([K(0, [0, 1.5, 6.2], [0, 0.92, 0], 26)], f); } },
  { n: 2, a: 200, b: 300, draw: (f, s) => { s.go([0, 2.5, -6]); s.day(f, 1, "dawn", { b: 8, mir: null }); for (let i = 0; i < 26; i++) s.people.add(local(i), walk(i * 0.13 + f * 0.012, 1, { at: [((i % 9) - 4) * 0.95, 0, -Math.floor(i / 9) * 1.5], yaw: i % 3 ? 0 : 0.6 })); s.cam([K(0, [0, 1.8, 9], [0, 0.95, 0], 30)], f); } },
  { n: 3, a: 300, b: 400, draw: (f, s) => { s.go([0, 2.5, -6]); s.day(f, 1, "golden", { b: 3, mir: null }); [NADIA, GREEN, BARISTA].forEach((o, i) => s.people.add(o, idle(f, i, { at: [(i - 1) * 0.5, 0, 0], head: [0, 0, 0], smile: [0.8, 0.2, 0.6][i], jaw: [0, 0.35, 0][i], brow: [0.2, 0.8, 0][i], blink: 0 }))); s.cam([K(0, [0, 1.62, 2.1], [0, 1.5, 0], 26)], f); } },
  ...["dawn", "day", "golden", "dusk", "night", "storm", "calm", "fest"].map((m, i): Shot => ({ n: 10 + i, a: 1000 + i * 100, b: 1100 + i * 100, draw: (f, s) => { s.day(f, [1, 5, 12, 8, 20, 15, 23, 30][i], m, { b: 260, at: [0, 0, -100] }); if (m === "fest") s.works.draw(f, [0, 1, 2, 3].map((k) => ({ t: f - 40 - k * 9, p: [-60 + k * 80, 150 + 20 * (k % 2), 360], c: ["#FF42A6", "#FDD43B", "#00DCFF", "#AAFF00"][k] })), s.glows); s.cam([[K(0, [-60, 16, 40], [50, 40, 330], 44)], [K(0, [-60, 110, -330], [20, 40, 330], 44)], [K(0, [420, 120, 260], [-160, 60, -420], 40)]][Math.floor((f % 100) / 30) % 3], f, { near: 1 }); } })),
];
export const createLookDev = async (r: THREE.WebGLRenderer): Promise<World> => new Stage(r, SH, {});
