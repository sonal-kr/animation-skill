/**
 * Part 12 · S42 — the internet did not wait: generic social-post bubbles (no real platforms, no brand marks) with a
 * cartoon alien-head avatar, a shouty headline and like / share counts; plus the team's wall-screen pieces (the
 * "ALIENS?" headline that gets struck out, and a magnifier lens).
 */
import React from "react";
import { FONT } from "./space";

/** a cartoon alien head avatar (no outlines; tinted shading) */
export const AlienFace: React.FC<{ size: number; hue?: string }> = ({ size, hue = "#5CFF4A" }) => (
  <svg width={size} height={size} viewBox="-50 -50 100 100" style={{ display: "block" }}>
    <circle r={50} fill="#1E0C66" />
    <path d="M -30 -6 C -30 -40 30 -40 30 -6 C 30 18 12 36 0 38 C -12 36 -30 18 -30 -6 Z" fill={hue} />
    <path d="M -30 -6 C -30 -40 0 -40 0 -36 C -16 -30 -24 -16 -24 0 Z" fill="#FFFFFF" opacity={0.3} />
    <ellipse cx={-12} cy={2} rx={10} ry={6} fill="#120830" transform="rotate(25 -12 2)" />
    <ellipse cx={12} cy={2} rx={10} ry={6} fill="#120830" transform="rotate(-25 12 2)" />
    <circle cx={-14} cy={0} r={2.4} fill="#FFFFFF" />
    <circle cx={10} cy={0} r={2.4} fill="#FFFFFF" />
  </svg>
);

export type Post = { text: string; x: number; y: number; rot: number; from: { x: number; y: number }; likes: string; hue: string; bg: string };

/** one post bubble (screen space); place it with a KineticWrapper */
export const PostBubble: React.FC<{ p: Post; frame: number }> = ({ p, frame }) => (
  <div
    style={{
      transform: `translate(-50%, -50%) rotate(${p.rot}deg)`,
      display: "flex",
      alignItems: "center",
      gap: 16,
      padding: "14px 24px 14px 14px",
      borderRadius: 30,
      background: p.bg,
      boxShadow: "0 10px 0 rgba(30,12,102,0.45), 0 24px 40px rgba(30,12,102,0.35)",
      fontFamily: FONT,
      whiteSpace: "nowrap",
    }}
  >
    <AlienFace size={64} hue={p.hue} />
    <div>
      <div style={{ fontWeight: 900, fontSize: 36, color: "#1E0C66", lineHeight: 1.05 }}>{p.text}</div>
      <div style={{ display: "flex", gap: 18, marginTop: 6, fontWeight: 800, fontSize: 22, color: "#6A3BE0" }}>
        <span style={{ color: "#E2368F" }}>♥ {p.likes}</span>
        <span>{frame % 20 < 10 ? "sharing…" : "sharing… ●"}</span>
      </div>
    </div>
  </div>
);

export const POSTS: Post[] = [
  { text: "ALIENS FOUND?!", x: 420, y: 250, rot: -6, from: { x: -500, y: 0 }, likes: "48K", hue: "#5CFF4A", bg: "#FFFFFF" },
  { text: "7 ALIEN STARS!!", x: 1500, y: 210, rot: 5, from: { x: 500, y: 0 }, likes: "91K", hue: "#2FE8F5", bg: "#FFF6C8" },
  { text: "MEGASTRUCTURES?!", x: 980, y: 120, rot: -2, from: { x: 0, y: -400 }, likes: "120K", hue: "#5CFF4A", bg: "#FFFFFF" },
  { text: "we are NOT alone", x: 360, y: 560, rot: 4, from: { x: -500, y: 0 }, likes: "33K", hue: "#FFC93A", bg: "#E9E4FF" },
  { text: "they built swarms!!", x: 1560, y: 520, rot: -5, from: { x: 500, y: 0 }, likes: "64K", hue: "#5CFF4A", bg: "#FFFFFF" },
  { text: "ALIENS. OBVIOUSLY.", x: 960, y: 420, rot: 3, from: { x: 0, y: 400 }, likes: "210K", hue: "#E2368F", bg: "#FFF6C8" },
  { text: "share before it's gone!", x: 640, y: 820, rot: -4, from: { x: -300, y: 400 }, likes: "12K", hue: "#2FE8F5", bg: "#FFFFFF" },
  { text: "ALIEN SKY MAP", x: 1330, y: 800, rot: 6, from: { x: 300, y: 400 }, likes: "75K", hue: "#5CFF4A", bg: "#E9E4FF" },
];

/** the shouty "ALIENS?" headline on the team's wall screen (sky coordinates), struck through by `strike` 0..1 */
export const AliensHeadline: React.FC<{ s: number; strike: number; frame: number }> = ({ s, strike, frame }) => {
  if (s <= 0.01) return null;
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <g transform={`translate(960 540) scale(${s}) rotate(-4)`}>
        <rect x={-560} y={-150} width={1120} height={300} rx={60} fill="#120830" opacity={0.82} />
        <text x={0} y={70} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={230} fill="#5CFF4A" opacity={0.9 + 0.1 * Math.sin(frame / 3)}>
          ALIENS?
        </text>
        {strike > 0.01 ? (
          <path d={`M -520 30 L ${-520 + 1040 * Math.min(1, strike)} ${30 - 60 * Math.min(1, strike)}`} stroke="#E0303A" strokeWidth={46} strokeLinecap="round" />
        ) : null}
      </g>
    </svg>
  );
};

/** a magnifier lens over (x,y) in sky coordinates; children are drawn magnified inside it */
export const Magnifier: React.FC<{ x: number; y: number; r: number; o: number; children: React.ReactNode }> = ({ x, y, r, o, children }) => {
  if (o <= 0.01) return null;
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: Math.min(1, o) }}>
      <defs>
        <clipPath id="mag-clip">
          <circle cx={x} cy={y} r={r} />
        </clipPath>
      </defs>
      <line x1={x + r * 0.72} y1={y + r * 0.72} x2={x + r * 1.6} y2={y + r * 1.6} stroke="#6A3BE0" strokeWidth={r * 0.22} strokeLinecap="round" />
      <line x1={x + r * 0.72} y1={y + r * 0.72} x2={x + r * 1.6} y2={y + r * 1.6} stroke="#B3A4F5" strokeWidth={r * 0.07} strokeLinecap="round" opacity={0.7} />
      <circle cx={x} cy={y} r={r} fill="#0A0626" />
      <g clipPath="url(#mag-clip)">{children}</g>
      <circle cx={x} cy={y} r={r} fill="none" stroke="#B3A4F5" strokeWidth={r * 0.1} />
      <path d={`M ${x - r * 0.6} ${y - r * 0.4} A ${r * 0.7} ${r * 0.7} 0 0 1 ${x - r * 0.2} ${y - r * 0.68}`} stroke="#FFFFFF" strokeWidth={r * 0.06} strokeLinecap="round" fill="none" opacity={0.6} />
    </svg>
  );
};
