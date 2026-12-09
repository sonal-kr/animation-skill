/**
 * The tape measure on her desk (S17): a chunky retractable tape whose blade is the civilization scale.
 * 0 at the slot end, I at the hook; Sagan's in-between scores are the decimal ticks. `stretch` pulls
 * everything past 0.73 out to the right (0.73 → I is really ×500, not a finger's width).
 * All coordinates are subject-layer px (front view of her lab).
 */
import React from "react";
import { rgba } from "../../../components/hybrid-kit";
import { FONT } from "./space";

export const TAPE = { x0: 700, span: 960, y: 880, h: 48, slot: 672 };
export const CASE = { x: 590, y: 868, w: 176, h: 156 };
export const BEAD_V = 0.73;

/** x of scale value v, with everything past 0.73 stretched by `stretch` (0 = true tape, 1 = I flies ~8000 px away) */
export const tapeX = (v: number, stretch = 0) => {
  const k = 1 + 30 * stretch;
  return v <= BEAD_V ? TAPE.x0 + v * TAPE.span : TAPE.x0 + BEAD_V * TAPE.span + (v - BEAD_V) * TAPE.span * k;
};

const INK = "#3A2B84";
const MARK = "#E2368F";

export const TapeCase: React.FC<{ x: number; y: number; squash?: number; frame: number }> = ({ x, y, squash = 0, frame }) => {
  const { w, h } = CASE;
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <ellipse cx={x} cy={y + h / 2 + 4} rx={w * 0.55} ry={12} fill="#1A1248" opacity={0.45} />
      <g transform={`translate(${x} ${y + h / 2}) scale(${1 + squash} ${1 - squash}) translate(0 ${-h / 2})`}>
        {/* body: 3 tones + rim */}
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={44} fill="#E0A410" />
        <rect x={-w / 2} y={-h / 2} width={w - 12} height={h - 12} rx={40} fill="#FFC72C" />
        <rect x={-w / 2 + 10} y={-h / 2 + 6} width={w - 40} height={18} rx={9} fill="#FFE9A6" opacity={0.85} />
        {/* side dial */}
        <circle cx={-6} cy={4} r={50} fill="#E0A410" />
        <circle cx={-6} cy={4} r={40} fill="#3A2B84" />
        <circle cx={-6} cy={4} r={30} fill="#5A4BB0" />
        <rect x={-10} y={-22} width={8} height={22} rx={4} fill="#B3A4F5" transform={`rotate(${frame * 0.4} -6 4)`} />
        {/* lock button + belt clip shadow */}
        <rect x={-30} y={-h / 2 - 16} width={44} height={22} rx={11} fill="#E2368F" />
        <rect x={-26} y={-h / 2 - 14} width={36} height={7} rx={3.5} fill="#FF8AC0" />
        {/* the slot */}
        <rect x={w / 2 - 18} y={TAPE.y - y - TAPE.h / 2 - 6} width={20} height={TAPE.h + 12} rx={8} fill="#B07A08" />
      </g>
    </svg>
  );
};

/**
 * The blade. `out` 0..1 = how far it has been pulled (hook position), `decimals` 0..1 cascade of the
 * in-between ticks, `fine` 0..1 = the 0.01 ticks sweep, `stretch` see tapeX.
 */
export const TapeBlade: React.FC<{ out: number; decimals: number; fine: number; stretch: number; flagPop: number }> = ({ out, decimals, fine, stretch, flagPop }) => {
  const { y, h, slot } = TAPE;
  const full = tapeX(1, stretch) + 30;
  const x1 = slot + (full - slot) * out;
  if (x1 <= slot + 2) return null;
  const top = y - h / 2;
  const vis = (x: number) => x > slot && x < x1 - 4 && x < 2100;
  const ticks: React.ReactNode[] = [];
  for (let i = 1; i < 100; i++) {
    const v = i / 100;
    const x = tapeX(v, stretch);
    if (!vis(x)) continue;
    const tenth = i % 10 === 0;
    const half = i % 5 === 0;
    if (tenth) {
      const k = i / 10 - 1; // 0..8 cascade
      const p = Math.max(0, Math.min(1, decimals * 12 - k));
      if (p <= 0) continue;
      ticks.push(
        <g key={i} opacity={Math.min(1, p * 2)} transform={`translate(${x} ${top}) scale(1 ${0.4 + 0.6 * p})`}>
          <rect x={-2.5} y={0} width={5} height={24} rx={2.5} fill={INK} />
          <text x={0} y={42} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={21} fill={INK}>
            {`0.${i / 10}`}
          </text>
        </g>,
      );
    } else if (fine > 0) {
      const p = Math.max(0, Math.min(1, fine * 1.4 - v));
      if (p <= 0) continue;
      ticks.push(<rect key={i} x={x - 1.5} y={top} width={3} height={(half ? 15 : 9) * p} rx={1.5} fill={INK} opacity={0.75} />);
    }
  }
  const big = (v: number, label: string) => {
    const x = tapeX(v, stretch);
    if (!vis(x + 3)) return null;
    return (
      <g key={label}>
        <rect x={x - 4} y={top} width={8} height={h} rx={4} fill={MARK} />
        <text x={x + (v === 0 ? 14 : -14)} y={top + 34} textAnchor={v === 0 ? "start" : "end"} fontFamily={FONT} fontWeight={900} fontSize={30} fill={MARK}>
          {label}
        </text>
      </g>
    );
  };
  const fx = tapeX(1, stretch);
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <defs>
        <clipPath id="tp-clip">
          <rect x={slot} y={top - 4} width={Math.max(0, x1 - slot)} height={h + 8} />
        </clipPath>
      </defs>
      <rect x={slot} y={top + h - 2} width={Math.max(0, x1 - slot)} height={12} rx={6} fill="#1A1248" opacity={0.4} />
      <g clipPath="url(#tp-clip)">
        <rect x={slot} y={top} width={x1 - slot} height={h} fill="#E8C020" />
        <rect x={slot} y={top} width={x1 - slot} height={h - 8} fill="#FFE36A" />
        <rect x={slot} y={top + 3} width={x1 - slot} height={6} fill="#FFF6C8" opacity={0.8} />
        {ticks}
        {big(0, "0")}
        {big(1, "I")}
        {big(2, "II")}
      </g>
      {/* the hook */}
      <rect x={x1 - 8} y={top - 10} width={16} height={h + 22} rx={6} fill="#C9BFF5" />
      <rect x={x1 - 8} y={top - 10} width={6} height={h + 22} rx={3} fill="#F2EEFF" opacity={0.7} />
      {/* TYPE I flag on the I mark */}
      {flagPop > 0.01 && fx < 2100 ? (
        <g transform={`translate(${fx} ${top}) scale(${flagPop})`}>
          <rect x={-2} y={-78} width={5} height={78} rx={2.5} fill={MARK} />
          <rect x={-2} y={-80} width={112} height={42} rx={12} fill={MARK} />
          <text x={54} y={-51} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={24} fill="#FFF3F8">
            TYPE I
          </text>
        </g>
      ) : null}
    </svg>
  );
};

/** small speed lines behind something that just shot to the right */
export const SpeedLines: React.FC<{ x: number; y: number; o: number }> = ({ x, y, o }) =>
  o > 0.01 ? (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      {[-30, -8, 14, 34].map((dy, i) => (
        <rect key={i} x={x - 260 - i * 40} y={y + dy} width={220 + i * 30} height={7} rx={3.5} fill={rgba("#FFF3B0", 0.6)} opacity={o} />
      ))}
    </svg>
  ) : null;
