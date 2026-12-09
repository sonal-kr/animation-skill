/**
 * motionPhysics.ts — the "heavy, snappy, magnetic" motion core of the hybrid kit.
 *
 * Every visible movement in a video MUST come from one of these helpers. They are
 * pure functions of (frame, fps) — fully deterministic, safe for chunked rendering.
 *
 *   HEAVY_SLAM      hero objects, 3D titles, major focal props
 *   SNAPPY_POP      icons, callouts, secondary props (10–14 frame pop at 60 fps)
 *   TACTILE_WEIGHT  camera pushes, heavy slabs, terrain shifts (deep momentum, no jitter)
 *   ELASTIC_SQUASH  landings, gestures, reactions (volume-conserving squash & stretch)
 */
import { Easing, interpolate, random, spring, type SpringConfig } from "remotion";

export const FPS = 60;

// ─── Spring presets (exact values are part of the style contract) ──────────────
export const HEAVY_SLAM = { mass: 1.4, stiffness: 280, damping: 18 } as const;
export const SNAPPY_POP = { mass: 0.7, stiffness: 360, damping: 16 } as const;
export const TACTILE_WEIGHT = { mass: 2.2, stiffness: 180, damping: 22 } as const;
/** Low damping ratio (~0.26): drives the bounce value b for scaleX = 1 + b, scaleY = 1 - b. */
export const ELASTIC_SQUASH = { mass: 0.9, stiffness: 420, damping: 10 } as const;

export const SPRINGS = { HEAVY_SLAM, SNAPPY_POP, TACTILE_WEIGHT, ELASTIC_SQUASH } as const;
export type SpringPreset = keyof typeof SPRINGS;

const cfg = (p: SpringPreset): Partial<SpringConfig> => ({ ...SPRINGS[p], overshootClamping: false });

/** Raw 0 → 1 spring (with natural overshoot) starting at `delay`. Returns 0 before the delay. */
export function springAt(frame: number, fps: number, preset: SpringPreset, delay = 0): number {
  if (frame < delay) return 0;
  return spring({ frame: frame - delay, fps, config: cfg(preset) });
}

/** Peak value a preset's 0→1 spring reaches (used to normalise overshoot to an exact target). */
const peakCache = new Map<string, number>();
export function springPeak(preset: SpringPreset, fps = FPS): number {
  const key = `${preset}@${fps}`;
  const hit = peakCache.get(key);
  if (hit !== undefined) return hit;
  let peak = 1;
  for (let f = 0; f < fps * 4; f++) peak = Math.max(peak, spring({ frame: f, fps, config: cfg(preset) }));
  peakCache.set(key, peak);
  return peak;
}

/** Frames until a preset is visually settled (|v-1| < 0.005 for good). */
export function settleFrames(preset: SpringPreset, fps = FPS): number {
  let last = 0;
  for (let f = 0; f < fps * 6; f++) {
    if (Math.abs(spring({ frame: f, fps, config: cfg(preset) }) - 1) > 0.005) last = f;
  }
  return last + 1;
}

/** Frame an entry (threePhaseEntry with `anticipation` frames) first touches its target — its landing / impact frame. */
export function impactFrameOf(delay: number, preset: SpringPreset = "HEAVY_SLAM", anticipation = 4, fps = FPS): number {
  for (let f = 0; f < fps * 2; f++) if (spring({ frame: f, fps, config: cfg(preset) }) >= 1) return delay + anticipation + f;
  return delay + anticipation;
}

/**
 * Spring 0→1 whose first overshoot peaks EXACTLY at `overshoot` (e.g. 1.08) and settles at 1.
 * Undershoots after the peak are kept natural (they are tiny).
 */
export function shapedSpring(
  frame: number,
  fps: number,
  preset: SpringPreset,
  delay = 0,
  overshoot = 1.08,
): number {
  const s = springAt(frame, fps, preset, delay);
  if (s <= 1) return s;
  const peak = springPeak(preset, fps);
  if (peak <= 1.0001) return s;
  return 1 + (s - 1) * ((overshoot - 1) / (peak - 1));
}

// ─── Rule A.2 — Anticipation → Overshoot → Settle ──────────────────────────────
export type EntryMode =
  /** element is not on screen yet: it arrives (dip + pull-back while fading in, then slams in) */
  | "appear"
  /** element is already visible and reacts / gets emphasised: dip to 0.85, snap past 1.08, settle */
  | "emphasis"
  /** element leaves: anticipation swell, then snaps away along `from` */
  | "exit";

export interface EntryOptions {
  frame: number;
  fps: number;
  delay?: number;
  preset?: SpringPreset;
  mode?: EntryMode;
  /** 3–5 frames. */
  anticipationFrames?: number;
  /** Scale reached at the bottom of the anticipation dip. */
  dipScale?: number;
  /** Pull-back distance (px) during anticipation, along the travel direction. */
  pullPx?: number;
  /** Exact peak of the overshoot. */
  overshootScale?: number;
  /** Start offset (px) for "appear" — the element travels from here to (0,0). */
  from?: { x: number; y: number };
  /** Start rotation (deg) for "appear". */
  fromRotate?: number;
}

export interface EntryState {
  scale: number;
  x: number;
  y: number;
  rotate: number;
  opacity: number;
  /** 0 before start, 1 during anticipation, 2 during snap/settle, 3 once settled. */
  phase: 0 | 1 | 2 | 3;
  /** Raw snap spring (0→1 with overshoot) — handy for driving secondary props. */
  snap: number;
}

const easeInOut = Easing.inOut(Easing.quad);

export function threePhaseEntry(o: EntryOptions): EntryState {
  const {
    frame,
    fps,
    delay = 0,
    preset = "HEAVY_SLAM",
    mode = "appear",
    anticipationFrames = 4,
    dipScale = 0.85,
    pullPx = 15,
    overshootScale = 1.08,
    from = { x: 0, y: 0 },
    fromRotate = 0,
  } = o;
  const a = Math.max(3, Math.min(5, anticipationFrames));
  const local = frame - delay;
  const len = Math.hypot(from.x, from.y);
  // Pull-back direction: further along the side the element comes from (or downward if static).
  const dir = len > 0 ? { x: from.x / len, y: from.y / len } : { x: 0, y: 1 };

  if (mode === "exit") {
    if (local < 0) return { scale: 1, x: 0, y: 0, rotate: 0, opacity: 1, phase: 0, snap: 0 };
    const t = easeInOut(Math.min(1, local / a));
    if (local < a) {
      return { scale: 1 + 0.06 * t, x: -dir.x * pullPx * t, y: -dir.y * pullPx * t, rotate: 0, opacity: 1, phase: 1, snap: 0 };
    }
    const s = springAt(local, fps, preset, a);
    // once the exit spring has reached its target it stays gone (no ghost while the spring rings)
    let gone = false;
    for (let f = Math.ceil(a); f <= local && !gone; f++) gone = springAt(f, fps, preset, a) >= 1;
    if (gone) return { scale: 0.6, x: from.x, y: from.y, rotate: fromRotate, opacity: 0, phase: 3, snap: 1 };
    return {
      scale: interpolate(s, [0, 1], [1.06, 0.6], { extrapolateRight: "clamp" }),
      x: interpolate(s, [0, 1], [-dir.x * pullPx, from.x]),
      y: interpolate(s, [0, 1], [-dir.y * pullPx, from.y]),
      rotate: fromRotate * s,
      opacity: interpolate(s, [0.55, 1], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
      phase: s > 0.995 ? 3 : 2,
      snap: s,
    };
  }

  const startScale = mode === "appear" ? dipScale : 1;
  if (local < 0) {
    return {
      scale: startScale,
      x: mode === "appear" ? from.x : 0,
      y: mode === "appear" ? from.y : 0,
      rotate: mode === "appear" ? fromRotate : 0,
      opacity: mode === "appear" ? 0 : 1,
      phase: 0,
      snap: 0,
    };
  }

  // Phase 1 — anticipation dip (3–5 frames)
  const t = easeInOut(Math.min(1, local / a));
  const dipBottom = mode === "appear" ? dipScale - 0.03 : dipScale;
  const anticScale = interpolate(t, [0, 1], [startScale, dipBottom]);
  const baseX = mode === "appear" ? from.x : 0;
  const baseY = mode === "appear" ? from.y : 0;
  const pullX = baseX + dir.x * pullPx * t;
  const pullY = baseY + dir.y * pullPx * t;
  if (local < a) {
    return {
      scale: anticScale,
      x: pullX,
      y: pullY,
      rotate: mode === "appear" ? fromRotate : 0,
      opacity: mode === "appear" ? interpolate(t, [0, 0.7], [0, 1], { extrapolateRight: "clamp" }) : 1,
      phase: 1,
      snap: 0,
    };
  }

  // Phase 2 + 3 — explosive snap past `overshootScale`, crisp settle to 1.0
  const s = springAt(local, fps, preset, a);
  const shaped = shapedSpring(local, fps, preset, a, overshootScale);
  const scale = shaped <= 1 ? dipBottom + (1 - dipBottom) * shaped : shaped;
  const endX = baseX + dir.x * pullPx;
  const endY = baseY + dir.y * pullPx;
  return {
    scale,
    x: endX * (1 - s),
    y: endY * (1 - s),
    rotate: (mode === "appear" ? fromRotate : 0) * (1 - s),
    opacity: 1,
    phase: local - a > settleFrames(preset, fps) ? 3 : 2,
    snap: s,
  };
}

// ─── ELASTIC_SQUASH ─────────────────────────────────────────────────────────
/**
 * Volume-conserving squash & stretch after an impact at `impactFrame`.
 * b starts at +intensity (wide & flat), rebounds negative (tall & thin), decays to 0.
 * Set `exactVolume` to use scaleY = 1/scaleX instead of 1 - b.
 */
export function elasticSquash(
  frame: number,
  fps: number,
  impactFrame: number,
  intensity = 0.16,
  exactVolume = false,
): { scaleX: number; scaleY: number; bounce: number } {
  if (frame < impactFrame) return { scaleX: 1, scaleY: 1, bounce: 0 };
  const v = spring({ frame: frame - impactFrame, fps, config: cfg("ELASTIC_SQUASH"), from: 1, to: 0 });
  const b = intensity * v;
  const scaleX = 1 + b;
  return { scaleX, scaleY: exactVolume ? 1 / scaleX : 1 - b, bounce: b };
}

/** Sum of several squashes (e.g. one per landing / stressed syllable). */
export function multiSquash(frame: number, fps: number, impacts: number[], intensity = 0.12) {
  let b = 0;
  for (const at of impacts) b += elasticSquash(frame, fps, at, intensity).bounce;
  b = Math.max(-0.3, Math.min(0.3, b));
  return { scaleX: 1 + b, scaleY: 1 - b, bounce: b };
}

// ─── Rule A.3 — Impact ripple & staggered cascade ─────────────────────────────
/**
 * How a neighbour reacts to a heavy landing. Reaction begins 2–4 frames after impact
 * (further neighbours react later), as a quick damped shockwave.
 */
export function impactReaction(
  frame: number,
  impactFrame: number,
  distancePx: number,
  strength = 1,
): { delay: number; shock: number; scale: number; lift: number; shadowScale: number } {
  const delay = Math.round(interpolate(distancePx, [0, 900], [2, 4], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const t = frame - impactFrame - delay;
  if (t < 0) return { delay, shock: 0, scale: 1, lift: 0, shadowScale: 1 };
  const falloff = interpolate(distancePx, [0, 1200], [1, 0.25], { extrapolateRight: "clamp" }) * strength;
  // Damped sine: crisp first kick, 2 visible wobbles, gone in ~24 frames.
  const shock = Math.exp(-t / 7) * Math.sin((t / 22) * Math.PI * 2 + Math.PI / 2 - 0.0001) * falloff;
  const kick = Math.max(0, shock);
  return {
    delay,
    shock,
    scale: 1 + 0.06 * shock,
    lift: -10 * kick, // px, hops up on the first kick
    shadowScale: 1 + 0.25 * kick,
  };
}

export type StaggerPattern = "sequential" | "reverse" | "center-out" | "edges-in" | "shuffled";

/** Delay for item `index` of `count` with a 3–5 frame cascade. Never 0 between neighbours. */
export function staggerDelay(
  index: number,
  count: number,
  step = 4,
  pattern: StaggerPattern = "sequential",
  seed = "stagger",
): number {
  const s = Math.max(3, Math.min(5, step));
  const c = (count - 1) / 2;
  // every pattern is a strict ranking → no two items ever start on the same frame
  const key = (i: number): number =>
    pattern === "reverse"
      ? count - i
      : pattern === "center-out"
        ? Math.abs(i - c) * 1000 + i
        : pattern === "edges-in"
          ? -Math.abs(i - c) * 1000 + i
          : pattern === "shuffled"
            ? random(`${seed}-${i}`)
            : i;
  const ranks = Array.from({ length: count }, (_, i) => i).sort((p, q) => key(p) - key(q));
  return ranks.indexOf(index) * s;
}

/** Stagger by distance from an impact / origin point (ripple cascade). */
export function radialStagger(x: number, y: number, ox: number, oy: number, pxPerFrame = 90): number {
  return Math.max(3, Math.round(Math.hypot(x - ox, y - oy) / pxPerFrame));
}

// ─── Rule A.4 — Continuous living motion ─────────────────────────────────────
export interface AmbientOptions {
  /** px */
  bob?: number;
  /** seconds per cycle */
  period?: number;
  /** degrees of slow tilt */
  tilt?: number;
  /** deterministic phase seed so neighbours never move in unison */
  seed?: string | number;
  /** 0..1 audio amplitude to add a subtle pulse */
  audio?: number;
  pulse?: number;
}

export function ambientDrift(frame: number, fps: number, o: AmbientOptions = {}) {
  const { bob = 6, period = 3.2, tilt = 1.5, seed = 0, audio = 0, pulse = 0.03 } = o;
  const phase = random(`amb-${seed}`) * Math.PI * 2;
  const w = (Math.PI * 2) / (period * fps);
  return {
    y: Math.sin(frame * w + phase) * bob,
    x: Math.sin(frame * w * 0.61 + phase * 1.7) * bob * 0.35,
    rotate: Math.sin(frame * w * 0.5 + phase * 0.6) * tilt,
    scale: 1 + Math.sin(frame * w * 1.3 + phase) * 0.006 + audio * pulse,
  };
}

/** Breathing value in [-1, 1] — for glows, emissive intensity, particle drift. */
export const breathe = (frame: number, fps: number, period = 2.8, seed: string | number = 0) =>
  Math.sin((frame / (period * fps)) * Math.PI * 2 + random(`br-${seed}`) * Math.PI * 2);

// ─── Keyframed spring tracks (camera, slabs, morph params) ─────────────────────
export interface SpringKey<T extends Record<string, number>> {
  frame: number;
  value: T;
  preset?: SpringPreset;
  /** Add a small reverse "wind-up" before the move (fraction of the move). Default 0.05. */
  anticipation?: number;
}

/**
 * Value at `frame` of a track of keys. Each move springs from the previous key to the next
 * (moves superpose, so an interrupting key never pops). Deterministic and seek-safe.
 */
export function springTrack<T extends Record<string, number>>(frame: number, fps: number, keys: SpringKey<T>[]): T {
  if (keys.length === 0) throw new Error("springTrack needs at least one key");
  const out = { ...keys[0].value } as Record<string, number>;
  for (let i = 1; i < keys.length; i++) {
    const k = keys[i];
    const prev = keys[i - 1].value;
    const preset = k.preset ?? "TACTILE_WEIGHT";
    const ant = k.anticipation ?? 0.05;
    const local = frame - k.frame;
    if (local < 0) continue;
    const s = springAt(local, fps, preset, 0);
    // wind-up: brief move opposite to travel during the first 5 frames, fades as the spring takes over
    const wind = ant > 0 ? Math.sin(Math.min(1, local / 5) * Math.PI) * (1 - s) * ant : 0;
    for (const key of Object.keys(k.value)) {
      const d = (k.value as Record<string, number>)[key] - (prev as Record<string, number>)[key];
      out[key] += d * s - d * wind;
    }
  }
  return out as T;
}

/** Seeded deterministic random helpers (never use Math.random in a video). */
export const rand = (seed: string | number, min = 0, max = 1) => min + random(seed) * (max - min);
export const randInt = (seed: string | number, min: number, max: number) => Math.floor(rand(seed, min, max + 1));

/** seconds → frames at the project fps. */
export const sec = (s: number, fps = FPS) => Math.round(s * fps);
