/**
 * SeamlessTransition.tsx — zero-hard-cut scene linking for @remotion/transitions.
 *
 *   zDive        camera dives straight through a focal object (doorway, lens, atom, screen…)
 *                and the next world opens from inside it (iris + scale handoff).
 *   matchMorph   the focal shape of scene A morphs (path + colour + position) into the
 *                focal object of scene B.
 *   whipParallax foreground layers wipe at 2× while background layers slide at 0.5×;
 *                tinted capsule slabs cover the seam.
 *
 * <SeamlessSeries/> refuses to build a series where any two scenes meet without one.
 */
import React, { useMemo } from "react";
import { AbsoluteFill, Easing, interpolate, spring, useVideoConfig } from "remotion";
import { TransitionSeries, type TransitionPresentation, type TransitionPresentationComponentProps, type TransitionTiming } from "@remotion/transitions";
import { getLength, getPointAtLength } from "@remotion/paths";
import { WhipContext } from "./TactileStage";
import { SPRINGS, type SpringPreset } from "./motionPhysics";
import { mix, rgba } from "./tokens";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// ─── Timings ────────────────────────────────────────────────────────────────
/**
 * Spring-shaped transition timing. Unlike a settle-stretched spring (which reaches the target in the first
 * third and spends the rest settling, so the move reads as a cut), the preset's time axis is scaled so it FIRST
 * reaches 1 at `arriveAt` of the duration; the remainder is its overshoot/settle (presentations clamp at 1).
 */
export function physicsTiming(preset: SpringPreset, durationInFrames: number, arriveAt = 0.8, latch = false): TransitionTiming {
  const config = { ...SPRINGS[preset], overshootClamping: false };
  const firstArrival = (fps: number) => {
    for (let f = 1; f < fps * 3; f++) if (spring({ frame: f, fps, config }) >= 1) return f;
    return fps;
  };
  return {
    getDurationInFrames: () => durationInFrames,
    getProgress: ({ frame, fps }) => {
      const k = firstArrival(fps) / (durationInFrames * arriveAt); // time-scale factor
      // once arrived, hold at 1: a settle dip below 1 would bring a morph's travelling shape back as a ghost
      if (latch && frame >= durationInFrames * arriveAt) return 1;
      return Math.min(1, spring({ frame, fps: fps / k, config }));
    },
  };
}
/** Camera-weight timing for dives and whips. */
export const heavyTiming = (durationInFrames = 40) => physicsTiming("TACTILE_WEIGHT", durationInFrames);
/** Slam timing for match-morphs — the shape lands with weight. */
export const slamTiming = (durationInFrames = 32) => physicsTiming("HEAVY_SLAM", durationInFrames, 0.8, true);

// ─── Z-axis camera dive ────────────────────────────────────────────────────────
export type ZDiveProps = {
  /** focal point in the EXITING scene, 0..1 of frame */
  focusX: number;
  focusY: number;
  /** where the next world opens (0..1). Defaults to frame centre. */
  openX?: number;
  openY?: number;
  /** how far the exiting scene scales as we pass through */
  depth?: number;
  /** colour of the glowing iris rim (the "lens edge") */
  rim?: string;
};

const ZDiveComponent: React.FC<TransitionPresentationComponentProps<ZDiveProps>> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const { width, height } = useVideoConfig();
  const p = Math.min(1, Math.max(0, presentationProgress));
  const { focusX, focusY, openX = 0.5, openY = 0.5, depth = 9, rim = "#34E8F5" } = passedProps;
  if (presentationDirection === "exiting") {
    const e = Easing.in(Easing.cubic)(p);
    return (
      <AbsoluteFill
        style={{
          transform: `scale(${1 + (depth - 1) * e})`,
          transformOrigin: `${focusX * 100}% ${focusY * 100}%`,
          opacity: interpolate(p, [0.6, 0.85], [1, 0], clamp),
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }
  // entering: world opens from inside the focal object
  const r = interpolate(p, [0.3, 0.88], [0, Math.hypot(width, height) * 0.75], { ...clamp, easing: Easing.out(Easing.cubic) });
  const sc = interpolate(p, [0.3, 1], [0.35, 1], { ...clamp, easing: Easing.out(Easing.exp) });
  const cx = interpolate(p, [0.3, 1], [focusX, openX], clamp) * width;
  const cy = interpolate(p, [0.3, 1], [focusY, openY], clamp) * height;
  const rimO = interpolate(p, [0.3, 0.45, 0.9, 1], [0, 1, 0.6, 0], clamp);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ clipPath: `circle(${r}px at ${cx}px ${cy}px)`, transform: `scale(${sc})`, transformOrigin: `${cx}px ${cy}px` }}>{children}</AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: cx - r,
          top: cy - r,
          width: r * 2,
          height: r * 2,
          borderRadius: "50%",
          boxShadow: `inset 0 0 0 ${Math.max(2, 18 * rimO)}px ${rgba(rim, 0.85 * rimO)}, 0 0 0 ${Math.max(2, 10 * rimO)}px ${rgba(rim, 0.35 * rimO)}`,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

export const zDive = (props: ZDiveProps): TransitionPresentation<ZDiveProps> => ({ component: ZDiveComponent, props });

// ─── Geometric match-cut morph ──────────────────────────────────────────────────
export type MatchMorphProps = {
  /** focal shape of scene A, as an SVG path in 1920×1080 frame coordinates */
  fromPath: string;
  /** focal shape of scene B, same coordinate space */
  toPath: string;
  fromColor: string;
  toColor: string;
  /** glow / rim colour while travelling */
  rim?: string;
};

// ─── Robust shape morphing (any closed path → any closed path) ────────────────────
type P2 = { x: number; y: number };
const MORPH_SAMPLES = 128;

function samplePath(d: string, n = MORPH_SAMPLES): P2[] {
  const len = getLength(d);
  const pts: P2[] = [];
  for (let i = 0; i < n; i++) {
    const pt = getPointAtLength(d, (i / n) * len);
    if (pt) pts.push({ x: pt.x, y: pt.y });
  }
  if (pts.length < 3) throw new Error(`matchMorph: cannot sample path "${d.slice(0, 40)}…"`);
  // normalise winding (clockwise in screen space)
  const area = pts.reduce((a, p, i) => {
    const q = pts[(i + 1) % pts.length];
    return a + (p.x * q.y - q.x * p.y);
  }, 0);
  return area < 0 ? pts.reverse() : pts;
}

/** Resample both outlines to matched point sets and rotate B's start point to best fit A. */
export function prepareMorph(fromPath: string, toPath: string, n = MORPH_SAMPLES): { a: P2[]; b: P2[] } {
  const a = samplePath(fromPath, n);
  const b0 = samplePath(toPath, n);
  // compare shapes relative to their centroids so position doesn't bias the alignment
  const c = (ps: P2[]) => ps.reduce((m, p) => ({ x: m.x + p.x / ps.length, y: m.y + p.y / ps.length }), { x: 0, y: 0 });
  const ca = c(a), cb = c(b0);
  let best = 0, bestCost = Infinity;
  for (let off = 0; off < n; off += 2) {
    let cost = 0;
    for (let i = 0; i < n; i += 4) {
      const p = a[i], q = b0[(i + off) % n];
      cost += (p.x - ca.x - (q.x - cb.x)) ** 2 + (p.y - ca.y - (q.y - cb.y)) ** 2;
    }
    if (cost < bestCost) {
      bestCost = cost;
      best = off;
    }
  }
  return { a, b: a.map((_, i) => b0[(i + best) % n]) };
}

export function morphPath(m: { a: P2[]; b: P2[] }, t: number): string {
  const pts = m.a.map((p, i) => ({ x: p.x + (m.b[i].x - p.x) * t, y: p.y + (m.b[i].y - p.y) * t }));
  return `M ${pts.map((p) => `${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(" L ")} Z`;
}

const MatchMorphComponent: React.FC<TransitionPresentationComponentProps<MatchMorphProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const { width, height } = useVideoConfig();
  const p = Math.min(1, Math.max(0, presentationProgress));
  if (presentationDirection === "exiting") {
    return <AbsoluteFill style={{ opacity: interpolate(p, [0.35, 0.6], [1, 0], clamp) }}>{children}</AbsoluteFill>;
  }
  const { fromPath, toPath, fromColor, toColor, rim = "#ffffff" } = passedProps;
  const m = useMemo(() => prepareMorph(fromPath, toPath), [fromPath, toPath]);
  // shape travels while the worlds swap underneath; it hands over to B's real object at the end
  const d = morphPath(m, p);
  const fill = mix(fromColor, toColor, p);
  const shapeO = interpolate(p, [0, 0.85, 1], [1, 1, 0], clamp);
  const k = 1080 / height;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ opacity: interpolate(p, [0.4, 0.65], [0, 1], clamp) }}>{children}</AbsoluteFill>
      <svg viewBox={`0 0 ${width * k} 1080`} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <path d={d} fill={fill} opacity={shapeO} />
        <path d={d} fill="none" stroke={rim} strokeWidth={6} strokeLinejoin="round" opacity={shapeO * 0.5 * Math.sin(p * Math.PI)} />
      </svg>
    </AbsoluteFill>
  );
};

export const matchMorph = (props: MatchMorphProps): TransitionPresentation<MatchMorphProps> => ({ component: MatchMorphComponent, props });

// ─── Directional whip-parallax ─────────────────────────────────────────────────
export type WhipDirection = "left" | "right" | "up" | "down";
export type WhipParallaxProps = {
  direction?: WhipDirection;
  /** 2–4 colours of the incoming world; used for the covering capsule slabs */
  slabColors?: string[];
};

const dirVec = (d: WhipDirection) => (d === "left" ? [-1, 0] : d === "right" ? [1, 0] : d === "up" ? [0, -1] : [0, 1]);

const WhipComponent: React.FC<TransitionPresentationComponentProps<WhipParallaxProps>> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const { width, height } = useVideoConfig();
  const p = Math.min(1, Math.max(0, presentationProgress));
  const { direction = "left", slabColors = ["#5B1FD6", "#34E8F5", "#FF2BD6"] } = passedProps;
  const [vx, vy] = dirVec(direction);
  const span = vx !== 0 ? width : height;
  // base travel (the subject depth); DepthLayers multiply it (fg 2×, bg 0.5×)
  const travel = presentationDirection === "exiting" ? span * 0.5 * p : -span * 0.5 * (1 - p);
  const ctx = { dx: vx * travel, dy: vy * travel };
  const visible = presentationDirection === "exiting" ? p < 0.5 : p >= 0.5;
  return (
    <AbsoluteFill>
      <WhipContext.Provider value={ctx}>
        <AbsoluteFill style={{ visibility: visible ? "visible" : "hidden" }}>{children}</AbsoluteFill>
      </WhipContext.Provider>
      {presentationDirection === "entering" && p > 0.001 && p < 0.999
        ? slabColors.map((c, i) => {
            const q = p + (i - (slabColors.length - 1) / 2) * 0.05;
            // slab sweeps at 2× the subject speed; fully covers the frame at q = 0.5
            const lead = interpolate(q, [0, 1], [span * 1.1, -span * 1.9]);
            const len = span * 1.4;
            const thick = (vx !== 0 ? height : width) * 1.2;
            const style: React.CSSProperties =
              vx !== 0
                ? { left: vx < 0 ? lead : width - lead - len, top: -height * 0.1, width: len, height: thick }
                : { top: vy < 0 ? lead : height - lead - len, left: -width * 0.1, height: len, width: thick };
            return <div key={i} style={{ position: "absolute", borderRadius: thick, background: c, ...style }} />;
          })
        : null}
    </AbsoluteFill>
  );
};

export const whipParallax = (props: WhipParallaxProps = {}): TransitionPresentation<WhipParallaxProps> => ({ component: WhipComponent, props });

// ─── Series builder (enforces zero hard cuts) ──────────────────────────────────
export type SceneLink =
  | { kind: "zDive"; frames?: number; props: ZDiveProps }
  | { kind: "matchMorph"; frames?: number; props: MatchMorphProps }
  | { kind: "whip"; frames?: number; props?: WhipParallaxProps };

export interface SeriesScene {
  id: string;
  durationInFrames: number;
  node: React.ReactNode;
  /** how this scene flows into the NEXT one. Required on every scene except the last. */
  out?: SceneLink;
}

const presentationFor = (l: SceneLink) =>
  l.kind === "zDive"
    ? { presentation: zDive(l.props), timing: heavyTiming(l.frames ?? 40) }
    : l.kind === "matchMorph"
      ? { presentation: matchMorph(l.props), timing: slamTiming(l.frames ?? 32) }
      : { presentation: whipParallax(l.props), timing: heavyTiming(l.frames ?? 28) };

export const SeamlessSeries: React.FC<{ scenes: SeriesScene[] }> = ({ scenes }) => {
  scenes.slice(0, -1).forEach((s) => {
    if (!s.out) throw new Error(`Hard cut after scene "${s.id}": every scene except the last needs an \`out\` transition.`);
  });
  return (
    <TransitionSeries>
      {scenes.flatMap((s, i) => {
        const seq = (
          <TransitionSeries.Sequence key={s.id} durationInFrames={s.durationInFrames} name={s.id}>
            {s.node}
          </TransitionSeries.Sequence>
        );
        if (i === scenes.length - 1 || !s.out) return [seq];
        const { presentation, timing } = presentationFor(s.out);
        return [
          seq,
          <TransitionSeries.Transition
            key={`${s.id}-out`}
            timing={timing}
            presentation={presentation as TransitionPresentation<Record<string, unknown>>}
          />,
        ];
      })}
    </TransitionSeries>
  );
};
