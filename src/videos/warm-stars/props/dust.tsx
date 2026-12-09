/**
 * Part 11 · S35 — the light bench: a star sends its light down two lanes (a tight blue wave, a long red wave) to two
 * needle gauges. In the middle sits the thing passing in front: first the ragged "?" shape, then a gold solid mirror
 * (both waves come out equally thinner), then the mirror crumbles into a cloud of fine dust grains (the blue wave
 * ricochets off the grains, the red one slips through). Plain SVG, screen space, pure functions of the frame.
 */
import React from "react";
import { rand, rgba } from "../../../components/hybrid-kit";
import { FONT } from "./space";

const SVG: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };

// ─── layout ───────────────────────────────────────────────────────────────────
export const BSTAR = { x: 250, y: 530, r: 118 };
export const OBST = { x: 900, y: 530 };
export const LANE = { x0: 330, x1: 1450, blueY: 330, redY: 730 };
export const GAUGE = { x: 1610, r: 142 };
const smooth = (t: number) => {
  const u = Math.max(0, Math.min(1, t));
  return u * u * (3 - 2 * u);
};
/** a lane's centre line: fans out of the star, then runs straight */
export const laneY = (x: number, target: number) => BSTAR.y + (target - BSTAR.y) * smooth((x - 300) / 300);

// ─── the star ─────────────────────────────────────────────────────────────────
export const BenchStar: React.FC<{ frame: number }> = ({ frame }) => {
  const { x, y, r } = BSTAR;
  return (
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <radialGradient id="bs-glow">
          <stop offset="0" stopColor="#FFF3C8" stopOpacity="0.85" />
          <stop offset="0.45" stopColor="#FFB04A" stopOpacity="0.32" />
          <stop offset="1" stopColor="#FF9A3A" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="bs-body" cx="0.42" cy="0.38" r="0.7">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.4" stopColor="#FFEDA8" />
          <stop offset="0.85" stopColor="#FFC24A" />
          <stop offset="1" stopColor="#FF9A2A" />
        </radialGradient>
      </defs>
      <circle cx={x} cy={y} r={r * (2.9 + 0.08 * Math.sin(frame / 17))} fill="url(#bs-glow)" />
      {Array.from({ length: 14 }, (_, i) => {
        const a = (i / 14) * Math.PI * 2 + frame / 380;
        const len = r * (1.22 + 0.1 * Math.sin(frame / 18 + i * 1.9));
        return <line key={i} x1={x + Math.cos(a) * r * 0.9} y1={y + Math.sin(a) * r * 0.9} x2={x + Math.cos(a) * len} y2={y + Math.sin(a) * len} stroke="#FFC96A" strokeWidth={13} strokeLinecap="round" opacity={0.7} />;
      })}
      <circle cx={x} cy={y} r={r} fill="url(#bs-body)" />
      <path d={`M ${x - r * 0.62} ${y - r * 0.35} A ${r * 0.75} ${r * 0.75} 0 0 1 ${x - r * 0.1} ${y - r * 0.72}`} stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.55} />
    </svg>
  );
};

// ─── a lane of light ──────────────────────────────────────────────────────────
/** `wl` wavelength px; `trans` 0..1 how much gets past the obstacle */
export const WaveLane: React.FC<{ frame: number; target: number; wl: number; color: string; trans: number; o?: number }> = ({ frame, target, wl, color, trans, o = 1 }) => {
  const A = 26;
  const pts: string[] = [];
  const past = (x: number) => 1 - (1 - trans) * smooth((x - (OBST.x - 40)) / 160);
  for (let x = LANE.x0; x <= LANE.x1; x += 4) {
    const env = smooth((x - LANE.x0) / 90) * past(x);
    const ph = ((x - frame * 7) / wl) * Math.PI * 2;
    pts.push(`${x},${(laneY(x, target) + Math.sin(ph) * A * env).toFixed(1)}`);
  }
  const d = pts.join(" ");
  const after = 0.3 + 0.7 * trans;
  return (
    <svg width={1920} height={1080} style={{ ...SVG, opacity: o }}>
      <defs>
        <linearGradient id={`wl-fade-${color.slice(1)}`} x1={LANE.x0} y1="0" x2={LANE.x1} y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={color} stopOpacity="1" />
          <stop offset={(OBST.x - 40 - LANE.x0) / (LANE.x1 - LANE.x0)} stopColor={color} stopOpacity="1" />
          <stop offset={(OBST.x + 120 - LANE.x0) / (LANE.x1 - LANE.x0)} stopColor={color} stopOpacity={after} />
          <stop offset="1" stopColor={color} stopOpacity={after} />
        </linearGradient>
      </defs>
      <polyline points={d} fill="none" stroke={rgba(color, 0.22)} strokeWidth={26} strokeLinejoin="round" strokeLinecap="round" />
      <polyline points={d} fill="none" stroke={`url(#wl-fade-${color.slice(1)})`} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
};

// ─── a needle gauge ───────────────────────────────────────────────────────────
/** value 0..1 (light getting through); `mark` the observed reading (a gold ★ tick); `ok` 0..1 green ✓ */
export const Gauge: React.FC<{ y: number; value: number; color: string; label: string; pulse: number; mark: number; markO: number; ok: number }> = ({ y, value, color, label, pulse, mark, markO, ok }) => {
  const { x, r } = GAUGE;
  const ang = (v: number) => Math.PI * (1 - Math.max(0, Math.min(1.05, v))); // 0 → left, 1 → right
  const pt = (v: number, rr: number) => ({ x: x + Math.cos(ang(v)) * rr, y: y - Math.sin(ang(v)) * rr });
  const n = pt(value, r * 0.82);
  const m = pt(mark, r + 26);
  const k = 1 + 0.08 * pulse;
  return (
    <svg width={1920} height={1080} style={SVG}>
      <g transform={`translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`}>
        {pulse > 0.01 ? <circle cx={x} cy={y - 20} r={r * 1.35} fill={color} opacity={0.18 * pulse} /> : null}
        {/* body: three tones + rim */}
        <path d={`M ${x - r - 30} ${y + 74} L ${x - r - 30} ${y} A ${r + 30} ${r + 30} 0 0 1 ${x + r + 30} ${y} L ${x + r + 30} ${y + 74} Q ${x + r + 30} ${y + 96} ${x + r + 8} ${y + 96} L ${x - r - 8} ${y + 96} Q ${x - r - 30} ${y + 96} ${x - r - 30} ${y + 74} Z`} fill="#3A1E5A" />
        <path d={`M ${x - r - 12} ${y + 64} Q ${x - r - 12} ${y + 78} ${x - r + 2} ${y + 78} L ${x + r - 2} ${y + 78} Q ${x + r + 12} ${y + 78} ${x + r + 12} ${y + 64} L ${x + r + 12} ${y} A ${r + 12} ${r + 12} 0 0 0 ${x - r - 12} ${y} Z`} fill="#FFF6EA" />
        <path d={`M ${x - r - 12} ${y} A ${r + 12} ${r + 12} 0 0 1 ${x - r * 0.2} ${y - r - 8}`} stroke="#FFFFFF" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.7} />
        {/* coloured scale band */}
        <path d={`M ${x - r * 0.92} ${y} A ${r * 0.92} ${r * 0.92} 0 0 1 ${x + r * 0.92} ${y}`} stroke={rgba(color, 0.28)} strokeWidth={18} fill="none" />
        {Array.from({ length: 11 }, (_, i) => {
          const a = pt(i / 10, r * 0.98);
          const b = pt(i / 10, r * (i % 5 === 0 ? 0.78 : 0.86));
          return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#5A3A7A" strokeWidth={i % 5 === 0 ? 6 : 4} strokeLinecap="round" />;
        })}
        {/* the observed mark */}
        {markO > 0.01 ? (
          <g opacity={markO} transform={`translate(${m.x} ${m.y}) rotate(${90 - (ang(mark) * 180) / Math.PI}) scale(${0.6 + 0.4 * markO})`}>
            <path d="M 0 16 L -14 -10 L 14 -10 Z" fill="#FFC72C" />
            <text x={0} y={-16} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill="#FFC72C">★</text>
          </g>
        ) : null}
        {/* needle */}
        <line x1={x} y1={y} x2={n.x} y2={n.y} stroke="#2A0E44" strokeWidth={12} strokeLinecap="round" />
        <line x1={x} y1={y} x2={n.x} y2={n.y} stroke={color} strokeWidth={5} strokeLinecap="round" />
        <circle cx={x} cy={y} r={20} fill="#2A0E44" />
        <circle cx={x - 5} cy={y - 5} r={7} fill="#8A6AB0" />
        <text x={x} y={y + 64} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={36} fill="#3A1E5A">
          {Math.round(value * 100)}%
        </text>
        {/* label */}
        <rect x={x - 82} y={y + 106} width={164} height={50} rx={25} fill={color} />
        <text x={x} y={y + 143} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={32} fill="#FFFFFF" letterSpacing="0.08em">
          {label}
        </text>
        {ok > 0.01 ? (
          <g transform={`translate(${x + r + 34} ${y - r + 10}) scale(${ok})`}>
            <circle r={36} fill="#3FCF7A" />
            <path d="M -16 0 L -4 13 L 18 -12" stroke="#FFFFFF" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ) : null}
      </g>
    </svg>
  );
};

// ─── the thing passing in front ───────────────────────────────────────────────
const RAG = Array.from({ length: 26 }, (_, i) => ({ a: (i / 26) * Math.PI * 2, r: rand(`ob-${i}`, 0.8, 1.1) }));
/** the ragged outline (screen coords, before camera) */
export const raggedPath = (cx: number, cy: number, rx: number, ry: number) =>
  `M ${RAG.map(({ a, r }) => `${(cx + Math.cos(a) * rx * r).toFixed(1)} ${(cy + Math.sin(a) * ry * r).toFixed(1)}`).join(" L ")} Z`;

const GRAINS = Array.from({ length: 170 }, (_, i) => {
  const a = rand(`gr-a${i}`, 0, Math.PI * 2);
  const d = Math.sqrt(rand(`gr-d${i}`, 0, 1));
  return {
    // home inside the mirror panel
    mx: rand(`gr-mx${i}`, -92, 92),
    my: rand(`gr-my${i}`, -268, 268),
    // place in the cloud
    cx: Math.cos(a) * d * 170,
    cy: Math.sin(a) * d * 300,
    r: rand(`gr-r${i}`, 3, 8.5),
    c: ["#D9B48A", "#B88A6A", "#E8CFA8", "#9A7088"][i % 4],
    ph: rand(`gr-p${i}`, 0, 6.28),
  };
});

/**
 * `cover` 0..1 how far the "?" has slid in (from above) · `flip` 0..1 "?" → mirror (a card flip) · `crumble` 0..1
 * mirror → dust · `x` stamp 0..1 a red ✗ on the mirror
 */
export const Obstacle: React.FC<{ frame: number; cover: number; flip: number; crumble: number; xStamp: number }> = ({ frame, cover, flip, crumble, xStamp }) => {
  const { x, y } = OBST;
  const dy = (1 - cover) * -760;
  const sx = Math.max(0.03, Math.abs(Math.cos(flip * Math.PI)));
  const mirrorSide = flip >= 0.5;
  const mirrorO = 1 - Math.min(1, crumble * 2.2);
  return (
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <linearGradient id="ob-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFF1B0" />
          <stop offset="0.45" stopColor="#FFC94A" />
          <stop offset="1" stopColor="#C8801E" />
        </linearGradient>
      </defs>
      <g transform={`translate(${x} ${y + dy})`}>
        {!mirrorSide ? (
          <g transform={`scale(${sx} 1)`}>
            <path d={raggedPath(0, 0, 175, 300)} fill="#140A2A" opacity={0.82} />
            <path d={raggedPath(0, 0, 175, 300)} fill="none" stroke="#D8CCFF" strokeWidth={6} strokeDasharray="22 16" strokeDashoffset={-frame * 1.2} opacity={0.75} />
            <text x={0} y={52} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={170} fill="#D8CCFF" opacity={0.85}>?</text>
          </g>
        ) : mirrorO > 0.01 ? (
          <g transform={`scale(${sx} 1)`} opacity={mirrorO}>
            <rect x={-112} y={-292} width={224} height={584} rx={26} fill="#8A5A1A" />
            <rect x={-100} y={-280} width={200} height={560} rx={20} fill="url(#ob-gold)" />
            {[-140, 0, 140].map((yy) => (
              <rect key={yy} x={-100} y={yy - 3} width={200} height={6} fill="#B8741A" opacity={0.55} />
            ))}
            <path d="M -70 -250 L -10 -250 L -80 -40 L -90 -40 Z" fill="#FFFFFF" opacity={0.45} />
            <rect x={-100} y={-280} width={200} height={16} rx={8} fill="#FFFFFF" opacity={0.6} />
          </g>
        ) : null}
        {/* dust grains: they start in the mirror's body and drift out into a soft cloud */}
        {crumble > 0.01
          ? GRAINS.map((g, i) => {
              const t = Math.min(1, crumble);
              const gx = g.mx + (g.cx - g.mx) * t + 6 * Math.sin(frame / 30 + g.ph) * t;
              const gy = g.my + (g.cy - g.my) * t + 6 * Math.cos(frame / 34 + g.ph) * t;
              return <circle key={i} cx={gx} cy={gy} r={g.r * (0.7 + 0.3 * t)} fill={g.c} opacity={0.55 + 0.4 * t} />;
            })
          : null}
        {crumble > 0.3 ? <ellipse cx={0} cy={0} rx={190} ry={320} fill="#D9B48A" opacity={0.12 * Math.min(1, (crumble - 0.3) * 2)} /> : null}
        {xStamp > 0.01 && mirrorO > 0.01 ? (
          <g transform={`rotate(-12) scale(${xStamp})`} opacity={mirrorO}>
            <path d="M -70 -70 L 70 70 M 70 -70 L -70 70" stroke="#E0303A" strokeWidth={26} strokeLinecap="round" />
          </g>
        ) : null}
      </g>
    </svg>
  );
};

/** blue light bouncing off the dust grains: short blue squiggles thrown out of the lane */
export const Scatter: React.FC<{ frame: number; from: number; o: number }> = ({ frame, from, o }) => {
  if (o <= 0.01 || frame < from) return null;
  const out: React.ReactNode[] = [];
  for (let k = 0; k < 40; k++) {
    const born = from + k * 5;
    const age = frame - born;
    if (age < 0 || age > 70) continue;
    const a = rand(`sc-a${k}`, -2.6, -0.5) * (k % 2 ? 1 : -1);
    const v = rand(`sc-v${k}`, 5, 9);
    const x0 = OBST.x + rand(`sc-x${k}`, -60, 60);
    const y0 = LANE.blueY + rand(`sc-y${k}`, -20, 20);
    const px = x0 + Math.cos(a) * v * age;
    const py = y0 + Math.sin(a) * v * age;
    const ux = Math.cos(a), uy = Math.sin(a);
    const fade = 1 - age / 70;
    // a tiny wiggle along the direction of travel
    const d = Array.from({ length: 7 }, (_, j) => {
      const s = j * 7;
      const w = Math.sin(j * 1.6 + frame / 3) * 6;
      return `${(px - ux * s - uy * w).toFixed(1)},${(py - uy * s + ux * w).toFixed(1)}`;
    }).join(" ");
    out.push(<polyline key={k} points={d} fill="none" stroke="#5AB8FF" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" opacity={fade} />);
  }
  return (
    <svg width={1920} height={1080} style={{ ...SVG, opacity: o }}>
      {out}
    </svg>
  );
};
