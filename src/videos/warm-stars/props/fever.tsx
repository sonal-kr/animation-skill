/**
 * Part 9 · S29 — the swarm as people imagine it (a glittering machine) and as an infrared camera sees it
 * (a star with a fever: a small, slightly dim core in a warm halo of heat bands). Stage coordinates; the caller
 * applies the camera. The HUD is drawn in screen space.
 */
import React from "react";
import { rand, rgba } from "../../../components/hybrid-kit";
import { FONT } from "./space";
import { HEAT_STOPS } from "./thermal";

const SVG: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };
export const FSTAR = { x: 960, y: 500, r: 78 };

type Ring = { rx: number; ry: number; tilt: number; n: number; speed: number; ph: number };
const RINGS: Ring[] = [
  { rx: 250, ry: 74, tilt: -16, n: 30, speed: 1 / 90, ph: 0 },
  { rx: 330, ry: 120, tilt: 14, n: 38, speed: -1 / 120, ph: 1.3 },
  { rx: 410, ry: 92, tilt: 34, n: 46, speed: 1 / 150, ph: 2.1 },
  { rx: 480, ry: 150, tilt: -4, n: 52, speed: -1 / 170, ph: 0.6 },
];
const ringPt = (r: Ring, a: number) => {
  const t = (r.tilt * Math.PI) / 180;
  const x = Math.cos(a) * r.rx;
  const y = Math.sin(a) * r.ry;
  return { x: FSTAR.x + x * Math.cos(t) - y * Math.sin(t), y: FSTAR.y + x * Math.sin(t) + y * Math.cos(t), front: Math.sin(a) > 0 };
};

/** one half (back or front) of the glittering rings */
const RingHalf: React.FC<{ frame: number; front: boolean; glitter: number }> = ({ frame, front, glitter }) => (
  <g>
    {RINGS.map((r, ri) => (
      <g key={ri}>
        {Array.from({ length: r.n }, (_, i) => {
          const a = r.ph + (i / r.n) * Math.PI * 2 + frame * r.speed;
          const p = ringPt(r, a);
          if (p.front !== front) return null;
          const glint = Math.pow(Math.max(0, Math.sin(a * 3 + frame / 9 + i)), 10) * glitter;
          const w = 34;
          const h = 22;
          const shade = front ? "#F2C24A" : "#A8742A";
          return (
            <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${r.tilt + Math.cos(a) * 20})`}>
              <path d={`M ${-w / 2} 0 L 0 ${-h / 2} L ${w / 2} 0 L 0 ${h / 2} Z`} fill={shade} />
              <path d={`M ${-w / 2} 0 L 0 ${-h / 2} L ${w / 2} 0 Z`} fill="#FFF0B0" opacity={front ? 0.45 : 0.15} />
              {glint > 0.05 ? (
                <g opacity={glint}>
                  <path d="M 0 -34 L 5 -5 L 34 0 L 5 5 L 0 34 L -5 5 L -34 0 L -5 -5 Z" fill="#FFFDF0" />
                  <circle cx={0} cy={0} r={10} fill="#FFF6C8" opacity={0.8} />
                </g>
              ) : null}
            </g>
          );
        })}
      </g>
    ))}
  </g>
);

/** the swarm as a glittering sci-fi machine: star, three gold rings, glints, beacons, a sweep of light */
export const GlitterSwarm: React.FC<{ frame: number; glitter: number; sweep: number }> = ({ frame, glitter, sweep }) => (
  <svg width={1920} height={1080} style={SVG}>
    <defs>
      <radialGradient id="gs-star" cx="0.4" cy="0.38" r="0.7">
        <stop offset="0" stopColor="#FFE2B0" />
        <stop offset="0.45" stopColor="#FF8A3A" />
        <stop offset="1" stopColor="#D8304A" />
      </radialGradient>
      <linearGradient id="gs-sweep" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#FFFDF0" stopOpacity="0" />
        <stop offset="0.5" stopColor="#FFFDF0" stopOpacity="0.55" />
        <stop offset="1" stopColor="#FFFDF0" stopOpacity="0" />
      </linearGradient>
    </defs>
    {RINGS.map((r, ri) => (
      <ellipse key={ri} cx={FSTAR.x} cy={FSTAR.y} rx={r.rx} ry={r.ry} transform={`rotate(${r.tilt} ${FSTAR.x} ${FSTAR.y})`} fill="none" stroke="#E8B84A" strokeWidth={7} opacity={0.45} />
    ))}
    <RingHalf frame={frame} front={false} glitter={glitter * 0.6} />
    <circle cx={FSTAR.x} cy={FSTAR.y} r={FSTAR.r * 2.2} fill={rgba("#FF6A3A", 0.16)} />
    <ellipse cx={FSTAR.x} cy={FSTAR.y} rx={520} ry={260} fill={rgba("#FFD86A", 0.07 * glitter)} />
    <circle cx={FSTAR.x} cy={FSTAR.y} r={FSTAR.r} fill="url(#gs-star)" />
    <RingHalf frame={frame} front={true} glitter={glitter} />
    {/* blinking beacons on the rings: "machine" */}
    {[0.3, 2.2, 4.1, 5.3].map((a, i) => {
      const p = ringPt(RINGS[i % 3], a + frame * RINGS[i % 3].speed);
      const on = (Math.floor(frame / 18) + i) % 3 === 0;
      return <circle key={i} cx={p.x} cy={p.y} r={7} fill={i % 2 ? "#2FE8A0" : "#FF3D6A"} opacity={on ? 0.95 * glitter : 0.25 * glitter} />;
    })}
    {/* floating sparkles */}
    {Array.from({ length: 30 }, (_, i) => {
      const x = FSTAR.x + rand(`gs-x${i}`, -520, 520);
      const y = FSTAR.y + rand(`gs-y${i}`, -260, 260);
      const tw = Math.pow(Math.max(0, Math.sin(frame / 11 + rand(`gs-p${i}`, 0, 6.28))), 6) * glitter;
      const s = rand(`gs-s${i}`, 0.7, 1.6) * tw;
      return tw > 0.04 ? <path key={i} transform={`translate(${x} ${y}) scale(${s})`} d="M 0 -22 L 3 -3 L 22 0 L 3 3 L 0 22 L -3 3 L -22 0 L -3 -3 Z" fill="#FFF6C8" /> : null;
    })}
    {sweep > 0 && sweep < 1 ? (
      <rect x={FSTAR.x - 700 + sweep * 1400 - 90} y={FSTAR.y - 400} width={180} height={800} fill="url(#gs-sweep)" transform={`rotate(24 ${FSTAR.x} ${FSTAR.y})`} />
    ) : null}
  </svg>
);

// ─── the infrared view ─────────────────────────────────────────────────────────
/** isotherm band radii (outer → inner), as fractions of the halo radius */
const BANDS = [1, 0.8, 0.62, 0.46, 0.32];
const BAND_COL = [HEAT_STOPS[2], HEAT_STOPS[3], HEAT_STOPS[4], HEAT_STOPS[5], "#FFC96A"];
/** a slightly wobbly closed band outline (heat contours are never perfect circles) */
export const bandPath = (cx: number, cy: number, r: number, k: number, wob = 1) => {
  const n = 72;
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    const w = 1 + wob * (0.016 * Math.sin(a * 3 + k * 1.7) + 0.01 * Math.sin(a * 5 - k));
    return `${(cx + Math.cos(a) * r * w).toFixed(1)} ${(cy + Math.sin(a) * r * 1.06 * w).toFixed(1)}`;
  });
  return `M ${pts.join(" L ")} Z`;
};

/**
 * The star as the infrared camera sees it. `halo` = halo radius (stage px), `core` 0..1 core size/brightness
 * (1 = normal), `fever` 0..1 throb, `dimRing` 0..1 shows the dashed "normal" core outline.
 */
export const ThermalStar: React.FC<{ frame: number; halo: number; core: number; fever: number; dimRing: number; o?: number }> = ({ frame, halo, core, fever, dimRing, o = 1 }) => {
  const throb = 1 + 0.05 * fever * Math.sin(frame / 6);
  const R = halo * throb;
  const cr = FSTAR.r * 0.62 * (0.55 + 0.45 * core);
  return (
    <svg width={1920} height={1080} style={{ ...SVG, opacity: o }}>
      <defs>
        <radialGradient id="ts-haze">
          <stop offset="0.5" stopColor={HEAT_STOPS[2]} stopOpacity="0.5" />
          <stop offset="1" stopColor={HEAT_STOPS[1]} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={FSTAR.x} cy={FSTAR.y} r={R * 1.5} fill="url(#ts-haze)" />
      {BANDS.map((b, i) => (
        <path key={i} d={bandPath(FSTAR.x, FSTAR.y, R * b, i + frame / 40)} fill={BAND_COL[i]} opacity={0.92} />
      ))}
      {fever > 0.01 ? <path d={bandPath(FSTAR.x, FSTAR.y, R * 1.02, frame / 40)} fill="none" stroke="#FF3D6A" strokeWidth={6} opacity={0.5 * fever * (0.5 + 0.5 * Math.sin(frame / 6))} /> : null}
      <circle cx={FSTAR.x} cy={FSTAR.y} r={cr * 1.5} fill="#FFE9A6" opacity={0.6 + 0.3 * core} />
      <circle cx={FSTAR.x} cy={FSTAR.y} r={cr} fill="#FFFBEA" opacity={0.55 + 0.45 * core} />
      {dimRing > 0.01 ? <circle cx={FSTAR.x} cy={FSTAR.y} r={FSTAR.r * 0.62 * 1.5} fill="none" stroke="#F2EEFF" strokeWidth={4} strokeDasharray="10 9" opacity={0.85 * dimRing} /> : null}
    </svg>
  );
};

/** cold sky in infrared: faint purple specks */
export const ColdSky: React.FC<{ frame: number }> = ({ frame }) => (
  <svg width={1920} height={1080} style={SVG}>
    <rect x={-600} y={-400} width={3120} height={1880} fill="#0C0524" />
    {Array.from({ length: 90 }, (_, i) => (
      <circle key={i} cx={rand(`cs-x${i}`, -500, 2420)} cy={rand(`cs-y${i}`, -300, 1380)} r={rand(`cs-r${i}`, 1.5, 4)} fill={HEAT_STOPS[2 + (i % 2)]} opacity={0.35 + 0.15 * Math.sin(frame / 30 + i)} />
    ))}
  </svg>
);

// ─── the camera HUD (screen space) ─────────────────────────────────────────────
export const IrHud: React.FC<{ frame: number; slam: number; warmup: number; fever: number }> = ({ frame, slam, warmup, fever }) => {
  if (slam <= 0.01) return null;
  const k = 1 + 0.35 * (1 - Math.min(1, slam));
  const inset = 64;
  const arm = 110;
  const corner = (x: number, y: number, sx: number, sy: number) => `M ${x + sx * arm} ${y} L ${x + sx * 18} ${y} Q ${x} ${y} ${x} ${y + sy * 18} L ${x} ${y + sy * arm}`;
  const recOn = Math.floor(frame / 20) % 2 === 0;
  const feverOn = fever > 0.01 && Math.floor(frame / 12) % 2 === 0;
  return (
    <svg width={1920} height={1080} style={{ ...SVG, opacity: Math.min(1, slam * 1.4) }}>
      <g transform={`translate(960 540) scale(${k}) translate(-960 -540)`}>
        {[corner(inset, inset, 1, 1), corner(1920 - inset, inset, -1, 1), corner(inset, 1080 - inset, 1, -1), corner(1920 - inset, 1080 - inset, -1, -1)].map((d, i) => (
          <path key={i} d={d} stroke="#F2EEFF" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        ))}
      </g>
      <g opacity={Math.min(1, slam)}>
        <rect x={112} y={104} width={150} height={60} rx={30} fill="rgba(12,6,30,0.78)" />
        <circle cx={146} cy={134} r={12} fill="#FF3D6A" opacity={recOn ? 1 : 0.3} />
        <text x={172} y={146} fontFamily={FONT} fontWeight={900} fontSize={34} fill="#F2EEFF" letterSpacing="0.06em">
          IR
        </text>
        {/* warm-up bar → fever alarm */}
        {fever <= 0.01 ? (
          <g>
            <rect x={1520} y={116} width={288} height={36} rx={18} fill="rgba(12,6,30,0.78)" />
            <rect x={1528} y={124} width={272 * Math.max(0, Math.min(1, warmup))} height={20} rx={10} fill={warmup >= 1 ? "#FF9A3A" : "#D8CCFF"} />
          </g>
        ) : (
          <g transform={`translate(1664 134) scale(${Math.min(1.08, fever)})`}>
            <rect x={-150} y={-32} width={300} height={64} rx={32} fill={feverOn ? "#FF2A5A" : "#8A1A3A"} />
            <text x={0} y={12} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill="#FFF3F8" letterSpacing="0.1em">
              FEVER
            </text>
          </g>
        )}
      </g>
    </svg>
  );
};

/** a medical fever thermometer (glass tube, red line) that pops beside the star; `level` 0..1 */
export const FeverThermo: React.FC<{ x: number; y: number; s: number; level: number; frame: number }> = ({ x, y, s, level, frame }) => {
  if (s <= 0.01) return null;
  const len = 230;
  const top = -len / 2;
  const fill = len * 0.82 * level;
  return (
    <svg width={1920} height={1080} style={SVG}>
      <g transform={`translate(${x} ${y}) rotate(-28) scale(${s})`}>
        <rect x={-20} y={top - 10} width={40} height={len + 20} rx={20} fill="#F2EEFF" />
        <rect x={-9} y={top + len * 0.82 - fill + 10} width={18} height={fill + 10} rx={9} fill="#FF2A5A" />
        <circle cx={0} cy={len / 2 + 14} r={30} fill="#F2EEFF" />
        <circle cx={0} cy={len / 2 + 14} r={20} fill="#FF2A5A" />
        {[0.2, 0.4, 0.6].map((t) => (
          <line key={t} x1={12} y1={top + len * t} x2={22} y2={top + len * t} stroke="#9A8AD0" strokeWidth={4} strokeLinecap="round" />
        ))}
        <circle cx={-8} cy={len / 2 + 8} r={6} fill="#FFFFFF" opacity={0.5} />
        {level > 0.85 ? <circle cx={0} cy={top + len * 0.82 - fill + 10} r={14 + 3 * Math.sin(frame / 5)} fill="#FF2A5A" opacity={0.3} /> : null}
      </g>
    </svg>
  );
};

/** the two "vital signs" under the star: VISIBLE (normal ≈ 0.78) and INFRARED (normal ≈ 0.22) */
export const Vitals: React.FC<{ o: number; vis: number; ir: number; visHi: number; irHi: number }> = ({ o, vis, ir, visHi, irHi }) => {
  if (o <= 0.01) return null;
  const x0 = 640;
  const w = 640;
  const bar = (y: number, label: string, v: number, normal: number, col: string, hi: number, note: string) => (
    <g>
      {hi > 0.01 ? (
        <g transform={`translate(${x0 + w + 26} ${y}) scale(${Math.min(1.08, hi * 1.2)})`}>
          <rect x={0} y={-26} width={note.length * 19 + 40} height={52} rx={26} fill={col} />
          <text x={20} y={11} fontFamily={FONT} fontWeight={900} fontSize={31} fill="#1E0C2E">
            {note}
          </text>
        </g>
      ) : null}
      <text x={x0 - 26} y={y + 12} textAnchor="end" fontFamily={FONT} fontWeight={900} fontSize={30} letterSpacing="0.08em" fill={col} opacity={0.7 + 0.3 * hi}>
        {label}
      </text>
      <rect x={x0} y={y - 18} width={w} height={36} rx={18} fill="rgba(12,6,30,0.8)" />
      <rect x={x0 + 6} y={y - 12} width={(w - 12) * Math.max(0.02, Math.min(1, v))} height={24} rx={12} fill={col} />
      <line x1={x0 + 6 + (w - 12) * normal} y1={y - 30} x2={x0 + 6 + (w - 12) * normal} y2={y + 30} stroke="#F2EEFF" strokeWidth={4} strokeDasharray="7 6" opacity={0.85} />
    </g>
  );
  return (
    <svg width={1920} height={1080} style={{ ...SVG, opacity: o }}>
      {bar(856, "VISIBLE", vis, 0.78, "#D8CCFF", visHi, "▼ too dim")}
      {bar(936, "INFRARED", ir, 0.22, "#FF9A3A", irHi, "▲ extra warm")}
    </svg>
  );
};
