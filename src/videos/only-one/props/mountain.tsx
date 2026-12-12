/**
 * S41 set: the mountain whose altitude is time. One great peak (summit = 2013, the first production machine), a
 * switchback trail whose height is the year (yOfYear), stone milestones every five years, expedition camps where
 * each contender joined the climb (Japan mid-1980s, US labs + Intel 1990s, ASML 1997, Nikon 2000, Canon 2001.5),
 * tiny rope teams carrying violet lanterns (the idea), coins pouring into the US camp, a cloud band, dawn at the top.
 * World units: x 0..2000 around the peak, y 1000 (trailhead) up to -3000 (summit). Company names are plain text.
 */
import React from "react";
import { rand, rgba, mix, shade, light } from "../../../components/hybrid-kit";
import { FONT } from "./cine";
import { yOfYear } from "./history";

export type Pt = { x: number; y: number };
const VIO = "#B46BFF";

/** the trail: altitude = year; legs zigzag every 3 years and narrow toward the top */
export function trailPt(year: number): Pt {
  const y = yOfYear(year);
  const hw = 60 + (760 * (y + 3000)) / 3960;
  const u = (((year - 1984) / 6) % 1 + 1) % 1;
  const tri = 4 * Math.abs(u - 0.5) - 1;
  return { x: 1000 - hw * tri, y };
}
/** +1 when the trail runs right at `year`, -1 when it runs left */
export const trailDir = (year: number) => (trailPt(year + 0.05).x >= trailPt(year).x ? 1 : -1);
export const TRAIL_D = (() => {
  const pts: string[] = [];
  for (let yr = 1983.2; yr <= 2013.001; yr += 0.1) {
    const p = trailPt(Math.max(1984, yr));
    pts.push(`${pts.length ? "L" : "M"} ${(yr < 1984 ? p.x - (1984 - yr) * 200 : p.x).toFixed(1)} ${(yr < 1984 ? 990 : p.y).toFixed(1)}`);
  }
  return pts.join(" ");
})();

/** the trail between two years, as a path (for the lit route) */
export function trailSeg(y0: number, y1: number): string {
  if (y1 <= y0) return "";
  const pts: string[] = [];
  for (let yr = y0; yr < y1; yr += 0.08) pts.push(`${pts.length ? "L" : "M"} ${trailPt(yr).x.toFixed(1)} ${trailPt(yr).y.toFixed(1)}`);
  pts.push(`L ${trailPt(y1).x.toFixed(1)} ${trailPt(y1).y.toFixed(1)}`);
  return pts.join(" ");
}

/** a rock ledge for a camp at (x, y), half-width w (snowy higher up) */
export const Ledge: React.FC<{ x: number; y: number; w: number; snow?: boolean }> = ({ x, y, w, snow = false }) => (
  <g>
    <path d={`M ${x - w} ${y + 6} Q ${x} ${y + 70} ${x + w} ${y + 6} Z`} fill={snow ? "#7A7098" : "#5A4A64"} />
    <ellipse cx={x} cy={y + 6} rx={w} ry={w * 0.11} fill={snow ? "#EEE8F6" : "#8A7A86"} />
    <ellipse cx={x - w * 0.2} cy={y + 2} rx={w * 0.5} ry={w * 0.04} fill="#FFFFFF" opacity={0.18} />
  </g>
);

export const CAMP = {
  jp: { year: 1986, ...trailPt(1986) },
  us: { year: 1993, ...trailPt(1993) },
  asml: { year: 1997, ...trailPt(1997) },
  nikon: { year: 2000, ...trailPt(2000) },
  canon: { year: 2001.5, ...trailPt(2001.5) },
};
export const SUMMIT = { x: 1000, y: -3000 };

const LEFT_RIDGE: Pt[] = [
  { x: 860, y: -3000 }, { x: 800, y: -2830 }, { x: 740, y: -2600 }, { x: 560, y: -2220 }, { x: 420, y: -1820 }, { x: 200, y: -1300 },
  { x: -120, y: -700 }, { x: -520, y: 0 }, { x: -950, y: 600 }, { x: -1600, y: 1150 },
];
const RIGHT_RIDGE: Pt[] = [
  { x: 1140, y: -3000 }, { x: 1200, y: -2850 }, { x: 1300, y: -2560 }, { x: 1470, y: -2150 }, { x: 1680, y: -1700 }, { x: 1920, y: -1150 },
  { x: 2240, y: -500 }, { x: 2640, y: 200 }, { x: 3060, y: 700 }, { x: 3700, y: 1150 },
];
const PEAK_D = `M ${LEFT_RIDGE.slice().reverse().map((p) => `${p.x} ${p.y}`).join(" L ")} L 900 -3040 L 960 -3070 L 1050 -3062 L 1100 -3036 L ${RIGHT_RIDGE.map((p) => `${p.x} ${p.y}`).join(" L ")} L 3700 2400 L -1600 2400 Z`;
const SPINE_D = "M 960 -3070 L 940 -2500 L 880 -1700 L 800 -900 L 660 0 L 520 1150 L -1600 1150 L -1600 2400 L -3000 2400 L -3000 -3400 Z";

/** sky (screen space): dusk with stars in the archive years, dawn at the summit */
export const SkyBack: React.FC<{ dawn: number; t: number; sun: Pt | null }> = ({ dawn, t, sun }) => {
  const top = mix("#1C1A44", "#3A4AA8", dawn), mid = mix("#5A3E7A", "#FF8A7A", dawn), low = mix("#D88A5A", "#FFE0A0", dawn);
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
      <defs>
        <linearGradient id="mt-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="0.6" stopColor={mid} />
          <stop offset="1" stopColor={low} />
        </linearGradient>
        <radialGradient id="mt-sun">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.25" stopColor="#FFF0C0" />
          <stop offset="0.6" stopColor="#FFB060" stopOpacity={0.5} />
          <stop offset="1" stopColor="#FF8A50" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1920} height={1080} fill="url(#mt-sky)" />
      {Array.from({ length: 70 }, (_, i) => (
        <circle key={i} cx={rand(`mst${i}`, 0, 1920)} cy={rand(`msy${i}`, 0, 700)} r={rand(`msr${i}`, 0.8, 2.4)} fill="#FFF6E0" opacity={(1 - dawn) * (0.35 + 0.35 * Math.sin(t / 20 + i))} />
      ))}
      {sun && dawn > 0.01 ? (
        <g opacity={Math.min(1, dawn * 1.5)}>
          <circle cx={sun.x} cy={sun.y} r={520} fill="url(#mt-sun)" />
          <circle cx={sun.x} cy={sun.y} r={70} fill="#FFF8E0" />
        </g>
      ) : null}
    </svg>
  );
};

/** distant ranges (drawn for a parallax plane at p ≈ 0.3) */
export const FarRanges: React.FC<{ dawn: number }> = ({ dawn }) => {
  const c1 = mix("#4A3E6A", "#B07A9A", dawn), c2 = mix("#3A3058", "#8A5A86", dawn);
  const ridge = (seed: string, y0: number, amp: number, step: number) => {
    let d = `M -2600 ${y0 + 900}`;
    for (let x = -2600; x <= 4600; x += step) d += ` L ${x} ${y0 - Math.abs(Math.sin(x * 0.0021 + rand(seed, 0, 6))) * amp - rand(`${seed}${x}`, 0, amp * 0.35)}`;
    return `${d} L 4600 ${y0 + 900} Z`;
  };
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <path d={ridge("fr1", 420, 520, 160)} fill={c1} opacity={0.75} />
      <path d={ridge("fr2", 640, 380, 120)} fill={c2} />
      <rect x={-2600} y={900} width={7200} height={1400} fill={c2} />
    </svg>
  );
};

/** the main peak: rock in three tones, snow above the line, crags, pines, the trail and its milestones */
export const Peak: React.FC<{ dawn: number; trailLit: number; t: number }> = ({ dawn, trailLit }) => {
  const rock = mix("#7A6A8E", "#9A7A8A", dawn), rockLo = mix("#463C66", "#5A3E6A", dawn), rockHi = mix("#B4A0B4", "#FFC8A0", dawn);
  const snow = mix("#EEE8F6", "#FFF0E8", dawn), snowLo = mix("#A8A4D4", "#C89AC0", dawn);
  const snowEdge = (() => {
    let d = "M -2000 -3600 L 4000 -3600 L 4000 -1500";
    for (let x = 4000; x >= -2000; x -= 70) d += ` L ${x} ${-1480 + Math.sin(x * 0.011) * 120 + rand(`sn${x}`, -60, 60) + (x > 1000 ? (x - 1000) * 0.12 : (1000 - x) * 0.2)}`;
    return `${d} Z`;
  })();
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <defs>
        <clipPath id="mt-peak"><path d={PEAK_D} /></clipPath>
        <linearGradient id="mt-rock" x1="0" y1="-3000" x2="0" y2="1100" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={light(rock, 0.1)} />
          <stop offset="1" stopColor={shade(rock, 0.15)} />
        </linearGradient>
      </defs>
      <path d={PEAK_D} fill="url(#mt-rock)" />
      <g clipPath="url(#mt-peak)">
        {/* shadow face (sun from the right) */}
        <path d={SPINE_D} fill={rockLo} opacity={0.75} />
        {/* strata + crags */}
        {Array.from({ length: 34 }, (_, i) => {
          const y = -2900 + i * 120, x = 1000 + rand(`cg${i}`, -900, 900) * Math.min(1, (y + 3100) / 3000);
          const w = rand(`cgw${i}`, 50, 120), h = rand(`cgh${i}`, 14, 30);
          return <path key={i} d={`M ${x - w} ${y + h} Q ${x - w * 0.3} ${y - h * 0.4} ${x + w * 0.1} ${y - h} Q ${x + w * 0.5} ${y} ${x + w} ${y + h * 0.6} Z`} fill={x < 900 ? shade(rockLo, 0.25) : rockHi} opacity={0.22} />;
        })}
        {/* snow (its shadow side tinted) */}
        <path d={snowEdge} fill={snow} />
        <clipPath id="mt-snow"><path d={snowEdge} /></clipPath>
        <path d={SPINE_D} fill={snowLo} opacity={0.7} clipPath="url(#mt-snow)" />
        {/* pines at the foot */}
        {Array.from({ length: 70 }, (_, i) => {
          const x = rand(`pn${i}`, -900, 2900), y = rand(`pny${i}`, 520, 1180), h = rand(`pnh${i}`, 60, 120) * (0.6 + (y - 500) / 1100);
          if (Math.abs(x - trailPt(1984 + (960 - y) / 135.86).x) < 70) return null;
          return <path key={i} d={`M ${x} ${y - h} L ${x + h * 0.32} ${y} L ${x - h * 0.32} ${y} Z`} fill={mix("#2E4A4A", "#3A5A4A", dawn)} opacity={0.9} />;
        })}
      </g>
      {/* sunlit rim on the right ridge */}
      <path d={`M ${RIGHT_RIDGE.map((p) => `${p.x} ${p.y}`).join(" L ")}`} fill="none" stroke={mix("#FFD8A8", "#FFB070", dawn)} strokeWidth={10} opacity={0.35 + 0.45 * dawn} strokeLinejoin="round" />
      {/* the trail */}
      <path d={TRAIL_D} fill="none" stroke={shade(rock, 0.35)} strokeWidth={22} strokeLinejoin="round" strokeLinecap="round" opacity={0.55} />
      <path d={TRAIL_D} fill="none" stroke="#F2E0C0" strokeWidth={5} strokeDasharray="18 16" strokeLinejoin="round" opacity={0.6} />
      {trailLit > 0 ? <path d={TRAIL_D} fill="none" stroke={VIO} strokeWidth={6} strokeLinejoin="round" pathLength={1} strokeDasharray={`${trailLit} 1`} opacity={0.75} /> : null}
      {/* milestones */}
      {[1985, 1990, 1995, 2000, 2005, 2010].map((yr) => {
        const p = trailPt(yr);
        return (
          <g key={yr} transform={`translate(${p.x} ${p.y})`}>
            <path d="M -30 0 L -22 -40 L 0 -52 L 22 -40 L 30 0 Z" fill="#8A7E90" />
            <path d="M -30 0 L -22 -40 L 0 -52 L 0 0 Z" fill="#6A5E74" />
            <rect x={-58} y={-104} width={116} height={48} rx={10} fill="#C8A060" stroke="#6A4A1A" strokeWidth={4} />
            <text x={0} y={-68} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill="#3A2408">{yr}</text>
          </g>
        );
      })}
      {/* the summit plateau's cairn */}
      <path d="M 1086 -3036 L 1094 -3070 L 1104 -3078 L 1114 -3070 L 1122 -3036 Z" fill="#8A7E90" opacity={0.9} />
    </svg>
  );
};

/** cloud band (world units) */
export const Clouds: React.FC<{ t: number; y0: number; y1: number; o?: number; seed: string }> = ({ t, y0, y1, o = 1, seed }) => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: o }}>
    {Array.from({ length: 22 }, (_, i) => {
      const y = rand(`${seed}y${i}`, y0, y1), x = ((rand(`${seed}x${i}`, -1600, 3600) + t * rand(`${seed}v${i}`, 0.3, 1.2)) % 5200) - 1600;
      const w = rand(`${seed}w${i}`, 380, 900);
      return <ellipse key={i} cx={x} cy={y} rx={w} ry={w * 0.16} fill="#F6EEF8" opacity={0.5} style={{ filter: "blur(18px)" }} />;
    })}
  </svg>
);

/** a flag band path between fractions v0..v1 of a flag (x0, y0, w, h) waving with phase */
function band(x0: number, y0: number, w: number, h: number, v0: number, v1: number, ph: number) {
  const n = 10, top: string[] = [], bot: string[] = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n, dy = Math.sin(ph + u * 4) * h * 0.09 * u;
    top.push(`${x0 + u * w} ${y0 + v0 * h + dy}`);
    bot.unshift(`${x0 + u * w} ${y0 + v1 * h + dy}`);
  }
  return `M ${top.join(" L ")} L ${bot.join(" L ")} Z`;
}
export type FlagKind = "jp" | "us" | "nl";
export const Flag: React.FC<{ x: number; y: number; pole: number; w: number; kind: FlagKind; t: number; lower?: number; dir?: 1 | -1 }> = ({ x, y, pole, w, kind, t, lower = 0, dir = 1 }) => {
  const h = w * 0.62, ph = t / 7;
  const fy = y - pole + lower * (pole - h - 6);
  const fx = 0;
  return (
    <g transform={`translate(${x} 0) scale(${dir} 1)`}>
      <rect x={-3} y={y - pole - 6} width={6} height={pole + 6} rx={3} fill="#5A4A3A" />
      <circle cx={0} cy={y - pole - 8} r={6} fill="#D8B060" />
      {kind === "jp" ? (
        <g>
          <path d={band(fx, fy, w, h, 0, 1, ph)} fill="#F6F2EA" />
          <ellipse cx={fx + w * 0.5} cy={fy + h * 0.5 + Math.sin(ph + 2) * h * 0.045} rx={h * 0.27} ry={h * 0.29} fill="#D83040" />
        </g>
      ) : kind === "nl" ? (
        <g>
          <path d={band(fx, fy, w, h, 0, 1 / 3, ph)} fill="#D83040" />
          <path d={band(fx, fy, w, h, 1 / 3, 2 / 3, ph)} fill="#F6F2EA" />
          <path d={band(fx, fy, w, h, 2 / 3, 1, ph)} fill="#2A4AA8" />
        </g>
      ) : (
        <g>
          {Array.from({ length: 7 }, (_, i) => <path key={i} d={band(fx, fy, w, h, i / 7, (i + 1) / 7, ph)} fill={i % 2 ? "#F6F2EA" : "#C83040"} />)}
          <path d={band(fx, fy, w * 0.42, h, 0, 4 / 7, ph)} fill="#2A3A88" />
        </g>
      )}
    </g>
  );
};

/** an A-frame tent at (x, y) (base centre), width w */
export const Tent: React.FC<{ x: number; y: number; w: number; color: string; glow?: number }> = ({ x, y, w, color, glow = 0 }) => {
  const h = w * 0.62;
  return (
    <g>
      <ellipse cx={x + w * 0.08} cy={y + 4} rx={w * 0.62} ry={w * 0.08} fill="#2A1A3A" opacity={0.35} />
      <path d={`M ${x - w / 2} ${y} L ${x} ${y - h} L ${x + w / 2} ${y} Z`} fill={color} />
      <path d={`M ${x - w / 2} ${y} L ${x} ${y - h} L ${x - w * 0.06} ${y} Z`} fill={shade(color, 0.3)} />
      <path d={`M ${x} ${y - h} L ${x + w / 2} ${y}`} stroke={light(color, 0.35)} strokeWidth={Math.max(2, w * 0.04)} strokeLinecap="round" />
      <path d={`M ${x - w * 0.12} ${y} L ${x} ${y - h * 0.55} L ${x + w * 0.12} ${y} Z`} fill={glow > 0 ? mix("#2A1A30", "#FFD890", glow) : "#2A1A30"} />
      <line x1={x} y1={y - h} x2={x} y2={y - h - w * 0.08} stroke="#5A4A3A" strokeWidth={3} />
    </g>
  );
};

/** a violet lantern on a short pole (the idea, carried up the mountain) */
export const Lantern: React.FC<{ x: number; y: number; lit: number; t: number; s?: number; snuff?: number }> = ({ x, y, lit, t, s = 1, snuff = -1 }) => {
  const fl = 0.85 + 0.15 * Math.sin(t * 0.9 + x);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-2.5} y={-58} width={5} height={58} fill="#4A3A2A" />
      <rect x={-11} y={-80} width={22} height={24} rx={6} fill={mix("#3A3048", "#E9D4FF", lit)} stroke="#2A2030" strokeWidth={3} />
      {lit > 0.01 ? (
        <g style={{ mixBlendMode: "screen" }}>
          <circle cx={0} cy={-68} r={70 * lit * fl} fill={VIO} opacity={0.28} style={{ filter: "blur(14px)" }} />
          <circle cx={0} cy={-68} r={18 * lit} fill={VIO} opacity={0.6} />
          <circle cx={0} cy={-68} r={6 * lit} fill="#FFFFFF" />
        </g>
      ) : null}
      {snuff >= 0 && snuff < 40
        ? [0, 1, 2].map((k) => <circle key={k} cx={Math.sin(snuff / 6 + k) * 8} cy={-84 - snuff * 1.6 - k * 14} r={6 + snuff * 0.3 + k * 2} fill="#C8C0D0" opacity={(1 - snuff / 40) * 0.5} />)
        : null}
    </g>
  );
};

/** a tiny climber (feet at x, y), facing dir, height h; `step` drives the walk */
export const Climber: React.FC<{ x: number; y: number; h: number; dir: 1 | -1; jacket: string; step: number; lantern?: number; t: number }> = ({ x, y, h, dir, jacket, step, lantern = 0, t }) => {
  const k = h / 44;
  const sw = Math.sin(step) * 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${dir * k} ${k})`}>
      <line x1={0} y1={-16} x2={-sw} y2={0} stroke="#3A3040" strokeWidth={5} strokeLinecap="round" />
      <line x1={0} y1={-16} x2={sw} y2={0} stroke="#2A2030" strokeWidth={5} strokeLinecap="round" />
      <rect x={-12} y={-34} width={10} height={18} rx={4} fill={shade(jacket, 0.45)} />
      <rect x={-5} y={-36} width={12} height={22} rx={6} fill={jacket} />
      <rect x={-5} y={-36} width={4} height={22} rx={2} fill={light(jacket, 0.3)} />
      <circle cx={2} cy={-41} r={6} fill="#E8B898" />
      <path d="M -4 -43 Q 2 -52 8 -43 Z" fill={shade(jacket, 0.2)} />
      <line x1={6} y1={-28} x2={14} y2={-12 + Math.sin(step) * 2} stroke="#5A4A3A" strokeWidth={2.5} strokeLinecap="round" />
      {lantern > 0 ? (
        <g transform="translate(13 -30)">
          <circle r={30 * lantern} fill={VIO} opacity={0.3} style={{ filter: "blur(8px)", mixBlendMode: "screen" }} />
          <circle r={5} fill="#F2E2FF" opacity={lantern} />
        </g>
      ) : null}
      {void t}
    </g>
  );
};

/** a team strung along the trail: lead at `lead` (year), each next one `gap` years behind; dir from the trail */
export const RopeTeam: React.FC<{ lead: number; n: number; gap?: number; h: number; jacket: string; t: number; lantern?: number; down?: boolean; floor?: number }> = ({ lead, n, gap = 0.3, h, jacket, t, lantern = 0, down = false, floor = 1984 }) => (
  <g>
    {Array.from({ length: n }, (_, k) => {
      const yr = Math.max(floor, down ? lead + k * gap : lead - k * gap);
      const p = trailPt(yr);
      const d = (trailDir(yr) * (down ? -1 : 1)) as 1 | -1;
      return <Climber key={k} x={p.x} y={p.y - 6} h={h} dir={d} jacket={jacket} step={t * 0.45 + k * 1.3} lantern={k === 0 ? lantern : 0} t={t} />;
    })}
  </g>
);

/** a wooden trail sign (world units), pops in with p */
export const TrailSign: React.FC<{ x: number; y: number; title: string; sub?: string; size: number; p: number; accent?: string; flag?: FlagKind }> = ({ x, y, title, sub, size, p, accent = "#3A2408", flag }) => {
  if (p <= 0.001) return null;
  const w = Math.max(title.length * size * 0.62, sub ? sub.length * size * 0.36 : 0) + size * (flag ? 1.9 : 1.0);
  const hh = size * (sub ? 1.95 : 1.35);
  return (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.08, p)})`} opacity={Math.min(1, p * 1.6)}>
      <rect x={-size * 0.12} y={-hh - size * 0.4} width={size * 0.24} height={hh + size * 0.4} fill="#5A3E22" />
      <g transform={`translate(${-w / 2} ${-hh - size * 0.95})`}>
        <rect x={6} y={8} width={w} height={hh} rx={size * 0.18} fill="#1A0E04" opacity={0.35} />
        <rect width={w} height={hh} rx={size * 0.18} fill="#C89A5A" stroke="#5A3A16" strokeWidth={size * 0.08} />
        {Array.from({ length: 3 }, (_, i) => <line key={i} x1={size * 0.2} x2={w - size * 0.2} y1={hh * (0.3 + i * 0.22)} y2={hh * (0.3 + i * 0.22)} stroke="#A87A40" strokeWidth={2} opacity={0.5} />)}
        {flag ? (
          <g transform={`translate(${size * 0.35} ${size * 0.28})`}>
            {flag === "jp" ? (
              <g><rect width={size * 1.1} height={size * 0.72} rx={4} fill="#F6F2EA" /><circle cx={size * 0.55} cy={size * 0.36} r={size * 0.21} fill="#D83040" /></g>
            ) : flag === "nl" ? (
              <g><rect width={size * 1.1} height={size * 0.24} fill="#D83040" /><rect y={size * 0.24} width={size * 1.1} height={size * 0.24} fill="#F6F2EA" /><rect y={size * 0.48} width={size * 1.1} height={size * 0.24} fill="#2A4AA8" /></g>
            ) : (
              <g>{Array.from({ length: 7 }, (_, i) => <rect key={i} y={(i * size * 0.72) / 7} width={size * 1.1} height={(size * 0.72) / 7} fill={i % 2 ? "#F6F2EA" : "#C83040"} />)}<rect width={size * 0.46} height={size * 0.41} fill="#2A3A88" /></g>
            )}
          </g>
        ) : null}
        <text x={flag ? size * 1.65 : w / 2} y={size * 1.0} textAnchor={flag ? "start" : "middle"} fontFamily={FONT} fontWeight={900} fontSize={size} fill={accent}>{title}</text>
        {sub ? <text x={flag ? size * 1.65 : w / 2} y={size * 1.66} textAnchor={flag ? "start" : "middle"} fontFamily={FONT} fontWeight={800} fontSize={size * 0.56} fill="#4A3010">{sub}</text> : null}
      </g>
    </g>
  );
};

/** a cloth banner on two poles (w wide, base at y) */
export const Banner: React.FC<{ x: number; y: number; w: number; h: number; text: string; stripe: string; t: number; p: number; lower?: number }> = ({ x, y, w, h, text, stripe, t, p, lower = 0 }) => {
  if (p <= 0.001) return null;
  const pole = h * 2.6;
  const top = y - pole + lower * (pole - h);
  const sag = (u: number) => Math.sin(Math.PI * u) * h * 0.12 + Math.sin(t / 8 + u * 5) * h * 0.04;
  const edge = (yy: number) => Array.from({ length: 11 }, (_, i) => `${x - w / 2 + (i / 10) * w} ${yy + sag(i / 10)}`).join(" L ");
  const s = Math.min(1.08, p);
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`} opacity={Math.min(1, p * 1.5)}>
      {[x - w / 2, x + w / 2].map((px, k) => <rect key={k} x={px - 5} y={y - pole - 10} width={10} height={pole + 10} rx={5} fill="#4A3A2A" />)}
      <path d={`M ${edge(top)} L ${Array.from({ length: 11 }, (_, i) => `${x + w / 2 - (i / 10) * w} ${top + h + sag(1 - i / 10)}`).join(" L ")} Z`} fill="#F2E6CC" />
      <path d={`M ${edge(top + h - h * 0.16)} L ${Array.from({ length: 11 }, (_, i) => `${x + w / 2 - (i / 10) * w} ${top + h + sag(1 - i / 10)}`).join(" L ")} Z`} fill={stripe} />
      <text x={x} y={top + h * 0.64 + sag(0.5)} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={h * 0.56} letterSpacing={h * 0.05} fill="#2A1A0A">{text}</text>
    </g>
  );
};

/** gold coins pouring from above into a heap at (x, y); `k` = frames since the pour began */
export const CoinPour: React.FC<{ x: number; y: number; k: number; n?: number; drop?: number }> = ({ x, y, k, n = 70, drop = 1100 }) => {
  if (k < 0) return null;
  const FALL = 30;
  const landed = Math.max(0, Math.min(n, Math.floor((k - FALL) / 1.4) + 1));
  const heapH = 10 + landed * 1.6, heapW = 60 + landed * 3.2;
  return (
    <g>
      {landed > 0 ? (
        <g>
          <ellipse cx={x} cy={y + 2} rx={heapW * 1.05} ry={heapW * 0.16} fill="#2A1A0A" opacity={0.3} />
          <path d={`M ${x - heapW} ${y} Q ${x} ${y - heapH * 2} ${x + heapW} ${y} Z`} fill="#C8901A" />
          <path d={`M ${x - heapW * 0.5} ${y - heapH * 0.5} Q ${x} ${y - heapH * 1.5} ${x + heapW * 0.4} ${y - heapH * 0.6}`} stroke="#FFE08A" strokeWidth={5} fill="none" opacity={0.7} />
          {Array.from({ length: Math.min(30, landed) }, (_, i) => {
            const u = rand(`ch${i}`, -0.9, 0.9);
            return <ellipse key={i} cx={x + u * heapW * 0.85} cy={y - (1 - u * u) * heapH * 0.95 + rand(`chy${i}`, 0, 8)} rx={11} ry={5} fill="#FFD25A" stroke="#9A6A10" strokeWidth={2} />;
          })}
        </g>
      ) : null}
      {Array.from({ length: n }, (_, i) => {
        const age = k - i * 1.4;
        if (age < 0 || age > FALL) return null;
        const u = age / FALL;
        const cx = x + rand(`cx${i}`, -heapW * 0.7, heapW * 0.7) * (0.4 + u * 0.6);
        const cy = y - drop + drop * u * u - heapH;
        const turn = Math.cos(age * 0.5 + i);
        return (
          <g key={i}>
            <ellipse cx={cx} cy={cy} rx={13 * Math.max(0.15, Math.abs(turn))} ry={13} fill={turn > 0 ? "#FFD25A" : "#C8901A"} stroke="#8A5A10" strokeWidth={2} />
            <line x1={cx} y1={cy - 34} x2={cx} y2={cy - 12} stroke="#FFE08A" strokeWidth={3} opacity={0.35} />
          </g>
        );
      })}
    </g>
  );
};

export { rgba };
