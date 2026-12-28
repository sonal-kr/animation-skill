/** Who is who in Kestrel Bay. */
import type { Look } from "./three/people";
import { rnd } from "./three/kit";
export const NELL: Look = { b: "nell", h: "nell", hi: true, skin: "#E4AE8C", hair: "#3A2018", top: "#8E99A8", low: "#8E99A8", acc: "#D92E2A", shoe: "#3A2A22", white: "#E9E4DA", metal: "#C9A25A", iris: "#4A7A5A" };
export const DEV: Look = { b: "dev", h: "dev", hi: true, skin: "#B97B55", hair: "#1E1216", top: "#F5BE1E", topR: 0.42, low: "#26344C", acc: "#F5BE1E", shoe: "#3A2A20", metal: "#B8C0CC", iris: "#4A2A18" };
export const MAYOR: Look = { b: "mayor", h: "mayor", hi: true, skin: "#80523A", hair: "#16100F", top: "#1B2440", topR: 0.6, low: "#1B2440", acc: "#B5382A", shoe: "#120E10", white: "#F4F1EA", iris: "#3A2214", s: 1.08 };
export const THEO: Look = { b: "theo", h: "theo", hi: true, skin: "#EBC0A0", hair: "#8A4A1C", top: "#F0905A", low: "#F0905A", acc: "#5FB04A", shoe: "#5FB04A", white: "#FFFFFF", iris: "#3E7A4A" };
export const MUM: Look = { b: "mum", h: "mum", hi: true, skin: "#E6B594", hair: "#7A3E18", top: "#D9683E", low: "#2E4468", acc: "#F0C050", shoe: "#4A3428", white: "#F4EAD6", iris: "#3E7A4A" };
export const COOK: Look = { b: "cook", h: "cook", hi: true, skin: "#E2A886", hair: "#5A2E16", top: "#4A7FB8", low: "#26344C", acc: "#F4F1EA", shoe: "#22180F", white: "#F4F1EA", iris: "#2F6FA8", s: 1.05 };
export const DAD: Look = { b: "dad", h: "dad", hi: true, skin: "#D9996F", hair: "#2B1420", top: "#4E8A6A", low: "#2E4468", acc: "#EAD9B4", shoe: "#4A3428", iris: "#4A2A18" };
export const NURSE: Look = { b: "tunic", h: "nurse", hi: true, skin: "#8A5A3E", hair: "#140D14", top: "#7FC4D0", low: "#3E78A8", acc: "#F4F1EA", shoe: "#F4F1EA", iris: "#3A2214" };
const SKIN = ["#F0CBAE", "#E9B391", "#D9996F", "#B97B55", "#9A6848", "#84563C", "#EBC4A4", "#744A32"], HAIR = ["#1C1018", "#2B1420", "#5A2E16", "#8A4A1C", "#C99648", "#140D14", "#A8471C", "#DDE2EC"], TOP = ["#2F6FC4", "#D9502F", "#E8B040", "#3E9A8A", "#F0E6D2", "#8A3A4A", "#5F8AB8", "#C9764A", "#4E8A5C", "#EFA98C", "#22406E", "#B8C4D0"], LOW = ["#1E2C4A", "#2E4468", "#4A3428", "#3A4A5C", "#6A5A48", "#22304C", "#8A7A62"], SHOE = ["#F0E6D2", "#2A1C16", "#5A3A24", "#22304C", "#C8452C"], IRIS = ["#4A2A18", "#6B3A1E", "#2F6FA8", "#2F7F7A", "#5A7F3A"];
const BODY = ["coatF", "dress", "suit", "hoodie", "cardigan", "tee", "jacketM", "jacketF", "coatF", "hoodie", "jacketM"] as const, FH = ["bob", "long", "scarf", "afro", "nadia", "nurse", "beanie"] as const, MH = ["short", "buzz", "beanie", "cap", "messy", "bald", "bari", "green", "afro"] as const;
const pick = <T,>(a: readonly T[], x: number) => a[Math.min(a.length - 1, Math.floor(x * a.length))];
/** passer-by number i: always the same person. Nobody else wears yellow coats or red scarves. */
export function local(i: number, o: Partial<Look> = {}): Look { const r = (k: number) => rnd(i * 3.7 + 11, k), kid = o.b ? o.b.startsWith("kid") : r(1) < 0.09, b = kid ? pick(["kidA", "kidB"] as const, r(2)) : pick(BODY, r(2)), fem = b === "coatF" || b === "dress" || b === "jacketF" || (b === "tee" && r(9) < 0.5), old = b === "cardigan" && r(8) < 0.6; return { b, h: kid ? pick(["kid1", "kid2"] as const, r(3)) : pick(fem ? FH : MH, r(3)), skin: pick(SKIN, r(4)), hair: old ? "#DDE2EC" : pick(HAIR, r(5)), top: pick(TOP, r(6)), low: pick(LOW, r(7)), acc: pick(TOP, r(10)), shoe: pick(SHOE, r(11)), white: pick(["#F4F1EA", "#EAD9B4", "#D8E4F0"], r(12)), iris: pick(IRIS, r(13)), s: 0.94 + 0.12 * r(14), ...o }; }
export const ALL: Look[] = [NELL, DEV, MAYOR, THEO, MUM, COOK, DAD, NURSE];
/** a grown-up passer-by */
export const adult = (i: number, o: Partial<Look> = {}): Look => { let k = i, q = local(k, o); while (q.b.startsWith("kid")) q = local((k += 997), o); return q; };
