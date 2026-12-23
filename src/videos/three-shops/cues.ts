import voice from "./voice.json";
/** Parts for the final render: a piece never crosses a part. Cuts sit in pauses of the voice. */
export const PARTS = [{ start: 0, end: 6125 }, { start: 6125, end: 13873 }, { start: 13873, end: 20886 }, { start: 20886, end: 27984 }, { start: 27984, end: 35483 }, { start: 35483, end: 41920 }] as const;
export const P1 = { start: 0, total: 6125 } as const;
export const P2 = { start: 6125, total: 7748 } as const;
export const P3 = { start: 13873, total: 7013 } as const;
export const P4 = { start: 20886, total: 7098 } as const;
export const P5 = { start: 27984, total: 7499 } as const;
export const P6 = { start: 35483, total: 6437 } as const;
export const TOTAL = 41920;
const V = voice as unknown as { shots: [number, number][]; end: number; words: [string, number][] };
/** first frame of a shot of the brief */
export const from = (n: number) => V.shots.find((s) => s[0] === n)![1];
export const to = (n: number) => { const i = V.shots.findIndex((s) => s[0] === n); return i + 1 < V.shots.length ? V.shots[i + 1][1] : V.end; };
const clean = (s: string) => s.toLowerCase().replace(/[^a-z0-9$]/g, "");
/** the frame on which a word of shot n is spoken; k = which one of several */
export function say(n: number, word: string, k = 0): number { const a = from(n), b = to(n), w = clean(word); let i = 0; for (const [t, f] of V.words) if (f >= a - 1 && f < b && clean(t) === w && i++ === k) return f; throw new Error(`shot ${n}: "${word}" not found`); }
