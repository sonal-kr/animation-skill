/**
 * Part 4 props: "13 nm, 6,000 across a hair" and "swallowed by almost everything".
 *  · top-down desk (S13): a brass-rimmed reading loupe (content inside is drawn in lens-local px and clipped),
 *    a single human hair lying on the paper, the hair magnified as a band with cuticle scales
 *  · side view of the print-shop desk (S14): a brass optics clamp holding the EUV pen, a steel ruler in cm,
 *    a water glass, a paper target on an easel, the air-molecule callout bubble
 *  · inside the machine (S15): air molecules, a turbo pump port, a pressure gauge, a glass lens that soaks up
 *    the beam, natural light "candidates" (flame, firefly, lightning) and the empty source socket "?"
 * World units = 1920×1080 at camera zoom 1.
 */
import React from "react";
import { rand, rgba, mix, shade, light } from "../../../components/hybrid-kit";
import { FONT, SVG } from "./cine";
import { EUV, HAND } from "./printshop";

export type Pt = { x: number; y: number };

// ─── S13 · loupe + hair ───────────────────────────────────────────────────────

/** Reading loupe seen from above. (x, y) = lens centre, R = lens radius. Children draw in lens-local px. */
export const Loupe: React.FC<{ id: string; x: number; y: number; R: number; lift?: number; children?: React.ReactNode; handle?: number }> = ({ id, x, y, R, lift = 0, children, handle = 38 }) => {
  const rim = R * 0.12;
  const hx = Math.cos((handle * Math.PI) / 180), hy = Math.sin((handle * Math.PI) / 180);
  const sh = 22 + lift * 60;
  return (
    <g>
      <defs>
        <clipPath id={`${id}-clip`}>
          <circle cx={0} cy={0} r={R} />
        </clipPath>
        <radialGradient id={`${id}-glass`} cx="0.35" cy="0.3" r="0.9">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity={0.16} />
          <stop offset="0.6" stopColor="#CFE4FF" stopOpacity={0.04} />
          <stop offset="0.92" stopColor="#8AB0E0" stopOpacity={0.18} />
          <stop offset="1" stopColor="#4A6A9A" stopOpacity={0.45} />
        </radialGradient>
        <linearGradient id={`${id}-brass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F4D890" />
          <stop offset="0.45" stopColor="#B88A38" />
          <stop offset="1" stopColor="#6A4A18" />
        </linearGradient>
      </defs>
      {/* shadow on the desk */}
      <g transform={`translate(${x + sh} ${y + sh * 1.2})`} opacity={0.35 / (1 + lift)}>
        <circle r={R + rim} fill="none" stroke="#000000" strokeWidth={rim * 1.4} style={{ filter: "blur(8px)" }} />
        <line x1={hx * (R + rim)} y1={hy * (R + rim)} x2={hx * (R + rim + R * 1.3)} y2={hy * (R + rim + R * 1.3)} stroke="#000000" strokeWidth={R * 0.24} strokeLinecap="round" style={{ filter: "blur(8px)" }} />
      </g>
      <g transform={`translate(${x} ${y})`}>
        {/* handle */}
        <line x1={hx * (R + rim * 0.6)} y1={hy * (R + rim * 0.6)} x2={hx * (R + R * 0.34)} y2={hy * (R + R * 0.34)} stroke={`url(#${id}-brass)`} strokeWidth={R * 0.14} strokeLinecap="round" />
        <line x1={hx * (R + R * 0.34)} y1={hy * (R + R * 0.34)} x2={hx * (R + R * 1.4)} y2={hy * (R + R * 1.4)} stroke="#2A1A12" strokeWidth={R * 0.24} strokeLinecap="round" />
        <line x1={hx * (R + R * 0.4) - hy * R * 0.05} y1={hy * (R + R * 0.4) + hx * R * 0.05} x2={hx * (R + R * 1.34) - hy * R * 0.05} y2={hy * (R + R * 1.34) + hx * R * 0.05} stroke="#6A4A3A" strokeWidth={R * 0.05} strokeLinecap="round" opacity={0.7} />
        {/* magnified view */}
        <g clipPath={`url(#${id}-clip)`}>{children}</g>
        <circle r={R} fill={`url(#${id}-glass)`} />
        {/* glints */}
        <path d={`M ${-R * 0.72} ${-R * 0.3} A ${R * 0.8} ${R * 0.8} 0 0 1 ${-R * 0.2} ${-R * 0.76}`} fill="none" stroke="#FFFFFF" strokeWidth={R * 0.05} strokeLinecap="round" opacity={0.55} />
        <path d={`M ${R * 0.62} ${R * 0.5} A ${R * 0.8} ${R * 0.8} 0 0 1 ${R * 0.3} ${R * 0.74}`} fill="none" stroke="#FFFFFF" strokeWidth={R * 0.03} strokeLinecap="round" opacity={0.35} />
        {/* rim */}
        <circle r={R + rim / 2} fill="none" stroke="#1E1812" strokeWidth={rim} />
        <circle r={R + rim * 0.15} fill="none" stroke={`url(#${id}-brass)`} strokeWidth={rim * 0.3} />
        <circle r={R + rim * 0.95} fill="none" stroke="#5A4A3A" strokeWidth={rim * 0.12} opacity={0.8} />
      </g>
    </g>
  );
};

/** One human hair lying on the desk, world coords: a long gentle curve, straight + horizontal near `at`. */
export function hairPath(at: Pt): string {
  const { x, y } = at;
  return `M ${x - 560} ${y + 90} C ${x - 420} ${y + 40}, ${x - 330} ${y}, ${x - 200} ${y} L ${x + 200} ${y} C ${x + 330} ${y}, ${x + 430} ${y - 30}, ${x + 520} ${y - 110} C ${x + 580} ${y - 160}, ${x + 560} ${y - 220}, ${x + 500} ${y - 230}`;
}
export const HAIR_W = 5;
export const HAIR_COL = "#3A2416";

export const HairStrand: React.FC<{ at: Pt; o?: number; lift?: number }> = ({ at, o = 1, lift = 0 }) => (
  <g opacity={o}>
    <path d={hairPath({ x: at.x + 10 + lift * 50, y: at.y + 14 + lift * 70 })} fill="none" stroke="#000000" strokeWidth={HAIR_W * 1.6} opacity={0.3 / (1 + lift * 2)} style={{ filter: `blur(${3 + lift * 8}px)` }} />
    <path d={hairPath(at)} fill="none" stroke={HAIR_COL} strokeWidth={HAIR_W} strokeLinecap="round" />
    <path d={hairPath({ x: at.x, y: at.y - 1.2 })} fill="none" stroke="#8A6040" strokeWidth={1.4} strokeLinecap="round" opacity={0.8} />
  </g>
);

/** The hair magnified: a horizontal band (lens-local), y0 = top edge, h = thickness, with overlapping cuticle scales. */
export const HairBand: React.FC<{ id: string; y0: number; h: number; x0: number; x1: number }> = ({ id, y0, h, x0, x1 }) => {
  const step = h * 0.55;
  const n = Math.ceil((x1 - x0) / step) + 2;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-hair`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1E1008" />
          <stop offset="0.18" stopColor="#7A5030" />
          <stop offset="0.38" stopColor="#B08058" />
          <stop offset="0.62" stopColor="#6A4226" />
          <stop offset="1" stopColor="#1A0C06" />
        </linearGradient>
      </defs>
      <rect x={x0} y={y0 + h * 0.06} width={x1 - x0} height={h} fill="#000000" opacity={0.3} style={{ filter: "blur(3px)" }} />
      <rect x={x0} y={y0} width={x1 - x0} height={h} fill={`url(#${id}-hair)`} />
      {Array.from({ length: n }, (_, i) => {
        const x = x0 + i * step + rand(`${id}c${i}`, -0.12, 0.12) * step;
        const bow = step * 0.45;
        return (
          <path
            key={i}
            d={`M ${x} ${y0 + h * 0.02} C ${x + bow} ${y0 + h * 0.25}, ${x + bow} ${y0 + h * 0.75}, ${x} ${y0 + h * 0.98}`}
            fill="none"
            stroke={i % 2 ? "#E0B890" : "#2A160A"}
            strokeWidth={h * 0.035}
            opacity={i % 2 ? 0.35 : 0.45}
          />
        );
      })}
      <rect x={x0} y={y0 + h * 0.3} width={x1 - x0} height={h * 0.08} fill="#FFE8CC" opacity={0.22} />
    </g>
  );
};

// ─── S14 · side view of the desk ──────────────────────────────────────────────

/** brass optics clamp on a small base: two posts with V-cradles; (x, y) = base centre on the desk */
export const PenClamp: React.FC<{ x: number; y: number; span?: number; h?: number }> = ({ x, y, span = 150, h = 52 }) => (
  <g>
    <ellipse cx={x + 10} cy={y + 6} rx={span * 0.7} ry={10} fill="#000000" opacity={0.35} style={{ filter: "blur(6px)" }} />
    <rect x={x - span * 0.62} y={y - 14} width={span * 1.24} height={16} rx={5} fill="#2A2A32" />
    <rect x={x - span * 0.62} y={y - 14} width={span * 1.24} height={4} rx={2} fill="#5A5A66" />
    {[-1, 1].map((k) => (
      <g key={k}>
        <rect x={x + k * span * 0.4 - 6} y={y - 14 - h} width={12} height={h} fill="#C89A48" />
        <rect x={x + k * span * 0.4 - 6} y={y - 14 - h} width={4} height={h} fill="#F0D48A" opacity={0.8} />
        <path d={`M ${x + k * span * 0.4 - 16} ${y - 14 - h - 12} L ${x + k * span * 0.4} ${y - 14 - h + 4} L ${x + k * span * 0.4 + 16} ${y - 14 - h - 12}`} fill="none" stroke="#C89A48" strokeWidth={6} strokeLinejoin="round" />
      </g>
    ))}
  </g>
);

/** steel ruler lying on the desk (front edge view), 0 at x0, `cm` px per centimetre */
export const DeskRuler: React.FC<{ x0: number; x1: number; y: number; cm: number; start?: number }> = ({ x0, x1, y, cm, start = 60 }) => {
  const n = Math.floor((x1 - (x0 - start)) / (cm / 10));
  return (
    <g>
      <rect x={x0 - start + 6} y={y + 6} width={x1 - x0 + start} height={30} fill="#000000" opacity={0.3} style={{ filter: "blur(5px)" }} />
      <rect x={x0 - start} y={y} width={x1 - x0 + start} height={28} rx={3} fill="#B8BEC8" />
      <rect x={x0 - start} y={y} width={x1 - x0 + start} height={6} rx={3} fill="#E8ECF4" />
      <rect x={x0 - start} y={y + 24} width={x1 - x0 + start} height={4} fill="#7A808C" />
      {Array.from({ length: n }, (_, i) => {
        const xx = x0 - start + i * (cm / 10);
        const mm = Math.round((xx - x0) / (cm / 10));
        if (mm < -5) return null;
        const big = mm % 10 === 0, half = mm % 5 === 0;
        return <rect key={i} x={xx} y={y} width={big ? 2.4 : 1.4} height={big ? 14 : half ? 10 : 6} fill="#2A2E38" />;
      })}
      {Array.from({ length: Math.floor((x1 - x0) / cm) + 1 }, (_, c) => (
        <text key={c} x={x0 + c * cm} y={y + 25} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={11} fill="#2A2E38">{c}</text>
      ))}
      <text x={x0 - start + 8} y={y + 23} fontFamily={FONT} fontWeight={900} fontSize={10} fill="#4A4E58">cm</text>
    </g>
  );
};

/** water glass, side view; (x, y) = centre of the base on the desk */
export const WaterGlass: React.FC<{ x: number; y: number; h?: number; w?: number; heat?: number }> = ({ x, y, h = 150, w = 92, heat = 0 }) => {
  const top = y - h;
  const wt = w / 2, wb = w * 0.4;
  const body = `M ${x - wt} ${top} L ${x - wb} ${y} L ${x + wb} ${y} L ${x + wt} ${top} Z`;
  const wl = top + h * 0.34;
  const k = (wl - top) / h;
  const ww = wt - (wt - wb) * k;
  return (
    <g>
      <ellipse cx={x + 8} cy={y + 4} rx={w * 0.55} ry={8} fill="#000000" opacity={0.3} style={{ filter: "blur(5px)" }} />
      <path d={body} fill="#CFE6FF" opacity={0.16} />
      <path d={`M ${x - ww} ${wl} L ${x - wb} ${y} L ${x + wb} ${y} L ${x + ww} ${wl} Z`} fill="#7AB8E8" opacity={0.28} />
      <ellipse cx={x} cy={wl} rx={ww} ry={6} fill="#BFE0FF" opacity={0.5} />
      <path d={body} fill="none" stroke="#E8F4FF" strokeWidth={3} opacity={0.75} />
      <rect x={x - wb} y={y - 10} width={wb * 2} height={10} fill="#E8F4FF" opacity={0.35} />
      <line x1={x - wt + 10} y1={top + 14} x2={x - wb + 8} y2={y - 18} stroke="#FFFFFF" strokeWidth={5} opacity={0.4} strokeLinecap="round" />
      <ellipse cx={x} cy={top} rx={wt} ry={7} fill="none" stroke="#E8F4FF" strokeWidth={3} opacity={0.8} />
      {heat > 0.01 ? (
        <g style={{ mixBlendMode: "screen" }}>
          <ellipse cx={x - wt * 0.92} cy={y - h * 0.62} rx={16 * heat} ry={26 * heat} fill={EUV} opacity={0.9 * heat} style={{ filter: "blur(4px)" }} />
          <ellipse cx={x - wt * 0.92} cy={y - h * 0.62} rx={6 * heat} ry={10 * heat} fill="#FFFFFF" opacity={0.9 * heat} />
        </g>
      ) : null}
    </g>
  );
};

/** paper target on a little wooden easel; (x, y) = foot centre */
export const TargetCard: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g>
    <ellipse cx={x + 8} cy={y + 4} rx={70} ry={8} fill="#000000" opacity={0.3} style={{ filter: "blur(5px)" }} />
    <path d={`M ${x - 50} ${y} L ${x - 20} ${y - 190} M ${x + 50} ${y} L ${x + 20} ${y - 190} M ${x} ${y - 160} L ${x + 30} ${y}`} stroke="#8A5A30" strokeWidth={9} strokeLinecap="round" />
    <rect x={x - 70} y={y - 210} width={140} height={150} rx={4} fill="#F6EEDC" />
    {[56, 40, 24, 9].map((r, i) => <circle key={r} cx={x} cy={y - 135} r={r} fill={i % 2 ? "#F6EEDC" : "#C8382A"} />)}
    <rect x={x - 74} y={y - 66} width={148} height={10} rx={3} fill="#6A4220" />
  </g>
);

/** the violet beam out of the tip: bright core that dies within `len` px (exponential fade) */
export const DyingBeam: React.FC<{ id: string; x0: number; y: number; len: number; on: number; stopAt?: number; t: number }> = ({ id, x0, y, len, on, stopAt, t }) => {
  if (on <= 0.01) return null;
  const L = stopAt !== undefined ? Math.min(len, stopAt - x0) : len;
  const reach = L * Math.min(1, on);
  return (
    <g style={{ mixBlendMode: "screen" }}>
      <defs>
        <linearGradient id={`${id}-g`} gradientUnits="userSpaceOnUse" x1={x0} y1={0} x2={x0 + len} y2={0}>
          <stop offset="0" stopColor="#FFFFFF" stopOpacity={1} />
          <stop offset="0.25" stopColor={EUV} stopOpacity={0.75} />
          <stop offset="0.6" stopColor={EUV} stopOpacity={0.2} />
          <stop offset="1" stopColor={EUV} stopOpacity={0} />
        </linearGradient>
      </defs>
      <circle cx={x0} cy={y} r={40} fill={EUV} opacity={0.35 * on} style={{ filter: "blur(12px)" }} />
      <rect x={x0} y={y - 26} width={reach} height={52} fill={`url(#${id}-g)`} style={{ filter: "blur(12px)" }} />
      <rect x={x0} y={y - 7} width={reach} height={14} rx={7} fill={`url(#${id}-g)`} />
      <rect x={x0} y={y - 2} width={reach * 0.65} height={4} rx={2} fill="#FFFFFF" opacity={0.9} />
      {/* sparks where the air eats it */}
      {Array.from({ length: 9 }, (_, i) => {
        const ph = (t * 0.9 + i * 7.3) % 12;
        if (ph > 4) return null;
        const xx = x0 + rand(`${id}sx${i}${Math.floor((t * 0.9 + i * 7.3) / 12)}`, 0.25, 0.95) * reach;
        const yy = y + rand(`${id}sy${i}${Math.floor((t * 0.9 + i * 7.3) / 12)}`, -12, 12);
        return <circle key={i} cx={xx} cy={yy} r={3.5 * (1 - ph / 4)} fill="#F2DCFF" opacity={on * (1 - ph / 4)} />;
      })}
    </g>
  );
};

/** callout bubble: photons fly in from the left and vanish where an air molecule swallows them. Screen coords. */
export const MoleculeBubble: React.FC<{ id: string; x: number; y: number; r: number; p: number; t: number; anchor: Pt; label?: string }> = ({ id, x, y, r, p, t, anchor, label = "air" }) => {
  if (p <= 0.01) return null;
  const s = Math.min(1.05, p);
  const mols = Array.from({ length: 16 }, (_, i) => ({
    x: rand(`${id}mx${i}`, -0.82, 0.82) * r,
    y: rand(`${id}my${i}`, -0.7, 0.7) * r,
    a: rand(`${id}ma${i}`, 0, 180),
    c: i % 4 === 0 ? "#E07A6A" : "#7A9AD8",
  })).filter((m) => Math.hypot(m.x, m.y) < r * 0.86);
  const photons = Array.from({ length: 18 }, (_, i) => {
    const period = 46;
    const born = i * 7;
    const age = ((t - born) % period + period) % period;
    const y0 = rand(`${id}py${i}`, -0.55, 0.55) * r;
    const die = rand(`${id}pd${i}`, 0.15, 0.95) * r * 1.6; // distance before it is swallowed
    const d = age * 7;
    return { x: -r * 0.95 + Math.min(d, die), y: y0, dead: d >= die, since: (d - die) / 7 };
  });
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={Math.min(1, p * 1.5)}>
      <defs>
        <clipPath id={`${id}-c`}><circle r={r} /></clipPath>
      </defs>
      <line x1={0} y1={0} x2={(anchor.x - x) / s} y2={(anchor.y - y) / s} stroke="#FFFFFF" strokeWidth={3} strokeDasharray="8 8" opacity={0.6} />
      <circle r={r + 8} fill="#FFFFFF" opacity={0.9} />
      <circle r={r} fill="#14102A" />
      <g clipPath={`url(#${id}-c)`}>
        <circle r={r} fill={rgba(EUV, 0.08)} />
        {mols.map((m, i) => {
          const jx = Math.sin(t * 0.21 + i) * 5, jy = Math.cos(t * 0.17 + i * 2) * 5;
          return (
            <g key={i} transform={`translate(${m.x + jx} ${m.y + jy}) rotate(${m.a + t * 0.8 * (i % 2 ? 1 : -1)})`}>
              <circle cx={-9} cy={0} r={10} fill={m.c} />
              <circle cx={9} cy={0} r={10} fill={shade(m.c, 0.1)} />
              <circle cx={-12} cy={-4} r={3.5} fill="#FFFFFF" opacity={0.5} />
            </g>
          );
        })}
        {photons.map((ph, i) =>
          !ph.dead ? (
            <g key={i}>
              <line x1={ph.x - 26} y1={ph.y} x2={ph.x} y2={ph.y} stroke={EUV} strokeWidth={5} strokeLinecap="round" opacity={0.6} />
              <circle cx={ph.x} cy={ph.y} r={6} fill="#F2DCFF" />
            </g>
          ) : ph.since < 6 ? (
            <circle key={i} cx={ph.x} cy={ph.y} r={8 + ph.since * 4} fill="none" stroke="#FFE36A" strokeWidth={3} opacity={1 - ph.since / 6} />
          ) : null
        )}
      </g>
      <circle r={r} fill="none" stroke={EUV} strokeWidth={4} opacity={0.8} />
      <g transform={`translate(0 ${r + 46})`}>
        <rect x={-(label.length * 9 + 26)} y={-30} width={label.length * 18 + 52} height={46} rx={23} fill="rgba(20,10,40,0.85)" />
        <text x={0} y={2} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill="#E9C4FF">{label}</text>
      </g>
    </g>
  );
};

/** hand-written ✕ + word (red, Caveat), pops with p */
export const Nope: React.FC<{ x: number; y: number; p: number; text: string; size?: number }> = ({ x, y, p, text, size = 52 }) => {
  if (p <= 0.01) return null;
  const s = Math.min(1.1, p);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={Math.min(1, p * 2)}>
      <path d="M -22 -22 L 22 22 M 22 -22 L -22 22" stroke="#E8303A" strokeWidth={9} strokeLinecap="round" />
      <text x={34} y={size * 0.32} fontFamily={HAND} fontWeight={700} fontSize={size} fill="#E8303A">{text}</text>
    </g>
  );
};

// ─── S15 · inside the machine ─────────────────────────────────────────────────

export const SHELL_IN = { x0: 130, x1: 1790, y0: 170, y1: 985 };
export const PUMP = { x: 1100, y: 1000 };

/** air molecules filling the shell; `pump` 0..1 sucks them out through PUMP (each with its own start). */
export const AirMolecules: React.FC<{ id: string; n: number; t: number; pumpAt: number; frame: number }> = ({ id, n, t, pumpAt, frame }) => (
  <svg width={1920} height={1080} style={SVG}>
    {Array.from({ length: n }, (_, i) => {
      const bx = SHELL_IN.x0 + rand(`${id}x${i}`) * (SHELL_IN.x1 - SHELL_IN.x0);
      const by = SHELL_IN.y0 + rand(`${id}y${i}`) * (SHELL_IN.y1 - SHELL_IN.y0);
      const x = bx + Math.sin(t * rand(`${id}fx${i}`, 0.02, 0.05) + i) * 26;
      const y = by + Math.cos(t * rand(`${id}fy${i}`, 0.02, 0.05) + i * 1.7) * 22;
      const start = pumpAt + rand(`${id}s${i}`, 0, 1) * 48 + (Math.hypot(bx - PUMP.x, by - PUMP.y) / 1400) * 10;
      const k = Math.max(0, Math.min(1, (frame - start) / 26));
      if (k >= 1) return null;
      const e = k * k * k;
      const px = x + (PUMP.x - x) * e, py = y + (PUMP.y - y) * e;
      const c = i % 4 === 0 ? "#E89A8A" : "#9AB4E8";
      const sc = 1 - 0.5 * e;
      return (
        <g key={i} transform={`translate(${px} ${py}) rotate(${rand(`${id}a${i}`, 0, 180) + t * (i % 2 ? 1.2 : -1.2)}) scale(${sc})`} opacity={0.75 * (1 - e * 0.6)}>
          {k > 0 ? <line x1={0} y1={0} x2={(x - px) * 0.25} y2={(y - py) * 0.25} stroke={c} strokeWidth={4} opacity={0.4} /> : null}
          <circle cx={-6} cy={0} r={7} fill={c} />
          <circle cx={6} cy={0} r={7} fill={shade(c, 0.12)} />
        </g>
      );
    })}
  </svg>
);

/** turbo pump on the shell floor: flange, spinning rotor seen from the side, pipe going down out of frame */
export const PumpPort: React.FC<{ spin: number; glow: number; at?: Pt }> = ({ spin, glow, at = PUMP }) => {
  const PUMP = at;
  return (
  <svg width={1920} height={1080} style={SVG}>
    <rect x={PUMP.x - 70} y={PUMP.y + 10} width={140} height={200} fill="#2A2C40" />
    <rect x={PUMP.x - 70} y={PUMP.y + 10} width={30} height={200} fill="#4A4E68" />
    <rect x={PUMP.x - 96} y={PUMP.y - 10} width={192} height={26} rx={6} fill="#5A5E7A" />
    {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={PUMP.x - 80 + i * 32} cy={PUMP.y + 3} r={4} fill="#2A2C40" />)}
    <rect x={PUMP.x - 62} y={PUMP.y + 26} width={124} height={60} rx={6} fill="#14121E" />
    {Array.from({ length: 7 }, (_, i) => {
      const ph = ((i / 7 + spin) % 1) * Math.PI;
      const xx = PUMP.x + Math.cos(ph) * 56;
      return <rect key={i} x={xx - 3} y={PUMP.y + 30} width={6 * Math.abs(Math.sin(ph)) + 2} height={52} fill="#9AA0C0" opacity={0.4 + 0.5 * Math.sin(ph)} />;
    })}
    <rect x={PUMP.x - 62} y={PUMP.y + 26} width={124} height={60} rx={6} fill={rgba("#5BE0FF", 0.25 * glow)} />
  </svg>
  );
};

/** round pressure gauge, needle 0 (air) → 1 (vacuum). Screen coords. */
export const PressureGauge: React.FC<{ x: number; y: number; r: number; v: number; p: number }> = ({ x, y, r, v, p }) => {
  if (p <= 0.01) return null;
  const a0 = -220, a1 = 40;
  const ang = ((a0 + (a1 - a0) * v) * Math.PI) / 180;
  const arc = (from: number, to: number, rr: number) => {
    const f = (from * Math.PI) / 180, tt = (to * Math.PI) / 180;
    return `M ${Math.cos(f) * rr} ${Math.sin(f) * rr} A ${rr} ${rr} 0 ${to - from > 180 ? 1 : 0} 1 ${Math.cos(tt) * rr} ${Math.sin(tt) * rr}`;
  };
  return (
    <svg width={1920} height={1080} style={SVG}>
      <g transform={`translate(${x} ${y}) scale(${Math.min(1.08, p)})`} opacity={Math.min(1, p * 2)}>
        <circle r={r + 16} fill="#000000" opacity={0.35} transform="translate(6 10)" style={{ filter: "blur(8px)" }} />
        <circle r={r + 16} fill="#B8BCCB" />
        <circle r={r + 8} fill="#5A5E70" />
        <circle r={r} fill="#F4F2EA" />
        <path d={arc(a0, a0 + 60, r * 0.8)} fill="none" stroke="#E8A040" strokeWidth={r * 0.12} />
        <path d={arc(a1 - 60, a1, r * 0.8)} fill="none" stroke="#5A7AE8" strokeWidth={r * 0.12} />
        {Array.from({ length: 14 }, (_, i) => {
          const a = ((a0 + ((a1 - a0) * i) / 13) * Math.PI) / 180;
          return <line key={i} x1={Math.cos(a) * r * 0.62} y1={Math.sin(a) * r * 0.62} x2={Math.cos(a) * r * 0.72} y2={Math.sin(a) * r * 0.72} stroke="#2A2A36" strokeWidth={i % 13 === 0 ? 4 : 2} />;
        })}
        <text x={-r * 0.48} y={r * 0.6} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={r * 0.2} fill="#A86A20">AIR</text>
        <text x={r * 0.4} y={r * 0.6} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={r * 0.17} fill="#3A5AC8">VACUUM</text>
        <line x1={-Math.cos(ang) * r * 0.14} y1={-Math.sin(ang) * r * 0.14} x2={Math.cos(ang) * r * 0.74} y2={Math.sin(ang) * r * 0.74} stroke="#C8302A" strokeWidth={5} strokeLinecap="round" />
        <circle r={r * 0.09} fill="#2A2A36" />
        <ellipse cx={-r * 0.3} cy={-r * 0.45} rx={r * 0.45} ry={r * 0.18} fill="#FFFFFF" opacity={0.35} transform={`rotate(-20 ${-r * 0.3} ${-r * 0.45})`} />
      </g>
    </svg>
  );
};

/** biconvex glass lens on the beam, `angle` deg = the lens axis (beam direction); heat 0..1 */
export const GlassLens: React.FC<{ x: number; y: number; angle: number; s?: number; heat: number; o?: number }> = ({ x, y, angle, s = 1, heat, o = 1 }) => {
  const H = 120, W = 30;
  const body = `M 0 ${-H} C ${W * 1.4} ${-H * 0.6}, ${W * 1.4} ${H * 0.6}, 0 ${H} C ${-W * 1.4} ${H * 0.6}, ${-W * 1.4} ${-H * 0.6}, 0 ${-H} Z`;
  const hot = mix("#B46BFF", "#FF8A3A", Math.max(0, heat - 0.5) * 2);
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${s})`} opacity={o}>
      <path d={body} fill="#BFE0FF" opacity={0.3} />
      <path d={body} fill="none" stroke="#E8F6FF" strokeWidth={4} opacity={0.85} />
      <path d={`M ${-W * 0.6} ${-H * 0.6} C ${-W * 0.9} ${-H * 0.2}, ${-W * 0.9} ${H * 0.1}, ${-W * 0.7} ${H * 0.3}`} fill="none" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity={0.6} />
      <rect x={-8} y={-H - 18} width={16} height={22} rx={4} fill="#5A5E7A" />
      <rect x={-8} y={H - 4} width={16} height={22} rx={4} fill="#5A5E7A" />
      {heat > 0.01 ? (
        <g style={{ mixBlendMode: "screen" }}>
          <ellipse cx={-W * 0.4} cy={0} rx={40 * heat} ry={70 * heat} fill={hot} opacity={0.55 * Math.min(1, heat)} style={{ filter: "blur(10px)" }} />
          <ellipse cx={-W * 0.5} cy={0} rx={12 * heat} ry={24 * heat} fill="#FFFFFF" opacity={0.8 * Math.min(1, heat)} />
        </g>
      ) : null}
    </g>
  );
};

/** a natural light "candidate" orb: 0 flame, 1 firefly, 2 lightning; `dead` 0..1 greys it out */
export const NatureOrb: React.FC<{ x: number; y: number; kind: 0 | 1 | 2; p: number; dead: number; t: number }> = ({ x, y, kind, p, dead, t }) => {
  if (p <= 0.01 || dead >= 1) return null;
  const col = ["#FFB040", "#C8FF6A", "#BFE4FF"][kind];
  const c = mix(col, "#5A5A66", dead);
  const r = 54;
  const flick = 1 + 0.06 * Math.sin(t * 0.6 + kind * 2);
  return (
    <g transform={`translate(${x} ${y + dead * 60}) scale(${Math.min(1.08, p) * (1 - dead * 0.35)})`} opacity={(1 - dead) * Math.min(1, p * 2)}>
      <circle r={r * 2.2 * flick} fill={rgba(c, 0.18 * (1 - dead))} style={{ filter: "blur(14px)" }} />
      <circle r={r} fill={rgba("#120E26", 0.85)} stroke={c} strokeWidth={4} />
      {kind === 0 ? (
        <g transform={`scale(${flick})`}>
          <path d="M 0 -34 C 18 -12, 24 4, 20 16 C 16 30, -16 30, -20 16 C -24 4, -10 -6, -4 -14 C -2 -6, 4 -2, 6 -6 C 8 -14, 4 -24, 0 -34 Z" fill={c} />
          <path d="M 0 -4 C 8 6, 10 14, 6 20 C 2 26, -6 26, -8 18 C -10 10, -4 4, 0 -4 Z" fill={light(c, 0.5)} />
        </g>
      ) : kind === 1 ? (
        <g transform={`rotate(-25)`}>
          <ellipse cx={0} cy={8} rx={12} ry={18} fill={c} opacity={0.9} />
          <circle cx={0} cy={8} r={26 * flick} fill={c} opacity={0.25} />
          <ellipse cx={0} cy={-12} rx={9} ry={11} fill="#3A3A2A" />
          <ellipse cx={-14} cy={-4} rx={14} ry={7} fill="#E8F0FF" opacity={0.6} transform="rotate(-30 -14 -4)" />
          <ellipse cx={14} cy={-4} rx={14} ry={7} fill="#E8F0FF" opacity={0.6} transform="rotate(30 14 -4)" />
        </g>
      ) : (
        <path d="M 6 -36 L -16 4 L -2 4 L -10 36 L 18 -8 L 4 -8 L 14 -36 Z" fill={c} />
      )}
      {dead > 0.05 ? <path d="M -30 -30 L 30 30 M 30 -30 L -30 30" stroke="#E8303A" strokeWidth={7} strokeLinecap="round" opacity={Math.min(1, dead * 3) * (1 - dead)} /> : null}
    </g>
  );
};

/** the empty source socket: dashed ring + a glowing "?" */
export const EmptySocket: React.FC<{ x: number; y: number; p: number; pulse: number; t: number }> = ({ x, y, p, pulse, t }) => {
  if (p <= 0.01) return null;
  const s = Math.min(1.08, p);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={Math.min(1, p * 2)}>
      <circle r={150 * (1 + 0.15 * pulse)} fill={rgba(EUV, 0.12 + 0.12 * pulse)} style={{ filter: "blur(24px)" }} />
      <circle r={78} fill="none" stroke="#C9A8FF" strokeWidth={4} strokeDasharray="12 12" strokeDashoffset={-t * 0.6} opacity={0.8} />
      <text x={0} y={52} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={150} fill="#F2E2FF" style={{ filter: `drop-shadow(0 0 ${18 + 20 * pulse}px ${EUV})` }}>?</text>
    </g>
  );
};
