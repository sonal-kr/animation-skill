/**
 * Part 8 · S24 — the swarm that replaces the shell: separate collectors, each on its own tilted orbit round
 * the red star (back half behind the star, front half in front), with a hinged two-wing panel that can flutter
 * like a moth; the candle the star briefly becomes; and her world's horizon (domes, lit windows, her house).
 * Plain SVG in stage coordinates (the caller applies the camera), except `Horizon`, which is screen-space.
 */
import React from "react";
import { rand, rgba } from "../../../components/hybrid-kit";

export const C24 = { x: 960, y: 540, r: 120 }; // = S23's star

export type Orb = { R: number; flat: number; tilt: number; th0: number; w: number };
const kepler = (R: number) => 0.0062 * Math.pow(300 / R, 1.5);

/** a random orbit (radius range in px) */
export const makeOrb = (key: string, rMin: number, rMax: number): Orb => {
  const R = rand(`${key}R`, rMin, rMax);
  return { R, flat: rand(`${key}f`, 0.14, 0.88), tilt: rand(`${key}t`, -75, 75), th0: rand(`${key}p`, 0, Math.PI * 2), w: kepler(R) };
};

/** an orbit chosen to pass through direction `phi` (rad, screen) from the star */
export const orbThrough = (key: string, phi: number, rMin: number, rMax: number): Orb => {
  const o = makeOrb(key, rMin, rMax);
  const t = (o.tilt * Math.PI) / 180;
  const a = phi - t;
  return { ...o, th0: Math.atan2(Math.sin(a) / o.flat, Math.cos(a)) };
};

export type OrbPt = { x: number; y: number; front: boolean; rot: number; depth: number };
export const onOrbit = (o: Orb, th: number, cx = C24.x, cy = C24.y): OrbPt => {
  const t = (o.tilt * Math.PI) / 180;
  const ct = Math.cos(t);
  const st = Math.sin(t);
  const lx = Math.cos(th) * o.R;
  const ly = Math.sin(th) * o.R * o.flat;
  const dx = -Math.sin(th) * o.R;
  const dy = Math.cos(th) * o.R * o.flat;
  return {
    x: cx + lx * ct - ly * st,
    y: cy + lx * st + ly * ct,
    front: Math.sin(th) > 0,
    rot: (Math.atan2(dx * st + dy * ct, dx * ct - dy * st) * 180) / Math.PI,
    depth: Math.sin(th),
  };
};

/** the orbit line (dashed), drawn on with `draw` 0..1 */
export const OrbitLine: React.FC<{ o: Orb; draw: number; opacity: number; color?: string; width?: number }> = ({ o, draw, opacity, color = "#7FF5EA", width = 2.5 }) => {
  if (draw <= 0.01 || opacity <= 0.01) return null;
  const rx = o.R;
  const ry = o.R * o.flat;
  const len = Math.PI * (3 * (rx + ry) - Math.sqrt((3 * rx + ry) * (rx + 3 * ry)));
  return (
    <ellipse cx={C24.x} cy={C24.y} rx={rx} ry={ry} fill="none" stroke={color} strokeWidth={width} opacity={opacity} strokeDasharray={`${len * draw} ${len}`} strokeLinecap="round" transform={`rotate(${o.tilt} ${C24.x} ${C24.y})`} />
  );
};

/**
 * One collector: two gold wings hinged on a spine. `flap` 0..1 folds the wings (moth beat), `s` scale,
 * `lit` brightens the face that sees the star. Back-half collectors show their bright face, front half their back.
 */
export const Collector: React.FC<{ x: number; y: number; rot: number; s: number; front: boolean; flap?: number; lit?: number; o?: number }> = ({ x, y, rot, s, front, flap = 0, lit = 1, o = 1 }) => {
  if (s <= 0.02 || o <= 0.01) return null;
  const k = 1 - 0.75 * flap; // wing width while folding
  const face = front ? "#D29A3A" : "#FFE36A";
  const hi = front ? "#FFC75A" : "#FFF6C8";
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
      <path d={`M 0 -9 L ${-14 * k} ${-3 * k} L ${-12 * k} 7 L 0 9 Z`} fill={face} />
      <path d={`M 0 -9 L ${14 * k} ${-3 * k} L ${12 * k} 7 L 0 9 Z`} fill={face} />
      <path d={`M 0 -9 L ${-14 * k} ${-3 * k} L 0 -2 Z`} fill={hi} opacity={0.35 + 0.5 * lit} />
      <path d={`M 0 -9 L ${14 * k} ${-3 * k} L 0 -2 Z`} fill={hi} opacity={0.25 + 0.4 * lit} />
      <rect x={-1.6} y={-10} width={3.2} height={20} rx={1.6} fill="#7A4A1A" opacity={0.7} />
    </g>
  );
};

/** the candle the star becomes for a beat: wax body + drips below, a teardrop flame round the star */
export const Candle: React.FC<{ rise: number; flame: number; frame: number }> = ({ rise, flame, frame }) => {
  if (rise <= 0.01 && flame <= 0.01) return null;
  const top = C24.y + C24.r + 70 + (1 - rise) * 900;
  const w = 230;
  const x0 = C24.x - w / 2;
  const fl = 1 + 0.05 * Math.sin(frame / 3.1) + 0.03 * Math.sin(frame / 1.7);
  const sway = 6 * Math.sin(frame / 7);
  const fh = (C24.r * 3.1 * fl) * flame;
  const fw = C24.r * 1.25 * flame;
  const base = C24.y + C24.r * 0.92;
  return (
    <g>
      <defs>
        <linearGradient id="cd-wax" x1="0" x2="1">
          <stop offset="0" stopColor="#D9B79A" />
          <stop offset="0.35" stopColor="#FFF1DE" />
          <stop offset="0.7" stopColor="#F2D6BC" />
          <stop offset="1" stopColor="#B88E74" />
        </linearGradient>
        <radialGradient id="cd-flame" cx="0.5" cy="0.72" r="0.7">
          <stop offset="0" stopColor="#FFFBEA" stopOpacity="0.9" />
          <stop offset="0.35" stopColor="#FFD25A" stopOpacity="0.7" />
          <stop offset="0.75" stopColor="#FF6A3A" stopOpacity="0.35" />
          <stop offset="1" stopColor="#FF2A5A" stopOpacity="0" />
        </radialGradient>
      </defs>
      {flame > 0.01 ? (
        <path
          d={`M ${C24.x - fw} ${base - fw * 0.2} C ${C24.x - fw} ${base - fh * 0.55}, ${C24.x + sway - fw * 0.2} ${base - fh * 0.8}, ${C24.x + sway} ${base - fh} C ${C24.x + sway + fw * 0.2} ${base - fh * 0.8}, ${C24.x + fw} ${base - fh * 0.55}, ${C24.x + fw} ${base - fw * 0.2} A ${fw} ${fw * 0.9} 0 0 1 ${C24.x - fw} ${base - fw * 0.2} Z`}
          fill="url(#cd-flame)"
        />
      ) : null}
      {rise > 0.01 ? (
        <g>
          <line x1={C24.x} y1={top - 8} x2={C24.x + 4} y2={C24.y + C24.r * 0.7} stroke="#3A1A20" strokeWidth={7} strokeLinecap="round" />
          <rect x={x0} y={top} width={w} height={1200} rx={26} fill="url(#cd-wax)" />
          <ellipse cx={C24.x} cy={top + 4} rx={w / 2} ry={22} fill="#FFF6EA" />
          <ellipse cx={C24.x} cy={top + 4} rx={w / 2 - 26} ry={12} fill="#F2D6BC" />
          {[-0.36, 0.12, 0.4].map((k, i) => (
            <path key={i} d={`M ${C24.x + k * w - 12} ${top + 8} q 0 ${46 + i * 24} 12 ${58 + i * 24} q 12 -12 12 ${-58 - i * 24} Z`} fill="#FFF1DE" />
          ))}
          <rect x={x0} y={top} width={w} height={1200} rx={26} fill={rgba("#FF9A5A", 0.18)} />
        </g>
      ) : null}
    </g>
  );
};

/** her world's horizon, screen space. `h` 0..1 = how far it has risen; `her` = glow of her lab window. */
export const HORIZON_R = 3200;
export const HER_HOUSE = { x: 1160 };
export const horizonTop = (h: number) => 1110 - 300 * h;
export const horizonY = (x: number, top: number) => top + HORIZON_R - Math.sqrt(HORIZON_R * HORIZON_R - (x - 960) * (x - 960));
export const herWindow = (h: number) => {
  const top = horizonTop(h);
  return { x: HER_HOUSE.x, y: horizonY(HER_HOUSE.x, top) - 44 };
};

export const Horizon: React.FC<{ h: number; her: number; lit: number; frame: number }> = ({ h, her, lit, frame }) => {
  if (h <= 0.001) return null;
  const top = horizonTop(h);
  const cy = top + HORIZON_R;
  const domes = Array.from({ length: 17 }, (_, i) => {
    const x = -60 + i * 128 + rand(`hz-x${i}`, -30, 30);
    return { i, x, w: rand(`hz-w${i}`, 70, 130), hh: rand(`hz-h${i}`, 40, 110), spire: i % 4 === 2 };
  });
  const w = herWindow(h);
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <defs>
        <linearGradient id="hz-air" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FF6A5A" stopOpacity="0" />
          <stop offset="0.6" stopColor="#E3164E" stopOpacity="0.3" />
          <stop offset="1" stopColor="#FF9A5A" stopOpacity="0.55" />
        </linearGradient>
        <linearGradient id="hz-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3A1240" />
          <stop offset="1" stopColor="#160620" />
        </linearGradient>
      </defs>
      <rect x={0} y={top - 260} width={1920} height={270} fill="url(#hz-air)" opacity={h} />
      {domes.map((d) => {
        const by = horizonY(d.x + d.w / 2, top) + 6;
        return d.spire ? (
          <path key={d.i} d={`M ${d.x + d.w / 2 - 16} ${by + 10} L ${d.x + d.w / 2} ${by - d.hh - 60} L ${d.x + d.w / 2 + 16} ${by + 10} Z`} fill="#22082A" />
        ) : (
          <path key={d.i} d={`M ${d.x} ${by + 10} L ${d.x} ${by - d.hh * 0.45} A ${d.w / 2} ${d.hh * 0.55} 0 0 1 ${d.x + d.w} ${by - d.hh * 0.45} L ${d.x + d.w} ${by + 10} Z`} fill={d.i % 2 ? "#2A0A30" : "#33103C"} />
        );
      })}
      {/* lit windows across the domes: they come on as the world gets power */}
      {domes.map((d) =>
        Array.from({ length: 3 }, (_, r) => {
          if (d.spire) return null;
          const on = Math.max(0, Math.min(1, lit * 1.6 - rand(`hzl${d.i}-${r}`) * 0.6));
          const x = d.x + d.w * (0.28 + r * 0.22);
          const y = horizonY(x, top) - d.hh * 0.35 + (r % 2) * 10;
          return <rect key={`${d.i}-${r}`} x={x - 5} y={y - 6} width={10} height={12} rx={3} fill="#FFC56A" opacity={0.25 + 0.7 * on} />;
        }),
      )}
      {/* her house: a dome with the big round lab window */}
      <path d={`M ${w.x - 90} ${w.y + 90} L ${w.x - 90} ${w.y + 10} A 90 80 0 0 1 ${w.x + 90} ${w.y + 10} L ${w.x + 90} ${w.y + 90} Z`} fill="#3A1446" />
      <circle cx={w.x} cy={w.y} r={30} fill="#5A4BB0" />
      <circle cx={w.x} cy={w.y} r={23} fill="#FFC56A" opacity={0.55 + 0.45 * her} />
      {her > 0.01 ? <circle cx={w.x} cy={w.y} r={23 + 40 * her} fill={rgba("#FFC56A", 0.18 * her)} /> : null}
      <path d={`M ${w.x - 23} ${w.y} L ${w.x + 23} ${w.y} M ${w.x} ${w.y - 23} L ${w.x} ${w.y + 23}`} stroke="#5A4BB0" strokeWidth={4} />
      {/* the ground */}
      <circle cx={960} cy={cy} r={HORIZON_R} fill="url(#hz-ground)" />
      <circle cx={960} cy={cy} r={HORIZON_R} fill="none" stroke="#FF8A5A" strokeWidth={3} opacity={0.35 + 0.05 * Math.sin(frame / 30)} />
    </svg>
  );
};
