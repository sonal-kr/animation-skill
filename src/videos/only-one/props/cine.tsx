/**
 * Cinematic finishing kit for video 3: light shafts, lens flares, bokeh, floating motes, colour grade, depth blur.
 * Everything is deterministic (seeded) and drawn with gradients so it stays cheap at 4K.
 */
import React from "react";
import { AbsoluteFill } from "remotion";
import { rand, rgba, mix } from "../../../components/hybrid-kit";

export const FONT = "Nunito, ui-rounded, system-ui, sans-serif";
export const SVG: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };

/** Volumetric light shaft: a soft wedge from a source point that widens toward (x2, y2). */
export const Shaft: React.FC<{ x1: number; y1: number; x2: number; y2: number; w1: number; w2: number; color: string; opacity?: number; id: string }> = ({
  x1, y1, x2, y2, w1, w2, color, opacity = 0.35, id,
}) => {
  const a = Math.atan2(y2 - y1, x2 - x1) + Math.PI / 2;
  const nx = Math.cos(a), ny = Math.sin(a);
  const d = `M ${x1 + nx * w1 / 2} ${y1 + ny * w1 / 2} L ${x2 + nx * w2 / 2} ${y2 + ny * w2 / 2} L ${x2 - nx * w2 / 2} ${y2 - ny * w2 / 2} L ${x1 - nx * w1 / 2} ${y1 - ny * w1 / 2} Z`;
  return (
    <svg width={1920} height={1080} style={{ ...SVG, mixBlendMode: "screen" }}>
      <defs>
        <linearGradient id={`sh-${id}`} gradientUnits="userSpaceOnUse" x1={x1} y1={y1} x2={x2} y2={y2}>
          <stop offset="0" stopColor={color} stopOpacity={opacity} />
          <stop offset="0.6" stopColor={color} stopOpacity={opacity * 0.35} />
          <stop offset="1" stopColor={color} stopOpacity={0} />
        </linearGradient>
        <filter id={`shb-${id}`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={Math.max(6, w1 * 0.25)} /></filter>
      </defs>
      <path d={d} fill={`url(#sh-${id})`} filter={`url(#shb-${id})`} />
    </svg>
  );
};

/** Anamorphic lens flare: horizontal streak + hot core + a few ghosts mirrored through frame centre. */
export const Flare: React.FC<{ x: number; y: number; color: string; size?: number; streak?: number; ghosts?: boolean; opacity?: number; line?: boolean }> = ({
  x, y, color, size = 1, streak = 900, ghosts = true, opacity = 1, line = true,
}) => {
  const gx = 960 - (x - 960), gy = 540 - (y - 540);
  return (
    <AbsoluteFill style={{ mixBlendMode: "screen", opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: x - streak / 2, top: y - 5 * size, width: streak, height: 10 * size, borderRadius: 99, background: `radial-gradient(closest-side, ${rgba("#FFFFFF", 0.9)}, ${rgba(color, 0.55)} 30%, ${rgba(color, 0)} 100%)` }} />
      {line ? <div style={{ position: "absolute", left: x - streak * 0.3, top: y - 1.5 * size, width: streak * 0.6, height: 3 * size, background: `linear-gradient(90deg, ${rgba(color, 0)}, #FFFFFF, ${rgba(color, 0)})` }} /> : null}
      <div style={{ position: "absolute", left: x - 60 * size, top: y - 60 * size, width: 120 * size, height: 120 * size, borderRadius: "50%", background: `radial-gradient(circle, #FFFFFF 0%, ${rgba(color, 0.6)} 22%, ${rgba(color, 0)} 70%)` }} />
      {ghosts
        ? [0.35, 0.62, 1.15].map((t, i) => {
            const cx = x + (gx - x) * t, cy = y + (gy - y) * t, r = [26, 54, 18][i] * size;
            return <div key={i} style={{ position: "absolute", left: cx - r, top: cy - r, width: r * 2, height: r * 2, borderRadius: "50%", border: `2px solid ${rgba(color, 0.22)}`, background: rgba(mix(color, "#FFFFFF", 0.3), 0.08) }} />;
          })
        : null}
    </AbsoluteFill>
  );
};

/** Out-of-focus discs (foreground or deep background), seeded. */
export const Bokeh: React.FC<{ seed: string; n: number; colors: string[]; rMin: number; rMax: number; area?: { x: number; y: number; w: number; h: number }; opacity?: number; blur?: number; drift?: number }> = ({
  seed, n, colors, rMin, rMax, area = { x: 0, y: 0, w: 1920, h: 1080 }, opacity = 0.5, blur = 6, drift = 0,
}) => (
  <AbsoluteFill style={{ mixBlendMode: "screen", filter: `blur(${blur}px)`, pointerEvents: "none" }}>
    {Array.from({ length: n }, (_, i) => {
      const r = rand(`${seed}r${i}`, rMin, rMax);
      const x = area.x + rand(`${seed}x${i}`) * area.w + drift * rand(`${seed}d${i}`, -1, 1);
      const y = area.y + rand(`${seed}y${i}`) * area.h;
      const c = colors[i % colors.length];
      return (
        <div key={i} style={{ position: "absolute", left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: "50%", opacity: opacity * rand(`${seed}o${i}`, 0.45, 1), background: `radial-gradient(circle, ${rgba(c, 0.55)} 0%, ${rgba(c, 0.4)} 62%, ${rgba(c, 0.85)} 74%, ${rgba(c, 0)} 80%)` }} />
      );
    })}
  </AbsoluteFill>
);

/** Floating dust motes catching a light; `t` is any running number (frame) so they drift. */
export const Motes: React.FC<{ seed: string; n: number; color: string; t?: number; area?: { x: number; y: number; w: number; h: number }; size?: number; opacity?: number }> = ({
  seed, n, color, t = 0, area = { x: 0, y: 0, w: 1920, h: 1080 }, size = 3, opacity = 0.7,
}) => (
  <svg width={1920} height={1080} style={{ ...SVG, mixBlendMode: "screen" }}>
    {Array.from({ length: n }, (_, i) => {
      const x = area.x + ((rand(`${seed}x${i}`) * area.w + t * rand(`${seed}vx${i}`, -0.3, 0.3)) % area.w + area.w) % area.w;
      const y = area.y + ((rand(`${seed}y${i}`) * area.h - t * rand(`${seed}vy${i}`, 0.05, 0.4)) % area.h + area.h) % area.h;
      const r = size * rand(`${seed}r${i}`, 0.4, 1.3);
      return <circle key={i} cx={x} cy={y} r={r} fill={color} opacity={opacity * rand(`${seed}o${i}`, 0.25, 1)} />;
    })}
  </svg>
);

/** Colour grade: lifted shadows tint + highlight tint (soft-light), optional top/bottom letterbox fade. */
export const Grade: React.FC<{ shadows: string; highlights: string; strength?: number }> = ({ shadows, highlights, strength = 0.35 }) => (
  <>
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${rgba(highlights, 0.5)} 0%, ${rgba(highlights, 0)} 45%, ${rgba(shadows, 0)} 55%, ${rgba(shadows, 0.7)} 100%)`, mixBlendMode: "soft-light", opacity: strength, pointerEvents: "none" }} />
  </>
);

/** Depth-of-field blur for a whole plane. */
export const Defocus: React.FC<{ px: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ px, children, style }) => (
  <AbsoluteFill style={{ filter: px > 0.05 ? `blur(${px}px)` : undefined, ...style }}>{children}</AbsoluteFill>
);

/** Radial glow inside SVG (define gradient inline). */
export const SvgGlow: React.FC<{ id: string; cx: number; cy: number; r: number; color: string; core?: string; opacity?: number }> = ({ id, cx, cy, r, color, core = "#FFFFFF", opacity = 1 }) => (
  <g style={{ mixBlendMode: "screen" }} opacity={opacity}>
    <defs>
      <radialGradient id={`g-${id}`}>
        <stop offset="0" stopColor={core} stopOpacity={1} />
        <stop offset="0.12" stopColor={mix(core, color, 0.4)} stopOpacity={0.9} />
        <stop offset="0.35" stopColor={color} stopOpacity={0.45} />
        <stop offset="0.7" stopColor={color} stopOpacity={0.12} />
        <stop offset="1" stopColor={color} stopOpacity={0} />
      </radialGradient>
    </defs>
    <circle cx={cx} cy={cy} r={r} fill={`url(#g-${id})`} />
  </g>
);
