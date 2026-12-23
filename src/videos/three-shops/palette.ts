/** The user's three palettes (2026-12-24). Everything is one of these, a deep shade or a pale tint of one. */
export const PAL = {
  royal: "#0021BC", azure: "#0089F5", cyan: "#00DCFF", violet: "#6600D5", pink: "#FF42A6", sun: "#FDD43B",
  magenta: "#FF00AA", amber: "#FFAA00", lime: "#CCFF00", green: "#00FF00", aqua: "#00FFF2",
  sky: "#00AAFF", purple: "#AA00FF", leafy: "#22FF00", leaf: "#AAFF00",
  /** deep shades of the palette blues and violets */ ink: "#050B2E", night: "#04104F", deep: "#0A1F7A", plum: "#2A0A6B",
  /** pale tints for walls, shirts, paper */ milk: "#EEF4FF", ice: "#CFE6FF", blush: "#FFD3EA", cream: "#FFF1C2", mint: "#D6FBD0", lilac: "#DCCBFF",
} as const;
/** lane colours, always in this order */
export const LANE = { gpt: "#16D916", claude: PAL.amber, grok: "#FF1FA2" } as const;
/** the inner light: the same in all three, because Claude plays all three */
export const INNER = "#FFC23A";
