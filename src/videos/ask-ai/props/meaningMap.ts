/**
 * The meaning map (video 4, Part 3): data + a small perspective camera.
 * The map is a flat plate in its own units (u right, v "north" = up the screen, h = height above it).
 * The camera rotates the plate about the focus point (spin about the plate's normal, then tilt about the screen x axis),
 * dollies it by dz and projects with a perspective distance PER onto the screen point (OX, OY).
 */
import { rand } from "../../../components/hybrid-kit";
import { PAL } from "./palette";
import type { IconName } from "./pin";

export const PER = 1600;
export const OX = 960;
export const OY = 600;
export const HALF = 2600;

export type MapCam = { cu: number; cv: number; tilt: number; dz: number; spin: number };
export type Proj = { x: number; y: number; s: number; z: number; ok: boolean };

export function project(cam: MapCam, u: number, v: number, h = 0): Proj {
  const x0 = u - cam.cu;
  const y0 = v - cam.cv;
  const sp = (cam.spin * Math.PI) / 180;
  const x1 = x0 * Math.cos(sp) - y0 * Math.sin(sp);
  const y1 = x0 * Math.sin(sp) + y0 * Math.cos(sp);
  const a = (cam.tilt * Math.PI) / 180;
  const y2 = y1 * Math.cos(a) - h * Math.sin(a);
  const z2 = y1 * Math.sin(a) + h * Math.cos(a) + cam.dz;
  const d = PER - z2;
  const s = PER / Math.max(40, d);
  return { x: OX + x1 * s, y: OY + y2 * s, s, z: z2, ok: d > 120 };
}

/** SVG polygon points of a ground circle */
export function ringPts(cam: MapCam, u: number, v: number, r: number, n = 40): string {
  const out: string[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const p = project(cam, u + Math.cos(a) * r, v + Math.sin(a) * r);
    out.push(`${p.x.toFixed(1)},${p.y.toFixed(1)}`);
  }
  return out.join(" ");
}

export type Region = { id: string; u: number; v: number; r: number; c: string; name?: string };
export const REGIONS: Region[] = [
  { id: "weather", u: 20, v: -40, r: 340, c: PAL.cyan, name: "WEATHER" },
  { id: "animals", u: -1070, v: -620, r: 330, c: PAL.lime, name: "ANIMALS" },
  { id: "cities", u: 1060, v: -720, r: 340, c: PAL.yellow, name: "CITIES" },
  { id: "people", u: -660, v: 650, r: 330, c: PAL.pink, name: "PEOPLE" },
  { id: "royals", u: 560, v: 660, r: 330, c: PAL.purple, name: "ROYALTY" },
  // unnamed neighbourhoods (the rest of the vocabulary)
  { id: "food", u: -1850, v: 250, r: 300, c: PAL.magenta },
  { id: "numbers", u: 1900, v: 150, r: 300, c: PAL.sky },
  { id: "verbs", u: 250, v: -1700, r: 330, c: PAL.green },
  { id: "colours", u: -250, v: 1800, r: 300, c: PAL.pink },
  { id: "feelings", u: 1750, v: 1600, r: 320, c: PAL.yellow },
  { id: "science", u: -1800, v: -1700, r: 320, c: PAL.azure },
  { id: "sport", u: 1800, v: -1750, r: 300, c: PAL.lime },
  { id: "music", u: -1900, v: 1650, r: 300, c: PAL.purple },
  { id: "code", u: 900, v: 1900, r: 260, c: PAL.cyan },
  { id: "body", u: -1000, v: -1500, r: 260, c: PAL.magenta },
  { id: "time", u: 1000, v: -1550, r: 260, c: PAL.sky },
];

/** `at` names the W3 cue that drops a big pin (none = standing from the start) */
export type Word = { w: string; u: number; v: number; c: string; icon?: IconName; at?: string };

/** man → woman, the same step from king lands on queen */
export const STEP = { du: 170, dv: -270 };
export const MAN = { u: -760, v: 760 };
export const KING = { u: 470, v: 800 };

export const PINS: Word[] = [
  { w: "sky", u: 0, v: 0, c: PAL.cyan, icon: "sky" },
  { w: "cloud", u: 175, v: -95, c: PAL.cyan, icon: "cloud", at: "cloud" },
  { w: "cat", u: -1150, v: -610, c: PAL.lime, icon: "cat", at: "cat" },
  { w: "dog", u: -985, v: -555, c: PAL.lime, icon: "dog", at: "dog" },
  { w: "Paris", u: 980, v: -740, c: PAL.yellow, icon: "tower", at: "paris" },
  { w: "London", u: 1150, v: -680, c: PAL.yellow, icon: "clock", at: "london" },
  { w: "man", u: MAN.u, v: MAN.v, c: PAL.pink, icon: "man", at: "man" },
  { w: "woman", u: MAN.u + STEP.du, v: MAN.v + STEP.dv, c: PAL.pink, icon: "woman", at: "woman" },
  { w: "king", u: KING.u, v: KING.v, c: PAL.purple, icon: "crown", at: "king" },
  { w: "queen", u: KING.u + STEP.du, v: KING.v + STEP.dv, c: PAL.purple, icon: "tiara", at: "queen" },
];

/** small neighbour words (dot + tiny label), always on once the map is revealed */
export const SMALL: Word[] = [
  { w: "rain", u: -150, v: -170, c: PAL.cyan },
  { w: "sun", u: -190, v: 95, c: PAL.cyan },
  { w: "storm", u: 210, v: 120, c: PAL.cyan },
  { w: "wind", u: 90, v: -235, c: PAL.cyan },
  { w: "kitten", u: -1250, v: -500, c: PAL.lime },
  { w: "puppy", u: -880, v: -680, c: PAL.lime },
  { w: "horse", u: -1260, v: -760, c: PAL.lime },
  { w: "mouse", u: -1010, v: -420, c: PAL.lime },
  { w: "Rome", u: 900, v: -590, c: PAL.yellow },
  { w: "Berlin", u: 1220, v: -850, c: PAL.yellow },
  { w: "Madrid", u: 1240, v: -560, c: PAL.yellow },
  { w: "Tokyo", u: 1380, v: -760, c: PAL.yellow },
  { w: "boy", u: -900, v: 900, c: PAL.pink },
  { w: "girl", u: -900 + STEP.du, v: 900 + STEP.dv, c: PAL.pink },
  { w: "prince", u: 340, v: 930, c: PAL.purple },
  { w: "princess", u: 340 + STEP.du, v: 930 + STEP.dv, c: PAL.purple },
];

/** the rest of the vocabulary as dots: clustered around every region, plus a thin scatter */
export type Dot = { u: number; v: number; c: string; ru: number; rv: number; r: number };
export const DOTS: Dot[] = (() => {
  const out: Dot[] = [];
  REGIONS.forEach((g, gi) => {
    const n = g.name ? 46 : 58;
    for (let i = 0; i < n; i++) {
      const a = rand(`md-a-${gi}-${i}`) * Math.PI * 2;
      const d = Math.pow(rand(`md-d-${gi}-${i}`), 0.7) * g.r * 0.95;
      out.push({
        u: g.u + Math.cos(a) * d,
        v: g.v + Math.sin(a) * d,
        c: g.c,
        ru: rand(`md-ru-${gi}-${i}`, -HALF * 0.92, HALF * 0.92),
        rv: rand(`md-rv-${gi}-${i}`, -HALF * 0.92, HALF * 0.92),
        r: rand(`md-r-${gi}-${i}`, 7, 13),
      });
    }
  });
  for (let i = 0; i < 160; i++) {
    out.push({ u: rand(`ms-u${i}`, -HALF * 0.95, HALF * 0.95), v: rand(`ms-v${i}`, -HALF * 0.95, HALF * 0.95), c: [PAL.azure, PAL.violet, PAL.sky][i % 3], ru: rand(`ms-ru${i}`, -HALF, HALF), rv: rand(`ms-rv${i}`, -HALF, HALF), r: rand(`ms-r${i}`, 5, 9) });
  }
  return out;
})();
