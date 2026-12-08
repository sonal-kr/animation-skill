/**
 * Warm Stars — S04 props: the survey sky (dense galactic band + seven warm candidates),
 * the observatory dome interior seen from below (open slit), and the telescope.
 * Deterministic: seeded random only.
 */
import React from "react";
import { rand, breathe, rgba, mix, shade, light, Glow } from "../../../components/hybrid-kit";

export const SLIT = { x0: 600, x1: 1320, top: -120, bottom: 870, r: 70 };

/** Seven candidates (sky coordinates, 1920×1080). #3 is the story star at frame centre. */
export const SEVEN = [
  { x: 712, y: 196 },
  { x: 1196, y: 132 },
  { x: 836, y: 404 },
  { x: 960, y: 540 },
  { x: 1232, y: 452 },
  { x: 700, y: 668 },
  { x: 1240, y: 650 },
];

type Star = { x: number; y: number; r: number; c: string; ph: number };
const BAND_COLORS = ["#FFFDF6", "#E4DEFF", "#C9D8FF", "#FFE9D6", "#B3A4F5"];
let cache: Star[] | null = null;
/** ~900 stars clustered around a diagonal galactic band. */
export function bandStars(): Star[] {
  if (cache) return cache;
  const out: Star[] = [];
  for (let i = 0; i < 900; i++) {
    const t = rand(`bs-t${i}`, -0.1, 1.1);
    // band centre line runs from lower-left to upper-right
    const cx = -100 + t * 2120;
    const cy = 960 - t * 820;
    const spread = (rand(`bs-s${i}`, -1, 1) + rand(`bs-s2${i}`, -1, 1) + rand(`bs-s3${i}`, -1, 1)) * 170;
    const x = cx + spread * 0.48;
    const y = cy + spread * 0.88;
    const near = Math.abs(spread) < 120;
    out.push({ x, y, r: rand(`bs-r${i}`, 0.8, near ? 2.4 : 2.0), c: BAND_COLORS[i % BAND_COLORS.length], ph: rand(`bs-p${i}`, 1.6, 4) });
  }
  cache = out;
  return out;
}

/** Soft band glow behind the stars. */
export const BandGlow: React.FC<{ opacity: number }> = ({ opacity }) => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity }}>
    <defs>
      <filter id="bandblur" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="60" />
      </filter>
    </defs>
    <g filter="url(#bandblur)" transform="rotate(-36 960 540)">
      <ellipse cx={960} cy={540} rx={1300} ry={150} fill={rgba("#6A3BE0", 0.55)} />
      <ellipse cx={1010} cy={530} rx={700} ry={70} fill={rgba("#F5B3E8", 0.22)} />
      <ellipse cx={760} cy={560} rx={420} ry={40} fill={rgba("#2A1280", 0.7)} />
    </g>
  </svg>
);

/**
 * The dense sky. `sweepX` (or null) flashes stars it crosses; `dim` fades the non-candidates;
 * `lit[k]` (0..1) is candidate k's warm flare.
 */
export const SurveySky: React.FC<{ frame: number; fps: number; sweepX: number | null; dim: number; density: number; lit: number[] }> = ({ frame, fps, sweepX, dim, density, lit }) => {
  const stars = bandStars();
  const n = Math.round(stars.length * density);
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      {stars.slice(0, n).map((s, i) => {
        const tw = 0.65 + 0.35 * breathe(frame, fps, s.ph, `bs${i}`);
        const hit = sweepX === null ? 0 : Math.max(0, 1 - Math.abs(s.x - sweepX) / 34);
        const o = (0.85 * tw + 0.15) * (1 - 0.55 * dim);
        return (
          <g key={i}>
            <circle cx={s.x} cy={s.y} r={s.r * (1 + 1.4 * hit)} fill={hit > 0.05 ? mix(s.c, "#2FE8F5", hit) : s.c} opacity={Math.min(1, o + hit)} />
          </g>
        );
      })}
      {SEVEN.map((p, k) => {
        const l = lit[k] ?? 0;
        if (l <= 0.001) return <circle key={`c${k}`} cx={p.x} cy={p.y} r={2.4} fill="#FFFDF6" opacity={0.9} />;
        const b = 0.75 + 0.25 * breathe(frame, fps, 1.8, `sv${k}`);
        return (
          <g key={`c${k}`}>
            <circle cx={p.x} cy={p.y} r={7 * l * b} fill="#FF8A3A" />
            <circle cx={p.x} cy={p.y} r={3.4 * l} fill="#FFE9D6" />
          </g>
        );
      })}
    </svg>
  );
};

/** Warm glows + pulse rings for the lit candidates (2D glow sprites). */
export const CandidateGlows: React.FC<{ frame: number; at: number[]; lit: number[] }> = ({ frame, at, lit }) => (
  <>
    {SEVEN.map((p, k) => {
      const l = lit[k] ?? 0;
      if (l <= 0.001) return null;
      const d = frame - at[k];
      const ring = d >= 0 && d < 50 ? d / 50 : 1;
      return (
        <React.Fragment key={k}>
          <Glow x={p.x} y={p.y} radius={26 * l} color="#FF5A1A" core="#FFB27A" intensity={0.65 * l} halo={3.2} />
          {ring < 1 ? (
            <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
              <circle cx={p.x} cy={p.y} r={12 + ring * 80} fill="none" stroke="#FFB27A" strokeWidth={6 * (1 - ring)} opacity={1 - ring} />
            </svg>
          ) : null}
        </React.Fragment>
      );
    })}
  </>
);

/** Lavender ghost of the Part 1 swarm around the story star. */
export const GhostSwarm: React.FC<{ x: number; y: number; frame: number; o: number }> = ({ x, y, frame, o }) => {
  if (o <= 0.01) return null;
  const rings = [30, 44, 58];
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: o }}>
      {rings.map((r, i) => (
        <circle key={r} cx={x} cy={y} r={r} fill="none" stroke="#B3A4F5" strokeWidth={2.6} strokeDasharray="1 7" strokeLinecap="round" opacity={0.75 - i * 0.12} />
      ))}
      {Array.from({ length: 34 }, (_, k) => {
        const r = rings[k % 3] + rand(`gs-r${k}`, -3, 3);
        const a = rand(`gs-a${k}`, 0, Math.PI * 2) + frame * 0.012 * Math.pow(30 / r, 1.5);
        return <rect key={k} x={x + Math.cos(a) * r - 3} y={y + Math.sin(a) * r - 1.2} width={6} height={2.4} rx={1.2} fill={k % 4 ? "#E4DEFF" : "#FFE36A"} />;
      })}
    </svg>
  );
};

/** Dome interior seen from the floor: walls + meridian ribs, an open slit, lit edges. `open` 0..1 widens it. */
export const DomeInterior: React.FC<{ open: number; frame: number }> = ({ open, frame }) => {
  const cx = 960;
  const half = ((SLIT.x1 - SLIT.x0) / 2) * (0.86 + 0.14 * open);
  const x0 = cx - half;
  const x1 = cx + half;
  const { top, bottom, r } = SLIT;
  const slit = `M ${x0} ${top} L ${x1} ${top} L ${x1} ${bottom - r} Q ${x1} ${bottom} ${x1 - r} ${bottom} L ${x0 + r} ${bottom} Q ${x0} ${bottom} ${x0} ${bottom - r} Z`;
  const outer = "M -400 -400 L 2320 -400 L 2320 1480 L -400 1480 Z";
  const vp = { x: 960, y: -1500 };
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <defs>
        <radialGradient id="dome-g" cx="50%" cy="35%" r="80%">
          <stop offset="0" stopColor="#6A3BE0" />
          <stop offset="0.45" stopColor="#4A23B8" />
          <stop offset="1" stopColor="#1E0C66" />
        </radialGradient>
        <clipPath id="dome-walls">
          <path d={`${outer} ${slit}`} clipRule="evenodd" />
        </clipPath>
      </defs>
      <path d={`${outer} ${slit}`} fill="url(#dome-g)" fillRule="evenodd" />
      <g clipPath="url(#dome-walls)">
        {/* meridian ribs converging overhead */}
        {Array.from({ length: 13 }, (_, i) => {
          const bx = -500 + i * 245;
          const c = { x: (bx + vp.x) / 2 + (bx - 960) * 0.25, y: 400 };
          return (
            <g key={i}>
              <path d={`M ${bx} 1500 Q ${c.x} ${c.y} ${vp.x} ${vp.y}`} stroke="#2A1280" strokeWidth={34} fill="none" />
              <path d={`M ${bx - 9} 1500 Q ${c.x - 9} ${c.y} ${vp.x} ${vp.y}`} stroke="#8A5BF0" strokeOpacity={0.35} strokeWidth={8} fill="none" strokeLinecap="round" />
            </g>
          );
        })}
        {/* ring beam at the dome base */}
        <ellipse cx={960} cy={1210} rx={1300} ry={260} fill="none" stroke="#2A1280" strokeWidth={60} />
        <ellipse cx={960} cy={1196} rx={1300} ry={260} fill="none" stroke="#8A5BF0" strokeOpacity={0.4} strokeWidth={10} />
        {/* small work lights on the ring */}
        {[260, 620, 1300, 1660].map((x, i) => (
          <circle key={x} cx={x} cy={i % 3 === 0 ? 1000 : 965} r={9} fill="#FFC93A" opacity={0.55 + 0.45 * Math.sin(frame / 14 + i)} />
        ))}
      </g>
      {/* lit slit edges (starlight rim) + shutter lips */}
      <path d={slit} fill="none" stroke="#B3A4F5" strokeWidth={10} strokeOpacity={0.7} />
      <path d={slit} fill="none" stroke="#1E0C66" strokeWidth={36} strokeOpacity={0.5} transform="translate(0 4)" />
      {[x0 - 34, x1 + 34].map((x, i) => (
        <rect key={i} x={x - 22} y={-200} width={44} height={bottom + 140} rx={22} fill={i ? shade("#4A23B8", 0.05) : light("#4A23B8", 0.04)} />
      ))}
    </svg>
  );
};

/** Telescope tube on its pier, pointing up into the slit. */
export const Telescope: React.FC<{ angle: number; frame: number; drop?: number }> = ({ angle, frame, drop = 0 }) => {
  const base = { x: 1250, y: 1060 };
  const len = 400;
  const w = 130;
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: drop, overflow: "visible" }}>
      {/* pier */}
      <path d={`M ${base.x - 120} 1120 L ${base.x - 60} ${base.y - 40} L ${base.x + 60} ${base.y - 40} L ${base.x + 120} 1120 Z`} fill="#2A1280" />
      <rect x={base.x - 70} y={base.y - 70} width={140} height={44} rx={22} fill="#3A1E9E" />
      <g transform={`translate(${base.x} ${base.y - 60}) rotate(${angle})`}>
        <rect x={-w / 2} y={-len} width={w} height={len} rx={w / 2} fill="#3A1E9E" />
        <rect x={-w / 2 + 14} y={-len + 30} width={22} height={len - 80} rx={11} fill="#6A3BE0" opacity={0.7} />
        <rect x={w / 2 - 22} y={-len + 30} width={10} height={len - 80} rx={5} fill="#1E0C66" opacity={0.6} />
        <rect x={-w / 2 - 12} y={-len - 10} width={w + 24} height={70} rx={35} fill="#4A23B8" />
        <rect x={-w / 2} y={-len - 4} width={w} height={14} rx={7} fill="#2FE8F5" opacity={0.6 + 0.2 * Math.sin(frame / 20)} />
        <rect x={-w / 2 - 20} y={-150} width={w + 40} height={56} rx={28} fill="#2A1280" />
        <circle cx={0} cy={-122} r={14} fill="#FFC93A" opacity={0.8} />
      </g>
    </svg>
  );
};

/** Story orb as it ended Part 1 (r ≈ 17.5 px at frame centre), fading into a real star. */
export const StoryOrbDot: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => {
  if (t >= 1) return null;
  const r = 17.5 * (1 - t) + 3 * t;
  return (
    <>
      <Glow x={x} y={y} radius={Math.max(12, r * 0.9)} color="#B3A4F5" core="#FFFDF6" intensity={0.28 * (1 - t)} halo={2.4} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: 1 - t }}>
        <circle cx={x} cy={y} r={r} fill="#151040" />
        <circle cx={x} cy={y} r={r + 10 * (1 - t)} fill="none" stroke={rgba("#B3A4F5", 0.35)} strokeWidth={22 * (1 - t)} />
        <circle cx={x} cy={y} r={r} fill="none" stroke="#E4DEFF" strokeWidth={5} />
      </svg>
    </>
  );
};
