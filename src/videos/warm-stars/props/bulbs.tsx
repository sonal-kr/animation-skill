/**
 * S18 props, drawn in WORLD units inside one camera <g> (the scene owns the zoom):
 * a tiny night Earth whose power plant, traffic and phones feed one big light bulb (all of humanity's
 * power), the 25 × 20 board of 500 bulbs that is Type I, and the Type II star.
 * Our cell's centre is the world origin; cells are CELL units apart.
 */
import React from "react";
import { rand, rgba, mix } from "../../../components/hybrid-kit";
import { FONT } from "./space";

export const CELL = 1300;
export const COLS = 25;
export const ROWS = 20;
export const OURS = { c: 12, r: 9 };
export const PLANET = { x: 0, y: 330, r: 210 };
export const BULB = { x: 0, y: -420, r: 230 }; // glass centre
export const SOCKET_Y = -30; // where the cables meet (bottom of the socket)
export const cellCentre = (c: number, r: number) => ({ x: (c - OURS.c) * CELL, y: (r - OURS.r) * CELL });
export const BOARD = {
  x0: -OURS.c * CELL - CELL / 2,
  y0: -OURS.r * CELL - CELL / 2,
  w: COLS * CELL,
  h: ROWS * CELL,
};
export const STAR2 = { x: 100000, y: 400, r: 45000 };

const surf = (deg: number, lift = 0) => {
  const a = (deg * Math.PI) / 180;
  return { x: PLANET.x + Math.cos(a) * (PLANET.r + lift), y: PLANET.y + Math.sin(a) * (PLANET.r + lift) };
};
export const SRC = {
  plant: { deg: -142, top: 120 },
  road: { deg: -90, top: 40 },
  city: { deg: -38, top: 120 },
};
export const srcTop = (k: keyof typeof SRC) => surf(SRC[k].deg, SRC[k].top);

/** stand an object on the planet surface: local +y is "down into the ground" */
const OnSurface: React.FC<{ deg: number; pop: number; children: React.ReactNode }> = ({ deg, pop, children }) => {
  const p = surf(deg);
  return (
    <g transform={`translate(${p.x} ${p.y}) rotate(${deg + 90}) scale(${Math.max(0, 0.15 + 0.85 * pop)} ${Math.max(0, pop)})`} opacity={Math.min(1, pop * 3)}>
      {children}
    </g>
  );
};

export const TinyEarth: React.FC<{ frame: number; plant: number; road: number; city: number; phones: number[] }> = ({ frame, plant, road, city, phones }) => {
  const { x, y, r } = PLANET;
  return (
    <g>
      <defs>
        <radialGradient id="te-body" cx="0.4" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#2F55FF" />
          <stop offset="0.6" stopColor="#1A2A9A" />
          <stop offset="1" stopColor="#0B0E4A" />
        </radialGradient>
        <radialGradient id="te-atmo" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0.82" stopColor="#34E8F5" stopOpacity="0" />
          <stop offset="0.93" stopColor="#34E8F5" stopOpacity="0.35" />
          <stop offset="1" stopColor="#34E8F5" stopOpacity="0" />
        </radialGradient>
        <clipPath id="te-clip">
          <circle cx={x} cy={y} r={r} />
        </clipPath>
      </defs>
      <circle cx={x} cy={y} r={r * 1.18} fill="url(#te-atmo)" />
      <circle cx={x} cy={y} r={r} fill="url(#te-body)" />
      <g clipPath="url(#te-clip)">
        {[
          [-0.45, -0.1, 0.5, 0.32],
          [0.35, 0.2, 0.42, 0.5],
          [-0.15, 0.62, 0.36, 0.2],
          [0.55, -0.5, 0.26, 0.2],
        ].map(([u, v, a, b], i) => (
          <ellipse key={i} cx={x + u * r} cy={y + v * r} rx={a * r} ry={b * r} fill={i % 2 ? "#2C6A5A" : "#357A4E"} opacity={0.9} />
        ))}
        {Array.from({ length: 40 }, (_, i) => (
          <circle key={`l${i}`} cx={x + rand(`te-x${i}`, -0.8, 0.8) * r} cy={y + rand(`te-y${i}`, -0.7, 0.8) * r} r={rand(`te-r${i}`, 2.5, 6)} fill="#FFD66A" opacity={0.5 + 0.4 * Math.sin(frame / 20 + i)} />
        ))}
        <circle cx={x + r * 0.35} cy={y + r * 0.3} r={r * 1.05} fill="#060838" opacity={0.35} />
      </g>
      <circle cx={x} cy={y} r={r} fill="none" stroke="#7FE0FF" strokeWidth={6} opacity={0.5} strokeDasharray={`${r * 1.5} ${r * 9}`} strokeDashoffset={r * 3.6} strokeLinecap="round" />
      {/* the road with its cars, hugging the curve */}
      {road > 0.01 ? (
        <g opacity={Math.min(1, road * 2)}>
          <path d={arc(-116, -64, 6)} stroke="#2A2160" strokeWidth={22} fill="none" strokeLinecap="round" />
          <path d={arc(-116, -64, 6)} stroke="#FFE36A" strokeWidth={2.5} fill="none" strokeDasharray="10 12" opacity={0.6} />
          {[0, 1, 2].map((k) => {
            const t = ((frame * 0.004 + k / 3) % 1) * road;
            const deg = -116 + 52 * t;
            const p = surf(deg, 14);
            return (
              <g key={k} transform={`translate(${p.x} ${p.y}) rotate(${deg + 90})`}>
                <path d="M 6 -2 L 70 -24 L 70 20 Z" fill="#FFF3B0" opacity={0.28} />
                <rect x={-22} y={-13} width={44} height={22} rx={10} fill={["#E2368F", "#2FD5C8", "#FFB45A"][k]} />
                <rect x={-12} y={-21} width={22} height={12} rx={5} fill="#E9E4FF" opacity={0.8} />
                <circle cx={18} cy={-2} r={4} fill="#FFF9D8" />
              </g>
            );
          })}
        </g>
      ) : null}
      {/* power plant: two cooling towers + a stack, steam */}
      <OnSurface deg={SRC.plant.deg} pop={plant}>
        {[-34, 26].map((dx, i) => (
          <g key={i}>
            <path d={`M ${dx - 30} 4 Q ${dx - 12} -50 ${dx - 22} -96 L ${dx + 22} -96 Q ${dx + 12} -50 ${dx + 30} 4 Z`} fill="#B9B2E6" />
            <path d={`M ${dx + 6} 4 Q ${dx + 12} -50 ${dx + 8} -96 L ${dx + 22} -96 Q ${dx + 12} -50 ${dx + 30} 4 Z`} fill="#8A7BE0" />
            <rect x={dx - 23} y={-100} width={46} height={8} rx={4} fill="#E9E4FF" />
            {[0, 1, 2].map((k) => {
              const t = ((frame / 70 + k / 3 + i * 0.4) % 1);
              return <circle key={k} cx={dx + Math.sin(t * 5 + k) * 8} cy={-104 - t * 70} r={12 + t * 18} fill="#F2EEFF" opacity={(1 - t) * 0.55} />;
            })}
          </g>
        ))}
        <rect x={60} y={-118} width={14} height={122} rx={7} fill="#5A4BB0" />
        <circle cx={67} cy={-120} r={6} fill="#FF3D6A" opacity={Math.sin(frame / 12) > 0 ? 1 : 0.3} />
      </OnSurface>
      {/* city: towers with lit windows, phones popping above */}
      <OnSurface deg={SRC.city.deg} pop={city}>
        {[
          [-50, 30, 90],
          [-14, 34, 130],
          [26, 30, 104],
          [60, 24, 70],
        ].map(([dx, w, h], i) => (
          <g key={i}>
            <rect x={dx - w / 2} y={-h} width={w} height={h + 6} rx={7} fill={i % 2 ? "#2A2170" : "#3A2E90"} />
            {Array.from({ length: Math.floor(h / 20) }, (_, rr) => (
              <rect key={rr} x={dx - w / 2 + 7} y={-h + 10 + rr * 20} width={w - 14} height={7} rx={3} fill="#FFD66A" opacity={rand(`cw${i}-${rr}`) > 0.35 ? 0.85 : 0.2} />
            ))}
          </g>
        ))}
        {phones.map((p, k) =>
          p > 0.01 ? (
            <g key={k} transform={`translate(${[-52, 0, 50][k]} ${-178 - (k % 2) * 30}) scale(${p}) rotate(${[-12, 4, 14][k]})`}>
              <rect x={-17} y={-30} width={34} height={60} rx={8} fill="#14103A" />
              <rect x={-13} y={-24} width={26} height={46} rx={5} fill="#7FE0FF" />
              <rect x={-9} y={-19} width={18} height={5} rx={2.5} fill="#FFFFFF" opacity={0.8} />
              <rect x={-9} y={-10} width={12} height={5} rx={2.5} fill="#FFFFFF" opacity={0.6} />
            </g>
          ) : null,
        )}
      </OnSurface>
    </g>
  );
};
function arc(d0: number, d1: number, lift: number) {
  const a = surf(d0, lift);
  const b = surf(d1, lift);
  const R = PLANET.r + lift;
  return `M ${a.x} ${a.y} A ${R} ${R} 0 0 1 ${b.x} ${b.y}`;
}

/** cables from each source to the socket, drawn on by `draw` 0..1, with power flowing when `flow` > 0 */
export const Cables: React.FC<{ draw: number[]; flow: number; frame: number }> = ({ draw, flow, frame }) => (
  <g>
    {(["plant", "road", "city"] as const).map((k, i) => {
      const a = srcTop(k);
      const b = { x: [-34, 0, 34][i], y: SOCKET_Y };
      const c = { x: a.x * 0.55 + b.x * 0.45 + [-90, 0, 90][i], y: (a.y + b.y) / 2 - 30 };
      const d = `M ${a.x} ${a.y} Q ${c.x} ${c.y} ${b.x} ${b.y}`;
      const len = 420;
      const p = Math.max(0, Math.min(1, draw[i]));
      if (p <= 0) return null;
      return (
        <g key={k}>
          <path d={d} stroke="#1A1248" strokeWidth={16} fill="none" strokeLinecap="round" strokeDasharray={`${len * p} ${len}`} />
          <path d={d} stroke="#FFB21E" strokeWidth={8} fill="none" strokeLinecap="round" strokeDasharray={`${len * p} ${len}`} />
          {flow > 0 ? (
            <path d={d} stroke="#FFF3B0" strokeWidth={9} fill="none" strokeLinecap="round" strokeDasharray="10 34" strokeDashoffset={-frame * 3.2} opacity={flow} />
          ) : null}
        </g>
      );
    })}
  </g>
);

/** a light bulb at (x,y) (glass centre), `lit` 0..1, `detail` false = the simple board version */
export const Bulb: React.FC<{ x: number; y: number; r: number; lit: number; pop?: number; frame: number; detail?: boolean }> = ({ x, y, r, lit, pop = 1, frame, detail = true }) => {
  if (pop <= 0.01) return null;
  const glass = mix("#2A2160", "#FFE9A6", lit);
  const rim = mix("#5A4BB0", "#FFF6D8", lit);
  return (
    <g transform={`translate(${x} ${y}) scale(${pop}) translate(${-x} ${-y})`}>
      {lit > 0.02 ? <circle cx={x} cy={y} r={r * (2.2 + 0.08 * Math.sin(frame / 9))} fill={`url(#${detail ? "bl-halo" : "bl-halo-s"})`} opacity={lit} /> : null}
      {/* neck + screw socket */}
      <path d={`M ${x - r * 0.42} ${y + r * 0.82} L ${x - r * 0.3} ${y + r * 1.22} L ${x + r * 0.3} ${y + r * 1.22} L ${x + r * 0.42} ${y + r * 0.82} Z`} fill={glass} opacity={0.95} />
      {[0, 1, 2].map((k) => (
        <rect key={k} x={x - r * 0.33} y={y + r * (1.2 + k * 0.13)} width={r * 0.66} height={r * 0.11} rx={r * 0.05} fill={k % 2 ? "#8A7BE0" : "#B9B2E6"} />
      ))}
      <rect x={x - r * 0.2} y={y + r * 1.58} width={r * 0.4} height={r * 0.12} rx={r * 0.06} fill="#5A4BB0" />
      {/* glass */}
      <circle cx={x} cy={y} r={r} fill={glass} />
      <circle cx={x + r * 0.12} cy={y + r * 0.1} r={r * 0.86} fill={mix("#1E1650", "#FFC75A", lit)} opacity={0.5} />
      <circle cx={x} cy={y} r={r} fill="none" stroke={rim} strokeWidth={r * 0.06} opacity={0.6} />
      <path d={`M ${x - r * 0.62} ${y - r * 0.38} A ${r * 0.72} ${r * 0.72} 0 0 1 ${x - r * 0.18} ${y - r * 0.7}`} stroke="#FFFFFF" strokeWidth={r * 0.09} strokeLinecap="round" fill="none" opacity={0.35 + 0.3 * lit} />
      {detail ? (
        <path
          d={`M ${x - r * 0.28} ${y + r * 0.82} L ${x - r * 0.22} ${y + r * 0.05} L ${x - r * 0.12} ${y - r * 0.12} L ${x - r * 0.04} ${y + r * 0.05} L ${x + r * 0.04} ${y - r * 0.12} L ${x + r * 0.12} ${y + r * 0.05} L ${x + r * 0.22} ${y - r * 0.12} L ${x + r * 0.28} ${y + r * 0.82}`}
          stroke={mix("#8A7BE0", "#FFFFFF", lit)}
          strokeWidth={r * 0.045}
          fill="none"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      ) : null}
    </g>
  );
};

export const BulbDefs: React.FC = () => (
  <defs>
    <radialGradient id="bl-halo">
      <stop offset="0" stopColor="#FFE9A6" stopOpacity="0.85" />
      <stop offset="0.35" stopColor="#FFB45A" stopOpacity="0.35" />
      <stop offset="1" stopColor="#FF9A3A" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="bl-halo-s">
      <stop offset="0" stopColor="#FFE9A6" stopOpacity="0.6" />
      <stop offset="0.4" stopColor="#FFB45A" stopOpacity="0.2" />
      <stop offset="1" stopColor="#FF9A3A" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="s2-body" cx="0.42" cy="0.4" r="0.62">
      <stop offset="0" stopColor="#FFFBEA" />
      <stop offset="0.35" stopColor="#FFE36A" />
      <stop offset="1" stopColor="#FF9A2A" />
    </radialGradient>
    <radialGradient id="s2-body-red" cx="0.42" cy="0.4" r="0.62">
      <stop offset="0" stopColor="#FFB27A" />
      <stop offset="0.5" stopColor="#FF6A3A" />
      <stop offset="1" stopColor="#C2281E" />
    </radialGradient>
    <radialGradient id="s2-corona">
      <stop offset="0.45" stopColor="#FFB45A" stopOpacity="0.5" />
      <stop offset="1" stopColor="#FF9A3A" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="s2-corona-red">
      <stop offset="0.45" stopColor="#FF5A3A" stopOpacity="0.5" />
      <stop offset="1" stopColor="#E3164E" stopOpacity="0" />
    </radialGradient>
  </defs>
);

/** the board's plate + header (world units) */
export const BoardPlate: React.FC<{ o: number; header: number }> = ({ o, header }) => {
  const { x0, y0, w, h } = BOARD;
  const pad = 380;
  return (
    <g opacity={o}>
      <rect x={x0 - pad} y={y0 - pad} width={w + pad * 2} height={h + pad * 2} rx={1200} fill="#120C34" />
      <rect x={x0 - pad} y={y0 - pad} width={w + pad * 2} height={h + pad * 2} rx={1200} fill="none" stroke="#3A2E80" strokeWidth={160} />
      <rect x={x0 - pad + 400} y={y0 - pad + 120} width={w + pad * 2 - 800} height={200} rx={100} fill="#3A2E80" opacity={0.5} />
      {header > 0.01 ? (
        <g transform={`translate(${x0 + w / 2} ${y0 - pad - 1100}) scale(${header})`}>
          <rect x={-5200} y={-1500} width={10400} height={2300} rx={1150} fill="#E2368F" />
          <text x={0} y={420} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={1700} letterSpacing="120" fill="#FFF3F8">
            TYPE I
          </text>
        </g>
      ) : null}
    </g>
  );
};

/** the Type II star (world units). `red` 0..1 cools it into a red dwarf; `ring` draws the to-be-built swarm */
export const TypeIIStar: React.FC<{ rise: number; red: number; ring: number; frame: number }> = ({ rise, red, ring, frame }) => {
  if (rise <= 0.01) return null;
  const { x, y, r } = STAR2;
  const R = r * rise;
  return (
    <g>
      <circle cx={x} cy={y} r={R * 1.6} fill="url(#s2-corona)" opacity={1 - red} />
      <circle cx={x} cy={y} r={R * 1.6} fill="url(#s2-corona-red)" opacity={red} />
      <circle cx={x} cy={y} r={R} fill="url(#s2-body)" />
      <circle cx={x} cy={y} r={R} fill="url(#s2-body-red)" opacity={red} />
      {Array.from({ length: 9 }, (_, i) => {
        const a = rand(`s2a${i}`, 0, Math.PI * 2) + frame * 0.003;
        const d = rand(`s2d${i}`, 0.1, 0.72) * R;
        return <circle key={i} cx={x + Math.cos(a) * d} cy={y + Math.sin(a) * d} r={R * rand(`s2s${i}`, 0.06, 0.13)} fill={mix("#FFF6C8", "#FF9A6A", red)} opacity={0.3} />;
      })}
      <circle cx={x} cy={y} r={R * 0.97} fill="none" stroke={mix("#FFF6C8", "#FFB27A", red)} strokeWidth={R * 0.04} opacity={0.6} strokeDasharray={`${R * 1.4} ${R * 9}`} strokeDashoffset={R * 2.4} strokeLinecap="round" />
      {ring > 0.01 ? (
        <g opacity={Math.min(1, ring * 1.5)}>
          {Array.from({ length: 28 }, (_, i) => {
            const p = Math.max(0, Math.min(1, ring * 32 - i));
            if (p <= 0) return null;
            const a = (i / 28) * Math.PI * 2 - Math.PI / 2;
            const rr = r * 1.28;
            const cx = x + Math.cos(a) * rr;
            const cy = y + Math.sin(a) * rr;
            return (
              <rect key={i} x={cx - r * 0.07} y={cy - r * 0.045} width={r * 0.14} height={r * 0.09} rx={r * 0.02} fill="none" stroke={rgba("#FFE36A", 0.8)} strokeWidth={r * 0.012} strokeDasharray={`${r * 0.03} ${r * 0.02}`} transform={`rotate(${(a * 180) / Math.PI + 90} ${cx} ${cy}) scale(1)`} opacity={p} />
            );
          })}
        </g>
      ) : null}
    </g>
  );
};
