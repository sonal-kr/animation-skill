/**
 * The amber lithography bay as a reusable room (from the look sheet's frame 2): ceiling filter grid in one-point
 * perspective, panelled back wall, perforated raised floor. Yellow light because real litho bays are lit amber so
 * the light-sensitive film is not exposed. Also: her vintage carousel slide projector (S08).
 */
import React from "react";
import { mix, rgba } from "../../../components/hybrid-kit";
import { Shaft, SVG } from "./cine";

export const BAY_AMBER = "#FFC24A";
export const BAY_KEY = "#FFE6A8";

export const BayRoom: React.FC<{ vp: { x: number; y: number }; floorY: number; wallTop?: number; id?: string }> = ({ vp, floorY, wallTop = 250, id = "bay" }) => {
  const rows = Array.from({ length: 7 }, (_, i) => i);
  const tiles = Array.from({ length: 31 }, (_, i) => i - 15);
  const horizon = floorY - 160;
  return (
    <>
      <svg width={1920} height={1080} style={SVG}>
        <defs>
          <linearGradient id={`${id}-wall`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#B8762A" />
            <stop offset="1" stopColor="#E8A848" />
          </linearGradient>
          <linearGradient id={`${id}-ceil`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4A2812" />
            <stop offset="1" stopColor="#9A5A22" />
          </linearGradient>
          <linearGradient id={`${id}-floor`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#C88A3C" />
            <stop offset="0.5" stopColor="#7A4420" />
            <stop offset="1" stopColor="#2E1408" />
          </linearGradient>
        </defs>
        <rect x={-1200} y={-600} width={4320} height={wallTop + 600} fill={`url(#${id}-ceil)`} />
        {rows.map((r) => {
          const y0 = 10 + r * 34;
          const k = (y0 - vp.y) / (0 - vp.y);
          const k2 = (y0 + 22 - vp.y) / (0 - vp.y);
          return tiles.map((c) => {
            const xa = vp.x + c * 170 * k, xb = vp.x + (c * 170 + 120) * k;
            const xc = vp.x + (c * 170 + 120) * k2, xd = vp.x + c * 170 * k2;
            return <path key={`${r}-${c}`} d={`M ${xa} ${y0} L ${xb} ${y0} L ${xc} ${y0 + 22 * (k2 / k)} L ${xd} ${y0 + 22 * (k2 / k)} Z`} fill={mix("#FFF3C8", BAY_AMBER, 0.25 + r * 0.08)} opacity={0.95 - r * 0.09} />;
          });
        })}
        <rect x={-1200} y={wallTop} width={4320} height={horizon - wallTop} fill={`url(#${id}-wall)`} />
        {Array.from({ length: 34 }, (_, i) => <rect key={i} x={-1200 + i * 130} y={wallTop + 2} width={6} height={horizon - wallTop - 2} fill="#9A5A22" opacity={0.45} />)}
        <rect x={-1200} y={wallTop + 50} width={4320} height={70} fill="#5A2E16" opacity={0.5} />
        <rect x={-1200} y={wallTop + 50} width={4320} height={8} fill={BAY_KEY} opacity={0.5} />
        <rect x={-1200} y={horizon} width={4320} height={1400} fill={`url(#${id}-floor)`} />
        {tiles.map((c) => <line key={c} x1={vp.x + c * 40} y1={horizon} x2={vp.x + c * 230} y2={1300} stroke="#3A1A0A" strokeOpacity={0.35} strokeWidth={2} />)}
        {[0, 1, 2, 3, 4, 5, 6].map((r) => {
          const y = horizon + Math.pow(r / 6, 1.7) * (1300 - horizon);
          return <line key={r} x1={-1200} y1={y} x2={3120} y2={y} stroke="#3A1A0A" strokeOpacity={0.3} strokeWidth={2} />;
        })}
      </svg>
      <Shaft id={`${id}-s1`} x1={420} y1={40} x2={380} y2={900} w1={160} w2={420} color={BAY_KEY} opacity={0.18} />
      <Shaft id={`${id}-s2`} x1={1500} y1={40} x2={1560} y2={900} w1={160} w2={420} color={BAY_KEY} opacity={0.16} />
    </>
  );
};

/**
 * Vintage carousel slide projector, side view pointing right. Origin = centre of the body; `s` scales.
 * Returns the lens tip through `LENS_TIP` (local units, multiply by s).
 */
export const PROJ_LENS_TIP = { x: 150, y: 2 };
export const SlideProjector: React.FC<{ x: number; y: number; s?: number; rot?: number; lamp?: number; tray?: number }> = ({ x, y, s = 1, rot = 0, lamp = 1, tray = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {/* shadow side + body */}
    <rect x={-110} y={-40} width={220} height={86} rx={12} fill="#8A7E66" />
    <rect x={-110} y={-44} width={216} height={82} rx={12} fill="#DCCFB2" />
    <rect x={-110} y={-44} width={216} height={14} rx={7} fill="#F0E6CE" />
    <rect x={-110} y={10} width={216} height={28} rx={8} fill="#5A4E3E" />
    {Array.from({ length: 7 }, (_, i) => <rect key={i} x={-90 + i * 16} y={-20} width={8} height={24} rx={3} fill="#9A8C70" />)}
    <circle cx={60} cy={-8} r={9} fill="#C8381E" />
    <rect x={30} y={20} width={50} height={10} rx={4} fill="#2A241C" />
    {/* the round slide tray on top */}
    <ellipse cx={-14} cy={-48} rx={96} ry={22} fill="#3A4A6A" />
    <ellipse cx={-14} cy={-56} rx={96} ry={22} fill="#5A6E98" />
    {Array.from({ length: 18 }, (_, i) => {
      const a = (i / 18) * Math.PI * 2 + tray;
      const px = -14 + Math.cos(a) * 80, py = -56 + Math.sin(a) * 17;
      return Math.sin(a) > -0.2 ? <rect key={i} x={px - 4} y={py - 9} width={8} height={12} rx={1.5} fill={i % 3 ? "#E8E2D0" : "#C8B890"} opacity={0.7 + 0.3 * Math.sin(a)} /> : null;
    })}
    <ellipse cx={-14} cy={-58} rx={18} ry={5} fill="#2A3450" />
    {/* lens barrel */}
    <rect x={104} y={-22} width={40} height={48} rx={6} fill="#2A2622" />
    <rect x={108} y={-18} width={6} height={40} fill="#4A4440" />
    <rect x={124} y={-18} width={6} height={40} fill="#4A4440" />
    <ellipse cx={146} cy={2} rx={7} ry={22} fill="#1A1614" />
    <ellipse cx={147} cy={2} rx={5} ry={17} fill={mix("#4A5A7A", "#FFF4D8", lamp)} />
    <ellipse cx={150} cy={2} rx={10} ry={26} fill={rgba("#FFF4D8", 0.35 * lamp)} />
    {/* little feet */}
    <rect x={-96} y={44} width={22} height={8} rx={3} fill="#2A241C" />
    <rect x={70} y={44} width={22} height={8} rx={3} fill="#2A241C" />
  </g>
);
