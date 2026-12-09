/**
 * Part 4 · S12 — props for the lead's home lab: a worn 1937 science-fiction hardback (painted cover:
 * a star wrapped in a lattice of rings), retro "pulp" idea cards (wrist communicator, picture-phone)
 * that land on her real phone and laptop, the crossed-out LAB tag, and marker additions on her
 * whiteboard (warm swarm rings around the seven stars, a lightning bolt and a question mark).
 * No titles, authors or brands anywhere.
 */
import React from "react";
import { getLength } from "@remotion/paths";
import { WB, STARS, CIRCLED } from "./homelab";
import { FONT } from "./space";

const SVG: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };
export const BOOK = { w: 210, h: 256, art: { dx: 0, dy: -22, r: 52 } };

/** The hardback, front cover toward us, centred at (x, y). `tilt` deg, `s` scale. */
export const PulpBook: React.FC<{ x: number; y: number; s?: number; tilt?: number; frame: number }> = ({ x, y, s = 1, tilt = 0, frame }) => {
  const { w, h, art } = BOOK;
  return (
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <radialGradient id="pb-sky" cx="0.5" cy="0.45" r="0.6">
          <stop offset="0" stopColor="#1E6A72" />
          <stop offset="1" stopColor="#0B2E3A" />
        </radialGradient>
        <radialGradient id="pb-star">
          <stop offset="0" stopColor="#FFF6D0" />
          <stop offset="0.5" stopColor="#FFC94A" />
          <stop offset="1" stopColor="#F07A2A" />
        </radialGradient>
        <clipPath id="pb-cover">
          <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={12} />
        </clipPath>
        <clipPath id="pb-art">
          <circle cx={art.dx} cy={art.dy} r={art.r} />
        </clipPath>
      </defs>
      <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
        {/* page block + spine edge */}
        <rect x={-w / 2 + 8} y={-h / 2 + 8} width={w} height={h} rx={10} fill="#E9DDBE" />
        <rect x={-w / 2 + 8} y={-h / 2 + 8} width={w} height={h} rx={10} fill="none" stroke="#C9B48E" strokeWidth={2} strokeDasharray="1 4" />
        {/* cover */}
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={12} fill="#14485A" />
        <rect x={-w / 2} y={-h / 2} width={24} height={h} rx={10} fill="#0E3442" />
        <rect x={-w / 2 + 24} y={-h / 2} width={6} height={h} fill="#2A6A7A" />
        <rect x={-w / 2} y={-h / 2} width={w} height={12} rx={6} fill="#3A8A96" opacity={0.6} />
        {/* sunburst behind the art */}
        <g clipPath="url(#pb-cover)">
        {Array.from({ length: 16 }, (_, i) => (
          <path key={i} d={`M ${art.dx} ${art.dy} L ${art.dx + Math.cos((i / 16) * Math.PI * 2) * 150} ${art.dy + Math.sin((i / 16) * Math.PI * 2) * 150} L ${art.dx + Math.cos((i / 16 + 0.025) * Math.PI * 2) * 150} ${art.dy + Math.sin((i / 16 + 0.025) * Math.PI * 2) * 150} Z`} fill="#E08A2A" opacity={0.16} />
        ))}
        </g>
        {/* the painted art: a star wrapped in rings */}
        <circle cx={art.dx} cy={art.dy} r={art.r + 6} fill="#E8C878" />
        <circle cx={art.dx} cy={art.dy} r={art.r} fill="url(#pb-sky)" />
        <g clipPath="url(#pb-art)">
          {Array.from({ length: 14 }, (_, i) => (
            <circle key={i} cx={art.dx - 50 + ((i * 37) % 100)} cy={art.dy - 50 + ((i * 53) % 100)} r={1.6} fill="#FFF6E2" opacity={0.4 + 0.5 * Math.abs(Math.sin(frame / 30 + i))} />
          ))}
          <circle cx={art.dx} cy={art.dy} r={18} fill="url(#pb-star)" />
          {[0, 50, 100, 150].map((r, i) => (
            <ellipse key={r} cx={art.dx} cy={art.dy} rx={38} ry={12 + i * 4} fill="none" stroke="#FFC94A" strokeWidth={3} strokeDasharray="6 5" transform={`rotate(${r + frame * 0.3 * (i % 2 ? -1 : 1)} ${art.dx} ${art.dy})`} opacity={0.85} />
          ))}
        </g>
        {/* title / author blocks (abstract lettering, no words) */}
        <rect x={-74} y={-h / 2 + 18} width={148} height={18} rx={9} fill="#F2E4C4" />
        <rect x={-50} y={-h / 2 + 42} width={100} height={10} rx={5} fill="#F2E4C4" opacity={0.7} />
        <rect x={-w / 2 + 30} y={h / 2 - 56} width={w - 30} height={32} fill="#C9501A" />
        <rect x={-50} y={h / 2 - 46} width={100} height={12} rx={6} fill="#F2E4C4" />
        {/* wear */}
        <path d={`M ${w / 2 - 30} ${-h / 2} L ${w / 2} ${-h / 2 + 30} L ${w / 2} ${-h / 2 + 12} Q ${w / 2} ${-h / 2} ${w / 2 - 12} ${-h / 2} Z`} fill="#3A8A96" opacity={0.7} />
        <rect x={-w / 2 + 40} y={h / 2 - 20} width={70} height={6} rx={3} fill="#0B2E3A" opacity={0.6} />
      </g>
    </svg>
  );
};

/** Her thumbs over the cover edges (drawn on top of the book). */
export const Thumbs: React.FC<{ a: { x: number; y: number }; b: { x: number; y: number }; o?: number }> = ({ a, b, o = 1 }) => (
  <svg width={1920} height={1080} style={SVG}>
    {[a, b].map((p, i) => (
      <g key={i} opacity={o}>
        <ellipse cx={p.x} cy={p.y} rx={17} ry={24} fill="#F5B396" transform={`rotate(${i ? -20 : 20} ${p.x} ${p.y})`} />
        <ellipse cx={p.x - 3} cy={p.y - 8} rx={7} ry={9} fill="#FFD6C2" opacity={0.8} />
      </g>
    ))}
  </svg>
);

/** Crossed-out LAB tag (flask icon + word); `strike` 0..1. */
export const LabTag: React.FC<{ strike: number }> = ({ strike }) => (
  <div style={{ position: "relative", padding: "14px 30px 14px 22px", borderRadius: 999, background: "rgba(18,12,52,0.9)", display: "flex", alignItems: "center", gap: 16 }}>
    <svg width={44} height={52} viewBox="0 0 44 52">
      <path d="M 15 4 H 29 M 17 4 V 20 L 4 44 Q 2 50 9 50 H 35 Q 42 50 40 44 L 27 20 V 4" fill="#2FD5C8" stroke="#7FF0E2" strokeWidth={4} strokeLinejoin="round" />
      <path d="M 9 38 H 35 L 40 46 Q 41 50 35 50 H 9 Q 3 50 4 46 Z" fill="#E2368F" />
    </svg>
    <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 40, letterSpacing: "0.08em", color: "#F2EEFF" }}>LAB</span>
    <svg width={220} height={90} style={{ position: "absolute", left: 0, top: -6, overflow: "visible" }}>
      <path d="M 6 70 L 196 14" stroke="#FF3D6A" strokeWidth={10} strokeLinecap="round" strokeDasharray="200 200" strokeDashoffset={200 * (1 - strike)} />
    </svg>
  </div>
);

/** Retro pulp idea card: 0 = wrist communicator, 1 = picture-phone. */
export const PulpCard: React.FC<{ kind: 0 | 1; frame: number }> = ({ kind, frame }) => (
  <svg width={230} height={190} viewBox="0 0 230 190" style={{ overflow: "visible" }}>
    <rect x={6} y={8} width={220} height={176} rx={18} fill="#0E0822" opacity={0.35} />
    <rect x={0} y={0} width={220} height={176} rx={18} fill="#F6E7C4" />
    {Array.from({ length: 40 }, (_, i) => (
      <circle key={i} cx={14 + (i % 10) * 21} cy={14 + Math.floor(i / 10) * 21} r={3} fill="#E9B44A" opacity={0.35} />
    ))}
    <rect x={0} y={140} width={220} height={36} rx={0} fill="#C9501A" />
    <rect x={0} y={158} width={220} height={18} rx={18} fill="#C9501A" />
    <text x={110} y={165} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={20} letterSpacing="0.14em" fill="#FFF3E6">
      SCI-FI FIRST
    </text>
    {kind === 0 ? (
      <g>
        {/* arm + chunky wrist communicator + zig-zag waves */}
        <rect x={20} y={74} width={150} height={44} rx={22} fill="#5AA0C8" />
        <rect x={20} y={74} width={150} height={12} rx={6} fill="#8CC8E8" />
        <rect x={92} y={54} width={64} height={78} rx={14} fill="#3A3444" />
        <rect x={100} y={62} width={48} height={40} rx={8} fill="#2FD5C8" />
        <circle cx={124} cy={116} r={6} fill="#FF3D6A" />
        {[0, 1, 2].map((k) => (
          <path key={k} d={`M ${160 + k * 14} ${48 - k * 10} l 8 -8 l -6 -4 l 8 -8`} stroke="#E2368F" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.4 + 0.6 * Math.abs(Math.sin(frame / 8 + k))} />
        ))}
      </g>
    ) : (
      <g>
        {/* boxy picture-phone with a face on screen + antenna */}
        <path d="M 110 20 L 84 4 M 110 20 L 136 4" stroke="#3A3444" strokeWidth={5} strokeLinecap="round" />
        <rect x={50} y={20} width={120} height={102} rx={18} fill="#8A5A3A" />
        <rect x={50} y={20} width={120} height={12} rx={6} fill="#B07A4A" />
        <rect x={64} y={34} width={76} height={70} rx={12} fill="#2FD5C8" />
        <circle cx={102} cy={62} r={14} fill="#F6E7C4" />
        <path d="M 80 104 Q 102 74 124 104 Z" fill="#F6E7C4" />
        <circle cx={154} cy={50} r={7} fill="#FFC72C" />
        <circle cx={154} cy={74} r={7} fill="#E2368F" />
        <rect x={36} y={118} width={148} height={14} rx={7} fill="#5A3A2A" />
      </g>
    )}
  </svg>
);

// ─── whiteboard additions (background-layer coords, same as LabWall) ──────────
const BOLT = `M ${WB.x + 372} ${WB.y + 128} L ${WB.x + 344} ${WB.y + 198} L ${WB.x + 372} ${WB.y + 198} L ${WB.x + 350} ${WB.y + 262}`;
const QMARK = `M ${WB.x + 402} ${WB.y + 162} Q ${WB.x + 404} ${WB.y + 122} ${WB.x + 438} ${WB.y + 122} Q ${WB.x + 474} ${WB.y + 124} ${WB.x + 470} ${WB.y + 160} Q ${WB.x + 466} ${WB.y + 186} ${WB.x + 440} ${WB.y + 200} L ${WB.x + 438} ${WB.y + 226}`;
const BOLT_L = getLength(BOLT);
const Q_L = getLength(QMARK);

/** `rings[i]` 0..1.08 per circled star (warm swarm ring + glow), `bolt`/`q` 0..1 draw-on. */
export const BoardIdeas: React.FC<{ rings: number[]; bolt: number; q: number; frame: number }> = ({ rings, bolt, q, frame }) => (
  <svg width={1920} height={1080} style={SVG}>
    <defs>
      <radialGradient id="bi-warm">
        <stop offset="0" stopColor="#FFC75A" stopOpacity={0.85} />
        <stop offset="0.5" stopColor="#FF9A3A" stopOpacity={0.35} />
        <stop offset="1" stopColor="#FF9A3A" stopOpacity={0} />
      </radialGradient>
    </defs>
    {/* a soft erased patch so the marker reads */}
    <rect x={WB.x + 330} y={WB.y + 112} width={160} height={164} rx={30} fill="#F2EEFF" opacity={Math.min(1, bolt * 3) * 0.92} />
    {CIRCLED.map((k, i) => {
      const s = rings[i];
      if (s <= 0.001) return null;
      const cx = WB.x + STARS[k].x * WB.w;
      const cy = WB.y + STARS[k].y * WB.h;
      return (
        <g key={k}>
          <circle cx={cx} cy={cy} r={22 * Math.min(1, s)} fill="url(#bi-warm)" />
          <circle cx={cx} cy={cy} r={26 * s} fill="none" stroke="#FF8A3A" strokeWidth={4} strokeDasharray="7 6" strokeLinecap="round" transform={`rotate(${frame * 0.6 + i * 40} ${cx} ${cy})`} />
        </g>
      );
    })}
    <path d={BOLT} fill="none" stroke="#FFB21E" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${BOLT_L} ${BOLT_L}`} strokeDashoffset={BOLT_L * (1 - bolt)} />
    <path d={QMARK} fill="none" stroke="#E2368F" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${Q_L} ${Q_L}`} strokeDashoffset={Q_L * (1 - q)} />
    {q > 0.98 ? <circle cx={WB.x + 438} cy={WB.y + 252} r={8 * Math.min(1, (q - 0.98) * 50)} fill="#E2368F" /> : null}
  </svg>
);
/** centre of the whiteboard ideas (for the camera / Part 5 hand-off) */
export const BOARD_FOCUS = { x: WB.x + WB.w / 2, y: WB.y + WB.h / 2 };
