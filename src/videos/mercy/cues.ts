/** Part boundaries on the global clock (60 fps). Every cut sits in a pause of the voiceover. */
export const PARTS = [{ start: 0, end: 4676 }, { start: 4676, end: 10334 }] as const;
export const total = (n: number) => PARTS[n - 1].end - PARTS[n - 1].start;
export const P1 = { start: 0, total: 4676 } as const;
export const P2 = { start: 4676, total: 5658 } as const;
/** first frame of every shot, taken from the voice */
export const SHOT = { s1: 0, s2: 284, s3: 614, s4: 986, s5: 1113, s6: 1503, s7: 1818, s8: 2052, s9: 2502, s10: 2834, s11: 2994, s12: 3297, s13: 3737, s14: 4210, end: 4676 } as const;
export const SHOT2 = { s15: 4676, s16: 5142, s16b: 5505, s17: 5620, s18: 5966, s18b: 6135, s18c: 6310, s19: 6572, s20: 6808, s20b: 7086, s21: 7166, s21b: 7250, s21c: 7386, s22: 7440, s23: 7835, s23b: 7975, s24: 8170, s25: 8455, s25b: 8598, s26: 8708, s27: 9120, s27b: 9395, s27c: 9530, s28: 9655, s29: 9828, s29b: 9990, end: 10334 } as const;
