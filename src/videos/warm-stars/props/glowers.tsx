/**
 * Part 9 · S28 — things that glow at ≈ 10 µm in her home lab: her, her dog, her coffee.
 * Everything that glows sends out the SAME long, lazy heat waves as S27's collector (one period, one gradient),
 * so the picture says "same wavelength" without a label. Plain SVG in stage coordinates.
 */
import React from "react";
import { rgba } from "../../../components/hybrid-kit";

const SVG: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };
/** the heat-wave period used everywhere in Part 8–9 (S27's HeatOut uses 120 px) */
export const WAVE_PERIOD = 120;

/**
 * Wavy heat rays leaving a point: each ray starts `r0` from the centre and runs `len` outward along its angle
 * (degrees, 0 = right, 90 = down), wiggling with the shared period. `o` opacity, `reach` 0..1 how far out they are.
 */
export const HeatRays: React.FC<{
  id: string;
  cx: number;
  cy: number;
  r0: number;
  len: number;
  angles: number[];
  frame: number;
  o: number;
  reach?: number;
  amp?: number;
  width?: number;
  period?: number;
}> = ({ id, cx, cy, r0, len, angles, frame, o, reach = 1, amp = 16, width = 8, period = WAVE_PERIOD }) => {
  if (o <= 0.01) return null;
  const L = len * Math.max(0, Math.min(1, reach));
  const n = Math.max(8, Math.round(L / 6));
  return (
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <linearGradient id={`${id}-g`} x1="0" x2="1">
          <stop offset="0" stopColor="#FFB45A" />
          <stop offset="0.5" stopColor="#F04E5A" />
          <stop offset="1" stopColor="#AE2A8E" stopOpacity="0" />
        </linearGradient>
      </defs>
      {angles.map((deg, i) => {
        const pts = Array.from({ length: n + 1 }, (_, k) => {
          const d = (k / n) * L;
          const w = Math.sin(((d - frame * 2.2 - i * 37) / period) * Math.PI * 2) * amp * Math.min(1, d / 30);
          return `${(r0 + d).toFixed(1)},${w.toFixed(1)}`;
        }).join(" ");
        return (
          <g key={i} transform={`translate(${cx} ${cy}) rotate(${deg})`}>
            <polyline points={pts} fill="none" stroke={`url(#${id}-g)`} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" opacity={o} />
          </g>
        );
      })}
    </svg>
  );
};

// ─── her dog (front view): head + front paws over the desk edge, body hidden by the desk ─────────────────
const FUR = "#E3A45E";
const FUR_D = "#C27C3A";
const EAR = "#9A5A2A";
const CREAM = "#FFE3B8";
const NOSE = "#2A1238";

/** `pop` 0..1.08 rise from behind the desk (spring), `wag` −1..1 head bob, `tilt` deg, `tongue` 0..1 */
export const DogHead: React.FC<{ x: number; y: number; s?: number; pop: number; tilt: number; earLag: number; tongue: number; blink: number }> = ({ x, y, s = 1, pop, tilt, earLag, tongue, blink }) => {
  const dy = (1 - pop) * 190;
  const eyeH = 13 * (1 - 0.9 * blink);
  return (
    <svg width={1920} height={1080} style={SVG}>
      <g transform={`translate(${x} ${y + dy}) scale(${s}) rotate(${tilt})`}>
        {/* neck/chest */}
        <path d="M -52 40 Q -60 120 -58 170 L 58 170 Q 60 120 52 40 Z" fill={FUR_D} />
        <path d="M -30 60 Q 0 92 30 60 Q 34 120 30 170 L -30 170 Q -34 120 -30 60 Z" fill={CREAM} opacity={0.85} />
        {/* ears (flop with lag) */}
        <g transform={`rotate(${14 + earLag * 16} -46 -34)`}>
          <path d="M -46 -40 Q -92 -30 -88 30 Q -86 62 -62 58 Q -48 20 -40 -24 Z" fill={EAR} />
        </g>
        <g transform={`rotate(${-14 - earLag * 16} 46 -34)`}>
          <path d="M 46 -40 Q 92 -30 88 30 Q 86 62 62 58 Q 48 20 40 -24 Z" fill={EAR} />
        </g>
        {/* head */}
        <ellipse cx={0} cy={-6} rx={62} ry={58} fill={FUR} />
        <ellipse cx={-16} cy={-34} rx={30} ry={16} fill="#F5C688" opacity={0.6} />
        {/* muzzle */}
        <ellipse cx={0} cy={26} rx={36} ry={28} fill={CREAM} />
        {tongue > 0.02 ? <path d={`M -11 42 Q -12 ${46 + 26 * tongue} 0 ${50 + 26 * tongue} Q 12 ${46 + 26 * tongue} 11 42 Z`} fill="#FF7A9A" /> : null}
        <path d="M -14 40 Q 0 50 14 40" stroke={NOSE} strokeWidth={4} fill="none" strokeLinecap="round" />
        <ellipse cx={0} cy={14} rx={13} ry={10} fill={NOSE} />
        <ellipse cx={-4} cy={10} rx={4} ry={2.5} fill="#FFFFFF" opacity={0.6} />
        {/* eyes */}
        {[-1, 1].map((sd) => (
          <g key={sd}>
            <ellipse cx={sd * 24} cy={-12} rx={10} ry={eyeH} fill={NOSE} />
            {blink < 0.5 ? <circle cx={sd * 24 + 3} cy={-16} r={3.5} fill="#FFFFFF" /> : null}
          </g>
        ))}
        {/* brows */}
        <path d="M -34 -34 Q -24 -40 -14 -34" stroke={FUR_D} strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d="M 14 -34 Q 24 -40 34 -34" stroke={FUR_D} strokeWidth={5} fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
};

/** the two front paws resting on the desk top (drawn in front of the desk) */
export const DogPaws: React.FC<{ x: number; deskY: number; s?: number; pop: number }> = ({ x, deskY, s = 1, pop }) => {
  if (pop < 0.55) return null;
  const k = Math.min(1, (pop - 0.55) / 0.35);
  return (
    <svg width={1920} height={1080} style={SVG}>
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`translate(${x + sd * 34 * s} ${deskY - 6}) scale(${s * k})`}>
          <rect x={-22} y={-22} width={44} height={28} rx={14} fill={FUR} />
          {[-11, 0, 11].map((t) => (
            <line key={t} x1={t} y1={-4} x2={t} y2={4} stroke={FUR_D} strokeWidth={3} strokeLinecap="round" />
          ))}
        </g>
      ))}
    </svg>
  );
};

// ─── the mug in her hand ──────────────────────────────────────────────────────
/** teal mug (same as the one on her desk), centred on her hand; `heat` 0..1 warms its glow and steam */
export const HandMug: React.FC<{ x: number; y: number; s?: number; frame: number; heat: number }> = ({ x, y, s = 1, frame, heat }) => (
  <svg width={1920} height={1080} style={SVG}>
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 1, 2].map((k) => {
        const t = (frame / 70 + k / 3) % 1;
        return (
          <path
            key={k}
            d={`M ${-14 + k * 14} ${-44 - t * 70} q 10 -14 0 -28 q -10 -14 0 -28`}
            stroke={heat > 0.3 ? "#FFE9A6" : "#FFFDF6"}
            strokeWidth={5}
            fill="none"
            strokeLinecap="round"
            opacity={Math.sin(t * Math.PI) * (0.35 + 0.45 * heat)}
          />
        );
      })}
      <path d="M 32 -14 q 28 4 24 28 q -4 18 -24 16" stroke="#2FD5C8" strokeWidth={11} fill="none" strokeLinecap="round" />
      <rect x={-36} y={-38} width={72} height={78} rx={15} fill="#2FD5C8" />
      <rect x={-36} y={-38} width={72} height={13} rx={6.5} fill="#7FF0E2" />
      <rect x={-36} y={8} width={72} height={32} rx={14} fill="#1FA89E" opacity={0.6} />
      <rect x={-26} y={-26} width={10} height={44} rx={5} fill="#FFFFFF" opacity={0.25} />
    </g>
  </svg>
);

/** a tiny Dyson swarm (star + a ring of gold collectors) she holds up on her palm: "an alien megastructure" */
export const SwarmIcon: React.FC<{ x: number; y: number; s: number; frame: number; warm: number }> = ({ x, y, s, frame, warm }) => {
  if (s <= 0.01) return null;
  return (
    <svg width={1920} height={1080} style={SVG}>
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <circle cx={0} cy={0} r={64} fill={rgba("#FF6A3A", 0.18 + 0.25 * warm)} />
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * Math.PI * 2 + frame / 50;
          const bx = Math.cos(a) * 52;
          const by = Math.sin(a) * 18;
          const back = Math.sin(a) < 0;
          return back ? <rect key={i} x={bx - 6} y={by - 4} width={12} height={8} rx={2} fill="#B8862A" transform={`rotate(-14 0 0)`} /> : null;
        })}
        <circle cx={0} cy={0} r={22} fill="#FF7A3A" />
        <circle cx={-6} cy={-6} r={9} fill="#FFD0A0" opacity={0.7} />
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * Math.PI * 2 + frame / 50;
          const bx = Math.cos(a) * 52;
          const by = Math.sin(a) * 18;
          const front = Math.sin(a) >= 0;
          return front ? <rect key={i} x={bx - 7} y={by - 5} width={14} height={10} rx={2} fill="#F2C24A" transform={`rotate(-14 0 0)`} /> : null;
        })}
      </g>
    </svg>
  );
};

/**
 * Heat ripples: soft rings pulsing out from a warm thing (Part 3's "leaking heat" language). Draw them BEHIND the
 * subject so they read as its glow spreading into the room. `r0`→`r1` ring travel, `period` frames per ring.
 */
export const HeatRipples: React.FC<{ cx: number; cy: number; r0: number; r1: number; frame: number; o: number; count?: number; period?: number; width?: number; squash?: number }> = ({
  cx,
  cy,
  r0,
  r1,
  frame,
  o,
  count = 3,
  period = 75,
  width = 7,
  squash = 1,
}) => {
  if (o <= 0.01) return null;
  return (
    <svg width={1920} height={1080} style={SVG}>
      {Array.from({ length: count }, (_, i) => {
        const t = (((frame + (i * period) / count) % period) + period) % period / period;
        const r = r0 + (r1 - r0) * t;
        const a = Math.sin(t * Math.PI) * (1 - t * 0.4);
        const n = 96;
        const d = Array.from({ length: n }, (_, k) => {
          const th = (k / n) * Math.PI * 2;
          const rr = r * (1 + 0.025 * Math.sin(th * 10 + frame / 8));
          return `${(cx + Math.cos(th) * rr).toFixed(1)} ${(cy + Math.sin(th) * rr * squash).toFixed(1)}`;
        });
        return <path key={i} d={`M ${d.join(" L ")} Z`} fill="none" stroke={t < 0.5 ? "#FFB45A" : "#F04E5A"} strokeWidth={width * (1 - 0.5 * t)} opacity={o * a} />;
      })}
    </svg>
  );
};
