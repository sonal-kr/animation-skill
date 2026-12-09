/**
 * Warm Stars — S05 space station: big cylindrical pressurised modules joined by nodes, a long truss with
 * solar wings, radiators, and the main module cut open so we see the lead inside (curved ribbed interior,
 * deck, handrails, porthole). Light from the upper left, cool Earth-shine from below. Generic, original design.
 */
import React from "react";
import { rgba, shade, light, breathe } from "../../../components/hybrid-kit";
import { TrussWing } from "./orbit";

/** Main module (frame px). */
export const MOD = { x0: 150, x1: 1770, cy: 560, r: 330 };
/** The cut-away: the near half of the main module removed between two ring cuts. */
export const CUT = { x0: 300, x1: 1620, y0: 250, y1: 870, ring: 56 };
/** Station-wide transform about this pivot (pulls the camera back so the whole station reads). */
export const STATION_PIVOT = { x: 960, y: 560 };
export const STATION_SCALE = 0.78;
export const stationPoint = (p: { x: number; y: number }) => ({ x: STATION_PIVOT.x + (p.x - STATION_PIVOT.x) * STATION_SCALE, y: STATION_PIVOT.y + (p.y - STATION_PIVOT.y) * STATION_SCALE });
export const DECK_Y = 772;
/** Where the screen and the dial are mounted on the back wall (CSS translate of their local planes). */
export const SCREEN_AT = "translate(870px, 320px)";
export const DIAL_AT = "translate(265px, 316px)";
export const SCREEN_C = { x: 1195, y: 500 };
export const DIAL_C = { x: 565, y: 586 };

const HULL = "#E8E2F0";
const id = "stn";

/** Horizontal cylinder side view with three tonal steps, rim light and Earth-shine. */
const Cylinder: React.FC<{ x0: number; x1: number; cy: number; r: number; tag: string; seams?: number; dim?: number }> = ({ x0, x1, cy, r, tag, seams = 5, dim = 0 }) => {
  const base = shade(HULL, dim);
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-${tag}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={shade(base, 0.12)} />
          <stop offset="0.22" stopColor={light(base, 0.04)} />
          <stop offset="0.55" stopColor={base} />
          <stop offset="0.86" stopColor={shade(base, 0.2)} />
          <stop offset="1" stopColor={shade(base, 0.3)} />
        </linearGradient>
      </defs>
      <rect x={x0} y={cy - r} width={x1 - x0} height={r * 2} rx={Math.min(r * 0.35, 90)} fill={`url(#${id}-${tag})`} />
      {/* ring seams */}
      {Array.from({ length: seams }, (_, i) => {
        const x = x0 + ((i + 1) * (x1 - x0)) / (seams + 1);
        return <rect key={i} x={x - 6} y={cy - r + 4} width={12} height={r * 2 - 8} rx={6} fill={shade(base, 0.16)} opacity={0.6} />;
      })}
      {/* end rings */}
      {[x0 + 26, x1 - 38].map((x) => (
        <rect key={x} x={x} y={cy - r - 6} width={12} height={r * 2 + 12} rx={6} fill={light(base, 0.06)} />
      ))}
      {/* blanket patches */}
      {Array.from({ length: Math.max(1, Math.floor((x1 - x0) / 300)) }, (_, i) => (
        <rect key={`p${i}`} x={x0 + 60 + i * 300} y={cy - r * 0.62} width={180} height={r * 0.34} rx={20} fill={light(base, 0.03)} opacity={0.6} />
      ))}
      {/* sun rim (top) + Earth-shine (bottom) */}
      <rect x={x0 + 30} y={cy - r + 3} width={x1 - x0 - 60} height={8} rx={4} fill="#FFFFFF" opacity={0.55} />
      <rect x={x0 + 30} y={cy + r - 12} width={x1 - x0 - 60} height={8} rx={4} fill="#7FB8F0" opacity={0.55} />
    </g>
  );
};

/** Everything of the station behind the main module: truss + wings, other modules, nodes, radiators. */
export const StationBehind: React.FC<{ frame: number }> = ({ frame }) => (
  <>
    <TrussWing a={{ x: 960, y: 150 }} b={{ x: -120, y: 150 }} wing={360} frame={frame} />
    <TrussWing a={{ x: 960, y: 150 }} b={{ x: 2040, y: 150 }} wing={360} frame={frame} flip />
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      {/* a module rising behind the truss */}
      <g transform="translate(640 160) rotate(-90)">
        <Cylinder x0={-40} x1={520} cy={0} r={150} tag="up" seams={3} dim={0.08} />
      </g>
      {/* module receding up-left from the left node */}
      <g transform="translate(150 420) rotate(-152)">
        <Cylinder x0={40} x1={760} cy={0} r={190} tag="ul" seams={3} dim={0.1} />
      </g>
      {/* right: adapter + another big module running off frame */}
      <Cylinder x0={1700} x1={1880} cy={560} r={150} tag="ad" seams={1} dim={0.04} />
      <Cylinder x0={1850} x1={2500} cy={540} r={280} tag="rt" seams={2} dim={0.06} />
      {/* radiator panels on an arm below right */}
      <line x1={1460} y1={880} x2={1600} y2={1010} stroke="#B9AFC9" strokeWidth={14} strokeLinecap="round" />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={1560 + i * 92} y={990 + i * 10} width={84} height={150} rx={12} fill={i % 2 ? "#F2ECFA" : "#E0D8EE"} />
      ))}
    </svg>
  </>
);

/** Left node (sphere) drawn just in front of the module that leaves it. */
export const LeftNode: React.FC = () => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <defs>
      <radialGradient id={`${id}-node`} cx="38%" cy="32%" r="70%">
        <stop offset="0" stopColor="#FAF7FD" />
        <stop offset="0.55" stopColor={HULL} />
        <stop offset="1" stopColor={shade(HULL, 0.3)} />
      </radialGradient>
    </defs>
    <circle cx={150} cy={560} r={230} fill={`url(#${id}-node)`} />
    <circle cx={150} cy={560} r={120} fill="none" stroke={shade(HULL, 0.14)} strokeWidth={14} opacity={0.6} />
    <circle cx={150} cy={560} r={226} fill="none" stroke="#7FB8F0" strokeWidth={6} opacity={0.35} strokeDasharray="300 1200" strokeDashoffset={-560} />
  </svg>
);

/** The main module: hull, the cut-away opening with its thickness, and the curved interior behind it. */
export const MainModule: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const { x0, x1, y0, y1, ring } = CUT;
  const ry = (y1 - y0) / 2;
  const cy = (y0 + y1) / 2;
  const hole = `M ${x0} ${y0} H ${x1} A ${ring} ${ry} 0 0 1 ${x1} ${y1} H ${x0} A ${ring} ${ry} 0 0 1 ${x0} ${y0} Z`;
  const ribs = Array.from({ length: 7 }, (_, i) => x0 + 110 + i * 185);
  const lamp = 0.75 + 0.25 * breathe(frame, fps, 4, "stnlamp");
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <defs>
        <linearGradient id={`${id}-in`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1E0630" />
          <stop offset="0.12" stopColor="#3A0A52" />
          <stop offset="0.3" stopColor="#6A1E9E" />
          <stop offset="0.6" stopColor="#7A2AAE" />
          <stop offset="0.8" stopColor="#4A1270" />
          <stop offset="1" stopColor="#1E0630" />
        </linearGradient>
        <clipPath id={`${id}-hole`}>
          <path d={hole} />
        </clipPath>
      </defs>
      <Cylinder x0={MOD.x0} x1={MOD.x1} cy={MOD.cy} r={MOD.r} tag="main" seams={6} />
      {/* interior */}
      <g clipPath={`url(#${id}-hole)`}>
        <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill={`url(#${id}-in)`} />
        {/* ceiling light strip */}
        <rect x={x0 + 60} y={y0 + 60} width={x1 - x0 - 120} height={14} rx={7} fill="#FFE9F6" opacity={0.55 * lamp} />
        {/* ribs: rings of the cylinder seen from inside (curve toward us at top and bottom) */}
        {ribs.map((x) => (
          <g key={x}>
            <path d={`M ${x - 30} ${y0} Q ${x} ${(y0 + DECK_Y) / 2} ${x - 30} ${DECK_Y}`} stroke="#3A0A3E" strokeWidth={18} fill="none" opacity={0.55} />
            <path d={`M ${x - 38} ${y0} Q ${x - 8} ${(y0 + DECK_Y) / 2} ${x - 38} ${DECK_Y}`} stroke="#C23BE8" strokeWidth={4} fill="none" opacity={0.45} />
          </g>
        ))}
        {/* padded panels between the ribs */}
        {ribs.slice(0, -1).map((x, i) => (
          <g key={`pp${i}`}>
            <rect x={x + 8} y={y0 + 110} width={150} height={190} rx={22} fill="#8A3BBF" opacity={0.28} />
            <rect x={x + 8} y={y0 + 318} width={150} height={150} rx={22} fill="#8A3BBF" opacity={0.22} />
          </g>
        ))}
        {/* handrail + cable run */}
        <rect x={x0 + 20} y={548} width={x1 - x0 - 40} height={12} rx={6} fill="#FFC93A" />
        <rect x={x0 + 20} y={548} width={x1 - x0 - 40} height={4} rx={2} fill="#FFF0B0" opacity={0.7} />
        <path d={`M ${x0} ${DECK_Y - 20} C ${x0 + 300} ${DECK_Y - 34}, ${x0 + 700} ${DECK_Y - 8}, ${x1} ${DECK_Y - 26}`} stroke="#2FD5F5" strokeWidth={6} fill="none" opacity={0.5} />
        {/* porthole: Earth below */}
        <circle cx={1528} cy={440} r={56} fill="#D8D0E8" />
        <circle cx={1528} cy={440} r={42} fill="#0C0A2A" />
        <clipPath id={`${id}-port`}>
          <circle cx={1528} cy={440} r={42} />
        </clipPath>
        <g clipPath={`url(#${id}-port)`}>
          <circle cx={1528 - ((frame * 0.4) % 30)} cy={560} r={110} fill="#3B8CE8" />
          <rect x={1488 - ((frame * 0.6) % 60)} y={462} width={60} height={8} rx={4} fill="#FFFFFF" opacity={0.8} />
          <circle cx={1500} cy={412} r={2} fill="#FFFDF6" />
          <circle cx={1550} cy={404} r={1.6} fill="#FFFDF6" />
        </g>
        {/* deck */}
        <rect x={x0} y={DECK_Y} width={x1 - x0} height={y1 - DECK_Y} fill="#2A0838" />
        <rect x={x0} y={DECK_Y} width={x1 - x0} height={10} fill="#C23BE8" opacity={0.5} />
        {/* under-deck stowage */}
        {Array.from({ length: 9 }, (_, i) => (
          <rect key={`st${i}`} x={x0 + 50 + i * 140} y={DECK_Y + 34} width={112} height={44} rx={14} fill={i % 3 === 1 ? "#4A1270" : "#3A0A52"} />
        ))}
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={`d${i}`} x={x0 + 40 + i * 110} y={DECK_Y + 18} width={80} height={6} rx={3} fill="#6A1E9E" opacity={0.7} />
        ))}
        {/* console under the screen */}
        <rect x={990} y={672} width={410} height={102} rx={22} fill="#2A0A4A" />
        <rect x={990} y={672} width={410} height={18} rx={9} fill="#8A3BFF" opacity={0.7} />
        <rect x={1030} y={700} width={90} height={14} rx={7} fill="#2FD5F5" opacity={0.6} />
        <rect x={1300} y={640} width={34} height={36} rx={9} fill="#FFE36A" />
        {/* soft shade where the wall curves toward us, top and bottom */}
        <rect x={x0} y={y0} width={x1 - x0} height={50} fill={rgba("#12042A", 0.45)} />
        <rect x={x0} y={y1 - 30} width={x1 - x0} height={30} fill={rgba("#12042A", 0.45)} />
      </g>
      {/* cut faces along the top and bottom (the hull's thickness, seen edge-on) */}
      <rect x={x0} y={y0 - 12} width={x1 - x0} height={16} rx={8} fill="#F7F3FC" />
      <rect x={x0} y={y1 - 4} width={x1 - x0} height={16} rx={8} fill="#B9AFC9" />
      {/* the two ring cuts: cross-sections of the cylinder wall */}
      {[x0, x1].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy={cy} rx={ring} ry={ry + 6} fill="none" stroke="#8A7EA8" strokeWidth={30} />
          <ellipse cx={x} cy={cy} rx={ring} ry={ry + 6} fill="none" stroke="#F2ECFA" strokeWidth={16} />
          <ellipse cx={x - 4} cy={cy - 4} rx={ring} ry={ry + 6} fill="none" stroke="#FFFFFF" strokeWidth={3} opacity={0.7} />
        </g>
      ))}
    </svg>
  );
};

/** Dark robotic-arm segments crossing the near bottom-left corner (foreground framing mass). */
export const RobotArm: React.FC<{ frame: number }> = ({ frame }) => {
  const a = -8 + 3 * Math.sin(frame / 120);
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <g transform={`translate(-60 1120) rotate(${a - 28})`}>
        <rect x={0} y={-34} width={520} height={68} rx={34} fill="#1E0C3A" />
        <rect x={0} y={-34} width={520} height={14} rx={7} fill="#3A1E6E" />
        <circle cx={520} cy={0} r={52} fill="#2A1250" />
        <g transform={`translate(520 0) rotate(${70 + 4 * Math.sin(frame / 90)})`}>
          <rect x={0} y={-28} width={340} height={56} rx={28} fill="#1E0C3A" />
          <rect x={0} y={-28} width={340} height={12} rx={6} fill="#3A1E6E" />
          <circle cx={340} cy={0} r={34} fill="#2A1250" />
        </g>
      </g>
    </svg>
  );
};
