/** Who is who in Auren. */
import { rnd } from "./three/kit";
import type { Look } from "./three/people";
/** dark green jacket, glasses */
export const NOOR: Look = { b: "noor", h: "noor", hi: true, skin: "#C98C64", hair: "#1E1418", top: "#17614A", topR: 0.62, low: "#22304C", acc: "#E2AC54", shoe: "#5A3A24", white: "#FBF3E2", metal: "#E2AC54", iris: "#4A2A18" };
/** yellow scarf, always */
export const SAM: Look = { b: "sam", h: "sam", hi: true, skin: "#E8B48F", hair: "#6E3216", top: "#3E6FA8", topR: 0.85, low: "#3A2E2A", acc: "#FFC21E", shoe: "#7A4A28", white: "#FBF3E2", metal: "#D8DEE6", iris: "#3E7A4A" };
export const NURSE: Look = { b: "tunic", h: "nurse", hi: true, skin: "#8A5A3E", hair: "#140D14", top: "#7FD0CE", low: "#3E88A8", acc: "#F4F1EA", shoe: "#F4F1EA", iris: "#3A2214" };
export const DRIVER: Look = { b: "dad", h: "dad", hi: true, skin: "#D9996F", hair: "#2B1420", top: "#1F4E86", low: "#22304C", acc: "#F0805E", shoe: "#2A1C16", iris: "#4A2A18" };
export const WORKER: Look = { b: "mum", h: "mum", hi: true, skin: "#E6B594", hair: "#A8471C", top: "#F0805E", low: "#2E4468", acc: "#FFC83C", shoe: "#4A3428", white: "#F4EAD6", iris: "#3E7A4A" };
export const BARISTA: Look = { b: "cook", h: "cook", hi: true, skin: "#E2A886", hair: "#5A2E16", top: "#F4F1EA", low: "#26344C", acc: "#1C6A66", shoe: "#22180F", white: "#F4F1EA", iris: "#2F6FA8", s: 1.03 };
const SKIN = ["#F0CBAE", "#E9B391", "#D9996F", "#B97B55", "#9A6848", "#84563C", "#EBC4A4", "#744A32"], HAIR = ["#1C1018", "#2B1420", "#5A2E16", "#8A4A1C", "#C99648", "#140D14", "#A8471C", "#DDE2EC"], TOP = ["#2E8FD0", "#E8604A", "#F2B93C", "#2FA48E", "#F4F1EA", "#D9486A", "#5F8AC8", "#F08F5A", "#6FB04E", "#F3A9B0", "#1F4F8C", "#C8D4DE"], LOW = ["#1E2C4A", "#2E4468", "#5A4032", "#3A4A5C", "#7A6A54", "#22304C", "#9A8C74"], SHOE = ["#F4F1EA", "#2A1C16", "#7A4A28", "#22304C", "#E8604A"], IRIS = ["#4A2A18", "#6B3A1E", "#2F6FA8", "#2F7F7A", "#5A7F3A"];
const BODY = ["coatF", "dress", "suit", "hoodie", "cardigan", "tee", "jacketM", "jacketF", "coatF", "hoodie", "jacketM"] as const, FH = ["bob", "long", "scarf", "afro", "nadia", "nurse", "beanie"] as const, MH = ["short", "buzz", "beanie", "cap", "messy", "bald", "bari", "green", "afro"] as const;
const pick = <T,>(a: readonly T[], x: number) => a[Math.min(a.length - 1, Math.floor(x * a.length))];
/** passer-by number i: always the same person */
export function local(i: number, o: Partial<Look> = {}): Look { const r = (k: number) => rnd(i * 3.7 + 11, k), kid = o.b ? o.b.startsWith("kid") : r(1) < 0.09, b = kid ? pick(["kidA", "kidB"] as const, r(2)) : pick(BODY, r(2)), fem = b === "coatF" || b === "dress" || b === "jacketF" || (b === "tee" && r(9) < 0.5), old = b === "cardigan" && r(8) < 0.6; return { b, h: kid ? pick(["kid1", "kid2"] as const, r(3)) : pick(fem ? FH : MH, r(3)), skin: pick(SKIN, r(4)), hair: old ? "#DDE2EC" : pick(HAIR, r(5)), top: pick(TOP, r(6)), low: pick(LOW, r(7)), acc: pick(TOP, r(10)), shoe: pick(SHOE, r(11)), white: pick(["#F4F1EA", "#EAD9B4", "#D8E4F0"], r(12)), iris: pick(IRIS, r(13)), s: 0.94 + 0.12 * r(14), ...o }; }
/** a grown-up passer-by */
export const adult = (i: number, o: Partial<Look> = {}): Look => { let k = i, q = local(k, o); while (q.b.startsWith("kid") && !o.b?.startsWith("kid")) q = local((k += 997), o); return q; };
export const ALL: Look[] = [NOOR, SAM];
