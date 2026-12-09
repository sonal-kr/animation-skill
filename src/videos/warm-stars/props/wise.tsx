/**
 * Part 10 · S32 — WISE (2009), the sharper infrared telescope, and the 100,000 galaxies it let one team check for
 * Type III empires. WISE: a white cryostat cylinder with a short slanted sun-collar on a gold hexagonal bus, one long
 * flat solar wing. The sky: one field drawn twice — soft blobs (what IRAS saw) and crisp points and little galaxies
 * (what WISE sees) — split at a wipe line that follows WISE across. Galaxies: tilted two-arm spirals and soft
 * ellipticals; `heat` 0..1 repaints one in heat colours (a galaxy wrapped in swarms). Plain SVG.
 */
import React from "react";
import { rand, rgba } from "../../../components/hybrid-kit";
import { HEAT_STOPS } from "./thermal";

const SVG: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };
const mix = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const A = p(a);
  const B = p(b);
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(",")})`;
};

// ─── WISE ─────────────────────────────────────────────────────────────────────
/** about 380 px tall at s = 1, centred on the cylinder */
export const Wise: React.FC<{ x: number; y: number; s: number; rot: number; frame: number }> = ({ x, y, s, rot, frame }) => {
  if (s <= 0.01) return null;
  return (
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <linearGradient id="wi-cyl" x1="0" x2="1">
          <stop offset="0" stopColor="#B9B2E6" />
          <stop offset="0.4" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#8A80C8" />
        </linearGradient>
        <linearGradient id="wi-bus" x1="0" x2="1">
          <stop offset="0" stopColor="#A8742A" />
          <stop offset="0.5" stopColor="#FFD86A" />
          <stop offset="1" stopColor="#C9902A" />
        </linearGradient>
        <linearGradient id="wi-panel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3B7BFF" />
          <stop offset="1" stopColor="#1E2A8E" />
        </linearGradient>
      </defs>
      <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
        {/* the long flat solar wing (trailing) */}
        <rect x={96} y={86} width={34} height={14} rx={6} fill="#8A80C8" />
        <g transform="translate(128 93) rotate(-8)">
          <rect x={0} y={-34} width={300} height={68} rx={14} fill="url(#wi-panel)" />
          {[1, 2, 3, 4, 5].map((k) => (
            <line key={k} x1={k * 50} y1={-32} x2={k * 50} y2={32} stroke="#7FB0FF" strokeWidth={3} opacity={0.55} />
          ))}
          <line x1={4} y1={0} x2={296} y2={0} stroke="#7FB0FF" strokeWidth={3} opacity={0.55} />
          <rect x={0} y={-34} width={300} height={12} rx={6} fill="#BFD6FF" opacity={0.35} />
        </g>
        {/* hexagonal gold bus */}
        <path d="M -110 70 L 110 70 L 130 120 L 110 170 L -110 170 L -130 120 Z" fill="url(#wi-bus)" />
        <path d="M -110 70 L 110 70 L 118 90 L -118 90 Z" fill="#FFE9A6" opacity={0.55} />
        {/* small dish under the bus */}
        <path d="M -40 170 Q 0 214 40 170 Z" fill="#E9E4FF" />
        {/* the cryostat cylinder */}
        <rect x={-92} y={-170} width={184} height={250} rx={36} fill="url(#wi-cyl)" />
        {[-120, -60, 0].map((yy) => (
          <rect key={yy} x={-92} y={yy} width={184} height={10} rx={5} fill="#8A80C8" opacity={0.45} />
        ))}
        {/* slanted sun-collar with the dark aperture */}
        <path d="M -92 -160 L -92 -196 L 92 -228 L 92 -160 Z" fill="url(#wi-cyl)" />
        <ellipse cx={0} cy={-200} rx={80} ry={18} transform="rotate(-10 0 -200)" fill="#160838" />
        <ellipse cx={0} cy={-200} rx={56} ry={11} transform="rotate(-10 0 -200)" fill={rgba("#2FD5C8", 0.35 + 0.15 * Math.sin(frame / 8))} />
        <path d="M -92 -196 L 92 -228" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity={0.6} />
      </g>
    </svg>
  );
};

// ─── galaxies ─────────────────────────────────────────────────────────────────
const armPath = (r: number, phase: number) => {
  const pts = Array.from({ length: 26 }, (_, k) => {
    const t = k / 25;
    const a = phase + t * 3.4;
    const rr = r * (0.12 + 0.88 * t);
    return `${(Math.cos(a) * rr).toFixed(1)} ${(Math.sin(a) * rr).toFixed(1)}`;
  });
  return `M ${pts.join(" L ")}`;
};

/** a little galaxy at (x, y), radius r; kind 0 = spiral, 1 = elliptical; `heat` 0..1 → heat colours */
export const Galaxy: React.FC<{ x: number; y: number; r: number; rot: number; tilt: number; kind: number; heat?: number; o?: number; hue?: number }> = ({ x, y, r, rot, tilt, kind, heat = 0, o = 1, hue = 0 }) => {
  const arm = mix(hue > 0.5 ? "#C9B8FF" : "#9FD8FF", HEAT_STOPS[4], heat);
  const arm2 = mix("#F2EEFF", HEAT_STOPS[5], heat);
  const core = mix("#FFF6DA", "#FFB45A", heat);
  const halo = mix("#7B9BFF", HEAT_STOPS[3], heat);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(1 ${tilt})`} opacity={o}>
      <ellipse cx={0} cy={0} rx={r * 1.15} ry={r * 1.15} fill={halo} opacity={0.18 + 0.12 * heat} />
      {kind === 0 ? (
        <g>
          {[0, Math.PI].map((ph) => (
            <g key={ph}>
              <path d={armPath(r, ph)} stroke={arm} strokeWidth={Math.max(1.5, r * 0.26)} fill="none" strokeLinecap="round" opacity={0.7} />
              <path d={armPath(r, ph)} stroke={arm2} strokeWidth={Math.max(1, r * 0.09)} fill="none" strokeLinecap="round" opacity={0.75} />
            </g>
          ))}
          <ellipse cx={0} cy={0} rx={r * 0.3} ry={r * 0.3} fill={core} />
        </g>
      ) : (
        <g>
          <ellipse cx={0} cy={0} rx={r * 0.95} ry={r * 0.62} fill={arm} opacity={0.45} />
          <ellipse cx={0} cy={0} rx={r * 0.6} ry={r * 0.4} fill={arm2} opacity={0.55} />
          <ellipse cx={0} cy={0} rx={r * 0.26} ry={r * 0.2} fill={core} />
        </g>
      )}
    </g>
  );
};

// ─── the field ────────────────────────────────────────────────────────────────
/** field objects in "field" coords centred on (0,0); screen = centre + zoom·p */
export const GALAXIES = Array.from({ length: 230 }, (_, i) => {
  // spread over a wide field, a little denser near the middle
  const a = rand(`gx-a${i}`, 0, Math.PI * 2);
  const d = Math.pow(rand(`gx-d${i}`, 0, 1), 0.8);
  return {
    x: Math.cos(a) * d * 2300,
    y: Math.sin(a) * d * 1300,
    r: rand(`gx-r${i}`, 12, 34) * (i < 16 ? 1.8 : 1),
    rot: rand(`gx-rot${i}`, 0, 360),
    tilt: rand(`gx-t${i}`, 0.35, 1),
    kind: rand(`gx-k${i}`, 0, 1) < 0.62 ? 0 : 1,
    hue: rand(`gx-h${i}`, 0, 1),
    dist: d,
  };
});
const STARS = Array.from({ length: 160 }, (_, i) => ({ x: rand(`ws-x${i}`, -1100, 1100), y: rand(`ws-y${i}`, -620, 620), r: rand(`ws-r${i}`, 1.5, 4) }));

/**
 * The sky field. `zoom` scales it about (960, 540); `wipe` = screen x of the sharpening line (right of it = WISE,
 * sharp; left = IRAS, blurred); `checked` 0..1 radius fraction of the "checked" sweep; `pop` 0..1 how many galaxies.
 */
export const SkyField: React.FC<{ frame: number; zoom: number; wipe: number; checked: number; pop: number }> = ({ frame, zoom, wipe, checked, pop }) => {
  const T = `translate(960 540) scale(${zoom})`;
  const shown = (g: (typeof GALAXIES)[number]) => g.dist <= 0.3 || g.dist <= pop;
  const content = (sharp: boolean) => (
    <g transform={T}>
      {STARS.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={(sharp ? s.r : s.r * 4) / Math.sqrt(zoom)} fill={i % 5 === 0 ? "#FFC9A0" : "#F2EEFF"} opacity={sharp ? 0.75 + 0.25 * Math.sin(frame / 17 + i) : 0.5} />
      ))}
      {GALAXIES.map((g, i) => {
        if (!shown(g)) return null;
        const born = g.dist <= 0.3 ? 1 : Math.min(1, (pop - g.dist) * 12);
        return sharp ? (
          <Galaxy key={i} x={g.x} y={g.y} r={g.r * (0.6 + 0.4 * born)} rot={g.rot + frame * 0.03} tilt={g.tilt} kind={g.kind} hue={g.hue} o={born} />
        ) : (
          <ellipse key={i} cx={g.x} cy={g.y} rx={g.r * 1.6} ry={g.r * 1.6 * g.tilt} fill={g.hue > 0.5 ? "#B3A4F5" : "#8FB8FF"} opacity={0.55} />
        );
      })}
    </g>
  );
  const ringR = checked * 1500;
  return (
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <filter id="sf-blur" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation={11} />
        </filter>
        <clipPath id="sf-left">
          <rect x={-2000} y={-2000} width={Math.max(0, wipe + 2000)} height={6000} />
        </clipPath>
        <clipPath id="sf-right">
          <rect x={wipe} y={-2000} width={6000} height={6000} />
        </clipPath>
      </defs>
      <g clipPath="url(#sf-left)" filter="url(#sf-blur)">
        {content(false)}
      </g>
      <g clipPath="url(#sf-right)">{content(true)}</g>
      {wipe > -40 && wipe < 1960 ? (
        <g>
          <rect x={wipe - 3} y={0} width={6} height={1080} fill="#7FF0E2" opacity={0.85} />
          <rect x={wipe} y={0} width={60} height={1080} fill="#2FD5C8" opacity={0.12} />
        </g>
      ) : null}
      {/* the "checked" sweep: a ring and ticks on every galaxy it has passed */}
      {checked > 0.001 && checked < 0.999 ? <circle cx={960} cy={540} r={ringR * zoom} fill="none" stroke="#7FF0E2" strokeWidth={5} opacity={0.6 * (1 - checked)} /> : null}
      {checked > 0.001 ? (
        <g transform={T}>
          {GALAXIES.map((g, i) => {
            if (!shown(g)) return null;
            const d = Math.hypot(g.x, g.y);
            if (d > ringR) return null;
            const age = Math.min(1, (ringR - d) / 220);
            return <circle key={i} cx={g.x} cy={g.y} r={(g.r * 1.5 + 10) * (1.3 - 0.3 * age)} fill="none" stroke="#7FF0E2" strokeWidth={3 / zoom} opacity={0.65 * (1 - 0.55 * age)} />;
          })}
        </g>
      ) : null}
    </svg>
  );
};

// ─── the Type III wanted card ─────────────────────────────────────────────────
export const T3 = { x: 1470, y: 470, w: 560, h: 620 };
/** `heat` repaints the galaxy; `shrink` 0..1 collapses it to one dot; `stamp` 0..1 ✗ */
export const TypeThreeCard: React.FC<{ frame: number; o: number; s: number; heat: number; shrink: number; stamp: number; cardO: number }> = ({ frame, o, s, heat, shrink, stamp, cardO }) => {
  if (o <= 0.01) return null;
  const { x, y, w, h } = T3;
  const gs = 1 - 0.97 * shrink;
  return (
    <svg width={1920} height={1080} style={{ ...SVG, opacity: o }}>
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <g opacity={cardO}>
          <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={44} fill="rgba(30,10,52,0.92)" stroke="#D8CCFF" strokeWidth={6} />
          <rect x={-w / 2} y={-h / 2} width={w} height={28} rx={14} fill="#D8CCFF" opacity={0.18} />
        </g>
        <g transform={`scale(${gs})`}>
          <ellipse cx={0} cy={10} rx={260} ry={260} fill={mix("#3B5BFF", HEAT_STOPS[3], heat)} opacity={0.1 + 0.18 * heat * (0.8 + 0.2 * Math.sin(frame / 9))} />
          <Galaxy x={0} y={10} r={200} rot={-20 + frame * 0.08} tilt={0.72} kind={0} heat={heat} />
        </g>
        {shrink > 0.6 ? <circle cx={0} cy={10} r={9} fill="#FFF3B0" opacity={Math.min(1, (shrink - 0.6) * 4)} /> : null}
        {stamp > 0.01 ? (
          <g transform={`rotate(-12) scale(${1.6 - 0.6 * Math.min(1, stamp)})`} opacity={Math.min(1, stamp * 1.5) * (1 - shrink)}>
            <rect x={-200} y={-110} width={400} height={220} rx={30} fill="none" stroke="#E0303A" strokeWidth={14} />
            <path d="M -70 -60 L 70 60 M -70 60 L 70 -60" stroke="#E0303A" strokeWidth={20} strokeLinecap="round" />
          </g>
        ) : null}
      </g>
    </svg>
  );
};
