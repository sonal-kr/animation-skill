/** The whole film as one world and one camera. */
import type * as THREE from "three";
import { City } from "./sets/city";
import { Hall } from "./sets/floor";
import { Robot, type Who } from "./three/robot";
import { K, Stage, type Shot, type Cut } from "./stage";
import type { World } from "./three/engine";
import type { MoodName } from "./three/mood";
export const SHOTS: Shot[] = [], CUTS: Cut[] = [];
const BOTS: Robot[] = [];
const DEV: MoodName[] = ["dawn", "morning", "noon", "golden", "windy", "dusk", "night", "storm", "stormNight", "sparkle", "fogNight", "fogDawn", "clean", "lab"];
export const createFilm = async (r: THREE.WebGLRenderer): Promise<World> => { const s = new Stage(r, SHOTS, CUTS, { city: (q) => new City(q), hall: (q) => new Hall(q) }); for (const w of [0, 1, 2] as Who[]) { const b = new Robot(w); await b.load(); BOTS.push(b); s.scene.add(b.root); } return s; };
export const createDev = async (r: THREE.WebGLRenderer, _f: number): Promise<World> => { if (!SHOTS.length) SHOTS.push({ n: 0, a: 0, b: 0, keys: [K(0, [0, 30, 0], [0, 0, 10])], draw: () => 0 }, ...DEV.map((m, i): Shot => ({ n: i, a: 900000 + i * 100, b: 900100 + i * 100, draw: (_g, s) => { s.sky(m); s.sharp = s.eye.length() < 70 ? 60 : 150; if (m === "storm") { s.tune.wet = 1; s.tune.rain = 0.8; } BOTS.forEach((b, k) => { b.detail(true); b.pose(_g, { x: (k - 1) * 0.95, z: 24, yaw: 0.15 * (1 - k), L: null, R: k === 0 ? { p: [-0.32, 1.52, 0.25], f: [0, 1, 0], n: [0, 0, 1], g: "open" } : k === 1 ? { p: [-0.2, 1.1, 0.34], f: [0.3, 0.2, 1], n: [0, 1, 0], g: "flat" } : null, joy: k === 0 ? 0.35 : 0, mouth: 1 }); }); } }))); return createFilm(r); };
