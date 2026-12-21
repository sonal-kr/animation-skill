/** The whole film as one list of shots on the global clock. */
import type * as THREE from "three";
import { P01 } from "./parts/p01";
import { P02 } from "./parts/p02";
import { P03 } from "./parts/p03";
import { DEV } from "./three/dev";
import { Movie, type Shot } from "./three/kit";

export const SHOTS: Shot[] = [...P01, ...P02, ...P03];
export const createMovie = (env: THREE.Texture) => new Movie(env, SHOTS);
export const createDev = (env: THREE.Texture) => new Movie(env, [...SHOTS, ...DEV]);
