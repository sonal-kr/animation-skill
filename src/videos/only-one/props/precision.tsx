/**
 * Part 10 props (S35–S39): precision. Graphite, cyan measurement HUD, amber warnings.
 *  - scanWave / strokePos: the stages' motion (a smoothed triangle for the scan; accelerate → cruise → stop dead).
 *  - StripedBeam: the patterned beam (same drawing as S34's).
 *  - ScopeCard: the SCAN SYNC scope (two traces that lock into one) and the vibration card (flat vs jagged).
 *  - GMeter: a 0–20 g dial with the fighter jet's ≈ 9 g mark.
 *  - FighterJet + Afterburner: a generic delta-wing jet, side view (no markings).
 *  - StageBlock: the wafer stage on its granite bed, with the coin balanced on its edge.
 *  - BoxTruck: a plain box truck, side view.
 * Everything deterministic; drawn with gradients so it stays cheap at 4K.
 */
import React from "react";
import { rgba } from "../../../components/hybrid-kit";
import { FONT, SVG } from "./cine";
import { GATES } from "./litho";
import { Beam, type Pt } from "./lightroad";

export const CYAN = "#5BE0FF";
export const AMBER = "#FFC24A";
export const GRAPHITE = "#14161F";
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/** smoothed triangle wave in −1..1 (constant speed with rounded turnarounds) */
export const scanWave = (t: number, period: number) => (2 / Math.PI) * Math.asin(0.985 * Math.sin((2 * Math.PI * t) / period));

/** one stroke 0..1 → 0..1: hard acceleration over `a`, constant speed, stop dead over `b` */
export function strokePos(u: number, a = 0.2, b = 0.035): number {
  const k = clamp01(u);
  const v = 1 / (1 - a / 2 - b / 2);
  if (k < a) return (v * k * k) / (2 * a);
  if (k < 1 - b) return v * a / 2 + v * (k - a);
  const r = 1 - k;
  return 1 - (v * r * r) / (2 * b);
}
/** speed of strokePos (0..1 of the cruise speed) */
export function strokeSpeed(u: number, a = 0.2, b = 0.035): number {
  if (u <= 0 || u >= 1) return 0;
  if (u < a) return u / a;
  if (u < 1 - b) return 1;
  return (1 - u) / b;
}

/** a beam striped by the chip pattern's lines (dark gaps along it) */
export const StripedBeam: React.FC<{ a: Pt; b: Pt; reveal: number; w: number; id: string; o?: number }> = ({ a, b, reveal, w, id, o = 1 }) => {
  const r = clamp01(reveal);
  if (r <= 0 || o <= 0.001) return null;
  const e = { x: a.x + (b.x - a.x) * r, y: a.y + (b.y - a.y) * r };
  const l = Math.hypot(b.x - a.x, b.y - a.y) || 1;
  const nx = -(b.y - a.y) / l, ny = (b.x - a.x) / l;
  return (
    <g opacity={o}>
      <Beam a={a} b={b} I={0.7} reveal={r} id={id} minW={w} />
      {GATES.map((g, i) => {
        const off = ((g - 500) / 1000) * w * 1.4;
        return <line key={i} x1={a.x + nx * off} y1={a.y + ny * off} x2={e.x + nx * off} y2={e.y + ny * off} stroke="#1A1040" strokeWidth={w * 0.07} strokeOpacity={0.55} strokeLinecap="round" />;
      })}
    </g>
  );
};

/** HUD card with two traces. mode "sync": traces lock into one as `lock` → 1. mode "vibe": `a` jagged, `b` flat. */
export const ScopeCard: React.FC<{
  x: number;
  y: number;
  w?: number;
  title: string;
  labels: [string, string];
  colors: [string, string];
  t: number;
  p: number;
  mode: "sync" | "vibe";
  lock?: number;
  /** vibe mode: amplitude of trace a (0..1) */
  amp?: number;
  badge?: string;
  badgeP?: number;
}> = ({ x, y, w = 600, title, labels, colors, t, p, mode, lock = 0, amp = 0, badge, badgeP = 0 }) => {
  if (p <= 0.01) return null;
  const H = 230, PW = w - 52, PH = 110;
  const N = 90;
  const ptsA: string[] = [], ptsB: string[] = [];
  for (let i = 0; i <= N; i++) {
    const u = i / N, xx = 26 + u * PW;
    if (mode === "sync") {
      const ph = (u * 3 + t / 48) * 2 * Math.PI;
      const ya = PH / 2 - Math.sin(ph) * 36 - (1 - lock) * 20;
      const yb = PH / 2 - Math.sin(ph + (1 - lock) * 0.9) * 36 + (1 - lock) * 20;
      ptsA.push(`${xx},${ya + 62}`);
      ptsB.push(`${xx},${yb + 62}`);
    } else {
      const n = Math.sin(u * 61 + t * 0.9) * 0.5 + Math.sin(u * 23 - t * 1.7) * 0.35 + Math.sin(u * 137 + t * 2.3) * 0.25;
      const env = 0.5 + 0.5 * Math.sin(u * 7 + t * 0.2);
      ptsA.push(`${xx},${62 + PH * 0.3 - n * env * 30 * amp}`);
      ptsB.push(`${xx},${62 + PH * 0.78 + Math.sin(u * 90 + t) * 0.6}`);
    }
  }
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: H, transform: `scale(${Math.min(1.06, p)})`, transformOrigin: "0 0", opacity: Math.min(1, p * 1.5), fontFamily: FONT }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(8,14,24,0.86)", border: `3px solid ${rgba(CYAN, 0.45)}`, borderRadius: 24, boxShadow: `0 0 36px ${rgba(CYAN, 0.25)}` }} />
      <div style={{ position: "absolute", left: 26, top: 14, color: "#BFEFFF", fontWeight: 900, fontSize: 26, letterSpacing: 3 }}>{title}</div>
      <svg width={w} height={H} style={SVG}>
        {[0, 1, 2, 3].map((k) => <line key={k} x1={26} x2={26 + PW} y1={62 + (k * PH) / 3} y2={62 + (k * PH) / 3} stroke={CYAN} strokeOpacity={0.12} strokeWidth={2} />)}
        <polyline points={ptsA.join(" ")} fill="none" stroke={colors[0]} strokeWidth={5} strokeLinejoin="round" opacity={0.95} />
        <polyline points={ptsB.join(" ")} fill="none" stroke={colors[1]} strokeWidth={5} strokeLinejoin="round" opacity={0.95} strokeDasharray={mode === "sync" ? "14 8" : undefined} />
      </svg>
      <div style={{ position: "absolute", left: 26, bottom: 14, display: "flex", gap: 26, fontWeight: 800, fontSize: 22 }}>
        <span style={{ color: colors[0] }}>━ {labels[0]}</span>
        <span style={{ color: colors[1] }}>━ {labels[1]}</span>
      </div>
      {badge && badgeP > 0.01 ? (
        <div style={{ position: "absolute", right: 20, top: 12, transform: `scale(${Math.min(1.1, badgeP)})`, transformOrigin: "100% 0", opacity: Math.min(1, badgeP * 2), padding: "4px 16px", borderRadius: 999, background: rgba(CYAN, 0.18), border: `3px solid ${CYAN}`, color: "#E8FBFF", fontWeight: 900, fontSize: 24, letterSpacing: 2 }}>
          {badge}
        </div>
      ) : null}
    </div>
  );
};

/** a 0–20 g dial (semicircle), needle at `g`, an amber mark at the fighter jet's ≈ 9 g */
export const GMeter: React.FC<{ x: number; y: number; r: number; g: number; label: string; color: string; p: number; mark?: boolean; readout?: string; peak?: number }> = ({ x, y, r, g, label, color, p, mark = true, readout, peak = 0 }) => {
  if (p <= 0.01) return null;
  const ang = (v: number) => Math.PI - (Math.PI * Math.max(0, Math.min(21, v))) / 20;
  const pt = (v: number, rr: number) => ({ x: Math.cos(ang(v)) * rr, y: -Math.sin(ang(v)) * rr });
  const n = pt(g, r * 0.86);
  const arc = (v0: number, v1: number, rr: number) => {
    const a = pt(v0, rr), b = pt(v1, rr);
    return `M ${a.x} ${a.y} A ${rr} ${rr} 0 0 1 ${b.x} ${b.y}`;
  };
  return (
    <svg width={1920} height={1080} style={SVG}>
      <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p)})`} opacity={Math.min(1, p * 1.6)}>
        <path d={`M ${-r - 26} 18 A ${r + 26} ${r + 26} 0 0 1 ${r + 26} 18 Z`} fill="rgba(8,12,22,0.88)" stroke={rgba(color, 0.5)} strokeWidth={3} />
        <path d={arc(0, 9, r)} fill="none" stroke="#2E3A52" strokeWidth={16} />
        <path d={arc(9, 20, r)} fill="none" stroke="#5A2230" strokeWidth={16} />
        {Array.from({ length: 21 }, (_, k) => {
          const a = pt(k, r - 14), b = pt(k, r - (k % 5 === 0 ? 34 : 24));
          return <line key={k} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#AFC2E0" strokeWidth={k % 5 === 0 ? 4 : 2} opacity={0.8} />;
        })}
        {[0, 5, 10, 15, 20].map((k) => {
          const q = pt(k, r - 58);
          return <text key={k} x={q.x} y={q.y + 9} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={24} fill="#CFE0F6">{k}</text>;
        })}
        {mark ? (() => {
          const a = pt(9, r + 12), b = pt(9, r - 30), q = pt(9, r + 34);
          return (
            <g>
              <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={AMBER} strokeWidth={6} strokeLinecap="round" />
              <text x={q.x} y={q.y} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={20} fill={AMBER}>jet</text>
            </g>
          );
        })() : null}
        {peak > 0.5 ? (() => {
          const a = pt(peak, r + 6), b = pt(peak, r - 26), q = pt(peak, r + 30);
          return (
            <g>
              <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={color} strokeWidth={7} strokeLinecap="round" />
              <text x={q.x} y={q.y} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={20} fill={color}>peak</text>
            </g>
          );
        })() : null}
        <line x1={0} y1={0} x2={n.x} y2={n.y} stroke={color} strokeWidth={8} strokeLinecap="round" />
        <circle r={14} fill={color} />
        <text x={0} y={-r * 0.32} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={22} letterSpacing={2} fill="#9FB4D6">g</text>
        <text x={0} y={56} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} letterSpacing={2} fill={color}>{label}</text>
        {readout ? <text x={0} y={92} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={24} fill="#E6EEFA">{readout}</text> : null}
      </g>
    </svg>
  );
};

/** generic delta-wing fighter, side view, nose toward +x, length ≈ 380 at s = 1. `burn` 0..1 = afterburner */
export const FighterJet: React.FC<{ x: number; y: number; s?: number; rot?: number; burn: number; vapor?: number; t: number; id: string }> = ({ x, y, s = 1, rot = 0, burn, vapor = 0, t, id }) => {
  const fl = 0.85 + 0.15 * Math.sin(t * 1.9) + 0.08 * Math.sin(t * 5.3);
  const L = (150 + 120 * burn) * fl;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <defs>
        <linearGradient id={`jt-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C9D2E2" />
          <stop offset="0.5" stopColor="#8E9AB2" />
          <stop offset="1" stopColor="#566078" />
        </linearGradient>
        <linearGradient id={`ab-${id}`} x1="1" y1="0" x2="0" y2="0">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.25" stopColor="#FFE9A8" />
          <stop offset="0.6" stopColor="#FF8A3A" stopOpacity={0.8} />
          <stop offset="1" stopColor="#FF5A2A" stopOpacity={0} />
        </linearGradient>
        <radialGradient id={`vp-${id}`} cx="0.7" cy="0.5" r="0.6">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity={0.7} />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity={0} />
        </radialGradient>
      </defs>
      {/* afterburner */}
      {burn > 0.01 ? (
        <g style={{ mixBlendMode: "screen" }}>
          <path d={`M -196 -13 L ${-196 - L} 0 L -196 13 Z`} fill={`url(#ab-${id})`} opacity={0.9} />
          <path d={`M -196 -7 L ${-196 - L * 0.55} 0 L -196 7 Z`} fill="#FFFFFF" opacity={0.85} />
          {[0.22, 0.4, 0.58].map((k, i) => <ellipse key={i} cx={-196 - L * k} cy={0} rx={9} ry={6 - i} fill="#FFF4D0" opacity={0.75 * burn} />)}
          <ellipse cx={-200 - L * 0.3} cy={0} rx={L * 0.6} ry={34} fill="#FF7A3A" opacity={0.18 * burn} style={{ filter: "blur(12px)" }} />
        </g>
      ) : null}
      {/* tail fin + stabiliser (far side) */}
      <polygon points="-118,-22 -170,-22 -192,-86 -162,-86" fill="#6A748C" />
      <polygon points="-130,6 -182,6 -198,24 -150,20" fill="#4A5266" />
      {/* fuselage */}
      <path d="M 186 0 C 140 -14 70 -24 -20 -25 L -150 -23 L -184 -14 L -184 12 L -150 18 L 40 20 C 110 18 150 10 186 0 Z" fill={`url(#jt-${id})`} />
      <path d="M 186 0 C 140 -14 70 -24 -20 -25 L -150 -23" fill="none" stroke="#E8EEF8" strokeWidth={3} opacity={0.8} />
      {/* canopy */}
      <path d="M 54 -21 C 76 -46 120 -42 142 -12 Z" fill="#2A3A5A" />
      <path d="M 66 -24 C 82 -40 108 -38 122 -22" fill="none" stroke="#9FD8FF" strokeWidth={4} opacity={0.7} />
      {/* intake + wing (near side) */}
      <path d="M 10 -6 L 54 -6 L 54 14 L 10 16 Z" fill="#3A4258" />
      <polygon points="30,4 -128,4 -156,32 -54,36" fill="#7A849C" />
      <polygon points="30,4 -128,4 -132,10 20,9" fill="#B6C0D4" opacity={0.7} />
      {/* nozzle */}
      <rect x={-198} y={-14} width={16} height={27} rx={4} fill="#2A2E3C" />
      {/* panel lines */}
      {[-60, -100, 0, 90].map((px, i) => <line key={i} x1={px} y1={-22} x2={px} y2={16} stroke="#4A5468" strokeWidth={1.5} opacity={0.5} />)}
      {/* vapor cone at high g */}
      {vapor > 0.01 ? <ellipse cx={-20} cy={-6} rx={150} ry={64} fill={`url(#vp-${id})`} opacity={vapor} /> : null}
    </g>
  );
};

/** the wafer stage, side elevation: base y = granite top. Strip-local units. */
export const StageBlock: React.FC<{ x: number; y: number; t: number; hi?: number; coin?: number; streak?: number; id: string }> = ({ x, y, t, hi = 0, coin = 0, streak = 0, id }) => {
  const W = 340, H = 104;
  return (
    <g>
      <defs>
        <linearGradient id={`sb-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4A5068" />
          <stop offset="0.25" stopColor="#2C3044" />
          <stop offset="1" stopColor="#181B28" />
        </linearGradient>
        <linearGradient id={`wf-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6A7AC0" />
          <stop offset="0.35" stopColor="#B98CFF" />
          <stop offset="0.6" stopColor="#8FD8F0" />
          <stop offset="1" stopColor="#4A5A98" />
        </linearGradient>
        <linearGradient id={`cn-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#A8761E" />
          <stop offset="0.45" stopColor="#FFE08A" />
          <stop offset="1" stopColor="#B88422" />
        </linearGradient>
      </defs>
      {/* motion streaks behind the stage */}
      {streak > 0.02 ? Array.from({ length: 5 }, (_, i) => (
        <rect key={i} x={x - W / 2 - 40 - 260 * streak * (0.5 + 0.12 * i) * Math.sign(streak || 1)} y={y - H + 12 + i * 18} width={260 * Math.abs(streak) * (0.5 + 0.12 * i)} height={4} rx={2} fill={CYAN} opacity={0.25 * Math.abs(streak)} />
      )) : null}
      {/* air-bearing glow under the block */}
      <ellipse cx={x} cy={y - 2} rx={W * 0.5} ry={8} fill={CYAN} opacity={0.35} style={{ filter: "blur(5px)" }} />
      <rect x={x - W / 2} y={y - H} width={W} height={H - 6} rx={12} fill={`url(#sb-${id})`} />
      <rect x={x - W / 2 + 8} y={y - H + 4} width={W - 16} height={4} rx={2} fill="#9AA4C6" opacity={0.6} />
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={x - W / 2 + 22 + i * 52} y={y - 40} width={34} height={16} rx={4} fill="#11131E" stroke={rgba(CYAN, 0.5)} strokeWidth={2} />)}
      {/* the interferometer mirror on the right flank */}
      <rect x={x + W / 2 - 6} y={y - H + 14} width={12} height={58} rx={3} fill="#E6ECF8" />
      {/* chuck + wafer */}
      <rect x={x - 150} y={y - H - 12} width={300} height={14} rx={5} fill="#3A4058" />
      <ellipse cx={x} cy={y - H - 13} rx={136} ry={14} fill={`url(#wf-${id})`} />
      <ellipse cx={x} cy={y - H - 13} rx={136} ry={14} fill="none" stroke="#FFFFFF" strokeOpacity={0.5} strokeWidth={2} />
      {/* the coin, balanced on its edge */}
      {coin > 0.01 ? (
        <g opacity={Math.min(1, coin * 2)} transform={`translate(${x} ${y - H - 14 - 46 - 60 * (1 - Math.min(1, coin))})`}>
          {/* face-on: a coin standing on its edge, touching the wafer at one point */}
          <ellipse cx={0} cy={46 + 60 * (1 - Math.min(1, coin))} rx={18} ry={4} fill="#000" opacity={0.35 * Math.min(1, coin)} />
          <circle r={46} fill="#8A5E14" />
          <circle r={44} fill={`url(#cn-${id})`} />
          <circle r={34} fill="none" stroke="#B88422" strokeWidth={4} />
          <path d="M 0 -18 L 5 -6 L 18 -6 L 8 2 L 12 15 L 0 7 L -12 15 L -8 2 L -18 -6 L -5 -6 Z" fill="#B88422" opacity={0.85} />
          <ellipse cx={-14} cy={-18} rx={14} ry={8} fill="#FFFFFF" opacity={0.45} transform="rotate(-30 -14 -18)" />
        </g>
      ) : null}
      {hi > 0.01 ? <rect x={x - W / 2 - 12} y={y - H - 40} width={W + 24} height={H + 44} rx={20} fill="none" stroke={CYAN} strokeWidth={5} strokeDasharray="18 12" opacity={Math.min(1, hi)} transform={`rotate(0)`} strokeDashoffset={-t * 1.5} /> : null}
    </g>
  );
};

/** a plain box truck, side view, driving toward +x; base y = road surface. `spin` = wheel angle (deg) */
export const BoxTruck: React.FC<{ x: number; y: number; s?: number; spin: number; lights?: number; bounce?: number }> = ({ x, y, s = 1, spin, lights = 1, bounce = 0 }) => {
  const wheel = (cx: number) => (
    <g transform={`translate(${cx} -34)`}>
      <circle r={34} fill="#14151C" />
      <circle r={18} fill="#5A6070" />
      <g transform={`rotate(${spin})`}>
        {[0, 60, 120].map((a) => <rect key={a} x={-2.5} y={-16} width={5} height={32} rx={2} fill="#2A2D38" transform={`rotate(${a})`} />)}
      </g>
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={-60} cy={2} rx={300} ry={10} fill="#000" opacity={0.35} style={{ filter: "blur(4px)" }} />
      <g transform={`translate(0 ${bounce})`}>
        {/* the box */}
        <rect x={-330} y={-232} width={400} height={176} rx={10} fill="#E6E8EE" />
        <rect x={-330} y={-232} width={400} height={12} rx={6} fill="#FFFFFF" />
        <rect x={-310} y={-140} width={360} height={14} fill="#5A7AB8" opacity={0.7} />
        {Array.from({ length: 7 }, (_, i) => <line key={i} x1={-330 + i * 57} y1={-222} x2={-330 + i * 57} y2={-58} stroke="#C4C8D4" strokeWidth={2} />)}
        {/* chassis */}
        <rect x={-334} y={-62} width={540} height={18} rx={5} fill="#2A2D38" />
        {/* the cab */}
        <path d="M 80 -56 L 80 -178 L 150 -178 C 176 -178 186 -160 196 -130 L 206 -100 L 206 -56 Z" fill="#2E4C86" />
        <path d="M 96 -168 L 146 -168 C 162 -168 170 -154 178 -128 L 182 -114 L 96 -114 Z" fill="#9FD0F0" opacity={0.85} />
        <rect x={190} y={-92} width={18} height={14} rx={4} fill="#FFF2B0" opacity={0.6 + 0.4 * lights} />
        <rect x={-334} y={-92} width={10} height={16} rx={3} fill="#FF4A4A" opacity={0.7 * lights} />
        {lights > 0.01 ? <path d="M 208 -86 L 420 -120 L 420 -40 Z" fill="#FFF2B0" opacity={0.12 * lights} style={{ filter: "blur(6px)" }} /> : null}
      </g>
      {wheel(-270)}
      {wheel(-190)}
      {wheel(150)}
    </g>
  );
};
