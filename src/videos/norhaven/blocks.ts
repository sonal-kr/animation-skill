/** Who owns which of the 120 city blocks, at every frame. The counts are checked against the brief's score table (scripts/norhaven/check.ts). Column 0 to 11 = west to east, row 0 to 9 = gate to sea. */
import { SHOT } from "./cues";
import { LANE } from "./palette";
import { clamp01, rnd } from "./three/geo";

export type Owner = 0 | 1 | 2 | 3; // dark, Juniper, Ledger, Cinder
const B = (c: number, r: number) => r * 12 + c;
export const colOf = (b: number) => b % 12, rowOf = (b: number) => Math.floor(b / 12);
/** centre of a block in the city, metres */
export const centre = (b: number): [number, number] => [(colOf(b) - 5.5) * 60, (rowOf(b) - 4.5) * 60];
const box = (c0: number, c1: number, r0: number, r1: number) => { const o: number[] = []; for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) o.push(B(c, r)); return o; };
const col = (c: number, r0: number, r1: number) => box(c, c, r0, r1);

/** places with a name: the block they stand in */
export const SPOT = { tower: B(6, 4), market: B(6, 7), library: B(5, 5), hall: B(8, 4), print: B(9, 3), depot: B(4, 1), playground: B(4, 8), diceRoof: B(5, 6), farm: B(5, 2), tunnel: B(2, 4) } as const;
const at = (n: number, w: number) => SHOT[n].a + w;

interface Ev { f: number; len: number; who: Owner; list: number[]; /** order in which they switch */ sort?: (b: number) => number }
const J0 = [...col(5, 0, 9), ...col(6, 0, 1), ...col(6, 7, 9), ...col(4, 0, 1), ...col(4, 8, 9), B(7, 9)];
const L0 = box(6, 9, 2, 6);
const C0 = [B(0, 0), B(2, 0), B(1, 2), B(3, 2), B(0, 4), B(2, 6), B(1, 8), B(0, 7), B(3, 8), B(9, 0), B(11, 1), B(11, 3), B(10, 5), B(11, 6), B(9, 8), B(11, 8), B(10, 0), B(1, 5), B(2, 9), B(10, 7)];
const J3 = [B(3, 9), B(1, 9), B(0, 9), B(8, 9), B(9, 9), B(10, 9), B(11, 9), B(7, 0)];
const L12 = [B(10, 2), B(10, 3), B(10, 4), B(10, 6), B(7, 1), B(8, 1), B(9, 1), B(10, 1)];
const C18 = [B(3, 2), B(1, 5), B(2, 6), B(0, 7)];
/** day 26: Ledger takes four from each neighbour */
const L26 = [B(7, 0), B(6, 1), B(6, 7), B(7, 9), B(10, 5), B(9, 0), B(10, 0), B(10, 7)];
/** day 33: the market square and the streets around it */
const J33 = [B(4, 7), B(4, 6), B(7, 7), B(8, 7), B(7, 8), B(8, 8), B(4, 5), B(3, 7)];
const C40 = [B(11, 1), B(11, 3), B(11, 6), B(11, 8)];
const C58 = [B(0, 0), B(2, 0), B(1, 2), B(0, 4), B(1, 8), B(3, 8), B(9, 8), B(2, 9)];
const J58 = [B(0, 9), B(1, 9), B(3, 9), B(8, 9), B(9, 9), B(10, 9), B(11, 9), B(7, 8), B(8, 8), B(8, 7)];
const L58 = [B(7, 9), B(6, 7), B(10, 7), B(6, 6), B(7, 6), B(8, 6), B(9, 6), B(10, 6), B(10, 5), B(9, 5)];
const L59 = [B(7, 7), B(6, 8), B(5, 7), B(5, 6), B(5, 8), B(5, 5), B(4, 7), B(4, 6)];
const J60 = [B(3, 0), B(3, 1), B(4, 2), B(4, 3), B(3, 8), B(3, 9), B(6, 6), B(8, 9)];
const C63 = [...box(0, 3, 3, 3), ...box(0, 3, 6, 6), B(0, 4), B(0, 5), B(3, 4), B(3, 5)];
const near = (x: number, z: number) => (b: number) => { const [a, c] = centre(b); return Math.hypot(a - x, c - z); };
const T0 = centre(SPOT.tower);

/** the three of shot 10: the first lights of the story come on in lane order */
export const EVENTS: Ev[] = [
  { f: at(10, 255), len: 26, who: 1, list: J0, sort: near(0, -300) }, { f: at(10, 288), len: 26, who: 2, list: L0, sort: near(...T0) }, { f: at(10, 316), len: 26, who: 3, list: C0 },
  { f: at(23, 60), len: 230, who: 1, list: J3, sort: (b) => colOf(b) }, { f: at(28, 339), len: 60, who: 2, list: L12, sort: near(...T0) },
  { f: at(33, 9), len: 96, who: 0, list: C18 }, { f: at(40, 198), len: 90, who: 2, list: L26 }, { f: at(45, 97), len: 80, who: 1, list: J33, sort: near(30, 150) }, { f: at(49, 169), len: 100, who: 0, list: C40 },
  { f: at(55, 49), len: 270, who: 0, list: [...J58, ...L58], sort: (b) => -rowOf(b) }, { f: at(56, 6), len: 84, who: 0, list: C58, sort: (b) => -rowOf(b) },
  { f: at(60, 143), len: 90, who: 2, list: L59, sort: (b) => -rowOf(b) }, { f: at(62, 391), len: 60, who: 1, list: J60, sort: near(0, -300) }, { f: at(70, 124), len: 84, who: 3, list: C63 },
  { f: at(100, 300), len: 120, who: 0, list: [], sort: (b) => -near(...T0)(b) }, { f: at(101, 10), len: 190, who: 0, list: [], sort: (b) => rowOf(b) * -1 }, { f: at(102, 46), len: 70, who: 0, list: [] },
];
/** history of one block: [frame, owner] */
const HIST: [number, Owner][][] = Array.from({ length: 120 }, () => [[-1, 0]]);
const last = (b: number) => HIST[b][HIST[b].length - 1][1];
EVENTS.forEach((e, k) => {
  const n = EVENTS.length, who = ([1, 2, 3] as Owner[])[[n - 2, n - 3, n - 1].indexOf(k)]; if (who) e.list = Array.from({ length: 120 }, (_, b) => b).filter((b) => last(b) === (k === n - 3 ? 2 : k === n - 2 ? 1 : 3));
  const s = e.sort ? [...e.list].sort((a, b) => e.sort!(a) - e.sort!(b)) : e.list; s.forEach((b, i) => { HIST[b].push([Math.round(e.f + (s.length > 1 ? (i / (s.length - 1)) * e.len : 0)), e.who]); });
});
/** owner now, owner before, and how far the change is (0 to 1) */
export function blockAt(b: number, f: number): { now: Owner; was: Owner; k: number } { const h = HIST[b]; let i = h.length - 1; while (i > 0 && f < h[i][0]) i--; return { now: h[i][1], was: i ? h[i - 1][1] : h[0][1], k: i ? clamp01((f - h[i][0]) / 22) : 1 }; }
export const counts = (f: number) => { const c = [0, 0, 0, 0]; for (let b = 0; b < 120; b++) c[blockAt(b, f).now]++; return c; };
/** the cold open stands on day 88: the city of day 63 onwards */
export const DAY88 = at(80, 0);
const rgb = LANE.map((c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)));
/** writes the city's light table. over(b) can change one block: [owner, brightness 0 to 1] */
export function paintBlocks(data: Uint8Array, f: number, over?: (b: number) => [Owner, number] | null) {
  for (let b = 0; b < 120; b++) { const o = over?.(b); let c: number[], a: number; if (o) { c = o[0] ? rgb[o[0] - 1] : [40, 80, 160]; a = o[0] ? o[1] : 0; } else { const { now, was, k } = blockAt(b, f), flick = k < 1 ? (rnd(b, Math.floor(f / 3)) > 0.35 + 0.65 * Math.abs(k * 2 - 1) ? 0.35 : 1) : 1; const from = was ? rgb[was - 1] : null, to = now ? rgb[now - 1] : null; c = to && (k > 0.5 || !from) ? to : from ?? [40, 80, 160]; a = (to ? (from ? Math.abs(k * 2 - 1) : k) : from ? 1 - k : 0) * flick; } data.set([c[0], c[1], c[2], Math.round(a * 255)], b * 4); }
}
