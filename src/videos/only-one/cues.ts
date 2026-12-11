/**
 * Only One (video 3): timing cues, GLOBAL frames @ 60 fps, from public/only-one/timeline.json
 * (word alignment of VOICEOVER FINAL.mp3). Scenes convert to local frames with L(g) = g − offset.
 */
export const FPS = 60;

/**
 * Part 1 layout (global 0–2684 = 0–44.73 s).
 * S01 → zDive(40) → S02 → matchMorph(36) → S03 → whip(26) → S04 → zDive(40) → S05.
 * scene start = sum(prev durations) − sum(prev transition frames).
 */
export const P1 = {
  start: 0,
  S01: { offset: 0, duration: 290, out: 40 },
  S02: { offset: 250, duration: 860, out: 36 },
  S03: { offset: 1074, duration: 642, out: 26 },
  S04: { offset: 1690, duration: 700, out: 40 },
  S05: { offset: 2350, duration: 334 },
  total: 2684,
} as const;

/** Part 1 word onsets (global frames). */
export const W1 = {
  inside: 0,
  phone: 50,
  chip: 119,
  size: 157,
  fingernail: 196,
  onIt: 272,
  billion: 368,
  switches: 403,
  every: 481,
  printed: 552,
  light: 616,
  smallest: 689,
  tiny: 802,
  more: 857,
  hundred: 887,
  lineUp: 929,
  across: 958,
  single: 990,
  red: 1009,
  cell: 1048,
  most: 1115,
  advanced: 1126,
  chips: 1186,
  printedBy: 1220,
  oneKind: 1253,
  machine: 1302,
  bigger: 1367,
  bus: 1404,
  costs: 1452,
  dollars: 1498,
  million: 1532,
  only: 1628,
  oneCo: 1644,
  company: 1668,
  earth: 1706,
  build: 1738,
  it: 1752,
  /** viewer (the lead) */
  herOne: 1769,
  herOneEnd: 1806,
  herIn: 1832,
  herWorld: 1880,
  herEnd: 1912,
  one: 1955,
  dutch: 2012,
  calledCo: 2054,
  asml: 2080,
  andTo: 2168,
  work: 2202,
  absurd: 2302,
  absurdEnd: 2341,
  make: 2388,
  tinyStar: 2411,
  star: 2436,
  fifty: 2467,
  times: 2563,
  everySec: 2597,
  second: 2628,
  partEnd: 2684,
} as const;
