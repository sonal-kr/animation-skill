/**
 * Warm Stars — S06 props: radio dishes, a dayBloom valley, the waveform readout,
 * and the far alien world with its silent transmitter. Deterministic: seeded random only.
 */
import React from "react";
import { rand, rgba, mix, shade, light, Glow } from "../../../components/hybrid-kit";
import { FONT } from "./space";

export const GROUND_Y = 880;

/** Side-view radio dish. (x, y) = base on the ground. aim: 0 = straight up, + = toward screen right. */
export const Dish: React.FC<{ x: number; y?: number; s?: number; aim: number; sink?: number; variant?: number; screen?: React.ReactNode }> = ({
  x,
  y = GROUND_Y,
  s = 1,
  aim,
  sink = 0,
  variant = 0,
  screen,
}) => {
  const body = ["#F2EAD3", "#EFE4CF", "#F5EEDC"][variant % 3];
  const towerH = 250;
  const R = 170;
  return (
    <g transform={`translate(${x} ${y + sink}) scale(${s})`}>
      {/* concrete pad + tower */}
      <rect x={-120} y={-26} width={240} height={34} rx={17} fill="#8FA89A" />
      <rect x={-120} y={-26} width={240} height={10} rx={5} fill={light("#8FA89A", 0.08)} />
      <path d={`M -70 -20 L -34 ${-towerH} L 34 ${-towerH} L 70 -20 Z`} fill={shade(body, 0.08)} />
      <path d={`M -70 -20 L -34 ${-towerH} L -12 ${-towerH} L -30 -20 Z`} fill={light(body, 0.04)} />
      {variant % 2 ? [0.3, 0.55, 0.8].map((k) => <rect key={k} x={-60 + 26 * k} y={-towerH * k - 4} width={120 - 52 * k} height={8} rx={4} fill={shade(body, 0.16)} />) : null}
      {/* yoke */}
      <rect x={-58} y={-towerH - 34} width={116} height={46} rx={23} fill={shade(body, 0.12)} />
      {/* bowl, rotated about the yoke */}
      <g transform={`translate(0 ${-towerH - 30}) rotate(${aim})`}>
        {/* back shell */}
        <path d={`M ${-R} -40 Q 0 90 ${R} -40 Z`} fill={shade(body, 0.18)} />
        <path d={`M ${-R} -40 Q 0 90 ${R} -40`} fill="none" stroke={shade(body, 0.26)} strokeWidth={6} />
        {/* inner face */}
        <ellipse cx={0} cy={-40} rx={R} ry={46} fill={body} />
        <ellipse cx={-30} cy={-46} rx={R * 0.6} ry={22} fill={light(body, 0.05)} opacity={0.7} />
        <ellipse cx={0} cy={-40} rx={R} ry={46} fill="none" stroke={light(body, 0.08)} strokeWidth={6} />
        {/* feed struts + receiver */}
        {[-R * 0.8, 0, R * 0.8].map((sx, i) => (
          <line key={i} x1={sx} y1={-40 + (i === 1 ? 40 : 0)} x2={0} y2={-190} stroke={shade(body, 0.3)} strokeWidth={8} strokeLinecap="round" />
        ))}
        <rect x={-18} y={-214} width={36} height={44} rx={14} fill={shade(body, 0.22)} />
        <circle cx={0} cy={-206} r={6} fill="#2EEBE6" />
      </g>
      {screen ? <g transform={`translate(-50 -110)`}>{screen}</g> : null}
    </g>
  );
};

/** Little base screen: noisy line (amp 0 = flat). */
export const MiniScope: React.FC<{ seed: string; amp: number }> = ({ seed, amp }) => (
  <g>
    <rect x={0} y={0} width={100} height={60} rx={14} fill="#3A1E6E" />
    <rect x={6} y={6} width={88} height={48} rx={10} fill="#12205A" />
    <polyline
      points={Array.from({ length: 18 }, (_, i) => `${10 + i * 4.7},${30 + amp * rand(`${seed}-${i}`, -14, 14)}`).join(" ")}
      fill="none"
      stroke="#2EEBE6"
      strokeWidth={3}
      strokeLinejoin="round"
      strokeLinecap="round"
    />
  </g>
);

/** Rounded lollipop tree; `shiver` rocks it (impact ripple). */
export const Tree: React.FC<{ x: number; y: number; s?: number; shiver?: number; c?: string }> = ({ x, y, s = 1, shiver = 0, c = "#2F9E44" }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${shiver * 6})`}>
    <rect x={-7} y={-70} width={14} height={72} rx={7} fill="#6E4A2E" />
    <circle cx={0} cy={-100} r={48} fill={c} />
    <circle cx={-14} cy={-114} r={22} fill={light(c, 0.1)} opacity={0.8} />
    <circle cx={14} cy={-84} r={26} fill={shade(c, 0.06)} opacity={0.6} />
  </g>
);

/** Layered rolling hills (one band). */
export const HillBand: React.FC<{ y: number; amp: number; color: string; seed: string; width: number; rim?: string }> = ({ y, amp, color, seed, width, rim }) => {
  const n = Math.ceil(width / 380) + 2;
  let d = `M -400 1400 L -400 ${y}`;
  for (let i = 0; i < n; i++) {
    const x0 = -400 + i * 380;
    const h = y - rand(`${seed}${i}`, 0.3, 1) * amp;
    d += ` Q ${x0 + 190} ${h} ${x0 + 380} ${y - rand(`${seed}m${i}`, 0, 0.25) * amp}`;
  }
  d += ` L ${-400 + n * 380} 1400 Z`;
  return (
    <>
      <path d={d} fill={color} />
      {rim ? <path d={d} fill="none" stroke={rim} strokeWidth={6} strokeOpacity={0.45} /> : null}
    </>
  );
};

/** Capsule cloud. */
export const Cloud: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-120} y={-20} width={240} height={52} rx={26} fill="#FFFFFF" opacity={0.85} />
    <circle cx={-30} cy={-20} r={42} fill="#FFFFFF" opacity={0.9} />
    <circle cx={40} cy={-8} r={32} fill="#FFFFFF" opacity={0.9} />
    <rect x={-110} y={16} width={220} height={14} rx={7} fill="#BDEFE6" opacity={0.7} />
  </g>
);

/** The far alien world with a lattice mast and a dark ON AIR lamp. */
export const AlienWorld: React.FC<{ x: number; y: number; r: number; frame: number; lampTry: number }> = ({ x, y, r, frame, lampTry }) => {
  const id = "aw";
  const mastH = r * 1.05;
  const top = { x, y: y - r - mastH };
  return (
    <>
      <Glow x={x} y={y} radius={r * 1.05} color="#8A3BE8" core="#C9A8FF" intensity={0.35} halo={2.2} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <defs>
          <radialGradient id={`${id}-g`} cx="38%" cy="34%" r="75%">
            <stop offset="0" stopColor="#B88AF5" />
            <stop offset="0.55" stopColor="#6A3BC0" />
            <stop offset="1" stopColor="#2A1270" />
          </radialGradient>
          <clipPath id={`${id}-c`}>
            <circle cx={x} cy={y} r={r} />
          </clipPath>
        </defs>
        <circle cx={x} cy={y} r={r} fill={`url(#${id}-g)`} />
        <g clipPath={`url(#${id}-c)`}>
          {[-0.4, 0.1, 0.5].map((v, i) => (
            <rect key={i} x={x - r * 1.2 + ((frame * 0.15 + i * 60) % 40)} y={y + v * r} width={r * 2.4} height={r * 0.12} rx={r * 0.06} fill="#C9A8FF" opacity={0.25} />
          ))}
          {Array.from({ length: 9 }, (_, i) => (
            <circle key={`l${i}`} cx={x + rand(`aw-x${i}`, -0.6, 0.7) * r} cy={y + rand(`aw-y${i}`, -0.1, 0.7) * r} r={r * 0.025} fill="#FFE36A" opacity={0.7} />
          ))}
          <circle cx={x + r * 0.35} cy={y + r * 0.3} r={r * 1.05} fill="#12054A" opacity={0.35} />
        </g>
        <circle cx={x} cy={y} r={r - 3} fill="none" stroke="#E4D6FF" strokeWidth={5} opacity={0.6} strokeDasharray={`${r * 2} ${r * 20}`} strokeDashoffset={r * 3} strokeLinecap="round" />
        {/* lattice mast */}
        <path d={`M ${x - r * 0.16} ${y - r + 6} L ${top.x - 6} ${top.y} M ${x + r * 0.16} ${y - r + 6} L ${top.x + 6} ${top.y}`} stroke="#3A1E6E" strokeWidth={9} strokeLinecap="round" />
        {Array.from({ length: 6 }, (_, i) => {
          const t0 = i / 6;
          const t1 = (i + 1) / 6;
          const w0 = r * 0.16 * (1 - t0) + 6 * t0;
          const w1 = r * 0.16 * (1 - t1) + 6 * t1;
          const y0 = y - r + 6 - (mastH + 6 - r * 0) * t0;
          const y1 = y - r + 6 - (mastH + 6) * t1;
          return <path key={i} d={`M ${x - w0} ${y0} L ${x + w1} ${y1} M ${x + w0} ${y0} L ${x - w1} ${y1}`} stroke="#4A2A8A" strokeWidth={4} strokeLinecap="round" />;
        })}
        {/* the lamp: dark. lampTry gives one tiny dull flicker of hope, then nothing. */}
        <rect x={top.x - 86} y={top.y - 58} width={172} height={60} rx={30} fill="#2A1238" />
        <rect x={top.x - 76} y={top.y - 50} width={152} height={44} rx={22} fill={mix("#4A2238", "#7A3A4A", lampTry)} />
        <text x={top.x} y={top.y - 18} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={24} letterSpacing="0.08em" fill={mix("#7A4A66", "#A86A7A", lampTry)}>
          ON AIR
        </text>
        <rect x={top.x - 60} y={top.y - 46} width={60} height={8} rx={4} fill="#FFFFFF" opacity={0.08} />
      </svg>
    </>
  );
};

export const lampPos = (x: number, y: number, r: number) => ({ x, y: y - r - r * 1.05 - 28 });

/** Signal readout (overlay HUD): noisy waveform, `amp` → 0 makes it flat. */
export const SignalReadout: React.FC<{ seedFrame: number; amp: number }> = ({ seedFrame, amp }) => (
  <div style={{ position: "relative", width: 520, height: 126, borderRadius: 63, background: rgba("#12205A", 0.88), boxShadow: `inset 0 0 0 4px ${rgba("#2EEBE6", 0.3)}` }}>
    <div style={{ position: "absolute", left: 40, top: 0, height: 126, display: "flex", alignItems: "center", fontFamily: FONT, fontWeight: 900, fontSize: 28, color: "#BDF8F2", letterSpacing: "0.06em", textTransform: "uppercase" }}>
      Signal
    </div>
    <svg width={330} height={126} style={{ position: "absolute", left: 160, top: 0 }}>
      <line x1={10} y1={63} x2={320} y2={63} stroke="#2EEBE6" strokeOpacity={0.2} strokeWidth={2} />
      <polyline
        points={Array.from({ length: 52 }, (_, i) => `${10 + i * 6},${63 + amp * rand(`sig${seedFrame}-${i}`, -34, 34) * (0.4 + 0.6 * rand(`sigA${Math.floor(seedFrame / 3)}-${i}`, 0, 1))}`).join(" ")}
        fill="none"
        stroke="#2EEBE6"
        strokeWidth={4}
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  </div>
);
