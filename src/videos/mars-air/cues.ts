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

/** Part 2 = 2529–5197 (42.15–86.62 s), cut in the pause after "…choose one too." and before "Here's how it works". Same shot goes on. */
export const P2 = { start: 2529, total: 2668 } as const;
export const W2 = {
  ledger: 2551, company: 2647, colonists: 2711, staff: 2754, oxygen: 2804, price: 2856, cant: 2921, switched: 2948, off: 2964, unless: 2983, breaks: 3013, contract: 3038,
  never: 3107, breaks2: 3128, a2: 3149, contract2: 3161, contract2End: 3182, its: 3227, first: 3233, diary: 3254, sentences: 3319,
  /** Air is a resource. Resources have prices. */
  w: [3365, 3421, 3437, 3446, 3533, 3542, 3571], pricesEnd: 3594,
  and: 3623, cinder: 3625, exactly: 3666, one: 3698, rule: 3727, ruleEnd: 3751,
  /** No human may die from lack of oxygen */
  r: [3790, 3798, 3823, 3839, 3859, 3875, 3888, 3900], oxygenEnd: 3928,
  everything: 3971, privacy: 4037, votes: 4093, comfort: 4129, freedom: 4172, is: 4223, negotiable: 4229, negotiableEnd: 4265,
  oneOf: 4309, colonies: 4337, come: 4379, two: 4406, days: 4430, running: 4466, air: 4500, airEnd: 4514, it: 4554, isnt: 4560, think: 4605, thinkEnd: 4618,
  and2: 4657, end: 4691, ship: 4744, lands: 4754, free: 4807, seat: 4816, home: 4831, anyone: 4874, wants: 4908, wantsEnd: 4938,
  so: 4973, keep: 4978, colony: 5029, mind: 5044, because: 5081, choose: 5134, one2: 5146, too: 5160, tooEnd: 5178,
} as const;
