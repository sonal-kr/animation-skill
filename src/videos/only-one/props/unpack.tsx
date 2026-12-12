/**
 * S50 set: the customer fab's receiving bay. A long glass wall looks into the bright clean room where the machine is
 * rebuilt; a DAY board with six month chips hangs above the glass; the bay floor in front is a mess of opened
 * crates, foam and bubble wrap. Plus the tiny clean-room engineers (time-lapse crew) and her instruction booklet.
 */
import React from "react";
import { rand, rgba } from "../../../components/hybrid-kit";
import { FONT } from "./cine";

export type Pt = { x: number; y: number };
export const GLASS = { x0: 90, x1: 1830, y0: 150, y1: 720 };
export const CR_FLOOR = 660; // the clean-room floor line seen through the glass
export const BAY_FLOOR = 800;

export const BayBack: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <defs>
      <linearGradient id="ub-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#1A2236" />
        <stop offset="1" stopColor="#252E46" />
      </linearGradient>
      <linearGradient id="ub-cr" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#F2F4FA" />
        <stop offset="0.55" stopColor="#E2E8F2" />
        <stop offset="1" stopColor="#C8D2E2" />
      </linearGradient>
      <linearGradient id="ub-floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3A4660" />
        <stop offset="1" stopColor="#1A2032" />
      </linearGradient>
    </defs>
    <rect x={-600} y={-400} width={3200} height={1300} fill="url(#ub-wall)" />
    {/* through the glass: the clean room */}
    <rect x={GLASS.x0} y={GLASS.y0} width={GLASS.x1 - GLASS.x0} height={GLASS.y1 - GLASS.y0} fill="url(#ub-cr)" />
    {/* ceiling filter grid + light panels */}
    {Array.from({ length: 12 }, (_, i) => (
      <rect key={i} x={GLASS.x0 + 30 + i * 145} y={GLASS.y0 + 14} width={110} height={18} rx={4} fill="#FFFFFF" />
    ))}
    {Array.from({ length: 12 }, (_, i) => (
      <path key={i} d={`M ${GLASS.x0 + 85 + i * 145} ${GLASS.y0 + 32} L ${GLASS.x0 + 30 + i * 145} ${CR_FLOOR} L ${GLASS.x0 + 140 + i * 145} ${CR_FLOOR} Z`} fill="#FFFFFF" opacity={0.18} />
    ))}
    <rect x={GLASS.x0} y={CR_FLOOR} width={GLASS.x1 - GLASS.x0} height={GLASS.y1 - CR_FLOOR} fill="#B8C4D8" />
    {Array.from({ length: 18 }, (_, i) => (
      <line key={i} x1={GLASS.x0 + i * 100} y1={CR_FLOOR} x2={GLASS.x0 + i * 100 - 40} y2={GLASS.y1} stroke="#A4B0C6" strokeWidth={2} />
    ))}
    {/* the bay floor */}
    <rect x={-600} y={GLASS.y1 + 40} width={3200} height={800} fill="url(#ub-floor)" />
    <rect x={-600} y={GLASS.y1} width={3200} height={40} fill="#2E3850" />
    <path d={`M -600 ${BAY_FLOOR + 30} L 2600 ${BAY_FLOOR + 30}`} stroke="#E8B830" strokeWidth={8} strokeDasharray="60 30" opacity={0.6} />
    {/* work lamps */}
    {[300, 1620].map((x, i) => (
      <g key={i}>
        <ellipse cx={x} cy={GLASS.y1 + 160} rx={380} ry={60} fill="#FFD9A0" opacity={0.08 + 0.01 * Math.sin(t * 0.2 + i)} style={{ filter: "blur(18px)" }} />
      </g>
    ))}
  </g>
);

/** the glass sheet over the clean room: tint, diagonal reflections, mullions, sill */
export const BayGlass: React.FC = () => (
  <g>
    <rect x={GLASS.x0} y={GLASS.y0} width={GLASS.x1 - GLASS.x0} height={GLASS.y1 - GLASS.y0} fill="#6A86B8" opacity={0.12} />
    {[0, 1, 2, 3].map((i) => (
      <path key={i} d={`M ${GLASS.x0 + 160 + i * 430} ${GLASS.y0} l 120 0 l -260 ${GLASS.y1 - GLASS.y0} l -120 0 Z`} fill="#FFFFFF" opacity={0.06} />
    ))}
    {[GLASS.x0, 525, 960, 1395, GLASS.x1].map((x) => <rect key={x} x={x - 10} y={GLASS.y0 - 10} width={20} height={GLASS.y1 - GLASS.y0 + 20} fill="#2A3450" />)}
    <rect x={GLASS.x0 - 10} y={GLASS.y0 - 16} width={GLASS.x1 - GLASS.x0 + 20} height={18} fill="#2A3450" />
    <rect x={GLASS.x0 - 20} y={GLASS.y1} width={GLASS.x1 - GLASS.x0 + 40} height={20} rx={4} fill="#3A4664" />
  </g>
);

/** DAY counter + six month chips above the glass */
export const DayBoard: React.FC<{ x: number; y: number; day: number; months: number; hot: number }> = ({ x, y, day, months, hot }) => {
  const W = 640, H = 100;
  return (
    <g transform={`translate(${x - W / 2} ${y})`}>
      <rect x={-8} y={-8} width={W + 16} height={H + 16} rx={14} fill="#0E1422" />
      <rect width={W} height={H} rx={10} fill="#06080E" />
      <text x={24} y={40} fontFamily={FONT} fontWeight={900} fontSize={22} letterSpacing={3} fill="#7FB8E0">DAY ON SITE</text>
      <text x={24} y={84} fontFamily="'Courier New', monospace" fontWeight={900} fontSize={46} fill="#BFE8FF" style={{ fontVariantNumeric: "tabular-nums" }}>{String(Math.round(day)).padStart(3, "0")}</text>
      {Array.from({ length: 6 }, (_, i) => {
        const on = months > i;
        return (
          <g key={i} transform={`translate(${250 + i * 64} 22)`}>
            <rect width={54} height={56} rx={8} fill={on ? (hot > 0.5 && i === 5 ? "#FFE08A" : "#5BE0FF") : "#1A2234"} />
            <text x={27} y={38} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={26} fill={on ? "#06080E" : "#3A4660"}>{["M1", "M2", "M3", "M4", "M5", "M6"][i]}</text>
          </g>
        );
      })}
    </g>
  );
};

/** a tiny engineer in a white clean-room suit (h ≈ height in px), facing ±1, with a little working arm */
export const MiniEngineer: React.FC<{ x: number; y: number; h: number; face: number; arm: number; tone?: number }> = ({ x, y, h, face, arm, tone = 0 }) => {
  const s = h / 60;
  const suit = tone ? "#DDE4F0" : "#F4F6FB";
  return (
    <g transform={`translate(${x} ${y}) scale(${s * face} ${s})`}>
      <ellipse cx={0} cy={0} rx={14} ry={3} fill="#7A86A8" opacity={0.4} />
      <rect x={-7} y={-26} width={6} height={26} rx={3} fill={suit} />
      <rect x={1} y={-26} width={6} height={26} rx={3} fill={tone ? "#C8D0E0" : "#E4E8F2"} />
      <rect x={-10} y={-48} width={20} height={26} rx={9} fill={suit} />
      <g transform={`rotate(${-30 - 60 * arm} 6 -44)`}>
        <rect x={4} y={-46} width={5} height={20} rx={2.5} fill={suit} />
      </g>
      <circle cx={0} cy={-55} r={8} fill={suit} />
      <rect x={1} y={-58} width={7} height={5} rx={2} fill="#3A4A6A" />
    </g>
  );
};

/** an opened crate seen ¾ (front face centred at x, bottom y) with its lid leaning, foam and wrap spilling */
export const OpenCrate: React.FC<{ x: number; y: number; w: number; h: number; lid?: number; seed: string }> = ({ x, y, w, h, lid = 1, seed }) => {
  const d = w * 0.22;
  return (
    <g transform={`translate(${x - w / 2} ${y - h})`}>
      <ellipse cx={w / 2 + d / 2} cy={h + 6} rx={w * 0.7} ry={12} fill="#06080E" opacity={0.5} style={{ filter: "blur(6px)" }} />
      <path d={`M 0 0 L ${d} ${-d * 0.6} L ${w + d} ${-d * 0.6} L ${w} 0 Z`} fill="#4A3218" />
      {/* foam peeking out */}
      {Array.from({ length: 4 }, (_, i) => (
        <ellipse key={i} cx={w * (0.2 + 0.2 * i) + d / 2} cy={-d * 0.25} rx={w * 0.12} ry={10} fill={i % 2 ? "#E8ECF4" : "#D4F0FF"} opacity={0.9} />
      ))}
      <path d={`M ${w} 0 L ${w + d} ${-d * 0.6} L ${w + d} ${h - d * 0.6} L ${w} ${h} Z`} fill="#7A522A" />
      <rect width={w} height={h} fill="#B88248" />
      {Array.from({ length: Math.max(2, Math.round(h / 34)) }, (_, i) => (
        <line key={i} x1={0} y1={(i + 1) * (h / (Math.round(h / 34) + 1))} x2={w} y2={(i + 1) * (h / (Math.round(h / 34) + 1))} stroke="#8A5E30" strokeWidth={3} />
      ))}
      <rect width={w} height={h} fill="none" stroke="#6A4420" strokeWidth={5} />
      <rect x={w * 0.12} y={h * 0.18} width={w * 0.34} height={h * 0.22} fill="#F4F0E6" opacity={0.9} />
      <text x={w * 0.29} y={h * 0.18 + h * 0.15} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={Math.max(9, h * 0.1)} fill="#3A2A18">{`${Math.floor(rand(seed) * 240) + 1}/250`}</text>
      {lid ? <rect x={w + d + 6} y={-h * 0.3} width={w * 0.5} height={h * 1.3} rx={3} fill="#C89458" transform={`rotate(14 ${w + d + 6} ${h})`} /> : null}
    </g>
  );
};

/** a draped bubble-wrap sheet: translucent with a bubble pattern */
export const BubbleWrap: React.FC<{ d: string; id: string; o?: number }> = ({ d, id, o = 1 }) => (
  <g opacity={o}>
    <defs>
      <pattern id={`bw-${id}`} width={22} height={19} patternUnits="userSpaceOnUse">
        <circle cx={6} cy={6} r={5} fill="#FFFFFF" opacity={0.35} />
        <circle cx={17} cy={15.5} r={5} fill="#FFFFFF" opacity={0.35} />
        <circle cx={4.5} cy={4.5} r={1.6} fill="#FFFFFF" opacity={0.8} />
        <circle cx={15.5} cy={14} r={1.6} fill="#FFFFFF" opacity={0.8} />
      </pattern>
    </defs>
    <path d={d} fill="#BFE0FF" opacity={0.28} />
    <path d={d} fill={`url(#bw-${id})`} />
    <path d={d} fill="none" stroke={rgba("#E6F4FF", 0.6)} strokeWidth={3} />
  </g>
);

/** her tiny instruction booklet, centred at (x, y), `w` wide, slight tilt */
export const Booklet: React.FC<{ x: number; y: number; w: number; rot: number; glow?: number }> = ({ x, y, w, rot, glow = 0 }) => {
  const W = 64, H = 84, s = w / W;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s}) translate(${-W / 2} ${-H / 2})`}>
      {glow > 0.01 ? <rect x={-12} y={-12} width={W + 24} height={H + 24} rx={12} fill="#FFFFFF" opacity={0.3 * glow} style={{ filter: "blur(8px)" }} /> : null}
      <rect x={3} y={4} width={W} height={H} rx={3} fill="#0A0E1A" opacity={0.35} />
      <rect width={W} height={H} rx={3} fill="#F4F6FA" />
      <rect width={7} height={H} rx={2} fill="#B46BFF" />
      <text x={W / 2 + 3} y={18} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={7.5} letterSpacing={0.6} fill="#1E2438">INSTRUCTIONS</text>
      {/* the machine, as a little line drawing */}
      <g transform="translate(14 32)">
        <rect x={0} y={8} width={12} height={20} rx={2} fill="none" stroke="#5A6280" strokeWidth={1.6} />
        <rect x={12} y={0} width={26} height={28} rx={2} fill="none" stroke="#5A6280" strokeWidth={1.6} />
        <rect x={38} y={4} width={8} height={24} rx={2} fill="none" stroke="#5A6280" strokeWidth={1.6} />
        <path d="M 16 12 l 5 -6 l 5 6 l 5 -6 l 5 6" fill="none" stroke="#B46BFF" strokeWidth={1.4} />
      </g>
      <text x={W / 2 + 3} y={76} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={6} fill="#8A92A8">step 1 of …</text>
    </g>
  );
};
