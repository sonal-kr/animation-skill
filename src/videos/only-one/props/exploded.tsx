/**
 * The EUV machine taken apart (S45): EuvMachine drawn once per module, each copy clipped to that module's region,
 * so the real machine visibly separates along its parting lines. Module regions are in the machine's local units.
 * Plus PartTag (part name + optional mini flag) and the spray of small parts that becomes the supplier cloud.
 */
import React from "react";
import { rgba, rand } from "../../../components/hybrid-kit";
import { EuvMachine } from "./machine";
import { FONT } from "./cine";

export type Pt = { x: number; y: number };
export type FlagCode = "DE" | "NL" | "US" | null;
export type Module = { id: string; x0: number; x1: number; y0: number; y1: number; off: Pt; label: string; flag: FlagCode; tag: Pt };

/** offsets are screen px at full burst; tag = where the tag sits relative to the module centre (screen px) */
export const MODULES: Module[] = [
  { id: "src", x0: -40, x1: 362, y0: -700, y1: -40, off: { x: -300, y: -30 }, label: "light source", flag: "US", tag: { x: -40, y: -250 } },
  { id: "top", x0: 362, x1: 1240, y0: -700, y1: -540, off: { x: 20, y: -220 }, label: "frame", flag: "NL", tag: { x: 0, y: -100 } },
  { id: "win", x0: 362, x1: 1240, y0: -540, y1: -272, off: { x: 0, y: -70 }, label: "optics", flag: "DE", tag: { x: 430, y: -40 } },
  { id: "lowL", x0: 362, x1: 870, y0: -272, y1: -40, off: { x: -130, y: 95 }, label: "vacuum", flag: null, tag: { x: -150, y: 120 } },
  { id: "lowR", x0: 870, x1: 1240, y0: -272, y1: -40, off: { x: 110, y: 95 }, label: "electronics", flag: null, tag: { x: 60, y: 140 } },
  { id: "whT", x0: 1240, x1: 1540, y0: -700, y1: -280, off: { x: 310, y: -130 }, label: "wafer stage", flag: null, tag: { x: 40, y: -230 } },
  { id: "whB", x0: 1240, x1: 1540, y0: -280, y1: -40, off: { x: 330, y: 60 }, label: "robotics", flag: null, tag: { x: 150, y: 150 } },
  { id: "plinth", x0: -40, x1: 1540, y0: -40, y1: 12, off: { x: 0, y: 175 }, label: "isolation", flag: null, tag: { x: -420, y: 70 } },
];

export const ExplodedMachine: React.FC<{ x: number; y: number; s: number; burst: number; t: number; logo?: React.ReactNode; glow?: number }> = ({ x, y, s, burst, t, logo, glow = 1 }) => (
  <g>
    {MODULES.map((m) => {
      const dx = m.off.x * burst, dy = m.off.y * burst;
      return (
        <g key={m.id} transform={`translate(${dx} ${dy})`}>
          <defs>
            <clipPath id={`xm-${m.id}`}>
              <rect x={x + m.x0 * s} y={y + m.y0 * s} width={(m.x1 - m.x0) * s} height={(m.y1 - m.y0) * s} />
            </clipPath>
          </defs>
          <g clipPath={`url(#xm-${m.id})`}>
            <EuvMachine x={x} y={y} s={s} t={t} glow={glow} pipes={false} id={`xm${m.id}`} keyLight="#E6ECFF" ambient="#7A86C8" logo={logo} />
          </g>
          {/* a thin bright parting edge once it separates */}
          {burst > 0.05 ? <rect x={x + m.x0 * s} y={y + m.y0 * s} width={(m.x1 - m.x0) * s} height={(m.y1 - m.y0) * s} fill="none" stroke="#9FD8FF" strokeOpacity={0.35 * Math.min(1, burst)} strokeWidth={2} rx={6} /> : null}
        </g>
      );
    })}
  </g>
);

export const moduleCentre = (m: Module, x: number, y: number, s: number, burst: number): Pt => ({
  x: x + ((m.x0 + m.x1) / 2) * s + m.off.x * burst,
  y: y + ((m.y0 + m.y1) / 2) * s + m.off.y * burst,
});

const MiniFlag: React.FC<{ code: Exclude<FlagCode, null>; x: number; y: number }> = ({ code, x, y }) => {
  const w = 42, h = 28;
  if (code === "DE") return <g transform={`translate(${x} ${y})`}><rect width={w} height={h / 3} fill="#1A1A1A" rx={3} /><rect y={h / 3} width={w} height={h / 3} fill="#DD0000" /><rect y={(2 * h) / 3} width={w} height={h / 3} fill="#FFCE00" rx={3} /></g>;
  if (code === "NL") return <g transform={`translate(${x} ${y})`}><rect width={w} height={h / 3} fill="#AE1C28" rx={3} /><rect y={h / 3} width={w} height={h / 3} fill="#FFFFFF" /><rect y={(2 * h) / 3} width={w} height={h / 3} fill="#21468B" rx={3} /></g>;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} fill="#FFFFFF" rx={3} />
      {[0, 2, 4, 6].map((i) => <rect key={i} y={(i * h) / 7} width={w} height={h / 7} fill="#B22234" />)}
      <rect width={w * 0.45} height={h * 0.55} fill="#3C3B6E" rx={2} />
    </g>
  );
};

/** small dark chip: part name + optional flag; pops with `p`, leader to `at` */
export const PartTag: React.FC<{ x: number; y: number; at: Pt; label: string; flag: FlagCode; p: number }> = ({ x, y, at, label, flag, p }) => {
  if (p <= 0.01) return null;
  const s = Math.min(1.08, p);
  const W = 30 + label.length * 19 + (flag ? 58 : 0), H = 54;
  return (
    <g opacity={Math.min(1, p * 1.5)}>
      <line x1={x} y1={y} x2={at.x} y2={at.y} stroke="#9FD8FF" strokeWidth={2.5} strokeDasharray="6 6" opacity={0.7} />
      <circle cx={at.x} cy={at.y} r={6} fill="#9FD8FF" />
      <g transform={`translate(${x} ${y}) scale(${s}) translate(${-W / 2} ${-H / 2})`}>
        <rect x={4} y={6} width={W} height={H} rx={27} fill="#04060E" opacity={0.4} />
        <rect width={W} height={H} rx={27} fill="rgba(10,14,30,0.92)" stroke="#9FD8FF" strokeOpacity={0.6} strokeWidth={2.5} />
        <text x={22} y={36} fontFamily={FONT} fontWeight={900} fontSize={30} fill="#E8F2FF">{label}</text>
        {flag ? <MiniFlag code={flag} x={W - 62} y={13} /> : null}
      </g>
    </g>
  );
};

/** the spray of small parts: each leaves a module centre and settles in a disc (the supplier cloud) */
export type Bit = { m: number; ang: number; rad: number; kind: number; hue: string; delay: number; size: number };
export const BITS: Bit[] = Array.from({ length: 520 }, (_, i) => {
  const r = rand(`s45bit${i}`);
  const hues = ["#FFD27A", "#9FD8FF", "#E9C4FF", "#FFFFFF", "#7FF5C8"];
  return {
    m: i % 8,
    ang: r * Math.PI * 2 * 7.3 + i * 2.39996,
    rad: Math.sqrt(rand(`s45rad${i}`)),
    kind: i % 4,
    hue: hues[i % hues.length],
    delay: rand(`s45d${i}`) * 60,
    size: 4 + rand(`s45s${i}`) * 5,
  };
});

export const BitGlyph: React.FC<{ x: number; y: number; kind: number; size: number; color: string; o: number; spin: number }> = ({ x, y, kind, size, color, o, spin }) => {
  if (o <= 0.01) return null;
  const s = size;
  return (
    <g transform={`translate(${x} ${y}) rotate(${spin})`} opacity={o}>
      <circle r={s * 2.2} fill={rgba(color, 0.18)} />
      {kind === 0 ? <rect x={-s} y={-s} width={s * 2} height={s * 2} rx={s * 0.4} fill={color} /> : null}
      {kind === 1 ? <circle r={s} fill="none" stroke={color} strokeWidth={s * 0.6} /> : null}
      {kind === 2 ? <rect x={-s * 1.4} y={-s * 0.45} width={s * 2.8} height={s * 0.9} rx={s * 0.45} fill={color} /> : null}
      {kind === 3 ? <path d={`M 0 ${-s * 1.2} L ${s * 1.1} ${s * 0.8} L ${-s * 1.1} ${s * 0.8} Z`} fill={color} /> : null}
    </g>
  );
};
