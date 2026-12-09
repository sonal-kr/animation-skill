/**
 * Part 10 · S33/S34 — Tabby's star (2015): a big yellow-white star, a chrome chart recorder whose pen traces the
 * star's brightness on a scrolling paper ribbon (flat, then strange dips of up to 22 %), a light-meter beam from the
 * star to the recorder, a swinging name tag, and the huge ragged "?" shape that passes in front. Also the little
 * light-curve screen on her laptop in S34. Plain SVG, screen space. Brightness is a pure function of the frame.
 */
import React from "react";
import { rand, rgba } from "../../../components/hybrid-kit";
import { FONT } from "./space";

const SVG: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };

// ─── layout ───────────────────────────────────────────────────────────────────
export const STAR = { x: 960, y: 350, r: 170 };
export const PAPER = { y0: 740, y1: 1010, base: 800, scale: 800, penX: 1380, v: 3.2 };

// ─── brightness ───────────────────────────────────────────────────────────────
export type Dip = { c: number; w: number; d: number };
const dipAt = (f: number, { c, w, d }: Dip) => {
  const u = f < c ? (f - c) / (w * 1.35) : (f - c) / (w * 0.7);
  return d * Math.exp(-u * u);
};
/** brightness 0..1 at local frame f, given the dips and the transit of the big shape (its screen x at f) */
export const brightness = (f: number, dips: Dip[], shapeX: (f: number) => number) => {
  const sx = shapeX(f);
  const u = (sx - STAR.x) / 380;
  const transit = 0.2 * Math.exp(-u * u);
  const noise = 0.002 * Math.sin(f / 3.1) + 0.0015 * Math.sin(f / 1.7 + 2);
  return 1 - dips.reduce((a, d) => a + dipAt(f, d), 0) - transit + noise;
};

// ─── the star ─────────────────────────────────────────────────────────────────
export const FStar: React.FC<{ frame: number; b: number }> = ({ frame, b }) => {
  const { x, y, r } = STAR;
  const k = Math.max(0, Math.min(1, (b - 0.7) / 0.3)); // 1 = full, 0 = −30 %
  return (
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <radialGradient id="fs-glow">
          <stop offset="0" stopColor="#FFF3C8" stopOpacity={0.9 * (0.4 + 0.6 * k)} />
          <stop offset="0.4" stopColor="#FFB04A" stopOpacity={0.4 * (0.4 + 0.6 * k)} />
          <stop offset="1" stopColor="#FF9A3A" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="fs-body" cx="0.42" cy="0.38" r="0.7">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.35" stopColor="#FFEDA8" />
          <stop offset="0.8" stopColor="#FFC24A" />
          <stop offset="1" stopColor="#FF9A2A" />
        </radialGradient>
      </defs>
      <circle cx={x} cy={y} r={r * 3.2} fill="url(#fs-glow)" />
      {/* corona spikes */}
      {Array.from({ length: 16 }, (_, i) => {
        const a = (i / 16) * Math.PI * 2 + frame / 400;
        const len = r * (1.25 + 0.12 * Math.sin(frame / 20 + i * 1.7));
        return <line key={i} x1={x + Math.cos(a) * r * 0.9} y1={y + Math.sin(a) * r * 0.9} x2={x + Math.cos(a) * len} y2={y + Math.sin(a) * len} stroke="#FFC96A" strokeWidth={16} strokeLinecap="round" opacity={0.75 * (0.4 + 0.6 * k)} />;
      })}
      <circle cx={x} cy={y} r={r} fill="url(#fs-body)" />
      {/* granulation */}
      {Array.from({ length: 14 }, (_, i) => {
        const a = rand(`fs-a${i}`, 0, Math.PI * 2);
        const d = rand(`fs-d${i}`, 0.1, 0.8) * r;
        return <circle key={i} cx={x + Math.cos(a + frame / 900) * d} cy={y + Math.sin(a + frame / 900) * d} r={rand(`fs-r${i}`, 8, 22)} fill="#FFE2A0" opacity={0.35} />;
      })}
      <path d={`M ${x - r * 0.62} ${y - r * 0.35} A ${r * 0.75} ${r * 0.75} 0 0 1 ${x - r * 0.1} ${y - r * 0.72}`} stroke="#FFFFFF" strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.55} />
      {/* the dimming veil */}
      <circle cx={x} cy={y} r={r + 1} fill="#3A1A40" opacity={Math.min(0.55, (1 - b) * 1.9)} />
    </svg>
  );
};

// ─── the name tag ─────────────────────────────────────────────────────────────
export const NameTag: React.FC<{ x: number; y: number; s: number; swing: number; text: string }> = ({ x, y, s, swing, text }) => {
  if (s <= 0.01) return null;
  return (
    <svg width={1920} height={1080} style={SVG}>
      <g transform={`translate(${x} ${y}) rotate(${swing}) scale(${s})`}>
        <path d="M 0 0 L 0 70" stroke="#FFE9A6" strokeWidth={5} />
        <path d="M -150 70 L 150 70 L 170 110 L 150 150 L -150 150 Q -168 150 -168 132 L -168 88 Q -168 70 -150 70 Z" fill="#FFF3DE" />
        <rect x={-168} y={70} width={338} height={14} rx={7} fill="#FFFFFF" opacity={0.7} />
        <circle cx={144} cy={110} r={9} fill="#C9A27A" />
        <text x={-12} y={124} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={44} fill="#5A2A1A">
          {text}
        </text>
      </g>
    </svg>
  );
};

// ─── the chart recorder ───────────────────────────────────────────────────────
/** `bAt(t)` brightness at local frame t; `rec` 0..1 REC lamp; `jolt` pen kick */
export const ChartRecorder: React.FC<{ frame: number; bAt: (t: number) => number; rec: number; o: number }> = ({ frame, bAt, rec, o }) => {
  if (o <= 0.01) return null;
  const { y0, y1, base, scale, penX, v } = PAPER;
  const yOf = (b: number) => base + (1 - b) * scale;
  const pts: string[] = [];
  for (let x = -20; x <= penX; x += 6) {
    const t = frame - (penX - x) / v;
    pts.push(`${x},${yOf(bAt(t)).toFixed(1)}`);
  }
  const penY = yOf(bAt(frame));
  const grid = Array.from({ length: 26 }, (_, i) => ((i * 80 - frame * v) % 2080 + 2080) % 2080 - 40);
  const blink = rec > 0.5 && Math.floor(frame / 18) % 2 === 0;
  return (
    <svg width={1920} height={1080} style={{ ...SVG, opacity: o }}>
      <defs>
        <linearGradient id="cr-box" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E9E4FF" />
          <stop offset="1" stopColor="#9A90D0" />
        </linearGradient>
      </defs>
      {/* paper ribbon */}
      <rect x={-40} y={y0} width={penX + 80} height={y1 - y0} fill="#FFF8EA" />
      <rect x={-40} y={y0} width={penX + 80} height={10} fill="#FFFFFF" opacity={0.8} />
      {grid.map((gx, i) => (
        <line key={i} x1={gx} y1={y0 + 10} x2={gx} y2={y1} stroke="#F5B3B3" strokeWidth={2} opacity={0.6} />
      ))}
      {[1, 0.9, 0.8].map((b) => (
        <g key={b}>
          <line x1={-40} y1={yOf(b)} x2={penX + 40} y2={yOf(b)} stroke={b === 1 ? "#E0909A" : "#F5B3B3"} strokeWidth={b === 1 ? 3 : 2} strokeDasharray={b === 1 ? undefined : "10 8"} />
          <text x={30} y={yOf(b) - 8} fontFamily={FONT} fontWeight={900} fontSize={24} fill="#C9707A">
            {Math.round(b * 100)}%
          </text>
        </g>
      ))}
      <rect x={-40} y={y1 - 14} width={penX + 80} height={14} fill="#E8D2B0" opacity={0.7} />
      {/* the trace */}
      <polyline points={pts.join(" ")} fill="none" stroke="#3A1A80" strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
      {/* the recorder box with pen arm */}
      <rect x={penX + 30} y={y0 - 70} width={460} height={y1 - y0 + 140} rx={40} fill="url(#cr-box)" />
      <rect x={penX + 30} y={y0 - 70} width={460} height={18} rx={9} fill="#FFFFFF" opacity={0.6} />
      <rect x={penX + 56} y={y0 + 20} width={34} height={y1 - y0 - 40} rx={17} fill="#5A4BB0" />
      <circle cx={penX + 230} cy={(y0 + y1) / 2} r={30} fill="#5A4BB0" />
      <path d={`M ${penX + 230} ${(y0 + y1) / 2} L ${penX + 6} ${penY}`} stroke="#8A80C8" strokeWidth={14} strokeLinecap="round" />
      <circle cx={penX + 230} cy={(y0 + y1) / 2} r={14} fill="#E9E4FF" />
      <path d={`M ${penX + 6} ${penY} l -14 -10 l 0 20 Z`} fill="#3A1A80" />
      <circle cx={penX} cy={penY} r={7} fill="#3A1A80" />
      {/* light meter + REC lamp */}
      <rect x={penX + 300} y={y0 - 40} width={150} height={90} rx={20} fill="#2A2160" />
      <circle cx={penX + 340} cy={y0 + 5} r={24} fill="#160838" />
      <circle cx={penX + 340} cy={y0 + 5} r={14} fill={rgba("#FFE9A6", 0.5 + 0.4 * bAt(frame) - 0.4)} />
      <circle cx={penX + 410} cy={y0 + 5} r={14} fill={blink ? "#FF3D6A" : "#5A2238"} />
      {blink ? <circle cx={penX + 410} cy={y0 + 5} r={26} fill="#FF3D6A" opacity={0.3} /> : null}
      {[0, 1, 2].map((k) => (
        <circle key={k} cx={penX + 330 + k * 50} cy={y1 + 30} r={16} fill="#B3A4F5" />
      ))}
    </svg>
  );
};
/** where a moment (local frame t) sits on the paper now */
export const paperX = (frame: number, t: number) => PAPER.penX - (frame - t) * PAPER.v;
export const paperY = (b: number) => PAPER.base + (1 - b) * PAPER.scale;

/** the light beam from the star to the recorder's light meter */
export const MeterBeam: React.FC<{ frame: number; o: number }> = ({ frame, o }) => {
  if (o <= 0.01) return null;
  const a = { x: STAR.x + 120, y: STAR.y + 120 };
  const b = { x: PAPER.penX + 340, y: PAPER.y0 + 5 };
  return (
    <svg width={1920} height={1080} style={{ ...SVG, opacity: o }}>
      <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#FFE9A6" strokeWidth={4} strokeDasharray="4 22" strokeDashoffset={-frame * 3} strokeLinecap="round" opacity={0.75} />
    </svg>
  );
};

// ─── the huge mystery shape ───────────────────────────────────────────────────
const BLOB = Array.from({ length: 22 }, (_, i) => {
  const a = (i / 22) * Math.PI * 2;
  const r = rand(`mb-${i}`, 0.72, 1.12);
  return { a, r };
});
export const MysteryShape: React.FC<{ x: number; y: number; s: number; frame: number; o: number }> = ({ x, y, s, frame, o }) => {
  if (o <= 0.01) return null;
  const pts = BLOB.map(({ a, r }) => `${(Math.cos(a) * 360 * r).toFixed(1)},${(Math.sin(a) * 230 * r).toFixed(1)}`).join(" ");
  return (
    <svg width={1920} height={1080} style={{ ...SVG, opacity: o }}>
      <g transform={`translate(${x} ${y}) rotate(${-8 + 3 * Math.sin(frame / 50)}) scale(${s})`}>
        <polygon points={pts} fill="#140A2A" opacity={0.74} strokeLinejoin="round" />
        <polygon points={pts} fill="none" stroke="#D8CCFF" strokeWidth={6} strokeDasharray="22 16" strokeDashoffset={-frame * 1.2} strokeLinejoin="round" opacity={0.75} />
        <text x={0} y={46} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={150} fill="#D8CCFF" opacity={0.85}>
          ?
        </text>
      </g>
    </svg>
  );
};

// ─── her laptop, spinning round to face us (S34) ──────────────────────────────
/** laptop lid centred at (x, y), ~290 × 200; `spin` 0 = back to us, 1 = screen to us */
/** `shut` 0..1 folds the lid down onto the base (S36) */
export const LaptopSpin: React.FC<{ x: number; y: number; spin: number; frame: number; lift: number; shut?: number }> = ({ x, y, spin, frame, lift, shut = 0 }) => {
  const c = Math.cos(spin * Math.PI);
  const sx = Math.max(0.04, Math.abs(c));
  const front = c < 0;
  const W = 290;
  const H = 200;
  // the little light curve on the screen: flat, a few dips, one deep one
  const curve = Array.from({ length: 50 }, (_, i) => {
    const u = i / 49;
    const d = 0.08 * Math.exp(-(((u - 0.28) / 0.04) ** 2)) + 0.05 * Math.exp(-(((u - 0.45) / 0.03) ** 2)) + 0.22 * Math.exp(-(((u - 0.72) / 0.06) ** 2));
    return `${(-W / 2 + 24 + u * (W - 48)).toFixed(1)},${(-40 + d * 420 + 2 * Math.sin(i * 1.9 + frame / 6)).toFixed(1)}`;
  }).join(" ");
  return (
    <svg width={1920} height={1080} style={SVG}>
      <g transform={`translate(${x} ${y - lift}) scale(${sx} 1)`}>
        <g transform={`translate(0 ${H / 2 + 14}) scale(1 ${Math.max(0.06, 1 - 0.92 * shut)}) translate(0 ${-(H / 2 + 14)})`}>
        {front ? (
          <g>
            <rect x={-W / 2 - 14} y={-H / 2 - 14} width={W + 28} height={H + 28} rx={22} fill="#C9BFF5" />
            <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={12} fill="#0E0A2E" />
            <line x1={-W / 2 + 20} y1={-40} x2={W / 2 - 20} y2={-40} stroke="#5A4BB0" strokeWidth={2} strokeDasharray="6 6" />
            <polyline points={curve} fill="none" stroke="#FFE9A6" strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" />
            <rect x={W * 0.22 - 4} y={-46} width={50} height={104} rx={10} fill="none" stroke="#FF5A7A" strokeWidth={4} />
            <text x={W * 0.22 + 21} y={82} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={24} fill="#FF5A7A">
              −22%
            </text>
            <circle cx={-W / 2 + 34} cy={-H / 2 + 26} r={12} fill="#FFF3C8" />
            <rect x={-W / 2} y={-H / 2} width={W} height={18} rx={9} fill="#FFFFFF" opacity={0.08} />
          </g>
        ) : (
          <g>
            <rect x={-W / 2 - 14} y={-H / 2 - 14} width={W + 28} height={H + 28} rx={22} fill="#C9BFF5" />
            <rect x={-W / 2 - 14} y={-H / 2 - 14} width={W + 28} height={24} rx={12} fill="#E9E4FF" opacity={0.8} />
            <circle cx={0} cy={0} r={22} fill="#B3A4F5" />
            <rect x={-60} y={44} width={50} height={26} rx={8} fill="#FFC72C" transform="rotate(-8 -35 57)" />
          </g>
        )}
        </g>
        {/* the base, a thin wedge under the lid */}
        <path d={`M ${-W / 2 - 24} ${H / 2 + 14} L ${W / 2 + 24} ${H / 2 + 14} L ${W / 2 + 34} ${H / 2 + 34} L ${-W / 2 - 34} ${H / 2 + 34} Z`} fill="#A896F0" />
      </g>
    </svg>
  );
};
