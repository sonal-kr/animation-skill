/**
 * S49 set: an airport cargo apron at blue hour. A wide sky going from night blue to a peach horizon, the far terminal
 * and tower, runway lights, wet tarmac with reflections and taxi lines, sodium floodlight masts. A weighbridge with a
 * tall LED display, a block of shipping crates, a conveyor loader, and a generic cargo jumbo jet (no livery) whose
 * nose swings up to take the crates. World coordinates are wider than the frame (x ≈ -600 … 3800).
 */
import React from "react";
import { rand, rgba } from "../../../components/hybrid-kit";
import { FONT } from "./cine";

export type Pt = { x: number; y: number };
export const HORIZON = 600;
export const PLATE = { x0: 330, x1: 1330, y: 812 };
export const DISPLAY = { x: 1300, y: 290, w: 360, h: 180 };
export const CRATE = 36;
export const BLOCK = { x0: 380, y: 812, cols: 25, rows: 5 }; // front row; a back row sits behind it
export const JET = { x: 1820, y: 610, s: 0.9 }; // nose tip on the fuselage centre line
export const SILL = { x: JET.x + 168 * JET.s, y: JET.y + 30 * JET.s };
export const BELT = { a: { x: 1340, y: 792 }, b: { x: SILL.x - 30, y: SILL.y + 6 } };

export const ApronSky: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <defs>
      <linearGradient id="ap-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#070C2E" />
        <stop offset="0.45" stopColor="#1C3270" />
        <stop offset="0.78" stopColor="#5A5A9A" />
        <stop offset="0.92" stopColor="#E88A6A" />
        <stop offset="1" stopColor="#FFC88A" />
      </linearGradient>
      <linearGradient id="ap-tar" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2A3048" />
        <stop offset="0.3" stopColor="#161B2C" />
        <stop offset="1" stopColor="#0A0D16" />
      </linearGradient>
    </defs>
    <rect x={-1200} y={-900} width={6000} height={HORIZON + 900} fill="url(#ap-sky)" />
    {Array.from({ length: 70 }, (_, i) => (
      <circle key={i} cx={rand(`aps-x${i}`, -1000, 4600)} cy={rand(`aps-y${i}`, -800, 260)} r={rand(`aps-r${i}`, 0.8, 2)} fill="#E6ECFF" opacity={rand(`aps-o${i}`, 0.2, 0.7) * (0.75 + 0.25 * Math.sin(t * 0.05 + i))} />
    ))}
    {/* thin cloud bands lit from below */}
    {[0, 1, 2].map((i) => (
      <ellipse key={i} cx={400 + i * 1400} cy={430 + i * 30} rx={900} ry={16} fill="#FFB89A" opacity={0.18} style={{ filter: "blur(6px)" }} />
    ))}
    {/* far terminal, tower, hangars */}
    <path d={`M -1200 ${HORIZON} L -1200 ${HORIZON - 30} L -300 ${HORIZON - 30} L -260 ${HORIZON - 52} L 140 ${HORIZON - 52} L 180 ${HORIZON - 30} L 4800 ${HORIZON - 26} L 4800 ${HORIZON} Z`} fill="#141A38" />
    <g transform={`translate(-80 ${HORIZON - 52})`}>
      <rect x={-10} y={-190} width={20} height={190} fill="#141A38" />
      <path d="M -46 -190 L 46 -190 L 34 -230 L -34 -230 Z" fill="#1E2650" />
      <rect x={-30} y={-224} width={60} height={22} rx={4} fill="#7FD8FF" opacity={0.55} />
      <circle cx={0} cy={-240} r={4} fill="#FF4A4A" opacity={0.5 + 0.5 * Math.max(0, Math.sin(t * 0.12))} />
    </g>
    {[2400, 3300].map((x, i) => (
      <path key={i} d={`M ${x} ${HORIZON - 26} Q ${x + 220} ${HORIZON - 120} ${x + 440} ${HORIZON - 26} Z`} fill="#18204A" />
    ))}
    {/* the lit terminal windows */}
    {Array.from({ length: 40 }, (_, i) => (
      <rect key={i} x={-1100 + i * 22} y={HORIZON - 24} width={12} height={6} fill="#FFD08A" opacity={rand(`apw${i}`) > 0.4 ? 0.6 : 0.15} />
    ))}
    {/* tarmac */}
    <rect x={-1200} y={HORIZON} width={6000} height={1200} fill="url(#ap-tar)" />
    {/* runway edge lights (far, blue) and approach lights */}
    {Array.from({ length: 60 }, (_, i) => (
      <circle key={i} cx={-1100 + i * 95} cy={HORIZON + 6 + (i % 2) * 3} r={2.4} fill={i % 7 === 0 ? "#FFE08A" : "#6AB8FF"} opacity={0.8} />
    ))}
    {/* taxi lines */}
    <path d={`M -900 ${HORIZON + 40} C 400 ${HORIZON + 70} 1400 ${HORIZON + 120} 2600 ${HORIZON + 200} S 4200 ${HORIZON + 260} 4800 ${HORIZON + 280}`} stroke="#E8B830" strokeWidth={5} fill="none" opacity={0.55} />
    <path d={`M -900 1080 C 300 980 1500 940 4800 900`} stroke="#E8B830" strokeWidth={10} fill="none" opacity={0.45} />
    {Array.from({ length: 30 }, (_, i) => (
      <circle key={i} cx={-800 + i * 190} cy={HORIZON + 40 + i * 8} r={2.4} fill="#6AFF9A" opacity={0.7} />
    ))}
  </g>
);

/** a sodium floodlight mast with its cone and a wet-tarmac reflection */
export const Floodlight: React.FC<{ x: number; top: number; ground: number; t: number; id: string }> = ({ x, top, ground, t, id }) => (
  <g>
    <defs>
      <linearGradient id={`fl-${id}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#FFD9A0" stopOpacity={0.32} />
        <stop offset="1" stopColor="#FFC27A" stopOpacity={0} />
      </linearGradient>
    </defs>
    <path d={`M ${x - 40} ${top + 10} L ${x + 40} ${top + 10} L ${x + 420} ${ground} L ${x - 420} ${ground} Z`} fill={`url(#fl-${id})`} />
    <rect x={x - 6} y={top} width={12} height={ground - top} fill="#0E1222" />
    <rect x={x - 54} y={top - 14} width={108} height={22} rx={6} fill="#1A2034" />
    {[-36, -12, 12, 36].map((dx) => <circle key={dx} cx={x + dx} cy={top + 2} r={7} fill="#FFF2D0" />)}
    <ellipse cx={x} cy={top + 2} rx={90} ry={26} fill="#FFD9A0" opacity={0.35 + 0.03 * Math.sin(t * 0.2)} style={{ filter: "blur(10px)" }} />
    {/* reflection streak on the wet ground */}
    <rect x={x - 26} y={ground + 10} width={52} height={420} fill="#FFC27A" opacity={0.1} style={{ filter: "blur(10px)" }} />
  </g>
);

/** the weighbridge plate (top surface at PLATE.y + sink) */
export const Weighbridge: React.FC<{ sink: number }> = ({ sink }) => {
  const { x0, x1, y } = PLATE;
  return (
    <g>
      <ellipse cx={(x0 + x1) / 2} cy={y + 30} rx={(x1 - x0) / 2 + 80} ry={26} fill="#05070E" opacity={0.6} style={{ filter: "blur(8px)" }} />
      <rect x={x0 - 14} y={y + 8} width={x1 - x0 + 28} height={26} rx={4} fill="#20263A" />
      <g transform={`translate(0 ${sink})`}>
        <rect x={x0} y={y} width={x1 - x0} height={20} rx={3} fill="#5A6278" />
        <rect x={x0} y={y} width={x1 - x0} height={5} rx={2} fill="#9AA4BC" />
        {Array.from({ length: Math.floor((x1 - x0) / 40) }, (_, i) => (
          <path key={i} d={`M ${x0 + i * 40} ${y + 20} l 20 0 l 16 -14 l -20 0 Z`} fill="#E8B830" opacity={0.85} />
        ))}
      </g>
    </g>
  );
};

/** the tall LED weight display on its post */
export const WeightDisplay: React.FC<{ value: number; hot: number; t: number }> = ({ value, hot, t }) => {
  const { x, y, w, h } = DISPLAY;
  const txt = value < 0.05 ? "0.0" : value >= 100 ? value.toFixed(0) : value.toFixed(1);
  return (
    <g>
      <rect x={x + w / 2 - 10} y={y + h} width={20} height={PLATE.y + 30 - y - h} fill="#141A2C" />
      <rect x={x - 12} y={y - 12} width={w + 24} height={h + 24} rx={14} fill="#1A2034" />
      <rect x={x} y={y} width={w} height={h} rx={8} fill="#0A0606" />
      <text x={x + 22} y={y + 34} fontFamily={FONT} fontWeight={900} fontSize={22} letterSpacing={3} fill="#FF8A4A" opacity={0.7}>GROSS WEIGHT</text>
      <text x={x + w - 64} y={y + h - 34} textAnchor="end" fontFamily="'Courier New', monospace" fontWeight={900} fontSize={96} fill={hot > 0.5 ? "#FFC27A" : "#FF7A3A"} style={{ fontVariantNumeric: "tabular-nums" }}>{txt}</text>
      <text x={x + w - 22} y={y + h - 34} textAnchor="end" fontFamily={FONT} fontWeight={900} fontSize={46} fill="#FF7A3A">t</text>
      <rect x={x} y={y} width={w} height={h} rx={8} fill="#FF7A3A" opacity={0.06 + 0.12 * hot + 0.02 * Math.sin(t * 0.3)} />
      <ellipse cx={x + w / 2} cy={y + h / 2} rx={w * 0.7} ry={h * 0.8} fill="#FF7A3A" opacity={0.1 + 0.2 * hot} style={{ filter: "blur(30px)" }} />
    </g>
  );
};

/** one wooden shipping crate, front face centred at (x, bottom y); `s` size multiplier */
export const Crate: React.FC<{ x: number; y: number; s?: number; shade?: number; label?: boolean }> = ({ x, y, s = 1, shade = 0, label = false }) => {
  const w = CRATE * s, d = 9 * s;
  const face = shade > 0 ? "#9A6A3A" : "#C08A4E";
  return (
    <g transform={`translate(${x - w / 2} ${y - w})`}>
      <path d={`M 0 0 L ${d} ${-d * 0.7} L ${w + d} ${-d * 0.7} L ${w} 0 Z`} fill="#D8A468" />
      <path d={`M ${w} 0 L ${w + d} ${-d * 0.7} L ${w + d} ${w - d * 0.7} L ${w} ${w} Z`} fill="#7A522A" />
      <rect width={w} height={w} fill={face} />
      <rect width={w} height={w} fill="none" stroke="#7A522A" strokeWidth={2.4 * s} />
      <path d={`M ${2 * s} ${2 * s} L ${w - 2 * s} ${w - 2 * s}`} stroke="#8A5E30" strokeWidth={2.4 * s} />
      {label ? <rect x={w * 0.2} y={w * 0.3} width={w * 0.6} height={w * 0.26} fill="#F4F0E6" /> : null}
    </g>
  );
};

/** the conveyor loader from the crate block up to the jet's nose sill */
export const BeltLoader: React.FC<{ run: number; t: number }> = ({ run, t }) => {
  const { a, b } = BELT;
  const ang = Math.atan2(b.y - a.y, b.x - a.x);
  const len = Math.hypot(b.x - a.x, b.y - a.y);
  return (
    <g>
      {[0.15, 0.5, 0.85].map((k) => {
        const p = { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k };
        return <rect key={k} x={p.x - 6} y={p.y + 10} width={12} height={PLATE.y + 20 - p.y} fill="#2A3048" />;
      })}
      <g transform={`translate(${a.x} ${a.y}) rotate(${(ang * 180) / Math.PI})`}>
        <rect x={0} y={0} width={len} height={18} rx={6} fill="#1A1E2C" />
        {Array.from({ length: Math.floor(len / 24) }, (_, i) => (
          <rect key={i} x={((i * 24 + run * t * 3) % len)} y={3} width={8} height={12} rx={2} fill="#3A4258" />
        ))}
        <rect x={0} y={-8} width={len} height={6} rx={3} fill="#E8B830" />
      </g>
      {/* the loader's tug at the foot */}
      <rect x={a.x - 120} y={PLATE.y - 40} width={130} height={56} rx={10} fill="#E8B830" />
      <rect x={a.x - 100} y={PLATE.y - 34} width={40} height={24} rx={4} fill="#7FB8E0" opacity={0.8} />
      <circle cx={a.x - 92} cy={PLATE.y + 18} r={14} fill="#14151C" />
      <circle cx={a.x - 10} cy={PLATE.y + 18} r={14} fill="#14151C" />
      <circle cx={a.x - 40} cy={PLATE.y - 50} r={6} fill="#FFB030" opacity={0.5 + 0.5 * Math.max(0, Math.sin(t * 0.25))} />
    </g>
  );
};

/** a generic cargo jumbo jet seen from the side, facing left; `nose` 0..1 swings the nose door up; local origin =
 *  nose tip on the fuselage centre line. Plain white, grey belly, no livery. */
export const CargoJet: React.FC<{ x: number; y: number; s: number; nose?: number; t: number; lights?: number; inside?: number; id: string }> = ({ x, y, s, nose = 0, t, lights = 1, inside = 0, id }) => {
  const R = 96;
  const beacon = Math.max(0, Math.sin(t * 0.18)) ** 6;
  const body = `M 40 ${-R} L 1180 ${-R} C 1320 ${-R} 1420 ${-R - 60} 1500 ${-R - 70} L 1500 ${-R + 10} C 1420 ${-10} 1300 ${R} 1160 ${R} L 60 ${R} Z`;
  const cone = `M 170 ${-R} L 40 ${-R} C 0 ${-R} -6 ${-30} -4 0 C -2 ${40} 20 ${R} 60 ${R} L 170 ${R} Z`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <linearGradient id={`cj-b-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F4F6FA" />
          <stop offset="0.55" stopColor="#D6DAE4" />
          <stop offset="0.62" stopColor="#9AA2B4" />
          <stop offset="1" stopColor="#6A7286" />
        </linearGradient>
      </defs>
      <ellipse cx={720} cy={R + 140} rx={820} ry={24} fill="#04060C" opacity={0.55} style={{ filter: "blur(10px)" }} />
      {/* far wing + engine (behind the body) */}
      <path d="M 620 20 L 760 20 L 1000 -60 L 960 -64 Z" fill="#8A92A6" />
      {/* landing gear */}
      {[110, 640, 720, 800].map((gx) => (
        <g key={gx}>
          <rect x={gx - 5} y={R - 10} width={10} height={110} fill="#2A2E3A" />
          <circle cx={gx - 18} cy={R + 112} r={24} fill="#14151C" />
          <circle cx={gx + 18} cy={R + 112} r={24} fill="#14151C" />
        </g>
      ))}
      {/* tail fin + stabiliser */}
      <path d={`M 1260 ${-R - 30} L 1400 ${-R - 330} L 1480 ${-R - 330} L 1500 ${-R - 60} Z`} fill="#E6EAF2" />
      <path d={`M 1340 ${-R - 40} L 1520 ${-R - 110} L 1540 ${-R - 90} L 1420 ${-R - 20} Z`} fill="#C8CEDA" />
      {/* the body */}
      <path d={body} fill={`url(#cj-b-${id})`} />
      {/* the hump (upper deck) */}
      <path d={`M 120 ${-R + 2} C 160 ${-R - 70} 240 ${-R - 78} 380 ${-R - 70} C 470 ${-R - 66} 560 ${-R - 40} 640 ${-R + 2} Z`} fill="#F4F6FA" />
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={230 + i * 46} y={-R - 50} width={18} height={14} rx={6} fill="#3A4660" />)}
      <path d={`M 150 ${-R - 34} L 196 ${-R - 54} L 220 ${-R - 50} L 186 ${-R - 30} Z`} fill="#2A3450" />
      {/* the hold, lit, behind the open nose */}
      {inside > 0.01 ? (
        <g opacity={inside}>
          <ellipse cx={170} cy={0} rx={30} ry={R - 6} fill="#FFD9A0" />
          <ellipse cx={176} cy={0} rx={22} ry={R - 16} fill="#FFF0D0" />
          <ellipse cx={120} cy={0} rx={90} ry={R} fill="#FFD9A0" opacity={0.2} style={{ filter: "blur(16px)" }} />
        </g>
      ) : null}
      {/* the nose door, hinged at its top-rear */}
      <g transform={`rotate(${78 * nose} 170 ${-R})`}>
        <path d={cone} fill={`url(#cj-b-${id})`} />
        <path d={`M 168 ${-R} L 168 ${R}`} stroke="#AAB2C4" strokeWidth={3} />
      </g>
      {/* near wing + engines */}
      <path d="M 560 30 L 820 30 L 1080 230 L 1010 236 Z" fill="#B8C0D0" />
      <path d="M 560 30 L 820 30 L 840 46 L 590 46 Z" fill="#8A92A6" />
      {[{ x: 640, y: 106 }, { x: 860, y: 196 }].map((e, i) => (
        <g key={i}>
          <rect x={e.x - 10} y={e.y - 30} width={20} height={30} fill="#9AA2B4" />
          <rect x={e.x - 90} y={e.y} width={190} height={62} rx={30} fill="#D6DAE4" />
          <ellipse cx={e.x - 90} cy={e.y + 31} rx={12} ry={30} fill="#3A4258" />
          <rect x={e.x + 40} y={e.y + 10} width={60} height={42} rx={20} fill="#9AA2B4" />
        </g>
      ))}
      {/* belly line, nav + beacon */}
      <path d={`M 60 ${R - 30} L 1160 ${R - 30}`} stroke="#7A8296" strokeWidth={2} opacity={0.6} />
      <circle cx={700} cy={-R - 4} r={7} fill="#FF3A3A" opacity={0.3 + 0.7 * beacon * lights} />
      <circle cx={700} cy={-R - 4} r={30} fill="#FF3A3A" opacity={0.3 * beacon * lights} style={{ filter: "blur(8px)" }} />
      <circle cx={1060} cy={236} r={6} fill="#4AFF7A" opacity={lights} />
      <circle cx={1500} cy={-R - 40} r={5} fill="#FFFFFF" opacity={lights * (0.5 + 0.5 * Math.max(0, Math.sin(t * 0.3 + 1)) ** 8)} />
      {/* rim light from the floodlights */}
      <path d={body} fill="none" stroke={rgba("#FFD9A0", 0.5)} strokeWidth={3} />
    </g>
  );
};
