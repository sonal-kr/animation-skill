/**
 * Her lab window as the alien engineer's window (S19 →): a dusky crimson sky over a skyline of domes and
 * spires, the dim red star of Part 1 low in the sky, her first few gold mirrors on an orbit around it, and
 * (on "billions more") the dotted outlines of the swarm still to build.
 * Background-layer coords: the same window rect as LabWall (x 1150, y 150, 400 × 420).
 */
import React from "react";
import { rand, rgba } from "../../../components/hybrid-kit";

export const AWIN = { x: 1150, y: 150, w: 400, h: 420, rx: 28 };
export const RED_STAR = { x: 1250, y: 452, r: 52 };
const ORBITS = [
  { rx: 118, ry: 34, tilt: -14, n: 7 },
  { rx: 150, ry: 46, tilt: -14, n: 0 },
  { rx: 186, ry: 58, tilt: -12, n: 0 },
  { rx: 96, ry: 26, tilt: -16, n: 0 },
];
const at = (o: (typeof ORBITS)[number], a: number) => {
  const t = (o.tilt * Math.PI) / 180;
  const x = Math.cos(a) * o.rx;
  const y = Math.sin(a) * o.ry;
  return { x: RED_STAR.x + x * Math.cos(t) - y * Math.sin(t), y: RED_STAR.y + x * Math.sin(t) + y * Math.cos(t), front: Math.sin(a) > 0 };
};

/** wider orbits that only fill in once the swarm is built (Part 8: "covers a big piece of the sky") */
const BIG = [
  { rx: 232, ry: 84, tilt: -10, n: 52 },
  { rx: 282, ry: 118, tilt: -7, n: 60 },
  { rx: 210, ry: 150, tilt: -22, n: 46 },
];

/**
 * `glints` 0..1 cascade (mirrors catch the light), `ghosts` 0..1 cascade (swarm still to build).
 * Part 8: `built` 0..1 cascade turns the outlines (and wider orbits) into solid gold mirrors; `bright` 0..1
 * warms the sky and lights every window of the skyline.
 */
export const AlienWindow: React.FC<{ frame: number; glints: number; ghosts: number; built?: number; bright?: number }> = ({ frame, glints, ghosts, built = 0, bright = 0 }) => {
  const { x, y, w, h, rx } = AWIN;
  const mirrors = Array.from({ length: ORBITS[0].n }, (_, k) => {
    const a = (k / ORBITS[0].n) * Math.PI * 2 + frame * 0.0035;
    return { k, ...at(ORBITS[0], a), a };
  });
  const ghostSlots = ORBITS.flatMap((o, oi) =>
    Array.from({ length: [26, 34, 42, 20][oi] }, (_, k) => {
      const a = (k / [26, 34, 42, 20][oi]) * Math.PI * 2 + frame * 0.0035 * (1 + oi * 0.1) + oi;
      return { key: `${oi}-${k}`, i: oi * 50 + k, ...at(o, a) };
    }),
  );
  const bigSlots = built > 0 ? BIG.flatMap((o, oi) =>
    Array.from({ length: o.n }, (_, k) => {
      const a = (k / o.n) * Math.PI * 2 + frame * 0.0028 * (1 + oi * 0.15) + oi * 2;
      return { key: `b${oi}-${k}`, i: 300 + oi * 80 + k, ...at({ ...o, n: 0 }, a) };
    }),
  ) : [];
  const solid = (g: (typeof ghostSlots)[number]) => {
    const p = Math.max(0, Math.min(1, built * 1.6 - rand(`gb-${g.key}`) * 0.6));
    if (p <= 0) return null;
    const s = (g.front ? 0.8 : 0.62) * Math.min(1.1, p * 1.25);
    return (
      <g key={`s${g.key}`} transform={`translate(${g.x} ${g.y}) rotate(-14) scale(${s})`}>
        <path d="M 0 -9 L 12 0 L 0 9 L -12 0 Z" fill={g.front ? "#E8B84A" : "#B8862A"} />
        <path d="M 0 -9 L 12 0 L 0 0 Z" fill="#FFF6C8" opacity={0.55} />
      </g>
    );
  };
  const ghost = (g: (typeof ghostSlots)[number]) => {
    const p = Math.max(0, Math.min(1, ghosts * 1.6 - rand(`gs-${g.key}`) * 0.6)) * (1 - Math.max(0, Math.min(1, built * 1.6 - rand(`gb-${g.key}`) * 0.6)));
    if (p <= 0) return null;
    return <rect key={g.key} x={g.x - 7} y={g.y - 4.5} width={14} height={9} rx={2} fill="none" stroke={rgba("#FFE36A", 0.75)} strokeWidth={1.6} strokeDasharray="3 2" opacity={p * (g.front ? 0.9 : 0.5)} transform={`scale(1) rotate(-14 ${g.x} ${g.y})`} />;
  };
  const mirror = (m: (typeof mirrors)[number]) => {
    const g = Math.max(0, Math.min(1, glints * 9 - m.k));
    const flash = g > 0 ? Math.sin(Math.min(1, g) * Math.PI) : 0;
    const s = m.front ? 1 : 0.8;
    return (
      <g key={m.k} transform={`translate(${m.x} ${m.y}) rotate(${-14 + 8 * Math.sin(m.a)}) scale(${s})`}>
        {flash > 0.02 ? <circle cx={0} cy={0} r={22 * flash + 6} fill={rgba("#FFF3B0", 0.5 * flash)} /> : null}
        <path d="M 0 -9 L 12 0 L 0 9 L -12 0 Z" fill={m.front ? "#FFE36A" : "#C9902A"} />
        <path d="M 0 -9 L 12 0 L 0 0 Z" fill="#FFF6C8" opacity={0.6 + 0.4 * flash} />
        {flash > 0.02 ? <path d={`M -22 0 L 22 0 M 0 -22 L 0 22`} stroke="#FFFBEA" strokeWidth={2.2} strokeLinecap="round" opacity={flash} /> : null}
      </g>
    );
  };
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <defs>
        <clipPath id="aw-clip">
          <rect x={x} y={y} width={w} height={h} rx={rx} />
        </clipPath>
        <linearGradient id="aw-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1E0A34" />
          <stop offset="0.55" stopColor="#4A1240" />
          <stop offset="1" stopColor="#8A2A44" />
        </linearGradient>
        <radialGradient id="aw-glow">
          <stop offset="0" stopColor="#FF8A5A" stopOpacity="0.55" />
          <stop offset="0.5" stopColor="#E3164E" stopOpacity="0.18" />
          <stop offset="1" stopColor="#E3164E" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="aw-star" cx="0.42" cy="0.4" r="0.62">
          <stop offset="0" stopColor="#FFB27A" />
          <stop offset="0.5" stopColor="#FF6A3A" />
          <stop offset="1" stopColor="#C2281E" />
        </radialGradient>
      </defs>
      <g clipPath="url(#aw-clip)">
        <rect x={x} y={y} width={w} height={h} fill="url(#aw-sky)" />
        {Array.from({ length: 26 }, (_, i) => (
          <circle key={i} cx={x + rand(`aw-x${i}`, 8, w - 8)} cy={y + rand(`aw-y${i}`, 8, h * 0.5)} r={rand(`aw-r${i}`, 0.8, 2.2)} fill="#FFE9F2" opacity={0.3 + 0.4 * Math.abs(Math.sin(frame / 37 + i))} />
        ))}
        <circle cx={RED_STAR.x} cy={RED_STAR.y} r={RED_STAR.r * 3.2} fill="url(#aw-glow)" />
        {bright > 0.01 ? <rect x={x} y={y} width={w} height={h} fill="#FF8A5A" opacity={0.22 * bright} /> : null}
        {ghostSlots.filter((g) => !g.front).map(ghost)}
        {ghostSlots.filter((g) => !g.front).map(solid)}
        {bigSlots.filter((g) => !g.front).map(solid)}
        {mirrors.filter((m) => !m.front).map(mirror)}
        <circle cx={RED_STAR.x} cy={RED_STAR.y} r={RED_STAR.r * (1 + 0.02 * Math.sin(frame / 25))} fill="url(#aw-star)" />
        <circle cx={RED_STAR.x} cy={RED_STAR.y} r={RED_STAR.r * 0.96} fill="none" stroke="#FFB27A" strokeWidth={3.5} opacity={0.6} strokeDasharray={`${RED_STAR.r * 1.4} ${RED_STAR.r * 9}`} strokeDashoffset={RED_STAR.r * 2.4} strokeLinecap="round" />
        {ghostSlots.filter((g) => g.front).map(ghost)}
        {ghostSlots.filter((g) => g.front).map(solid)}
        {bigSlots.filter((g) => g.front).map(solid)}
        {mirrors.filter((m) => m.front).map(mirror)}
        {/* skyline: domes + spires with teal windows */}
        {Array.from({ length: 9 }, (_, i) => {
          const bx = x - 20 + i * 52 + rand(`sk-o${i}`, -8, 8);
          const bh = rand(`sk-h${i}`, 30, 78);
          const dome = i % 3 !== 1;
          const top = y + h - bh;
          return (
            <g key={i}>
              {dome ? (
                <path d={`M ${bx} ${y + h + 10} L ${bx} ${top + 24} A 30 26 0 0 1 ${bx + 60} ${top + 24} L ${bx + 60} ${y + h + 10} Z`} fill={i % 2 ? "#2A0E30" : "#361440"} />
              ) : (
                <path d={`M ${bx + 14} ${y + h + 10} L ${bx + 26} ${top - 50} L ${bx + 38} ${y + h + 10} Z`} fill="#2A0E30" />
              )}
              {Array.from({ length: Math.floor(bh / 28) }, (_, r) => (
                <g key={r}>
                  <circle cx={bx + 30 + (r % 2 ? 10 : -10) * (dome ? 1 : 0.3)} cy={top + 34 + r * 26} r={3.2} fill="#2FD5C8" opacity={rand(`skw${i}-${r}`) > 0.3 ? 0.85 : 0.2} />
                  {bright > 0.01 ? <circle cx={bx + 30 + (r % 2 ? 10 : -10) * (dome ? 1 : 0.3)} cy={top + 34 + r * 26} r={4} fill="#FFC56A" opacity={Math.max(0, Math.min(1, bright * 1.8 - rand(`skb${i}-${r}`) * 0.8))} /> : null}
                </g>
              ))}
            </g>
          );
        })}
      </g>
      {/* mullions redrawn over the new view */}
      <rect x={x + w / 2 - 7} y={y} width={14} height={h} rx={7} fill="#5A4BB0" />
      <rect x={x} y={y + h * 0.46} width={w} height={14} rx={7} fill="#5A4BB0" />
    </svg>
  );
};
