import type * as THREE from "three";
import { PARTS } from "./cues";
import { P01 } from "./parts/p01";
import { P02 } from "./parts/p02";
import { type Need, type Shot, Stage } from "./stage";
/** every part loads only the people and places it films */
export const FILM: { shots: Shot[]; need: Need[] }[] = [{ shots: P01, need: ["ida2", "docs", "nurses"] }, { shots: P02, need: ["ida1", "lab", "coast", "yard"] }];
export const createFilm = (_r: THREE.WebGLRenderer, env: THREE.Texture, n: number) => new Stage(env).load(FILM[n - 1].shots, FILM[n - 1].need);
/** look tests: the part that holds this frame */
export const createDev = (r: THREE.WebGLRenderer, env: THREE.Texture, f: number) => createFilm(r, env, PARTS.findIndex((p) => f >= p.start && f < p.end) + 1);
