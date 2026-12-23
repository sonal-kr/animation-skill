/** Who is who. The three AIs share one body and one inner light; only the outfit changes. */
import type { Look } from "./three/people";
import { rnd } from "./three/kit";
import { PAL } from "./palette";
export const GPT: Look = { b: "robot", fit: "apron" }, CLAUDE: Look = { b: "robot", fit: "satchel" }, GROK: Look = { b: "robot", fit: "scarf" };
export const NADIA: Look = { b: "jacketF", h: "nadia", hi: true, skin: "#D9996F", hair: "#2B1420", top: "#0A7BE8", low: "#0A1F7A", acc: PAL.sun, shoe: "#5A2FC0", white: PAL.cream, iris: "#6B3A1E" };
export const GREEN: Look = { b: "jacketM", h: "green", hi: true, skin: "#EBC0A0", hair: "#6A3A1C", top: "#1FC41F", low: "#1B2F8C", acc: PAL.leaf, shoe: PAL.milk, white: PAL.milk, iris: "#3E7A3A" };
export const BARISTA: Look = { b: "barista", h: "bari", hi: true, skin: "#8A5A3E", hair: "#1C1018", top: PAL.milk, low: "#16288C", acc: "#16D916", shoe: PAL.milk, iris: "#4A2A18" };
export const NURSE: Look = { b: "tunic", h: "nurse", hi: true, skin: "#6B4430", hair: "#140D14", top: PAL.cyan, low: "#0A6FD0", acc: PAL.sun, shoe: PAL.milk, iris: "#3A2214" };
export const NEIGHBOUR: Look = { b: "coatF", h: "bob", hi: true, skin: "#F0CBAE", hair: "#B0471C", top: PAL.pink, low: "#2A1A88", acc: PAL.sun, shoe: "#2A0A6B", white: PAL.cream, iris: "#2F8F8A" };
export const OLDMAN: Look = { b: "cardigan", h: "bald", hi: true, skin: "#E2B08E", hair: "#E6EBFF", top: "#6600D5", low: "#26348C", acc: PAL.sun, shoe: "#2A0A6B", white: PAL.milk, iris: "#5A7FB8" };
const SKIN = ["#F0CBAE", "#E9B391", "#D9996F", "#B97B55", "#8A5A3E", "#6B4430", "#EBC4A4", "#54331F"], HAIR = ["#1C1018", "#2B1420", "#5A2E16", "#8A4A1C", "#D9A648", "#140D14", "#B0471C", "#E6EBFF"], TOP = [PAL.azure, PAL.pink, PAL.sun, PAL.cyan, PAL.amber, PAL.milk, "#6A35E0", "#1F55E8", PAL.magenta, "#7FE02A", PAL.lilac, PAL.blush], LOW = ["#0A1F7A", "#16288C", "#2A1A88", "#26348C", "#123A9C", "#E8EEFF", "#3B2A9C"], SHOE = [PAL.milk, "#2A0A6B", PAL.sun, PAL.pink, "#0A1F7A"], IRIS = ["#4A2A18", "#6B3A1E", "#2B6FD0", "#2F8F8A", "#5A7F3A"];
const BODY = ["coatF", "dress", "suit", "hoodie", "cardigan", "tee", "jacketM", "jacketF", "tee", "hoodie", "dress"] as const, FH = ["bob", "long", "scarf", "afro", "sunhat", "nadia", "nurse"] as const, MH = ["short", "buzz", "beanie", "cap", "messy", "bald", "bari", "afro"] as const;
const pick = <T,>(a: readonly T[], x: number) => a[Math.min(a.length - 1, Math.floor(x * a.length))];
/** passer-by number i: always the same person */
export function local(i: number, o: Partial<Look> = {}): Look { const r = (k: number) => rnd(i * 3.7 + 11, k), kid = o.b ? o.b.startsWith("kid") : r(1) < 0.1, b = kid ? pick(["kidA", "kidB"] as const, r(2)) : pick(BODY, r(2)), fem = b === "coatF" || b === "dress" || b === "jacketF" || (b === "tee" && r(9) < 0.5), old = b === "cardigan" && r(8) < 0.6; return { b, h: kid ? pick(["kid1", "kid2"] as const, r(3)) : pick(fem ? FH : MH, r(3)), skin: pick(SKIN, r(4)), hair: old ? "#E6EBFF" : pick(HAIR, r(5)), top: pick(TOP, r(6)), low: pick(LOW, r(7)), acc: pick(TOP, r(10)), shoe: pick(SHOE, r(11)), white: pick([PAL.milk, PAL.cream, PAL.ice], r(12)), iris: pick(IRIS, r(13)), s: 0.94 + 0.12 * r(14), ...o }; }
export const CROWD_LOOKS: Look[] = [...BODY.map((b) => ({ b, h: "bob" as const })), ...[...FH, ...MH].map((h) => ({ b: "tee" as const, h })), { b: "kidA", h: "kid1" }, { b: "kidB", h: "kid2" }];
