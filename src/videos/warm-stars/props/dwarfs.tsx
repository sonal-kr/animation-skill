/**
 * Part 12 · S40 — the seven red dwarfs on a top-down neighbourhood map (positions taken from the seven circles on her
 * whiteboard, so the dive lands on the same pattern), the 1,000-light-year ring, "expected" vs measured infrared
 * halos, and the close-up of one star with a swarm wedge covering one sixth of it. Plain SVG, pure functions of frame.
 */
import React from "react";
import { rand } from "../../../components/hybrid-kit";
import { STARS, CIRCLED } from "./homelab";
import { FONT } from "./space";

export const SUN_AT = { x: 960, y: 560 };
export const RING_R = 410;

/** the seven red dwarfs on the map: the whiteboard pattern, centred and scaled into the ring */
export const DWARFS = (() => {
  const raw = CIRCLED.map((k) => ({ x: STARS[k].x * 500, y: STARS[k].y * 330 }));
  const c = raw.reduce((a, p) => ({ x: a.x + p.x / raw.length, y: a.y + p.y / raw.length }), { x: 0, y: 0 });
  const far = Math.max(...raw.map((p) => Math.hypot(p.x - c.x, p.y - c.y)));
  const k = 330 / far;
  return raw.map((p) => {
    let x = (p.x - c.x) * k, y = (p.y - c.y) * k;
    // keep clear of the Sun at the centre
    const d = Math.hypot(x, y);
    if (d < 120) { x *= 120 / Math.max(1, d); y *= 120 / Math.max(1, d); }
    return { x: SUN_AT.x + x, y: SUN_AT.y + y };
  });
})();
/** the one the camera dives into (the right-most) */
export const HERO = DWARFS.reduce((b, p, i) => (p.x > DWARFS[b].x ? i : b), 0);

export const MapBackdrop: React.FC<{ frame: number; o: number }> = ({ frame, o }) => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: o }}>
    <defs>
      <radialGradient id="dw-band" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#3A2B84" stopOpacity={0.55} />
        <stop offset="1" stopColor="#3A2B84" stopOpacity={0} />
      </radialGradient>
    </defs>
    <ellipse cx={960} cy={560} rx={1500} ry={520} fill="url(#dw-band)" transform="rotate(-14 960 560)" />
    {Array.from({ length: 220 }, (_, i) => {
      const x = rand(`dwm-x${i}`, -200, 2120), y = rand(`dwm-y${i}`, -200, 1280);
      const tw = 0.5 + 0.5 * Math.sin(frame / 30 + i * 2.3);
      return <circle key={i} cx={x} cy={y} r={rand(`dwm-r${i}`, 1, 2.6)} fill={i % 5 ? "#C9C2FF" : "#FFF3E6"} opacity={0.25 + 0.35 * tw} />;
    })}
    {/* faint map grid rings */}
    {[140, 280].map((r) => (
      <circle key={r} cx={SUN_AT.x} cy={SUN_AT.y} r={r} fill="none" stroke="#5A4BB0" strokeWidth={2} opacity={0.35} />
    ))}
  </svg>
);

/** the 1,000-light-year ring, drawn on by `draw` 0..1, with a radius tick at `ang` */
export const RangeRing: React.FC<{ draw: number; radius: number; ang: number }> = ({ draw, radius, ang }) => {
  const L = 2 * Math.PI * RING_R;
  const a = (ang * Math.PI) / 180;
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <circle cx={SUN_AT.x} cy={SUN_AT.y} r={RING_R} fill="#2FD5C8" opacity={0.05 * draw} />
      <circle cx={SUN_AT.x} cy={SUN_AT.y} r={RING_R} fill="none" stroke="#2FD5C8" strokeWidth={6} strokeLinecap="round" strokeDasharray={`${L * draw} ${L}`} transform={`rotate(-90 ${SUN_AT.x} ${SUN_AT.y})`} opacity={0.85} />
      {radius > 0.01 ? (
        <g opacity={Math.min(1, radius)}>
          <line x1={SUN_AT.x} y1={SUN_AT.y} x2={SUN_AT.x + Math.cos(a) * RING_R * Math.min(1, radius)} y2={SUN_AT.y + Math.sin(a) * RING_R * Math.min(1, radius)} stroke="#A8FFF8" strokeWidth={5} strokeDasharray="14 12" strokeLinecap="round" />
          <circle cx={SUN_AT.x + Math.cos(a) * RING_R * Math.min(1, radius)} cy={SUN_AT.y + Math.sin(a) * RING_R * Math.min(1, radius)} r={10} fill="#A8FFF8" />
        </g>
      ) : null}
    </svg>
  );
};

/** our Sun as a small yellow mark with a label */
export const SunMark: React.FC<{ s: number; frame: number }> = ({ s, frame }) => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <g transform={`translate(${SUN_AT.x} ${SUN_AT.y}) scale(${s})`}>
      <circle r={34} fill="#FFE36A" opacity={0.18 + 0.05 * Math.sin(frame / 9)} />
      <circle r={14} fill="#FFE36A" />
      <circle r={14} fill="none" stroke="#FFF8C8" strokeWidth={4} strokeDasharray="20 70" strokeDashoffset={-6} strokeLinecap="round" />
      <text y={52} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={26} fill="#FFE9A6">Sun</text>
    </g>
  </svg>
);

/** per-dwarf infrared: dashed "expected" ring and the actual warm halo (`ir` 0..1+ grows it past the ring) */
export const IrHalo: React.FC<{ x: number; y: number; expect: number; ir: number; frame: number; k: number }> = ({ x, y, expect, ir, frame, k }) => {
  const pulse = 1 + 0.06 * Math.sin(frame / 8 + k * 1.3);
  const R = 30 + 50 * ir;
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <defs>
        <radialGradient id={`dw-ir${k}`}>
          <stop offset="0" stopColor="#FFC56A" stopOpacity={0.75} />
          <stop offset="0.45" stopColor="#FF6A3A" stopOpacity={0.45} />
          <stop offset="1" stopColor="#E2368F" stopOpacity={0} />
        </radialGradient>
      </defs>
      {ir > 0.01 ? <circle cx={x} cy={y} r={R * pulse} fill={`url(#dw-ir${k})`} opacity={Math.min(1, ir * 1.5)} /> : null}
      {expect > 0.01 ? <circle cx={x} cy={y} r={36 * Math.min(1.08, expect)} fill="none" stroke="#F2EEFF" strokeWidth={3} strokeDasharray="6 7" opacity={0.85 * Math.min(1, expect)} transform={`rotate(${frame * 0.8} ${x} ${y})`} /> : null}
    </svg>
  );
};

// ─── close-up: one star, six slices, one covered ─────────────────────────────
export const CLOSE = { x: 960, y: 540, r: 200 };
/** a wedge from angle a0 to a1 (degrees, 0 = right, clockwise) between radii r0 and r1 */
export const wedge = (a0: number, a1: number, r0: number, r1: number, cx = CLOSE.x, cy = CLOSE.y) => {
  const p = (a: number, r: number) => `${cx + Math.cos((a * Math.PI) / 180) * r} ${cy + Math.sin((a * Math.PI) / 180) * r}`;
  return `M ${p(a0, r1)} A ${r1} ${r1} 0 0 1 ${p(a1, r1)} L ${p(a1, r0)} A ${r0} ${r0} 0 0 0 ${p(a0, r0)} Z`;
};
/** the covered slice (degrees) */
export const SLICE = { a0: -120, a1: -60 };

/** six slice outlines around the star; `on[i]` 0..1 per slice, `fill` 0..1 lights the covered slice */
export const SixSlices: React.FC<{ on: number[]; fill: number; frame: number }> = ({ on, fill, frame }) => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    {on.map((v, i) => {
      if (v <= 0.01) return null;
      const a0 = SLICE.a0 + i * 60 + 2, a1 = SLICE.a0 + (i + 1) * 60 - 2;
      const lit = i === 0 ? fill : 0;
      const s = Math.min(1.08, v);
      return (
        <g key={i} transform={`translate(${CLOSE.x} ${CLOSE.y}) scale(${s}) translate(${-CLOSE.x} ${-CLOSE.y})`} opacity={Math.min(1, v)}>
          <path d={wedge(a0, a1, CLOSE.r + 70, CLOSE.r + 112)} fill={lit > 0.01 ? "#FFC56A" : "#3A2B84"} opacity={lit > 0.01 ? 0.5 + 0.45 * lit : 0.55} />
          <path d={wedge(a0, a1, CLOSE.r + 70, CLOSE.r + 112)} fill="none" stroke={lit > 0.5 ? "#FFF3C8" : "#8A7BE0"} strokeWidth={4} strokeLinejoin="round" opacity={0.9} />
          {lit > 0.5 ? <path d={wedge(a0, a1, CLOSE.r + 70, CLOSE.r + 112)} fill="#FFE9A6" opacity={0.15 + 0.1 * Math.sin(frame / 6)} /> : null}
        </g>
      );
    })}
  </svg>
);

/** the swarm wedge: collector panels on orbits just above the star, packed into the covered slice */
export const WEDGE_PANELS = Array.from({ length: 90 }, (_, i) => ({
  a: rand(`wp-a${i}`, SLICE.a0 + 3, SLICE.a1 - 3),
  r: rand(`wp-r${i}`, CLOSE.r * 0.25, CLOSE.r + 34),
  w: rand(`wp-w${i}`, 0.06, 0.16),
  arrive: i * 0.8 + rand(`wp-t${i}`, 0, 6),
}));

export const WedgeSwarm: React.FC<{ frame: number; at: number; o: number }> = ({ frame, at, o }) => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: o }}>
    {WEDGE_PANELS.map((p, i) => {
      const t = frame - at - p.arrive;
      if (t < 0) return null;
      const u = Math.min(1, t / 22);
      const e = 1 - Math.pow(1 - u, 3);
      // fly in from outside, then drift slowly along the slice
      const a = ((p.a + Math.sin(frame * 0.01 * p.w * 10 + i) * 3) * Math.PI) / 180;
      const r = p.r + (1 - e) * 520;
      // panels over the disc sit inside it (foreshortened toward the limb), the rest just above the limb
      const inDisc = p.r < CLOSE.r;
      const x = CLOSE.x + Math.cos(a) * r;
      const y = CLOSE.y + Math.sin(a) * r;
      const rot = (a * 180) / Math.PI + 90;
      const w = inDisc ? 40 : 34, h = inDisc ? 22 * (1 - (p.r / CLOSE.r) * 0.55) : 13;
      return (
        <g key={i} transform={`rotate(${rot} ${x} ${y})`} opacity={Math.min(1, u * 2)}>
          <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={Math.min(5, h / 2)} fill={inDisc ? "#C98A2A" : "#FFE27A"} />
          <rect x={x - w / 2} y={y - h / 2} width={w} height={Math.max(2, h * 0.32)} rx={2} fill="#FFF6C8" opacity={0.7} />
        </g>
      );
    })}
  </svg>
);
