/** The user's three palettes (2026-12-22). Everything in the film is one of these, or a deep shade of one. */
export const PAL = {
  royal: "#0021BC", azure: "#0089F5", cyan: "#00DCFF", violet: "#6600D5", pink: "#FF42A6", sun: "#FDD43B",
  magenta: "#FF00AA", amber: "#FFAA00", lime: "#CCFF00", green: "#22FF00", aqua: "#00FFFF", sky: "#00AAFF", leaf: "#AAFF00",
  /** deep shades of the palette blue: night, stone in shadow */
  ink: "#020617", night: "#04103A", deep: "#071C66", stone: "#4A63A8",
  /** the one added colour: the voice says "red thread" */
  thread: "#F0142F",
  porcelain: "#F3EEE6", linen: "#E9E6DC", brass: "#C98A2B", iron: "#1B2238",
} as const;
/** jewel glass of the ten thousand lanterns: mostly flame gold, the rest of the palette in small amounts */
export const GLASS: [string, number][] = [[PAL.amber, 0.40], [PAL.sun, 0.27], ["#FF7A1A", 0.08], [PAL.pink, 0.08], [PAL.cyan, 0.08], [PAL.azure, 0.04], [PAL.leaf, 0.04], [PAL.violet, 0.01]];
