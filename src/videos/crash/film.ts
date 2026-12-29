/** The whole film as one world and one camera. */
import type * as THREE from "three";
import { City } from "./sets/city";
import { Hall } from "./sets/floor";
import { K, Stage, type Shot, type Cut } from "./stage";
import type { World } from "./three/engine";
import type { MoodName } from "./three/mood";
export const SHOTS: Shot[] = [], CUTS: Cut[] = [];
const DEV: MoodName[] = ["dawn", "morning", "noon", "golden", "windy", "dusk", "night", "storm", "stormNight", "sparkle", "fogNight", "fogDawn", "clean", "lab"];
export const createFilm = async (r: THREE.WebGLRenderer): Promise<World> => new Stage(r, SHOTS, CUTS, { city: (q) => new City(q), hall: (q) => new Hall(q) });
export const createDev = async (r: THREE.WebGLRenderer, _f: number): Promise<World> => { if (!SHOTS.length) SHOTS.push({ n: 0, a: 0, b: 0, keys: [K(0, [0, 30, 0], [0, 0, 10])], draw: () => 0 }, ...DEV.map((m, i): Shot => ({ n: i, a: 900000 + i * 100, b: 900100 + i * 100, draw: (_g, s) => { s.sky(m); s.sharp = s.eye.length() < 70 ? 60 : 150; if (m === "storm") { s.tune.wet = 1; s.tune.rain = 0.8; } } }))); return createFilm(r); };
