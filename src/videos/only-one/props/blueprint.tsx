/**
 * S62 set: a blueprint on a drafting table, top-down, at night under a warm lamp. Cyan-blue paper with a grid, white
 * line work: the machine's side elevation as a simplified silhouette (source vessel, bellows, main body with its long
 * window, wafer handler), drawn at three sizes from one corner on one ground line; a scale figure; a title block with a
 * red rubber stamp. Desk props: steel ruler, pencil, eraser, mug.
 */
import React from "react";
import { rgba } from "../../../components/hybrid-kit";
import { FONT } from "./cine";
import { HAND } from "./printshop";

export const SHEET = { x: 150, y: 96, w: 1620, h: 900 };
export const GROUND = 830;
export const ORIGIN_X = 320;
export const PAPER_BLUE = "#1F4E9C";
export const LINE = "#EAF4FF";

type Pt = { x: number; y: number };
/** the machine's outline in EuvMachine local units (y up negative), traced clockwise from the floor at the left */
const SIL: Pt[] = [
  { x: 0, y: 0 }, { x: 0, y: -470 }, { x: 330, y: -470 }, { x: 330, y: -420 }, { x: 360, y: -420 }, { x: 360, y: -650 },
  { x: 1240, y: -650 }, { x: 1240, y: -480 }, { x: 1490, y: -480 }, { x: 1490, y: 0 }, { x: 0, y: 0 },
];
export const outlinePts = (k: number): Pt[] => SIL.map((p) => ({ x: ORIGIN_X + p.x * k, y: GROUND + p.y * k }));
const WIN = [{ x: 410, y: -470 }, { x: 1190, y: -470 }, { x: 1190, y: -300 }, { x: 410, y: -300 }, { x: 410, y: -470 }];
export const windowPts = (k: number): Pt[] => WIN.map((p) => ({ x: ORIGIN_X + p.x * k, y: GROUND + p.y * k }));
export const portPt = (k: number) => ({ x: ORIGIN_X + 160 * k, y: GROUND - 290 * k, r: 86 * k });

/** a polyline cut to fraction u of its length; returns the path and its pen-tip point */
export function partial(pts: Pt[], u: number): { d: string; tip: Pt } {
  const seg = pts.slice(1).map((q, i) => Math.hypot(q.x - pts[i].x, q.y - pts[i].y));
  const total = seg.reduce((a, b) => a + b, 0);
  let left = Math.max(0, Math.min(1, u)) * total;
  let d = `M ${pts[0].x} ${pts[0].y}`;
  let tip = pts[0];
  for (let i = 0; i < seg.length; i++) {
    if (left >= seg[i]) {
      d += ` L ${pts[i + 1].x} ${pts[i + 1].y}`;
      tip = pts[i + 1];
      left -= seg[i];
    } else {
      const k = left / seg[i];
      tip = { x: pts[i].x + (pts[i + 1].x - pts[i].x) * k, y: pts[i].y + (pts[i + 1].y - pts[i].y) * k };
      d += ` L ${tip.x} ${tip.y}`;
      break;
    }
  }
  return { d, tip };
}
export const polyD = (pts: Pt[]) => pts.map((p, i) => `${i ? "L" : "M"} ${p.x} ${p.y}`).join(" ");

export const DraftingDesk: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="bp-wood" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#5A3420" />
        <stop offset="0.5" stopColor="#3E2214" />
        <stop offset="1" stopColor="#2A160C" />
      </linearGradient>
    </defs>
    <rect x={-300} y={-300} width={2520} height={1700} fill="url(#bp-wood)" />
    {Array.from({ length: 26 }, (_, i) => (
      <path key={i} d={`M -300 ${-260 + i * 64} C 400 ${-250 + i * 64 + (i % 3) * 14}, 1200 ${-270 + i * 64 - (i % 4) * 12}, 2220 ${-255 + i * 64}`} stroke="#7A4A2C" strokeWidth={3} fill="none" opacity={0.25} />
    ))}
  </g>
);

export const BlueSheet: React.FC = () => {
  const S = SHEET;
  return (
    <g>
      <rect x={S.x + 14} y={S.y + 22} width={S.w} height={S.h} fill="#0A0604" opacity={0.45} style={{ filter: "blur(10px)" }} />
      <defs>
        <radialGradient id="bp-paper" cx="0.35" cy="0.3" r="0.9">
          <stop offset="0" stopColor="#2A62B8" />
          <stop offset="0.7" stopColor={PAPER_BLUE} />
          <stop offset="1" stopColor="#163A78" />
        </radialGradient>
        <pattern id="bp-grid" width="40" height="40" patternUnits="userSpaceOnUse" x={S.x} y={S.y}>
          <path d="M 40 0 H 0 V 40" stroke="#5A8AD8" strokeWidth={1.2} fill="none" opacity={0.45} />
        </pattern>
        <pattern id="bp-grid2" width="200" height="200" patternUnits="userSpaceOnUse" x={S.x} y={S.y}>
          <path d="M 200 0 H 0 V 200" stroke="#7AA6EC" strokeWidth={2} fill="none" opacity={0.45} />
        </pattern>
      </defs>
      <rect x={S.x} y={S.y} width={S.w} height={S.h} fill="url(#bp-paper)" />
      <rect x={S.x} y={S.y} width={S.w} height={S.h} fill="url(#bp-grid)" />
      <rect x={S.x} y={S.y} width={S.w} height={S.h} fill="url(#bp-grid2)" />
      <rect x={S.x + 30} y={S.y + 30} width={S.w - 60} height={S.h - 60} fill="none" stroke={LINE} strokeWidth={3} opacity={0.8} />
      {/* ground line */}
      <line x1={S.x + 60} y1={GROUND} x2={S.x + S.w - 450} y2={GROUND} stroke={LINE} strokeWidth={3} opacity={0.75} />
      {Array.from({ length: 34 }, (_, i) => <line key={i} x1={S.x + 70 + i * 32} y1={GROUND + 4} x2={S.x + 56 + i * 32} y2={GROUND + 18} stroke={LINE} strokeWidth={2} opacity={0.45} />)}
    </g>
  );
};

/** title block, bottom right of the sheet */
export const TITLE = { x: 1330, y: 700, w: 400, h: 260 };
export const TitleBlock: React.FC<{ p: number }> = ({ p }) => {
  const T = TITLE;
  const row = (y: number, a: string, b: string, size = 34) => (
    <g>
      <text x={T.x + 18} y={y} fontFamily={FONT} fontWeight={800} fontSize={16} letterSpacing={3} fill={LINE} opacity={0.7}>{a}</text>
      <text x={T.x + 18} y={y + 38} fontFamily={FONT} fontWeight={900} fontSize={size} letterSpacing={1.5} fill={LINE}>{b}</text>
    </g>
  );
  return (
    <g opacity={p}>
      <rect x={T.x} y={T.y} width={T.w} height={T.h} fill={rgba(PAPER_BLUE, 0.6)} stroke={LINE} strokeWidth={3} />
      <line x1={T.x} y1={T.y + 84} x2={T.x + T.w} y2={T.y + 84} stroke={LINE} strokeWidth={2} />
      <line x1={T.x} y1={T.y + 164} x2={T.x + T.w} y2={T.y + 164} stroke={LINE} strokeWidth={2} />
      {row(T.y + 26, "PROJECT", "NEXT GENERATION")}
      {row(T.y + 106, "STATUS", "IN DESIGN")}
      <text x={T.x + 18} y={T.y + 190} fontFamily={FONT} fontWeight={800} fontSize={16} letterSpacing={3} fill={LINE} opacity={0.7}>FOR</text>
    </g>
  );
};

/** red rubber-stamp impression; `p` = HEAVY_SLAM progress (drops from above, overshoots, settles) */
export const STAMP = { x: 1566, y: 902, w: 270, h: 92, rot: -5 };
export const Stamp: React.FC<{ p: number; text: string }> = ({ p, text }) => {
  if (p <= 0.01) return null;
  const S = STAMP;
  const drop = Math.max(0, 1 - Math.min(1, p));
  const s = 1 + 0.6 * drop + (p > 1 ? (p - 1) * -0.4 : 0);
  const RED = "#FF4A5A";
  return (
    <g transform={`translate(${S.x} ${S.y}) rotate(${S.rot}) scale(${s})`} opacity={Math.min(1, p * 2)}>
      <rect x={-S.w / 2} y={-S.h / 2} width={S.w} height={S.h} rx={10} fill="none" stroke={RED} strokeWidth={8} />
      <rect x={-S.w / 2 + 10} y={-S.h / 2 + 10} width={S.w - 20} height={S.h - 20} rx={6} fill="none" stroke={RED} strokeWidth={3} />
      <text x={0} y={22} fontFamily={FONT} fontWeight={900} fontSize={62} letterSpacing={4} fill={RED} textAnchor="middle">{text}</text>
      {/* worn ink: specks knocked out of the strokes */}
      {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={-S.w / 2 + 14 + ((i * 53) % (S.w - 28))} cy={-S.h / 2 + 4 + ((i * 29) % (S.h - 8))} r={2 + (i % 3)} fill={PAPER_BLUE} opacity={0.8} />)}
    </g>
  );
};

/** a mechanical pencil, top-down, tip at (x, y), body running up-right */
export const Pencil: React.FC<{ x: number; y: number; lift?: number; glow?: number }> = ({ x, y, lift = 0, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(-38) scale(${1 + lift * 0.15})`}>
    <rect x={10} y={-6 + 18 + lift * 30} width={420} height={30} rx={14} fill="#000000" opacity={0.3} style={{ filter: "blur(6px)" }} />
    <path d="M 0 0 L 26 -9 L 26 9 Z" fill="#C8CCD8" />
    <rect x={26} y={-11} width={44} height={22} rx={4} fill="#9AA0B0" />
    <rect x={70} y={-14} width={300} height={28} rx={8} fill="#2A2E3A" />
    <rect x={70} y={-14} width={300} height={8} rx={4} fill="#5A6070" />
    <rect x={370} y={-12} width={50} height={24} rx={6} fill="#C8CCD8" />
    <rect x={250} y={-18} width={90} height={8} rx={4} fill="#9AA0B0" />
    {glow > 0 ? <circle cx={0} cy={0} r={14} fill="#FFFFFF" opacity={0.5 * glow} /> : null}
  </g>
);

export const Mug: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle cx={10} cy={16} r={92} fill="#000000" opacity={0.35} style={{ filter: "blur(10px)" }} />
    <rect x={70} y={-18} width={56} height={36} rx={18} fill="none" stroke="#E8E2D8" strokeWidth={16} />
    <circle r={84} fill="#F2ECE2" />
    <circle r={70} fill="#4A2A18" />
    <circle r={70} fill="none" stroke="#2A160C" strokeWidth={6} />
    <ellipse cx={-22 + 4 * Math.sin(t * 0.02)} cy={-24} rx={22} ry={9} fill="#FFFFFF" opacity={0.18} />
  </g>
);

export const Eraser: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y}) rotate(18)`}>
    <rect x={-46} y={-20} width={100} height={46} rx={10} fill="#000000" opacity={0.3} style={{ filter: "blur(5px)" }} />
    <rect x={-50} y={-24} width={100} height={46} rx={10} fill="#F2E2D8" />
    <rect x={-50} y={-24} width={46} height={46} rx={10} fill="#4A7AD8" />
  </g>
);

/** small scale figure (a person, front view), feet at (x, y), h tall */
export const ScaleFigure: React.FC<{ x: number; y: number; h: number; p: number }> = ({ x, y, h, p }) => (
  <g transform={`translate(${x} ${y}) scale(${h / 100})`} opacity={p} stroke={LINE} strokeWidth={3.5} fill="none" strokeLinecap="round">
    <circle cx={0} cy={-88} r={10} />
    <path d="M 0 -78 V -40 M -16 -66 L 0 -72 L 16 -66 M 0 -40 L -10 0 M 0 -40 L 10 0" />
  </g>
);

export const Label: React.FC<{ x: number; y: number; text: string; p: number; size?: number }> = ({ x, y, text, p, size = 40 }) =>
  p <= 0.01 ? null : (
    <text x={x} y={y} fontFamily={HAND} fontWeight={700} fontSize={size} fill={LINE} textAnchor="middle" opacity={Math.min(1, p * 1.5)} transform={`translate(${x} ${y}) scale(${Math.min(1.08, p)}) translate(${-x} ${-y})`}>{text}</text>
  );
