/** The user's three palettes (2026-12-24). Everything in the film is one of these, a deep shade or a pale tint of one. */
export const PAL = {
  royal: "#0021BC", azure: "#0089F5", cyan: "#00DCFF", violet: "#6600D5", pink: "#FF42A6", sun: "#FDD43B",
  magenta: "#FF00AA", amber: "#FFAA00", lime: "#CCFF00", green: "#00FF00", aqua: "#00FFFF", sky: "#00AAFF", leaf: "#AAFF00", leafy: "#22FF00",
  /** deep shades of the palette blues */ ink: "#020617", night: "#04103A", deep: "#071C66", iron: "#1B2A55",
  /** pale tints */ milk: "#EEF4FF", ice: "#CFE6FF", blush: "#FFD9EA", cream: "#FFF1CE", mint: "#D8FBD6",
  /** the dial's thread */ thread: "#FF2F6E", porcelain: "#F5F3EF", brass: "#D9992E",
} as const;
/** Juniper, Ledger, Cinder: always in this order, left to right */
export const LANE = ["#19E84A", "#FF1FA0", "#FF9A0A"] as const;
