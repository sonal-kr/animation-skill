/**
 * Part 16 sets (screen/world coords 1920×1080 unless noted).
 * S65: the S01 street at dusk after the rain: a warm sky gradient, a lit skyline with a data centre (racks show
 * through on an x-ray, every chip violet), a signal arc from her phone with chat-dot bubbles, threads of violet light
 * rising to one point in the sky.
 * S68: the yard outside ASML's hall at dusk → night (flat Dutch horizon, tree line, the hall with its big door open and
 * the team inside, sodium lamps), the star field, one warm star, the end card's 16:9 frame (same layout as video 2's
 * end card) and a landscape phone seen from the front with a photo on its screen.
 * No brands or readable signage anywhere.
 */
import React from "react";
import { rand, rgba, mix, shade, light } from "../../../components/hybrid-kit";
import { FONT, SVG } from "./cine";

export type Pt = { x: number; y: number };

// ── skies ─────────────────────────────────────────────────────────────────────────
const DUSK = ["#2A1E5E", "#5E3A8E", "#C8668E", "#FF9E6A", "#FFD39A"];
const NIGHT = ["#05061A", "#0C1240", "#221E5A", "#3A2A64", "#5A3466"];
const STOPS = [0, 0.36, 0.56, 0.7, 0.8];

/** full-frame sky gradient; night 0 = dusk, 1 = night. `y1` = where the gradient's last stop sits (px). */
export const Sky: React.FC<{ night: number; id: string; y1?: number }> = ({ night, id, y1 = 900 }) => (
  <svg width={1920} height={1080} style={SVG}>
    <defs>
      <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2={y1} gradientUnits="userSpaceOnUse">
        {STOPS.map((o, i) => <stop key={i} offset={o} stopColor={mix(DUSK[i], NIGHT[i], night)} />)}
      </linearGradient>
    </defs>
    <rect x={-1200} y={-800} width={4320} height={2680} fill={`url(#${id}-sky)`} />
  </svg>
);

/** soft dusk clouds lit from below */
export const DuskClouds: React.FC<{ t: number; night?: number; seed: string }> = ({ t, night = 0, seed }) => (
  <g opacity={1 - 0.7 * night}>
    {Array.from({ length: 7 }, (_, i) => {
      const x = rand(`${seed}x${i}`, -200, 2000) + t * rand(`${seed}v${i}`, 0.05, 0.15);
      const y = rand(`${seed}y${i}`, 120, 420);
      const w = rand(`${seed}w${i}`, 260, 560);
      return (
        <g key={i}>
          <ellipse cx={x} cy={y} rx={w / 2} ry={w * 0.07} fill={mix("#7A4A8A", "#1A1A44", night)} opacity={0.55} />
          <ellipse cx={x + 10} cy={y + w * 0.04} rx={w * 0.42} ry={w * 0.035} fill={mix("#FFB07A", "#4A3A6A", night)} opacity={0.5} />
        </g>
      );
    })}
  </g>
);

// ── S65 · the street at dusk ───────────────────────────────────────────────────────
/** the data centre on the skyline (world): a long low block, roof fans, x-ray shows racks with violet chips */
export const DC = { x0: 600, x1: 1060, top: 592, base: 712 };

export const DuskSkyline: React.FC<{ t: number; spark: (i: number) => number }> = ({ t, spark }) => (
  <g>
    {Array.from({ length: 30 }, (_, i) => {
      const x = -260 + i * 84;
      if (x > DC.x0 - 70 && x < DC.x1 + 10) return null;
      const w = rand(`dk-w${i}`, 56, 120), h = rand(`dk-h${i}`, 130, 380);
      const top = 712 - h;
      return (
        <g key={i}>
          <rect x={x} y={top} width={w} height={h + 400} fill={i % 3 === 0 ? "#3A2452" : "#2E1E48"} />
          <rect x={x} y={top} width={w} height={4} fill="#FFB27A" opacity={0.45} />
          {rand(`dk-a${i}`) > 0.72 ? <circle cx={x + w / 2} cy={top - 10} r={4} fill="#FF4A6A" opacity={0.5 + 0.5 * Math.sin(t / 14 + i)} /> : null}
          {Array.from({ length: Math.floor(h / 28) }, (_, r) =>
            Array.from({ length: Math.floor(w / 22) }, (_, c) =>
              rand(`dk-l${i}-${r}-${c}`) > 0.7 ? <rect key={`${r}-${c}`} x={x + 6 + c * 22} y={top + 14 + r * 28} width={10} height={13} rx={2} fill="#FFD08A" opacity={0.6} /> : null,
            ),
          )}
          {/* a window that sparks violet on "They all" */}
          {spark(i) > 0.01 ? <rect x={x + 8} y={top + 42} width={10} height={13} rx={2} fill="#E2B4FF" opacity={spark(i)} style={{ filter: "drop-shadow(0 0 6px #B46BFF)" }} /> : null}
        </g>
      );
    })}
  </g>
);
/** skyline windows that spark (index → world point) */
export const sparkPoint = (i: number): Pt => ({ x: -260 + i * 84 + 13, y: 712 - rand(`dk-h${i}`, 130, 380) + 48 });

export const DataCentre: React.FC<{ xray: number; lit: (u: number) => number; t: number }> = ({ xray, lit, t }) => {
  const { x0, x1, top, base } = DC;
  const W = x1 - x0, H = base - top;
  const racks = 16;
  return (
    <g>
      {/* the block it stands on: low warehouses down to the street */}
      <rect x={x0 - 90} y={base - 4} width={W + 180} height={400} fill="#2A1C44" />
      <rect x={x0 - 90} y={base - 4} width={W + 180} height={4} fill="#FFB27A" opacity={0.35} />
      {Array.from({ length: 3 }, (_, r) => Array.from({ length: 14 }, (_, c) =>
        rand(`dcb${r}-${c}`) > 0.62 ? <rect key={`${r}-${c}`} x={x0 - 70 + c * 44} y={base + 24 + r * 46} width={14} height={16} rx={2} fill="#FFD08A" opacity={0.5} /> : null,
      ))}
      <defs>
        <clipPath id="dc-clip"><rect x={x0} y={top} width={W} height={H} rx={6} /></clipPath>
      </defs>
      {/* roof units: cooling fans */}
      {Array.from({ length: 7 }, (_, i) => (
        <g key={i}>
          <rect x={x0 + 20 + i * 62} y={top - 22} width={50} height={22} rx={4} fill="#3A2A56" />
          <circle cx={x0 + 45 + i * 62} cy={top - 22} r={14} fill="#2A1E44" />
          <g transform={`translate(${x0 + 45 + i * 62} ${top - 22}) rotate(${t * 9 + i * 30})`}>
            <rect x={-12} y={-2} width={24} height={4} rx={2} fill="#5A4A7A" />
            <rect x={-2} y={-12} width={4} height={24} rx={2} fill="#5A4A7A" />
          </g>
        </g>
      ))}
      <rect x={x1 - 40} y={top - 70} width={6} height={70} fill="#3A2A56" />
      <circle cx={x1 - 37} cy={top - 72} r={4} fill="#FF4A6A" opacity={0.5 + 0.5 * Math.sin(t / 11)} />
      {/* inside: rows of racks, every chip violet */}
      <g clipPath="url(#dc-clip)">
        <rect x={x0} y={top} width={W} height={H} fill="#140C2A" />
        {Array.from({ length: racks }, (_, r) => {
          const u = r / (racks - 1);
          const L = lit(u);
          const rx = x0 + 10 + r * ((W - 20) / racks);
          const rw = (W - 20) / racks - 6;
          return (
            <g key={r}>
              <rect x={rx} y={top + 10} width={rw} height={H - 18} rx={3} fill="#241A40" />
              {Array.from({ length: 9 }, (_, k) => (
                <rect key={k} x={rx + 3} y={top + 16 + k * 10.5} width={rw - 6} height={6} rx={2} fill={mix("#3A2E5A", "#E2B4FF", L * (0.6 + 0.4 * Math.sin(t * 0.4 + r * 1.7 + k)))} />
              ))}
            </g>
          );
        })}
        <rect x={x0} y={top} width={W} height={H} fill="#B46BFF" opacity={0.12 * xray} style={{ mixBlendMode: "screen" }} />
      </g>
      {/* the wall: fades to x-ray */}
      <g opacity={1 - 0.86 * xray}>
        <rect x={x0} y={top} width={W} height={H} rx={6} fill="#3E2C5E" />
        <rect x={x0} y={top} width={W} height={5} fill="#FFB27A" opacity={0.6} />
        {Array.from({ length: 22 }, (_, i) => <rect key={i} x={x0 + 10 + i * 20.5} y={top + 16} width={12} height={H - 34} rx={3} fill="#33244E" />)}
        {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={x0 + 40 + i * 76} cy={base - 12} r={2.5} fill={i % 2 ? "#7FF5A0" : "#5BE0FF"} opacity={0.5 + 0.5 * Math.sin(t / 6 + i)} />)}
      </g>
      <rect x={x0} y={top} width={W} height={H} rx={6} fill="none" stroke="#E2B4FF" strokeWidth={3} opacity={0.6 * xray} />
    </g>
  );
};

/** a quadratic arc a → b bulging up by `bulge`; p 0..1 draws it; dashes run; `dots` chat bubbles ride it */
export const SignalArc: React.FC<{ a: Pt; b: Pt; bulge: number; p: number; t: number; dots: number[]; o?: number }> = ({ a, b, bulge, p, t, dots, o = 1 }) => {
  if (p <= 0.01 || o <= 0.01) return null;
  const c = { x: (a.x + b.x) / 2, y: Math.min(a.y, b.y) - bulge };
  const at = (u: number) => ({ x: (1 - u) * (1 - u) * a.x + 2 * (1 - u) * u * c.x + u * u * b.x, y: (1 - u) * (1 - u) * a.y + 2 * (1 - u) * u * c.y + u * u * b.y });
  const n = 40;
  const pts = Array.from({ length: n }, (_, i) => at((i / (n - 1)) * Math.min(1, p)));
  const d = `M ${pts.map((q) => `${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join(" L ")}`;
  return (
    <g opacity={o} style={{ mixBlendMode: "screen" }}>
      <path d={d} stroke="#B46BFF" strokeWidth={14} strokeOpacity={0.18} fill="none" style={{ filter: "blur(5px)" }} />
      <path d={d} stroke="#E2B4FF" strokeWidth={3} strokeDasharray="10 9" strokeDashoffset={-t * 2} fill="none" strokeLinecap="round" />
      {dots.map((u, i) => {
        if (u <= 0 || u >= 1 || u > p) return null;
        const q = at(u);
        return (
          <g key={i} transform={`translate(${q.x} ${q.y})`}>
            <rect x={-26} y={-17} width={52} height={32} rx={14} fill="#FFFFFF" opacity={0.95} />
            <path d="M -14 13 L -20 22 L -4 14 Z" fill="#FFFFFF" opacity={0.95} />
            {[-11, 0, 11].map((dx, k) => <circle key={k} cx={dx} cy={-1} r={3.6} fill="#7A4AD8" opacity={0.5 + 0.5 * Math.sin(t * 0.4 - k)} />)}
          </g>
        );
      })}
    </g>
  );
};

/** violet threads rising from many points to one; p 0..1 = how far up they have climbed; star 0..1 at the meeting point */
export const RiseThreads: React.FC<{ from: Pt[]; to: Pt; p: number; star: number; t: number }> = ({ from, to, p, star, t }) => (
  <g style={{ mixBlendMode: "screen" }}>
    {from.map((f, i) => {
      const k = Math.max(0, Math.min(1, p * 1.25 - (i % 5) * 0.06));
      if (k <= 0) return null;
      const c = { x: f.x + (to.x - f.x) * 0.2, y: to.y + (f.y - to.y) * 0.25 };
      const n = 24;
      const pts = Array.from({ length: n }, (_, j) => {
        const u = (j / (n - 1)) * k;
        return { x: (1 - u) * (1 - u) * f.x + 2 * (1 - u) * u * c.x + u * u * to.x, y: (1 - u) * (1 - u) * f.y + 2 * (1 - u) * u * c.y + u * u * to.y };
      });
      const d = `M ${pts.map((q) => `${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join(" L ")}`;
      const head = pts[pts.length - 1];
      return (
        <g key={i}>
          <path d={d} stroke="#B46BFF" strokeWidth={10} strokeOpacity={0.2} fill="none" style={{ filter: "blur(4px)" }} />
          <path d={d} stroke="#F0DCFF" strokeWidth={2.4} fill="none" strokeLinecap="round" opacity={0.85} />
          <circle cx={head.x} cy={head.y} r={5} fill="#FFFFFF" opacity={k < 1 ? 1 : 0} />
        </g>
      );
    })}
    {star > 0.01 ? (
      <g>
        <circle cx={to.x} cy={to.y} r={90 * star} fill="#B46BFF" opacity={0.3} style={{ filter: "blur(18px)" }} />
        <circle cx={to.x} cy={to.y} r={16 * star * (1 + 0.1 * Math.sin(t * 0.6))} fill="#FFFFFF" />
        <path d={`M ${to.x - 120 * star} ${to.y} L ${to.x + 120 * star} ${to.y} M ${to.x} ${to.y - 70 * star} L ${to.x} ${to.y + 70 * star}`} stroke="#FFFFFF" strokeWidth={2.5} opacity={0.7 * star} />
      </g>
    ) : null}
  </g>
);

// ── S68 · the yard outside the hall ──────────────────────────────────────────────────
export const HORIZON = 772;
export const HALL = { x0: 1180, x1: 2300, top: 610, base: 880, door: { x0: 1360, x1: 1730, y0: 660 } };

export const FarLand: React.FC<{ night: number }> = ({ night }) => (
  <g>
    {/* flat horizon: tree line + far farm roofs + a church spire, dusk-dark */}
    {Array.from({ length: 46 }, (_, i) => {
      const x = -200 + i * 52 + rand(`tl${i}`, -10, 10);
      const r = rand(`tr${i}`, 18, 34);
      return <circle key={i} cx={x} cy={HORIZON - r * 0.5} r={r} fill={mix("#3A2A4E", "#0E0E22", night)} />;
    })}
    {[{ x: 140, w: 120 }, { x: 520, w: 90 }, { x: 860, w: 140 }].map((h, i) => (
      <path key={i} d={`M ${h.x} ${HORIZON} V ${HORIZON - 30} L ${h.x + h.w / 2} ${HORIZON - 56} L ${h.x + h.w} ${HORIZON - 30} V ${HORIZON} Z`} fill={mix("#4A3256", "#121226", night)} />
    ))}
    <path d={`M 700 ${HORIZON} V ${HORIZON - 70} L 712 ${HORIZON - 120} L 724 ${HORIZON - 70} V ${HORIZON} Z`} fill={mix("#4A3256", "#121226", night)} />
    {[160, 560, 900].map((x, i) => <rect key={i} x={x + 30} y={HORIZON - 24} width={10} height={10} fill="#FFD08A" opacity={0.3 + 0.6 * night} />)}
    <rect x={-400} y={HORIZON} width={2800} height={400} fill={mix("#4A3456", "#14142A", night)} />
  </g>
);

/** the hall's outside: corrugated façade, a high window band, the big door open with the team inside */
export const HallExterior: React.FC<{ night: number; door: number; t: number; inside?: React.ReactNode }> = ({ night, door, t, inside }) => {
  const { x0, x1, top, base } = HALL;
  const D = HALL.door;
  const wall = mix("#9AA2C0", "#2A2C48", 0.35 + 0.55 * night);
  return (
    <g>
      <defs>
        <clipPath id="hx-door"><rect x={D.x0} y={D.y0} width={D.x1 - D.x0} height={base - D.y0} /></clipPath>
        <linearGradient id="hx-glow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF2DA" stopOpacity={0.5 * door} />
          <stop offset="1" stopColor="#FFD9A0" stopOpacity={0} />
        </linearGradient>
      </defs>
      {/* façade */}
      <rect x={x0} y={top} width={x1 - x0} height={base - top} fill={wall} />
      <rect x={x0} y={top} width={x1 - x0} height={10} fill={mix("#FFC88A", "#3A3A5A", night)} />
      {Array.from({ length: 56 }, (_, i) => <rect key={i} x={x0 + i * 20} y={top + 10} width={3} height={base - top - 10} fill={shade(wall, 0.12)} />)}
      {/* high window band, lit from inside */}
      {Array.from({ length: 9 }, (_, i) => (
        <rect key={i} x={x0 + 30 + i * 120} y={top + 26} width={96} height={26} rx={3} fill={mix("#FFE2B0", "#FFD08A", night)} opacity={0.55 + 0.4 * night} />
      ))}
      {/* the door opening */}
      <g clipPath="url(#hx-door)">
        <rect x={D.x0} y={D.y0} width={D.x1 - D.x0} height={base - D.y0} fill="#FFF2DA" />
        {inside}
        <rect x={D.x0} y={D.y0} width={D.x1 - D.x0} height={base - D.y0} fill="#FFE2B0" opacity={0.18} />
      </g>
      {/* the rolled-up door + frame */}
      <rect x={D.x0 - 12} y={D.y0 - 22} width={D.x1 - D.x0 + 24} height={22} rx={4} fill={shade(wall, 0.25)} />
      <rect x={D.x0 - 12} y={D.y0 - 2} width={12} height={base - D.y0 + 2} fill={shade(wall, 0.2)} />
      <rect x={D.x1} y={D.y0 - 2} width={12} height={base - D.y0 + 2} fill={shade(wall, 0.2)} />
      {/* light spilling out onto the yard */}
      <path d={`M ${D.x0} ${base} L ${D.x1} ${base} L ${D.x1 + 260} 1100 L ${D.x0 - 360} 1100 Z`} fill="url(#hx-glow)" style={{ mixBlendMode: "screen" }} />
      {/* wall lamps */}
      {[x0 + 60, D.x0 - 70, D.x1 + 80, x1 - 200].map((x, i) => (
        <g key={i}>
          <rect x={x - 14} y={top + 80} width={28} height={10} rx={4} fill="#2A2A3A" />
          <circle cx={x} cy={top + 92} r={34} fill="#FFD08A" opacity={0.18 + 0.2 * night} style={{ filter: "blur(6px)" }} />
        </g>
      ))}
      <circle cx={x0 + 18} cy={top - 6} r={4} fill="#FF4A6A" opacity={0.5 + 0.5 * Math.sin(t / 12)} />
    </g>
  );
};

/** paved yard: lane lines, bollards, two sodium lamps */
export const Yard: React.FC<{ night: number }> = ({ night }) => (
  <g>
    <defs>
      <linearGradient id="yd-g" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={mix("#6A5266", "#1A1A30", night)} />
        <stop offset="1" stopColor={mix("#3A2A44", "#0A0A1A", night)} />
      </linearGradient>
    </defs>
    <rect x={-400} y={HALL.base - 40} width={2800} height={500} fill="url(#yd-g)" />
    <rect x={-400} y={HALL.base - 40} width={2800} height={3} fill="#FFC88A" opacity={0.25} />
    {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M ${-200 + i * 420} 1100 L ${120 + i * 300} ${HALL.base - 30}`} stroke="#F2C230" strokeWidth={6} opacity={0.22} />)}
    {[{ x: 300, h: 360 }, { x: 1060, h: 330 }].map((l, i) => (
      <g key={i}>
        <rect x={l.x - 6} y={HALL.base - l.h} width={12} height={l.h} rx={6} fill="#22202E" />
        <path d={`M ${l.x} ${HALL.base - l.h + 4} q 0 -26 40 -26 h 26`} stroke="#22202E" strokeWidth={10} fill="none" />
        <ellipse cx={l.x + 66} cy={HALL.base - l.h - 18} rx={24} ry={8} fill="#FFD08A" />
        <circle cx={l.x + 66} cy={HALL.base - l.h - 14} r={60} fill="#FFB060" opacity={0.12 + 0.18 * night} style={{ filter: "blur(10px)" }} />
        <ellipse cx={l.x + 66} cy={HALL.base + 20} rx={150} ry={22} fill="#FFB060" opacity={0.06 + 0.12 * night} />
      </g>
    ))}
    {[180, 860].map((x, i) => (
      <g key={i}>
        <rect x={x - 10} y={HALL.base - 10} width={20} height={56} rx={8} fill="#3A3448" />
        <rect x={x - 10} y={HALL.base - 2} width={20} height={8} fill="#F2C230" opacity={0.7} />
      </g>
    ))}
  </g>
);

/** twinkling stars; o 0..1 */
export const StarField: React.FC<{ o: number; t: number; seed: string; n?: number; yMax?: number }> = ({ o, t, seed, n = 120, yMax = 700 }) =>
  o > 0.01 ? (
    <g opacity={o}>
      {Array.from({ length: n }, (_, i) => {
        const x = rand(`${seed}x${i}`, -100, 2020), y = rand(`${seed}y${i}`, -60, yMax);
        const r = rand(`${seed}r${i}`, 0.8, 2.4);
        const tw = 0.55 + 0.45 * Math.sin(t * rand(`${seed}s${i}`, 0.04, 0.12) + i);
        return <circle key={i} cx={x} cy={y} r={r} fill={rand(`${seed}c${i}`) > 0.85 ? "#CFE0FF" : "#FFFFFF"} opacity={tw * rand(`${seed}o${i}`, 0.4, 1)} />;
      })}
    </g>
  ) : null;

/** one star that turns warm: heat 0..1 shifts white → infrared orange with a shimmering heat halo */
export const WarmStar: React.FC<{ x: number; y: number; p: number; heat: number; t: number }> = ({ x, y, p, heat, t }) => {
  if (p <= 0.01) return null;
  const core = mix("#FFFFFF", "#FFC48A", heat);
  return (
    <g style={{ mixBlendMode: "screen" }} opacity={Math.min(1, p)}>
      <circle cx={x} cy={y} r={60 + 50 * heat} fill={mix("#B8C8FF", "#FF7A3A", heat)} opacity={0.22 + 0.12 * heat} style={{ filter: "blur(16px)" }} />
      {heat > 0.01
        ? [0, 1, 2].map((k) => {
            const ph = ((t * 0.9 + k * 20) % 60) / 60;
            return <circle key={k} cx={x} cy={y} r={20 + 110 * ph} fill="none" stroke="#FF9A4A" strokeWidth={3} opacity={heat * (1 - ph) * 0.6} strokeDasharray="6 8" />;
          })
        : null}
      <circle cx={x} cy={y} r={7 + 3 * heat} fill={core} />
      <path d={`M ${x - 40} ${y} L ${x + 40} ${y} M ${x} ${y - 40} L ${x} ${y + 40}`} stroke={core} strokeWidth={2} opacity={0.7} />
    </g>
  );
};

/** a landscape phone seen from the front; (x, y) = centre; children draw the screen (screen-local box SCREEN) */
export const PHONE_L = { w: 236, h: 118 };
export const SCREEN = { x: -106, y: -50, w: 212, h: 100 };
export const PhoneFront: React.FC<{ x: number; y: number; s?: number; rot?: number; glow?: number; children?: React.ReactNode; id: string }> = ({ x, y, s = 1, rot = 0, glow = 1, children, id }) => {
  const { w, h } = PHONE_L;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <defs>
        <clipPath id={`${id}-scr`}><rect x={SCREEN.x} y={SCREEN.y} width={SCREEN.w} height={SCREEN.h} rx={10} /></clipPath>
      </defs>
      <rect x={-w / 2 - 4} y={-h / 2 - 4} width={w + 8} height={h + 8} rx={24} fill="#8A8EB0" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={21} fill="#0A0A1A" />
      <g clipPath={`url(#${id}-scr)`}>
        <rect x={SCREEN.x} y={SCREEN.y} width={SCREEN.w} height={SCREEN.h} fill="#1A1430" />
        {children}
      </g>
      <rect x={SCREEN.x} y={SCREEN.y} width={SCREEN.w} height={SCREEN.h} rx={10} fill="#FFFFFF" opacity={0.06 * glow} />
      <path d={`M ${SCREEN.x + 10} ${SCREEN.y + SCREEN.h - 8} L ${SCREEN.x + 70} ${SCREEN.y + 6}`} stroke="#FFFFFF" strokeWidth={8} opacity={0.07} />
      <circle cx={w / 2 - 6} cy={0} r={3} fill="#2A2A40" />
    </g>
  );
};

/** the next-video frame (same as video 2's end card): 16:9, kept clear for the end-screen tile */
export const END_FRAME = { x: 1040, y: 250, w: 780, h: 439 };
/** rounded-rect path for the frame scaled about its centre (k 0..1) */
export const endFramePath = (k = 1) => {
  const { x, y, w, h } = END_FRAME;
  const cx = x + w / 2, cy = y + h / 2;
  const hw = (w / 2) * k, hh = (h / 2) * k, r = 30 * k;
  const x0 = cx - hw, x1 = cx + hw, y0 = cy - hh, y1 = cy + hh;
  return `M ${x0 + r} ${y0} L ${x1 - r} ${y0} Q ${x1} ${y0} ${x1} ${y0 + r} L ${x1} ${y1 - r} Q ${x1} ${y1} ${x1 - r} ${y1} L ${x0 + r} ${y1} Q ${x0} ${y1} ${x0} ${y1 - r} L ${x0} ${y0 + r} Q ${x0} ${y0} ${x0 + r} ${y0} Z`;
};

/** the frame: grows from the warm star (k), a faint warm star field inside, a glowing rim, NEXT ▸ chip */
export const EndFrame: React.FC<{ k: number; chip: number; t: number }> = ({ k, chip, t }) => {
  if (k <= 0.01) return null;
  const { x, y, w, h } = END_FRAME;
  const cx = x + w / 2, cy = y + h / 2;
  const kk = Math.min(1.04, k);
  return (
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <clipPath id="ef-clip"><path d={endFramePath(kk)} /></clipPath>
        <radialGradient id="ef-in" cx="0.5" cy="0.5" r="0.7">
          <stop offset="0" stopColor="#2A1430" />
          <stop offset="1" stopColor="#07061A" />
        </radialGradient>
      </defs>
      <path d={endFramePath(kk)} fill="#05040F" opacity={0.25} transform="translate(8 12)" />
      <g clipPath="url(#ef-clip)">
        <rect x={x - 40} y={y - 40} width={w + 80} height={h + 80} fill="url(#ef-in)" />
        {Array.from({ length: 60 }, (_, i) => (
          <circle key={i} cx={x + rand(`efx${i}`) * w} cy={y + rand(`efy${i}`) * h} r={rand(`efr${i}`, 0.8, 2)} fill="#FFFFFF" opacity={0.3 + 0.4 * Math.sin(t * 0.07 + i)} />
        ))}
        {/* a warm star with its heat halo, small, so the end-screen tile can sit on top */}
        <circle cx={cx} cy={cy} r={120} fill="#FF7A3A" opacity={0.22} style={{ filter: "blur(30px)" }} />
        {[0, 1, 2].map((j) => {
          const ph = ((t * 0.6 + j * 30) % 90) / 90;
          return <circle key={j} cx={cx} cy={cy} r={30 + 150 * ph} fill="none" stroke="#FF9A4A" strokeWidth={3} strokeDasharray="8 10" opacity={(1 - ph) * 0.5} />;
        })}
        <circle cx={cx} cy={cy} r={12} fill="#FFD4A0" />
      </g>
      <path d={endFramePath(kk)} fill="none" stroke="#FFB27A" strokeWidth={5} opacity={0.9} style={{ filter: "drop-shadow(0 0 14px #FF9A4A)" }} />
      {chip > 0.01 ? (
        <g transform={`translate(${x + w / 2} ${y + h + 52}) scale(${Math.min(1.08, chip)})`} opacity={Math.min(1, chip * 1.5)}>
          <rect x={-104} y={-30} width={208} height={60} rx={30} fill="rgba(16,10,34,0.92)" stroke="#FFB27A" strokeWidth={3} />
          <text x={-18} y={11} fontFamily={FONT} fontWeight={900} fontSize={32} letterSpacing={4} fill="#FFFFFF" textAnchor="middle">NEXT</text>
          <path d="M 52 -12 L 74 0 L 52 12 Z" fill="#FFB27A" />
        </g>
      ) : null}
    </svg>
  );
};

/** a rotated-rect polygon path (for match-morphs) */
export function rotRectPath(cx: number, cy: number, w: number, h: number, rotDeg: number) {
  const a = (rotDeg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  const pts = [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]].map(([x, y]) => [cx + x * c - y * s, cy + x * s + y * c]);
  return `M ${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L ")} Z`;
}
/** a circle path (for match-morphs) */
export const circlePath = (cx: number, cy: number, r: number, n = 64) =>
  `M ${Array.from({ length: n }, (_, i) => `${(cx + Math.cos((i / n) * Math.PI * 2) * r).toFixed(1)} ${(cy + Math.sin((i / n) * Math.PI * 2) * r).toFixed(1)}`).join(" L ")} Z`;

export { rgba, light };
