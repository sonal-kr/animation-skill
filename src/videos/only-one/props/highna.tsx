/**
 * S60 set: ASML's integration hall, seen side-on (a tracking side-scroll). A long, bright white hall: steel roof
 * trusses with LED strips, a yellow crane runway, ribbed pale walls with big painted bay numbers, steel columns with
 * hazard bands, a glossy floor with a yellow lane line. Props: the overhead crane (trolley, hoist cables, hook block,
 * an optics module or a price tag on the hook), technicians in white suits, an automated floor cart with a crate,
 * the HIGH-NA plain-text tag, an out-of-focus safety rail for the foreground.
 * World units: the hall spans x 0..3300; floor line y 880.
 */
import React from "react";
import { rgba, shade, mix } from "../../../components/hybrid-kit";
import { FONT } from "./cine";

export const HALL_FLOOR = 880;
export const RUNWAY_Y = 0;

const WALL_TOP = 120;

export const HallRoom: React.FC<{ t: number }> = ({ t }) => {
  const F = HALL_FLOOR;
  const VPX = 1650;
  return (
    <g>
      <defs>
        <linearGradient id="hn-ceil" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2A3048" />
          <stop offset="1" stopColor="#4A5274" />
        </linearGradient>
        <linearGradient id="hn-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E2E7F2" />
          <stop offset="0.7" stopColor="#EEF1F8" />
          <stop offset="1" stopColor="#D2D8E6" />
        </linearGradient>
        <linearGradient id="hn-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E8ECF6" />
          <stop offset="0.35" stopColor="#C6CDE0" />
          <stop offset="1" stopColor="#8E98B6" />
        </linearGradient>
        <pattern id="hn-haz" width="34" height="34" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="34" height="34" fill="#1E1A26" />
          <rect width="17" height="34" fill="#FFC72C" />
        </pattern>
      </defs>
      {/* roof: trusses + LED strips */}
      <rect x={-600} y={-500} width={4500} height={WALL_TOP + 500} fill="url(#hn-ceil)" />
      {Array.from({ length: 30 }, (_, i) => {
        const x0 = -600 + i * 160;
        return (
          <g key={i}>
            <line x1={x0} y1={-150} x2={x0 + 80} y2={-70} stroke="#7A84A8" strokeWidth={6} opacity={0.6} />
            <line x1={x0 + 80} y1={-70} x2={x0 + 160} y2={-150} stroke="#7A84A8" strokeWidth={6} opacity={0.6} />
          </g>
        );
      })}
      <rect x={-600} y={-158} width={4500} height={12} fill="#8A94B8" />
      <rect x={-600} y={-76} width={4500} height={10} fill="#8A94B8" />
      {Array.from({ length: 24 }, (_, i) => (
        <g key={`l${i}`}>
          <rect x={-560 + i * 200} y={-124} width={130} height={16} rx={8} fill="#FFFFFF" opacity={0.92 - 0.06 * Math.sin(t * 0.03 + i)} />
          <ellipse cx={-495 + i * 200} cy={-100} rx={110} ry={26} fill="#FFFFFF" opacity={0.08} />
        </g>
      ))}
      {/* crane runway girder */}
      <rect x={-600} y={RUNWAY_Y} width={4500} height={44} fill="#F2C230" />
      <rect x={-600} y={RUNWAY_Y} width={4500} height={7} fill="#FFE68A" />
      <rect x={-600} y={RUNWAY_Y + 36} width={4500} height={8} fill="#A8801A" />
      {Array.from({ length: 56 }, (_, i) => <circle key={`r${i}`} cx={-580 + i * 80} cy={RUNWAY_Y + 22} r={4} fill="#B8901E" />)}
      {/* wall */}
      <rect x={-600} y={WALL_TOP} width={4500} height={F - WALL_TOP} fill="url(#hn-wall)" />
      {Array.from({ length: 30 }, (_, i) => (
        <g key={`w${i}`}>
          <rect x={-600 + i * 160} y={WALL_TOP} width={6} height={F - WALL_TOP} fill="#FFFFFF" opacity={0.7} />
          <rect x={-594 + i * 160} y={WALL_TOP} width={5} height={F - WALL_TOP} fill="#B8C0D4" opacity={0.45} />
        </g>
      ))}
      {/* high window band: daylight */}
      {Array.from({ length: 22 }, (_, i) => (
        <g key={`g${i}`}>
          <rect x={-560 + i * 210} y={150} width={180} height={64} rx={6} fill="#BFDDF5" />
          <rect x={-560 + i * 210} y={150} width={180} height={18} rx={6} fill="#FFFFFF" opacity={0.6} />
          <line x1={-470 + i * 210} y1={150} x2={-470 + i * 210} y2={214} stroke="#9AA8C8" strokeWidth={4} />
        </g>
      ))}
      {/* service rail + air returns */}
      <rect x={-600} y={300} width={4500} height={14} fill="#C2C9DC" />
      <rect x={-600} y={300} width={4500} height={4} fill="#FFFFFF" />
      {Array.from({ length: 34 }, (_, i) => (
        <g key={`a${i}`}>
          <rect x={-560 + i * 130} y={770} width={90} height={60} rx={6} fill="#C8CEDF" />
          {[0, 1, 2, 3].map((k) => <rect key={k} x={-552 + i * 130} y={778 + k * 13} width={74} height={6} rx={3} fill="#A4ACC4" />)}
        </g>
      ))}
      {/* painted bay numbers */}
      <text x={520} y={560} fontFamily={FONT} fontWeight={900} fontSize={300} fill="#D4DAE8" textAnchor="middle">7</text>
      <text x={2240} y={560} fontFamily={FONT} fontWeight={900} fontSize={300} fill="#D4DAE8" textAnchor="middle">8</text>
      {/* columns between the bays */}
      {[-120, 1420, 3080].map((x, i) => (
        <g key={`c${i}`}>
          <rect x={x - 34} y={WALL_TOP} width={68} height={F - WALL_TOP} fill="#5E6888" />
          <rect x={x - 34} y={WALL_TOP} width={12} height={F - WALL_TOP} fill="#8A94B8" />
          <rect x={x + 22} y={WALL_TOP} width={12} height={F - WALL_TOP} fill="#454E6C" />
          <rect x={x - 34} y={F - 130} width={68} height={130} fill="url(#hn-haz)" />
        </g>
      ))}
      {/* floor */}
      <rect x={-600} y={F} width={4500} height={800} fill="url(#hn-floor)" />
      <rect x={-600} y={F} width={4500} height={5} fill="#FFFFFF" opacity={0.8} />
      {Array.from({ length: 40 }, (_, i) => {
        const x0 = -600 + i * 120;
        return <line key={`f${i}`} x1={x0} y1={F} x2={VPX + (x0 - VPX) * 2.6} y2={F + 700} stroke="#9AA4C2" strokeOpacity={0.35} strokeWidth={2} />;
      })}
      {[930, 1010, 1130, 1300].map((y) => <line key={y} x1={-600} y1={y} x2={3900} y2={y} stroke="#9AA4C2" strokeOpacity={0.3} strokeWidth={2} />)}
      <rect x={-600} y={1052} width={4500} height={12} fill="#F2C230" opacity={0.85} />
      {/* glossy light streaks */}
      {Array.from({ length: 24 }, (_, i) => <rect key={`s${i}`} x={-520 + i * 200} y={F + 8} width={90} height={120} fill="#FFFFFF" opacity={0.07} />)}
    </g>
  );
};

/** projection-optics module: a white drum with a violet-rimmed lens port; origin = bottom centre */
export const OpticsModule: React.FC<{ x: number; y: number; s?: number; glow?: number }> = ({ x, y, s = 1, glow = 0.6 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-110} y={-140} width={220} height={140} rx={24} fill="#E4E8F4" />
    <rect x={-110} y={-140} width={220} height={22} rx={12} fill="#FFFFFF" />
    <rect x={-110} y={-30} width={220} height={30} rx={10} fill="#B8BED6" />
    <rect x={-104} y={-140} width={16} height={140} rx={8} fill="#FFFFFF" opacity={0.6} />
    <rect x={88} y={-136} width={18} height={132} rx={8} fill="#A8AECA" opacity={0.7} />
    <circle cx={0} cy={-78} r={40} fill="#1A1048" />
    <circle cx={0} cy={-78} r={40} fill="none" stroke="#B46BFF" strokeWidth={8} opacity={0.5 + 0.5 * glow} />
    <circle cx={0} cy={-78} r={18} fill="#C99BFF" opacity={0.35 * glow} />
    <path d="M -22 -100 A 30 30 0 0 1 12 -106" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.5} />
    {[-80, 80].map((bx) => <rect key={bx} x={bx - 10} y={-152} width={20} height={14} rx={4} fill="#8A90AC" />)}
  </g>
);

/** overhead crane: trolley on the runway, two hoist cables, hook block at hookY; `load` hangs under it */
export const Crane: React.FC<{ x: number; hookY: number; t: number; children?: React.ReactNode; sway?: number }> = ({ x, hookY, t, children, sway = 0 }) => {
  const hx = x + sway;
  return (
    <g>
      {/* bridge end + trolley */}
      <rect x={x - 90} y={RUNWAY_Y - 34} width={180} height={34} rx={8} fill="#E2B228" />
      <rect x={x - 90} y={RUNWAY_Y - 34} width={180} height={6} rx={3} fill="#FFE68A" />
      <rect x={x - 62} y={RUNWAY_Y + 44} width={124} height={50} rx={10} fill="#F2C230" />
      <rect x={x - 62} y={RUNWAY_Y + 44} width={124} height={8} rx={4} fill="#FFE68A" />
      {[-40, 40].map((d) => <circle key={d} cx={x + d} cy={RUNWAY_Y + 46} r={11} fill="#2A2630" />)}
      <rect x={x - 24} y={RUNWAY_Y + 60} width={48} height={22} rx={6} fill="#B8901E" />
      <circle cx={x + 48} cy={RUNWAY_Y + 74} r={6} fill="#FF8A3A" opacity={0.6 + 0.4 * Math.sin(t * 0.25)} />
      {/* cables */}
      {[-14, 14].map((d) => <line key={d} x1={x + d} y1={RUNWAY_Y + 92} x2={hx + d * 0.7} y2={hookY - 56} stroke="#4A4E60" strokeWidth={4} />)}
      {/* hook block */}
      <g transform={`translate(${hx} ${hookY})`}>
        <rect x={-30} y={-62} width={60} height={54} rx={12} fill="#F2C230" />
        <rect x={-30} y={-62} width={60} height={9} rx={5} fill="#FFE68A" />
        <rect x={-30} y={-26} width={60} height={10} fill="#1E1A26" opacity={0.85} />
        <path d="M 0 -8 V 8 Q 0 26 -14 26 Q -26 26 -26 14" stroke="#3A3640" strokeWidth={8} strokeLinecap="round" fill="none" />
        {children}
      </g>
    </g>
  );
};

/** a technician in a white clean-room suit; origin = feet centre. `walk` = gait phase (radians), `look` tilts the hood */
export const Tech: React.FC<{ x: number; y: number; s?: number; walk?: number; moving?: number; facing?: 1 | -1; tablet?: boolean; look?: number; hop?: number }> = ({ x, y, s = 1, walk = 0, moving = 1, facing = 1, tablet = false, look = 0, hop = 0 }) => {
  const sw = Math.sin(walk) * 16 * moving;
  const bob = Math.abs(Math.cos(walk)) * 3 * moving;
  const SUIT = "#F4F6FB", SH = "#C4CADE";
  return (
    <g transform={`translate(${x} ${y - hop}) scale(${s * facing} ${s})`}>
      <ellipse cx={0} cy={hop / s} rx={34} ry={7} fill="#5A6488" opacity={0.25} />
      {/* legs */}
      <g transform={`rotate(${sw} 0 -80)`}><rect x={-14} y={-82} width={22} height={82} rx={11} fill={SH} /><rect x={-16} y={-10} width={28} height={12} rx={6} fill="#8A92B0" /></g>
      <g transform={`rotate(${-sw} 0 -80)`}><rect x={-6} y={-82} width={22} height={82} rx={11} fill={SUIT} /><rect x={-8} y={-10} width={28} height={12} rx={6} fill="#9AA2C0" /></g>
      <g transform={`translate(0 ${-bob})`}>
        {/* body */}
        <rect x={-28} y={-148} width={56} height={80} rx={24} fill={SUIT} />
        <rect x={10} y={-146} width={14} height={74} rx={7} fill={SH} opacity={0.7} />
        <rect x={-6} y={-140} width={4} height={60} fill={SH} />
        {/* back arm */}
        <g transform={`rotate(${-sw * 0.8 + (tablet ? -40 : 0)} 0 -138)`}><rect x={-9} y={-140} width={18} height={62} rx={9} fill={SH} /></g>
        {/* hood */}
        <g transform={`rotate(${look} 0 -150)`}>
          <rect x={-22} y={-196} width={44} height={50} rx={20} fill={SUIT} />
          <rect x={-4} y={-184} width={28} height={16} rx={8} fill="#2A3050" />
          <rect x={4} y={-182} width={12} height={4} rx={2} fill="#8AB8FF" opacity={0.7} />
        </g>
        {/* front arm */}
        <g transform={`rotate(${sw * 0.8 + (tablet ? -70 : 0)} 0 -138)`}>
          <rect x={-9} y={-140} width={18} height={62} rx={9} fill={SUIT} />
          {tablet ? <rect x={-8} y={-92} width={14} height={34} rx={3} fill="#22284A" transform="rotate(70 0 -80)" /> : null}
        </g>
      </g>
    </g>
  );
};

/** automated floor cart carrying a crate; origin = floor centre */
export const FloorCart: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={2} rx={130} ry={10} fill="#4A5478" opacity={0.3} />
    <rect x={-110} y={-34} width={220} height={30} rx={10} fill="#3A4060" />
    <rect x={-110} y={-34} width={220} height={6} rx={3} fill="#6A7298" />
    <circle cx={98} cy={-20} r={6} fill="#FF9A3A" opacity={0.5 + 0.5 * Math.sin(t * 0.3)} />
    <rect x={-104} y={-14} width={30} height={6} rx={3} fill="#5BE0FF" opacity={0.8} />
    <rect x={-80} y={-140} width={160} height={106} rx={8} fill="#E8D2A8" />
    <rect x={-80} y={-140} width={160} height={10} rx={5} fill="#F6E6C6" />
    {[-40, 0, 40].map((d) => <rect key={d} x={d - 3} y={-138} width={6} height={102} fill="#C8AE80" />)}
    <rect x={-50} y={-110} width={100} height={30} rx={4} fill="#FFFFFF" opacity={0.8} />
    <rect x={-40} y={-100} width={60} height={6} rx={3} fill="#5A5A70" />
  </g>
);

/** plain-text model tag with a dashed leader to `at` */
export const ModelTag: React.FC<{ x: number; y: number; at: { x: number; y: number }; p: number; name: string; sub: string }> = ({ x, y, at, p, name, sub }) => {
  if (p <= 0.01) return null;
  const W = 330, H = 112, s = Math.min(1.08, p);
  return (
    <g opacity={Math.min(1, p * 1.6)}>
      <line x1={x} y1={y + H / 2} x2={at.x} y2={at.y} stroke="#2A2450" strokeWidth={3} strokeDasharray="7 6" opacity={0.6} />
      <circle cx={at.x} cy={at.y} r={7} fill="#B46BFF" />
      <g transform={`translate(${x} ${y}) scale(${s}) translate(${-W / 2} ${-H / 2})`}>
        <rect x={5} y={8} width={W} height={H} rx={20} fill="#1A1430" opacity={0.25} />
        <rect x={0} y={0} width={W} height={H} rx={20} fill="rgba(16,12,40,0.92)" stroke="#C99BFF" strokeWidth={3} />
        <text x={W / 2} y={60} fontFamily={FONT} fontWeight={900} fontSize={56} letterSpacing={3} fill="#FFFFFF" textAnchor="middle">{name}</text>
        <text x={W / 2} y={92} fontFamily={FONT} fontWeight={800} fontSize={22} letterSpacing={4} fill="#D8C2FF" textAnchor="middle">{sub}</text>
      </g>
    </g>
  );
};

/** foreground safety rail (posts + chain), drawn big and blurred by the caller */
export const SafetyRail: React.FC<{ x0: number; x1: number; y: number }> = ({ x0, x1, y }) => {
  const posts: number[] = [];
  for (let x = x0; x <= x1; x += 520) posts.push(x);
  return (
    <g>
      {posts.slice(0, -1).map((px, i) => {
        const qx = posts[i + 1];
        const d = Array.from({ length: 13 }, (_, k) => {
          const u = k / 12;
          return `${k ? "L" : "M"} ${px + (qx - px) * u} ${y - 150 + 70 * Math.sin(Math.PI * u)}`;
        }).join(" ");
        return <path key={i} d={d} stroke="#FFC72C" strokeWidth={14} strokeDasharray="22 10" fill="none" />;
      })}
      {posts.map((px) => (
        <g key={px}>
          <rect x={px - 18} y={y - 190} width={36} height={190} rx={12} fill="#3A3F58" />
          <rect x={px - 18} y={y - 190} width={36} height={30} rx={10} fill="#FFC72C" />
          <rect x={px - 12} y={y - 186} width={8} height={180} rx={4} fill="#FFFFFF" opacity={0.25} />
        </g>
      ))}
    </g>
  );
};

export const plateText = (txt: string, on: number, size = 40) => (
  <text x={10} y={40} fontFamily={FONT} fontWeight={900} fontSize={size} letterSpacing={6} fill="#FFFFFF" opacity={0.25 + 0.75 * on} style={{ filter: on > 0.5 ? `drop-shadow(0 0 ${8 * on}px ${rgba("#FFFFFF", 0.8)})` : undefined }}>
    {txt}
  </text>
);

export { shade, mix };
