/** All scenes in order. */
import type { Cut, Shot } from "../stage";
import { C1, S1 } from "./p1";
import { C2, S2 } from "./p2";
import { C3, S3 } from "./p3";
import { C4, S4 } from "./p4";
import { C5, S5 } from "./p5";
import { C6, S6 } from "./p6";
import { C7, S7 } from "./p7";
import { C8, S8 } from "./p8";
export const SHOTS: Shot[] = [...S1, ...S2, ...S3, ...S4, ...S5, ...S6, ...S7, ...S8], CUTS: Cut[] = [...C1, ...C2, ...C3, ...C4, ...C5, ...C6, ...C7, ...C8];
