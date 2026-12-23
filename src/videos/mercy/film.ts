import type * as THREE from "three";
import { PARTS } from "./cues";
import { K } from "./three/kit";
import { P01 } from "./parts/p01";
import { P02 } from "./parts/p02";
import { P03 } from "./parts/p03";
import { P04 } from "./parts/p04";
import { P05 } from "./parts/p05";
import { P06 } from "./parts/p06";
import { P07 } from "./parts/p07";
import { P08 } from "./parts/p08";
import { P09 } from "./parts/p09";
import { type Need, type Shot, Stage } from "./stage";
/** every part loads only the people and places it films */
export const FILM: { shots: Shot[]; need: Need[] }[] = [{ shots: P01, need: ["ida2", "docs", "nurses"] }, { shots: P02, need: ["ida1", "lab", "coast", "yard"] },
  { shots: P03, need: ["nell", "reef", "class", "years"] }, { shots: P04, need: ["theo", "loom", "village", "coast", "oak", "fleet", "years"] }, { shots: P05, need: ["mara", "vault", "globe", "coast", "gate", "years"] },
  { shots: P06, need: ["jonah", "parlour", "kitchen", "coast", "red", "grave", "relics", "years"] }, { shots: P07, need: ["ida2", "rest", "docs", "lab", "relics", "ghosts"] }, { shots: P08, need: ["ida2", "rest", "father", "relics", "winter"] },
  { shots: P09, need: ["ida2", "rest", "father", "relics", "winter", "spring", "ida9", "oldfather", "fresh"] }];
export const createFilm = (_r: THREE.WebGLRenderer, env: THREE.Texture, n: number) => new Stage(env).load(FILM[n - 1].shots, FILM[n - 1].need);
/** look tests: the part that holds this frame */
export const createDev = (r: THREE.WebGLRenderer, env: THREE.Texture, f: number) => f >= 900000 ? new Stage(env).load([{ a: 900000, b: 900100, draw: (q, s) => { const p = s.go(s.photoSea); p.update(q); p.cam([K(900000, [0.55, 1.30, 3.75], [0.10, 0.90, 0], 36)], q, { hand: 0 }); p.faceAt([0.9, 1.9, 2.6], 0.5, "#FFF1DE"); p.grade({ exposure: 1.05, ao: 0.4, vignette: 0.35, saturation: 1.0 }); } }], ["photo"]) : createFilm(r, env, PARTS.findIndex((p) => f >= p.start && f < p.end) + 1);
