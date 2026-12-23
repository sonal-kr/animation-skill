import type * as THREE from "three";
import { PARTS } from "./cues";
import { createLookDev } from "./lookdev";
import { MAKERS } from "./sets/index";
import { P1 } from "./parts/p1"; import { P2 } from "./parts/p2"; import { P3 } from "./parts/p3"; import { P4 } from "./parts/p4"; import { P5 } from "./parts/p5"; import { P6 } from "./parts/p6"; import { P7 } from "./parts/p7"; import { P8 } from "./parts/p8";
import { type Need, type Shot, Stage } from "./stage";
/** every part loads only the people and places it films */
export const FILM: Record<number, { shots: Shot[]; need: Need }> = {
  1: { shots: P1, need: { sets: ["tower", "gate", "street", "bridge"], tomas: ["t-stand"] } },
  2: { shots: P2, need: { sets: ["market", "tower", "roof", "gate"], tomas: ["t-pour", "t-cup"] } },
  3: { shots: P3, need: { sets: ["street", "lab", "tram", "tram2", "gate", "hall"], tomas: ["t-cup", "t-watch"] } },
  4: { shots: P4, need: { sets: ["farm", "print", "tower", "hall", "library", "market", "tram", "tram2", "tram3", "depot", "street", "gate"], tomas: ["t-cup"] } },
  5: { shots: P5, need: { sets: ["sea", "street", "tunnel", "cells", "tram", "tram2", "tram3"] } },
  6: { shots: P6, need: { sets: ["play", "lab", "canal", "tower", "bridge", "gate", "library", "tram2", "street", "sea"], tomas: ["t-cup", "t-watch"], hand: true } },
  7: { shots: P7, need: { sets: ["gate", "tram2", "farm", "street", "play", "market"], tomas: ["t-stand", "t-step", "t-sit", "t-slide"] } },
  8: { shots: P8, need: { sets: ["roof", "gate"], tomas: ["t-two", "t-sit"] } },
};
export const createFilm = (r: THREE.WebGLRenderer, env: THREE.Texture, n: number) => new Stage(r, env).load(FILM[n].shots, FILM[n].need, MAKERS, env);
/** look tests: frames from 900000 on are test pictures, all others belong to their part */
export const createDev = (r: THREE.WebGLRenderer, env: THREE.Texture, f: number) => f >= 900000 ? createLookDev(r, env) : createFilm(r, env, PARTS.findIndex((p) => f >= p.start && f < p.end) + 1);
