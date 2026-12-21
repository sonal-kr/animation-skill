/** The whole film as one list of shots on the global clock. */
import type * as THREE from "three";
import { P01 } from "./parts/p01";
import { P02 } from "./parts/p02";
import { P03 } from "./parts/p03";
import { P04 } from "./parts/p04";
import { P05 } from "./parts/p05";
import { P06 } from "./parts/p06";
import { P07 } from "./parts/p07";
import { P08 } from "./parts/p08";
import { P09 } from "./parts/p09";
import { P10 } from "./parts/p10";
import { P11 } from "./parts/p11";
import { P12 } from "./parts/p12";
import { P13 } from "./parts/p13";
import { DEV } from "./three/dev";
import { Movie, type Shot } from "./three/kit";

export const SHOTS: Shot[] = [...P01, ...P02, ...P03, ...P04, ...P05, ...P06, ...P07, ...P08, ...P09, ...P10, ...P11, ...P12, ...P13];
export const createMovie = (env: THREE.Texture) => new Movie(env, SHOTS);
export const createDev = (env: THREE.Texture) => new Movie(env, [...SHOTS, ...DEV]);
