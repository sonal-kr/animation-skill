/**
 * Printing-with-light props for Part 2 (S07/S08): the stencil pattern, the projection bench (lamp → stencil →
 * shrinking lens barrel → wafer on its chuck) and the wafer with its die grid, film and exposed copies.
 * World units = 1920×1080 at camera zoom 1; the bench column is centred on x = 960.
 */
import React from "react";
import { mix, rgba } from "../../../components/hybrid-kit";
import { SVG } from "./cine";

/** the circuit pattern (unit square 1000×1000): the same drawing sits on the stencil and lands on the dies */
export type R4 = { x: number; y: number; w: number; h: number };
export const PATTERN: R4[] = [
  { x: 60, y: 70, w: 880, h: 44 },
  { x: 60, y: 886, w: 880, h: 44 },
  { x: 200, y: 476, w: 600, h: 48 },
  ...Array.from({ length: 7 }, (_, i) => ({ x: 128 + i * 120, y: 160, w: 34, h: 680 })),
  ...Array.from({ length: 7 }, (_, i) => ({ x: 120 + i * 120, y: i % 2 ? 260 : 640, w: 50, h: 50 })),
  ...Array.from({ length: 6 }, (_, i) => ({ x: 170 + i * 120, y: i % 2 ? 700 : 300, w: 90, h: 26 })),
];
/** x centres of the seven gate lines (unit space) for the striped beam */
export const GATES = Array.from({ length: 7 }, (_, i) => 145 + i * 120);

export const PatternShapes: React.FC<{ fill: string; opacity?: number; grow?: number }> = ({ fill, opacity = 1, grow = 0 }) => (
  <g opacity={opacity}>
    {PATTERN.map((r, i) => <rect key={i} x={r.x - grow} y={r.y - grow} width={r.w + 2 * grow} height={r.h + 2 * grow} rx={6} fill={fill} />)}
  </g>
);

// ── geometry of the bench ──
export const LAMP = { y0: -60, y1: 120, w: 300, ap: 220 };
/** stencil plate: affine parallelogram (unit 1000 → screen) */
export const MASK = { x: 720, y: 226, w: 460, h: 48, skew: -24 };
export const maskMatrix = `matrix(${MASK.w / 1000} 0 ${MASK.skew / 1000} ${MASK.h / 1000} ${MASK.x} ${MASK.y})`;
export const maskPt = (u: number, v: number) => ({ x: MASK.x + (u * MASK.w) / 1000 + (v * MASK.skew) / 1000, y: MASK.y + (v * MASK.h) / 1000 });
export const LENS = { top: 340, bot: 610, rTop: 230, rBot: 118 };
export const WAFER = { cx: 960, cy: 860, rx: 520, ry: 190 };
export const DIE = 0.24;

/** wafer-plane (u,v ∈ −1..1) → screen */
export const wpt = (u: number, v: number) => ({ x: WAFER.cx + u * WAFER.rx, y: WAFER.cy + v * WAFER.ry });
export const dieMatrix = (i: number, j: number) => {
  const a = wpt((i - 0.5) * DIE, (j - 0.5) * DIE);
  return `matrix(${(DIE * WAFER.rx) / 1000} 0 0 ${(DIE * WAFER.ry) / 1000} ${a.x} ${a.y})`;
};
/** dies fully on the wafer, nearest the centre first (the step-and-repeat order) */
export const DIES: { i: number; j: number }[] = (() => {
  const out: { i: number; j: number; d: number }[] = [];
  for (let i = -4; i <= 4; i++)
    for (let j = -4; j <= 4; j++) {
      const ok = [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]].every(([a, b]) => ((i + a) * DIE) ** 2 + ((j + b) * DIE) ** 2 < 0.97);
      if (ok) out.push({ i, j, d: Math.hypot(i, j * 1.05) + Math.atan2(j, i) * 0.01 });
    }
  return out.sort((p, q) => p.d - q.d).map(({ i, j }) => ({ i, j }));
})();

export const Lamp: React.FC<{ on: number }> = ({ on }) => (
  <svg width={1920} height={1080} style={SVG}>
    <defs>
      <linearGradient id="lt-lamp" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#2A2630" />
        <stop offset="0.45" stopColor="#5A5466" />
        <stop offset="1" stopColor="#1E1A24" />
      </linearGradient>
    </defs>
    <rect x={960 - LAMP.w / 2} y={LAMP.y0} width={LAMP.w} height={LAMP.y1 - LAMP.y0} rx={18} fill="url(#lt-lamp)" />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={960 - 110 + i * 40} y={LAMP.y0 + 40} width={20} height={70} rx={8} fill="#141018" />)}
    <rect x={960 - LAMP.ap / 2 - 14} y={LAMP.y1 - 18} width={LAMP.ap + 28} height={30} rx={10} fill="#3A3444" />
    <rect x={960 - LAMP.ap / 2} y={LAMP.y1 - 6} width={LAMP.ap} height={14} rx={7} fill={mix("#2A1E3A", "#FFFFFF", on)} />
    <rect x={960 - LAMP.w / 2 + 10} y={LAMP.y0 + 6} width={LAMP.w - 20} height={6} rx={3} fill="#FFE6A8" opacity={0.6} />
  </svg>
);

/** the stencil: chrome plate with the pattern cut through it (glowing when lit) + its holder */
export const Stencil: React.FC<{ lit: number; dx?: number }> = ({ lit, dx = 0 }) => {
  const c = [maskPt(0, 0), maskPt(1000, 0), maskPt(1000, 1000), maskPt(0, 1000)];
  return (
    <g transform={`translate(${dx} 0)`}>
      {/* plate edge thickness */}
      <path d={`M ${c[3].x} ${c[3].y} L ${c[2].x} ${c[2].y} L ${c[2].x} ${c[2].y + 12} L ${c[3].x} ${c[3].y + 12} Z`} fill="#6A7488" />
      <path d={`M ${c[0].x} ${c[0].y} L ${c[1].x} ${c[1].y} L ${c[2].x} ${c[2].y} L ${c[3].x} ${c[3].y} Z`} fill="#9AA6BC" />
      <g transform={maskMatrix}>
        <rect x={30} y={30} width={940} height={940} fill="#3A4150" />
        <PatternShapes fill={mix("#1A1F2A", "#FFFFFF", lit)} />
        <PatternShapes fill="#E9C4FF" opacity={lit * 0.7} grow={8} />
      </g>
      <path d={`M ${c[0].x} ${c[0].y} L ${c[1].x} ${c[1].y}`} stroke="#FFFFFF" strokeWidth={3} opacity={0.7} />
    </g>
  );
};

export const StencilHolder: React.FC<{ front: boolean }> = ({ front }) =>
  front ? (
    <svg width={1920} height={1080} style={SVG}>
      <rect x={MASK.x - 70} y={MASK.y + MASK.h - 2} width={90} height={26} rx={8} fill="#4A4456" />
      <rect x={MASK.x + MASK.w - 10} y={MASK.y + MASK.h - 2} width={90} height={26} rx={8} fill="#4A4456" />
      <rect x={MASK.x - 70} y={MASK.y + MASK.h - 2} width={90} height={5} rx={2} fill="#FFE6A8" opacity={0.5} />
      <rect x={MASK.x + MASK.w - 10} y={MASK.y + MASK.h - 2} width={90} height={5} rx={2} fill="#FFE6A8" opacity={0.5} />
    </svg>
  ) : (
    <svg width={1920} height={1080} style={SVG}>
      <rect x={MASK.x - 90} y={MASK.y - 30} width={40} height={130} rx={10} fill="#2E2A36" />
      <rect x={MASK.x + MASK.w + 30} y={MASK.y - 30} width={40} height={130} rx={10} fill="#2E2A36" />
    </svg>
  );

/** the lens barrel: tapered housing, cut away at the front to show four glowing lens elements */
export const LensBarrel: React.FC<{ glow: number }> = ({ glow }) => {
  const { top, bot, rTop, rBot } = LENS;
  const lerpR = (y: number) => rTop + ((y - top) / (bot - top)) * (rBot - rTop);
  const elems = [380, 448, 516, 578];
  return (
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <linearGradient id="lt-barrel" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3A3646" />
          <stop offset="0.3" stopColor="#8A8698" />
          <stop offset="0.55" stopColor="#5A5668" />
          <stop offset="1" stopColor="#24202C" />
        </linearGradient>
        <radialGradient id="lt-glass" cx="0.4" cy="0.35">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity={0.9} />
          <stop offset="0.5" stopColor="#BFE4FF" stopOpacity={0.45} />
          <stop offset="1" stopColor="#7AA8D8" stopOpacity={0.25} />
        </radialGradient>
      </defs>
      {/* back half of the housing */}
      <path d={`M ${960 - rTop} ${top} L ${960 - rBot} ${bot} A ${rBot} 18 0 0 0 ${960 + rBot} ${bot} L ${960 + rTop} ${top} A ${rTop} 30 0 0 0 ${960 - rTop} ${top} Z`} fill="#1C1824" />
      {/* lens elements */}
      {elems.map((y, i) => {
        const r = lerpR(y) - 14;
        return (
          <g key={i}>
            <ellipse cx={960} cy={y} rx={r} ry={16 - i * 1.5} fill="url(#lt-glass)" />
            <ellipse cx={960} cy={y} rx={r} ry={16 - i * 1.5} fill="#E9C4FF" opacity={0.35 * glow} />
            <ellipse cx={960 - r * 0.35} cy={y - 5} rx={r * 0.25} ry={3} fill="#FFFFFF" opacity={0.8} />
          </g>
        );
      })}
      {/* front housing ring frames (cut-away: left and right walls only) */}
      <path d={`M ${960 - rTop} ${top} L ${960 - rBot} ${bot} L ${960 - rBot + 34} ${bot} L ${960 - rTop + 40} ${top} Z`} fill="url(#lt-barrel)" />
      <path d={`M ${960 + rTop} ${top} L ${960 + rBot} ${bot} L ${960 + rBot - 34} ${bot} L ${960 + rTop - 40} ${top} Z`} fill="url(#lt-barrel)" />
      <ellipse cx={960} cy={top} rx={rTop} ry={30} fill="none" stroke="#9A96AA" strokeWidth={14} />
      <ellipse cx={960} cy={bot} rx={rBot} ry={18} fill="none" stroke="#6A6678" strokeWidth={12} />
      {[0.33, 0.66].map((k, i) => {
        const y = top + (bot - top) * k, r = lerpR(y);
        return <path key={i} d={`M ${960 - r} ${y} A ${r} ${24 - k * 8} 0 0 0 ${960 + r} ${y}`} fill="none" stroke="#7A7688" strokeWidth={8} />;
      })}
      <ellipse cx={960} cy={top} rx={rTop - 6} ry={26} fill="none" stroke="#FFE6A8" strokeWidth={2} opacity={0.5} />
    </svg>
  );
};

export type DieState = { exp: number; wash: number; etch: number };

/** the wafer on its chuck: silicon disc, die grid, spin-coated film, exposed/washed/etched copies of the pattern */
export const Wafer: React.FC<{ coat: number; film: number; dies: (DieState | null)[]; t: number; washX?: number }> = ({ coat, film, dies, t, washX = -2 }) => {
  const { cx, cy, rx, ry } = WAFER;
  const lines: React.ReactNode[] = [];
  for (let k = -4; k <= 4; k++) {
    const u = (k + 0.5) * DIE;
    if (Math.abs(u) < 1) {
      const h = Math.sqrt(1 - u * u);
      lines.push(<line key={`u${k}`} x1={cx + u * rx} y1={cy - h * ry} x2={cx + u * rx} y2={cy + h * ry} stroke="#2A3448" strokeWidth={2} opacity={0.6} />);
      lines.push(<line key={`v${k}`} x1={cx - h * rx} y1={cy + u * ry} x2={cx + h * rx} y2={cy + u * ry} stroke="#2A3448" strokeWidth={2} opacity={0.6} />);
    }
  }
  return (
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <linearGradient id="wf-si" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#C9D4E8" />
          <stop offset="0.35" stopColor="#7E8CAA" />
          <stop offset="0.55" stopColor="#B8A6E0" />
          <stop offset="0.75" stopColor="#6A7894" />
          <stop offset="1" stopColor="#9FB8D0" />
        </linearGradient>
        <radialGradient id="wf-film" cx="0.45" cy="0.4">
          <stop offset="0" stopColor="#FF9A4A" />
          <stop offset="0.7" stopColor="#E0702E" />
          <stop offset="1" stopColor="#B8481E" />
        </radialGradient>
        <clipPath id="wf-clip"><ellipse cx={cx} cy={cy} rx={rx} ry={ry} /></clipPath>
      </defs>
      {/* chuck */}
      <ellipse cx={cx} cy={cy + 26} rx={rx + 40} ry={ry + 22} fill="#18141E" />
      <ellipse cx={cx} cy={cy + 20} rx={rx + 40} ry={ry + 18} fill="#3A3444" />
      <ellipse cx={cx} cy={cy + 14} rx={rx + 34} ry={ry + 14} fill="#2A2632" />
      {/* wafer edge + face */}
      <ellipse cx={cx} cy={cy + 6} rx={rx} ry={ry} fill="#5A6680" />
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="url(#wf-si)" />
      <g clipPath="url(#wf-clip)">
        {lines}
        {/* film */}
        {coat > 0 ? (
          <g opacity={film}>
            <ellipse cx={cx} cy={cy} rx={rx * coat} ry={ry * coat} fill="url(#wf-film)" opacity={0.62} />
            {coat < 1
              ? Array.from({ length: 5 }, (_, i) => {
                  const a0 = t * 0.35 + i * 1.26;
                  const r = rx * coat * (0.55 + i * 0.09);
                  return <path key={i} d={`M ${cx + Math.cos(a0) * r} ${cy + Math.sin(a0) * r * (ry / rx)} A ${r} ${r * (ry / rx)} 0 0 1 ${cx + Math.cos(a0 + 0.9) * r} ${cy + Math.sin(a0 + 0.9) * r * (ry / rx)}`} stroke="#FFD0A0" strokeWidth={4} fill="none" opacity={0.5} />;
                })
              : null}
          </g>
        ) : null}
        {/* exposed / washed / etched copies */}
        {DIES.map((d, k) => {
          const s = dies[k];
          if (!s || s.exp <= 0) return null;
          const hot = Math.max(0, 1 - s.exp) ;
          const base = s.etch > 0 ? mix("#7A4AD8", "#FFC24A", s.etch) : s.wash > 0 ? mix("#7A4AD8", "#CFF2FF", s.wash) : "#7A4AD8";
          return (
            <g key={k} transform={dieMatrix(d.i, d.j)}>
              {s.etch > 0 ? <g transform="translate(18 26)"><PatternShapes fill="#1A1020" opacity={0.6 * s.etch} /></g> : null}
              <PatternShapes fill={base} opacity={Math.min(1, s.exp * 1.4)} />
              {hot > 0 ? <PatternShapes fill="#FFFFFF" opacity={hot * 0.9} grow={10} /> : null}
            </g>
          );
        })}
        {/* wash ripple band */}
        {washX > -1.5 && washX < 1.5 ? (
          <g>
            <rect x={cx + washX * rx - 90} y={cy - ry} width={180} height={ry * 2} fill="#7FE0FF" opacity={0.28} />
            <rect x={cx + washX * rx + 60} y={cy - ry} width={14} height={ry * 2} fill="#FFFFFF" opacity={0.5} />
          </g>
        ) : null}
        {/* sheen */}
        <ellipse cx={cx - rx * 0.3} cy={cy - ry * 0.4} rx={rx * 0.5} ry={ry * 0.25} fill="#FFFFFF" opacity={0.12} />
      </g>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke="#E6EEFF" strokeWidth={3} opacity={0.6} />
      <path d={`M ${cx - 16} ${cy + ry - 1} Q ${cx} ${cy + ry - 14} ${cx + 16} ${cy + ry - 1}`} fill="#3A3444" />
    </svg>
  );
};

/** soft amber lithography-bay backdrop (out of focus behind the bench) */
export const AmberBayBackdrop: React.FC<{ t: number }> = ({ t }) => (
  <svg width={1920} height={1080} style={SVG}>
    <defs>
      <linearGradient id="ab-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#5A3010" />
        <stop offset="0.45" stopColor="#B8762A" />
        <stop offset="1" stopColor="#3A1C0A" />
      </linearGradient>
    </defs>
    <rect x={-600} y={-500} width={3120} height={2200} fill="url(#ab-wall)" />
    {Array.from({ length: 26 }, (_, i) => <rect key={i} x={-600 + i * 130} y={-500} width={8} height={2200} fill="#4A2408" opacity={0.35} />)}
    {Array.from({ length: 9 }, (_, i) => <rect key={`c${i}`} x={-560 + i * 360} y={-120} width={240} height={40} rx={8} fill="#FFF1C8" opacity={0.55 + 0.05 * Math.sin(t * 0.05 + i)} />)}
    <rect x={-600} y={300} width={3120} height={60} fill="#3A1C0A" opacity={0.4} />
    <rect x={-600} y={300} width={3120} height={6} fill="#FFE6A8" opacity={0.35} />
    <rect x={-600} y={980} width={3120} height={800} fill={rgba("#1E0E04", 0.7)} />
  </svg>
);
