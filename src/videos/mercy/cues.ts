/** Part boundaries on the global clock (60 fps). Every cut sits in a pause of the voiceover. */
export const PARTS = [{ start: 0, end: 4676 }, { start: 4676, end: 10334 }, { start: 10334, end: 15090 }, { start: 15090, end: 18690 }, { start: 18690, end: 22940 }, { start: 22940, end: 27144 }, { start: 27144, end: 30636 }, { start: 30636, end: 34296 }, /* the voice ends at 38470; two seconds of black for the last note */ { start: 34296, end: 38590 }] as const;
export const total = (n: number) => PARTS[n - 1].end - PARTS[n - 1].start;
export const P1 = { start: 0, total: 4676 } as const;
export const P2 = { start: 4676, total: 5658 } as const;
/** the same table in plain numbers for scripts/final-plan.mjs */
export const P3 = { start: 10334, total: 4756 } as const;
export const P4 = { start: 15090, total: 3600 } as const;
export const P5 = { start: 18690, total: 4250 } as const;
export const P6 = { start: 22940, total: 4204 } as const;
export const P7 = { start: 27144, total: 3492 } as const;
export const P8 = { start: 30636, total: 3660 } as const;
export const P9 = { start: 34296, total: 4294 } as const;
/** first frame of every shot, taken from the voice */
export const SHOT = { s1: 0, s2: 284, s3: 614, s4: 986, s5: 1113, s6: 1503, s7: 1818, s8: 2052, s9: 2502, s10: 2834, s11: 2994, s12: 3297, s13: 3737, s14: 4210, end: 4676 } as const;
export const SHOT2 = { s15: 4676, s16: 5142, s16b: 5505, s17: 5620, s18: 5966, s18b: 6135, s18c: 6310, s19: 6572, s20: 6808, s20b: 7086, s21: 7166, s21b: 7250, s21c: 7386, s22: 7440, s23: 7835, s23b: 7975, s24: 8170, s25: 8455, s25b: 8598, s26: 8708, s27: 9120, s27b: 9395, s27c: 9530, s28: 9655, s29: 9828, s29b: 9990, end: 10334 } as const;
/** Part 3 = S04 Nell, Part 4 = S05 Theo, Part 5 = S06 Mara */
export const SHOT3 = { s30: 10334, s30b: 10556, s30c: 10772, s31: 11000, s31b: 11190, s31c: 11425, s32: 11520, s33: 11792, s34: 12142, s35: 12514, s36: 12800, s37: 13208, s38: 13535, s38b: 13716, s39: 13862, s39b: 14100, s40: 14345, s41: 14662, s41b: 14868, end: 15090 } as const;
export const SHOT4 = { s42: 15090, s42b: 15352, s43: 15545, s43b: 15746, s44: 15850, s44b: 15914, s44c: 16018, s45: 16166, s45b: 16452, s45c: 16664, s46: 16886, s46b: 17000, s47: 17384, s48: 17500, s48b: 17744, s48c: 17906, s49: 18034, s49b: 18262, s49c: 18376, end: 18690 } as const;
export const SHOT5 = { s50: 18690, s51: 19058, s51b: 19176, s52: 19340, s52b: 19502, s52c: 19736, s53: 20004, s54: 20534, s55: 20954, s55b: 21172, s55c: 21398, s56: 21512, s56b: 21640, s57: 21710, s57b: 21872, s57c: 22116, s58: 22172, s58b: 22420, s59: 22600, end: 22940 } as const;
/** Part 6 = S07 Jonah, Part 7 = S08 The lantern with no name, Part 8 = S09 Midnight */
export const SHOT6 = { s60: 22940, s60b: 23256, s60c: 23450, s61: 23628, s61b: 23858, s61c: 24038, s62: 24252, s63: 25232, s64: 25582, s64b: 25690, s65: 25830, s65b: 25972, s66: 26100, s66b: 26232, s67: 26372, s67b: 26474, s68: 26570, s68b: 26942, end: 27144 } as const;
export const SHOT7 = { s69: 27144, s70: 27458, s71: 27840, s72: 28234, s73: 28344, s73b: 28566, s73c: 28850, s74: 29086, s74b: 29372, s74c: 29502, s75: 29766, s76: 30178, s76b: 30328, s76c: 30462, end: 30636 } as const;
export const SHOT8 = { s77: 30636, s77b: 30948, s78: 31062, s79: 31208, s79b: 31412, s80: 31842, s81: 32390, s81b: 32634, s82: 32848, s82b: 33078, s83: 33294, s84: 33920, s85: 34092, s86: 34188, end: 34296 } as const;
/** Part 9 = S10 What it cost + S11 The last label */
export const SHOT9 = { s87: 34296, s87b: 34595, s88: 34845, s88b: 35130, s89: 35290, s90: 35770, s91: 35950, s91b: 36180, s91c: 36345, s92: 36560, s92b: 36764, s93: 36970, s93b: 37208, s94: 37335, s94b: 37590, s94c: 37760, s94d: 37878, s95: 37946, s96: 38320, black: 38446, end: 38590 } as const;
