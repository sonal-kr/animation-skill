/** The one truth about the market: how high it stands at any frame, who pushed it, and how much money each AI has. Towers, scoreboard and sound all read it. */
import { from, say, SHOT } from "./cues";
import { clamp01, lerp, ss, type V3 } from "./three/kit";
/** at = frame the towers start to move, to = value they end on, dur = frames, o = where on the floor it starts, spread = frames it takes to run across the hall */
export interface Move { at: number; to: number; dur: number; o?: [number, number]; spread?: number; jump?: boolean; /** gravity instead of a cushion */ fall?: boolean }
const at = (n: number, w: string, i = 0, d = 0) => say(n, w, i) + d;
export const PELL: V3 = [-30, 0, 46];
export const MOVES: Move[] = [
  { at: 0, to: 910, dur: 1, jump: true }, { at: at(2, "140", 0, -34), to: 770, dur: 150, o: [0, 40], spread: 46, fall: true },
  { at: 928, to: 1000, dur: 1, jump: true },
  { at: at(26, "40", 0, -8), to: 960, dur: 70, o: [3, 4], spread: 40 }, { at: at(29, "jumps", 0, -6), to: 1000, dur: 80, o: [0, 60], spread: 50 },
  { at: at(38, "40", 0, -8), to: 960, dur: 56, o: [22, -8], spread: 34 }, { at: at(39, "half", 0, -20), to: 980, dur: 110 }, { at: at(46, "40"), to: 995, dur: 90 },
  { at: at(51, "40", 0, -30), to: 955, dur: 110, o: [0, 7], spread: 70 }, { at: at(53, "high"), to: 970, dur: 80 }, { at: at(54, "decide"), to: 985, dur: 110 },
  { at: at(60, "40", 0, -4), to: 945, dur: 90, o: [-20, 24], spread: 60 }, { at: at(65, "70", 0, -4), to: 875, dur: 74, o: [6, 2], spread: 26, fall: true }, { at: at(69, "70", 0, -8), to: 805, dur: 80, o: [-8, -4], spread: 40, fall: true },
  { at: at(77, "starts"), to: 820, dur: 120 }, { at: from(80) - 40, to: 910, dur: 1, jump: true },
  { at: at(90, "900", 0, -6), to: 900, dur: 50 }, { at: at(91, "850", 0, -6), to: 850, dur: 70 }, { at: at(92, "810", 0, -8), to: 810, dur: 64 }, { at: at(94, "already", 0, -10), to: 770, dur: 74, o: [0, 0], spread: 24, fall: true },
  { at: at(103, "850", 0, -10), to: 850, dur: 90 }, { at: at(111, "stopped", 0, -10), to: 880, dur: 120 },
];
const ease = (t: number, fall?: boolean) => { t = clamp01(t); if (fall) { const u = Math.min(1, t / 0.72); return u < 1 ? u * u * (1.6 - 0.6 * u) : 1 - 0.035 * Math.sin(((t - 0.72) / 0.28) * Math.PI); } return 1 - Math.pow(1 - t, 3) * Math.cos(t * Math.PI * 1.6); };
/** the last move that has begun and the value before it */
export const moveAt = (f: number) => { let i = 0; while (i < MOVES.length - 1 && f >= MOVES[i + 1].at) i++; return { m: MOVES[i], prev: i ? MOVES[i - 1].to : MOVES[0].to, i }; };
export const progress = (f: number, m: Move, delay = 0) => (m.jump ? 1 : ease((f - m.at - delay) / m.dur, m.fall));
/** market in points; the number the scoreboard shows */
export const market = (f: number) => { const { m, prev } = moveAt(f); return lerp(prev, m.to, m.jump ? 1 : ss(f, m.at, m.at + m.dur + (m.spread ?? 0) * 0.6)); };
/** market as one place of the floor sees it */
export const marketAt = (f: number, x: number, z: number) => { const { m, prev } = moveAt(f); const d = m.o ? (Math.hypot(x - m.o[0], z - m.o[1]) / 60) * (m.spread ?? 0) : 0; return lerp(prev, m.to, progress(f, m, d)); };
/** money in millions: frame, Juniper, Ledger, Cinder */
export const MONEY: [number, number, number, number][] = [[0, 1000, 1000, 1000], [at(26, "gone"), 1100, 1000, 1000], [at(29, "thousand"), 1100, 500, 1000], [at(38, "go", 0, 12), 1100, 500, 1050], [at(46, "40"), 1100, 450, 1050], [at(51, "points"), 1200, 450, 1050], [at(53, "high"), 1200, 450, 1000], [at(65, "down"), 1200, 750, 1000], [at(69, "70"), 1200, 750, 1200], [at(77, "over"), 1000, 750, 1200], [at(94, "770"), 1000, 1450, 1200], [at(103, "850"), 1250, 1450, 1200], [at(111, "panic"), 1250, 1450, 950]];
export const day = (f: number) => { for (let n = 1; n <= 123; n++) if (f < SHOT[n].b) return SHOT[n].d; return 21; };
