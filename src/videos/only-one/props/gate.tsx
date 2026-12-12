/**
 * S52 set: a port's export gate on a rainy night. Overcast teal sky, container cranes with red lights far away, a
 * wet road, a tall chain-link fence with a heavy steel sliding gate, a red stop lamp, a floodlight; the chain and
 * padlock on the gate's latch post; rain. Plus her empty paper shopping bag.
 */
import React from "react";
import { rand, rgba } from "../../../components/hybrid-kit";
import { FONT } from "./cine";

export const ROAD_Y = 800;
export const GATE = { x0: 1200, x1: 1700, top: 300 };
export const LOCK = { x: 1222, y: 560 };

export const PortNight: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <defs>
      <linearGradient id="pn-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#06121A" />
        <stop offset="0.7" stopColor="#123038" />
        <stop offset="1" stopColor="#1E4048" />
      </linearGradient>
      <linearGradient id="pn-road" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#1A242C" />
        <stop offset="1" stopColor="#070B10" />
      </linearGradient>
    </defs>
    <rect x={-800} y={-600} width={3600} height={ROAD_Y + 600} fill="url(#pn-sky)" />
    {/* low cloud */}
    {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={-200 + i * 700} cy={60 + (i % 2) * 50} rx={600} ry={80} fill="#1E3A44" opacity={0.5} style={{ filter: "blur(20px)" }} />)}
    {/* container cranes, far */}
    {[180, 620, 2200].map((x, i) => (
      <g key={i} transform={`translate(${x} ${ROAD_Y - 130}) scale(${0.9 - i * 0.1})`} opacity={0.8}>
        <path d="M -60 0 L -50 -300 L -40 0 Z M 60 0 L 70 -300 L 80 0 Z" fill="#0E2028" />
        <rect x={-120} y={-320} width={360} height={22} fill="#0E2028" />
        <rect x={-60} y={-360} width={140} height={40} fill="#0E2028" />
        <circle cx={230} cy={-322} r={5} fill="#FF3A3A" opacity={0.4 + 0.6 * Math.max(0, Math.sin(t * 0.1 + i * 2))} />
        <circle cx={10} cy={-364} r={5} fill="#FF3A3A" opacity={0.4 + 0.6 * Math.max(0, Math.sin(t * 0.1 + i * 2 + 1))} />
      </g>
    ))}
    {/* stacked containers behind the fence */}
    {Array.from({ length: 14 }, (_, i) => (
      <rect key={i} x={-300 + i * 190} y={ROAD_Y - 130 - (i % 3) * 46} width={180} height={46 + (i % 3) * 46} fill={["#2A3E46", "#3A2A2E", "#24343C"][i % 3]} opacity={0.7} />
    ))}
    {/* road */}
    <rect x={-800} y={ROAD_Y - 10} width={3600} height={900} fill="url(#pn-road)" />
    <path d={`M -800 ${ROAD_Y + 150} L 2800 ${ROAD_Y + 150}`} stroke="#E8E2C8" strokeWidth={8} strokeDasharray="90 70" opacity={0.25} />
    {/* stop line before the gate */}
    <rect x={GATE.x0 - 60} y={ROAD_Y - 8} width={24} height={260} fill="#E8E2C8" opacity={0.35} transform={`skewX(-30)`} />
  </g>
);

/** the floodlight on its pole, the cone through the rain */
export const PortLight: React.FC<{ x: number; t: number }> = ({ x, t }) => (
  <g>
    <path d={`M ${x - 30} 130 L ${x + 30} 130 L ${x + 420} ${ROAD_Y + 40} L ${x - 300} ${ROAD_Y + 40} Z`} fill="#CFF2FF" opacity={0.07 + 0.01 * Math.sin(t * 0.3)} />
    <rect x={x - 5} y={120} width={10} height={ROAD_Y - 120} fill="#0A161C" />
    <rect x={x - 40} y={110} width={80} height={20} rx={5} fill="#16262E" />
    <ellipse cx={x} cy={128} rx={60} ry={14} fill="#E6FAFF" opacity={0.6} style={{ filter: "blur(6px)" }} />
    <rect x={x - 24} y={ROAD_Y + 20} width={48} height={360} fill="#CFF2FF" opacity={0.08} style={{ filter: "blur(10px)" }} />
  </g>
);

/** chain-link fence + the steel sliding gate between its posts; `lamp` 0..1 red stop lamp */
export const FenceGate: React.FC<{ lamp: number; t: number }> = ({ lamp, t }) => {
  const { x0, x1, top } = GATE;
  const fence = (a: number, b: number, key: string) => (
    <g key={key}>
      <defs>
        <pattern id={`fz-${key}`} width={26} height={26} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width={26} height={26} fill="none" stroke="#6A8A94" strokeWidth={1.6} opacity={0.55} />
        </pattern>
      </defs>
      <rect x={a} y={top + 40} width={b - a} height={ROAD_Y - top - 40} fill={`url(#fz-${key})`} />
      <rect x={a} y={top + 36} width={b - a} height={6} fill="#4A6670" />
      {/* barbed wire coil */}
      {Array.from({ length: Math.floor((b - a) / 30) }, (_, i) => (
        <ellipse key={i} cx={a + 15 + i * 30} cy={top + 22} rx={18} ry={14} fill="none" stroke="#7A949C" strokeWidth={2} opacity={0.7} />
      ))}
      {Array.from({ length: Math.floor((b - a) / 160) + 1 }, (_, i) => <rect key={i} x={a + i * 160 - 4} y={top + 10} width={8} height={ROAD_Y - top - 10} fill="#3A5058" />)}
    </g>
  );
  return (
    <g>
      {fence(-800, x0 - 30, "l")}
      {fence(x1 + 30, 2800, "r")}
      {/* posts */}
      {[x0 - 20, x1 + 20].map((x) => <rect key={x} x={x - 20} y={top - 30} width={40} height={ROAD_Y - top + 30} rx={4} fill="#2E4048" />)}
      {[x0 - 20, x1 + 20].map((x) => <rect key={`h${x}`} x={x - 20} y={top - 30} width={12} height={ROAD_Y - top + 30} fill="#4A626A" />)}
      {/* the gate: frame, bars, diagonal brace, hazard band */}
      <rect x={x0} y={top} width={x1 - x0} height={ROAD_Y - top - 20} fill="none" stroke="#5A7680" strokeWidth={14} />
      {Array.from({ length: 13 }, (_, i) => <rect key={i} x={x0 + 20 + i * 36} y={top} width={8} height={ROAD_Y - top - 20} fill="#4A6670" />)}
      <path d={`M ${x0} ${ROAD_Y - 20} L ${x1} ${top}`} stroke="#5A7680" strokeWidth={12} />
      <g>
        <rect x={x0} y={top + 210} width={x1 - x0} height={46} fill="#E8B830" />
        {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${x0 + i * 40} ${top + 256} l 24 0 l 26 -46 l -24 0 Z`} fill="#1A1A1A" />)}
      </g>
      {/* the sign */}
      <rect x={x0 + 120} y={top + 270} width={260} height={74} rx={8} fill="#F4F2EA" />
      <circle cx={x0 + 160} cy={top + 307} r={24} fill="#D8261E" />
      <rect x={x0 + 144} y={top + 302} width={32} height={10} rx={3} fill="#FFFFFF" />
      <text x={x0 + 196} y={top + 300} fontFamily={FONT} fontWeight={900} fontSize={22} fill="#1A1A1A">EXPORT</text>
      <text x={x0 + 196} y={top + 328} fontFamily={FONT} fontWeight={900} fontSize={22} fill="#1A1A1A">CONTROL</text>
      {/* stop lamp on the far post */}
      <rect x={x1 + 2} y={top - 110} width={36} height={80} rx={8} fill="#141C20" />
      <circle cx={x1 + 20} cy={top - 88} r={12} fill={lamp > 0.5 ? "#FF2A3A" : "#4A1A1E"} />
      <circle cx={x1 + 20} cy={top - 52} r={12} fill="#1A2A1E" />
      {lamp > 0.5 ? <circle cx={x1 + 20} cy={top - 88} r={46} fill="#FF2A3A" opacity={0.3 + 0.1 * Math.sin(t * 0.4)} style={{ filter: "blur(10px)" }} /> : null}
      {/* puddle reflection of the lamp */}
      <rect x={x1 + 4} y={ROAD_Y + 20} width={32} height={200} fill="#FF2A3A" opacity={0.12 * lamp} style={{ filter: "blur(8px)" }} />
    </g>
  );
};

/** the chain round the latch post + the padlock; `shut` 0 (shackle up, open) → 1 (snapped) */
export const ChainLock: React.FC<{ shut: number; wrap: number; glint: number }> = ({ shut, wrap, glint }) => {
  const { x, y } = LOCK;
  // the chain: two wraps of small links round the post and the gate's end bar, laid link by link
  const N = 26;
  const links = Math.round(N * wrap);
  const up = 22 * (1 - Math.min(1, shut));
  return (
    <g>
      {Array.from({ length: links }, (_, i) => {
        const a = (i / 13) * Math.PI * 2 + Math.PI / 2;
        const cx = x + 6 + Math.cos(a) * 46, cy = y - 34 + Math.sin(a) * 9 + Math.floor(i / 13) * 14;
        const front = Math.sin(a) > 0;
        return <ellipse key={i} cx={cx} cy={cy} rx={7} ry={4.5} fill="none" stroke={front ? "#D8E0E6" : "#7A8890"} strokeWidth={3.4} transform={`rotate(${i % 2 ? 0 : 90} ${cx} ${cy})`} />;
      })}
      {wrap > 0.3 ? (
        <g opacity={Math.min(1, (wrap - 0.3) * 3)}>
          {/* shackle */}
          <path d={`M ${x - 18} ${y - up} L ${x - 18} ${y - 26 - up} C ${x - 18} ${y - 50 - up} ${x + 18} ${y - 50 - up} ${x + 18} ${y - 26 - up} L ${x + 18} ${y - 10}`} fill="none" stroke="#C8D2D8" strokeWidth={9} strokeLinecap="round" />
          {/* body */}
          <rect x={x - 32} y={y - 6} width={64} height={64} rx={10} fill="#B8862E" />
          <rect x={x - 32} y={y - 6} width={64} height={18} rx={8} fill="#E8B84E" />
          <rect x={x - 32} y={y + 40} width={64} height={18} rx={8} fill="#7A521A" />
          <circle cx={x} cy={y + 30} r={7} fill="#3A2408" />
          <rect x={x - 2.5} y={y + 30} width={5} height={14} fill="#3A2408" />
          {glint > 0.01 ? <circle cx={x - 14} cy={y + 4} r={26 * glint} fill="#FFFFFF" opacity={0.6 * glint} style={{ filter: "blur(4px)" }} /> : null}
        </g>
      ) : null}
    </g>
  );
};

/** rain streaks over a box; `near` = bigger, faster, brighter */
export const Rain: React.FC<{ t: number; seed: string; n: number; near?: boolean; area: { x: number; y: number; w: number; h: number } }> = ({ t, seed, n, near = false, area }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const v = (near ? 34 : 18) * rand(`${seed}v${i}`, 0.8, 1.2);
      const len = near ? 60 : 30;
      const x = area.x + ((rand(`${seed}x${i}`) * area.w + t * v * 0.25) % area.w);
      const y = area.y + ((rand(`${seed}y${i}`) * area.h + t * v) % area.h);
      return <line key={i} x1={x} y1={y} x2={x - len * 0.25} y2={y + len} stroke="#CFEFFF" strokeWidth={near ? 2.4 : 1.4} opacity={near ? 0.35 : 0.25} strokeLinecap="round" />;
    })}
  </g>
);

/** her empty paper shopping bag hanging from (x, y) by its handles; `sway` degrees */
export const ShoppingBag: React.FC<{ x: number; y: number; sway: number; s?: number }> = ({ x, y, sway, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${sway}) scale(${s})`}>
    <path d="M -22 40 C -22 6 22 6 22 40" fill="none" stroke="#C49A62" strokeWidth={5} />
    <path d="M -54 38 L 54 38 L 60 176 C 30 182 -30 182 -60 176 Z" fill="#D8B07A" />
    <path d="M -54 38 L -40 38 L -46 178 L -60 176 Z" fill="#B88E58" />
    <path d="M -54 38 L 54 38 L 46 54 L -46 54 Z" fill="#8A6438" opacity={0.6} />
    {/* crumples: it's empty, the sides cave in */}
    <path d="M -10 70 L 6 120 L -4 170 M 26 64 L 18 132" stroke="#B88E58" strokeWidth={3} fill="none" opacity={0.7} />
    <path d="M -54 38 L 54 38 L 60 176 C 30 182 -30 182 -60 176 Z" fill="none" stroke={rgba("#FFE6C0", 0.4)} strokeWidth={3} />
  </g>
);
