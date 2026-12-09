/**
 * Part 12 · S41 — red dwarfs make sense: a spiral galaxy of mostly red dots (3 in 4), star marbles in a row (three red,
 * one yellow), the marbles riding up on candle columns (red: absurdly tall and steady; yellow: short, gutters out), and a
 * small home planet that settles into orbit round a red flame. Plain SVG, world space, pure functions of the frame.
 */
import React from "react";
import { rand } from "../../../components/hybrid-kit";
import { Rocky } from "./system";

const SVG: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };

export const ROW_Y = 760;
export const SLOTS = [600, 840, 1080, 1320];
/** marble kinds: three red dwarfs and one Sun-like star */
export const KIND = ["red", "red", "red", "yellow"] as const;
export const MARBLE_R = 64;
export const RED_TALL = 1300;
export const YELLOW_TALL = 210;

const GALAXY = Array.from({ length: 460 }, (_, i) => {
  const arm = i % 2;
  const t = Math.pow(rand(`gx-t${i}`), 0.8);
  const a = t * 3.6 * Math.PI + arm * Math.PI + rand(`gx-j${i}`, -0.35, 0.35);
  const r = 40 + t * 760 + rand(`gx-r${i}`, -40, 40);
  return { x: Math.cos(a) * r, y: Math.sin(a) * r, red: rand(`gx-c${i}`) < 0.75, s: rand(`gx-s${i}`, 2.2, 5.2), ph: rand(`gx-p${i}`, 0, 6.28) };
});

/** the spiral galaxy, 3 in 4 dots red; `o` overall, `twinkle` 0..1 makes the red ones flare */
export const RedGalaxy: React.FC<{ frame: number; o: number; twinkle: number; cx?: number; cy?: number }> = ({ frame, o, twinkle, cx = 960, cy = 420 }) => (
  <svg width={1920} height={1080} style={{ ...SVG, opacity: o }}>
    <defs>
      <radialGradient id="gx-core">
        <stop offset="0" stopColor="#FFE0C0" stopOpacity={0.9} />
        <stop offset="0.4" stopColor="#FF8A6A" stopOpacity={0.35} />
        <stop offset="1" stopColor="#E2368F" stopOpacity={0} />
      </radialGradient>
    </defs>
    <g transform={`translate(${cx} ${cy}) rotate(${-12 + frame * 0.02}) scale(1 0.38)`}>
      <circle r={420} fill="url(#gx-core)" opacity={0.6} />
      {GALAXY.map((d, i) => {
        const fl = d.red ? 1 + 0.6 * twinkle * (0.5 + 0.5 * Math.sin(frame / 6 + d.ph)) : 1;
        return <circle key={i} cx={d.x} cy={d.y} r={d.s * fl} fill={d.red ? "#FF5A4A" : "#FFF3C8"} opacity={d.red ? 0.85 : 0.75} />;
      })}
      <circle r={70} fill="#FFD0A0" opacity={0.75} />
    </g>
  </svg>
);

/** one star marble: red dwarf or Sun-like, three tones + rim, a breathing corona */
export const Marble: React.FC<{ x: number; y: number; r: number; kind: "red" | "yellow"; frame: number; k: number; glow?: number }> = ({ x, y, r, kind, frame, k, glow = 1 }) => {
  const col = kind === "red" ? ["#FF8A5A", "#E8402A", "#9A1E2E"] : ["#FFF6B8", "#FFD23A", "#C98A1A"];
  const b = 1 + 0.04 * Math.sin(frame / 9 + k);
  return (
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <radialGradient id={`mb-${k}`} cx="40%" cy="36%" r="66%">
          <stop offset="0" stopColor={col[0]} />
          <stop offset="0.55" stopColor={col[1]} />
          <stop offset="1" stopColor={col[2]} />
        </radialGradient>
      </defs>
      <circle cx={x} cy={y} r={r * 1.9 * b} fill={col[1]} opacity={0.16 * glow} />
      <circle cx={x} cy={y} r={r * 1.35 * b} fill={col[0]} opacity={0.22 * glow} />
      <circle cx={x} cy={y} r={r} fill={`url(#mb-${k})`} />
      <circle cx={x} cy={y} r={r * 0.92} fill="none" stroke={col[0]} strokeWidth={r * 0.08} strokeDasharray={`${r * 1.4} ${r * 9}`} strokeDashoffset={r * 2.2} strokeLinecap="round" opacity={0.9} />
    </svg>
  );
};

/** a wax column under a marble: `h` its height (top = marble's base), `melt` 0..1 adds drips, `kind` picks the wax */
export const WaxColumn: React.FC<{ x: number; top: number; h: number; kind: "red" | "yellow"; k: number }> = ({ x, top, h, kind, k }) => {
  if (h < 2) return null;
  const w = 92;
  const wax = kind === "red" ? ["#E85A6A", "#B8304A", "#7A1A36"] : ["#FFF0A8", "#E8C04A", "#A87A1A"];
  return (
    <svg width={1920} height={1080} style={SVG}>
      <rect x={x - w / 2} y={top} width={w} height={h + 400} rx={22} fill={wax[1]} />
      <rect x={x - w / 2} y={top} width={22} height={h + 400} rx={11} fill={wax[0]} opacity={0.7} />
      <rect x={x + w / 2 - 20} y={top} width={20} height={h + 400} rx={10} fill={wax[2]} opacity={0.6} />
      {/* drips off the lip */}
      {[0, 1, 2].map((j) => {
        const dx = (j - 1) * 28 + rand(`dr${k}${j}`, -6, 6);
        const len = Math.min(h * 0.4, 30 + rand(`dl${k}${j}`, 0, 70));
        return <rect key={j} x={x + dx - 8} y={top - 4} width={16} height={len} rx={8} fill={wax[0]} opacity={0.9} />;
      })}
      <ellipse cx={x} cy={top + 2} rx={w / 2 + 6} ry={12} fill={wax[0]} />
      {/* wick */}
      <rect x={x - 3} y={top - 24} width={6} height={28} rx={3} fill="#2A0E1E" />
    </svg>
  );
};

/** a flame tongue licking up from a marble; `o` 0..1 */
export const FlameTongue: React.FC<{ x: number; y: number; r: number; kind: "red" | "yellow"; frame: number; k: number; o: number }> = ({ x, y, r, kind, frame, k, o }) => {
  if (o <= 0.01) return null;
  const sway = Math.sin(frame / 7 + k) * r * 0.12;
  const h = r * (1.5 + 0.12 * Math.sin(frame / 5 + k * 2));
  const c = kind === "red" ? "#FF6A4A" : "#FFE36A";
  return (
    <svg width={1920} height={1080} style={{ ...SVG, opacity: o }}>
      <path d={`M ${x - r * 0.55} ${y - r * 0.5} Q ${x - r * 0.4 + sway} ${y - h} ${x + sway * 2} ${y - h - r * 0.4} Q ${x + r * 0.4 + sway} ${y - h} ${x + r * 0.55} ${y - r * 0.5} Z`} fill={c} opacity={0.55} />
    </svg>
  );
};

/** a smoke curl rising from a snuffed wick */
export const Smoke: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => {
  if (t <= 0 || t > 1) return null;
  return (
    <svg width={1920} height={1080} style={SVG}>
      {[0, 1, 2, 3].map((j) => {
        const u = Math.max(0, t * 1.4 - j * 0.12);
        return <circle key={j} cx={x + Math.sin(u * 7 + j) * 18} cy={y - u * 200} r={10 + u * 26} fill="#B8A8C8" opacity={0.5 * (1 - u)} />;
      })}
    </svg>
  );
};

/** a little rocky home with a dome and a lit window, orbiting (cx,cy); draw back half before the star */
export const homePos = (cx: number, cy: number, R: number, ang: number) => ({ x: cx + Math.cos(ang) * R, y: cy + Math.sin(ang) * R * 0.34, front: Math.sin(ang) > 0 });
export const HomePlanet: React.FC<{ x: number; y: number; r: number; light: { x: number; y: number }; frame: number }> = ({ x, y, r, light, frame }) => (
  <svg width={1920} height={1080} style={SVG}>
    <Rocky x={x} y={y} r={r} base="#6A8ACF" lightFrom={light} id="s41home" />
    {/* a dome with a lit window on the sunlit side */}
    <path d={`M ${x - r * 0.42} ${y - r * 0.82} A ${r * 0.42} ${r * 0.42} 0 0 1 ${x + r * 0.42} ${y - r * 0.82} Z`} fill="#E9E4FF" />
    <rect x={x - r * 0.12} y={y - r * 1.04} width={r * 0.24} height={r * 0.18} rx={r * 0.05} fill="#FFD66A" opacity={0.8 + 0.2 * Math.sin(frame / 10)} />
    <circle cx={x} cy={y - r * 0.95} r={r * 0.5} fill="#FFD66A" opacity={0.12} />
  </svg>
);
