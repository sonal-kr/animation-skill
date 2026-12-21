/** Part boundaries on the global clock (60 fps). Every cut sits in a pause of the voiceover. */
export const PARTS = [
  { start: 0, end: 2050 }, { start: 2050, end: 4740 }, { start: 4740, end: 7022 }, { start: 7022, end: 8900 }, { start: 8900, end: 11172 }, { start: 11172, end: 13408 }, { start: 13408, end: 15562 },
  { start: 15562, end: 17582 }, { start: 17582, end: 20352 }, { start: 20352, end: 22342 }, { start: 22342, end: 25330 }, { start: 25330, end: 27608 }, { start: 27608, end: 30300 },
] as const;
export const total = (n: number) => PARTS[n - 1].end - PARTS[n - 1].start;
export const FILM_END = PARTS[PARTS.length - 1].end;
