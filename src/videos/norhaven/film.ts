import type * as THREE from "three";
import { PARTS } from "./cues";
import { createLookDev } from "./lookdev";
import { MAKERS } from "./sets/index";
import { type Need, type Shot, Stage } from "./stage";
/** every part loads only the people and places it films */
export const FILM: Record<number, { shots: Shot[]; need: Need }> = {};
export const createFilm = (r: THREE.WebGLRenderer, env: THREE.Texture, n: number) => new Stage(r, env).load(FILM[n].shots, FILM[n].need, MAKERS, env);
/** look tests: frames from 900000 on are test pictures, all others belong to their part */
export const createDev = (r: THREE.WebGLRenderer, env: THREE.Texture, f: number) => f >= 900000 ? createLookDev(r, env) : createFilm(r, env, PARTS.findIndex((p) => f >= p.start && f < p.end) + 1);
