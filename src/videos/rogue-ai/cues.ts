/** Part boundaries on the global clock (60 fps). Every cut sits in a pause of the voiceover. */
export const PARTS = [
  { start: 0, end: 2050 }, { start: 2050, end: 4740 }, { start: 4740, end: 7022 }, { start: 7022, end: 8900 }, { start: 8900, end: 11172 }, { start: 11172, end: 13408 }, { start: 13408, end: 15562 },
  { start: 15562, end: 17582 }, { start: 17582, end: 20352 }, { start: 20352, end: 22342 }, { start: 22342, end: 25330 }, { start: 25330, end: 27608 }, { start: 27608, end: 30300 },
] as const;
export const total = (n: number) => PARTS[n - 1].end - PARTS[n - 1].start;
export const FILM_END = PARTS[PARTS.length - 1].end;
/** the same table in the form the final-render planner reads */
export const P1 = { start: 0, total: 2050 } as const;
export const P2 = { start: 2050, total: 2690 } as const;
export const P3 = { start: 4740, total: 2282 } as const;
export const P4 = { start: 7022, total: 1878 } as const;
export const P5 = { start: 8900, total: 2272 } as const;
export const P6 = { start: 11172, total: 2236 } as const;
export const P7 = { start: 13408, total: 2154 } as const;
export const P8 = { start: 15562, total: 2020 } as const;
export const P9 = { start: 17582, total: 2770 } as const;
export const P10 = { start: 20352, total: 1990 } as const;
export const P11 = { start: 22342, total: 2988 } as const;
export const P12 = { start: 25330, total: 2278 } as const;
export const P13 = { start: 27608, total: 2692 } as const;
