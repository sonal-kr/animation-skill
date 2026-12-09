/**
 * Part 8 · S26 — a far-away telescope eyepiece: the round field of view with its barrel, a crosshair, a few
 * ordinary neighbour stars and her star as one dot; the magnifier bubble that shows why it is dim (the swarm
 * catching the short visible waves); and the visible-light brightness bar. Screen coordinates.
 */
import React from "react";
import { rand, rgba } from "../../../components/hybrid-kit";
import { FONT } from "./space";
import { makeOrb, onOrbit, Collector } from "./moths";

export const EYE = { x: 880, y: 520, r: 430 };
export const DOT = { x: EYE.x, y: EYE.y, r: 13 };
export const MAG = { x: 1470, y: 330, r: 210 };
export const NEIGHBOURS = [
  { x: 640, y: 380, r: 12, c: "#FF9A6A" },
  { x: 1090, y: 700, r: 13, c: "#FF8A5A" },
  { x: 720, y: 760, r: 11, c: "#FFB27A" },
  { x: 1120, y: 340, r: 10, c: "#FFD6A8" },
  { x: 560, y: 590, r: 9, c: "#FF9A6A" },
];
const SVG: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };

/** a star dot with a soft halo; `b` 0..1 brightness */
export const StarDot: React.FC<{ x: number; y: number; r: number; c: string; b: number; twinkle: number }> = ({ x, y, r, c, b, twinkle }) => (
  <g>
    <circle cx={x} cy={y} r={r * (3.2 + 0.3 * twinkle)} fill={rgba(c, 0.12 * b)} />
    <circle cx={x} cy={y} r={r * 1.7} fill={rgba(c, 0.3 * b)} />
    <circle cx={x} cy={y} r={r * (0.55 + 0.45 * b)} fill={c} opacity={0.35 + 0.65 * b} />
    <circle cx={x} cy={y} r={r * 0.45 * (0.4 + 0.6 * b)} fill="#FFF6E8" opacity={0.3 + 0.7 * b} />
    <path d={`M ${x - r * 3 * b} ${y} L ${x + r * 3 * b} ${y} M ${x} ${y - r * 3 * b} L ${x} ${y + r * 3 * b}`} stroke="#FFF6E8" strokeWidth={2} opacity={0.5 * b} strokeLinecap="round" />
  </g>
);

/** eyepiece barrel + crosshair, drawn over the clipped sky */
export const EyepieceBarrel: React.FC<{ frame: number }> = ({ frame }) => (
  <svg width={1920} height={1080} style={SVG}>
    <defs>
      <mask id="ep-hole">
        <rect x={-200} y={-200} width={2320} height={1480} fill="#FFFFFF" />
        <circle cx={EYE.x} cy={EYE.y} r={EYE.r} fill="#000000" />
      </mask>
      <radialGradient id="ep-metal" cx="0.5" cy="0.5" r="0.6">
        <stop offset="0.55" stopColor="#1A1640" />
        <stop offset="0.75" stopColor="#0E0C28" />
        <stop offset="1" stopColor="#07061A" />
      </radialGradient>
    </defs>
    <rect x={-200} y={-200} width={2320} height={1480} fill="url(#ep-metal)" mask="url(#ep-hole)" />
    <circle cx={EYE.x} cy={EYE.y} r={EYE.r + 14} fill="none" stroke="#2C2766" strokeWidth={28} />
    <circle cx={EYE.x} cy={EYE.y} r={EYE.r + 2} fill="none" stroke="#8A7BE0" strokeWidth={4} opacity={0.6} />
    <path d={`M ${EYE.x - EYE.r * 0.7} ${EYE.y - EYE.r * 0.72} A ${EYE.r + 14} ${EYE.r + 14} 0 0 1 ${EYE.x + EYE.r * 0.3} ${EYE.y - EYE.r - 12}`} fill="none" stroke="#B3A4F5" strokeWidth={6} opacity={0.35} strokeLinecap="round" />
    {/* crosshair with a gap round the target */}
    {[
      [EYE.x - EYE.r, EYE.y, EYE.x - 60, EYE.y],
      [EYE.x + 60, EYE.y, EYE.x + EYE.r, EYE.y],
      [EYE.x, EYE.y - EYE.r, EYE.x, EYE.y - 60],
      [EYE.x, EYE.y + 60, EYE.x, EYE.y + EYE.r],
    ].map(([a, b, c, d], i) => (
      <line key={i} x1={a} y1={b} x2={c} y2={d} stroke="#7FF5EA" strokeWidth={2.5} opacity={0.32} />
    ))}
    {Array.from({ length: 24 }, (_, i) => {
      const a = (i / 24) * Math.PI * 2;
      const r0 = EYE.r - (i % 6 === 0 ? 26 : 12);
      return <line key={`t${i}`} x1={EYE.x + Math.cos(a) * r0} y1={EYE.y + Math.sin(a) * r0} x2={EYE.x + Math.cos(a) * EYE.r} y2={EYE.y + Math.sin(a) * EYE.r} stroke="#7FF5EA" strokeWidth={2} opacity={0.3} />;
    })}
    <circle cx={EYE.x} cy={EYE.y} r={46} fill="none" stroke="#7FF5EA" strokeWidth={2} opacity={0.25 + 0.1 * Math.sin(frame / 20)} strokeDasharray="8 10" />
  </svg>
);

const MAG_ORBS = Array.from({ length: 12 }, (_, k) => makeOrb(`mg${k}`, 104, 150));
const RAY_COLS = ["#7B4BFF", "#3B7BFF", "#2FD5A0", "#FFE36A", "#FF8A3D", "#E8283A"];

/**
 * The magnifier bubble: the star close up, its swarm, and short visible waves leaving it. Most waves stop at
 * the swarm (a spark), a few get out. `o` overall opacity, `s` pop scale, `rays` 0..1.
 */
export const Magnifier: React.FC<{ frame: number; o: number; s: number; rays: number }> = ({ frame, o, s, rays }) => {
  if (o <= 0.01) return null;
  const cx = MAG.x;
  const cy = MAG.y;
  const swarmR = 128;
  const cs = MAG_ORBS.flatMap((orb, k) =>
    Array.from({ length: 9 }, (_, j) => {
      const p = onOrbit(orb, orb.th0 + (j / 9) * Math.PI * 2 + orb.w * frame, cx, cy);
      return { ...p, key: `${k}-${j}` };
    }),
  );
  return (
    <svg width={1920} height={1080} style={{ ...SVG, opacity: o }}>
      <defs>
        <clipPath id="mg-clip">
          <circle cx={cx} cy={cy} r={MAG.r} />
        </clipPath>
        <radialGradient id="mg-star" cx="0.42" cy="0.4" r="0.62">
          <stop offset="0" stopColor="#FFD6A8" />
          <stop offset="0.5" stopColor="#FF6A3A" />
          <stop offset="1" stopColor="#C2281E" />
        </radialGradient>
      </defs>
      {/* leader lines from the dot */}
      <line x1={DOT.x + 18} y1={DOT.y - 12} x2={cx - MAG.r * 0.82 * s} y2={cy + MAG.r * 0.57 * s} stroke="#D8CCFF" strokeWidth={3} opacity={0.5} strokeDasharray="6 8" />
      <circle cx={DOT.x} cy={DOT.y} r={30} fill="none" stroke="#D8CCFF" strokeWidth={3} opacity={0.6} />
      <g transform={`translate(${cx} ${cy}) scale(${s}) translate(${-cx} ${-cy})`}>
        <circle cx={cx} cy={cy} r={MAG.r + 16} fill="#2C2766" />
        <circle cx={cx} cy={cy} r={MAG.r} fill="#0A0820" />
        <g clipPath="url(#mg-clip)">
          <circle cx={cx} cy={cy} r={140} fill={rgba("#E3164E", 0.12)} />
          {cs.filter((c) => !c.front).map((c) => (
            <Collector key={c.key} x={c.x} y={c.y} rot={c.rot} s={0.7} front={false} />
          ))}
          {/* visible waves: short, colourful */}
          {rays > 0.01
            ? Array.from({ length: 30 }, (_, i) => {
                const a = (i / 30) * Math.PI * 2 + 0.1;
                const escapes = i % 7 === 3;
                const span = escapes ? MAG.r + 30 : swarmR;
                const r = 58 + ((frame * 2.6 + rand(`mr${i}`) * 200) % (span - 40));
                const len = 34;
                const col = RAY_COLS[i % RAY_COLS.length];
                const pts = Array.from({ length: 12 }, (_, k) => {
                  const d = r - len + (k / 11) * len;
                  const w = Math.sin((d / 7) * Math.PI) * 5;
                  return `${cx + Math.cos(a) * d - Math.sin(a) * w},${cy + Math.sin(a) * d + Math.cos(a) * w}`;
                }).join(" ");
                const near = !escapes ? Math.max(0, 1 - (span - r) / 20) : 0;
                return (
                  <g key={i} opacity={rays}>
                    <polyline points={pts} fill="none" stroke={col} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" opacity={escapes ? 0.95 : 0.85} />
                    {near > 0.05 ? <circle cx={cx + Math.cos(a) * span} cy={cy + Math.sin(a) * span} r={2 + 4 * near} fill="#FFF3B0" opacity={0.8 * near} /> : null}
                  </g>
                );
              })
            : null}
          <circle cx={cx} cy={cy} r={56} fill="url(#mg-star)" />
          {cs.filter((c) => c.front).map((c) => (
            <Collector key={c.key} x={c.x} y={c.y} rot={c.rot} s={0.8} front={true} />
          ))}
        </g>
        <circle cx={cx} cy={cy} r={MAG.r} fill="none" stroke="#D8CCFF" strokeWidth={6} />
        <path d={`M ${cx - MAG.r * 0.7} ${cy - MAG.r * 0.5} A ${MAG.r * 0.86} ${MAG.r * 0.86} 0 0 1 ${cx - MAG.r * 0.1} ${cy - MAG.r * 0.84}`} fill="none" stroke="#FFFFFF" strokeWidth={6} opacity={0.3} strokeLinecap="round" />
      </g>
    </svg>
  );
};

/** visible-light brightness bar: `level` 0..1 actual, expected mark at 1 */
export const BrightBar: React.FC<{ level: number; o: number; warn: number }> = ({ level, o, warn }) => {
  if (o <= 0.01) return null;
  const x0 = 560;
  const w = 640;
  const y = 980;
  return (
    <svg width={1920} height={1080} style={{ ...SVG, opacity: o }}>
      <defs>
        <linearGradient id="bb-vis" x1="0" x2="1">
          <stop offset="0" stopColor="#7B4BFF" />
          <stop offset="0.25" stopColor="#3B7BFF" />
          <stop offset="0.5" stopColor="#2FD5A0" />
          <stop offset="0.72" stopColor="#FFE36A" />
          <stop offset="1" stopColor="#FF6A3A" />
        </linearGradient>
      </defs>
      <rect x={x0 - 250} y={y - 34} width={w + 290} height={68} rx={34} fill="rgba(12,10,42,0.86)" />
      <text x={x0 - 226} y={y + 12} fontFamily={FONT} fontWeight={900} fontSize={30} letterSpacing="0.06em" fill="#FFF3E6">
        VISIBLE
      </text>
      <rect x={x0} y={y - 14} width={w} height={28} rx={14} fill="#241E5A" />
      <rect x={x0} y={y - 14} width={Math.max(28, w * level)} height={28} rx={14} fill="url(#bb-vis)" />
      <line x1={x0 + w} y1={y - 26} x2={x0 + w} y2={y + 26} stroke="#FFF3E6" strokeWidth={4} strokeDasharray="5 5" />
      {warn > 0.01 ? <rect x={x0 - 6} y={y - 20} width={w + 12} height={40} rx={20} fill="none" stroke="#FF2A5A" strokeWidth={4} opacity={warn} /> : null}
    </svg>
  );
};
