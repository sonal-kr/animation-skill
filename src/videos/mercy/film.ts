import type * as THREE from "three";
import { P01 } from "./parts/p01";
import { Stage } from "./stage";
export const SHOTS = [...P01];
export const createFilm = (_r: THREE.WebGLRenderer, env: THREE.Texture) => new Stage(env).load(SHOTS);
export const createDev = createFilm;
