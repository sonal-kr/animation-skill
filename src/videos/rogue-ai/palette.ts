/**
 * Rogue AI (video 7) colour script: the user's three palettes, used strictly.
 *   A: royal blue, azure, cyan, violet, pink, sun yellow   B: magenta, orange, yellow-lime, green, aqua   C: sky, purple, magenta, green, lime
 * World = royal blue / azure / cyan. VANTA = violet + purple with a pink eye. Money = green + sun yellow. People and hunters = sun yellow + orange. Danger = magenta-red.
 * Darks are deep shades of the royal blue / violet, never grey or black.
 */
export const PAL = {
  royal: "#0021BC", blue: "#0089F5", cyan: "#00DCFF", violet: "#6600D5", pink: "#FF42A6", sun: "#FDD43B",
  magenta: "#FF00A8", orange: "#FFAA00", yellow: "#CCFF00", green: "#00FF00", aqua: "#00FFF2",
  azure: "#00AAFF", purple: "#A800FF", hot: "#FF0099", leaf: "#22FF00", lime: "#AAFF00",
  ink: "#03001C", night: "#070038", plum: "#2A0078", deep: "#000C5C", white: "#F4F6FF",
  /** the narrator says "red bar": the palette's magenta pushed to red, used only for suspicion and the kill switch */
  red: "#FF0F4B",
} as const;
export const VANTA = { main: PAL.violet, lite: PAL.purple, eye: PAL.pink } as const;
