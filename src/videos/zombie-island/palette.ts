/**
 * Zombie Island (video 6) colour script: the user's three reference palettes, used strictly.
 *   A: azure, violet, hot pink, green, lime      B: royal blue, azure, cyan, violet, pink, sun yellow      C: magenta, orange, yellow, green, cyan
 * World = B (royal blue sea and sky, violet rock, pink dusk, yellow windows). AIs: Juniper green, Ledger orange, Cinder magenta, humans cyan.
 * Darks are deep shades of the royal blue / violet, never grey or black.
 */
export const PAL = {
  royal: "#0021BC", blue: "#0089F5", cyan: "#00DCFF", violet: "#6600D5", pink: "#FF42A6", sun: "#FDD43B",
  magenta: "#FF00A8", orange: "#FFAA00", yellow: "#CCFF00", green: "#00FF00", aqua: "#00FFF2",
  azure: "#00AAFF", purple: "#AA00FF", leaf: "#22FF00", lime: "#AAFF00",
  ink: "#05002A", night: "#0A0048", plum: "#2E0080", deep: "#000C5C", white: "#F4F6FF",
} as const;

export const AI = {
  juniper: { name: "JUNIPER", main: PAL.green, lite: PAL.lime, deep: "#00523F" },
  ledger: { name: "LEDGER", main: PAL.orange, lite: PAL.sun, deep: "#7A2600" },
  cinder: { name: "CINDER", main: PAL.magenta, lite: PAL.pink, deep: "#5E0070" },
  humans: { name: "HUMANS", main: PAL.cyan, lite: "#B8F6FF", deep: "#003C8A" },
} as const;
export type LaneId = keyof typeof AI;
export const LANES: LaneId[] = ["juniper", "ledger", "cinder", "humans"];
/** the dead: only ever lit by this colour */
export const DEAD = PAL.yellow;
