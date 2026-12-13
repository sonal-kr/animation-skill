/**
 * S05 props: the "AI" as a glowing glass block of numbers (isometric, faces carry live digit grids, the inside can
 * be shown as stacked layers), and a giant microscope built from parts that slam into place one by one.
 */
import React from "react";
import { rand, rgba, mix, shade, light } from "../../../components/hybrid-kit";
import { FONT } from "../../only-one/props/cine";
import { PAL, cyc } from "./palette";

type P = { x: number; y: number };

/** unit square → parallelogram (origin o, edge vectors u, v), local units 0..100 */
const mtx = (o: P, u: P, v: P) => `matrix(${u.x / 100} ${u.y / 100} ${v.x / 100} ${v.y / 100} ${o.x} ${o.y})`;

const DigitFace: React.FC<{ o: P; u: P; v: P; seed: string; tick: number; color: string; n?: number; o2?: number }> = ({ o, u, v, seed, tick, color, n = 6, o2 = 1 }) => (
  <g transform={mtx(o, u, v)} opacity={o2}>
    {Array.from({ length: n * n }, (_, k) => {
      const i = k % n, j = Math.floor(k / n);
      const val = rand(`${seed}${k}-${Math.floor(tick + rand(`${seed}ph${k}`) * 5)}`);
      return (
        <text key={k} x={(i + 0.5) * (100 / n)} y={(j + 0.72) * (100 / n)} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={100 / n * 0.62} fill={mix(color, "#FFFFFF", val > 0.8 ? 0.8 : 0.2)} opacity={0.35 + 0.65 * val}>
          {Math.floor(val * 10)}
        </text>
      );
    })}
  </g>
);

/** Glass block of numbers. s = half-width, open 0..1 = faces fade to glass and inner layers show. */
export const AIBlock: React.FC<{ cx: number; cy: number; s: number; tick: number; open: number; glow: number; pulse?: number }> = ({ cx, cy, s, tick, open, glow, pulse = 0 }) => {
  const h = s * 1.15;
  const T0 = { x: cx, y: cy - s * 0.5 }, T1 = { x: cx + s * 0.87, y: cy }, T2 = { x: cx, y: cy + s * 0.5 }, T3 = { x: cx - s * 0.87, y: cy };
  const down = (p: P) => ({ x: p.x, y: p.y + h });
  const poly = (ps: P[]) => ps.map((p) => `${p.x},${p.y}`).join(" ");
  const faceO = 1 - open * 0.75;
  return (
    <g>
      <ellipse cx={cx} cy={cy + h + s * 0.5} rx={s * 1.5} ry={s * 0.45} fill={rgba(PAL.cyan, 0.3 * glow)} filter="url(#ab-blur30)" />
      {/* inner layers (seen when open) */}
      {open > 0.01
        ? Array.from({ length: 6 }, (_, i) => {
            const y = cy + h * (0.12 + i * 0.16);
            const c = cyc(i);
            const k = 0.82;
            const pts = [{ x: cx, y: y - s * 0.5 * k }, { x: cx + s * 0.87 * k, y }, { x: cx, y: y + s * 0.5 * k }, { x: cx - s * 0.87 * k, y }];
            const lit = 0.5 + 0.5 * Math.sin(tick * 0.9 - i * 1.1 + pulse * 6);
            return (
              <g key={i} opacity={open}>
                <polygon points={poly(pts)} fill={rgba(c, 0.25 + 0.35 * lit)} stroke={c} strokeWidth={3} />
                <DigitFace o={pts[3]} u={{ x: pts[0].x - pts[3].x, y: pts[0].y - pts[3].y }} v={{ x: pts[2].x - pts[3].x, y: pts[2].y - pts[3].y }} seed={`in${i}`} tick={tick} color={c} n={5} o2={0.8} />
              </g>
            );
          })
        : null}
      {/* faces */}
      <polygon points={poly([T3, T2, down(T2), down(T3)])} fill={rgba(PAL.blue, 0.85 * faceO)} stroke={PAL.sky} strokeWidth={3} />
      <polygon points={poly([T2, T1, down(T1), down(T2)])} fill={rgba(PAL.violet, 0.85 * faceO)} stroke={PAL.purple} strokeWidth={3} />
      <polygon points={poly([T0, T1, T2, T3])} fill={rgba(PAL.azure, 0.75 * faceO)} stroke={PAL.cyan} strokeWidth={4} />
      <DigitFace o={T3} u={{ x: T0.x - T3.x, y: T0.y - T3.y }} v={{ x: T2.x - T3.x, y: T2.y - T3.y }} seed="top" tick={tick} color={PAL.cyan} n={7} o2={faceO} />
      <DigitFace o={T3} u={{ x: T2.x - T3.x, y: T2.y - T3.y }} v={{ x: 0, y: h }} seed="lf" tick={tick} color={PAL.sky} n={7} o2={faceO} />
      <DigitFace o={T2} u={{ x: T1.x - T2.x, y: T1.y - T2.y }} v={{ x: 0, y: h }} seed="rt" tick={tick} color={PAL.pink} n={7} o2={faceO} />
      {/* glass rim highlights */}
      <polyline points={poly([T3, T0, T1])} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.7} strokeLinecap="round" />
      <path d={`M ${T2.x} ${T2.y} L ${T2.x} ${T2.y + h}`} stroke="#FFFFFF" strokeWidth={3} opacity={0.5} />
    </g>
  );
};

const tone = (c: string) => ({ hi: light(c, 0.2), base: c, lo: shade(c, 0.3), dk: shade(c, 0.55) });

/** Giant microscope parts; each part has its own drop progress (0 = above frame, 1 = in place). */
export const Microscope: React.FC<{ x: number; y: number; s: number; parts: number[]; lensGlow: number; knob: number }> = ({ x, y, s, parts, lensGlow, knob }) => {
  const body = tone(PAL.violet), accent = tone(PAL.pink), metal = tone(PAL.deep);
  const off = (i: number) => (1 - Math.min(1, parts[i] ?? 0)) * -900 + Math.max(0, (parts[i] ?? 0) - 1) * 40;
  const vis = (i: number) => ((parts[i] ?? 0) > 0.001 ? 1 : 0);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* 0 base */}
      <g transform={`translate(0 ${off(0)})`} opacity={vis(0)}>
        <path d="M -60 0 L 520 0 L 480 -70 L -20 -70 Z" fill={body.lo} />
        <rect x={-30} y={-110} width={540} height={50} rx={24} fill={body.base} />
        <rect x={-20} y={-106} width={520} height={12} rx={6} fill={body.hi} />
        <rect x={60} y={-8} width={360} height={8} rx={4} fill={PAL.cyan} opacity={0.8} />
      </g>
      {/* 1 pillar */}
      <g transform={`translate(0 ${off(1)})`} opacity={vis(1)}>
        <rect x={340} y={-720} width={110} height={620} rx={40} fill={body.base} />
        <rect x={340} y={-720} width={34} height={620} rx={17} fill={body.hi} opacity={0.7} />
        <rect x={420} y={-720} width={30} height={620} rx={15} fill={body.lo} />
        {/* focus knob */}
        <g transform={`translate(470 -330) rotate(${knob})`}>
          <circle r={70} fill={PAL.yellow} />
          <circle r={54} fill={shade(PAL.yellow, 0.18)} />
          {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-6} y={-74} width={12} height={20} rx={5} fill={shade(PAL.yellow, 0.35)} transform={`rotate(${i * 30})`} />)}
          <circle r={18} fill={light(PAL.yellow, 0.3)} />
        </g>
      </g>
      {/* 2 stage */}
      <g transform={`translate(0 ${off(2)})`} opacity={vis(2)}>
        <rect x={-120} y={-150} width={520} height={40} rx={18} fill={metal.base} stroke={PAL.sky} strokeWidth={4} />
        <rect x={280} y={-140} width={90} height={40} rx={16} fill={body.lo} />
      </g>
      {/* 3 arm */}
      <g transform={`translate(0 ${off(3)})`} opacity={vis(3)}>
        <path d="M 395 -700 C 395 -900, 250 -980, 120 -960 L 60 -950 L 60 -860 L 130 -866 C 220 -880, 300 -820, 300 -700 Z" fill={body.base} />
        <path d="M 395 -700 C 395 -900, 250 -980, 120 -960" stroke={body.hi} strokeWidth={18} fill="none" strokeLinecap="round" opacity={0.7} />
      </g>
      {/* 4 tube + objective */}
      <g transform={`translate(0 ${off(4)})`} opacity={vis(4)}>
        <rect x={20} y={-1000} width={140} height={420} rx={40} fill={accent.base} />
        <rect x={20} y={-1000} width={40} height={420} rx={20} fill={accent.hi} opacity={0.8} />
        <rect x={130} y={-1000} width={30} height={420} rx={15} fill={accent.lo} />
        {[0, 1, 2].map((i) => <rect key={i} x={14} y={-900 + i * 110} width={152} height={18} rx={9} fill={PAL.yellow} />)}
        <path d="M 40 -580 L 140 -580 L 120 -470 L 60 -470 Z" fill={metal.base} stroke={PAL.cyan} strokeWidth={4} />
        <ellipse cx={90} cy={-470} rx={30} ry={10} fill={mix(PAL.cyan, "#FFFFFF", 0.4 * lensGlow)} />
      </g>
      {/* 5 eyepiece */}
      <g transform={`translate(0 ${off(5)})`} opacity={vis(5)}>
        <g transform="translate(90 -1000) rotate(28)">
          <rect x={-40} y={-210} width={80} height={220} rx={30} fill={accent.base} />
          <rect x={-40} y={-210} width={26} height={220} rx={13} fill={accent.hi} opacity={0.8} />
          <rect x={-52} y={-236} width={104} height={50} rx={22} fill={PAL.yellow} />
          <ellipse cx={0} cy={-236} rx={40} ry={12} fill={PAL.cyan} opacity={0.6 + 0.4 * lensGlow} />
        </g>
      </g>
    </g>
  );
};

/** the rabbit's ellipses (cx, cy, rx, ry, rot), unit ~ 100 px; the eye is cut out separately */
export const RABBIT: [number, number, number, number, number][] = [[-40, 80, 170, 120, 0], [-110, 120, 110, 95, 0], [140, -40, 88, 74, 0], [92, -205, 32, 108, -18], [170, -212, 32, 108, 12], [-218, 58, 40, 40, 0], [96, 182, 62, 28, 0]];

/** rabbit silhouette test (unit ~ 100 px), used to light the hidden shape in the lens view */
export const inRabbit = (x: number, y: number) => {
  const e = (cx: number, cy: number, rx: number, ry: number, rot = 0) => {
    const c = Math.cos((-rot * Math.PI) / 180), s = Math.sin((-rot * Math.PI) / 180);
    const dx = x - cx, dy = y - cy;
    const X = dx * c - dy * s, Y = dx * s + dy * c;
    return (X * X) / (rx * rx) + (Y * Y) / (ry * ry) <= 1;
  };
  if (e(172, -52, 14, 14)) return false; // the eye
  return e(-40, 80, 170, 120) || e(-110, 120, 110, 95) || e(140, -40, 88, 74) || e(92, -205, 32, 108, -18) || e(170, -212, 32, 108, 12) || e(-218, 58, 40, 40) || e(96, 182, 62, 28);
};
