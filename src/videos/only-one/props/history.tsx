/**
 * Part 11 (WHY ONLY ONE) shared props: the CHAPTER FOUR plate as a brass survey benchmark disc (its centre ▲ is the
 * mountain the chapter climbs), the YEAR altimeter (on this mountain, altitude is time) and the archival film look
 * (sepia, flicker, dust, scratches) that fades out as the story reaches 2013.
 */
import React from "react";
import { AbsoluteFill } from "remotion";
import { rand, rgba } from "../../../components/hybrid-kit";
import { FONT, SVG } from "./cine";

export const BRASS = { hi: "#FFE6A0", mid: "#D8A44A", lo: "#7A5420", ink: "#4A2E0E" };

/** the benchmark disc at (cx, cy), radius r; `light` brightens the engraving, `sheen` sweeps a highlight across */
export const BenchmarkDisc: React.FC<{ cx: number; cy: number; r: number; light: number; sheen: number; reveal?: number[]; id: string }> = ({ cx, cy, r, light, sheen, reveal = [1, 1, 1, 1, 1], id }) => {
  const k = r / 450;
  const arcR = 372 * k;
  const engrave = (txt: string, x: number, y: number, size: number, o: number, ls = 6) =>
    o > 0.001 ? (
      <g opacity={Math.min(1, o)}>
        <text x={x} y={y + 3 * k} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={size} letterSpacing={ls * k} fill={BRASS.hi} opacity={0.55}>{txt}</text>
        <text x={x} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={size} letterSpacing={ls * k} fill={BRASS.ink}>{txt}</text>
      </g>
    ) : null;
  return (
    <g>
      <defs>
        <radialGradient id={`${id}-face`} cx="0.38" cy="0.32" r="0.8">
          <stop offset="0" stopColor={BRASS.hi} />
          <stop offset="0.45" stopColor={BRASS.mid} />
          <stop offset="1" stopColor={BRASS.lo} />
        </radialGradient>
        <linearGradient id={`${id}-rim`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFF2C8" />
          <stop offset="0.5" stopColor={BRASS.mid} />
          <stop offset="1" stopColor="#5A3A12" />
        </linearGradient>
        <linearGradient id={`${id}-sheen`} x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity={0} />
          <stop offset="0.5" stopColor="#FFFFFF" stopOpacity={0.55} />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity={0} />
        </linearGradient>
        <clipPath id={`${id}-clip`}><circle cx={cx} cy={cy} r={r} /></clipPath>
        <path id={`${id}-top`} d={`M ${cx - arcR} ${cy} A ${arcR} ${arcR} 0 0 1 ${cx + arcR} ${cy}`} />
        <path id={`${id}-bot`} d={`M ${cx - arcR - 34 * k} ${cy} A ${arcR + 34 * k} ${arcR + 34 * k} 0 0 0 ${cx + arcR + 34 * k} ${cy}`} />
      </defs>
      {/* tinted contact shadow */}
      <ellipse cx={cx + 18 * k} cy={cy + 30 * k} rx={r * 1.02} ry={r * 1.0} fill="#1A0E04" opacity={0.45} style={{ filter: `blur(${18 * k}px)` }} />
      {/* rim + face */}
      <circle cx={cx} cy={cy} r={r} fill={`url(#${id}-rim)`} />
      <circle cx={cx} cy={cy} r={r - 26 * k} fill={`url(#${id}-face)`} />
      <circle cx={cx} cy={cy} r={r - 26 * k} fill="none" stroke={BRASS.lo} strokeWidth={5 * k} opacity={0.7} />
      <circle cx={cx} cy={cy} r={r - 92 * k} fill="none" stroke={BRASS.ink} strokeWidth={4 * k} opacity={0.45} />
      <circle cx={cx} cy={cy} r={r - 96 * k} fill="none" stroke={BRASS.hi} strokeWidth={2 * k} opacity={0.5} />
      {/* patina specks + brushed rings */}
      <g clipPath={`url(#${id}-clip)`}>
        {Array.from({ length: 26 }, (_, i) => <circle key={i} cx={cx + rand(`${id}x${i}`, -r, r)} cy={cy + rand(`${id}y${i}`, -r, r)} r={rand(`${id}r${i}`, 2, 7) * k} fill="#5A8A6A" opacity={0.18} />)}
        {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={cx} cy={cy} r={(60 + i * 22) * k} fill="none" stroke="#FFFFFF" strokeWidth={1} opacity={0.05} />)}
      </g>
      {/* arc lettering */}
      {reveal[0] > 0.001 ? (
        <g opacity={Math.min(1, reveal[0])}>
          <text fontFamily={FONT} fontWeight={900} fontSize={40 * k} letterSpacing={14 * k} fill={BRASS.ink}>
            <textPath href={`#${id}-top`} startOffset="50%" textAnchor="middle">CHAPTER FOUR</textPath>
          </text>
        </g>
      ) : null}
      {reveal[3] > 0.001 ? (
        <g opacity={Math.min(1, reveal[3])}>
          <text fontFamily={FONT} fontWeight={800} fontSize={28 * k} letterSpacing={10 * k} fill={BRASS.ink} opacity={0.85}>
            <textPath href={`#${id}-bot`} startOffset="50%" textAnchor="middle">· ELEVATION IN YEARS ·</textPath>
          </text>
        </g>
      ) : null}
      {/* the survey mark: a ▲ with its centre dot (the chapter's mountain) */}
      {reveal[4] > 0.001 ? (
        <g opacity={Math.min(1, reveal[4])} transform={`translate(${cx} ${cy - 158 * k}) scale(${k})`}>
          <path d="M -40 26 L 0 -40 L 40 26 Z" fill="none" stroke={BRASS.hi} strokeWidth={9} strokeLinejoin="round" opacity={0.6} transform="translate(0 3)" />
          <path d="M -40 26 L 0 -40 L 40 26 Z" fill="none" stroke={BRASS.ink} strokeWidth={9} strokeLinejoin="round" />
          <circle cx={0} cy={6} r={7} fill={BRASS.ink} />
        </g>
      ) : null}
      {engrave("WHY", cx, cy + 32 * k, 132 * k, reveal[1], 10)}
      {engrave("ONLY ONE", cx, cy + 152 * k, 100 * k, reveal[2], 6)}
      {/* engraving catches the light */}
      {light > 0.01 ? (
        <g opacity={light * 0.12} style={{ mixBlendMode: "screen" }}>
          <text x={cx} y={cy + 32 * k} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={132 * k} letterSpacing={10 * k} fill="#FFE0A0" style={{ filter: `blur(${10 * k}px)` }}>WHY</text>
        </g>
      ) : null}
      {/* moving sheen */}
      <g clipPath={`url(#${id}-clip)`}>
        <rect x={cx - r * 1.6 + sheen * r * 3.2 - 140 * k} y={cy - r} width={280 * k} height={2 * r} fill={`url(#${id}-sheen)`} transform={`rotate(18 ${cx} ${cy})`} />
      </g>
      <circle cx={cx} cy={cy} r={r - 2} fill="none" stroke="#FFF6D8" strokeWidth={3 * k} opacity={0.5} />
    </g>
  );
};

export const yearOfY = (y: number) => 1984 + (960 - y) / 135.86;
export const yOfYear = (year: number) => 960 - (year - 1984) * 135.86;

/** the YEAR altimeter (screen space, left edge): ticks 1985 → 2013, a pointer at `year` */
export const YearGauge: React.FC<{ year: number; p: number; hot?: number }> = ({ year, p, hot = 0 }) => {
  if (p <= 0.001) return null;
  const x = 92, top = 170, bot = 900;
  const yy = (yr: number) => bot - ((yr - 1984) / 29) * (bot - top);
  const py = yy(Math.max(1984, Math.min(2013, year)));
  const shown = Math.round(Math.max(1984, Math.min(2013, year)));
  return (
    <svg width={1920} height={1080} style={{ ...SVG, opacity: Math.min(1, p), transform: `translateX(${(1 - Math.min(1, p)) * -120}px)` }}>
      <rect x={x - 34} y={top - 70} width={68} height={bot - top + 110} rx={34} fill="rgba(30,18,6,0.72)" stroke={rgba(BRASS.hi, 0.5)} strokeWidth={3} />
      <text x={x} y={top - 34} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={20} letterSpacing={3} fill={BRASS.hi}>YEAR</text>
      <line x1={x} y1={top} x2={x} y2={bot} stroke={BRASS.mid} strokeWidth={4} strokeLinecap="round" />
      {Array.from({ length: 30 }, (_, i) => {
        const yr = 1984 + i;
        const major = yr % 5 === 0;
        return (
          <g key={i}>
            <line x1={x - (major ? 18 : 9)} y1={yy(yr)} x2={x} y2={yy(yr)} stroke={BRASS.hi} strokeWidth={major ? 3 : 2} opacity={major ? 0.95 : 0.55} />
            {major ? <text x={x + 46} y={yy(yr) + 8} fontFamily={FONT} fontWeight={800} fontSize={22} fill={BRASS.hi} opacity={0.8}>{yr}</text> : null}
          </g>
        );
      })}
      <line x1={x} y1={yy(2013)} x2={x - 22} y2={yy(2013)} stroke="#FFFFFF" strokeWidth={4} />
      {/* pointer + readout */}
      <g transform={`translate(${x} ${py})`}>
        <circle r={12} fill={hot > 0.5 ? "#FFFFFF" : BRASS.hi} />
        <path d="M 16 0 L 34 -14 L 34 14 Z" fill={BRASS.hi} />
        <rect x={34} y={-28} width={124} height={56} rx={14} fill={hot > 0.5 ? "#B46BFF" : "rgba(30,18,6,0.92)"} stroke={BRASS.hi} strokeWidth={3} />
        <text x={96} y={14} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={38} fill="#FFF4D8" style={{ fontVariantNumeric: "tabular-nums" }}>{shown}</text>
      </g>
    </svg>
  );
};

/** archival film: flicker, dust, hair-line scratches, burnt edges; `amount` 0..1 (0 = modern colour) */
export const FilmLook: React.FC<{ frame: number; amount: number }> = ({ frame, amount }) => {
  if (amount <= 0.01) return null;
  const f = Math.floor(frame / 2);
  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity: amount }}>
      <svg width={1920} height={1080} style={SVG}>
        {Array.from({ length: 14 }, (_, i) => (rand(`fd${f}-${i}`) > 0.55 ? <circle key={i} cx={rand(`fx${f}-${i}`, 0, 1920)} cy={rand(`fy${f}-${i}`, 0, 1080)} r={rand(`fr${f}-${i}`, 1, 3.4)} fill={i % 3 ? "#1A0E04" : "#FFF4DC"} opacity={0.5} /> : null))}
        {Array.from({ length: 2 }, (_, i) => (rand(`fs${f}-${i}`) > 0.6 ? <line key={i} x1={rand(`fsx${f}-${i}`, 100, 1820)} y1={0} x2={rand(`fsx${f}-${i}`, 100, 1820) + rand(`fsd${f}`, -8, 8)} y2={1080} stroke="#FFF4DC" strokeWidth={1.2} opacity={0.22} /> : null))}
      </svg>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 55%, rgba(40,20,4,0.55) 100%)" }} />
      <AbsoluteFill style={{ background: "#FFE2B0", opacity: 0.035 * (0.5 + 0.5 * Math.sin(frame * 1.7) * Math.sin(frame * 0.53)), mixBlendMode: "overlay" }} />
    </AbsoluteFill>
  );
};
