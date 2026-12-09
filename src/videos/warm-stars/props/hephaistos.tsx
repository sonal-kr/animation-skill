/**
 * Part 11 · S37/S38 — the forge of Project Hephaistos (named after the Greek god of fire and forges): a brick forge
 * wall with an arched furnace, an anvil with a swinging hammer, a bronze name plaque on chains, three crucibles (one
 * per telescope) pouring molten data into one long mould that sets into rows of little stars, and a three-tier forged
 * sieve (S38). Plain SVG, screen/world space, pure functions of the frame. Seeded random only.
 */
import React from "react";
import { rand, rgba } from "../../../components/hybrid-kit";
import { FONT } from "./space";

const SVG: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };

// ─── layout (world px) ────────────────────────────────────────────────────────
export const ANVIL = { x: 760, y: 820 };
export const PLATE = { x: 772, y: 662 };
export const PIVOT = { x: 1110, y: 690, R: 330 };
export const PLAQUE = { x: 720, y: 250 };
export const CRUCIBLES = [
  { x: 1700, y: 330, color: "#FFC56A", label: "GAIA", tip: -1 },
  { x: 1980, y: 290, color: "#2FD5C8", label: "WISE", tip: 1 },
  { x: 2260, y: 330, color: "#FF5A9A", label: "2MASS", tip: 1 },
];
export const MOULD = { x: 1980, y: 860, w: 920, h: 120 };

// ─── the forge wall (background, parallax < 1) ────────────────────────────────
const BRICKS = Array.from({ length: 16 * 30 }, (_, i) => ({ r: Math.floor(i / 30), c: i % 30, t: rand(`br-${i}`, 0, 1) }));
export const ForgeWall: React.FC<{ frame: number; flare: number; w?: number; h?: number; y0?: number }> = ({ frame, flare, w = 3600, h = 1500, y0 = -200 }) => {
  const fx = 330;
  const fy = 560;
  return (
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <linearGradient id="fw-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1E0A16" />
          <stop offset="1" stopColor="#3E1418" />
        </linearGradient>
        <radialGradient id="fw-mouth" cx="0.5" cy="0.8" r="0.8">
          <stop offset="0" stopColor="#FFF3B0" />
          <stop offset="0.35" stopColor="#FFB03A" />
          <stop offset="0.75" stopColor="#E2481E" />
          <stop offset="1" stopColor="#5A1410" />
        </radialGradient>
        <radialGradient id="fw-wash" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FF8A3A" stopOpacity="0.4" />
          <stop offset="1" stopColor="#FF8A3A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x={-600} y={y0} width={w} height={h} fill="url(#fw-wall)" />
      {BRICKS.map(({ r, c, t }, i) => {
        const bx = -600 + c * 120 + (r % 2 ? 60 : 0);
        const by = y0 + r * 64 + 8;
        if (by > y0 + h) return null;
        return <rect key={i} x={bx + 4} y={by} width={110} height={54} rx={12} fill={t > 0.5 ? "#4A1A1E" : "#3A1418"} opacity={0.55 + 0.25 * t} />;
      })}
      {/* the furnace's warm wash on the bricks */}
      <ellipse cx={fx} cy={fy} rx={760 * (1 + 0.25 * flare)} ry={620 * (1 + 0.25 * flare)} fill="url(#fw-wash)" opacity={0.8 + 0.2 * Math.sin(frame / 9)} />
      {/* furnace: stone arch, glowing mouth, flames */}
      <path d={`M ${fx - 250} ${fy + 260} L ${fx - 250} ${fy - 60} A 250 250 0 0 1 ${fx + 250} ${fy - 60} L ${fx + 250} ${fy + 260} Z`} fill="#5A2A26" />
      <path d={`M ${fx - 250} ${fy - 60} A 250 250 0 0 1 ${fx + 40} ${fy - 305}`} stroke="#8A4A3A" strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d={`M ${fx - 175} ${fy + 260} L ${fx - 175} ${fy - 20} A 175 175 0 0 1 ${fx + 175} ${fy - 20} L ${fx + 175} ${fy + 260} Z`} fill="url(#fw-mouth)" />
      {Array.from({ length: 9 }, (_, i) => {
        const bx = fx - 140 + i * 35;
        const hgt = (90 + 60 * Math.abs(Math.sin(frame / 7 + i * 1.3))) * (1 + 1.2 * flare);
        const sway = 14 * Math.sin(frame / 11 + i);
        return <path key={i} d={`M ${bx - 26} ${fy + 260} Q ${bx - 20 + sway} ${fy + 260 - hgt * 0.6} ${bx + sway * 1.4} ${fy + 260 - hgt} Q ${bx + 20 + sway} ${fy + 260 - hgt * 0.5} ${bx + 26} ${fy + 260} Z`} fill={i % 2 ? "#FFE08A" : "#FF9A2A"} opacity={0.9} />;
      })}
      {/* hanging tongs + a horseshoe on the wall */}
      <g transform={`translate(${fx + 420} 260)`}>
        <rect x={-6} y={0} width={12} height={240} rx={6} fill="#2A1020" transform="rotate(6)" />
        <rect x={-6} y={0} width={12} height={240} rx={6} fill="#2A1020" transform="rotate(-6)" />
        <circle cx={0} cy={0} r={12} fill="#5A2A36" />
      </g>
      <path d={`M ${fx + 540} 330 a 44 50 0 1 1 70 0`} stroke="#5A2A36" strokeWidth={20} fill="none" strokeLinecap="round" transform={`rotate(180 ${fx + 575} 320)`} />
    </svg>
  );
};

// ─── the anvil (+ its stump) ──────────────────────────────────────────────────
export const Anvil: React.FC<{ squash: number }> = ({ squash }) => {
  const { x, y } = ANVIL;
  const k = 1 + 0.04 * squash;
  return (
    <svg width={1920} height={1080} style={SVG}>
      <g transform={`translate(${x} ${y + 170}) scale(${k} ${2 - k}) translate(${-x} ${-(y + 170)})`}>
        <ellipse cx={x} cy={y + 178} rx={260} ry={30} fill="#1A0610" opacity={0.6} />
        {/* stump */}
        <path d={`M ${x - 150} ${y + 40} L ${x - 170} ${y + 170} L ${x + 170} ${y + 170} L ${x + 150} ${y + 40} Z`} fill="#6A3A24" />
        <path d={`M ${x - 150} ${y + 40} L ${x - 170} ${y + 170} L ${x - 120} ${y + 170} L ${x - 104} ${y + 40} Z`} fill="#8A5230" />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M ${x - 40 + i * 50} ${y + 60} L ${x - 46 + i * 52} ${y + 160}`} stroke="#4A2418" strokeWidth={5} strokeLinecap="round" />
        ))}
        {/* body: horn left, heel right, waist, feet */}
        <path
          d={`M ${x - 330} ${y - 150} Q ${x - 250} ${y - 176} ${x - 170} ${y - 176} L ${x + 200} ${y - 176} Q ${x + 222} ${y - 176} ${x + 222} ${y - 154} L ${x + 222} ${y - 112} Q ${x + 222} ${y - 92} ${x + 200} ${y - 92} L ${x + 120} ${y - 92} Q ${x + 80} ${y - 92} ${x + 80} ${y - 52} L ${x + 80} ${y - 20} L ${x + 150} ${y + 40} L ${x - 150} ${y + 40} L ${x - 80} ${y - 20} L ${x - 80} ${y - 52} Q ${x - 80} ${y - 92} ${x - 130} ${y - 104} Q ${x - 240} ${y - 120} ${x - 330} ${y - 150} Z`}
          fill="#3E3050"
        />
        <path d={`M ${x - 330} ${y - 150} Q ${x - 250} ${y - 176} ${x - 170} ${y - 176} L ${x + 200} ${y - 176} Q ${x + 222} ${y - 176} ${x + 222} ${y - 154} L ${x + 222} ${y - 140} L ${x - 300} ${y - 140} Z`} fill="#8A7AB0" />
        <path d={`M ${x - 250} ${y - 172} L ${x + 196} ${y - 172}`} stroke="#FFB070" strokeWidth={6} strokeLinecap="round" opacity={0.85} />
        <path d={`M ${x - 80} ${y - 20} L ${x - 150} ${y + 40} L ${x - 104} ${y + 40} L ${x - 50} ${y - 20} Z`} fill="#5A4A70" />
        <rect x={x + 130} y={y - 168} width={26} height={22} rx={6} fill="#1E1428" />
      </g>
    </svg>
  );
};

// ─── the hot plate with the year ──────────────────────────────────────────────
export const HotPlate: React.FC<{ s: number; dy: number; heat: number; text: string }> = ({ s, dy, heat, text }) => {
  if (s <= 0.01) return null;
  const { x, y } = PLATE;
  const glow = 0.55 + 0.45 * heat;
  return (
    <svg width={1920} height={1080} style={SVG}>
      <g transform={`translate(${x} ${y + dy}) scale(${s})`}>
        <ellipse cx={0} cy={-10} rx={260} ry={80} fill="#FF8A2A" opacity={0.25 * glow} />
        <rect x={-190} y={-62} width={380} height={64} rx={18} fill="#C8401A" />
        <rect x={-180} y={-74} width={360} height={60} rx={16} fill={`rgb(255, ${Math.round(150 + 70 * heat)}, ${Math.round(40 + 90 * heat)})`} />
        <rect x={-170} y={-72} width={340} height={12} rx={6} fill="#FFF6D0" opacity={0.7} />
        <text x={0} y={-26} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={52} fill="#7A1A0A" letterSpacing="0.12em">
          {text}
        </text>
      </g>
    </svg>
  );
};

// ─── the hammer (swings round PIVOT; angle in degrees, 0 = pointing right) ────
export const hammerHead = (deg: number) => ({ x: PIVOT.x + Math.cos((deg * Math.PI) / 180) * PIVOT.R, y: PIVOT.y + Math.sin((deg * Math.PI) / 180) * PIVOT.R });
export const Hammer: React.FC<{ deg: number }> = ({ deg }) => {
  const { x, y, R } = PIVOT;
  return (
    <svg width={1920} height={1080} style={SVG}>
      <g transform={`translate(${x} ${y}) rotate(${deg})`}>
        <rect x={-40} y={-15} width={R + 10} height={30} rx={15} fill="#8A5230" />
        <rect x={-40} y={-15} width={R + 10} height={9} rx={4.5} fill="#B87A48" />
        <rect x={-52} y={-20} width={46} height={40} rx={14} fill="#5A3020" />
        {/* head: across the handle end */}
        <g transform={`translate(${R} 0)`}>
          <rect x={-46} y={-96} width={92} height={192} rx={22} fill="#3E3050" />
          <rect x={-46} y={-96} width={36} height={192} rx={18} fill="#8A7AB0" />
          <rect x={-30} y={-108} width={60} height={24} rx={10} fill="#5A4A70" />
          <rect x={-30} y={84} width={60} height={24} rx={10} fill="#5A4A70" />
          <path d={`M -40 -90 L -40 90`} stroke="#FFB070" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
        </g>
      </g>
    </svg>
  );
};

// ─── the bronze name plaque on two chains ─────────────────────────────────────
const meander = (x0: number, y0: number, w: number, step: number) => {
  let d = "";
  for (let x = x0; x < x0 + w - step; x += step) d += `M ${x} ${y0 + step * 0.7} L ${x} ${y0} L ${x + step * 0.7} ${y0} L ${x + step * 0.7} ${y0 + step * 0.45} L ${x + step * 0.35} ${y0 + step * 0.45} `;
  return d;
};
export const Plaque: React.FC<{ dy: number; glow: number; swing: number }> = ({ dy, glow, swing }) => {
  const { x, y } = PLAQUE;
  const W = 820, H = 200;
  return (
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <linearGradient id="pq-bronze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F0B060" />
          <stop offset="0.5" stopColor="#C8782E" />
          <stop offset="1" stopColor="#8A4A1E" />
        </linearGradient>
      </defs>
      <g transform={`translate(${x} ${y + dy}) rotate(${swing})`}>
        {[-1, 1].map((s) => (
          <g key={s}>
            {Array.from({ length: 9 }, (_, i) => (
              <ellipse key={i} cx={s * 300} cy={-H / 2 - 30 - i * 34} rx={i % 2 ? 6 : 11} ry={17} fill="none" stroke="#5A3A2A" strokeWidth={6} />
            ))}
          </g>
        ))}
        {glow > 0.01 ? <rect x={-W / 2 - 40} y={-H / 2 - 40} width={W + 80} height={H + 80} rx={60} fill="#FF9A3A" opacity={0.25 * glow} /> : null}
        <rect x={-W / 2 - 14} y={-H / 2 - 14} width={W + 28} height={H + 28} rx={30} fill="#6A3418" />
        <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={22} fill="url(#pq-bronze)" />
        <rect x={-W / 2 + 10} y={-H / 2 + 8} width={W - 20} height={12} rx={6} fill="#FFE0A0" opacity={0.6} />
        <path d={meander(-W / 2 + 28, -H / 2 + 26, W - 56, 26)} stroke="#7A3A12" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.75} />
        <path d={meander(-W / 2 + 28, H / 2 - 44, W - 56, 26)} stroke="#7A3A12" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.75} />
        <text x={0} y={-6} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill="#5A2408" letterSpacing="0.4em">
          PROJECT
        </text>
        <text x={0} y={52} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={64} fill={glow > 0.3 ? "#FFF3C8" : "#5A2408"} letterSpacing="0.1em" style={{ filter: glow > 0.3 ? `drop-shadow(0 0 ${10 * glow}px #FF9A3A)` : undefined }}>
          HEPHAISTOS
        </text>
      </g>
    </svg>
  );
};

// ─── sparks: a burst of glowing streaks under gravity ────────────────────────
export const Sparks: React.FC<{ frame: number; at: number; x: number; y: number; n?: number; seed: string; power?: number }> = ({ frame, at, x, y, n = 26, seed, power = 1 }) => {
  const t = frame - at;
  if (t < 0 || t > 60) return null;
  return (
    <svg width={1920} height={1080} style={SVG}>
      {Array.from({ length: n }, (_, i) => {
        const a = rand(`${seed}-a${i}`, -Math.PI * 0.95, -Math.PI * 0.05);
        const v = rand(`${seed}-v${i}`, 7, 17) * power;
        const life = rand(`${seed}-l${i}`, 28, 58);
        if (t > life) return null;
        const px = x + Math.cos(a) * v * t;
        const py = y + Math.sin(a) * v * t + 0.32 * t * t;
        const vx = Math.cos(a) * v;
        const vy = Math.sin(a) * v + 0.64 * t;
        const len = 2.2;
        return <line key={i} x1={px} y1={py} x2={px - vx * len} y2={py - vy * len} stroke={i % 3 ? "#FFD66A" : "#FFF6D0"} strokeWidth={i % 4 ? 4 : 6} strokeLinecap="round" opacity={1 - t / life} />;
      })}
    </svg>
  );
};

// ─── crucibles (hanging), pour streams, the mould ────────────────────────────
export const Crucible: React.FC<{ i: number; tilt: number; frame: number; drop: number }> = ({ i, tilt, frame, drop }) => {
  const c = CRUCIBLES[i];
  const dy = (1 - drop) * -700;
  const deg = c.tip * 58 * tilt;
  return (
    <svg width={1920} height={1080} style={SVG}>
      <g transform={`translate(${c.x} ${c.y + dy})`}>
        <line x1={0} y1={-900} x2={0} y2={-70} stroke="#2A1018" strokeWidth={8} />
        {Array.from({ length: 4 }, (_, k) => (
          <ellipse key={k} cx={0} cy={-90 - k * 30} rx={7} ry={14} fill="none" stroke="#5A3A3A" strokeWidth={5} />
        ))}
        <g transform={`rotate(${deg} 0 0)`}>
          <path d="M -86 -70 Q 0 -100 86 -70" stroke="#5A3A3A" strokeWidth={8} fill="none" />
          <path d="M -80 -40 L -62 80 Q -58 108 -30 108 L 30 108 Q 58 108 62 80 L 80 -40 Z" fill="#4A2A3A" />
          <path d="M -80 -40 L -62 80 Q -58 108 -30 108 L -10 108 L -40 -40 Z" fill="#6A4A5A" />
          <ellipse cx={0} cy={-40} rx={84} ry={22} fill="#2A1020" />
          <ellipse cx={0} cy={-38} rx={70} ry={16} fill={c.color} />
          <ellipse cx={-14} cy={-41} rx={30} ry={6} fill="#FFFFFF" opacity={0.5 + 0.2 * Math.sin(frame / 8 + i)} />
          <rect x={-56} y={20} width={112} height={44} rx={22} fill={c.color} />
          <text x={0} y={53} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill="#2A0E1E" letterSpacing="0.06em">
            {c.label}
          </text>
        </g>
      </g>
    </svg>
  );
};
/** the lip a crucible pours from (world) at full tilt */
export const lipOf = (i: number) => {
  const c = CRUCIBLES[i];
  const a = (c.tip * 58 * Math.PI) / 180;
  const lx = c.tip * 82, ly = -40;
  return { x: c.x + lx * Math.cos(a) - ly * Math.sin(a), y: c.y + lx * Math.sin(a) + ly * Math.cos(a) };
};
export const PourStream: React.FC<{ i: number; o: number; frame: number }> = ({ i, o, frame }) => {
  if (o <= 0.01) return null;
  const c = CRUCIBLES[i];
  const a = lipOf(i);
  const bx = MOULD.x + (c.x - MOULD.x) * 0.55;
  const by = MOULD.y - 20;
  const w = 16 + 4 * Math.sin(frame / 5 + i);
  const mx = a.x + c.tip * 60;
  const len = Math.min(1, o);
  const ex = a.x + (bx - a.x) * len, ey = a.y + (by - a.y) * len;
  return (
    <svg width={1920} height={1080} style={SVG}>
      <path d={`M ${a.x} ${a.y} Q ${mx} ${a.y + 40} ${ex} ${ey}`} stroke={rgba(c.color, 0.3)} strokeWidth={w * 2.4} fill="none" strokeLinecap="round" />
      <path d={`M ${a.x} ${a.y} Q ${mx} ${a.y + 40} ${ex} ${ey}`} stroke={c.color} strokeWidth={w} fill="none" strokeLinecap="round" />
      <path d={`M ${a.x} ${a.y} Q ${mx} ${a.y + 40} ${ex} ${ey}`} stroke="#FFFFFF" strokeWidth={w * 0.3} fill="none" strokeLinecap="round" opacity={0.6} strokeDasharray="20 30" strokeDashoffset={-frame * 6} />
    </svg>
  );
};

const PELLETS = Array.from({ length: 3 * 26 }, (_, i) => ({ r: Math.floor(i / 26), c: i % 26 }));
export const starPath = (cx: number, cy: number, R: number, r = R * 0.48) =>
  `M ${Array.from({ length: 10 }, (_, k) => {
    const a = -Math.PI / 2 + (k * Math.PI) / 5;
    const rr = k % 2 ? r : R;
    return `${(cx + Math.cos(a) * rr).toFixed(1)} ${(cy + Math.sin(a) * rr).toFixed(1)}`;
  }).join(" L ")} Z`;

/** `fill` 0..1 molten level · `mix` 0..1 three colours → one white-gold · `stars` 0..1 pellets popping (radial stagger) */
export const Mould: React.FC<{ frame: number; fill: number; mix: number; stars: number }> = ({ frame, fill, mix, stars }) => {
  const { x, y, w, h } = MOULD;
  const top = y - h / 2;
  const lvl = top + h - 18 - (h - 34) * fill;
  return (
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <linearGradient id="md-melt" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FFC56A" />
          <stop offset="0.5" stopColor="#2FD5C8" />
          <stop offset="1" stopColor="#FF5A9A" />
        </linearGradient>
      </defs>
      <ellipse cx={x} cy={y + h / 2 + 30} rx={w * 0.55} ry={30} fill="#12040A" opacity={0.6} />
      {/* iron trough */}
      <path d={`M ${x - w / 2 - 30} ${top} L ${x + w / 2 + 30} ${top} L ${x + w / 2} ${top + h} Q ${x + w / 2 - 6} ${top + h + 20} ${x + w / 2 - 30} ${top + h + 20} L ${x - w / 2 + 30} ${top + h + 20} Q ${x - w / 2 + 6} ${top + h + 20} ${x - w / 2} ${top + h} Z`} fill="#3E2A3A" />
      <rect x={x - w / 2 - 10} y={top + 14} width={w + 20} height={h - 20} rx={14} fill="#1A0A14" />
      {fill > 0.01 ? (
        <g>
          <rect x={x - w / 2 - 6} y={lvl} width={w + 12} height={top + h - 6 - lvl} rx={12} fill="url(#md-melt)" opacity={0.95} />
          <rect x={x - w / 2 - 6} y={lvl} width={w + 12} height={top + h - 6 - lvl} rx={12} fill="#FFE9A6" opacity={0.88 * mix} />
          {/* as the stars set, the melt cools to a deep ember so they shine out of it */}
          <rect x={x - w / 2 - 6} y={lvl} width={w + 12} height={top + h - 6 - lvl} rx={12} fill="#6A2414" opacity={0.85 * Math.min(1, stars * 1.6)} />
          <rect x={x - w / 2 + 10} y={lvl + 4} width={w - 20} height={6} rx={3} fill="#FFFFFF" opacity={0.55 + 0.2 * Math.sin(frame / 6)} />
        </g>
      ) : null}
      <rect x={x - w / 2 - 30} y={top - 8} width={w + 60} height={22} rx={11} fill="#6A4A5A" />
      <rect x={x - w / 2 - 30} y={top - 8} width={w + 60} height={7} rx={3.5} fill="#FFB070" opacity={0.6} />
      {/* the pellets: stars set out of the melt, popping from the centre outwards */}
      {stars > 0.01
        ? PELLETS.map(({ r, c }, i) => {
            const px = x - w / 2 + 30 + c * ((w - 60) / 25) + (r % 2 ? 16 : 0);
            const py = lvl + 18 + r * 24;
            const order = Math.abs(c - 12.5) / 12.5 * 0.7 + r * 0.1;
            const s = Math.max(0, Math.min(1.08, (stars - order * 0.6) * 3));
            if (s <= 0.01) return null;
            const tw = 0.75 + 0.25 * Math.sin(frame / 9 + i * 1.7);
            return (
              <g key={i}>
                <circle cx={px} cy={py} r={18 * s} fill="#FFE9A6" opacity={0.25 * tw} />
                <path d={starPath(px, py, 13 * s)} fill={i % 5 === 0 ? "#FFC9A0" : "#FFF3C8"} opacity={tw} />
              </g>
            );
          })
        : null}
    </svg>
  );
};

/** a small Nordic-cross flag (blue field, yellow cross) for the "led from Sweden" chip */
export const SwedenFlag: React.FC<{ w?: number }> = ({ w = 60 }) => {
  const h = w * 0.625;
  return (
    <svg width={w} height={h} viewBox="0 0 16 10" style={{ borderRadius: 6, display: "block" }}>
      <rect width={16} height={10} fill="#1E6AB0" />
      <rect x={5} width={2} height={10} fill="#FFCC2A" />
      <rect y={4} width={16} height={2} fill="#FFCC2A" />
    </svg>
  );
};
