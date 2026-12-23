import type * as THREE from "three";
import type { World } from "./three/engine";
import { type Shot, Stage } from "./stage";
import { MAKERS } from "./sets";
import { P01 } from "./parts/p01";
import { P02 } from "./parts/p02";
import { P03 } from "./parts/p03";
import { P04 } from "./parts/p04";
import { P05 } from "./parts/p05";
import { P06, quietP06 } from "./parts/p06";
/** the whole film: every shot knows its frames; a place is built only when a frame needs it */
export const FILM: Shot[] = [...P01, ...P02, ...P03, ...P04, ...P05, ...P06];
export const createFilm = async (r: THREE.WebGLRenderer): Promise<World> => new Stage(r, FILM, MAKERS, quietP06);
/** look tests: frames from 1,000,000 on are the look development sheet */
export const createDev = async (r: THREE.WebGLRenderer, f: number): Promise<World> => (f >= 1000000 ? (await import("./lookdev")).createLookDev(r) : createFilm(r));
