/**
 * Fx2D.tsx — crisp 2D finishing layers: shared SVG filters (feDropShadow depth levels),
 * gradient glows (cheap at 4K), film/paper grain, vignette, contact shadows.
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { TOKENS, rgba, mix } from "./tokens";

const DS = TOKENS.shading25D.dropShadow.levels;

/**
 * Mount ONCE per scene (TactileStage does it for you). Filters are referenced document-wide:
 *   filter="url(#thm-z1)" | url(#thm-z2) | url(#thm-z3)   — tinted drop shadows
 *   filter="url(#thm-rim)"                                 — inner top-left rim light
 * Use them only on small / non-zooming elements (see design-tokens glow.performanceRule).
 */
export const TactileDefs: React.FC<{ shadowTint: string }> = ({ shadowTint }) => (
  <svg width={0} height={0} style={{ position: "absolute" }} aria-hidden>
    <defs>
      {(["z1", "z2", "z3"] as const).map((z) => (
        <filter key={z} id={`thm-${z}`} x="-30%" y="-30%" width="160%" height="170%" colorInterpolationFilters="sRGB">
          <feDropShadow dx={0} dy={DS[z].dy} stdDeviation={DS[z].stdDeviation} floodColor={shadowTint} floodOpacity={DS[z].opacity} />
        </filter>
      ))}
      <filter id="thm-rim" x="-10%" y="-10%" width="120%" height="120%">
        {/* inner highlight: offset the inverted alpha toward bottom-right, keep what stays inside */}
        <feComponentTransfer in="SourceAlpha" result="inv">
          <feFuncA type="table" tableValues="1 0" />
        </feComponentTransfer>
        <feOffset in="inv" dx={-4} dy={-4} result="off" />
        <feComposite in="off" in2="SourceAlpha" operator="in" result="edge" />
        <feFlood floodColor="#ffffff" floodOpacity={0.35} />
        <feComposite in2="edge" operator="in" result="rim" />
        <feMerge>
          <feMergeNode in="SourceGraphic" />
          <feMergeNode in="rim" />
        </feMerge>
      </filter>
    </defs>
  </svg>
);

/** Two-stage gradient glow (tight core + wide accent halo). Pure CSS gradients — 4K-safe. */
export const Glow: React.FC<{
  x: number;
  y: number;
  radius: number;
  color: string;
  core?: string;
  intensity?: number;
  halo?: number;
  style?: React.CSSProperties;
}> = ({ x, y, radius, color, core = "#ffffff", intensity = 1, halo = 4, style }) => {
  const R = radius * halo;
  const a = TOKENS.color.glow.haloAlpha.max * intensity;
  // Smooth falloff: a gaussian core plus a soft quadratic halo, sampled into many stops so the
  // gradient has no slope kinks (kinks read as visible rings on large glows).
  const stops: string[] = [];
  const N = 14;
  for (let i = 0; i <= N; i++) {
    const t = i / N; // 0..1 of R
    const rc = t * halo; // in core radii
    const coreA = Math.min(1, 0.9 * intensity) * Math.exp(-rc * rc * 1.6);
    const haloA = a * Math.pow(1 - t, 2.2);
    const alpha = Math.min(1, coreA + haloA);
    const c = mix(core, color, Math.min(1, rc / 0.9));
    stops.push(`${rgba(c, alpha)} ${(t * 100).toFixed(1)}%`);
  }
  return (
    <div
      style={{
        position: "absolute",
        left: x - R,
        top: y - R,
        width: R * 2,
        height: R * 2,
        borderRadius: "50%",
        pointerEvents: "none",
        mixBlendMode: "screen",
        background: `radial-gradient(circle closest-side, ${stops.join(", ")})`,
        ...style,
      }}
    />
  );
};

/** SVG <radialGradient> glow for use inside an <svg> (define once, fill circles with it). */
export const SvgGlowGradient: React.FC<{ id: string; color: string; core?: string }> = ({ id, color, core = "#ffffff" }) => (
  <radialGradient id={id}>
    {TOKENS.color.glow.radialStops.map((s, i) => (
      <stop key={i} offset={s.offset} stopColor={i === 0 ? core : color} stopOpacity={s.alpha} />
    ))}
  </radialGradient>
);

/**
 * Film / paper grain. Re-seeded every `step` frames (deterministic). Rendered at half
 * resolution and upscaled — chunkier tooth, half the cost.
 */
export const GrainOverlay: React.FC<{ opacity?: number; step?: number; blend?: React.CSSProperties["mixBlendMode"] }> = ({
  opacity = 0.07,
  step = 2,
  blend = "overlay",
}) => {
  const frame = useCurrentFrame();
  const seed = Math.floor(frame / step) % 97;
  const g = TOKENS.shading25D.grain;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: blend, opacity }}>
      <svg width="50%" height="50%" style={{ transform: "scale(2)", transformOrigin: "0 0" }}>
        <filter id={`thm-grain-${seed}`}>
          <feTurbulence type="fractalNoise" baseFrequency={g.baseFrequency} numOctaves={g.numOctaves} seed={seed} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#thm-grain-${seed})`} />
      </svg>
    </AbsoluteFill>
  );
};

export const Vignette: React.FC<{ color: string; strength?: number }> = ({ color, strength = 0.5 }) => (
  <AbsoluteFill
    style={{
      pointerEvents: "none",
      background: `radial-gradient(ellipse at 50% 48%, ${rgba(color, 0)} ${TOKENS.shading25D.vignette.innerStop * 100}%, ${rgba(color, strength)} 100%)`,
    }}
  />
);

/** Tinted ellipse contact shadow. `height` (px above ground) shrinks & fades it; `spread` > 1 on impacts. */
export const ContactShadow: React.FC<{ x: number; y: number; width: number; color: string; height?: number; spread?: number; opacity?: number }> = ({
  x,
  y,
  width,
  color,
  height = 0,
  spread = 1,
  opacity = TOKENS.shading25D.contactShadow.alpha,
}) => {
  const lift = Math.max(0, height);
  const k = (1 / (1 + lift / 260)) * spread;
  const w = width * TOKENS.shading25D.contactShadow.widthRatio * k;
  const h = width * TOKENS.shading25D.contactShadow.heightRatio * k;
  return (
    <div
      style={{
        position: "absolute",
        left: x - w / 2,
        top: y - h / 2,
        width: w,
        height: h,
        borderRadius: "50%",
        background: `radial-gradient(ellipse, ${rgba(color, opacity / Math.max(0.6, k))} 40%, ${rgba(color, 0)} 72%)`,
        pointerEvents: "none",
      }}
    />
  );
};
