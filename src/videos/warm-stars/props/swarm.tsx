/**
 * Part 4 · S11 — a sun-like star and the swarm of collectors that surrounds it (2.5D: tilted orbit
 * rings, back half drawn behind the star, front half in front). Collectors share Part 1's mirror
 * language (thin gold panels). Everything also has a "heat" twin drawn in grey for the ONE thermal
 * filter from Part 3, so the infrared glow uses the same colour code as the rest of the video.
 */
import React from "react";
import { rand } from "../../../components/hybrid-kit";
import { g } from "./thermal";

export const SUN = { x: 960, y: 540, r: 104 };
export const RINGS = [
  { r: 196, flat: 0.34, tilt: -18, n: 26, w: 0.006 },
  { r: 232, flat: 0.62, tilt: 24, n: 30, w: -0.005 },
  { r: 266, flat: 0.2, tilt: 6, n: 34, w: 0.0045 },
  { r: 300, flat: 0.84, tilt: -40, n: 36, w: -0.004 },
  { r: 334, flat: 0.46, tilt: 52, n: 40, w: 0.0035 },
  { r: 366, flat: 0.28, tilt: -66, n: 42, w: -0.003 },
  { r: 398, flat: 0.7, tilt: 78, n: 46, w: 0.0028 },
];
const SVG: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };

export type Collector = { ring: number; k: number; x: number; y: number; front: boolean; s: number; rot: number; face: number; ox: number; oy: number };

/** All collector positions at `frame`. `arrive(ring,k)` 0..1.08 = fly-in progress. `wob` = slow orbit-view drift. */
export function collectors(frame: number, arrive: (ring: number, k: number) => number, wob: number): Collector[] {
  const out: Collector[] = [];
  RINGS.forEach((R, ri) => {
    const flat = Math.max(0.1, Math.min(0.95, R.flat + 0.06 * Math.sin(wob + ri)));
    const tilt = (R.tilt * Math.PI) / 180;
    const ct = Math.cos(tilt);
    const st = Math.sin(tilt);
    const th0 = rand(`ring-${ri}`, 0, Math.PI * 2);
    for (let k = 0; k < R.n; k++) {
      const th = th0 + (k / R.n) * Math.PI * 2 + R.w * frame;
      const lx = Math.cos(th) * R.r;
      const ly = Math.sin(th) * R.r * flat;
      const tx = lx * ct - ly * st;
      const ty = lx * st + ly * ct;
      // tangent for panel orientation
      const dx = -Math.sin(th) * R.r;
      const dy = Math.cos(th) * R.r * flat;
      const rot = (Math.atan2(dx * st + dy * ct, dx * ct - dy * st) * 180) / Math.PI;
      const depth = Math.sin(th) * Math.sqrt(1 - flat * flat);
      const p = arrive(ri, k);
      const far = 2.7 - 0.25 * Math.sin(k * 2.3);
      const m = far + (1 - far) * p;
      out.push({
        ring: ri,
        k,
        x: SUN.x + tx * m,
        y: SUN.y + ty * m,
        front: Math.sin(th) > 0,
        s: (1 + 0.2 * depth) * (0.7 + 0.3 * Math.min(1, p)),
        rot,
        face: Math.abs(Math.cos(th)) * 0.45 + 0.55,
        ox: tx / R.r,
        oy: ty / R.r,
      });
    }
  });
  return out;
}

/** One collector panel. `lit` 0..1 = catching light, `heat` = draw as grey temperature instead. */
export const Panel: React.FC<{ c: Collector; lit: number; o: number; heat?: number }> = ({ c, lit, o, heat }) => {
  const w = 26 * c.s;
  const h = 13 * c.s * c.face;
  if (heat !== undefined) {
    return <rect x={c.x - w / 2} y={c.y - h / 2} width={w} height={Math.max(4, h)} rx={h / 2} fill={g(heat)} opacity={o} transform={`rotate(${c.rot} ${c.x} ${c.y})`} />;
  }
  // back half: we see the face that looks at the star (bright); front half: we see its back (dim, rim-lit)
  const faceCol = c.front ? (lit > 0.5 ? "#C98A2A" : "#8A5A2A") : lit > 0.5 ? "#FFE27A" : "#E8B84A";
  const hi = c.front ? "#FFC75A" : "#FFF6C8";
  return (
    <g transform={`rotate(${c.rot} ${c.x} ${c.y})`} opacity={o}>
      <rect x={c.x - w / 2} y={c.y - h / 2} width={w} height={Math.max(3, h)} rx={Math.min(5, h / 2)} fill={faceCol} />
      <rect x={c.x - w / 2} y={c.y - h / 2} width={w} height={Math.max(1.5, h * 0.3)} rx={Math.min(3, h / 4)} fill={hi} opacity={0.55 + 0.45 * lit} />
      <rect x={c.x - 1.5 * c.s} y={c.y - h / 2} width={3 * c.s} height={Math.max(3, h)} fill="#6A3A12" opacity={0.5} />
    </g>
  );
};

/** The star in visible light. `vis` 0..1 brightness (dims as the swarm captures it). */
export const SunStar: React.FC<{ frame: number; vis: number }> = ({ frame, vis }) => (
  <svg width={1920} height={1080} style={SVG}>
    <defs>
      <radialGradient id="sun-body" cx="0.42" cy="0.4" r="0.7">
        <stop offset="0" stopColor="#FFFBEA" />
        <stop offset="0.45" stopColor="#FFE07A" />
        <stop offset="0.85" stopColor="#FFB03A" />
        <stop offset="1" stopColor="#F07A2A" />
      </radialGradient>
      <radialGradient id="sun-corona">
        <stop offset="0.3" stopColor="#FFD25A" stopOpacity={0.55} />
        <stop offset="0.6" stopColor="#FF9A3A" stopOpacity={0.16} />
        <stop offset="1" stopColor="#FF9A3A" stopOpacity={0} />
      </radialGradient>
      <clipPath id="sun-clip">
        <circle cx={SUN.x} cy={SUN.y} r={SUN.r} />
      </clipPath>
    </defs>
    <circle cx={SUN.x} cy={SUN.y} r={SUN.r * (2.6 + 0.08 * Math.sin(frame / 20))} fill="url(#sun-corona)" opacity={0.35 + 0.65 * vis} />
    <circle cx={SUN.x} cy={SUN.y} r={SUN.r} fill="url(#sun-body)" />
    <g clipPath="url(#sun-clip)">
      {Array.from({ length: 22 }, (_, i) => {
        const a = rand(`gr-a${i}`, 0, Math.PI * 2) + frame / (300 + i * 7);
        const d = Math.sqrt(rand(`gr-d${i}`, 0.02, 0.9)) * SUN.r;
        return <circle key={i} cx={SUN.x + Math.cos(a) * d} cy={SUN.y + Math.sin(a) * d * 0.95} r={rand(`gr-r${i}`, 6, 16)} fill="#FFF6D0" opacity={0.25 + 0.15 * Math.sin(frame / 13 + i)} />;
      })}
      <circle cx={SUN.x + SUN.r * 0.5} cy={SUN.y + SUN.r * 0.55} r={SUN.r * 0.95} fill="#C9501A" opacity={0.25} />
    </g>
    {/* dimming: a cool veil as less light escapes */}
    <circle cx={SUN.x} cy={SUN.y} r={SUN.r} fill="#3A1A30" opacity={0.55 * (1 - vis)} />
  </svg>
);

/** Light spokes from the star to the rings while the swarm catches it. */
export const Spokes: React.FC<{ frame: number; o: number }> = ({ frame, o }) => (
  <svg width={1920} height={1080} style={SVG}>
    <defs>
      <linearGradient id="spoke" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#FFF3B0" stopOpacity={0.7} />
        <stop offset="1" stopColor="#FFC75A" stopOpacity={0} />
      </linearGradient>
    </defs>
    {Array.from({ length: 18 }, (_, i) => {
      const a = (i / 18) * 360 + frame * 0.15;
      const len = 300 + 80 * Math.sin(i * 1.9);
      return <rect key={i} x={SUN.x + SUN.r} y={SUN.y - 3} width={len} height={6} rx={3} fill="url(#spoke)" opacity={o * (0.5 + 0.5 * Math.sin(frame / 6 + i))} transform={`rotate(${a} ${SUN.x} ${SUN.y})`} />;
    })}
  </svg>
);

/** The infrared twin of the whole swarm: grey = temperature (filtered by the scene). */
export const SwarmHeat: React.FC<{ cs: Collector[]; glow: number; pulse: number }> = ({ cs, glow, pulse }) => (
  <svg width={1920} height={1080} style={SVG}>
    <defs>
      <radialGradient id="sw-halo">
        <stop offset="0" stopColor={g(0.66 + 0.1 * pulse)} />
        <stop offset="0.55" stopColor={g(0.5 + 0.12 * glow + 0.1 * pulse)} />
        <stop offset="0.8" stopColor={g(0.22 + 0.1 * glow)} />
        <stop offset="1" stopColor={g(0.04)} />
      </radialGradient>
    </defs>
    <rect x={-400} y={-400} width={2720} height={1880} fill={g(0.03)} />
    <circle cx={SUN.x} cy={SUN.y} r={520 * (1 + 0.04 * pulse)} fill="url(#sw-halo)" />
    {cs.filter((c) => !c.front).map((c, i) => (
      <Panel key={`b${i}`} c={c} lit={1} o={1} heat={0.74 + 0.08 * glow} />
    ))}
    <circle cx={SUN.x} cy={SUN.y} r={SUN.r} fill={g(0.6)} />
    {cs.filter((c) => c.front).map((c, i) => (
      <Panel key={`f${i}`} c={c} lit={1} o={1} heat={0.8 + 0.12 * glow + 0.06 * pulse} />
    ))}
  </svg>
);

/** Warm wisps leaving the collectors outward ("has to come back out"). */
export const Wisps: React.FC<{ cs: Collector[]; frame: number; o: number }> = ({ cs, frame, o }) => (
  <svg width={1920} height={1080} style={SVG}>
    {cs.map((c, i) => {
      if (i % 3 !== 0) return null;
      const t = ((frame + i * 7) % 54) / 54;
      const d = 18 + 90 * t;
      const x = c.x + c.ox * d;
      const y = c.y + c.oy * d;
      return <path key={i} d={`M ${x} ${y} q ${c.oy * 8} ${-c.ox * 8} ${c.ox * 16} ${c.oy * 16}`} stroke="#FF9A3A" strokeWidth={5} strokeLinecap="round" fill="none" opacity={o * Math.sin(t * Math.PI) * 0.75} />;
    })}
  </svg>
);
