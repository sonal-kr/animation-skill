import type * as THREE from "three";
import type { World } from "./three/engine";
import { type Shot, Stage } from "./stage";
import { MAKERS } from "./sets";
import { P01 } from "./parts/p01";
import { P02 } from "./parts/p02";
/** the whole film: every shot knows its frames; a place is built only when a frame needs it */
export const FILM: Shot[] = [...P01, ...P02];
export const createFilm = async (r: THREE.WebGLRenderer): Promise<World> => new Stage(r, FILM, MAKERS);
/** look tests: frames from 1,000,000 on are the look development sheet */
export const createDev = async (r: THREE.WebGLRenderer, f: number): Promise<World> => (f >= 1000000 ? (await import("./lookdev")).createLookDev(r) : createFilm(r));
