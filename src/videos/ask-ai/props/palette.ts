/**
 * Ask AI (video 4) colour script. The user's two reference palettes, used for the majority of every scene:
 *   A: deep blue, azure, cyan, violet, pink, yellow
 *   B: sky, purple, magenta, green, lime
 * Grounds are deep shades of palette A's blue, so even the darks stay "in palette".
 */
import { shade, light, mix } from "../../../components/hybrid-kit";

export const PAL = {
  // palette A
  blue: "#0021BC",
  azure: "#0089F5",
  cyan: "#00DCFF",
  violet: "#6600D5",
  pink: "#FF42A6",
  yellow: "#FDD43B",
  // palette B
  sky: "#00AAFF",
  purple: "#A000FF",
  magenta: "#FF0099",
  green: "#22FF00",
  lime: "#AAFF00",
  // grounds (deep shades of blue / violet)
  night: "#020536",
  ink: "#01031F",
  deep: "#06108A",
  plum: "#2A0078",
  white: "#F4F7FF",
} as const;

/** Bright block colours in a fixed cycle (word blocks, tokens, keycaps). */
export const CYCLE = [PAL.cyan, PAL.pink, PAL.yellow, PAL.azure, PAL.lime, PAL.purple, PAL.magenta, PAL.sky] as const;
export const cyc = (i: number) => CYCLE[((i % CYCLE.length) + CYCLE.length) % CYCLE.length];

/** 3 tonal steps + rim for a solid form of colour c. */
export const tones3 = (c: string) => ({ top: light(c, 0.18), base: c, side: shade(c, 0.32), deep: shade(c, 0.55), rim: mix(c, "#FFFFFF", 0.6) });

/** Readable text colour on a block of colour c. */
export const inkOn = (c: string) => ([PAL.yellow, PAL.lime, PAL.cyan, PAL.green, PAL.sky] as string[]).includes(c) ? "#10063F" : "#FFFFFF";
