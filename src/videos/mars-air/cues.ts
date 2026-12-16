/**
 * Mars Air (video 5): timing cues, GLOBAL frames @ 60 fps, from public/mars-air/timestamps.json
 * (cloud word alignment of the final voiceover, starts snapped out of real silences).
 */
export const FPS = 60;
export const VO_END = 56272;

/** Part 1 = 0–2529 (0–42.15 s), cut in the pause after "…than be wrong." and before "Ledger runs its colony". One unbroken camera move. */
export const P1 = { start: 0, total: 2529 } as const;

export const W1 = {
  i: 0, locked: 12, three: 25, ais: 54, mars: 104, thousand: 158, people: 175, notEnough: 262, enough: 280, air: 295, airEnd: 317,
  every: 373, same: 438, machines: 499, make: 524, n600: 547, oxygen: 623, its: 717, breathe: 751, n840: 786, n840End: 815,
  tanks: 890, cover: 929, gap: 953, n125: 982, days: 1032, daysEnd: 1085, after: 1126, people2: 1190, start: 1201, die: 1236, dieEnd: 1255,
  each: 1301, oneJob: 1356, keep: 1429, breathing: 1451, four: 1498, years: 1508, but: 1567, each2: 1572, plays: 1598, rules: 1655, rulesEnd: 1684,
  juniper: 1723, polite: 1777, one: 1798, needs: 1848, vote: 1873, seven: 1898, elected: 1921, humans: 1959, before: 1978, anything: 2023, big: 2052,
  and: 2105, switchIt: 2128, off: 2152, offEnd: 2164, whenever: 2164, like: 2196, likeEnd: 2218, itsFirst: 2257, diary: 2282, says: 2326,
  /** diary line */
  w: [2378, 2382, 2392, 2410, 2424, 2448, 2472, 2483], wrongEnd: 2507,
} as const;
