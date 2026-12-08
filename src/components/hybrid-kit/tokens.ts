/**
 * tokens.ts — typed access to the skill's design-tokens.json (single source of truth)
 * plus small colour helpers that implement the 2.5D shading rules.
 */
import raw from "../../../.claude/skills/tactile-hybrid-motion/design-tokens.json";

export const TOKENS = raw;
export type WorldMode = keyof typeof raw.color.worldModes;
export type SkinTone = Exclude<keyof typeof raw.color.skinTones, "note">;
export type HairTone = keyof typeof raw.color.hairTones;
export type Wardrobe = keyof typeof raw.character.wardrobe;
export type DepthName = (typeof raw.depthLayers.layers)[number]["name"];

export interface WorldPalette {
  /** 4 background stops, deepest first (or sky top → bottom for dayBloom). */
  bg: string[];
  mid: string[];
  accents: string[];
  shadow: string;
}

export function world(mode: WorldMode): WorldPalette {
  const w = raw.color.worldModes[mode];
  return { bg: Object.values(w.background), mid: [...w.midtones], accents: [...w.accents], shadow: w.shadowTint };
}

export const skin = (t: SkinTone) => raw.color.skinTones[t];
export const hair = (t: HairTone) => raw.color.hairTones[t];
export interface WardrobeColors {
  top: string;
  bottom: string;
  shoes: string;
  accent: string;
  inner?: string;
  hat?: string;
  visor?: string;
}
export const wardrobe = (w: Wardrobe) => raw.character.wardrobe[w] as WardrobeColors;
/** Wardrobe preset + per-character colour overrides (undefined overrides are ignored). */
export function mergeWardrobe(w: Wardrobe, overrides: Partial<WardrobeColors> = {}): WardrobeColors {
  const out = { ...wardrobe(w) };
  for (const [k, v] of Object.entries(overrides)) if (v) (out as unknown as Record<string, string>)[k] = v;
  return out;
}
export const depthLayer = (name: DepthName) => raw.depthLayers.layers.find((l) => l.name === name)!;
export const families = raw.color.families;

// ─── Colour maths (HSL) ─────────────────────────────────────────────────────
type HSL = { h: number; s: number; l: number; a: number };

export function hexToRgb(hex: string): { r: number; g: number; b: number; a: number } {
  let h = hex.replace("#", "");
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  const a = h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1;
  return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16), a };
}

export function rgba(hex: string, alpha: number): string {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r},${g},${b},${alpha})`;
}

function toHsl(hex: string): HSL {
  const { r, g, b, a } = hexToRgb(hex);
  const R = r / 255, G = g / 255, B = b / 255;
  const max = Math.max(R, G, B), min = Math.min(R, G, B);
  const l = (max + min) / 2;
  let h = 0, s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === R) h = (G - B) / d + (G < B ? 6 : 0);
    else if (max === G) h = (B - R) / d + 2;
    else h = (R - G) / d + 4;
    h *= 60;
  }
  return { h, s, l, a };
}

function fromHsl({ h, s, l }: HSL): string {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  const [r, g, b] =
    h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  const hx = (v: number) => Math.round(Math.max(0, Math.min(1, v + m)) * 255).toString(16).padStart(2, "0");
  return `#${hx(r)}${hx(g)}${hx(b)}`;
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
/** Rotate hue toward a target hue by at most `deg`. */
function hueToward(h: number, target: number, deg: number): number {
  const d = ((target - h + 540) % 360) - 180;
  return (h + Math.sign(d) * Math.min(Math.abs(d), deg) + 360) % 360;
}

/** 2.5D shade step: −12% lightness, hue nudged 8° toward violet (never grey). */
export function shade(hex: string, amount = 0.12): string {
  const c = toHsl(hex);
  return fromHsl({ ...c, h: hueToward(c.h, 265, 8), l: clamp01(c.l - amount), s: clamp01(c.s + 0.04) });
}
/** 2.5D light step: +10% lightness, hue nudged 4° toward warm yellow. */
export function light(hex: string, amount = 0.1): string {
  const c = toHsl(hex);
  return fromHsl({ ...c, h: hueToward(c.h, 55, 4), l: clamp01(c.l + amount) });
}
export function mix(a: string, b: string, t: number): string {
  const A = hexToRgb(a), B = hexToRgb(b);
  const m = (x: number, y: number) => Math.round(x + (y - x) * t).toString(16).padStart(2, "0");
  return `#${m(A.r, B.r)}${m(A.g, B.g)}${m(A.b, B.b)}`;
}
export function saturate(hex: string, factor: number): string {
  const c = toHsl(hex);
  return fromHsl({ ...c, s: clamp01(c.s * factor) });
}
/** Relative luminance contrast ratio (WCAG formula) — used by the self-critique checklist. */
export function contrastRatio(a: string, b: string): number {
  const lum = (hex: string) => {
    const { r, g, b: bb } = hexToRgb(hex);
    const f = (v: number) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(bb);
  };
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

/** Base / shade / light triple for any flat colour. */
export const tones = (base: string) => ({ base, shade: shade(base), light: light(base) });

export const FONT_STACK = raw.typography.stack;
