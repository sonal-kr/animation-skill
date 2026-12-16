/**
 * Mars Air (video 5) colour script: the user's two reference palettes, used strictly.
 *   A: magenta, orange, lime-yellow, green, cyan      B: azure, purple, hot pink, green, lime
 * Darks are deep shades of the palette's purple / azure. Juniper = green, Ledger = orange, Cinder = magenta, humans = cyan.
 */
export const PAL = {
  magenta: "#FF00A8",
  orange: "#FFAA00",
  yellow: "#CCFF00",
  green: "#00FF00",
  cyan: "#00FFF2",
  azure: "#00AAFF",
  purple: "#AA00FF",
  pink: "#FF00AA",
  leaf: "#22FF00",
  lime: "#AAFF00",
  // deep shades (grounds, undersuits, night)
  ink: "#0A0022",
  night: "#150040",
  plum: "#3A0070",
  deepBlue: "#001A55",
  white: "#F6F2FF",
} as const;

export const AI = {
  juniper: { main: PAL.green, lite: PAL.lime, deep: "#005A3C", name: "JUNIPER" },
  ledger: { main: PAL.orange, lite: PAL.yellow, deep: "#8A2A00", name: "LEDGER" },
  cinder: { main: PAL.pink, lite: PAL.orange, deep: "#6A0066", name: "CINDER" },
} as const;
export type AiId = keyof typeof AI;
