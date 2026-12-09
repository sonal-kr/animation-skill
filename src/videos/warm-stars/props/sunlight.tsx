/**
 * Part 5 · S15 — our Sun pouring light in every direction, and Earth (a speck far to the right)
 * catching a sliver of it. World = subject plane: the Sun is a huge disc off the left edge; Earth is
 * thousands of px to the right, reached by riding along with the light.
 */
import React from "react";
import { rand } from "../../../components/hybrid-kit";
import { FONT } from "./space";

const SVG: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };
export const SUN5 = { x: -260, y: 540, r: 620 };
export const EARTH5 = { x: 3400, y: 540, r: 18 };

/** the boiling Sun: limb-darkened disc, drifting granules, corona flares */
export const BoilingSun: React.FC<{ frame: number; flare: number }> = ({ frame, flare }) => {
  const { x, y, r } = SUN5;
  return (
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <radialGradient id="bs-disc">
          <stop offset="0" stopColor="#FFF8DA" />
          <stop offset="0.6" stopColor="#FFD24A" />
          <stop offset="0.9" stopColor="#FF9A2A" />
          <stop offset="1" stopColor="#F06A1A" />
        </radialGradient>
        <radialGradient id="bs-corona">
          <stop offset="0.8" stopColor="#FFB23A" stopOpacity={0.5} />
          <stop offset="1" stopColor="#FF7A2A" stopOpacity={0} />
        </radialGradient>
        <clipPath id="bs-clip">
          <circle cx={x} cy={y} r={r} />
        </clipPath>
      </defs>
      <circle cx={x} cy={y} r={r * (1.18 + 0.05 * flare)} fill="url(#bs-corona)" />
      {Array.from({ length: 14 }, (_, i) => {
        const a = -1.1 + (i / 13) * 2.2;
        const len = 50 + 40 * Math.abs(Math.sin(frame / 30 + i * 1.7)) + 60 * flare;
        const bx = x + Math.cos(a) * r;
        const by = y + Math.sin(a) * r;
        return <path key={i} d={`M ${bx} ${by} Q ${bx + Math.cos(a + 0.4) * len} ${by + Math.sin(a + 0.4) * len} ${bx + Math.cos(a) * len * 0.2} ${by + Math.sin(a) * len * 0.2 + 20}`} stroke="#FFB23A" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.55} />;
      })}
      <circle cx={x} cy={y} r={r} fill="url(#bs-disc)" />
      <g clipPath="url(#bs-clip)">
        {Array.from({ length: 70 }, (_, i) => {
          const a = rand(`bsg-a${i}`, -1.3, 1.3);
          const d = rand(`bsg-d${i}`, 0.2, 0.98) * r;
          const gx = x + Math.cos(a) * d + 6 * Math.sin(frame / 20 + i);
          const gy = y + Math.sin(a) * d + 6 * Math.cos(frame / 24 + i);
          const gr = rand(`bsg-r${i}`, 16, 40) * (0.85 + 0.15 * Math.sin(frame / 12 + i * 2));
          return <circle key={i} cx={gx} cy={gy} r={gr} fill={i % 3 ? "#FFE58A" : "#FFC24A"} opacity={0.45} />;
        })}
      </g>
      <circle cx={x} cy={y} r={r - 6} fill="none" stroke="#FFF8DA" strokeWidth={8} opacity={0.5} />
    </svg>
  );
};

/**
 * Light leaving the Sun: dashes along radial rays. `d` = distance (px) the light front has travelled
 * since it began pouring; `stretch` lengthens dashes into streaks.
 */
export const SunRays: React.FC<{ d: number; stretch: number; reach?: number }> = ({ d, stretch, reach = 2600 }) => {
  const { x, y, r } = SUN5;
  const N = 64;
  const GAP = 150;
  const span = reach;
  return (
    <svg width={1920} height={1080} style={SVG}>
      {Array.from({ length: N }, (_, i) => {
        const a = (i / N) * Math.PI * 2 + rand(`sr-a${i}`, -0.02, 0.02);
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        const ph = rand(`sr-p${i}`, 0, GAP);
        const dashes = Math.ceil(span / GAP);
        return Array.from({ length: dashes }, (_, k) => {
          const s = ((k * GAP + ph + d) % span + span) % span;
          if (s > d) return null; // not emitted yet
          const fade = 1 - s / span;
          const len = 26 + stretch * (40 + s * 0.08);
          const r0 = r + 10 + s;
          return <line key={`${i}-${k}`} x1={x + ca * r0} y1={y + sa * r0} x2={x + ca * (r0 + len)} y2={y + sa * (r0 + len)} stroke={k % 3 ? "#FFE36A" : "#FFF6D0"} strokeWidth={9} strokeLinecap="round" opacity={0.85 * fade} />;
        });
      })}
    </svg>
  );
};

/** Near Earth: parallel lanes of sunlight. Lanes that meet Earth's disc stop on its day side. */
export const EarthLanes: React.FC<{ d: number; o: number; frame: number }> = ({ d, o, frame }) => {
  const { x, y, r } = EARTH5;
  const GAP = 70;
  const x0 = x - 1100;
  const span = 2200;
  return (
    <svg width={1920} height={1080} style={{ ...SVG, opacity: o }}>
      {Array.from({ length: 25 }, (_, j) => {
        const dy = (j - 12) * 11;
        const ly = y + dy;
        const hit = Math.abs(dy) < r;
        const stopX = hit ? x - Math.sqrt(r * r - dy * dy) : Infinity;
        const ph = rand(`el-${j}`, 0, GAP);
        return Array.from({ length: Math.ceil(span / GAP) }, (_, k) => {
          const s = ((k * GAP + ph + d) % span + span) % span;
          const lx = x0 + s;
          if (lx > stopX - 2) return null;
          const edge = Math.min(1, s / 200, (span - s) / 300);
          const len = Math.min(22, stopX - lx);
          return <line key={`${j}-${k}`} x1={lx} y1={ly} x2={lx + len} y2={ly} stroke={hit ? "#FFF6D0" : "#FFE36A"} strokeWidth={hit ? 4.5 : 3.5} strokeLinecap="round" opacity={(hit ? 1 : 0.7) * edge} />;
        });
      })}
      {/* where the caught light lands: a warm sparkle on the day side */}
      <circle cx={x - r * 0.85} cy={y} r={5 + 2 * Math.sin(frame / 4)} fill="#FFF6D0" opacity={0.9} />
    </svg>
  );
};

/** small Earth marble (world coords) */
export const SpeckEarth: React.FC<{ frame: number }> = ({ frame }) => {
  const { x, y, r } = EARTH5;
  return (
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <clipPath id="se-clip">
          <circle cx={x} cy={y} r={r} />
        </clipPath>
      </defs>
      <circle cx={x} cy={y} r={r * 1.5} fill="#5AB8FF" opacity={0.18} />
      <circle cx={x} cy={y} r={r} fill="#1E6FD0" />
      <g clipPath="url(#se-clip)">
        <path d={`M ${x - r + ((frame * 0.05) % 12)} ${y - 6} q 8 -10 16 -2 q 4 8 -6 12 Z`} fill="#3FBF6A" />
        <path d={`M ${x + 2} ${y + 4} q 8 -4 12 4 q -4 8 -12 4 Z`} fill="#3FBF6A" />
        <circle cx={x + r * 0.6} cy={y} r={r} fill="#06123A" opacity={0.55} />
      </g>
      <circle cx={x} cy={y} r={r} fill="none" stroke="#BFE6FF" strokeWidth={2} opacity={0.7} />
    </svg>
  );
};

/** "≈ 4 × 10²⁶ W" plate with a real superscript */
export const PowerChip: React.FC<{ size?: number }> = ({ size = 70 }) => (
  <div style={{ display: "inline-flex", flexDirection: "column", alignItems: "flex-start", gap: 8 }}>
    <div style={{ padding: `${size * 0.22}px ${size * 0.6}px`, borderRadius: 999, background: "#2A0A10", color: "#FFE36A", fontFamily: FONT, fontWeight: 900, fontSize: size, lineHeight: 1, whiteSpace: "nowrap", boxShadow: "0 0 0 4px rgba(255,227,106,0.25) inset" }}>
      ≈ 4 × 10<sup style={{ fontSize: size * 0.55, verticalAlign: size * 0.45 }}>26</sup> W
    </div>
    <div style={{ marginLeft: size * 0.4, padding: "8px 22px", borderRadius: 999, background: "rgba(42,10,16,0.85)", color: "#FFF6D0", fontFamily: FONT, fontWeight: 900, fontSize: size * 0.4, letterSpacing: "0.06em", textTransform: "uppercase", whiteSpace: "nowrap" }}>
      400 trillion trillion watts
    </div>
  </div>
);
