/**
 * KineticWrapper.tsx — wraps any 2D element in the style's motion contract:
 * 3-phase entry (anticipation → overshoot → settle), optional exit, volume-conserving
 * squash on impacts, continuous ambient drift, audio-reactive pulse — plus <Cascade/>
 * for 3–5 frame staggered groups and <ImpactBurst/> / useImpactReaction for landings.
 */
import React from "react";
import { random, useCurrentFrame, useVideoConfig } from "remotion";
import {
  ambientDrift,
  impactReaction,
  multiSquash,
  springAt,
  staggerDelay,
  threePhaseEntry,
  type AmbientOptions,
  type EntryMode,
  type SpringPreset,
  type StaggerPattern,
} from "./motionPhysics";

export interface KineticProps {
  /** frame the entry starts (relative to the enclosing Sequence) */
  delay?: number;
  preset?: SpringPreset;
  mode?: EntryMode;
  /** travel-from offset for "appear" (px) */
  from?: { x: number; y: number };
  fromRotate?: number;
  /** frame at which the element leaves (3-phase exit). Omit to stay. */
  exitAt?: number;
  exitTo?: { x: number; y: number };
  /** frames at which the element lands / is hit → ELASTIC_SQUASH */
  impacts?: number[];
  squash?: number;
  /** continuous living motion. false only for elements parented to something that already drifts. */
  ambient?: AmbientOptions | false;
  /** 0..1 live amplitude for audio-reactive pulse */
  audio?: number;
  /** emphasis pulses (already-visible element dips to 0.85 and re-slams) */
  emphasizeAt?: number[];
  origin?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

export function useKinetic(p: Omit<KineticProps, "children" | "style" | "origin">) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { delay = 0, preset = "HEAVY_SLAM", mode = "appear", from = { x: 0, y: 40 }, fromRotate = 0, exitAt, exitTo = { x: 0, y: 60 } } = p;

  let e = threePhaseEntry({ frame, fps, delay, preset, mode, from, fromRotate });
  if (exitAt !== undefined && frame >= exitAt) {
    const x = threePhaseEntry({ frame, fps, delay: exitAt, preset: "SNAPPY_POP", mode: "exit", from: exitTo });
    e = { ...x, scale: x.scale * e.scale };
  }
  for (const at of p.emphasizeAt ?? []) {
    if (frame >= at) {
      const em = threePhaseEntry({ frame, fps, delay: at, preset: "SNAPPY_POP", mode: "emphasis" });
      e = { ...e, scale: e.scale * em.scale, y: e.y + em.y };
    }
  }
  const amb = p.ambient === false ? { x: 0, y: 0, rotate: 0, scale: 1 } : ambientDrift(frame, fps, { audio: p.audio, ...p.ambient });
  const sq = multiSquash(frame, fps, p.impacts ?? [], p.squash ?? 0.12);
  // Ambient fades in as the entry settles so the slam reads cleanly.
  const ambW = e.phase >= 2 ? Math.min(1, e.snap) : 0;
  return {
    opacity: e.opacity,
    transform: `translate(${e.x + amb.x * ambW}px, ${e.y + amb.y * ambW}px) rotate(${e.rotate + amb.rotate * ambW}deg) scale(${
      e.scale * (1 + (amb.scale - 1) * ambW) * sq.scaleX
    }, ${e.scale * (1 + (amb.scale - 1) * ambW) * sq.scaleY})`,
    entry: e,
  };
}

export const KineticWrapper: React.FC<KineticProps> = ({ children, style, origin = "50% 100%", ...p }) => {
  const k = useKinetic(p);
  return <div style={{ position: "absolute", transformOrigin: origin, opacity: k.opacity, transform: k.transform, ...style }}>{children}</div>;
};

/**
 * Staggered group entrance: each child gets delay + its cascade offset (3–5 frames).
 * Never animate a group simultaneously.
 */
export const Cascade: React.FC<{
  delay?: number;
  step?: number;
  pattern?: StaggerPattern;
  seed?: string;
  preset?: SpringPreset;
  from?: { x: number; y: number };
  /** absolute positions for each child (px, top-left of each wrapper) */
  positions?: { x: number; y: number }[];
  children: React.ReactNode;
}> = ({ delay = 0, step = 4, pattern = "sequential", seed = "cascade", preset = "SNAPPY_POP", from, positions, children }) => {
  const items = React.Children.toArray(children);
  return (
    <>
      {items.map((child, i) => (
        <KineticWrapper
          key={i}
          delay={delay + staggerDelay(i, items.length, step, pattern, seed)}
          preset={preset}
          from={from}
          ambient={{ seed: `${seed}-${i}`, bob: 4 }}
          style={positions?.[i] ? { left: positions[i].x, top: positions[i].y } : undefined}
        >
          {child}
        </KineticWrapper>
      ))}
    </>
  );
};

/** Neighbour reaction to a heavy landing: returns a CSS transform + shadow scale. */
export function useImpactReaction(impactFrame: number, distancePx: number, strength = 1) {
  const frame = useCurrentFrame();
  const r = impactReaction(frame, impactFrame, distancePx, strength);
  return { ...r, transform: `translateY(${r.lift}px) scale(${r.scale})` };
}

/**
 * Shockwave ring + dust / spark burst at an impact point. Deterministic particles.
 * Place it in the same layer as the landing object.
 */
export const ImpactBurst: React.FC<{
  at: number;
  x: number;
  y: number;
  color: string;
  dust?: string;
  radius?: number;
  particles?: number;
  /** ground-plane squash of the ring (isometric floors ≈ 0.5) */
  flatten?: number;
  seed?: string;
}> = ({ at, x, y, color, dust = color, radius = 220, particles = 14, flatten = 0.42, seed = "burst" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame - at;
  if (t < 0 || t > 50) return null;
  const s = springAt(frame, fps, "SNAPPY_POP", at);
  const ringR = radius * (0.25 + 0.95 * s);
  const ringO = Math.max(0, 1 - t / 26);
  return (
    <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }} width={1} height={1}>
      <ellipse cx={x} cy={y} rx={ringR} ry={ringR * flatten} fill="none" stroke={color} strokeWidth={Math.max(1, 14 * ringO)} opacity={ringO * 0.85} />
      <ellipse cx={x} cy={y} rx={ringR * 0.72} ry={ringR * 0.72 * flatten} fill="none" stroke={color} strokeWidth={Math.max(1, 6 * ringO)} opacity={ringO * 0.5} />
      {Array.from({ length: particles }, (_, i) => {
        const ang = Math.PI + random(`${seed}-a-${i}`) * Math.PI; // upward hemisphere
        const speed = 5 + random(`${seed}-v-${i}`) * 9;
        const size = 5 + random(`${seed}-s-${i}`) * 10;
        const g = 0.32; // gravity px/frame²
        const px = x + Math.cos(ang) * speed * t * 1.6;
        const py = y + Math.sin(ang) * speed * t * 0.9 + 0.5 * g * t * t;
        const o = Math.max(0, 1 - t / (28 + random(`${seed}-l-${i}`) * 18));
        return (
          <rect
            key={i}
            x={px - size / 2}
            y={py - size / 4}
            width={size}
            height={size / 2}
            rx={size / 4}
            fill={i % 3 === 0 ? color : dust}
            opacity={o}
            transform={`rotate(${(ang * 180) / Math.PI} ${px} ${py})`}
          />
        );
      })}
    </svg>
  );
};
