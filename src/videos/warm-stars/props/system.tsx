/**
 * The alien star system's other bodies and infrastructure (2D, 2.5D shaded, deterministic).
 * Works in perspective (flatten < 1, S01) and plan view (flatten = 1, S03).
 * Every colour passes through `ink` so S03 can drain the system into a lavender sketch.
 */
import React from "react";
import { rand, rgba, shade, light } from "../../../components/hybrid-kit";

export type Ink = (c: string) => string;
const id0: Ink = (c) => c;
type P = { x: number; y: number };

export const orbitPos = (c: P, rx: number, flatten: number, ang: number): P => ({ x: c.x + Math.cos(ang) * rx, y: c.y + Math.sin(ang) * rx * flatten });

/** Gas giant with banded clouds, a tilted ring (back half / front half) and two moons. */
export const GasGiant: React.FC<{ x: number; y: number; r: number; frame: number; lightFrom: P; ink?: Ink; id?: string; ringTilt?: number }> = ({
  x, y, r, frame, lightFrom, ink = id0, id = "gg", ringTilt = 0.32,
}) => {
  const bands = ["#F2B38A", "#D9661F", "#FFC72C", "#B3470E", "#F5C9A0", "#D9661F", "#FFE3C8"];
  const lx = Math.sign(lightFrom.x - x) || 1;
  const ringPath = (front: boolean) => {
    const rx = r * 2.05;
    const ry = r * 2.05 * ringTilt;
    return front ? `M ${x - rx} ${y} A ${rx} ${ry} 0 0 0 ${x + rx} ${y}` : `M ${x - rx} ${y} A ${rx} ${ry} 0 0 1 ${x + rx} ${y}`;
  };
  const moon = (k: number) => {
    const a = frame * (0.012 + k * 0.006) + k * 2.4;
    return { x: x + Math.cos(a) * r * (2.8 + k * 0.7), y: y + Math.sin(a) * r * (2.8 + k * 0.7) * 0.3, z: Math.sin(a) };
  };
  const moons = [moon(0), moon(1)];
  const drawMoon = (m: { x: number; y: number }, k: number) => (
    <g key={k}>
      <circle cx={m.x} cy={m.y} r={r * (0.13 + k * 0.05)} fill={ink(k ? "#C9A8FF" : "#E8DFC2")} />
      <circle cx={m.x - lx * r * 0.04} cy={m.y} r={r * (0.13 + k * 0.05)} fill={ink("#1E0C66")} opacity={0.35} />
    </g>
  );
  return (
    <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <defs>
        <clipPath id={`${id}-c`}>
          <circle cx={x} cy={y} r={r} />
        </clipPath>
        <radialGradient id={`${id}-s`} cx={lx > 0 ? "70%" : "30%"} cy="35%" r="80%">
          <stop offset="0.35" stopColor="#13105A" stopOpacity={0} />
          <stop offset="1" stopColor={ink("#13105A")} stopOpacity={0.75} />
        </radialGradient>
      </defs>
      {moons.filter((m) => m.z < 0).map(drawMoon)}
      <path d={ringPath(false)} fill="none" stroke={ink("#E8DFC2")} strokeWidth={r * 0.22} opacity={0.55} />
      <path d={ringPath(false)} fill="none" stroke={ink("#B3470E")} strokeWidth={r * 0.06} opacity={0.6} />
      <circle cx={x} cy={y} r={r} fill={ink(bands[0])} />
      <g clipPath={`url(#${id}-c)`}>
        {bands.map((b, i) => (
          <rect key={i} x={x - r * 1.2} y={y - r + (i * 2 * r) / bands.length + Math.sin(frame * 0.02 + i) * 2} width={r * 2.4} height={(2 * r) / bands.length + 1} fill={ink(b)} />
        ))}
        <ellipse cx={x + r * 0.3 + Math.sin(frame * 0.01) * r * 0.2} cy={y + r * 0.28} rx={r * 0.22} ry={r * 0.12} fill={ink("#E0183C")} opacity={0.8} />
        <circle cx={x} cy={y} r={r} fill={`url(#${id}-s)`} />
      </g>
      <path d={ringPath(true)} fill="none" stroke={ink("#FFE9D6")} strokeWidth={r * 0.22} opacity={0.75} />
      <path d={ringPath(true)} fill="none" stroke={ink("#B3470E")} strokeWidth={r * 0.06} opacity={0.6} />
      {moons.filter((m) => m.z >= 0).map(drawMoon)}
      {/* refinery station orbiting the giant */}
      <rect x={x + r * 1.45} y={y - r * 1.25} width={r * 0.34} height={r * 0.14} rx={r * 0.07} fill={ink("#F2EAD3")} />
      <circle cx={x + r * 1.62} cy={y - r * 1.18} r={r * 0.05} fill={ink("#34E8F5")} opacity={0.6 + 0.4 * Math.sin(frame / 7)} />
    </svg>
  );
};

/** Small shaded body (rocky inner planet, ice world, moons). */
export const Rocky: React.FC<{ x: number; y: number; r: number; base: string; lightFrom: P; ink?: Ink; craters?: number; cap?: boolean; id?: string }> = ({
  x, y, r, base, lightFrom, ink = id0, craters = 4, cap = false, id = "rk",
}) => {
  const ang = Math.atan2(lightFrom.y - y, lightFrom.x - x);
  return (
    <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <defs>
        <radialGradient id={`${id}-g`} cx={`${50 + Math.cos(ang) * 28}%`} cy={`${50 + Math.sin(ang) * 28}%`} r="75%">
          <stop offset="0" stopColor={ink(light(base, 0.1))} />
          <stop offset="0.55" stopColor={ink(base)} />
          <stop offset="1" stopColor={ink(shade(base, 0.3))} />
        </radialGradient>
      </defs>
      <circle cx={x} cy={y} r={r} fill={`url(#${id}-g)`} />
      {Array.from({ length: craters }, (_, i) => (
        <circle key={i} cx={x + rand(`${id}-cx${i}`, -0.5, 0.5) * r} cy={y + rand(`${id}-cy${i}`, -0.5, 0.5) * r} r={r * rand(`${id}-cr${i}`, 0.1, 0.2)} fill={ink(shade(base, 0.14))} opacity={0.8} />
      ))}
      {cap ? <ellipse cx={x} cy={y - r * 0.72} rx={r * 0.55} ry={r * 0.24} fill={ink("#FFFDF6")} opacity={0.9} /> : null}
    </svg>
  );
};

/** Asteroid belt along an orbit ellipse, slowly turning. */
export const AsteroidBelt: React.FC<{ c: P; rx: number; flatten: number; frame: number; ink?: Ink; count?: number; width?: number; scale?: number }> = ({
  c, rx, flatten, frame, ink = id0, count = 150, width = 26, scale = 1,
}) => (
  <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    {Array.from({ length: count }, (_, i) => {
      const a = rand(`ab-a${i}`, 0, Math.PI * 2) + frame * 0.0012;
      const rr = rx + rand(`ab-r${i}`, -width, width);
      const p = orbitPos(c, rr, flatten, a);
      const s = rand(`ab-s${i}`, 1.6, 4.2) * scale * (flatten < 1 ? 0.75 + 0.25 * Math.sin(a) + 0.25 : 1);
      return <ellipse key={i} cx={p.x} cy={p.y} rx={s} ry={s * 0.75} fill={ink(i % 3 ? "#8E6A9E" : "#C8A88A")} opacity={0.85} />;
    })}
  </svg>
);

/** Glowing traffic lane between two points, with ships sliding along it. */
export const TrafficLane: React.FC<{ a: P; b: P; bend?: number; frame: number; ink?: Ink; color?: string; ships?: number; speed?: number; seed?: string; width?: number }> = ({
  a, b, bend = -0.25, frame, ink = id0, color = "#34E8F5", ships = 3, speed = 0.006, seed = "ln", width = 3,
}) => {
  const mx = (a.x + b.x) / 2 - (b.y - a.y) * bend;
  const my = (a.y + b.y) / 2 + (b.x - a.x) * bend;
  const at = (t: number) => ({ x: (1 - t) ** 2 * a.x + 2 * (1 - t) * t * mx + t * t * b.x, y: (1 - t) ** 2 * a.y + 2 * (1 - t) * t * my + t * t * b.y });
  const col = ink(color);
  return (
    <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <path d={`M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}`} fill="none" stroke={rgba(col, 0.28)} strokeWidth={width} strokeDasharray={`${width * 2} ${width * 4}`} strokeLinecap="round" />
      {Array.from({ length: ships }, (_, i) => {
        const t = (((frame * speed + i / ships + rand(`${seed}-${i}`, 0, 0.2)) % 1) + 1) % 1;
        const p = at(t);
        const q = at(Math.min(1, t + 0.01));
        const ang = (Math.atan2(q.y - p.y, q.x - p.x) * 180) / Math.PI;
        return (
          <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${ang})`}>
            <rect x={-width * 6} y={-width * 0.5} width={width * 6} height={width} rx={width / 2} fill={rgba(col, 0.45)} />
            <rect x={-width * 1.2} y={-width * 0.8} width={width * 2.4} height={width * 1.6} rx={width * 0.8} fill={ink("#FFFDF6")} />
          </g>
        );
      })}
    </svg>
  );
};

/** Relay beacon: small rounded triangle with a blinking light. */
export const Beacon: React.FC<{ x: number; y: number; s?: number; frame: number; ink?: Ink; seed?: string }> = ({ x, y, s = 10, frame, ink = id0, seed = "bc" }) => {
  const on = Math.sin(frame / 8 + rand(seed, 0, 6)) > 0.3;
  return (
    <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <path d={`M ${x} ${y - s} L ${x + s * 0.9} ${y + s * 0.6} L ${x - s * 0.9} ${y + s * 0.6} Z`} fill={ink("#6E5BD0")} stroke={ink("#6E5BD0")} strokeWidth={s * 0.35} strokeLinejoin="round" />
      <circle cx={x} cy={y - s * 0.1} r={s * 0.28} fill={ink(on ? "#8CFF2A" : "#2F9E44")} />
      {on ? <circle cx={x} cy={y - s * 0.1} r={s * 0.8} fill={rgba(ink("#8CFF2A"), 0.25)} /> : null}
    </svg>
  );
};
