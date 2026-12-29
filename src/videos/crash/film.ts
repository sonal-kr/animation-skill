/** The whole film as one world and one camera. */
import type * as THREE from "three";
import { ALL } from "./cast";
import { City } from "./sets/city";
import { Bridge, Ctrl } from "./sets/ctrl";
import { Houses, Stadium } from "./sets/far";
import { Hall } from "./sets/floor";
import { Apart, Ferry } from "./sets/river";
import { Shop } from "./sets/shop";
import { Archive, Cafe, Square } from "./sets/square";
import { Lab, Press, Tunnel, Vault } from "./sets/under";
import { AT } from "./sets/world";
import { box, type Cut, K, type Shot, Stage } from "./stage";
import { Things } from "./things";
import type { World } from "./three/engine";
import type { MoodName } from "./three/mood";
import { CUTS, SHOTS } from "./parts/all";
const near = (n: string, p: number[], r: number[], d: number) => box(n, [p[0] - r[0], p[1] - (r[3] ?? 0), p[2] - r[2]], [p[0] + r[0], p[1] + r[1], p[2] + r[2]], d);
near("vault", AT.vault, [9, 9, 9], 60); near("press", AT.press, [8, 8, 8], 60); near("lab", AT.lab, [60, 40, 60], 60); near("tunnel", AT.tunnel, [3, 5, 150], 60); near("stadium", AT.stadium, [60, 45, 48], 420); near("houses", AT.houses, [70, 20, 30], 330); near("shop", AT.factory, [21, 11, 15], 260); near("cafe", AT.cafe, [8, 4, 8], 150); near("archive", AT.archive, [11, 12, 9], 130); near("square", AT.square, [42, 40, 52], 420); near("ctrl", AT.ctrl, [7, 4, 7], 210); near("bridge", AT.bridge, [9, 5, 8], 150); near("apart", AT.apart, [30, 42, 12], 520); near("city", [0, 0, 0], [1200, 400, 1200, 20], 60); near("hall", [0, 0, 0], [44, 50, 44], 1500);
export const build = async (r: THREE.WebGLRenderer, shots: Shot[], cuts: Cut[]): Promise<Stage> => { const T = new Things(); await T.load(); const s = new Stage(r, shots, cuts, { things: () => T, hall: (q) => new Hall(q), ctrl: () => new Ctrl(), bridge: () => new Bridge(), city: (q) => new City(q), square: () => new Square(), cafe: () => new Cafe(), archive: () => new Archive(), ferry: () => new Ferry(), apart: () => new Apart(), shop: () => new Shop(), stadium: () => new Stadium(), houses: () => new Houses(), vault: () => new Vault(), press: () => new Press(), lab: () => new Lab(), tunnel: () => new Tunnel() }); s.people.need(...ALL); return s; };
export const createFilm = (r: THREE.WebGLRenderer): Promise<World> => build(r, SHOTS, CUTS);
/** look tests: frames from 900000 on are empty places under each sky */
const DEV: MoodName[] = ["dawn", "morning", "noon", "golden", "windy", "dusk", "night", "storm", "stormNight", "sparkle", "fogNight", "fogDawn", "clean", "lab"];
export const createDev = async (r: THREE.WebGLRenderer, _f: number): Promise<World> => build(r, [...(SHOTS.length ? SHOTS : [{ n: 0, a: 0, b: 1, keys: [K(0, [0, 30, 0], [0, 0, 10])], draw: () => 0 }]), ...DEV.map((m, i): Shot => ({ n: i, a: 900000 + i * 100, b: 900100 + i * 100, draw: (f, s) => { s.sky(m); s.sharp = s.eye.length() < 70 ? 60 : 24; if (m === "storm") { s.tune.wet = 1; s.tune.rain = 0.8; } const L = s.places.get("lab") as Lab | undefined; if (L) L.show = (["sky", "tank", "birds", "pend", "model"] as const)[f % 5]; const A = s.places.get("shop") as Shop | undefined; if (A) { A.rows = 2; A.box = 1; A.page = 1; A.line = 1; } } }))], CUTS);
