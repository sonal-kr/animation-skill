/**
 * Part 7 · S21 — her home lab seen from OUTSIDE (reverse angle): the dome wall of her house on the alien
 * world at dusk, her lab window, the warm lab behind her, and the alien sky reflected in the glass
 * (red star, the small rocky planet, her gold mirrors). Stage coordinates, subject plane.
 */
import React from "react";
import { rand, rgba } from "../../../components/hybrid-kit";

export const XWIN = { x: 600, y: 200, w: 720, h: 620, rx: 44 };
/** the reflection of the red star + the rocky planet in the right pane (stage coords) */
export const REFL_STAR = { x: 1185, y: 330, r: 46 };
export const REFL_PLANET = { x: 1098, y: 398, r: 15 };

const SVG: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };

/** dusky alien sky + far skyline (background) */
export const DuskSky: React.FC<{ frame: number; glints: number }> = ({ frame, glints }) => (
  <svg width={1920} height={1080} style={SVG}>
    <defs>
      <linearGradient id="xs-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#1A0830" />
        <stop offset="0.55" stopColor="#4A1240" />
        <stop offset="1" stopColor="#9A3244" />
      </linearGradient>
    </defs>
    <rect x={-200} y={-200} width={2320} height={1480} fill="url(#xs-sky)" />
    {Array.from({ length: 60 }, (_, i) => (
      <circle key={i} cx={rand(`xs-x${i}`, -100, 2020)} cy={rand(`xs-y${i}`, -100, 520)} r={rand(`xs-r${i}`, 0.8, 2.4)} fill="#FFE9F2" opacity={0.25 + 0.45 * Math.abs(Math.sin(frame / 41 + i))} />
    ))}
    {/* her first mirrors, high in the sky, glinting */}
    {Array.from({ length: 7 }, (_, k) => {
      const x = 180 + k * 250 + rand(`xm-${k}`, -40, 40);
      const y = 90 + Math.sin(k * 1.7) * 40;
      const g = Math.max(0, Math.sin(frame / 30 + k * 1.3)) * glints;
      return (
        <g key={k} transform={`translate(${x} ${y}) rotate(-14)`}>
          <path d="M 0 -6 L 8 0 L 0 6 L -8 0 Z" fill="#FFE36A" opacity={0.75} />
          {g > 0.6 ? <path d="M -16 0 L 16 0 M 0 -16 L 0 16" stroke="#FFFBEA" strokeWidth={2} strokeLinecap="round" opacity={(g - 0.6) * 2.5} /> : null}
        </g>
      );
    })}
    {/* far skyline */}
    {Array.from({ length: 16 }, (_, i) => {
      const bx = -120 + i * 140 + rand(`xk-o${i}`, -20, 20);
      const bh = rand(`xk-h${i}`, 60, 170);
      const top = 1000 - bh;
      const dome = i % 4 !== 2;
      return (
        <g key={i}>
          {dome ? (
            <path d={`M ${bx} 1100 L ${bx} ${top + 50} A 70 56 0 0 1 ${bx + 140} ${top + 50} L ${bx + 140} 1100 Z`} fill={i % 2 ? "#2A0E30" : "#341238"} />
          ) : (
            <path d={`M ${bx + 40} 1100 L ${bx + 70} ${top - 90} L ${bx + 100} 1100 Z`} fill="#2A0E30" />
          )}
          {Array.from({ length: 3 }, (_, r) => (
            <circle key={r} cx={bx + 70 + (r - 1) * 26} cy={top + 76 + (r % 2) * 22} r={4} fill="#2FD5C8" opacity={rand(`xkw${i}-${r}`) > 0.35 ? 0.8 : 0.15} />
          ))}
        </g>
      );
    })}
  </svg>
);

/** the lab behind her, as seen through the window (back wall, shelves, printer, string lights, lamp glow) */
export const LabInterior: React.FC<{ frame: number; dx: number }> = ({ frame, dx }) => {
  const { x, y, w, h } = XWIN;
  return (
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <radialGradient id="xi-lamp" cx="0.28" cy="0.6" r="0.8">
          <stop offset="0" stopColor="#FFB45A" stopOpacity="0.55" />
          <stop offset="0.5" stopColor="#8A5BF0" stopOpacity="0.15" />
          <stop offset="1" stopColor="#2A1280" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g transform={`translate(${dx} 0)`}>
        <rect x={x - 80} y={y - 40} width={w + 160} height={h + 80} fill="#4A23B8" />
        <rect x={x - 80} y={y - 40} width={w + 160} height={h + 80} fill="url(#xi-lamp)" />
        {/* string lights */}
        <path d={`M ${x - 60} ${y + 40} Q ${x + w / 2} ${y + 120} ${x + w + 60} ${y + 30}`} fill="none" stroke="#2A1260" strokeWidth={3} />
        {Array.from({ length: 13 }, (_, i) => {
          const t = i / 12;
          const px = (1 - t) * (1 - t) * (x - 60) + 2 * (1 - t) * t * (x + w / 2) + t * t * (x + w + 60);
          const py = (1 - t) * (1 - t) * (y + 40) + 2 * (1 - t) * t * (y + 120) + t * t * (y + 30);
          return <circle key={i} cx={px} cy={py + 8} r={7} fill={i % 3 === 0 ? "#FF8AD8" : "#FFD36A"} opacity={0.65 + 0.35 * Math.sin(frame / 18 + i)} />;
        })}
        {/* shelves */}
        {[y + 230, y + 380].map((sy, k) => (
          <g key={k}>
            <rect x={x + w * 0.52} y={sy} width={w * 0.5} height={14} rx={6} fill="#2A1280" />
            {Array.from({ length: 5 }, (_, i) => (
              <rect key={i} x={x + w * 0.55 + i * 64} y={sy - rand(`xsh${k}${i}`, 40, 80)} width={rand(`xsw${k}${i}`, 28, 46)} height={rand(`xsh${k}${i}`, 40, 80)} rx={8} fill={["#B3A4F5", "#F5B3E8", "#7FE0FF", "#FFC72C", "#8A5BF0"][(i + k) % 5]} opacity={0.75} />
            ))}
          </g>
        ))}
        {/* 3D printer on the top shelf's left, nozzle light ticking */}
        <rect x={x + 40} y={y + 160} width={170} height={150} rx={14} fill="#2A1280" />
        <rect x={x + 54} y={y + 174} width={142} height={110} rx={8} fill="#1A0C50" />
        <rect x={x + 90 + 30 * Math.sin(frame / 12)} y={y + 200} width={30} height={14} rx={4} fill="#B3A4F5" />
        <circle cx={x + 105 + 30 * Math.sin(frame / 12)} cy={y + 222} r={4} fill="#FF7A2A" opacity={0.6 + 0.4 * Math.sin(frame / 3)} />
        {/* the whiteboard edge with her seven circled stars */}
        <rect x={x + 30} y={y + 360} width={250} height={170} rx={10} fill="#F0ECFF" opacity={0.9} />
        {Array.from({ length: 7 }, (_, i) => (
          <circle key={i} cx={x + 60 + i * 30} cy={y + 420 + Math.sin(i * 2.1) * 30} r={9} fill="none" stroke="#E2368F" strokeWidth={3} />
        ))}
      </g>
    </svg>
  );
};

/** her house: the dome wall with the window hole, frame, mullion, sill, a roof dish; glass reflections */
export const HouseWall: React.FC<{ frame: number }> = ({ frame }) => {
  const { x, y, w, h, rx } = XWIN;
  const hole = `M ${x + rx} ${y} H ${x + w - rx} A ${rx} ${rx} 0 0 1 ${x + w} ${y + rx} V ${y + h - rx} A ${rx} ${rx} 0 0 1 ${x + w - rx} ${y + h} H ${x + rx} A ${rx} ${rx} 0 0 1 ${x} ${y + h - rx} V ${y + rx} A ${rx} ${rx} 0 0 1 ${x + rx} ${y} Z`;
  const wall = `M -300 1300 L -300 430 Q 960 -260 2220 430 L 2220 1300 Z`;
  return (
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <linearGradient id="xw-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5A2058" />
          <stop offset="0.5" stopColor="#3E164A" />
          <stop offset="1" stopColor="#24102E" />
        </linearGradient>
        <radialGradient id="xw-spill" cx="0.5" cy="0.55" r="0.55">
          <stop offset="0" stopColor="#FFB45A" stopOpacity="0.28" />
          <stop offset="1" stopColor="#FFB45A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d={`${wall} ${hole}`} fill="url(#xw-wall)" fillRule="evenodd" />
      {/* roof rim light from the red star behind the camera */}
      <path d="M -300 430 Q 960 -260 2220 430" fill="none" stroke="#FF8A5A" strokeWidth={10} opacity={0.5} />
      {/* panel seams */}
      {[-0.55, -0.25, 0.25, 0.55].map((k, i) => (
        <path key={i} d={`M ${960 + k * 1500} 1300 Q ${960 + k * 1150} 600 ${960 + k * 700} ${120 + Math.abs(k) * 260}`} fill="none" stroke="#2A0E30" strokeWidth={4} opacity={0.5} />
      ))}
      <path d={`M -300 930 Q 960 860 2220 930`} fill="none" stroke="#2A0E30" strokeWidth={4} opacity={0.5} />
      {/* small teal porthole lights */}
      {[[230, 700], [1690, 700], [330, 980], [1590, 980]].map(([px, py], i) => (
        <g key={i}>
          <circle cx={px} cy={py} r={26} fill="#1A0C30" />
          <circle cx={px} cy={py} r={17} fill="#2FD5C8" opacity={0.55 + 0.25 * Math.sin(frame / 25 + i)} />
        </g>
      ))}
      {/* warm light spilling onto the wall round the window */}
      <rect x={x - 220} y={y - 160} width={w + 440} height={h + 360} fill="url(#xw-spill)" />
      {/* frame, mullion, sill */}
      <path d={hole} fill="none" stroke="#5A4BB0" strokeWidth={26} />
      <path d={hole} fill="none" stroke="#8A7BE0" strokeWidth={6} opacity={0.6} transform="translate(-4 -4)" />
      <rect x={x + w / 2 - 9} y={y} width={18} height={h} rx={9} fill="#5A4BB0" />
      <rect x={x - 50} y={y + h - 6} width={w + 100} height={34} rx={14} fill="#6A5BC8" />
      <rect x={x - 50} y={y + h + 22} width={w + 100} height={12} rx={6} fill="#2A1260" opacity={0.6} />
      {/* her radio-hobby dish on the roof */}
      <g transform={`translate(1380 ${118}) rotate(-24)`}>
        <rect x={-6} y={0} width={12} height={70} rx={6} fill="#2A0E30" />
        <path d="M -60 0 A 60 30 0 0 0 60 0 Z" fill="#B3A4F5" />
        <path d="M -60 0 A 60 30 0 0 0 60 0" fill="none" stroke="#FF8A5A" strokeWidth={3} opacity={0.6} />
        <circle cx={0} cy={-26} r={5} fill="#FF4A6A" opacity={0.5 + 0.5 * Math.sin(frame / 10)} />
        <line x1={0} y1={-26} x2={0} y2={10} stroke="#2A0E30" strokeWidth={3} />
      </g>
    </svg>
  );
};

/** the glass: sheen + reflection of the alien sky (red star, the small rocky planet, sky gradient) */
export const GlassReflection: React.FC<{ frame: number; refl: number }> = ({ frame, refl }) => {
  const { x, y, w, h, rx } = XWIN;
  return (
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <clipPath id="xg-clip">
          <rect x={x} y={y} width={w} height={h} rx={rx} />
        </clipPath>
        <radialGradient id="xg-star" cx="0.42" cy="0.4" r="0.62">
          <stop offset="0" stopColor="#FFB27A" />
          <stop offset="1" stopColor="#E8402A" />
        </radialGradient>
        <linearGradient id="xg-sheen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFE9F2" stopOpacity="0.16" />
          <stop offset="0.5" stopColor="#FFE9F2" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g clipPath="url(#xg-clip)">
        <rect x={x} y={y} width={w} height={h} fill="url(#xg-sheen)" />
        {[0, 1].map((k) => (
          <path key={k} d={`M ${x + 60 + k * 90 + ((frame * 0.4) % 40)} ${y - 20} l 220 0 l -340 ${h + 40} l -60 0 Z`} fill="#FFE9F2" opacity={0.05 + 0.02 * k} />
        ))}
        <g opacity={0.5 * refl}>
          <circle cx={REFL_STAR.x} cy={REFL_STAR.y} r={REFL_STAR.r * 2.4} fill={rgba("#E3164E", 0.25)} />
          <circle cx={REFL_STAR.x} cy={REFL_STAR.y} r={REFL_STAR.r} fill="url(#xg-star)" />
          <circle cx={REFL_PLANET.x} cy={REFL_PLANET.y} r={REFL_PLANET.r} fill="#B8582E" />
          <circle cx={REFL_PLANET.x + 4} cy={REFL_PLANET.y - 3} r={REFL_PLANET.r * 0.75} fill="#FF9A5A" opacity={0.6} />
        </g>
      </g>
    </svg>
  );
};

/** foreground: two alien bulb-plants framing the bottom corners */
export const Fronds: React.FC<{ frame: number }> = ({ frame }) => (
  <svg width={1920} height={1080} style={SVG}>
    {[
      { x: 90, s: 1.1, k: 0 },
      { x: 1830, s: 0.95, k: 1 },
    ].map((p) => (
      <g key={p.k} transform={`translate(${p.x} 1110) scale(${p.s})`}>
        {Array.from({ length: 5 }, (_, i) => {
          const a = -90 + (i - 2) * 16 + 3 * Math.sin(frame / 40 + i + p.k);
          const len = 300 + (i % 2) * 90;
          const ex = Math.cos((a * Math.PI) / 180) * len;
          const ey = Math.sin((a * Math.PI) / 180) * len;
          return (
            <g key={i}>
              <path d={`M 0 0 Q ${ex * 0.3 + 30} ${ey * 0.5} ${ex} ${ey}`} fill="none" stroke="#1A0620" strokeWidth={16} strokeLinecap="round" />
              <circle cx={ex} cy={ey} r={20} fill="#2A0A30" />
              <circle cx={ex} cy={ey} r={9} fill="#E2368F" opacity={0.6} />
            </g>
          );
        })}
      </g>
    ))}
  </svg>
);
