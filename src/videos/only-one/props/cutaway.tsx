/**
 * The EUV machine cut open (designed once; reused in S05, S08–S11, S17): the whole light path in one frame.
 *
 *   tin nozzle → droplets → plasma (the star) ← CO₂ laser through the collector's centre hole
 *   collector mirror → intermediate focus → illuminator mirrors → reflective mask (top) → projection mirrors → wafer
 *
 * Mirrors are oriented automatically: each one's normal bisects its incoming and outgoing beam.
 * The beam loses ~30 % at every bounce (width + brightness), so the 2 % story is already in the art.
 * Screen coordinates (1920×1080).
 */
import React from "react";
import { mix, rgba } from "../../../components/hybrid-kit";
import { TinDroplet } from "./droplet";

export type P = { x: number; y: number };
export const PLASMA: P = { x: 440, y: 640 };
export const IF: P = { x: 660, y: 640 };
/** bounce points after the intermediate focus; index 4 is the mask, the last is the wafer */
export const BOUNCES: P[] = [
  { x: 800, y: 860 },
  { x: 900, y: 470 },
  { x: 770, y: 300 },
  { x: 960, y: 190 },
  { x: 1190, y: 176 }, // mask
  { x: 1430, y: 400 },
  { x: 1080, y: 500 },
  { x: 1440, y: 610 },
  { x: 1090, y: 720 },
  { x: 1400, y: 820 },
  { x: 1240, y: 930 }, // wafer
];
export const MASK_I = 4;
const COLLECTOR = { x: 250, y: 640 };

const unit = (a: P, b: P) => {
  const dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1;
  return { x: dx / l, y: dy / l };
};
/** beam intensity after n reflections (collector counts as the first) */
export const intensity = (n: number) => Math.pow(0.7, n);

/** tin film on part j (0 = collector, 1..10 = mirrors/mask) for an overall coating level `tin` 0..1 (in beam order) */
export const tinOn = (tin: number, j: number) => Math.max(0, Math.min(1, (tin * 14 - j) / 2.5));
/** light left after the collector and mirrors 1..i are coated */
const through = (tin: number, i: number) => {
  let m = 1;
  for (let j = 0; j <= i; j++) m *= 1 - 0.93 * tinOn(tin, j);
  return m;
};
const TIN_GREY = "#6E6C78";

const TinFilm: React.FC<{ d: number; len: number; seed: string }> = ({ d, len, seed }) =>
  d > 0.01 ? (
    <g opacity={Math.min(1, d * 1.2)}>
      <rect x={-8} y={-len / 2 + 2} width={12} height={len - 4} rx={4} fill={TIN_GREY} />
      {Array.from({ length: 9 }, (_, i) => (
        <circle key={i} cx={-2 + ((i * 37) % 7) - 3} cy={-len / 2 + 8 + ((i * 53 + seed.length * 11) % (len - 16))} r={2.5 + (i % 3)} fill="#4E4C58" />
      ))}
    </g>
  ) : null;

const Mirror: React.FC<{ at: P; n: P; len?: number; id: string; tint: string; tin?: number }> = ({ at, n, len = 118, id, tint, tin = 0 }) => {
  const ang = (Math.atan2(n.y, n.x) * 180) / Math.PI;
  return (
    <g transform={`translate(${at.x} ${at.y}) rotate(${ang})`}>
      <defs>
        <linearGradient id={`mr-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5A6090" />
          <stop offset="0.45" stopColor="#E9EDF8" />
          <stop offset="0.55" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#7C82A8" />
        </linearGradient>
      </defs>
      {/* slab sits behind the reflecting surface (surface faces +x = the normal) */}
      <rect x={-26} y={-len / 2} width={26} height={len} rx={9} fill={`url(#mr-${id})`} transform="rotate(0)" />
      <rect x={-6} y={-len / 2 + 4} width={7} height={len - 8} rx={3.5} fill={tint} opacity={0.9} />
      <rect x={-40} y={-14} width={16} height={28} rx={5} fill="#2C2850" />
      <TinFilm d={tin} len={len} seed={id} />
    </g>
  );
};

export const LightPath: React.FC<{
  /** reveal 0..1 along the beam (0 = only the star) */
  reveal?: number;
  t?: number;
  /** show the inner bodies (mirrors, mask, wafer) */
  parts?: boolean;
  /** highlight one bounce index (e.g. the mask) */
  focus?: number;
  /** 0..1: the light source (laser, star, cone, nozzle + droplets); 0 = an empty source chamber */
  source?: number;
  /** 0..1: the collector dish */
  collector?: number;
  /** per-part pop scale (k = 0..9 mirrors/mask, 10 = wafer); default all 1 */
  pop?: (k: number) => number;
  /** beam brightness multiplier */
  beam?: number;
  /** 0..1: tin coating creeping down the light path (collector first); dims the beam after each coated part */
  tin?: number;
  /** 0..1: the collected cone (star → intermediate focus); 0 hides it */
  cone?: number;
}> = ({ reveal = 1, t = 0, parts = true, focus, source = 1, collector = 1, pop, beam = 1, tin = 0, cone = 1 }) => {
  const popK = (k: number) => (pop ? Math.max(0, pop(k)) : 1);
  const pts: P[] = [IF, ...BOUNCES];
  const segs = pts.slice(0, -1).map((a, i) => ({ a, b: pts[i + 1], i }));
  const total = segs.length;
  const shown = reveal * total;
  const beamCol = "#B46BFF";
  const strobe = 0.85 + 0.15 * Math.sin(t * 1.3);
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <defs>
        <linearGradient id="cw-col" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#4A5080" />
          <stop offset="0.6" stopColor="#E8ECF8" />
          <stop offset="0.75" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#8A90B8" />
        </linearGradient>
        <linearGradient id="cw-irid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5BE0FF" />
          <stop offset="0.35" stopColor="#B98CFF" />
          <stop offset="0.65" stopColor="#FF9AD8" />
          <stop offset="1" stopColor="#7FF5C8" />
        </linearGradient>
        <radialGradient id="cw-cone" cx="0" cy="0.5" r="1">
          <stop offset="0" stopColor="#E9C4FF" stopOpacity="0.55" />
          <stop offset="1" stopColor="#8A2BFF" stopOpacity="0.05" />
        </radialGradient>
        <filter id="cw-blur"><feGaussianBlur stdDeviation="10" /></filter>
        <filter id="cw-blur2"><feGaussianBlur stdDeviation="3" /></filter>
      </defs>

      <g opacity={source}>
      {/* CO₂ laser: enters through the collector's centre hole */}
      <line x1={60} y1={PLASMA.y} x2={PLASMA.x - 30} y2={PLASMA.y} stroke="#FF2A3A" strokeWidth={26} strokeOpacity={0.25} filter="url(#cw-blur)" />
      <line x1={60} y1={PLASMA.y} x2={PLASMA.x - 30} y2={PLASMA.y} stroke="#FF5A5A" strokeWidth={7} strokeLinecap="round" />
      <line x1={60} y1={PLASMA.y} x2={PLASMA.x - 30} y2={PLASMA.y} stroke="#FFD0C8" strokeWidth={2} />

      {/* EUV from the star, gathered by the collector into a cone to the intermediate focus */}
      <path d={`M 312 420 L ${IF.x} ${IF.y} L 312 860 Z`} fill="url(#cw-cone)" opacity={strobe * through(tin, 0) * cone} style={{ mixBlendMode: "screen" }} />
      <path d={`M 312 420 L ${PLASMA.x} ${PLASMA.y} L 312 860`} fill="none" stroke="#D9A8FF" strokeOpacity={0.25 * cone} strokeWidth={3} />
      </g>

      {/* collector: ellipsoidal dish around the star, iridescent multilayer face */}
      <g opacity={collector}>
        <path d="M 318 412 C 160 470, 132 810, 318 868 L 300 892 C 98 828, 120 452, 300 388 Z" fill="url(#cw-col)" />
        <path d="M 318 412 C 160 470, 132 810, 318 868" fill="none" stroke="url(#cw-irid)" strokeWidth={8} />
        <rect x={COLLECTOR.x - 120} y={PLASMA.y - 16} width={44} height={32} rx={8} fill="#140F30" />
        {tinOn(tin, 0) > 0.01 ? (
          <g opacity={tinOn(tin, 0)}>
            <path d="M 318 412 C 160 470, 132 810, 318 868" fill="none" stroke={TIN_GREY} strokeWidth={14} />
            {Array.from({ length: 22 }, (_, i) => {
              const u = i / 21, w = 1 - u;
              const x = w * w * w * 318 + 3 * w * w * u * 160 + 3 * w * u * u * 132 + u * u * u * 318;
              const y = w * w * w * 412 + 3 * w * w * u * 470 + 3 * w * u * u * 810 + u * u * u * 868;
              return <circle key={i} cx={x + ((i * 7) % 5) - 2} cy={y} r={3 + (i % 3)} fill="#4E4C58" />;
            })}
          </g>
        ) : null}
      </g>

      <g opacity={source}>
      {/* tin nozzle + droplet stream + catcher */}
      <rect x={PLASMA.x - 26} y={250} width={52} height={70} rx={14} fill="#3A3D58" />
      <rect x={PLASMA.x - 10} y={314} width={20} height={28} rx={6} fill="#7C82A8" />
      {Array.from({ length: 6 }, (_, i) => {
        const yy = 372 + ((i * 44 + t * 9) % 250);
        return <TinDroplet key={i} id={`cs${i}`} x={PLASMA.x} y={yy} r={7} face={{ eyeOpen: 0 }} rim="#B46BFF" env={{ sky: "#2A2C50", ground: "#05040E" }} />;
      })}
      <rect x={PLASMA.x - 34} y={910} width={68} height={56} rx={14} fill="#2C2850" />

      {/* the star */}
      <circle cx={PLASMA.x} cy={PLASMA.y} r={150 * strobe} fill={rgba("#9B4DFF", 0.22)} filter="url(#cw-blur)" style={{ mixBlendMode: "screen" }} />
      <circle cx={PLASMA.x} cy={PLASMA.y} r={44} fill="#C77BFF" filter="url(#cw-blur2)" />
      <circle cx={PLASMA.x} cy={PLASMA.y} r={22} fill="#FFFFFF" />
      </g>

      {/* beam through the mirror chain, thinner and dimmer at every bounce */}
      {segs.map(({ a, b, i }) => {
        const vis = Math.max(0, Math.min(1, shown - i));
        if (vis <= 0) return null;
        const e = { x: a.x + (b.x - a.x) * vis, y: a.y + (b.y - a.y) * vis };
        const I = intensity(i + 1);
        const w = 6 + 48 * I;
        const left = through(tin, i);
        if (left < 0.02) return null;
        return (
          <g key={i} style={{ mixBlendMode: "screen" }} opacity={beam * left}>
            <line x1={a.x} y1={a.y} x2={e.x} y2={e.y} stroke={beamCol} strokeWidth={w * 2.4} strokeOpacity={0.18 * (0.4 + I)} strokeLinecap="round" filter="url(#cw-blur)" />
            <line x1={a.x} y1={a.y} x2={e.x} y2={e.y} stroke={mix(beamCol, "#FFFFFF", 0.3)} strokeWidth={w} strokeOpacity={0.35 + 0.5 * I} strokeLinecap="round" />
            <line x1={a.x} y1={a.y} x2={e.x} y2={e.y} stroke="#FFFFFF" strokeWidth={Math.max(1.5, w * 0.22)} strokeOpacity={0.4 + 0.6 * I} strokeLinecap="round" />
          </g>
        );
      })}

      {parts
        ? BOUNCES.slice(0, -1).map((p, k) => {
            const prev = k === 0 ? IF : BOUNCES[k - 1];
            const next = BOUNCES[k + 1];
            const a = unit(prev, p), b = unit(p, next);
            const nx = b.x - a.x, ny = b.y - a.y, nl = Math.hypot(nx, ny) || 1;
            const n = { x: nx / nl, y: ny / nl };
            const sc = popK(k);
            if (sc <= 0.001) return null;
            if (k === MASK_I) {
              // the reflective mask: a plate with the chip pattern, face down
              return (
                <g key={k} transform={`translate(${p.x} ${p.y - 8}) scale(${sc})`}>
                  <rect x={-120} y={-34} width={240} height={30} rx={8} fill="#2C2850" />
                  <rect x={-110} y={-8} width={220} height={14} rx={4} fill="url(#cw-col)" />
                  {Array.from({ length: 14 }, (_, j) => <rect key={j} x={-104 + j * 15.4} y={-4} width={j % 3 === 0 ? 10 : 5} height={8} rx={2} fill="#3A2A70" opacity={0.85} />)}
                  {focus === k ? <rect x={-128} y={-42} width={256} height={56} rx={14} fill="none" stroke="#FFE36A" strokeWidth={4} /> : null}
                </g>
              );
            }
            return (
              <g key={k} transform={`translate(${p.x} ${p.y}) scale(${sc}) translate(${-p.x} ${-p.y})`}>
                <Mirror at={p} n={n} id={`m${k}`} tint={k < MASK_I ? "#C9A8FF" : "#A8D8FF"} tin={tinOn(tin, k + 1)} />
              </g>
            );
          })
        : null}

      {/* wafer on its stage */}
      {parts && popK(10) > 0.001 ? (
        <g transform={`translate(${BOUNCES[BOUNCES.length - 1].x} ${BOUNCES[BOUNCES.length - 1].y}) scale(${popK(10)})`}>
          <rect x={-190} y={26} width={380} height={40} rx={12} fill="#2C2850" />
          <rect x={-160} y={10} width={320} height={22} rx={6} fill="#4A4870" />
          <ellipse cx={0} cy={8} rx={140} ry={20} fill="url(#cw-irid)" opacity={0.95} />
          <ellipse cx={0} cy={5} rx={140} ry={18} fill="none" stroke="#FFFFFF" strokeOpacity={0.6} strokeWidth={2} />
        </g>
      ) : null}
    </svg>
  );
};

/** The machine's cut shell around the light path: thick white walls, module partitions, dark vacuum inside. */
export const CutShell: React.FC<{ ambient?: string }> = ({ ambient = "#6A5AD8" }) => {
  const wall = "#E9EAF6";
  const inner = "#120E2C";
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <defs>
        <radialGradient id="cs-in" cx="0.45" cy="0.55" r="0.75">
          <stop offset="0" stopColor="#241B58" />
          <stop offset="1" stopColor={inner} />
        </radialGradient>
        <pattern id="cs-hatch" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="16" height="16" fill={wall} />
          <rect width="5" height="16" fill={mix(wall, ambient, 0.25)} />
        </pattern>
      </defs>
      {/* outer shell cut face (hatched) */}
      <path d="M 120 120 H 1800 Q 1840 120 1840 160 V 990 Q 1840 1030 1800 1030 H 120 Q 80 1030 80 990 V 160 Q 80 120 120 120 Z" fill="url(#cs-hatch)" />
      <path d="M 150 150 H 1770 Q 1806 150 1806 186 V 964 Q 1806 1000 1770 1000 H 150 Q 114 1000 114 964 V 186 Q 114 150 150 150 Z" fill="url(#cs-in)" />
      {/* partitions: source | illuminator | optics; mask stage on top; wafer stage at the bottom */}
      <rect x={584} y={150} width={22} height={420} fill="url(#cs-hatch)" />
      <rect x={584} y={710} width={22} height={290} fill="url(#cs-hatch)" />
      <rect x={1010} y={250} width={20} height={600} fill="url(#cs-hatch)" opacity={0.0} />
      <rect x={1560} y={150} width={22} height={850} fill="url(#cs-hatch)" />
      {/* subtle depth: inner back-wall ribs */}
      {[300, 760, 1240, 1680].map((x, i) => <rect key={i} x={x} y={170} width={10} height={810} rx={5} fill={rgba("#FFFFFF", 0.03)} />)}
      {/* wafer handler window (right) */}
      <rect x={1610} y={720} width={170} height={200} rx={16} fill="#1C2448" />
      <ellipse cx={1695} cy={840} rx={62} ry={14} fill="url(#cw-irid)" opacity={0.0} />
    </svg>
  );
};
