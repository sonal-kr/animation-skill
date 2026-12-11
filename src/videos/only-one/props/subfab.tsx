/**
 * Part 7 (real scale) props: a section cut through the clean-room floor into the sub-fab below it, where the
 * machine's CO₂ laser line lives (seed + four amplifiers, the S20 imagination hall now seen for real), the beam
 * riser climbing through the slab into the machine's red conduit, and the supplier tags (company + flag + town).
 * World coordinates = the clean room's (S22): the fab floor's front edge is cut at CUT_Y.
 */
import React from "react";
import { mix, rgba } from "../../../components/hybrid-kit";
import { FONT, SVG } from "./cine";
import { LASER, STEEL } from "./vessel";

export const CUT_Y = 1100;
export const SLAB_BOT = 1180;
export const SUB_FLOOR = 1610;
export const BEAM_Y = 1470;
export const RISER_X = 480;
export const SEED = { x: 1880, w: 150, h: 150 };
/** amplifiers, right (first) → left (last, biggest) */
export const AMPS = [
  { x: 1640, w: 190, h: 230 },
  { x: 1390, w: 210, h: 260 },
  { x: 1120, w: 240, h: 290 },
  { x: 820, w: 280, h: 330 },
];
/** dashed outline around the whole laser line (Trumpf) and the source vessel (Cymer) */
export const LASER_BOX = { x0: 640, x1: 1985, y0: 1262, y1: 1630 };
export const SOURCE_BOX = { x0: 196, x1: 556, y0: 416, y1: 872 };

const X0 = -500, X1 = 2420;

/** the cut slab + the sub-fab hall behind the laser line. `lit` 0..1 = the hall's work lights. */
export const SubFabSection: React.FC<{ lit: number; id: string }> = ({ lit, id }) => (
  <svg width={1920} height={1080} style={SVG}>
    <defs>
      <pattern id={`${id}-hatch`} width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="18" height="18" fill="#D9DCEA" />
        <rect width="6" height="18" fill="#B4B8CE" />
      </pattern>
      <linearGradient id={`${id}-wall`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={mix("#0E1022", "#1E2240", lit)} />
        <stop offset="1" stopColor={mix("#090A16", "#14172C", lit)} />
      </linearGradient>
      <linearGradient id={`${id}-floor`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={mix("#1A1C30", "#2E3250", lit)} />
        <stop offset="1" stopColor="#07070F" />
      </linearGradient>
    </defs>
    {/* sub-fab hall */}
    <rect x={X0} y={SLAB_BOT} width={X1 - X0} height={SUB_FLOOR - SLAB_BOT} fill={`url(#${id}-wall)`} />
    {Array.from({ length: 20 }, (_, i) => (
      <g key={i}>
        <rect x={X0 + i * 150} y={SLAB_BOT + 70} width={142} height={SUB_FLOOR - SLAB_BOT - 90} fill="#12142A" stroke="#22264A" strokeWidth={3} opacity={0.9} />
        <circle cx={X0 + i * 150 + 22} cy={SLAB_BOT + 92} r={4} fill={i % 3 ? "#5BE0FF" : "#FFC24A"} opacity={0.5 + 0.3 * lit} />
      </g>
    ))}
    {/* cable trays + utility pipes under the slab */}
    {[SLAB_BOT + 14, SLAB_BOT + 40].map((y, k) => (
      <g key={k}>
        <rect x={X0} y={y} width={X1 - X0} height={14} fill={["#2A2E4C", "#232640"][k]} />
        <rect x={X0} y={y} width={X1 - X0} height={3} fill="#5A5F88" opacity={0.6} />
      </g>
    ))}
    {[{ x: 120, c: "#5BE0FF" }, { x: 180, c: "#8FE07A" }, { x: 2060, c: "#FFC24A" }, { x: 2110, c: "#5BE0FF" }].map((p, i) => (
      <g key={i}>
        <rect x={p.x} y={SLAB_BOT} width={22} height={SUB_FLOOR - SLAB_BOT} rx={11} fill="#3A3E5E" />
        <rect x={p.x + 4} y={SLAB_BOT} width={5} height={SUB_FLOOR - SLAB_BOT} fill="#FFFFFF" opacity={0.18} />
        <rect x={p.x - 4} y={SLAB_BOT + 200} width={30} height={14} rx={4} fill={p.c} opacity={0.75} />
      </g>
    ))}
    {/* work lights: soft pools from the ceiling */}
    {[300, 900, 1500, 2100].map((x, i) => (
      <g key={i}>
        <rect x={x - 70} y={SLAB_BOT + 58} width={140} height={10} rx={5} fill={mix("#4A4E70", "#E8F0FF", lit)} />
        <path d={`M ${x - 70} ${SLAB_BOT + 68} L ${x + 70} ${SLAB_BOT + 68} L ${x + 230} ${SUB_FLOOR} L ${x - 230} ${SUB_FLOOR} Z`} fill="#CFE0FF" opacity={0.05 * lit} />
      </g>
    ))}
    {/* floor */}
    <rect x={X0} y={SUB_FLOOR} width={X1 - X0} height={200} fill={`url(#${id}-floor)`} />
    <rect x={X0} y={SUB_FLOOR} width={X1 - X0} height={4} fill="#4A4E78" />
    {/* the cut slab: raised-floor grating on top, concrete waffle below (hatched like every cutaway in the film) */}
    <rect x={X0} y={CUT_Y} width={X1 - X0} height={SLAB_BOT - CUT_Y} fill={`url(#${id}-hatch)`} />
    <rect x={X0} y={CUT_Y} width={X1 - X0} height={22} fill="#EEF0F8" />
    {Array.from({ length: 50 }, (_, i) => <rect key={i} x={X0 + i * 60 + 8} y={CUT_Y + 4} width={44} height={14} rx={3} fill="#C8CCDE" />)}
    {Array.from({ length: 30 }, (_, i) => <rect key={i} x={X0 + i * 100 + 30} y={CUT_Y + 22} width={14} height={30} fill="#A8ACC4" />)}
    <rect x={X0} y={CUT_Y - 2} width={X1 - X0} height={4} fill="#FFFFFF" />
    <rect x={X0} y={SLAB_BOT - 4} width={X1 - X0} height={4} fill="#8A8EAA" />
  </svg>
);

const Cabinet: React.FC<{ x: number; w: number; h: number; flash: number; label: string; id: string }> = ({ x: cx, w, h, flash, label, id }) => {
  const x = cx - w / 2, top = SUB_FLOOR - h;
  return (
    <g>
      <defs>
        <linearGradient id={`sfc-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={STEEL.hi} />
          <stop offset="0.18" stopColor="#5A6088" />
          <stop offset="0.6" stopColor="#343A5E" />
          <stop offset="1" stopColor="#1A1E36" />
        </linearGradient>
      </defs>
      <rect x={x} y={top} width={w} height={h} rx={12} fill={`url(#sfc-${id})`} />
      <rect x={x + 5} y={top + 3} width={w - 10} height={4} rx={2} fill="#C8CCE6" opacity={0.6} />
      {Array.from({ length: 4 }, (_, i) => <rect key={i} x={x + 18} y={top + 20 + i * 11} width={w * 0.32} height={4} rx={2} fill="#0C0E1E" />)}
      <rect x={x + 14} y={BEAM_Y - 46} width={w - 28} height={92} rx={9} fill="#0A0614" stroke="#5A5F88" strokeWidth={3} />
      {Array.from({ length: 4 }, (_, i) => (
        <rect key={i} x={x + 24} y={BEAM_Y - 34 + i * 20} width={w - 48} height={8} rx={4} fill={mix("#4A1A48", "#FF9AD8", flash)} opacity={0.4 + 0.6 * flash} />
      ))}
      <ellipse cx={cx} cy={BEAM_Y} rx={w * 0.7} ry={70} fill="#FF6AB8" opacity={0.18 * flash} style={{ filter: "blur(22px)", mixBlendMode: "screen" }} />
      <rect x={cx - 52} y={SUB_FLOOR - 46} width={104} height={28} rx={7} fill="#0C0D1C" stroke="#4A4F78" strokeWidth={2} />
      <text x={cx} y={SUB_FLOOR - 26} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={17} letterSpacing={2} fill="#E9C4FF">{label}</text>
      <circle cx={x + w - 20} cy={top + 20} r={6} fill={flash > 0.5 ? "#FF6A74" : "#5BE0FF"} />
    </g>
  );
};

/**
 * The laser line (seed at the right, amplifiers growing to the left), the beam tube, the riser up through the slab
 * and an x-ray glow up through the clean-room floor to the machine's conduit. `t` = frame; `hot` 0..1 = how alive
 * the beam is; `xray` 0..1 = the glow through the floor.
 */
export const LaserLine: React.FC<{ t: number; hot: number; xray: number }> = ({ t, hot, xray }) => {
  const flick = 0.82 + 0.18 * ((t % 2) === 0 ? 1 : 0.4);
  const packets = Array.from({ length: 5 }, (_, i) => {
    const period = 70;
    const ph = (((t + i * 14) % period) + period) % period;
    return SEED.x - 70 - ph * ((SEED.x - 70 - RISER_X) / period);
  });
  return (
    <svg width={1920} height={1080} style={SVG}>
      {/* x-ray glow through the clean-room floor, from the slab up into the machine's conduit */}
      {xray > 0.01 ? (
        <g opacity={xray} style={{ mixBlendMode: "screen" }}>
          <line x1={RISER_X} y1={CUT_Y} x2={RISER_X} y2={900} stroke={LASER} strokeWidth={34} strokeOpacity={0.22} style={{ filter: "blur(10px)" }} />
          <line x1={RISER_X} y1={CUT_Y} x2={RISER_X} y2={900} stroke="#FF6A74" strokeWidth={6} strokeDasharray="14 10" strokeDashoffset={t * 2} />
        </g>
      ) : null}
      {/* riser through the slab */}
      <rect x={RISER_X - 20} y={CUT_Y - 6} width={40} height={BEAM_Y - CUT_Y + 40} rx={14} fill="#5A2030" />
      <rect x={RISER_X - 7} y={CUT_Y - 6} width={14} height={BEAM_Y - CUT_Y + 26} rx={7} fill={LASER} opacity={(0.35 + 0.5 * hot) * flick} />
      {/* beam tube */}
      <rect x={RISER_X} y={BEAM_Y - 22} width={SEED.x - 70 - RISER_X} height={44} fill="#9AA2D8" opacity={0.12} />
      <line x1={RISER_X} y1={BEAM_Y - 22} x2={SEED.x - 70} y2={BEAM_Y - 22} stroke="#9AA2D8" strokeWidth={2.5} opacity={0.5} />
      <line x1={RISER_X} y1={BEAM_Y + 22} x2={SEED.x - 70} y2={BEAM_Y + 22} stroke="#9AA2D8" strokeWidth={2.5} opacity={0.35} />
      <path d={`M ${RISER_X - 20} ${BEAM_Y + 22} Q ${RISER_X - 20} ${BEAM_Y - 22} ${RISER_X + 22} ${BEAM_Y - 22}`} fill="none" stroke="#9AA2D8" strokeWidth={2.5} opacity={0.4} />
      {Array.from({ length: 12 }, (_, i) => (
        <g key={i}>
          <rect x={RISER_X + 60 + i * 115} y={BEAM_Y - 28} width={10} height={56} rx={3} fill={STEEL.mid} />
          <rect x={RISER_X + 62 + i * 115} y={BEAM_Y + 28} width={6} height={SUB_FLOOR - BEAM_Y - 28} fill="#14162A" />
        </g>
      ))}
      {/* the beam itself: alive (50,000 pulses a second reads as a flickering continuous line) */}
      <g style={{ mixBlendMode: "screen" }} opacity={hot}>
        <line x1={RISER_X} y1={BEAM_Y} x2={SEED.x - 70} y2={BEAM_Y} stroke={LASER} strokeWidth={26} strokeOpacity={0.2 * flick} style={{ filter: "blur(8px)" }} />
        <line x1={RISER_X} y1={BEAM_Y} x2={SEED.x - 70} y2={BEAM_Y} stroke="#FF5A66" strokeWidth={5} strokeOpacity={0.8 * flick} />
        {packets.map((px, i) => <circle key={i} cx={px} cy={BEAM_Y} r={9} fill="#FFE0E2" opacity={0.8} style={{ filter: "blur(2px)" }} />)}
      </g>
      {/* seed */}
      <rect x={SEED.x - SEED.w / 2} y={SUB_FLOOR - SEED.h} width={SEED.w} height={SEED.h} rx={12} fill={STEEL.mid} />
      <rect x={SEED.x - SEED.w / 2 + 5} y={SUB_FLOOR - SEED.h + 3} width={SEED.w - 10} height={4} rx={2} fill={STEEL.hi} opacity={0.6} />
      <rect x={SEED.x - SEED.w / 2 - 18} y={BEAM_Y - 14} width={22} height={28} rx={5} fill={STEEL.lo} />
      <text x={SEED.x} y={SUB_FLOOR - SEED.h + 50} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={22} letterSpacing={2} fill="#E9C4FF">SEED</text>
      {AMPS.map((a, i) => {
        const flash = hot * (0.55 + 0.45 * Math.abs(Math.sin(t * 0.37 + i * 1.3)));
        return <Cabinet key={i} id={`sf${i}`} x={a.x} w={a.w} h={a.h} flash={flash} label={`AMP ${i + 1}`} />;
      })}
    </svg>
  );
};

/** dashed outline + corner ticks marking a part (supplier highlight) */
export const PartOutline: React.FC<{ box: { x0: number; x1: number; y0: number; y1: number }; p: number; color: string; t: number }> = ({ box, p, color, t }) =>
  p > 0.01 ? (
    <svg width={1920} height={1080} style={SVG} opacity={Math.min(1, p * 1.5)}>
      <rect x={box.x0} y={box.y0} width={box.x1 - box.x0} height={box.y1 - box.y0} rx={22} fill={rgba(color, 0.06)} stroke={color} strokeWidth={4} strokeDasharray="18 12" strokeDashoffset={-t * 1.2} />
      {[
        [box.x0, box.y0, 1, 1], [box.x1, box.y0, -1, 1], [box.x0, box.y1, 1, -1], [box.x1, box.y1, -1, -1],
      ].map(([x, y, sx, sy], i) => (
        <path key={i} d={`M ${x} ${y + sy * 40} L ${x} ${y} L ${x + sx * 40} ${y}`} fill="none" stroke={color} strokeWidth={8} strokeLinecap="round" transform={`translate(${-sx * 8 * (1 - Math.min(1, p))} ${-sy * 8 * (1 - Math.min(1, p))})`} />
      ))}
    </svg>
  ) : null;

const FlagDE: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <g>
    <rect x={x} y={y} width={w} height={h / 3} fill="#141414" />
    <rect x={x} y={y + h / 3} width={w} height={h / 3} fill="#DD1C1C" />
    <rect x={x} y={y + (2 * h) / 3} width={w} height={h / 3} fill="#FFCE00" />
    <rect x={x} y={y} width={w} height={h} fill="none" stroke="#FFFFFF" strokeOpacity={0.35} strokeWidth={2} />
  </g>
);

const FlagUS: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <g>
    {Array.from({ length: 7 }, (_, i) => <rect key={i} x={x} y={y + (i * h) / 7} width={w} height={h / 7} fill={i % 2 ? "#FFFFFF" : "#C8203A"} />)}
    <rect x={x} y={y} width={w * 0.44} height={(h * 4) / 7} fill="#2A3A7A" />
    {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={x + w * 0.07 + (i % 3) * w * 0.14} cy={y + h * 0.12 + Math.floor(i / 3) * h * 0.26} r={1.8} fill="#FFFFFF" />)}
    <rect x={x} y={y} width={w} height={h} fill="none" stroke="#FFFFFF" strokeOpacity={0.35} strokeWidth={2} />
  </g>
);

/**
 * Supplier tag: a dark card with the company name (plain text wordmark), a flag chip and a town line with a pin.
 * Pops with `p`; `type` 0..1 types the town line; `leader` = point the dashed leader runs to. World coordinates.
 */
export const SupplierTag: React.FC<{
  x: number;
  y: number;
  name: string;
  town: string;
  flag: "DE" | "US";
  p: number;
  type: number;
  leader: { x: number; y: number };
  color: string;
}> = ({ x, y, name, town, flag, p, type, leader, color }) => {
  if (p <= 0.01) return null;
  const s = Math.min(1.06, p);
  const W = 420, H = 128;
  const shown = town.slice(0, Math.round(town.length * Math.max(0, Math.min(1, type))));
  return (
    <svg width={1920} height={1080} style={SVG} opacity={Math.min(1, p * 1.6)}>
      <line x1={x} y1={y + H / 2} x2={leader.x} y2={leader.y} stroke={color} strokeWidth={3} strokeDasharray="8 7" opacity={0.85} />
      <circle cx={leader.x} cy={leader.y} r={8} fill={color} />
      <g transform={`translate(${x} ${y}) scale(${s}) translate(${-W / 2} 0)`}>
        <rect x={6} y={10} width={W} height={H} rx={22} fill="#05040C" opacity={0.35} />
        <rect x={0} y={0} width={W} height={H} rx={22} fill="rgba(12,10,30,0.92)" stroke={color} strokeWidth={3} />
        <text x={28} y={62} fontFamily={FONT} fontWeight={900} fontSize={52} letterSpacing={3} fill="#FFFFFF">{name}</text>
        {flag === "DE" ? <FlagDE x={W - 98} y={24} w={70} h={44} /> : <FlagUS x={W - 98} y={24} w={70} h={44} />}
        <g transform="translate(30 98)">
          <path d="M 0 -14 C -9 -14 -12 -6 -12 -3 C -12 5 0 14 0 14 C 0 14 12 5 12 -3 C 12 -6 9 -14 0 -14 Z" fill={color} />
          <circle cx={0} cy={-4} r={4} fill="#0C0A1E" />
          <text x={22} y={8} fontFamily={FONT} fontWeight={800} fontSize={27} letterSpacing={1} fill="#D9DCF2">{shown}</text>
        </g>
      </g>
    </svg>
  );
};
