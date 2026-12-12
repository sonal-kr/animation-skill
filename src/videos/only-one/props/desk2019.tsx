/**
 * S42 props on her apartment desk: a new phone's box (lid lifts, the phone rises on its insert) and a flip-tile YEAR
 * calendar whose four tiles flip like a departure board (fractional value = flip in progress).
 */
import React from "react";
import { FONT } from "./cine";

export type Pt = { x: number; y: number };

/** the box at base centre (x, y): body 260 × 110, lid 272 wide; `lid` 0 = closed, 1 = lifted away */
export const BOX = { w: 260, h: 110, d: 30 };
export const lidOutline = (x: number, y: number): Pt[] => [
  { x: x - 136, y: y - BOX.h + 36 }, { x: x - 136, y: y - BOX.h }, { x: x - 118, y: y - BOX.h - BOX.d }, { x: x + 118, y: y - BOX.h - BOX.d }, { x: x + 136, y: y - BOX.h }, { x: x + 136, y: y - BOX.h + 36 },
];
export const PhoneBoxBack: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const top = y - BOX.h;
  return (
    <g>
      <ellipse cx={x + 20} cy={y + 4} rx={170} ry={16} fill="#140A30" opacity={0.45} />
      {/* inside of the open box (dark tray) */}
      <path d={`M ${x - 130} ${top} L ${x - 112} ${top - BOX.d} L ${x + 112} ${top - BOX.d} L ${x + 130} ${top} Z`} fill="#1A1440" />
      <path d={`M ${x - 112} ${top - BOX.d} L ${x + 112} ${top - BOX.d} L ${x + 106} ${top - BOX.d + 8} L ${x - 106} ${top - BOX.d + 8} Z`} fill="#2A2460" />
    </g>
  );
};
export const PhoneBoxFront: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const top = y - BOX.h;
  return (
    <g>
      <rect x={x - 130} y={top} width={260} height={BOX.h} rx={6} fill="#ECEAF6" />
      <rect x={x - 130} y={top} width={18} height={BOX.h} rx={4} fill="#C8C4DE" />
      <rect x={x - 130} y={top} width={260} height={5} fill="#FFFFFF" />
      <rect x={x - 130} y={y - 34} width={260} height={10} fill="#B46BFF" opacity={0.85} />
    </g>
  );
};
export const PhoneBoxLid: React.FC<{ x: number; y: number; lift: number; glow: number }> = ({ x, y, lift, glow }) => {
  const pts = lidOutline(x, y);
  const top = y - BOX.h;
  const dy = -lift * 820, dx = lift * 560, rot = lift * 38;
  if (lift > 0.98) return null;
  return (
    <g transform={`translate(${dx} ${dy}) rotate(${rot} ${x} ${top})`} opacity={Math.min(1, (1 - lift) * 3)}>
      {glow > 0.01 ? <ellipse cx={x} cy={top - 10} rx={200} ry={40} fill="#B46BFF" opacity={0.35 * glow} style={{ filter: "blur(18px)", mixBlendMode: "screen" }} /> : null}
      <path d={`M ${pts.map((p) => `${p.x} ${p.y}`).join(" L ")} Z`} fill="#F6F4FC" />
      <path d={`M ${x - 136} ${top} L ${x + 136} ${top} L ${x + 136} ${top + 36} L ${x - 136} ${top + 36} Z`} fill="#E2DFF0" />
      <path d={`M ${x - 136} ${top} L ${x + 136} ${top}`} stroke="#FFFFFF" strokeWidth={4} />
      {/* embossed phone outline on the lid's top */}
      <path d={`M ${x - 40} ${top - 6} L ${x - 34} ${top - 24} L ${x + 34} ${top - 24} L ${x + 40} ${top - 6} Z`} fill="none" stroke="#C8C2E2" strokeWidth={3} />
      <rect x={x - 136} y={top + 22} width={272} height={6} fill="#B46BFF" opacity={0.7} />
    </g>
  );
};

/** one flip tile showing digits a → b with progress p (0..1) */
const Tile: React.FC<{ x: number; y: number; w: number; h: number; a: string; b: string; p: number; id: string }> = ({ x, y, w, h, a, b, p, id }) => {
  const mid = y + h / 2;
  const face = (d: string) => (
    <text x={x + w / 2} y={y + h * 0.79} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={h * 0.84} fill="#F6F0E2" style={{ fontVariantNumeric: "tabular-nums" }}>{d}</text>
  );
  const flapS = p < 0.5 ? 1 - 2 * p : 2 * p - 1;
  return (
    <g>
      <defs>
        <clipPath id={`${id}-t`}><rect x={x} y={y} width={w} height={h / 2} /></clipPath>
        <clipPath id={`${id}-b`}><rect x={x} y={mid} width={w} height={h / 2} /></clipPath>
      </defs>
      <rect x={x} y={y} width={w} height={h} rx={10} fill="#2A2438" />
      {/* behind: new top, old bottom */}
      <g clipPath={`url(#${id}-t)`}>{face(p > 0 ? b : a)}</g>
      <g clipPath={`url(#${id}-b)`}>{face(p >= 0.5 ? b : a)}</g>
      {/* the flap */}
      {p > 0 && p < 1 ? (
        <g transform={`translate(0 ${mid}) scale(1 ${Math.max(0.02, flapS)}) translate(0 ${-mid})`}>
          <rect x={x} y={p < 0.5 ? y : mid} width={w} height={h / 2} rx={8} fill={p < 0.5 ? "#36304A" : "#2E2842"} />
          <g clipPath={`url(#${id}-${p < 0.5 ? "t" : "b"})`}>{face(p < 0.5 ? a : b)}</g>
        </g>
      ) : null}
      <rect x={x} y={y} width={w} height={h / 2} rx={10} fill="#FFFFFF" opacity={0.05} />
      <rect x={x - 2} y={mid - 2} width={w + 4} height={4} fill="#120E1C" />
    </g>
  );
};

/** the YEAR calendar standing on the desk, base centre (x, y); `value` may be fractional while flipping */
export const FlipCalendar: React.FC<{ x: number; y: number; value: number; hi?: number }> = ({ x, y, value, hi = 0 }) => {
  const y0 = Math.floor(value), p = value - y0;
  const a = String(y0), b = String(y0 + 1);
  const W = 70, H = 104, G = 8;
  const total = 4 * W + 3 * G;
  const left = x - total / 2, top = y - H - 40;
  return (
    <g>
      <ellipse cx={x + 16} cy={y + 2} rx={total * 0.62} ry={14} fill="#140A30" opacity={0.4} />
      <path d={`M ${left - 26} ${y} L ${left - 12} ${top - 52} L ${left + total + 12} ${top - 52} L ${left + total + 26} ${y} Z`} fill="#6A3E24" />
      <path d={`M ${left - 12} ${top - 52} L ${left + total + 12} ${top - 52} L ${left + total + 14} ${top - 44} L ${left - 14} ${top - 44} Z`} fill="#A8683C" />
      <rect x={left - 10} y={top - 10} width={total + 20} height={H + 20} rx={14} fill="#1A1422" />
      {hi > 0.01 ? <rect x={left - 14} y={top - 14} width={total + 28} height={H + 28} rx={16} fill="none" stroke="#FFD27A" strokeWidth={5} opacity={hi} /> : null}
      <text x={x} y={top - 20} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={22} letterSpacing={6} fill="#FFE2B0">YEAR</text>
      {[0, 1, 2, 3].map((i) => (
        <Tile key={i} x={left + i * (W + G)} y={top} w={W} h={H} a={a[i] ?? ""} b={b[i] ?? ""} p={a[i] === b[i] ? 0 : p} id={`fc${i}`} />
      ))}
    </g>
  );
};
