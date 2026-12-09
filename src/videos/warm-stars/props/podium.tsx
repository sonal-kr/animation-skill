/**
 * Part 5 · S14 — the ranking becomes a podium on a glossy stage: three steps of wildly different
 * heights. TYPE I holds a planet catching all its sunlight, TYPE II a star wrapped in collectors,
 * TYPE III (so tall it pierces into space) a whole galaxy glowing warm.
 * World = subject plane, floor at FLOOR_Y; step III's top is thousands of px above the frame.
 */
import React from "react";
import { rand, rgba } from "../../../components/hybrid-kit";
import { FONT } from "./space";

const SVG: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };
export const FLOOR_Y = 900;
export const STEPS = [
  { cx: 560, w: 300, h: 150, label: "TYPE I", sub: "PLANET", color: "#2FB58A" },
  { cx: 990, w: 330, h: 900, label: "TYPE II", sub: "STAR", color: "#FFB45A" },
  { cx: 1440, w: 360, h: 4300, label: "TYPE III", sub: "GALAXY", color: "#B08CFF" },
] as const;
export const topOf = (i: number) => FLOOR_Y - STEPS[i].h;

/** stage backdrop: magenta curtain-glow at the bottom → deep night → stars high above (farSky plane) */
export const StageSky: React.FC<{ frame: number }> = ({ frame }) => (
  <svg width={3600} height={4400} style={{ ...SVG, left: -840, top: -3200 }}>
    <defs>
      <linearGradient id="pd-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#05031A" />
        <stop offset="0.55" stopColor="#14083A" />
        <stop offset="0.82" stopColor="#3A0F5E" />
        <stop offset="1" stopColor="#7A1E86" />
      </linearGradient>
    </defs>
    <rect width={3600} height={4400} fill="url(#pd-sky)" />
    {Array.from({ length: 260 }, (_, i) => {
      const y = rand(`pds-y${i}`, 0, 3000);
      return <circle key={i} cx={rand(`pds-x${i}`, 0, 3600)} cy={y} r={rand(`pds-r${i}`, 1, 3)} fill={i % 5 ? "#FFF3E6" : "#FFB3E6"} opacity={(0.3 + 0.5 * Math.abs(Math.sin(frame / 41 + i))) * (1 - y / 3400)} />;
    })}
    {/* stage curtain folds */}
    {Array.from({ length: 18 }, (_, i) => (
      <rect key={i} x={i * 200} y={3640} width={120} height={760} rx={60} fill="#A02A96" opacity={0.22 + 0.08 * Math.sin(frame / 70 + i)} />
    ))}
  </svg>
);

/** spotlight cones from above onto each step (background plane) */
export const Spots: React.FC<{ on: number[]; frame: number }> = ({ on, frame }) => (
  <svg width={1920} height={1080} style={SVG}>
    <defs>
      <linearGradient id="pd-cone" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#FFE9F6" stopOpacity={0.0} />
        <stop offset="0.6" stopColor="#FFC2EC" stopOpacity={0.14} />
        <stop offset="1" stopColor="#FFC2EC" stopOpacity={0.3} />
      </linearGradient>
    </defs>
    {STEPS.map((s, i) => {
      const o = on[i];
      if (o <= 0.01) return null;
      const top = topOf(i);
      const flick = 0.92 + 0.08 * Math.sin(frame / 6 + i * 2);
      return <path key={i} d={`M ${s.cx - 40} ${top - 1400} L ${s.cx + 40} ${top - 1400} L ${s.cx + s.w * 0.75} ${FLOOR_Y + 40} L ${s.cx - s.w * 0.75} ${FLOOR_Y + 40} Z`} fill="url(#pd-cone)" opacity={o * flick} />;
    })}
  </svg>
);

/** glossy stage floor with reflections (subject plane) */
export const StageFloor: React.FC<{ rise: number[]; on: number[] }> = ({ rise, on }) => (
  <svg width={20000} height={1400} style={{ ...SVG, left: -6000, top: 0 }}>
    <defs>
      <linearGradient id="pd-floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#4A1460" />
        <stop offset="1" stopColor="#1A0630" />
      </linearGradient>
    </defs>
    <g transform="translate(6000 0)">
      <rect x={-6000} y={FLOOR_Y} width={20000} height={500} fill="url(#pd-floor)" />
      <rect x={-6000} y={FLOOR_Y} width={20000} height={10} fill="#C04AB0" opacity={0.6} />
      {STEPS.map((s, i) => (
        <g key={i}>
          <ellipse cx={s.cx} cy={FLOOR_Y + 30} rx={s.w * 0.9} ry={34} fill="#FFC2EC" opacity={0.16 * on[i]} />
          <rect x={s.cx - s.w / 2} y={FLOOR_Y + 8} width={s.w} height={Math.min(300, s.h * rise[i]) * 0.5} rx={10} fill={s.color} opacity={0.12 * Math.min(1, rise[i])} />
        </g>
      ))}
    </g>
  </svg>
);

/** a podium step risen `rise` (0..1.08 of its height) out of the floor */
export const Step: React.FC<{ i: number; rise: number; frame: number }> = ({ i, rise }) => {
  const s = STEPS[i];
  if (rise <= 0.001) return null;
  const h = s.h * rise;
  const top = FLOOR_Y - h;
  const taper = Math.min(40, s.h * 0.012) * rise; // worm's-eye: tall faces narrow upward
  const x0 = s.cx - s.w / 2;
  const x1 = s.cx + s.w / 2;
  const plateY = top + 26;
  return (
    <svg width={1920} height={1080} style={SVG}>
      {/* side face (right) */}
      <path d={`M ${x1 - taper} ${top} L ${x1 + 34 - taper} ${top + 22} L ${x1 + 34} ${FLOOR_Y} L ${x1} ${FLOOR_Y} Z`} fill={rgba("#14041F", 0.85)} />
      {/* front face: 3 tonal steps + rim */}
      <path d={`M ${x0 + taper} ${top} L ${x1 - taper} ${top} L ${x1} ${FLOOR_Y} L ${x0} ${FLOOR_Y} Z`} fill="#E9E2F7" />
      <path d={`M ${s.cx + s.w * 0.22} ${top} L ${x1 - taper} ${top} L ${x1} ${FLOOR_Y} L ${s.cx + s.w * 0.26} ${FLOOR_Y} Z`} fill="#C7BBE6" />
      <rect x={x0 + taper} y={top} width={s.w - taper * 2} height={14} rx={7} fill="#FFFFFF" />
      <rect x={x0 + taper - 6} y={top - 10} width={s.w - taper * 2 + 12} height={18} rx={9} fill={s.color} />
      {/* faint floor-number bands up the tall faces */}
      {s.h > 600
        ? Array.from({ length: Math.floor(h / 300) }, (_, k) => <rect key={k} x={x0 + taper + 20} y={FLOOR_Y - (k + 1) * 300} width={s.w - taper * 2 - 40} height={6} rx={3} fill="#B3A4E0" opacity={0.45} />)
        : null}
      {/* label plate */}
      <rect x={s.cx - s.w * 0.4} y={plateY} width={s.w * 0.8} height={96} rx={20} fill="#2A0E44" />
      <text x={s.cx} y={plateY + 52} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={i === 2 ? 46 : 44} letterSpacing="0.06em" fill={s.color}>
        {s.label}
      </text>
      <text x={s.cx} y={plateY + 84} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={24} letterSpacing="0.18em" fill="#E9E2F7">
        {s.sub}
      </text>
    </svg>
  );
};

/** TYPE I prop: a little sun on a stage stand + a planet whose day side is tiled with collectors. */
export const TypePlanet: React.FC<{ x: number; y: number; r: number; land: number; beams: number; lit: number; frame: number }> = ({ x, y, r, land, beams, lit, frame }) => {
  const sun = { x: x - 400, y: y - 260 };
  return (
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <radialGradient id="tp-sun">
          <stop offset="0" stopColor="#FFF6D0" />
          <stop offset="0.6" stopColor="#FFC94A" />
          <stop offset="1" stopColor="#F07A2A" />
        </radialGradient>
        <clipPath id="tp-clip">
          <circle cx={x} cy={y} r={r} />
        </clipPath>
      </defs>
      {/* the little sun, hung like a stage lamp */}
      <g opacity={Math.min(1, land * 1.4)}>
        <path d={`M ${sun.x} ${sun.y - 1200} L ${sun.x} ${sun.y - 40}`} stroke="#5A2A70" strokeWidth={6} />
        <circle cx={sun.x} cy={sun.y} r={44 + 2 * Math.sin(frame / 8)} fill="url(#tp-sun)" />
        {Array.from({ length: 7 }, (_, k) => {
          const t = ((frame / 26 + k / 7) % 1);
          const bx = sun.x + (x - r * 0.9 - sun.x) * Math.min(1, t * beams * 1.3);
          const by = sun.y + (y - sun.y - 60 + k * 20) * Math.min(1, t * beams * 1.3);
          return beams > 0.01 ? <circle key={k} cx={bx} cy={by} r={7} fill="#FFE36A" opacity={0.9 * beams} /> : null;
        })}
        {beams > 0.01
          ? [-1, 0, 1].map((k) => (
              <path key={k} d={`M ${sun.x + 30} ${sun.y + 20 + k * 14} L ${x - r * 0.75} ${y - 30 + k * 30}`} stroke="#FFE36A" strokeWidth={10} strokeLinecap="round" strokeDasharray="22 18" strokeDashoffset={-frame * 3} opacity={0.55 * beams} />
            ))
          : null}
      </g>
      <g transform={`translate(0 ${(1 - land) * -500})`} opacity={Math.min(1, land * 2)}>
        <ellipse cx={x} cy={y + r + 4} rx={r * 0.9} ry={10} fill="#1A0630" opacity={0.5} />
        <circle cx={x} cy={y} r={r} fill="#2FB58A" />
        <g clipPath="url(#tp-clip)">
          <path d={`M ${x - r} ${y - r * 0.2} q ${r * 0.6} ${-r * 0.6} ${r * 1.2} ${-r * 0.1} q ${r * 0.3} ${r * 0.6} ${-r * 0.6} ${r * 0.7} Z`} fill="#1E8A68" />
          {/* collector tiles on the day side (left) */}
          {Array.from({ length: 14 }, (_, k) => {
            const col = k % 4;
            const row = Math.floor(k / 4);
            const px = x - r + 10 + col * 22;
            const py = y - r * 0.75 + row * 30 + (col % 2) * 8;
            return <rect key={k} x={px} y={py} width={18} height={24} rx={5} fill={lit > (k / 14) ? "#FFE36A" : "#1C5A8A"} opacity={0.95} />;
          })}
          <circle cx={x + r * 0.55} cy={y} r={r} fill="#0B1A3A" opacity={0.45} />
        </g>
        <circle cx={x} cy={y} r={r} fill="none" stroke="#9AF0D0" strokeWidth={4} opacity={0.5} />
      </g>
    </svg>
  );
};

/** TYPE II prop: a star wrapped in three tilted rings of gold collectors (back half behind, front half in front). */
export const TypeStar: React.FC<{ x: number; y: number; r: number; land: number; wrap: number; frame: number }> = ({ x, y, r, land, wrap, frame }) => {
  const rings = [
    { rx: r * 1.9, ry: r * 0.55, rot: -18 },
    { rx: r * 1.75, ry: r * 0.6, rot: 32 },
    { rx: r * 2.05, ry: r * 0.5, rot: 78 },
  ];
  const pts = (front: boolean) =>
    rings.flatMap((g, gi) =>
      Array.from({ length: 16 }, (_, k) => {
        const a = (k / 16) * Math.PI * 2 + frame * 0.012 * (gi % 2 ? -1 : 1);
        const shown = (k + gi * 5) / 16 < wrap * 1.05;
        const ex = Math.cos(a) * g.rx;
        const ey = Math.sin(a) * g.ry;
        const rr = (g.rot * Math.PI) / 180;
        const px = x + ex * Math.cos(rr) - ey * Math.sin(rr);
        const py = y + ex * Math.sin(rr) + ey * Math.cos(rr);
        const isFront = Math.sin(a) > 0;
        if (isFront !== front || !shown) return null;
        return <rect key={`${gi}-${k}`} x={px - 9} y={py - 6} width={18} height={12} rx={4} fill={front ? "#B5762A" : "#FFC94A"} transform={`rotate(${g.rot + (a * 180) / Math.PI} ${px} ${py})`} />;
      }),
    );
  return (
    <svg width={1920} height={1080} style={{ ...SVG, opacity: Math.min(1, land * 2) }}>
      <defs>
        <radialGradient id="ts-star">
          <stop offset="0" stopColor="#FFF6D0" />
          <stop offset="0.55" stopColor="#FFC94A" />
          <stop offset="1" stopColor="#F07A2A" />
        </radialGradient>
      </defs>
      <g transform={`translate(${x} ${y}) scale(${Math.max(0, land)}) translate(${-x} ${-y})`}>
        <circle cx={x} cy={y} r={r * 1.7} fill="#FFB45A" opacity={0.12 * (1 - wrap * 0.6)} />
        {pts(false)}
        <circle cx={x} cy={y} r={r} fill="url(#ts-star)" />
        <circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.35} fill="#FFFBEA" opacity={0.6} />
        {pts(true)}
      </g>
    </svg>
  );
};

/** TYPE III prop: a two-arm spiral galaxy; `warm` 0..1 turns its stars into warm (infrared) points. */
export const TypeGalaxy: React.FC<{ x: number; y: number; r: number; land: number; warm: number; frame: number }> = ({ x, y, r, land, warm, frame }) => (
  <svg width={1920} height={1080} style={{ ...SVG, opacity: Math.min(1, land * 2) }}>
    <defs>
      <radialGradient id="tg-core">
        <stop offset="0" stopColor="#FFF6E2" />
        <stop offset="0.4" stopColor="#E7C8FF" stopOpacity={0.8} />
        <stop offset="1" stopColor="#7A4AD0" stopOpacity={0} />
      </radialGradient>
      <radialGradient id="tg-warm">
        <stop offset="0" stopColor="#FFC75A" stopOpacity={0.5} />
        <stop offset="1" stopColor="#FF7A3A" stopOpacity={0} />
      </radialGradient>
    </defs>
    <g transform={`translate(${x} ${y}) scale(${Math.max(0, land)}) rotate(${frame * 0.15}) scale(1 0.62)`}>
      <circle r={r * 1.25} fill="url(#tg-warm)" opacity={warm} />
      {Array.from({ length: 220 }, (_, i) => {
        const arm = i % 2;
        const t = rand(`tg-t${i}`, 0.05, 1);
        const a = arm * Math.PI + t * 4.4 + rand(`tg-a${i}`, -0.32, 0.32);
        const rr = r * t + rand(`tg-d${i}`, -12, 12);
        const lit = warm > rand(`tg-w${i}`, 0, 1);
        return <circle key={i} cx={Math.cos(a) * rr} cy={Math.sin(a) * rr} r={rand(`tg-r${i}`, 2, 5.5) * (lit ? 1.35 : 1)} fill={lit ? (i % 3 ? "#FF9A3A" : "#FFC75A") : i % 4 ? "#D9C8FF" : "#FFF3E6"} />;
      })}
      <circle r={r * 0.32} fill="url(#tg-core)" />
    </g>
  </svg>
);

/** curved "× N" jump arrow between two points (overlay, screen coords) */
export const JumpArrow: React.FC<{ a: { x: number; y: number }; b: { x: number; y: number }; draw: number; color: string }> = ({ a, b, draw, color }) => {
  const mx = Math.max(a.x, b.x) + 160;
  const d = `M ${a.x} ${a.y} C ${mx} ${a.y}, ${mx} ${b.y}, ${b.x} ${b.y}`;
  const len = 2 * Math.hypot(b.x - a.x, b.y - a.y) + 320;
  return (
    <svg width={1920} height={1080} style={SVG}>
      <path d={d} fill="none" stroke={color} strokeWidth={9} strokeLinecap="round" strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - draw)} />
      {draw > 0.95 ? <path d={`M ${b.x + 22} ${b.y - 14} L ${b.x} ${b.y} L ${b.x + 22} ${b.y + 14}`} fill="none" stroke={color} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /> : null}
    </svg>
  );
};
