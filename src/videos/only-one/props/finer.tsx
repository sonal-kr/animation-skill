/**
 * S61 set: printed lines in macro cross-section. A silicon slab with a resist layer; the lines stand on it as rounded
 * ridges. Overhead, the last mirror of each machine is a chrome dish; its light comes down as a cone. A wider dish
 * gives a wider cone, and a wider cone focuses to a finer line (the idea behind High-NA, shown, not explained).
 */
import React from "react";
import { rgba, mix } from "../../../components/hybrid-kit";
import { FONT } from "./cine";

export const WAFER_Y = 770;

export const SiliconSlab: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <defs>
      <linearGradient id="fn-si" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3A3560" />
        <stop offset="1" stopColor="#100C26" />
      </linearGradient>
      <pattern id="fn-lat" width="26" height="22" patternUnits="userSpaceOnUse">
        <circle cx="6" cy="6" r="3" fill="#8A84C8" opacity="0.35" />
        <circle cx="19" cy="17" r="3" fill="#8A84C8" opacity="0.25" />
      </pattern>
    </defs>
    <rect x={-400} y={WAFER_Y} width={2700} height={600} fill="url(#fn-si)" />
    <rect x={-400} y={WAFER_Y} width={2700} height={600} fill="url(#fn-lat)" />
    <rect x={-400} y={WAFER_Y} width={2700} height={10} fill="#C9B6FF" opacity={0.55 + 0.1 * Math.sin(t * 0.05)} />
    <rect x={-400} y={WAFER_Y + 10} width={2700} height={24} fill="#5A4C9A" opacity={0.5} />
  </g>
);

/** chrome mirror dish seen edge-on, centre (cx, cy), half-width w */
export const Dish: React.FC<{ cx: number; cy: number; w: number; id: string; glow: number }> = ({ cx, cy, w, id, glow }) => (
  <g>
    <defs>
      <linearGradient id={`fd-${id}`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#5A5E80" />
        <stop offset="0.3" stopColor="#E6E8F6" />
        <stop offset="0.55" stopColor="#8A8EB0" />
        <stop offset="0.8" stopColor="#D8DAEC" />
        <stop offset="1" stopColor="#4A4E70" />
      </linearGradient>
    </defs>
    <path d={`M ${cx - w - 24} ${cy - 40} H ${cx + w + 24} V ${cy - 4} H ${cx - w - 24} Z`} fill="#2A2650" />
    <path d={`M ${cx - w} ${cy} Q ${cx} ${cy + w * 0.16} ${cx + w} ${cy} L ${cx + w} ${cy - 12} Q ${cx} ${cy + w * 0.16 - 12} ${cx - w} ${cy - 12} Z`} fill={`url(#fd-${id})`} />
    <path d={`M ${cx - w} ${cy} Q ${cx} ${cy + w * 0.16} ${cx + w} ${cy}`} stroke="#E2B4FF" strokeWidth={5} fill="none" opacity={0.3 + 0.7 * glow} />
  </g>
);

/** light cone from a dish (x0..x1 at y0) to an apex (ax, ay); `on` 0..1; `t` animates the falling shimmer */
export const Cone: React.FC<{ x0: number; x1: number; y0: number; ax: number; ay: number; on: number; t: number; id: string }> = ({ x0, x1, y0, ax, ay, on, t, id }) => {
  if (on <= 0.01) return null;
  const d = `M ${x0} ${y0} L ${x1} ${y0} L ${ax + 6} ${ay} L ${ax - 6} ${ay} Z`;
  return (
    <g style={{ mixBlendMode: "screen" }} opacity={on}>
      <defs>
        <linearGradient id={`fc-${id}`} x1="0" y1={y0} x2="0" y2={ay} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#7A3AE0" stopOpacity={0.12} />
          <stop offset="0.75" stopColor="#B46BFF" stopOpacity={0.32} />
          <stop offset="1" stopColor="#F2E2FF" stopOpacity={0.85} />
        </linearGradient>
        <clipPath id={`fk-${id}`}><path d={d} /></clipPath>
      </defs>
      <path d={d} fill={`url(#fc-${id})`} />
      <g clipPath={`url(#fk-${id})`}>
        {Array.from({ length: 7 }, (_, i) => {
          const y = y0 + (((t * 4 + i * 110) % 770) / 770) * (ay - y0);
          return <rect key={i} x={-200} y={y} width={2400} height={10} fill="#FFFFFF" opacity={0.1} />;
        })}
      </g>
      <line x1={x0} y1={y0} x2={ax} y2={ay} stroke="#D8B4FF" strokeWidth={3} opacity={0.6} />
      <line x1={x1} y1={y0} x2={ax} y2={ay} stroke="#D8B4FF" strokeWidth={3} opacity={0.6} />
      <circle cx={ax} cy={ay} r={26} fill="#FFFFFF" opacity={0.35} />
      <circle cx={ax} cy={ay} r={9} fill="#FFFFFF" />
    </g>
  );
};

/** one printed line in cross-section: x = left edge, w wide, grown 0..1, `fresh` 0..1 = just exposed (hot) */
export const Ridge: React.FC<{ x: number; w: number; h: number; grow: number; fresh: number }> = ({ x, w, h, grow, fresh }) => {
  if (grow <= 0.01) return null;
  const hh = h * Math.min(1.06, grow);
  const base = mix("#B9A2F0", "#FFFFFF", fresh * 0.7);
  const r = Math.min(w / 2, 10);
  return (
    <g>
      {fresh > 0.05 ? <rect x={x - 10} y={WAFER_Y - hh - 10} width={w + 20} height={hh + 20} rx={r + 8} fill="#E2B4FF" opacity={0.35 * fresh} /> : null}
      <path d={`M ${x} ${WAFER_Y} V ${WAFER_Y - hh + r} Q ${x} ${WAFER_Y - hh} ${x + r} ${WAFER_Y - hh} H ${x + w - r} Q ${x + w} ${WAFER_Y - hh} ${x + w} ${WAFER_Y - hh + r} V ${WAFER_Y} Z`} fill={base} />
      <rect x={x + w * 0.62} y={WAFER_Y - hh + r} width={w * 0.38} height={hh - r} fill="#6A54B8" opacity={0.45} />
      <rect x={x + 3} y={WAFER_Y - hh + 4} width={Math.max(3, w * 0.18)} height={hh - 8} rx={2} fill="#FFFFFF" opacity={0.55} />
    </g>
  );
};

/** measuring bracket over one line, with a label pill */
export const WidthBracket: React.FC<{ x0: number; x1: number; y: number; label: string; p: number; dim?: number; color?: string }> = ({ x0, x1, y, label, p, dim = 1, color = "#FFFFFF" }) => {
  if (p <= 0.01) return null;
  const s = Math.min(1.08, p);
  const cx = (x0 + x1) / 2;
  return (
    <g opacity={Math.min(1, p * 1.5) * dim}>
      <path d={`M ${x0} ${y + 16} V ${y} H ${x1} V ${y + 16}`} stroke={color} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <line x1={cx} y1={y} x2={cx} y2={y - 28} stroke={color} strokeWidth={3} />
      <g transform={`translate(${cx} ${y - 66}) scale(${s})`}>
        <rect x={-92} y={-36} width={184} height={72} rx={36} fill="rgba(14,8,40,0.88)" stroke={color} strokeWidth={3} />
        <text x={0} y={16} fontFamily={FONT} fontWeight={900} fontSize={46} fill={color} textAnchor="middle">{label}</text>
      </g>
    </g>
  );
};

export const MachineLabel: React.FC<{ x: number; y: number; text: string; p: number; dim?: number }> = ({ x, y, text, p, dim = 1 }) => {
  if (p <= 0.01) return null;
  const w = text.length * 26 + 60;
  return (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.08, p)})`} opacity={Math.min(1, p * 1.5) * dim}>
      <rect x={-w / 2} y={-30} width={w} height={60} rx={30} fill={rgba("#100A2E", 0.85)} stroke="#C99BFF" strokeWidth={2.5} />
      <text x={0} y={13} fontFamily={FONT} fontWeight={900} fontSize={36} letterSpacing={3} fill="#FFFFFF" textAnchor="middle">{text}</text>
    </g>
  );
};
