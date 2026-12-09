/**
 * S01 light travel: a real fly-through instead of static streaks.
 *  WarpField — 3D stars that rush past the camera (perspective projection around a vanishing point),
 *              each drawn as a motion trail whose length follows the current speed. Negative speed
 *              flies backward (stars recede and converge).
 *  LightRide — the ride along a beam of light: a glowing light wave whose crests roll forward, a bright
 *              wavefront we chase, distance markers whipping past, tunnel rings, and stars + nebulae
 *              that fly by on the way to the red dwarf.
 * Everything is a pure function of `dist` (distance travelled, summed from a speed curve) and `frame`.
 */
import React from "react";
import { rand, rgba, mix } from "../../../components/hybrid-kit";

const F = 520; // focal length (px per world unit at z = 1)
const NEAR = 0.3;
const D = 10; // depth of the recycled star volume

const wrapZ = (z0: number, dist: number) => ((((z0 - dist) % D) + D) % D) + NEAR;

/** Distance travelled by frame `frame`, summing a per-frame speed curve from `from`. */
export const distanceAt = (frame: number, from: number, speed: (f: number) => number) => {
  let d = 0;
  for (let f = from; f < frame; f++) d += speed(f);
  return d;
};

export const WarpField: React.FC<{
  cx: number;
  cy: number;
  dist: number;
  speed: number;
  opacity: number;
  seed: string;
  count?: number;
}> = ({ cx, cy, dist, speed, opacity, seed, count = 230 }) => {
  if (opacity <= 0.01) return null;
  const colors = ["#FFF3E6", "#C9A8FF", "#A8FFE0", "#FFFDF6", "#9FD8FF", "#FFE36A"];
  const trail = 7; // frames of motion trail
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity, overflow: "visible" }}>
      {Array.from({ length: count }, (_, i) => {
        const a = rand(`${seed}-a${i}`, 0, Math.PI * 2);
        const rho = 0.45 + Math.pow(rand(`${seed}-r${i}`), 0.7) * 4.6;
        const X = Math.cos(a) * rho;
        const Y = Math.sin(a) * rho;
        const z = wrapZ(rand(`${seed}-z${i}`, 0, D), dist);
        const zt = Math.min(D + NEAR, Math.max(NEAR + 0.02, z + speed * trail));
        const x1 = cx + (X * F) / z;
        const y1 = cy + (Y * F) / z;
        if (x1 < -200 || x1 > 2120 || y1 < -200 || y1 > 1280) return null;
        const x2 = cx + (X * F) / zt;
        const y2 = cy + (Y * F) / zt;
        const fade = Math.min(1, (D + NEAR - z) / 2.6) * Math.min(1, (z - NEAR) / 0.25);
        const w = Math.min(5, Math.max(1, (0.022 * F) / z));
        const c = colors[i % colors.length];
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={c} strokeWidth={w} strokeLinecap="round" opacity={0.9 * fade} />;
      })}
    </svg>
  );
};

type Passer = { d0: number; X: number; Y: number; R: number; color: string; core: string; kind: "star" | "cloud" };
const PASSERS: Passer[] = [
  { d0: 3, X: 2.9, Y: -1.7, R: 0.2, color: "#9FD8FF", core: "#F4FBFF", kind: "star" },
  { d0: 8, X: -3.1, Y: 0.4, R: 2.8, color: "#7A3FE0", core: "#7A3FE0", kind: "cloud" },
  { d0: 13, X: -3.3, Y: -2.3, R: 0.26, color: "#FFB27A", core: "#FFF3E0", kind: "star" },
  { d0: 19, X: 3.4, Y: -0.3, R: 2.4, color: "#E3164E", core: "#E3164E", kind: "cloud" },
  { d0: 24, X: 2.5, Y: 2.0, R: 0.18, color: "#FFF3E6", core: "#FFFFFF", kind: "star" },
  { d0: 33, X: -2.2, Y: -2.6, R: 0.2, color: "#C9A8FF", core: "#FBF7FF", kind: "star" },
];

/**
 * The ride along the light beam (vanishing point cx, cy). `head` = depth of the wavefront we chase.
 * `glow` 0..1 scales the beam (fades it in/out).
 */
export const LightRide: React.FC<{
  cx: number;
  cy: number;
  dist: number;
  speed: number;
  frame: number;
  head: number;
  glow: number;
  opacity: number;
}> = ({ cx, cy, dist, speed, frame, head, glow, opacity }) => {
  if (opacity <= 0.01) return null;
  const P = (X: number, Y: number, z: number) => ({ x: cx + (X * F) / z, y: cy + (Y * F) / z });
  // beam axis offset from the camera axis (lower-left), wave wiggles perpendicular to it
  const BX = -1.45;
  const BY = 1.35;
  const nx = -0.68;
  const ny = 0.73;
  const amp = 0.3;
  const k = 2.3;
  const phase = frame * 0.42;
  const beamPt = (z: number) => {
    const w = amp * Math.sin(k * z - phase) * Math.min(1, (head - z) * 1.4 + 0.15);
    return P(BX + nx * w, BY + ny * w, z);
  };
  const N = 70;
  const segs = [];
  for (let i = 0; i < N; i++) {
    const za = NEAR + 0.1 + ((head - NEAR - 0.1) * i) / N;
    const zb = NEAR + 0.1 + ((head - NEAR - 0.1) * (i + 1)) / N;
    const a = beamPt(za);
    const b = beamPt(zb);
    const t = i / N; // 0 near camera → 1 at the wavefront
    segs.push({ a, b, w: Math.min(34, Math.max(3.5, (0.028 * F) / za)), t });
  }
  const H = beamPt(head);
  const headR = Math.min(90, (0.085 * F) / head) * (1 + 0.08 * Math.sin(frame * 0.5));
  const speedN = Math.min(1, Math.abs(speed) / 0.34);
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity, overflow: "visible" }}>
      <defs>
        {PASSERS.map((p, i) => (
          <radialGradient key={i} id={`pass-${i}`}>
            {p.kind === "star" ? (
              <>
                <stop offset="0" stopColor={p.core} />
                <stop offset="0.22" stopColor={p.core} />
                <stop offset="0.3" stopColor={p.color} stopOpacity={0.55} />
                <stop offset="0.6" stopColor={p.color} stopOpacity={0.14} />
                <stop offset="1" stopColor={p.color} stopOpacity={0} />
              </>
            ) : (
              <>
                <stop offset="0" stopColor={p.color} stopOpacity={0.42} />
                <stop offset="0.55" stopColor={p.color} stopOpacity={0.2} />
                <stop offset="1" stopColor={p.color} stopOpacity={0} />
              </>
            )}
          </radialGradient>
        ))}
        <radialGradient id="ride-head">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.18" stopColor="#FFF8D8" />
          <stop offset="0.32" stopColor="#FFE36A" stopOpacity={0.6} />
          <stop offset="0.62" stopColor="#FFB21E" stopOpacity={0.16} />
          <stop offset="1" stopColor="#FFB21E" stopOpacity={0} />
        </radialGradient>
        <radialGradient id="ride-edge" gradientUnits="userSpaceOnUse" cx={cx} cy={cy} r={1250}>
          <stop offset="0.55" stopColor="#34E8F5" stopOpacity={0} />
          <stop offset="1" stopColor="#34E8F5" stopOpacity={0.22} />
        </radialGradient>
      </defs>

      {/* tunnel rings rushing outward */}
      {Array.from({ length: 7 }, (_, i) => {
        const z = wrapZ((i * D) / 7, dist);
        const r = (3.7 * F) / z;
        const o = Math.min(1, (D + NEAR - z) / 3) * Math.min(1, (z - 0.7) / 0.8);
        if (o <= 0) return null;
        return (
          <ellipse
            key={i}
            cx={cx}
            cy={cy}
            rx={r}
            ry={r * 0.9}
            fill="none"
            stroke={rgba("#8A6BE0", 0.26 * o)}
            strokeWidth={Math.min(14, 2 + r * 0.006)}
            strokeDasharray={`${r * 0.08} ${r * 0.16}`}
            strokeDashoffset={-frame * 2 - i * 40}
            strokeLinecap="round"
          />
        );
      })}

      {/* stars and nebulae that fly past */}
      {PASSERS.map((p, i) => {
        const z = D + NEAR - (dist - p.d0);
        if (dist < p.d0 || z <= 0.35 || z > D + NEAR) return null;
        const at = P(p.X, p.Y, z);
        const fade = Math.min(1, (D + NEAR - z) / 2.4) * Math.min(1, (z - 0.45) / (p.kind === "star" ? 0.9 : 0.5));
        if (p.kind === "cloud") {
          const r = (p.R * F) / z;
          return <circle key={i} cx={at.x} cy={at.y} r={r} fill={`url(#pass-${i})`} opacity={fade} />;
        }
        const r = Math.min(420, (p.R * F) / z) * 4;
        const tail = P(p.X, p.Y, Math.min(D + NEAR, z + Math.max(0.05, speed) * 9));
        return (
          <g key={i} opacity={fade}>
            <line x1={at.x} y1={at.y} x2={tail.x} y2={tail.y} stroke={rgba(p.color, 0.4)} strokeWidth={Math.min(10, Math.max(3, r * 0.08))} strokeLinecap="round" />
            <circle cx={at.x} cy={at.y} r={r} fill={`url(#pass-${i})`} />
          </g>
        );
      })}

      {/* faint guide ahead of the wavefront, converging on the destination */}
      <line x1={H.x} y1={H.y} x2={cx} y2={cy} stroke={rgba("#A8FFE0", 0.35 * glow)} strokeWidth={3} strokeDasharray="2 18" strokeLinecap="round" />

      {/* distance markers whipping past along the beam */}
      {Array.from({ length: 12 }, (_, i) => {
        const z = wrapZ(i * (D / 12), dist);
        if (z < 0.45) return null;
        const c = P(BX, BY, z);
        const half = (0.42 * F) / z;
        const ahead = z > head;
        const o = Math.min(1, (D + NEAR - z) / 2) * (ahead ? 0.35 : 0.9) * glow;
        return (
          <g key={i} opacity={o}>
            <line x1={c.x - nx * half} y1={c.y - ny * half} x2={c.x + nx * half} y2={c.y + ny * half} stroke="#FFE36A" strokeWidth={Math.min(12, Math.max(2, (0.02 * F) / z))} strokeLinecap="round" />
          </g>
        );
      })}

      {/* the light wave: soft glow, then the bright core, brightening toward the wavefront */}
      {segs.map((s, i) => (
        <line key={`g${i}`} x1={s.a.x} y1={s.a.y} x2={s.b.x} y2={s.b.y} stroke={rgba("#34E8F5", (0.12 + 0.3 * s.t) * glow)} strokeWidth={s.w * 3.4} strokeLinecap="round" />
      ))}
      {segs.map((s, i) => (
        <line key={`c${i}`} x1={s.a.x} y1={s.a.y} x2={s.b.x} y2={s.b.y} stroke={mix("#A8FFE0", "#FFFDF6", s.t)} strokeOpacity={(0.55 + 0.45 * s.t) * glow} strokeWidth={s.w} strokeLinecap="round" />
      ))}

      {/* the wavefront we are chasing */}
      <circle cx={H.x} cy={H.y} r={headR * 4} fill="url(#ride-head)" opacity={glow} />
      <circle cx={H.x} cy={H.y} r={headR * 0.55} fill="#FFFFFF" opacity={glow} />

      {/* speed glow at the frame edges */}
      <rect x={-1500} y={-1200} width={4920} height={3480} fill="url(#ride-edge)" opacity={speedN} />
    </svg>
  );
};
