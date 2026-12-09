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

/**
 * Part 2 layout (global frames): Part 2 runs 2344–5034 (39.07–83.90 s).
 * S04 → zDive(40) → S05 → whip(26) → S06. Offsets are global, so scenes use L(g) = g − offset.
 */
export const P2 = {
  start: 2344,
  S04: { offset: 2344, duration: 660, out: 40 },
  S05: { offset: 2964, duration: 934, out: 26 },
  S06: { offset: 3872, duration: 1162 },
  total: 2690,
} as const;

/** Part 2 word onsets (global frames) */
export const W2 = {
  but: f(39.3),
  y2024: f(39.78),
  aTeam: f(41.06),
  astronomers: f(41.7),
  searched: f(42.34),
  about: f(42.98),
  million: f(43.38),
  stars: f(44.34),
  starsEnd: f(45.14),
  found: f(45.46),
  seven: f(45.86),
  that: f(46.27),
  look: f(46.59),
  theOne: f(47.63),
  started: f(48.34),
  building: f(48.74),
  around: f(49.14),
  aroundEnd: f(49.78),
  // S05
  wait: f(49.95),
  actual: f(50.98),
  aliens: f(51.63),
  aliensEnd: f(52.34),
  maybe: f(52.5),
  not1: f(52.98),
  probably: f(54.02),
  not2: f(54.5),
  howWe: f(55.49),
  them1: f(56.53),
  whatThey: f(57.17),
  really: f(57.81),
  andWhat: f(58.85),
  sayAbout: f(59.49),
  ifAliens: f(60.13),
  lookedBack: f(60.85),
  thats: f(62.21),
  stranger: f(63.41),
  story: f(63.97),
  storyEnd: f(64.61),
  // S06
  so: f(64.93),
  exist: f(66.37),
  how: f(67.33),
  find: f(68.29),
  most: f(69.33),
  radio: f(70.21),
  point: f(71.22),
  giantDish: f(71.7),
  sky: f(72.58),
  listen: f(73.22),
  message1: f(74.02),
  weve: f(74.83),
  since: f(75.7),
  y1960: f(76.02),
  but2: f(77.38),
  catch: f(77.94),
  aMessage: f(78.74),
  only: f(79.3),
  someone: f(80.42),
  sending: f(80.98),
  toUs: f(81.86),
  right: f(82.74),
  now: f(83.22),
  nowEnd: f(83.78),
} as const;

/**
 * Part 3 layout (global frames): Part 3 runs 5034–6989 (83.90–116.48 s).
 * S07 → zDive(40, thermal-camera lens) → S08 → matchMorph(32, her warm head → round window) → S09.
 */
export const P3 = {
  start: 5034,
  S07: { offset: 5034, duration: 430, out: 40 },
  S08: { offset: 5424, duration: 992, out: 32 },
  S09: { offset: 6384, duration: 605 },
  total: 1955,
} as const;

/** Part 3 word onsets (global frames) */
export const W3 = {
  // S07 (lead: "So what if they're just… not talking?")
  so: f(84.02),
  just: f(84.91),
  not: f(85.46),
  talking: f(85.94),
  talkingEnd: f(86.66),
  then: f(86.82),
  look: f(87.3),
  something: f(87.7),
  cant: f(88.42),
  hide: f(88.82),
  their: f(89.62),
  heat: f(89.94),
  heatEnd: f(90.66),
  // S08
  heres: f(90.98),
  rule: f(91.46),
  everything: f(92.34),
  energy: f(93.54),
  every: f(94.34),
  machine: f(94.66),
  city: f(95.46),
  living: f(96.18),
  ends: f(97.06),
  leaking: f(97.7),
  asHeat: f(98.66),
  energy2: f(99.34),
  never: f(100.06),
  disappears: f(100.63),
  disappearsEnd: f(101.5),
  phone: f(102.15),
  warm1: f(102.78),
  laptop: f(103.67),
  warm2: f(104.47),
  you: f(105.27),
  warm3: f(105.91),
  warm3End: f(106.47),
  // S09
  a: f(106.7),
  civilization: f(106.94),
  different: f(108.31),
  bigger: f(109.27),
  more: f(110.63),
  glows: f(111.03),
  glowsEnd: f(111.58),
  notIn: f(111.96),
  see: f(113.16),
  inIR: f(113.88),
  infrared: f(114.12),
  heatLight: f(115.4),
  light: f(115.72),
  end: f(116.28),
} as const;

/**
 * Part 4 layout (global frames): Part 4 runs 6989–9415 (116.48–156.92 s).
 * Opens on Part 3's last frame (infrared Earth) frozen and morphed into a 1960 desk globe.
 * S10 → zDive(36, the pencil star on the paper) → S11 → matchMorph(32, infrared swarm → book-cover star) → S12.
 */
export const P4 = {
  start: 6989,
  S10: { offset: 6989, duration: 763, out: 36 },
  S11: { offset: 7716, duration: 590, out: 32 },
  S12: { offset: 8274, duration: 1141 },
  total: 2426,
} as const;

/** Part 4 word onsets (global frames) */
export const W4 = {
  // S10 · 1960 study
  in: f(116.68),
  y1960: f(116.92),
  physicist: f(118.2),
  freeman: f(119.08),
  dyson: f(119.64),
  wrote: f(120.12),
  short: f(120.6),
  paper: f(120.92),
  wild: f(121.72),
  idea: f(122.2),
  ideaEnd: f(122.92),
  if: f(123.16),
  civilization: f(123.56),
  growing: f(124.76),
  growingEnd: f(125.08),
  oneDay: f(125.59),
  need: f(126.56),
  all: f(126.88),
  energy: f(127.36),
  star: f(128.16),
  starEnd: f(128.8),
  // S11 · the swarm
  so: f(129.12),
  surround: f(129.92),
  collectors: f(131.19),
  collectorsEnd: f(132.16),
  and: f(132.31),
  captured: f(133.03),
  energy2: f(133.51),
  come: f(134.64),
  out: f(135.03),
  warm: f(136.16),
  infrared: f(136.64),
  glow: f(137.44),
  glowEnd: f(137.84),
  // S12 · her home lab, the 1937 novel
  he: f(138.42),
  admitted: f(139.06),
  not: f(141.22),
  lab: f(141.7),
  labEnd: f(142.26),
  science: f(142.58),
  novel: f(143.46),
  y1937: f(144.1),
  y1937End: f(145.54),
  vSo: f(145.86),
  vScience: f(147.22),
  vSciFi: f(148.26),
  vEnd: f(149.22),
  it: f(149.3),
  more: f(149.86),
  think: f(150.74),
  thinkEnd: f(151.22),
  but: f(151.62),
  bigger: f(152.58),
  questionEnd: f(153.3),
  who: f(154.07),
  need2: f(155.03),
  much: f(155.75),
  power: f(156.16),
  powerEnd: f(156.72),
} as const;

/**
 * Part 5 layout (global frames): Part 5 runs 9415–11892 (156.92–198.20 s), cut in the 0.51 s pause after
 * the lead's "Wasteful." Opens on Part 4's last frame (her whiteboard) frozen; the board becomes the lit
 * window of a 1964 observatory. S13 → zDive(36, the ⚡ tile on the rank board) → S14 → whip(28) → S15 →
 * matchMorph(32, the Earth speck → her lab window) → S16 (her home lab; Part 6 continues there).
 */
export const P5 = {
  start: 9415,
  S13: { offset: 9415, duration: 789, out: 36 },
  S14: { offset: 10168, duration: 855, out: 28 },
  S15: { offset: 10995, duration: 805, out: 32 },
  S16: { offset: 11768, duration: 124 },
  total: 2477,
} as const;

/** Part 5 word onsets (global frames) */
export const W5 = {
  // S13 · 1964, rank by energy
  in: f(157.11),
  y1964: f(157.44),
  soviet: f(159.11),
  astronomer: f(159.59),
  named: f(160.23),
  nikolai: f(160.47),
  kardashev: f(161.11),
  found: f(161.83),
  rank: f(162.88),
  civilizations: f(163.28),
  not: f(164.72),
  art: f(165.19),
  or1: f(165.67),
  kindness: f(166.07),
  or2: f(166.72),
  follower: f(167.03),
  count: f(167.59),
  by: f(168.24),
  energy: f(168.72),
  energyEnd: f(169.52),
  // S14 · three types
  type1: f(170.08),
  uses1: f(170.72),
  planet: f(172.96),
  type2: f(173.84),
  uses2: f(174.72),
  star: f(176.4),
  type3: f(177.28),
  uses3: f(178.32),
  galaxy: f(180.4),
  galaxyEnd: f(181.2),
  jumps: f(181.76),
  enormous: f(182.56),
  enormousEnd: f(183.12),
  // S15 · the Sun pours, Earth catches a sliver
  our: f(183.88),
  sun: f(184.19),
  pours: f(184.51),
  watts400: f(185.63),
  watts: f(187.39),
  earth: f(188.44),
  catches: f(188.83),
  billionth: f(190.59),
  billionthEnd: f(191.39),
  nearly: f(191.88),
  sunlight: f(192.75),
  made: f(193.63),
  just: f(194.03),
  flies: f(194.83),
  space: f(195.72),
  spaceEnd: f(196.35),
  // S16 · her home lab
  wasteful: f(197.31),
  wastefulEnd: f(197.95),
} as const;

/**
 * Part 6 layout (global frames): Part 6 runs 11892–14431 (198.20–240.52 s), cut in the 0.53 s pause after
 * "…you need billions more." Opens exactly where Part 5 ends (S16's home lab, same camera and pose).
 * S17 (her lab, tape measure) → zDive(40, the Earth bead at 0.73) → S18 (one bulb → the 500-bulb Type I
 * board → a Type II star) → matchMorph(32, the star → the red star in her window) → S19 (her lab, alien sky).
 */
export const P6 = {
  start: 11892,
  S17: { offset: 11892, duration: 944, out: 40 },
  S18: { offset: 12796, duration: 1196, out: 32 },
  S19: { offset: 13960, duration: 471 },
  total: 2539,
} as const;

/** Part 6 word onsets (global frames) */
export const W6 = {
  // S17 · in-between scores, her line
  and: f(198.46),
  where: f(198.86),
  carl: f(200.38),
  sagan: f(200.7),
  came: f(201.18),
  inBetween: f(202.7),
  scores: f(203.42),
  scoresEnd: f(204.22),
  by: f(204.62),
  math: f(205.02),
  humanity: f(205.66),
  today: f(206.3),
  sits: f(206.7),
  about: f(207.34),
  n073: f(207.66),
  n073End: f(209.5),
  hold: f(209.58),
  notEvenL: f(210.86),
  typeL: f(211.26),
  oneL: f(211.58),
  lineEnd: f(212.14),
  not: f(212.14),
  close: f(212.94),
  closeEnd: f(213.33),
  // S18 · 20 trillion watts, ×500, Type II?
  every: f(214.13),
  power: f(214.53),
  plant: f(214.92),
  car: f(215.56),
  phone: f(216.13),
  onEarth: f(216.53),
  together: f(217.0),
  uses: f(217.81),
  tw20: f(218.76),
  watts: f(219.81),
  wattsEnd: f(220.68),
  type1: f(220.92),
  means: f(221.64),
  atLeast: f(222.13),
  x500: f(222.6),
  times: f(223.64),
  more: f(224.04),
  moreEnd: f(224.6),
  so: f(225.32),
  type1b: f(226.13),
  far: f(227.25),
  awayEnd: f(228.0),
  how: f(228.58),
  anyone: f(229.06),
  build: f(229.94),
  type2: f(230.26),
  two: f(230.58),
  twoEnd: f(231.22),
  lets: f(231.62),
  goBack: f(232.02),
  alien: f(232.82),
  engineer: f(233.3),
  engineerEnd: f(234.18),
  // S19 · her lab, the alien sky
  me: f(234.34),
  again: f(234.74),
  meEnd: f(235.3),
  you: f(235.46),
  again2End: f(236.58),
  your: f(236.9),
  mirrors: f(237.22),
  work: f(237.78),
  but: f(238.66),
  need: f(238.98),
  billions: f(239.3),
  more2: f(239.94),
  more2End: f(240.27),
} as const;
