/**
 * S63 set: ASML's dispatch office at night. A plum-dark wall; a window onto the loading dock (floodlight, a trailer
 * backed in, a crate rolling aboard); a big magnetic year planner: header tile 2025, title, counter tile, 4 quarter
 * rows × 13 week cells (week numbers in the corners), small machine magnets; a desk edge in front with a lamp, a
 * clipboard and the desk globe.
 */
import React from "react";
import { rgba, mix } from "../../../components/hybrid-kit";
import { FONT } from "./cine";

export const BOARD = { x: 700, y: 120, w: 1160, h: 700 };
export const HEADER = { x: 740, y: 170, w: 280, h: 92 };
export const COUNTER = { x: 1600, y: 156, w: 220, h: 120 };
export const GRID = { x: 790, y: 300, cw: 80, rh: 120, cols: 13, rows: 4 };
export const EMPTY_WEEKS = [0, 19, 33, 51];
export const cellXY = (i: number) => ({ x: GRID.x + (i % GRID.cols) * GRID.cw, y: GRID.y + Math.floor(i / GRID.cols) * GRID.rh });

export const OfficeWall: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="pl-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2E2432" />
        <stop offset="0.6" stopColor="#4A3A46" />
        <stop offset="1" stopColor="#3A2C36" />
      </linearGradient>
    </defs>
    <rect x={-400} y={-300} width={2700} height={1700} fill="url(#pl-wall)" />
    <rect x={-400} y={838} width={2700} height={12} fill="#5E4A54" />
    <rect x={-400} y={850} width={2700} height={120} fill="#3A2A32" />
  </g>
);

/** the window onto the loading dock; `crate` 0..1 = how far the crate has rolled into the trailer */
export const DockWindow: React.FC<{ t: number; crate: number }> = ({ t, crate }) => {
  const W = { x: 70, y: 150, w: 570, h: 610 };
  const cx = 300 + 150 * crate;
  return (
    <g>
      <defs>
        <clipPath id="pl-win"><rect x={W.x} y={W.y} width={W.w} height={W.h} /></clipPath>
        <linearGradient id="pl-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0A1030" />
          <stop offset="1" stopColor="#1E2A58" />
        </linearGradient>
      </defs>
      <rect x={W.x - 22} y={W.y - 22} width={W.w + 44} height={W.h + 44} rx={8} fill="#8A909E" />
      <g clipPath="url(#pl-win)">
        <rect x={W.x} y={W.y} width={W.w} height={W.h} fill="url(#pl-sky)" />
        {/* dock building + its lit door */}
        <rect x={W.x} y={W.y + 250} width={W.w} height={360} fill="#262C44" />
        {Array.from({ length: 8 }, (_, i) => <rect key={i} x={W.x + i * 74} y={W.y + 250} width={4} height={360} fill="#1A2034" />)}
        <rect x={200} y={470} width={250} height={200} fill="#FFC27A" />
        <rect x={200} y={470} width={250} height={200} fill="#FFFFFF" opacity={0.15} />
        {/* the crate rolling aboard */}
        <g transform={`translate(${cx} 660)`}>
          <rect x={-70} y={-120} width={140} height={120} rx={6} fill="#F2F0EA" />
          <rect x={-70} y={-74} width={140} height={14} fill="#B46BFF" />
          <rect x={-70} y={-120} width={140} height={10} fill="#FFFFFF" />
          {[-34, 0, 34].map((d) => <rect key={d} x={d - 2} y={-118} width={4} height={116} fill="#D8D2C4" />)}
        </g>
        {/* the trailer, backed in from the right (rear doors open) */}
        <rect x={430} y={420} width={240} height={250} fill="#E8ECF4" />
        <rect x={430} y={420} width={240} height={14} fill="#FFFFFF" />
        <rect x={430} y={436} width={30} height={234} fill="#C8CEDC" />
        <rect x={438} y={660} width={14} height={20} rx={4} fill="#FF4A4A" opacity={0.6 + 0.4 * Math.sin(t * 0.2)} />
        <circle cx={600} cy={690} r={30} fill="#1A1A24" />
        {/* dock floor + floodlight */}
        <rect x={W.x} y={670} width={W.w} height={100} fill="#3A3E54" />
        <path d={`M 120 190 L 40 700 L 460 700 Z`} fill="#FFE2A8" opacity={0.12} />
        <rect x={108} y={176} width={30} height={18} rx={4} fill="#FFF2D0" />
        <rect x={120} y={194} width={6} height={520} fill="#4A4E64" />
        {/* reflections on the glass */}
        <path d={`M ${W.x + 60} ${W.y} L ${W.x + 140} ${W.y} L ${W.x - 60} ${W.y + W.h} L ${W.x - 140} ${W.y + W.h} Z`} fill="#FFFFFF" opacity={0.06} />
        <path d={`M ${W.x + 300} ${W.y} L ${W.x + 330} ${W.y} L ${W.x + 130} ${W.y + W.h} L ${W.x + 100} ${W.y + W.h} Z`} fill="#FFFFFF" opacity={0.05} />
      </g>
      <rect x={W.x + W.w / 2 - 7} y={W.y} width={14} height={W.h} fill="#8A909E" />
      <rect x={W.x} y={W.y + 300} width={W.w} height={14} fill="#8A909E" />
      <rect x={W.x - 22} y={W.y + W.h + 18} width={W.w + 44} height={16} rx={4} fill="#A8AEBC" />
    </g>
  );
};

export const Board: React.FC<{ hl: number }> = ({ hl }) => {
  const B = BOARD;
  return (
    <g>
      <rect x={B.x + 16} y={B.y + 22} width={B.w} height={B.h} rx={10} fill="#0E080C" opacity={0.45} style={{ filter: "blur(12px)" }} />
      <rect x={B.x - 14} y={B.y - 14} width={B.w + 28} height={B.h + 28} rx={12} fill="#B8BECC" />
      <rect x={B.x - 14} y={B.y - 14} width={B.w + 28} height={6} rx={3} fill="#E8ECF4" />
      <defs>
        <linearGradient id="pl-board" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#E2E6EE" />
        </linearGradient>
      </defs>
      <rect x={B.x} y={B.y} width={B.w} height={B.h} rx={4} fill="url(#pl-board)" />
      <text x={1046} y={232} fontFamily={FONT} fontWeight={900} fontSize={36} letterSpacing={2} fill="#2A2450">EUV MACHINES DELIVERED</text>
      {/* quarter rows */}
      {["Q1", "Q2", "Q3", "Q4"].map((q, r) => (
        <text key={q} x={746} y={GRID.y + r * GRID.rh + 70} fontFamily={FONT} fontWeight={900} fontSize={26} fill="#8A86A8">{q}</text>
      ))}
      {Array.from({ length: 52 }, (_, i) => {
        const c = cellXY(i);
        return (
          <g key={i}>
            <rect x={c.x + 3} y={c.y + 3} width={GRID.cw - 6} height={GRID.rh - 6} rx={8} fill="#F6F8FC" stroke="#CDD2E0" strokeWidth={2} />
            <text x={c.x + 10} y={c.y + 24} fontFamily={FONT} fontWeight={800} fontSize={15} fill={mix("#9AA0B8", "#E8961A", EMPTY_WEEKS.includes(i) ? hl : 0)}>{i + 1}</text>
          </g>
        );
      })}
    </g>
  );
};

/** the 2025 header tile; digits slot in by `d` (0..1 each) */
export const HeaderTile: React.FC<{ d: number[] }> = ({ d }) => {
  const H = HEADER;
  return (
    <g>
      <rect x={H.x} y={H.y} width={H.w} height={H.h} rx={14} fill="#1A1438" />
      <rect x={H.x} y={H.y} width={H.w} height={8} rx={4} fill="#3A3068" />
      {"2025".split("").map((ch, i) => {
        const p = d[i] ?? 0;
        if (p <= 0.01) return null;
        const x = H.x + 46 + i * 63;
        return (
          <g key={i} transform={`translate(${x} ${H.y + 72 - 30 * Math.max(0, 1 - p)}) scale(${Math.min(1.08, p)})`} opacity={Math.min(1, p * 2)}>
            <text x={0} y={0} fontFamily={FONT} fontWeight={900} fontSize={80} fill="#FFFFFF" textAnchor="middle">{ch}</text>
          </g>
        );
      })}
    </g>
  );
};

export const CounterTile: React.FC<{ n: number; bump: number }> = ({ n, bump }) => {
  const C = COUNTER;
  return (
    <g transform={`translate(${C.x + C.w / 2} ${C.y + C.h / 2}) scale(${1 + 0.08 * bump}) translate(${-C.x - C.w / 2} ${-C.y - C.h / 2})`}>
      <rect x={C.x} y={C.y} width={C.w} height={C.h} rx={16} fill="#1A1438" />
      <rect x={C.x} y={C.y} width={C.w} height={8} rx={4} fill="#3A3068" />
      <text x={C.x + C.w / 2} y={C.y + 92} fontFamily={FONT} fontWeight={900} fontSize={92} fill="#E2B4FF" textAnchor="middle" style={{ fontVariantNumeric: "tabular-nums" }}>{n}</text>
    </g>
  );
};

/** a small machine magnet, centred at (x, y) */
export const MachineMagnet: React.FC<{ x: number; y: number; p: number; sheen: number }> = ({ x, y, p, sheen }) => {
  if (p <= 0.01) return null;
  const drop = Math.max(0, 1 - Math.min(1, p));
  const s = Math.min(1.08, p) * (1 + 0.5 * drop);
  return (
    <g transform={`translate(${x} ${y - 30 * drop}) scale(${s})`} opacity={Math.min(1, p * 2)}>
      <rect x={-30} y={-20} width={64} height={48} rx={10} fill="#2A2040" opacity={0.25 * (1 - drop)} />
      <rect x={-32} y={-24} width={64} height={48} rx={10} fill="#FFFFFF" stroke="#D8DCE8" strokeWidth={2} />
      {/* the machine in miniature */}
      <rect x={-24} y={-8} width={12} height={20} rx={3} fill="#363955" />
      <circle cx={-18} cy={0} r={4} fill="#C99BFF" />
      <rect x={-11} y={-14} width={26} height={26} rx={4} fill="#E4E8F4" stroke="#B8BED6" strokeWidth={1.5} />
      <rect x={-11} y={-12} width={26} height={4} fill="#2F7AE8" />
      <rect x={-8} y={-2} width={20} height={6} rx={2} fill="#1E1258" />
      <line x1={-6} y1={2} x2={10} y2={0} stroke="#E2B4FF" strokeWidth={1.6} />
      <rect x={15} y={-6} width={10} height={18} rx={3} fill="#D6DAEA" />
      <rect x={-26} y={12} width={52} height={4} rx={2} fill="#FFC72C" />
      <rect x={-30} y={-22} width={60} height={8} rx={4} fill="#FFFFFF" opacity={0.6 * sheen} />
    </g>
  );
};

/** an empty week: amber dashed outline, pulsing */
export const EmptyWeek: React.FC<{ i: number; p: number; pulse: number }> = ({ i, p, pulse }) => {
  if (p <= 0.01) return null;
  const c = cellXY(i);
  const s = Math.min(1.08, p);
  const cx = c.x + GRID.cw / 2, cy = c.y + GRID.rh / 2;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s}) translate(${-cx} ${-cy})`} opacity={Math.min(1, p * 1.5)}>
      <rect x={c.x + 3} y={c.y + 3} width={GRID.cw - 6} height={GRID.rh - 6} rx={8} fill={rgba("#FFB43A", 0.16 + 0.12 * pulse)} stroke="#F0961A" strokeWidth={4} strokeDasharray="10 7" />
      <text x={cx} y={cy + 16} fontFamily={FONT} fontWeight={900} fontSize={44} fill="#F0961A" textAnchor="middle">–</text>
    </g>
  );
};

/** the desk edge in front: wood band, a lamp base, a clipboard */
export const FrontDesk: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="pl-desk" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#7A4E32" />
        <stop offset="0.25" stopColor="#5A3622" />
        <stop offset="1" stopColor="#2A160C" />
      </linearGradient>
    </defs>
    <rect x={-400} y={928} width={2700} height={500} fill="url(#pl-desk)" />
    <rect x={-400} y={928} width={2700} height={6} fill="#A8784E" />
    {/* clipboard */}
    <g transform="translate(1180 1000) rotate(-6)">
      <rect x={-120} y={-70} width={240} height={180} rx={10} fill="#B8875A" />
      <rect x={-104} y={-52} width={208} height={150} rx={4} fill="#F4F0E6" />
      <rect x={-34} y={-82} width={68} height={26} rx={6} fill="#9AA0B0" />
      {[0, 1, 2, 3].map((k) => (
        <g key={k}>
          <rect x={-86} y={-30 + k * 30} width={16} height={16} rx={3} fill="none" stroke="#5A5E70" strokeWidth={2.5} />
          <path d={`M ${-84} ${-22 + k * 30} l 5 5 l 9 -11`} stroke="#3AA86A" strokeWidth={3} fill="none" />
          <rect x={-60} y={-26 + k * 30} width={120 - k * 14} height={8} rx={4} fill="#B8BCC8" />
        </g>
      ))}
    </g>
  </g>
);

/** desk globe stand (the globe itself is WorldGlobe, drawn by the scene at (x, y - h)) */
export const GlobeStand: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <g>
    <ellipse cx={x} cy={y + 8} rx={r * 0.9} ry={r * 0.16} fill="#120804" opacity={0.45} />
    <path d={`M ${x - r * 0.55} ${y} Q ${x} ${y - r * 0.2} ${x + r * 0.55} ${y} Z`} fill="#8A6A3A" />
    <rect x={x - 8} y={y - r * 0.5} width={16} height={r * 0.5} fill="#B8904A" />
  </g>
);
export const GlobeArc: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <path d={`M ${x + Math.sin(-0.4) * (r + 12)} ${y - Math.cos(-0.4) * (r + 12)} A ${r + 12} ${r + 12} 0 1 1 ${x - Math.sin(-0.4) * (r + 12)} ${y + Math.cos(-0.4) * (r + 12)}`} stroke="#D8A44A" strokeWidth={8} fill="none" />
);
