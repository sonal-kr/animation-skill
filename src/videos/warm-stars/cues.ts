/**
 * Warm Stars — timing cues (global frames @ 60 fps) taken from the voiceover word timestamps
 * (public/warm-stars/timestamps.json). Scenes convert to local frames with their offset.
 */
export const FPS = 60;
export const f = (seconds: number) => Math.round(seconds * FPS);

/** Part 1 layout: scene start = sum(prev durations) − sum(prev transition frames). */
export const P1 = {
  S01: { offset: 0, duration: 1005, out: 42 },
  S02: { offset: 963, duration: 830, out: 26 },
  S03: { offset: 1767, duration: 577 },
  total: 2344,
} as const;

/** narrator / lead word onsets used as beats (global frames) */
export const W = {
  imagine: f(0),
  notOnEarth: f(2.24),
  nine: f(3.6),
  years900: f(4.8),
  onAWorld: f(6.08),
  world: f(6.4),
  small: f(7.44),
  dim: f(8.0),
  red: f(8.56),
  starEnd: f(9.52),
  yourPeople: f(9.92),
  problem: f(11.12),
  theyNeed: f(11.92),
  energy: f(12.48),
  wayMore: f(13.455),
  planet: f(14.575),
  give: f(15.535),
  themEnd: f(16.255),
  soToday: f(16.495),
  launching: f(17.775),
  mirror: f(18.895),
  okay: f(19.615),
  mirrorOne: f(20.415),
  away: f(21.455),
  its: f(22.255),
  paperThin: f(22.655),
  thinEnd: f(23.535),
  aFew: f(23.855),
  kilometers: f(24.255),
  wideEnd: f(25.215),
  itUnfolds: f(25.79),
  unfolds: f(26.11),
  orbit: f(26.83),
  starts: f(27.71),
  catching: f(28.11),
  starlight: f(28.67),
  starlightEnd: f(29.55),
  tomorrow: f(29.79),
  another1: f(31.15),
  andAnother: f(31.95),
  another2: f(32.35),
  forThe: f(33.23),
  ten: f(34.03),
  thousand: f(34.43),
  yearsEnd: f(35.79),
  now: f(36.67),
  thatStory: f(37.15),
  madeUp: f(38.35),
  upEnd: f(38.83),
} as const;

/** global → local for a scene */
export const local = (globalFrame: number, offset: number) => globalFrame - offset;
