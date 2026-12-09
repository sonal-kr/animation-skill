/**
 * Part 7 · S22 — the self-copying factory on the small rocky planet: mine pit + drill, conveyor, factory
 * domes (pop up out of the ground), launch rails that fling folded gold mirrors to orbit, little mining
 * robots; plus the zoomed-out pieces: factory lights on the planet's face and the mirror band round the star.
 * World units (one svg <g> under the caller's camera transform). Surface helpers place things on the curve.
 */
import React from "react";
import { rand, rgba } from "../../../components/hybrid-kit";

export const PLANET = { x: 1100, y: 0, r: 180 };
export const STAR22 = { x: 0, y: 0, r: 300 };

/** a point on the planet's surface at horizontal offset dx from its top, plus the local "up" angle (deg) */
export const onSurface = (dx: number, lift = 0) => {
  const a = -Math.PI / 2 + dx / PLANET.r;
  const rr = PLANET.r + lift;
  return { x: PLANET.x + Math.cos(a) * rr, y: PLANET.y + Math.sin(a) * rr, rot: (a * 180) / Math.PI + 90 };
};

/** little mining robot (≈ 5 wu): body, eye, two wheels, optional glowing ore on its back */
export const Robot: React.FC<{ x: number; y: number; rot: number; s?: number; ore?: number; dir?: 1 | -1; frame: number; seed: number }> = ({ x, y, rot, s = 1, ore = 0, dir = 1, frame, seed }) => {
  const bob = Math.abs(Math.sin(frame / 5 + seed)) * 0.35;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * dir} ${s})`}>
      <circle cx={-1.5} cy={-0.9} r={0.9} fill="#2A0E44" />
      <circle cx={1.5} cy={-0.9} r={0.9} fill="#2A0E44" />
      <rect x={-2.6} y={-4.6 - bob} width={5.2} height={3.6} rx={1.1} fill="#B3A4F5" />
      <rect x={-2.6} y={-4.6 - bob} width={5.2} height={1.1} rx={0.55} fill="#E2D8FF" />
      <circle cx={1.3} cy={-3.1 - bob} r={0.75} fill="#2FD5C8" />
      <circle cx={1.5} cy={-3.3 - bob} r={0.25} fill="#FFFFFF" />
      <line x1={-1.4} y1={-4.6 - bob} x2={-1.9} y2={-6 - bob} stroke="#2A0E44" strokeWidth={0.35} strokeLinecap="round" />
      <circle cx={-1.9} cy={-6.1 - bob} r={0.4} fill="#FF7A2A" />
      {ore > 0.02 ? (
        <g opacity={ore}>
          <circle cx={-0.8} cy={-5.4 - bob} r={1.2} fill="#FF8A2A" />
          <circle cx={-1.1} cy={-5.7 - bob} r={0.5} fill="#FFE36A" />
        </g>
      ) : null}
    </g>
  );
};

/** factory dome (≈ 18 wu wide) that pops up out of the ground: `pop` 0..1+, `hatch` 0..1 opens the door */
export const Factory: React.FC<{ dx: number; pop: number; hatch: number; frame: number; seed: number }> = ({ dx, pop, hatch, frame, seed }) => {
  if (pop <= 0.01) return null;
  const p = onSurface(dx);
  const s = Math.max(0, pop);
  return (
    <g transform={`translate(${p.x} ${p.y}) rotate(${p.rot}) scale(${s})`}>
      {/* chimney with a heat shimmer */}
      <rect x={-6} y={-15} width={2.6} height={8} rx={0.8} fill="#4A1E5A" />
      {[0, 1, 2].map((k) => {
        const t = ((frame + k * 20 + seed * 7) % 60) / 60;
        return <circle key={k} cx={-4.7 + Math.sin(t * 6 + k) * 0.8} cy={-16 - t * 9} r={0.8 + t * 1.6} fill="#FF9A5A" opacity={0.35 * (1 - t)} />;
      })}
      <path d="M -9 0 L -9 -5 A 9 9 0 0 1 9 -5 L 9 0 Z" fill="#6A3BA8" />
      <path d="M -9 -5 A 9 9 0 0 1 9 -5" fill="none" stroke="#B3A4F5" strokeWidth={0.8} opacity={0.8} />
      <path d="M -6 -9.5 A 6 5 0 0 1 2 -12.6" fill="none" stroke="#E2D8FF" strokeWidth={0.8} strokeLinecap="round" opacity={0.6} />
      {[-5.5, -2.5].map((wx, i) => (
        <rect key={i} x={wx} y={-6.5} width={2} height={1.6} rx={0.5} fill="#2FD5C8" opacity={0.6 + 0.3 * Math.sin(frame / 9 + i + seed)} />
      ))}
      {/* hatch on the right side */}
      <rect x={3} y={-5.2} width={5} height={5.2} rx={1} fill="#1A0C30" />
      <rect x={3} y={-5.2 - hatch * 4.6} width={5} height={5.2} rx={1} fill="#8A5BF0" />
      {hatch > 0.1 ? <rect x={3.6} y={-4.4} width={3.8} height={4.4} fill={rgba("#FFB45A", 0.7 * hatch)} /> : null}
    </g>
  );
};

/** launch rail (mass driver) leaning out of the ground to the right of a factory */
export const LaunchRail: React.FC<{ dx: number; pop: number }> = ({ dx, pop }) => {
  if (pop <= 0.01) return null;
  const p = onSurface(dx);
  return (
    <g transform={`translate(${p.x} ${p.y}) rotate(${p.rot}) scale(${Math.max(0, pop)})`}>
      <path d="M 0 0 L 16 -26" stroke="#4A1E5A" strokeWidth={2.2} strokeLinecap="round" />
      <path d="M 2.4 0.6 L 18.2 -25" stroke="#8A5BF0" strokeWidth={0.8} strokeLinecap="round" />
      {[0.25, 0.5, 0.75].map((t, i) => (
        <line key={i} x1={16 * t} y1={-26 * t} x2={16 * t + 3} y2={-26 * t + 6} stroke="#4A1E5A" strokeWidth={1.2} />
      ))}
      {[0.2, 0.45, 0.7, 0.95].map((t, i) => (
        <circle key={`l${i}`} cx={16 * t} cy={-26 * t} r={0.6} fill="#2FD5C8" />
      ))}
    </g>
  );
};

/** a folded gold mirror riding up a rail and flung off: `t` 0..1 along the rail, then beyond (flight) */
export const MirrorShot: React.FC<{ dx: number; t: number }> = ({ dx, t }) => {
  if (t <= 0 || t > 6) return null;
  const p = onSurface(dx);
  const along = Math.min(1, t);
  const fly = Math.max(0, t - 1);
  const lx = 16 * along + 16 * fly * 3.2;
  const ly = -26 * along - 26 * fly * 3.2 - fly * fly * 6;
  const s = 1 + fly * 0.2;
  return (
    <g transform={`translate(${p.x} ${p.y}) rotate(${p.rot}) translate(${lx} ${ly}) rotate(${-32 + fly * 140}) scale(${s})`} opacity={Math.min(1, (6 - t) / 2)}>
      {fly > 0 ? <path d={`M 0 0 L ${-16 * 0.9} ${26 * 0.9}`} stroke={rgba("#FFE36A", 0.5)} strokeWidth={1.2} strokeLinecap="round" /> : null}
      <path d="M 0 -2.6 L 3.6 0 L 0 2.6 L -3.6 0 Z" fill="#FFE36A" />
      <path d="M 0 -2.6 L 3.6 0 L 0 0 Z" fill="#FFF6C8" />
    </g>
  );
};

/** mine pit (a notch with glowing ore) + drill tower with sparks */
export const MinePit: React.FC<{ dx: number; frame: number; drill: number }> = ({ dx, frame, drill }) => {
  const p = onSurface(dx);
  return (
    <g transform={`translate(${p.x} ${p.y}) rotate(${p.rot})`}>
      <path d="M -12 0 L -8 7 L 8 7 L 12 0 Z" fill="#2A0E30" />
      {[-5, 0, 4].map((ox, i) => (
        <circle key={i} cx={ox} cy={5} r={1.6} fill="#FF8A2A" opacity={0.6 + 0.4 * Math.sin(frame / 8 + i)} />
      ))}
      <rect x={-1.4} y={-16} width={2.8} height={20} fill="#4A1E5A" />
      <path d="M -4 -16 L 4 -16 L 0 -21 Z" fill="#6A3BA8" />
      <rect x={-0.6} y={2 - drill * 3} width={1.2} height={5} fill="#B3A4F5" />
      {Array.from({ length: 5 }, (_, i) => {
        const t = ((frame * 1.3 + i * 13) % 24) / 24;
        const a = rand(`sp${i}`, -2.4, -0.7);
        return <circle key={i} cx={Math.cos(a) * t * 9} cy={5 + Math.sin(a) * t * 9} r={0.45} fill="#FFE36A" opacity={(1 - t) * drill} />;
      })}
    </g>
  );
};

/** regolith: pebbles and boulders sitting along the curved surface between dx0 and dx1 */
export const Regolith: React.FC<{ dx0: number; dx1: number }> = ({ dx0, dx1 }) => (
  <g>
    {Array.from({ length: 46 }, (_, i) => {
      const dx = dx0 + rand(`rg-x${i}`) * (dx1 - dx0);
      const p = onSurface(dx, -0.4);
      const r = rand(`rg-r${i}`, 0.6, 2.6);
      return <ellipse key={i} cx={p.x} cy={p.y} rx={r * 1.3} ry={r} fill={i % 3 ? "#7A2E24" : "#A8452A"} transform={`rotate(${p.rot} ${p.x} ${p.y})`} />;
    })}
  </g>
);

/** factory lights spread over the planet's face (zoomed out): `n` lights, disc radius `rr` */
/** 520 light slots on the unit disc (golden-angle spread), ordered by distance from the top: lights fill from the first domes outward */
export const LIGHT_SLOTS = Array.from({ length: 520 }, (_, i) => {
  const t = Math.sqrt((i + 0.5) / 520);
  const a = i * 2.39996;
  return { x: Math.cos(a) * t * 0.96, y: Math.sin(a) * t * 0.96 };
}).sort((p, q) => Math.hypot(p.x, p.y + 0.96) - Math.hypot(q.x, q.y + 0.96));

export const FactoryLights: React.FC<{ n: number; rr: number; frame: number }> = ({ n, rr, frame }) => (
  <g>
    {LIGHT_SLOTS.slice(0, Math.min(n, 520)).map((q, i) => {
      const px = PLANET.x + q.x * rr;
      const py = PLANET.y + q.y * rr;
      return <circle key={i} cx={px} cy={py} r={2.4} fill={i % 4 ? "#FFE36A" : "#2FD5C8"} opacity={0.7 + 0.3 * Math.sin(frame / 7 + i)} />;
    })}
  </g>
);

/** gold mirror band round the star (tilted ring); `fill` 0..1 how much is built, `front` half */
export const MirrorBand: React.FC<{ fill: number; frame: number; front: boolean }> = ({ fill, frame, front }) => {
  const N = 900;
  const shown = Math.floor(N * Math.max(0, Math.min(1, fill)));
  return (
    <g>
      {Array.from({ length: shown }, (_, i) => {
        const a = rand(`mb-a${i}`, 0, Math.PI * 2) + frame * 0.004;
        const isFront = Math.sin(a) > 0;
        if (isFront !== front) return null;
        const rx = 560 + rand(`mb-r${i}`, -60, 60);
        const x = STAR22.x + Math.cos(a) * rx;
        const y = STAR22.y + Math.sin(a) * rx * 0.24 + rand(`mb-y${i}`, -14, 14);
        const tw = 0.6 + 0.4 * Math.sin(frame / 6 + i);
        return <rect key={i} x={x - 4} y={y - 2.4} width={8} height={4.8} rx={1.2} fill={isFront ? "#FFE36A" : "#C9902A"} opacity={tw} transform={`rotate(-12 ${x} ${y})`} />;
      })}
    </g>
  );
};

/** mirrors streaming from the planet into the band (spiral arcs) */
export const MirrorStream: React.FC<{ o: number; frame: number; rr: number }> = ({ o, frame, rr }) => {
  if (o <= 0.01) return null;
  return (
    <g opacity={o}>
      {Array.from({ length: 70 }, (_, i) => {
        const t = ((frame * 0.008 + rand(`ms-t${i}`)) % 1);
        // from the planet (t = 0) curving up and over toward the band's far side
        const a0 = -0.15;
        const a = a0 - t * 2.2;
        const rad = 1100 - t * (1100 - 560) + Math.sin(t * Math.PI) * 120;
        const x = STAR22.x + Math.cos(a) * rad + rand(`ms-j${i}`, -1, 1) * rr * 0.4 * (1 - t);
        const y = STAR22.y + Math.sin(a) * rad * 0.24 + rand(`ms-k${i}`, -1, 1) * rr * 0.4 * (1 - t);
        return <rect key={i} x={x - 4} y={y - 2.4} width={8} height={4.8} rx={1.2} fill="#FFE36A" opacity={0.85 * Math.sin(t * Math.PI)} />;
      })}
    </g>
  );
};
