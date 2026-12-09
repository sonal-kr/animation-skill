/**
 * Part 7 · the small rocky planet close to her red star ("the forge"), the survey HUD (reticle, lock),
 * and the exploded-view plan that lifts off it on "you take it apart".
 * All shapes are plain SVG <g> groups in world coordinates (the caller supplies the camera transform).
 */
import React from "react";
import { rand, rgba, shade, light } from "../../../components/hybrid-kit";

type P = { x: number; y: number };

/** hot rocky planet: day side toward `lightFrom` (orange, cratered), night side dark with glowing lava cracks */
export const ForgePlanet: React.FC<{ x: number; y: number; r: number; lightFrom: P; frame: number; id?: string; dim?: number }> = ({ x, y, r, lightFrom, frame, id = "fp", dim = 1 }) => {
  const ang = Math.atan2(lightFrom.y - y, lightFrom.x - x);
  const lx = Math.cos(ang);
  const ly = Math.sin(ang);
  const base = "#B8582E";
  return (
    <g opacity={dim}>
      <defs>
        <radialGradient id={`${id}-g`} cx={`${50 + lx * 30}%`} cy={`${50 + ly * 30}%`} r="78%">
          <stop offset="0" stopColor="#FFB27A" />
          <stop offset="0.35" stopColor={light(base, 0.06)} />
          <stop offset="0.75" stopColor={shade(base, 0.28)} />
          <stop offset="1" stopColor="#2A0E30" />
        </radialGradient>
        <clipPath id={`${id}-c`}>
          <circle cx={x} cy={y} r={r} />
        </clipPath>
      </defs>
      <circle cx={x} cy={y} r={r * 1.08} fill={rgba("#FF8A5A", 0.22)} />
      <circle cx={x} cy={y} r={r} fill={`url(#${id}-g)`} />
      <g clipPath={`url(#${id}-c)`}>
        {Array.from({ length: 9 }, (_, i) => {
          const cx = x + rand(`${id}-cx${i}`, -0.75, 0.75) * r;
          const cy = y + rand(`${id}-cy${i}`, -0.75, 0.75) * r;
          const cr = r * rand(`${id}-cr${i}`, 0.07, 0.17);
          return (
            <g key={i}>
              <circle cx={cx} cy={cy} r={cr} fill={shade(base, 0.2)} opacity={0.55} />
              <circle cx={cx + lx * cr * 0.25} cy={cy + ly * cr * 0.25} r={cr * 0.7} fill={light(base, 0.05)} opacity={0.35} />
            </g>
          );
        })}
        {/* lava cracks glow on the night side */}
        {Array.from({ length: 5 }, (_, i) => {
          const a0 = ang + Math.PI + rand(`${id}-la${i}`, -0.9, 0.9);
          const d0 = r * rand(`${id}-ld${i}`, 0.2, 0.8);
          const sx = x + Math.cos(a0) * d0;
          const sy = y + Math.sin(a0) * d0;
          const pts = Array.from({ length: 4 }, (_, k) => `${sx + rand(`${id}-lx${i}${k}`, -0.25, 0.25) * r * (k + 1) * 0.5},${sy + rand(`${id}-ly${i}${k}`, -0.25, 0.25) * r * (k + 1) * 0.5}`);
          return <polyline key={i} points={`${sx},${sy} ${pts.join(" ")}`} fill="none" stroke="#FF7A2A" strokeWidth={Math.min(r * 0.03, 3)} strokeLinecap="round" strokeLinejoin="round" opacity={0.35 + 0.25 * Math.sin(frame / 14 + i)} />;
        })}
      </g>
      <circle cx={x} cy={y} r={r * 0.97} fill="none" stroke="#FFD09A" strokeWidth={r * 0.05} opacity={0.55} strokeDasharray={`${r * 1.5} ${r * 9}`} strokeDashoffset={-((ang + Math.PI * 0.75) * r)} strokeLinecap="round" />
    </g>
  );
};

/** the engineer's exploded-view plan of the planet: teal line art with layer fills; `cut` 0..1 draws the cut
 * lines, `apart` 0..~1 moves the six wedges outward around the iron core */
export const ExplodedPlan: React.FC<{ x: number; y: number; r: number; o: number; cut: number; apart: number; frame: number }> = ({ x, y, r, o, cut, apart, frame }) => {
  if (o <= 0.01) return null;
  const N = 6;
  const layers = [
    { k: 1.0, c: "#A8452A" },
    { k: 0.86, c: "#E8682A" },
    { k: 0.62, c: "#FFA62A" },
  ];
  const core = r * 0.34;
  const wedge = (i: number) => {
    const a0 = (i / N) * Math.PI * 2 - Math.PI / 2 + 0.25;
    const a1 = ((i + 1) / N) * Math.PI * 2 - Math.PI / 2 + 0.25;
    const am = (a0 + a1) / 2;
    const d = apart * r * (0.95 + 0.1 * rand(`ep-d${i}`)) ;
    const dx = Math.cos(am) * d;
    const dy = Math.sin(am) * d;
    const rot = apart * rand(`ep-r${i}`, -9, 9);
    const arc = (rr: number) => `M ${x + Math.cos(a0) * core} ${y + Math.sin(a0) * core} L ${x + Math.cos(a0) * rr} ${y + Math.sin(a0) * rr} A ${rr} ${rr} 0 0 1 ${x + Math.cos(a1) * rr} ${y + Math.sin(a1) * rr} L ${x + Math.cos(a1) * core} ${y + Math.sin(a1) * core} A ${core} ${core} 0 0 0 ${x + Math.cos(a0) * core} ${y + Math.sin(a0) * core} Z`;
    return (
      <g key={i} transform={`translate(${dx} ${dy}) rotate(${rot} ${x + Math.cos(am) * r * 0.6} ${y + Math.sin(am) * r * 0.6})`}>
        {layers.map((l, j) => (
          <path key={j} d={arc(r * l.k)} fill={rgba(l.c, 0.55 + 0.35 * apart)} />
        ))}
        <path d={arc(r)} fill="none" stroke="#7FF5EA" strokeWidth={r * 0.025} strokeLinejoin="round" />
      </g>
    );
  };
  // cut lines: six spokes + an equator ellipse, drawn progressively
  const L = r * 1.25;
  return (
    <g opacity={o}>
      {Array.from({ length: N }, (_, i) => wedge(i))}
      <circle cx={x} cy={y} r={core} fill="#FFE36A" />
      <circle cx={x - core * 0.3} cy={y - core * 0.3} r={core * 0.35} fill="#FFF6C8" opacity={0.7} />
      <circle cx={x} cy={y} r={core * (1.25 + 0.08 * Math.sin(frame / 8))} fill="none" stroke={rgba("#FFE36A", 0.5)} strokeWidth={r * 0.02} />
      {Array.from({ length: N }, (_, i) => {
        const a = (i / N) * Math.PI * 2 - Math.PI / 2 + 0.25;
        const len = L * 2;
        return (
          <line
            key={`c${i}`}
            x1={x - Math.cos(a) * L * 0.1}
            y1={y - Math.sin(a) * L * 0.1}
            x2={x + Math.cos(a) * L}
            y2={y + Math.sin(a) * L}
            stroke="#7FF5EA"
            strokeWidth={r * 0.022}
            strokeDasharray={`${r * 0.08} ${r * 0.06}`}
            strokeDashoffset={-frame * r * 0.01}
            opacity={(1 - apart * 0.8) * Math.min(1, cut * 1.5)}
            pathLength={len}
          />
        );
      })}
      <circle cx={x} cy={y} r={r * 1.04} fill="none" stroke="#7FF5EA" strokeWidth={r * 0.03} strokeDasharray={`${Math.PI * 2 * r * 1.04 * cut} ${Math.PI * 2 * r * 1.04}`} opacity={1 - apart * 0.7} transform={`rotate(-90 ${x} ${y})`} />
    </g>
  );
};

/** survey reticle (screen space): four corner brackets around a box; `lock` 0..1 tightens + turns gold */
export const Reticle: React.FC<{ x: number; y: number; size: number; o: number; lock: number; frame: number }> = ({ x, y, size, o, lock, frame }) => {
  if (o <= 0.01) return null;
  const s = size * (1 + 0.04 * Math.sin(frame / 6) * (1 - lock));
  const c = lock > 0.5 ? "#FFE36A" : "#2FD5C8";
  const arm = s * 0.32;
  const corner = (sx: number, sy: number) => `M ${x + sx * s} ${y + sy * s - sy * arm} L ${x + sx * s} ${y + sy * s} L ${x + sx * s - sx * arm} ${y + sy * s}`;
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: o }}>
      {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy], i) => (
        <path key={i} d={corner(sx, sy)} fill="none" stroke={c} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
      ))}
      <line x1={x - 14} y1={y} x2={x + 14} y2={y} stroke={c} strokeWidth={3} opacity={0.6} />
      <line x1={x} y1={y - 14} x2={x} y2={y + 14} stroke={c} strokeWidth={3} opacity={0.6} />
      {lock > 0.02 ? <circle cx={x} cy={y} r={s * (1.1 + lock * 0.6)} fill="none" stroke="#FFE36A" strokeWidth={5} opacity={(1 - lock) * 0.9} /> : null}
    </svg>
  );
};

/** seven gold mirrors (Part 1's) on one orbit around the star, back half / front half split by `front` */
export const MirrorOrbit: React.FC<{ c: P; rx: number; flatten: number; frame: number; front: boolean; n?: number; size?: number }> = ({ c, rx, flatten, frame, front, n = 7, size = 9 }) => (
  <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    {Array.from({ length: n }, (_, k) => {
      const a = (k / n) * Math.PI * 2 + frame * 0.002;
      const isFront = Math.sin(a) > 0;
      if (isFront !== front) return null;
      const x = c.x + Math.cos(a) * rx;
      const y = c.y + Math.sin(a) * rx * flatten;
      const s = size * (isFront ? 1 : 0.75);
      return (
        <g key={k} transform={`translate(${x} ${y}) rotate(${-14 + 10 * Math.sin(a)})`}>
          <path d={`M 0 ${-s} L ${s * 1.35} 0 L 0 ${s} L ${-s * 1.35} 0 Z`} fill={isFront ? "#FFE36A" : "#C9902A"} />
          <path d={`M 0 ${-s} L ${s * 1.35} 0 L 0 0 Z`} fill="#FFF6C8" opacity={0.65} />
        </g>
      );
    })}
  </svg>
);
