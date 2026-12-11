/**
 * Part 7 · S24 props: a dusk aerial over open country (oblique, 3/4 view) with a synchrotron, the "old way" to make
 * light like EUV: a ring-shaped building, its tunnel shown as an x-ray glow on the roof, an electron bunch racing
 * round it, and beamline huts sticking out on tangents where the light sprays out. A football pitch drops onto
 * it for scale. Screen coordinates; the plane is projected with a vertical squash (oblique map view).
 */
import React from "react";
import { mix, rgba, rand } from "../../../components/hybrid-kit";
import { SVG } from "./cine";

export const RING = { cx: 960, cy: 640, R: 540, r: 470, tunnel: 505, wall: 34 };
export const SQ = 0.44; // vertical squash of the ground plane
const P = (u: number, v: number) => ({ x: RING.cx + u, y: RING.cy + v * SQ });
const onRing = (rad: number, a: number) => P(Math.cos(a) * rad, Math.sin(a) * rad);

/** SVG path of an ellipse (for the matchMorph out of S24) */
export const ellipsePath = (cx: number, cy: number, rx: number, ry: number, n = 64) =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    return `${i ? "L" : "M"} ${(cx + Math.cos(a) * rx).toFixed(1)} ${(cy + Math.sin(a) * ry).toFixed(1)}`;
  }).join(" ") + " Z";
export const RING_PATH = ellipsePath(RING.cx, RING.cy, RING.R, RING.R * SQ);

const BEAMLINES = 12;
export const beamAngle = (k: number) => (k / BEAMLINES) * Math.PI * 2 + 0.18;

export const DuskLand: React.FC<{ t: number }> = ({ t }) => (
  <svg width={1920} height={1080} style={SVG}>
    <defs>
      <linearGradient id="dl-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#1E1448" />
        <stop offset="0.55" stopColor="#6A2E78" />
        <stop offset="0.85" stopColor="#E0705A" />
        <stop offset="1" stopColor="#FFB070" />
      </linearGradient>
      <linearGradient id="dl-land" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#5A4A6A" />
        <stop offset="0.12" stopColor="#3A3A52" />
        <stop offset="0.5" stopColor="#263040" />
        <stop offset="1" stopColor="#141C28" />
      </linearGradient>
      <radialGradient id="dl-sun" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#FFE6B0" stopOpacity="0.95" />
        <stop offset="0.25" stopColor="#FFB070" stopOpacity="0.5" />
        <stop offset="1" stopColor="#FF8A5A" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect x={-400} y={-300} width={2720} height={580} fill="url(#dl-sky)" />
    <circle cx={1560} cy={262} r={260} fill="url(#dl-sun)" />
    {/* far hills + town lights */}
    <path d="M -400 262 Q -100 214 200 240 T 760 228 T 1300 236 T 1900 222 T 2320 240 L 2320 290 L -400 290 Z" fill="#4A2E5A" />
    {Array.from({ length: 60 }, (_, i) => (
      <circle key={i} cx={rand(`dlt${i}`, -300, 2200)} cy={rand(`dlty${i}`, 246, 276)} r={rand(`dltr${i}`, 1.2, 2.6)} fill={i % 4 ? "#FFD68A" : "#FFFFFF"} opacity={0.5 + 0.4 * Math.sin(t * 0.07 + i)} />
    ))}
    <rect x={-400} y={270} width={2720} height={1100} fill="url(#dl-land)" />
    {/* field patchwork */}
    {Array.from({ length: 7 }, (_, j) =>
      Array.from({ length: 9 }, (_, i) => {
        const u0 = -1500 + i * 360 + (j % 2) * 120, v0 = -820 + j * 300;
        const c = ["#2E4038", "#3A4630", "#2A3644", "#36303E", "#2C3A30"][(i * 3 + j) % 5];
        const a = P(u0, v0), b = P(u0 + 340, v0), c2 = P(u0 + 340, v0 + 280), d = P(u0, v0 + 280);
        if (a.y < 270) return null;
        return <path key={`${i}-${j}`} d={`M ${a.x} ${a.y} L ${b.x} ${b.y} L ${c2.x} ${c2.y} L ${d.x} ${d.y} Z`} fill={c} opacity={0.55} stroke="#1A2230" strokeWidth={3} />;
      })
    )}
    {/* roads */}
    <path d={`M -400 ${RING.cy + 330} L 2320 ${RING.cy + 250}`} stroke="#4A4A5E" strokeWidth={22} />
    <path d={`M -400 ${RING.cy + 330} L 2320 ${RING.cy + 250}`} stroke="#FFD68A" strokeWidth={2} strokeDasharray="20 24" opacity={0.5} />
    <path d={`M 1720 280 L 1500 1100`} stroke="#4A4A5E" strokeWidth={16} />
    {Array.from({ length: 14 }, (_, i) => {
      const x = -300 + i * 190, y = RING.cy + 330 - (i * 190 + 100) * (80 / 2720) - 22;
      return <circle key={i} cx={x} cy={y} r={5} fill="#FFE0A0" opacity={0.85} style={{ filter: "blur(1px)" }} />;
    })}
    {/* tree clumps */}
    {Array.from({ length: 46 }, (_, i) => {
      const u = rand(`dtu${i}`, -1300, 1300), v = rand(`dtv${i}`, -900, 1100);
      const p = P(u, v);
      const inRing = Math.hypot(u, v) < RING.R + 260;
      if (inRing || p.y < 290) return null;
      const s = 0.6 + (p.y - 290) / 900;
      return (
        <g key={i}>
          <ellipse cx={p.x + 16 * s} cy={p.y + 6 * s} rx={24 * s} ry={9 * s} fill="#0A0E16" opacity={0.5} />
          <circle cx={p.x} cy={p.y - 10 * s} r={18 * s} fill="#1E2E2A" />
          <circle cx={p.x - 6 * s} cy={p.y - 15 * s} r={9 * s} fill="#3A4A3A" opacity={0.6} />
        </g>
      );
    })}
  </svg>
);

/** The ring building with its beamline huts. `xray` 0..1 shows the tunnel glow; `e` = electron angle (rad);
 *  `beams` 0..1 lets the light spray out of the beamlines as the bunch passes. */
export const Synchrotron: React.FC<{ xray: number; e: number; beams: number; t: number }> = ({ xray, e, beams, t }) => {
  const { cx, cy, R, r, wall } = RING;
  const ry = (rad: number) => rad * SQ;
  const huts = Array.from({ length: BEAMLINES }, (_, k) => {
    const a = beamAngle(k);
    const base = onRing(R - 6, a);
    const tan = { x: -Math.sin(a), y: Math.cos(a) }; // counter-clockwise tangent in the plane
    const len = 200, w = 22;
    const nx = Math.cos(a), ny = Math.sin(a);
    const pt = (s: number, o: number) => P(Math.cos(a) * (R - 6) + tan.x * s + nx * o, Math.sin(a) * (R - 6) + tan.y * s + ny * o);
    const quad = [pt(0, 0), pt(len, w * 2.2), pt(len, w * 2.2 + w * 2), pt(0, w * 2)];
    // how recently the bunch passed this beamline's mouth
    const since = ((e - a) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
    const flash = Math.exp(-since * 2.2);
    return { a, base, quad, flash, front: Math.sin(a) > -0.2, tip: pt(len + 220, w * 3.6), mouth: pt(0, w) };
  });
  const hutPath = (q: { x: number; y: number }[], dy = 0) => `M ${q[0].x} ${q[0].y + dy} L ${q[1].x} ${q[1].y + dy} L ${q[2].x} ${q[2].y + dy} L ${q[3].x} ${q[3].y + dy} Z`;
  const Hut: React.FC<{ h: (typeof huts)[number] }> = ({ h }) => (
    <g>
      <path d={hutPath(h.quad, 18)} fill="#2A2C40" />
      <path d={hutPath(h.quad)} fill={mix("#B8BCD0", "#FFB070", 0.15)} stroke="#6A6E88" strokeWidth={2} />
    </g>
  );
  const Beam: React.FC<{ h: (typeof huts)[number] }> = ({ h }) => {
    const k = beams * (0.35 + 0.65 * h.flash);
    if (k < 0.02) return null;
    return (
      <g style={{ mixBlendMode: "screen" }}>
        <line x1={h.mouth.x} y1={h.mouth.y - 4} x2={h.tip.x} y2={h.tip.y - 4} stroke="#B46BFF" strokeWidth={16} strokeOpacity={0.35 * k} strokeLinecap="round" style={{ filter: "blur(6px)" }} />
        <line x1={h.mouth.x} y1={h.mouth.y - 4} x2={h.tip.x} y2={h.tip.y - 4} stroke="#F0DCFF" strokeWidth={3} strokeOpacity={0.9 * k} strokeLinecap="round" />
      </g>
    );
  };
  const ep = onRing(RING.tunnel, e);
  const trail = Array.from({ length: 10 }, (_, i) => onRing(RING.tunnel, e - i * 0.05));
  return (
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <clipPath id="sy-in"><ellipse cx={cx} cy={cy} rx={r} ry={ry(r)} /></clipPath>
        <linearGradient id="sy-roof" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#D8D6E4" />
          <stop offset="1" stopColor="#A8A8C0" />
        </linearGradient>
      </defs>
      {/* back huts */}
      {huts.filter((h) => !h.front).map((h, i) => <Hut key={i} h={h} />)}
      {/* shadow + outer wall */}
      <ellipse cx={cx + 60} cy={cy + wall + 18} rx={R + 20} ry={ry(R) + 14} fill="#05080E" opacity={0.45} style={{ filter: "blur(12px)" }} />
      <ellipse cx={cx} cy={cy + wall} rx={R} ry={ry(R)} fill="#3A3A52" />
      {Array.from({ length: 40 }, (_, i) => {
        const a = (i / 40) * Math.PI;
        const p = onRing(R, a);
        return <rect key={i} x={p.x - 5} y={p.y + 8} width={10} height={6} rx={2} fill="#FFD68A" opacity={0.55 + 0.35 * Math.sin(i * 1.7)} />;
      })}
      {/* roof ring */}
      <path d={`${ellipsePath(cx, cy, R, ry(R))} ${ellipsePath(cx, cy, r, ry(r))}`} fill="url(#sy-roof)" fillRule="evenodd" />
      <ellipse cx={cx} cy={cy} rx={R} ry={ry(R)} fill="none" stroke="#FFFFFF" strokeOpacity={0.5} strokeWidth={3} />
      {/* inner wall (far side) + the sunken courtyard */}
      <ellipse cx={cx} cy={cy} rx={r} ry={ry(r)} fill="#4A4A62" />
      <g clipPath="url(#sy-in)">
        <ellipse cx={cx} cy={cy + wall} rx={r} ry={ry(r)} fill="#24342E" />
        {Array.from({ length: 9 }, (_, i) => <ellipse key={i} cx={cx + rand(`syc${i}`, -300, 300)} cy={cy + wall + rand(`sycy${i}`, -70, 90)} rx={rand(`sycr${i}`, 14, 26)} ry={rand(`sycr${i}`, 14, 26) * 0.8} fill="#1A2A22" />)}
      </g>
      {/* the tunnel: an x-ray glow under the roof */}
      {xray > 0.01 ? (
        <g opacity={xray}>
          <ellipse cx={cx} cy={cy} rx={RING.tunnel} ry={ry(RING.tunnel)} fill="none" stroke="#B46BFF" strokeWidth={18} strokeOpacity={0.35} style={{ filter: "blur(6px)" }} />
          <ellipse cx={cx} cy={cy} rx={RING.tunnel} ry={ry(RING.tunnel)} fill="none" stroke="#E9C4FF" strokeWidth={3} strokeDasharray="10 8" strokeDashoffset={-t * 2} />
          {/* the bunch of electrons */}
          {trail.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={9 - i * 0.7} fill="#E9C4FF" opacity={(1 - i / 10) * 0.7} />)}
          <circle cx={ep.x} cy={ep.y} r={26} fill="#B46BFF" opacity={0.5} style={{ filter: "blur(8px)" }} />
          <circle cx={ep.x} cy={ep.y} r={8} fill="#FFFFFF" />
        </g>
      ) : null}
      {/* front huts + every beam */}
      {huts.filter((h) => h.front).map((h, i) => <Hut key={i} h={h} />)}
      {huts.map((h, i) => <Beam key={i} h={h} />)}
    </svg>
  );
};

/** A football pitch in the same plane, centred on the ring (stripes + white lines); `drop` lifts it before it lands. */
export const Pitch: React.FC<{ p: number; drop: number }> = ({ p, drop }) => {
  if (p <= 0.01) return null;
  const U = 480, V = 312; // ≈ 105 m × 68 m
  const q = (u: number, v: number) => {
    const pt = P(u, v);
    return `${pt.x} ${pt.y - drop}`;
  };
  const rect = (u0: number, v0: number, u1: number, v1: number) => `M ${q(u0, v0)} L ${q(u1, v0)} L ${q(u1, v1)} L ${q(u0, v1)} Z`;
  const circ = (cu: number, cv: number, rr: number) =>
    Array.from({ length: 40 }, (_, i) => {
      const a = (i / 40) * Math.PI * 2;
      return `${i ? "L" : "M"} ${q(cu + Math.cos(a) * rr, cv + Math.sin(a) * rr)}`;
    }).join(" ") + " Z";
  return (
    <svg width={1920} height={1080} style={SVG} opacity={Math.min(1, p)}>
      <path d={rect(-U - 30, -V - 30, U + 30, V + 30)} fill="#05080E" opacity={0.25} transform={`translate(30 ${drop * 0.6 + 14})`} style={{ filter: "blur(10px)" }} />
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d={rect(-U + (i * 2 * U) / 12, -V, -U + ((i + 1) * 2 * U) / 12, V)} fill={i % 2 ? "#3E8A4A" : "#4A9A54"} opacity={0.82} />
      ))}
      <g fill="none" stroke="#FFFFFF" strokeWidth={4} strokeOpacity={0.95}>
        <path d={rect(-U, -V, U, V)} />
        <path d={`M ${q(0, -V)} L ${q(0, V)}`} />
        <path d={circ(0, 0, 92)} />
        <path d={rect(-U, -202, -U + 165, 202)} />
        <path d={rect(U - 165, -202, U, 202)} />
        <path d={rect(-U, -92, -U + 55, 92)} />
        <path d={rect(U - 55, -92, U, 92)} />
      </g>
      <path d={rect(-U - 22, -37, -U, 37)} fill="#FFFFFF" opacity={0.85} />
      <path d={rect(U, -37, U + 22, 37)} fill="#FFFFFF" opacity={0.85} />
      <path d={rect(-U, -V, U, V)} fill={rgba("#FFFFFF", 0.06)} />
    </svg>
  );
};
