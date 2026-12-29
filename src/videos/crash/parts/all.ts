/** All scenes in order. */
import type { Cut, Shot } from "../stage";
import { C1, S1 } from "./p1";
import { C2, S2 } from "./p2";
export const SHOTS: Shot[] = [...S1, ...S2], CUTS: Cut[] = [...C1, ...C2];
