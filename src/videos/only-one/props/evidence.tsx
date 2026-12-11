/**
 * The evidence wall for Part 2 · S06 ("Countries have tried to copy it"): a corkboard in a dark office, a printed
 * world map pinned to it, push-pins with red string, and the cards that slap on (spies, sanctions, secret labs).
 * World units = 1920×1080 at camera zoom 1.
 */
import React from "react";
import { rand, rgba, shade, mix } from "../../../components/hybrid-kit";
import { LAND, INLAND_SEAS, type LL } from "./globe";
import { SVG, FONT } from "./cine";

export const BOARD = { x: 170, y: 90, w: 1580, h: 900 };
export const MAP = { x: 250, y: 140, w: 1420, h: 800 };
export const TYPE = "'Courier New', Courier, monospace";

/** equirectangular map position */
export const mapXY = ([lon, lat]: LL) => ({ x: MAP.x + ((lon + 180) / 360) * MAP.w, y: MAP.y + ((90 - lat) / 180) * MAP.h });

export const OfficeWall: React.FC = () => (
  <svg width={1920} height={1080} style={SVG}>
    <defs>
      <linearGradient id="ev-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#0E1A22" />
        <stop offset="1" stopColor="#060B10" />
      </linearGradient>
    </defs>
    <rect x={-400} y={-300} width={2720} height={1680} fill="url(#ev-wall)" />
    {/* wainscot + skirting so the wall reads as a room when the camera is wide */}
    <rect x={-400} y={1010} width={2720} height={10} fill="#1C2A32" />
    {Array.from({ length: 22 }, (_, i) => <rect key={i} x={-400 + i * 130} y={-300} width={3} height={1310} fill="#0A141A" opacity={0.6} />)}
  </svg>
);

export const Corkboard: React.FC = () => {
  const { x, y, w, h } = BOARD;
  const specks = Array.from({ length: 420 }, (_, i) => ({ x: x + rand(`ck-x${i}`) * w, y: y + rand(`ck-y${i}`) * h, r: rand(`ck-r${i}`, 1, 3.2), d: rand(`ck-d${i}`) > 0.5 }));
  return (
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <radialGradient id="ev-cork" cx="0.35" cy="0.3" r="0.9">
          <stop offset="0" stopColor="#B88452" />
          <stop offset="0.6" stopColor="#8E5E34" />
          <stop offset="1" stopColor="#5E3A1E" />
        </radialGradient>
      </defs>
      {/* drop shadow on the wall */}
      <rect x={x - 10} y={y + 18} width={w + 40} height={h + 30} rx={10} fill="#000" opacity={0.45} />
      {/* wooden frame */}
      <rect x={x - 26} y={y - 26} width={w + 52} height={h + 52} rx={12} fill="#4A2E18" />
      <rect x={x - 26} y={y - 26} width={w + 52} height={8} rx={4} fill="#8A5A30" opacity={0.7} />
      <rect x={x} y={y} width={w} height={h} fill="url(#ev-cork)" />
      {specks.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill={s.d ? "#5A361A" : "#D4A06A"} opacity={0.35} />)}
    </svg>
  );
};

/** printed world map sheet, slightly aged, with the four tape corners */
export const MapSheet: React.FC = () => {
  const path = (ring: LL[]) => ring.map((p, i) => { const q = mapXY(p); return `${i ? "L" : "M"} ${q.x.toFixed(1)} ${q.y.toFixed(1)}`; }).join(" ") + " Z";
  return (
    <svg width={1920} height={1080} style={SVG}>
      <rect x={MAP.x + 8} y={MAP.y + 12} width={MAP.w} height={MAP.h} fill="#000" opacity={0.35} />
      <rect x={MAP.x} y={MAP.y} width={MAP.w} height={MAP.h} fill="#D9CFB4" />
      <rect x={MAP.x} y={MAP.y} width={MAP.w} height={MAP.h} fill="#9FB8C0" opacity={0.28} />
      {/* graticule */}
      {Array.from({ length: 11 }, (_, i) => <line key={`v${i}`} x1={MAP.x + ((i + 1) * MAP.w) / 12} y1={MAP.y} x2={MAP.x + ((i + 1) * MAP.w) / 12} y2={MAP.y + MAP.h} stroke="#6E7E80" strokeWidth={1.2} opacity={0.35} />)}
      {Array.from({ length: 5 }, (_, i) => <line key={`h${i}`} x1={MAP.x} y1={MAP.y + ((i + 1) * MAP.h) / 6} x2={MAP.x + MAP.w} y2={MAP.y + ((i + 1) * MAP.h) / 6} stroke="#6E7E80" strokeWidth={1.2} opacity={0.35} />)}
      {LAND.map((ring, i) => <path key={i} d={path(ring)} fill="#B9A67C" stroke="#6A5A3A" strokeWidth={1.6} strokeLinejoin="round" />)}
      {INLAND_SEAS.map((ring, i) => <path key={`s${i}`} d={path(ring)} fill="#A9B9B4" stroke="#6A5A3A" strokeWidth={1.2} />)}
      {/* fold creases */}
      <line x1={MAP.x + MAP.w / 2} y1={MAP.y} x2={MAP.x + MAP.w / 2} y2={MAP.y + MAP.h} stroke="#FFFFFF" strokeWidth={3} opacity={0.18} />
      <line x1={MAP.x} y1={MAP.y + MAP.h / 2} x2={MAP.x + MAP.w} y2={MAP.y + MAP.h / 2} stroke="#5A4A2A" strokeWidth={2} opacity={0.15} />
      {[[0, 0], [1, 0], [0, 1], [1, 1]].map(([u, v], i) => (
        <rect key={i} x={MAP.x + u * MAP.w - 30} y={MAP.y + v * MAP.h - 12} width={60} height={24} fill="#EDE6C8" opacity={0.7} transform={`rotate(${(u ^ v) ? 35 : -35} ${MAP.x + u * MAP.w} ${MAP.y + v * MAP.h})`} />
      ))}
    </svg>
  );
};

/** a red push-pin (head seen from the front, slight cast shadow) */
export const PushPin: React.FC<{ x: number; y: number; s?: number; color?: string; o?: number }> = ({ x, y, s = 1, color = "#D8303A", o = 1 }) => (
  <g opacity={o}>
    <ellipse cx={x + 7 * s} cy={y + 9 * s} rx={12 * s} ry={9 * s} fill="#000" opacity={0.35} />
    <circle cx={x} cy={y} r={13 * s} fill={shade(color, 0.25)} />
    <circle cx={x - 1 * s} cy={y - 1.5 * s} r={11 * s} fill={color} />
    <circle cx={x - 4 * s} cy={y - 5 * s} r={4 * s} fill="#FFFFFF" opacity={0.7} />
  </g>
);

/** red string from a to b that sags a little and draws on with `p` (0..1); tightens with `taut` */
export const RedString: React.FC<{ a: { x: number; y: number }; b: { x: number; y: number }; p: number; taut?: number }> = ({ a, b, p, taut = 0 }) => {
  if (p <= 0.001) return null;
  const sag = 26 * (1 - taut);
  const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2 + sag;
  const d = `M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}`;
  return (
    <g>
      <path d={d} fill="none" stroke="#000" strokeOpacity={0.35} strokeWidth={4} transform="translate(5 8)" pathLength={1} strokeDasharray={`${p} 1`} />
      <path d={d} fill="none" stroke="#D2232E" strokeWidth={3.6} pathLength={1} strokeDasharray={`${p} 1`} strokeLinecap="round" />
      <path d={d} fill="none" stroke="#FF8A8A" strokeWidth={1.2} pathLength={1} strokeDasharray={`${p} 1`} opacity={0.6} />
    </g>
  );
};

/** typed paper label */
const Label: React.FC<{ x: number; y: number; w: number; text: string; rot?: number }> = ({ x, y, w, text, rot = 0 }) => (
  <g transform={`rotate(${rot} ${x + w / 2} ${y + 20})`}>
    <rect x={x} y={y} width={w} height={40} fill="#F2ECD8" />
    <rect x={x} y={y + 36} width={w} height={4} fill="#000" opacity={0.12} />
    <text x={x + w / 2} y={y + 28} textAnchor="middle" fontFamily={TYPE} fontWeight={700} fontSize={26} letterSpacing={3} fill="#1A1A1A">{text}</text>
  </g>
);

/** Card 1 · SPIES: a long-lens photo of a figure in a hat and trench coat with a magnifying glass. Local origin = card centre. */
export const SpyCard: React.FC = () => (
  <g>
    <rect x={-150} y={-112} width={300} height={224} fill="#000" opacity={0.35} transform="translate(8 12)" />
    <rect x={-150} y={-112} width={300} height={224} fill="#F4F1EA" />
    <rect x={-138} y={-100} width={276} height={170} fill="#1B2A30" />
    {/* street lamp glow + wet ground in the photo */}
    <circle cx={70} cy={-70} r={70} fill="#E8D48A" opacity={0.25} />
    <rect x={-138} y={30} width={276} height={40} fill="#2A3A40" />
    {/* the silhouette */}
    <g fill="#05080A">
      <ellipse cx={-30} cy={-42} rx={42} ry={8} />
      <path d="M -52 -44 Q -50 -70 -30 -72 Q -10 -70 -8 -44 Z" />
      <circle cx={-30} cy={-30} r={15} />
      <path d="M -62 -12 Q -30 -26 2 -12 L 14 60 L -74 60 Z" />
      <path d="M -2 -6 L 30 4 L 34 12 L 0 6 Z" />
    </g>
    <circle cx={46} cy={8} r={16} fill="#9FD8E8" opacity={0.35} />
    <circle cx={46} cy={8} r={16} fill="none" stroke="#05080A" strokeWidth={6} />
    <line x1={34} y1={20} x2={24} y2={34} stroke="#05080A" strokeWidth={7} strokeLinecap="round" />
    <Label x={-90} y={76} w={180} text="SPIES" rot={-2} />
  </g>
);

/** Card 2 · SANCTIONS: an export document with a red DENIED stamp and a brass padlock clipped to it. */
export const SanctionsCard: React.FC<{ stamp: number }> = ({ stamp }) => (
  <g>
    <rect x={-125} y={-160} width={250} height={320} fill="#000" opacity={0.35} transform="translate(8 12)" />
    <rect x={-125} y={-160} width={250} height={320} fill="#F6F3EA" />
    <rect x={-125} y={-160} width={250} height={34} fill="#2A3550" />
    <text x={0} y={-136} textAnchor="middle" fontFamily={TYPE} fontWeight={700} fontSize={16} letterSpacing={2} fill="#F6F3EA">EXPORT LICENCE</text>
    {Array.from({ length: 11 }, (_, i) => <rect key={i} x={-100} y={-108 + i * 20} width={i % 4 === 3 ? 120 : 200} height={6} rx={3} fill="#9A9AA6" opacity={0.6} />)}
    {/* stamp */}
    <g transform={`translate(0 30) rotate(-14) scale(${1 + 0.6 * (1 - stamp)})`} opacity={stamp}>
      <rect x={-104} y={-34} width={208} height={68} rx={8} fill="none" stroke="#D0202C" strokeWidth={7} />
      <text x={0} y={18} textAnchor="middle" fontFamily={TYPE} fontWeight={900} fontSize={48} letterSpacing={4} fill="#D0202C">DENIED</text>
    </g>
    {/* padlock clipped to the corner */}
    <g transform="translate(92 118) rotate(12)">
      <path d="M -20 -10 L -20 -30 Q -20 -50 0 -50 Q 20 -50 20 -30 L 20 -10" fill="none" stroke="#B8BCC8" strokeWidth={9} />
      <rect x={-32} y={-12} width={64} height={52} rx={10} fill="#C9962E" />
      <rect x={-32} y={-12} width={64} height={10} rx={5} fill="#F2C860" />
      <circle cx={0} cy={12} r={7} fill="#4A3410" />
      <rect x={-3} y={14} width={6} height={14} fill="#4A3410" />
    </g>
    <Label x={-104} y={168} w={208} text="SANCTIONS" rot={2} />
  </g>
);

/** Card 3 · SECRET LABS: photo of a heavy lab door, round window, keypad with a red LED, RESTRICTED sign. */
export const LabCard: React.FC<{ led: number }> = ({ led }) => (
  <g>
    <rect x={-160} y={-112} width={320} height={224} fill="#000" opacity={0.35} transform="translate(8 12)" />
    <rect x={-160} y={-112} width={320} height={224} fill="#F4F1EA" />
    <rect x={-148} y={-100} width={296} height={170} fill="#3A4448" />
    <rect x={-148} y={40} width={296} height={30} fill="#262C30" />
    {/* door */}
    <rect x={-60} y={-90} width={120} height={150} rx={6} fill="#7C878C" />
    <rect x={-60} y={-90} width={120} height={150} rx={6} fill="none" stroke="#2A3034" strokeWidth={5} />
    <circle cx={0} cy={-46} r={22} fill="#0E1A20" stroke="#2A3034" strokeWidth={5} />
    <circle cx={-6} cy={-52} r={7} fill="#5BE0FF" opacity={0.35} />
    <rect x={-60} y={34} width={120} height={14} fill="url(#ev-haz)" />
    <rect x={36} y={-6} width={14} height={34} rx={4} fill="#2A3034" />
    {/* keypad */}
    <rect x={80} y={-40} width={40} height={56} rx={5} fill="#1A1E22" />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={86 + (i % 3) * 10} y={-24 + Math.floor(i / 3) * 11} width={7} height={7} rx={1.5} fill="#8A949A" />)}
    <circle cx={100} cy={-32} r={4} fill={mix("#5A0A0A", "#FF2A2A", led)} />
    <circle cx={100} cy={-32} r={10} fill="#FF2A2A" opacity={0.35 * led} />
    <rect x={-112} y={-84} width={40} height={26} fill="#FFC72C" />
    <text x={-92} y={-66} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={11} fill="#1A1A1A">NO</text>
    <defs>
      <pattern id="ev-haz" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="16" height="16" fill="#1A1420" />
        <rect width="8" height="16" fill="#FFC72C" />
      </pattern>
    </defs>
    <Label x={-110} y={76} w={220} text="SECRET LABS" rot={1.5} />
  </g>
);

/** yellow sticky note with a marker word, drawn on with `p` */
export const StickyNote: React.FC<{ text: string; p: number }> = ({ text, p }) => (
  <g>
    <rect x={-85} y={-75} width={170} height={150} fill="#000" opacity={0.3} transform="translate(6 10)" />
    <rect x={-85} y={-75} width={170} height={150} fill="#FFE45C" />
    <rect x={-85} y={-75} width={170} height={26} fill="#F2D23E" />
    <text x={0} y={26} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontStyle="italic" fontSize={62} transform="rotate(-6)" fill="#C8141E" style={{ clipPath: `inset(0 ${(1 - p) * 100}% 0 0)` }}>{text}</text>
  </g>
);

export const shadowRgba = (o: number) => rgba("#000000", o);
