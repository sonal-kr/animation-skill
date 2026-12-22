/** Part boundaries on the global clock (60 fps). Every cut sits in a pause of the voiceover. */
export const PARTS = [{ start: 0, end: 4676 }] as const;
export const total = (n: number) => PARTS[n - 1].end - PARTS[n - 1].start;
export const P1 = { start: 0, total: 4676 } as const;
/** first frame of every shot, taken from the voice */
export const SHOT = { s1: 0, s2: 284, s3: 614, s4: 986, s5: 1113, s6: 1503, s7: 1818, s8: 2052, s9: 2502, s10: 2834, s11: 2994, s12: 3297, s13: 3737, s14: 4210, end: 4676 } as const;
