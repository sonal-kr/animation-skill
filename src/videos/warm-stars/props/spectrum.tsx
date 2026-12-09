/**
 * Part 8 · S27 — one collector up close (sun side catching short visible waves, back side leaking long heat
 * waves), the thermometer (kelvin), and the glow curve on a log wavelength axis that peaks at ≈ 10 µm for a
 * ~300 K object (Wien: 2898 µm·K / 300 K ≈ 9.7 µm). Plain SVG in stage coordinates (the caller applies the camera).
 */
import React from "react";
import { rand, rgba } from "../../../components/hybrid-kit";
import { FONT } from "./space";

export const PANEL = { x: 600, y: 400, h: 330, w: 20, face: 190 };
export const THERMO = { x: 1480, top: 170, bot: 590, bulb: 48, kMax: 1500 };
export const GRAPH = { x0: 250, w: 1400, base: 1000, h: 330 };
const SVG: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };
const lerpC = (a: string, b: string, t: number) => {
  const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16);
  const c = [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * t));
  return `#${c.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
};

/** the collector, big: a broad gold mirror sail seen three-quarter on (its face turned to the star on the left),
 *  its thin edge on the right; `heat` 0..1 warms it (edge glows, a heat halo) */
export const BigPanel: React.FC<{ heat: number; lit: number; frame: number }> = ({ heat, lit, frame }) => {
  const { x, y, h, w, face } = PANEL;
  const edge = lerpC("#A8742A", "#FF5A3A", heat);
  const faceTop = (u: number) => ({ x: x - face * (1 - u), y: y - h / 2 + 56 * (1 - u) });
  const faceBot = (u: number) => ({ x: x - face * (1 - u), y: y + h / 2 - 56 * (1 - u) });
  const fp = `M ${x - face} ${y - h / 2 + 56} L ${x} ${y - h / 2} L ${x} ${y + h / 2} L ${x - face} ${y + h / 2 - 56} Z`;
  return (
    <svg width={1920} height={1080} style={SVG}>
      {heat > 0.01 ? <ellipse cx={x - face * 0.35} cy={y} rx={face * 0.95 + 40 * heat} ry={h * 0.66} fill={rgba("#FF5A3A", 0.2 * heat * (0.9 + 0.1 * Math.sin(frame / 9)))} /> : null}
      {/* strut */}
      <rect x={x - 8} y={y + h / 2 - 6} width={16} height={150} rx={8} fill="#5A3A2A" />
      {/* thin edge (away side) */}
      <path d={`M ${x} ${y - h / 2} L ${x + w} ${y - h / 2 + 8} L ${x + w} ${y + h / 2 - 8} L ${x} ${y + h / 2} Z`} fill={edge} />
      {/* the face that catches the starlight */}
      <path d={fp} fill={lit > 0.5 ? "#F2C24A" : "#D29A3A"} />
      <path d={fp} fill="#FF7A3A" opacity={0.28 * heat} />
      {[1, 2].map((k) => {
        const t = faceTop(k / 3);
        const bt = faceBot(k / 3);
        return <line key={`v${k}`} x1={t.x} y1={t.y} x2={bt.x} y2={bt.y} stroke="#9A6A1A" strokeWidth={3} opacity={0.55} />;
      })}
      {[1, 2, 3, 4].map((k) => {
        const u = k / 5;
        return <line key={`h${k}`} x1={x - face} y1={y - h / 2 + 56 + (h - 112) * u} x2={x} y2={y - h / 2 + h * u} stroke="#9A6A1A" strokeWidth={3} opacity={0.55} />;
      })}
      <path d={`M ${x - face} ${y - h / 2 + 56} L ${x} ${y - h / 2} L ${x} ${y - h / 2 + 70} L ${x - face} ${y - h / 2 + 116} Z`} fill="#FFF6C8" opacity={0.25 + 0.35 * lit} />
      <path d={fp} fill="none" stroke="#FFE9A6" strokeWidth={3} strokeLinejoin="round" opacity={0.6} />
    </svg>
  );
};

const RAY_COLS = ["#7B4BFF", "#3B7BFF", "#2FD5A0", "#FFE36A", "#FF8A3D", "#E8283A"];

/** short visible waves arriving from the star (left) and stopping on the panel's face, with sparks */
export const VisibleIn: React.FC<{ frame: number; o: number }> = ({ frame, o }) => {
  if (o <= 0.01) return null;
  const xEnd = PANEL.x - PANEL.face + 30;
  return (
    <svg width={1920} height={1080} style={SVG}>
      {Array.from({ length: 9 }, (_, i) => {
        const yy = PANEL.y - 140 + i * 35;
        const span = xEnd + 260;
        const head = -260 + ((frame * 5 + rand(`vi${i}`) * span) % span);
        const len = 90;
        const pts = Array.from({ length: 24 }, (_, k) => {
          const xx = Math.min(xEnd, head - len + (k / 23) * len);
          return `${xx},${yy + Math.sin((xx / 11) * Math.PI) * 7}`;
        }).join(" ");
        const near = Math.max(0, 1 - (xEnd - head) / 30);
        return (
          <g key={i} opacity={o}>
            <polyline points={pts} fill="none" stroke={RAY_COLS[i % 6]} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
            {near > 0.05 && head <= xEnd + 60 ? <circle cx={xEnd} cy={yy} r={5 + 10 * near} fill="#FFF3B0" opacity={near} /> : null}
          </g>
        );
      })}
    </svg>
  );
};

/** long heat waves leaving the back face to the right; `o` opacity, `reach` 0..1 how far they have got */
export const HeatOut: React.FC<{ frame: number; o: number; reach: number }> = ({ frame, o, reach }) => {
  if (o <= 0.01) return null;
  const x0 = PANEL.x + PANEL.w + 12;
  const xMax = x0 + 700 * reach;
  return (
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <linearGradient id="ho-g" x1="0" x2="1">
          <stop offset="0" stopColor="#FF9A3A" />
          <stop offset="0.5" stopColor="#F04E5A" />
          <stop offset="1" stopColor="#AE2A8E" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {[-110, 0, 110].map((dy, i) => {
        const yy = PANEL.y + dy;
        const ph = frame * 2.2 + i * 40;
        const pts = Array.from({ length: 80 }, (_, k) => {
          const xx = x0 + (k / 79) * (xMax - x0);
          return `${xx},${yy + Math.sin(((xx - ph) / 120) * Math.PI * 2) * 22}`;
        }).join(" ");
        return <polyline key={i} points={pts} fill="none" stroke="url(#ho-g)" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" opacity={o * 0.9} />;
      })}
    </svg>
  );
};

/** energy used: gold pulses running down a cable out of frame (toward her world) */
export const PowerLine: React.FC<{ frame: number; o: number }> = ({ frame, o }) => {
  if (o <= 0.01) return null;
  const a = { x: PANEL.x, y: PANEL.y + PANEL.h / 2 + 140 };
  const b = { x: 120, y: 1160 };
  return (
    <svg width={1920} height={1080} style={{ ...SVG, opacity: o }}>
      <path d={`M ${a.x} ${a.y} Q ${a.x - 60} ${b.y - 120} ${b.x} ${b.y}`} stroke="#5A3A2A" strokeWidth={10} fill="none" strokeLinecap="round" />
      {Array.from({ length: 5 }, (_, k) => {
        const t = ((frame / 40 + k / 5) % 1);
        const q = (u: number) => (1 - u) * (1 - u);
        const x = q(t) * a.x + 2 * (1 - t) * t * (a.x - 60) + t * t * b.x;
        const y = q(t) * a.y + 2 * (1 - t) * t * (b.y - 120) + t * t * b.y;
        return <circle key={k} cx={x} cy={y} r={9} fill="#FFE36A" opacity={Math.sin(t * Math.PI)} />;
      })}
    </svg>
  );
};

/** the thermometer (kelvin): mercury at `T`, a ✗ on "scorching", a band from 300 to `bandTo` */
export const Thermometer: React.FC<{ T: number; o: number; x: number; band: number; frame: number }> = ({ T, o, x, band, frame }) => {
  if (o <= 0.01) return null;
  const { x: tx, top, bot, bulb, kMax } = THERMO;
  const yOf = (k: number) => bot - (k / kMax) * (bot - top);
  const yT = yOf(Math.max(0, Math.min(kMax, T)));
  return (
    <svg width={1920} height={1080} style={{ ...SVG, opacity: o }}>
      <rect x={tx - 22} y={top - 22} width={44} height={bot - top + 40} rx={22} fill="#F2EEFF" />
      <circle cx={tx} cy={bot + bulb * 0.6} r={bulb} fill="#F2EEFF" />
      <rect x={tx - 11} y={yT} width={22} height={bot - yT + 20} rx={11} fill="#FF2A5A" />
      <circle cx={tx} cy={bot + bulb * 0.6} r={bulb - 12} fill="#FF2A5A" />
      <circle cx={tx - 14} cy={bot + bulb * 0.4} r={10} fill="#FFFFFF" opacity={0.4} />
      {band > 0.01 ? <rect x={tx - 30} y={yOf(300 + 400 * band)} width={60} height={yOf(300) - yOf(300 + 400 * band)} rx={14} fill="#FFE36A" fillOpacity={0.18} stroke="#FFE36A" strokeWidth={4} /> : null}
      {[300, 600, 1000, 1500].map((k) => (
        <g key={k}>
          <line x1={tx - 40} y1={yOf(k)} x2={tx - 24} y2={yOf(k)} stroke="#F2EEFF" strokeWidth={4} strokeLinecap="round" />
          <text x={tx - 52} y={yOf(k) + 10} textAnchor="end" fontFamily={FONT} fontWeight={900} fontSize={28} fill="#F2EEFF" opacity={0.85}>
            {k} K
          </text>
        </g>
      ))}
      <text x={tx + 44} y={yOf(1500) + 10} fontFamily={FONT} fontWeight={900} fontSize={30} fill="#FF9A3A">
        scorching
      </text>
      {x > 0.01 ? (
        <g transform={`translate(${tx + 120} ${yOf(1500)}) scale(${Math.min(1.1, x)})`}>
          <path d="M -60 -26 L 140 22 M -60 22 L 140 -26" stroke="#FF2A5A" strokeWidth={10} strokeLinecap="round" />
        </g>
      ) : null}
      <text x={tx + 44} y={yOf(300) + 10} fontFamily={FONT} fontWeight={900} fontSize={30} fill="#FFE36A" opacity={0.4 + 0.6 * Math.min(1, band * 3 + (T < 500 ? 1 : 0))}>
        room temp
      </text>
      <circle cx={tx} cy={yT} r={14 + 3 * Math.sin(frame / 6)} fill="#FF2A5A" opacity={0.25} />
    </svg>
  );
};

// ─── the glow curve ────────────────────────────────────────────────────────────
export const LMIN = 0.3;
export const LMAX = 30;
export const xOfL = (um: number) => GRAPH.x0 + ((Math.log10(um) - Math.log10(LMIN)) / (Math.log10(LMAX) - Math.log10(LMIN))) * GRAPH.w;
export const planck = (um: number, T: number) => Math.pow(um, -5) / (Math.exp(14388 / (um * T)) - 1);
export const curve = (T: number, height: number, cut = 1) => {
  const peak = planck(2898 / T, T);
  const n = 140;
  const pts: string[] = [];
  for (let k = 0; k <= n * cut; k++) {
    const um = LMIN * Math.pow(LMAX / LMIN, k / n);
    pts.push(`${xOfL(um).toFixed(1)},${(GRAPH.base - (planck(um, T) / peak) * height).toFixed(1)}`);
  }
  return pts;
};
export const PEAK_300 = { x: xOfL(2898 / 300), y: GRAPH.base - GRAPH.h };

/** axes, the visible rainbow band, the IR region; `irHi` highlights infrared */
export const GraphAxes: React.FC<{ o: number; irHi: number }> = ({ o, irHi }) => {
  if (o <= 0.01) return null;
  const { x0, w, base, h } = GRAPH;
  const v0 = xOfL(0.38);
  const v1 = xOfL(0.75);
  return (
    <svg width={1920} height={1080} style={{ ...SVG, opacity: o }}>
      <defs>
        <linearGradient id="gx-vis" x1="0" x2="1">
          <stop offset="0" stopColor="#7B4BFF" />
          <stop offset="0.25" stopColor="#3B7BFF" />
          <stop offset="0.5" stopColor="#2FD5A0" />
          <stop offset="0.72" stopColor="#FFE36A" />
          <stop offset="1" stopColor="#E8283A" />
        </linearGradient>
      </defs>
      <rect x={x0 - 40} y={base - h - 70} width={w + 80} height={h + 170} rx={34} fill="rgba(20,6,14,0.72)" />
      <rect x={v0} y={base - h - 20} width={v1 - v0} height={h + 20} fill="url(#gx-vis)" opacity={0.22} />
      <rect x={v0} y={base - 10} width={v1 - v0} height={10} fill="url(#gx-vis)" />
      <rect x={v1} y={base - h - 20} width={x0 + w - v1} height={h + 20} fill="#FF5A3A" opacity={0.06 + 0.12 * irHi} />
      <text x={(v0 + v1) / 2} y={base - h - 30} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={26} letterSpacing="0.06em" fill="#F2EEFF" opacity={0.8}>
        VISIBLE
      </text>
      <text x={(v1 + x0 + w) / 2} y={base - h - 30} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} letterSpacing="0.1em" fill="#FF9A6A" opacity={0.55 + 0.45 * irHi}>
        INFRARED
      </text>
      <line x1={x0} y1={base} x2={x0 + w} y2={base} stroke="#F2EEFF" strokeWidth={4} strokeLinecap="round" />
      {[0.5, 1, 3, 10, 30].map((um) => (
        <g key={um}>
          <line x1={xOfL(um)} y1={base} x2={xOfL(um)} y2={base + 14} stroke="#F2EEFF" strokeWidth={4} strokeLinecap="round" />
          <text x={xOfL(um)} y={base + 52} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill="#F2EEFF" opacity={0.85}>
            {um === 30 ? "30 µm" : `${um}`}
          </text>
        </g>
      ))}
      <text x={x0 + w / 2} y={base + 92} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={24} fill="#F2EEFF" opacity={0.55} letterSpacing="0.08em">
        WAVELENGTH
      </text>
    </svg>
  );
};

/** the curves: a faint dashed one for starlight (~3,000 K) and the warm swarm's (~300 K), grown by `grow` */
export const GlowCurves: React.FC<{ star: number; grow: number; peak: number; frame: number }> = ({ star, grow, peak, frame }) => {
  const warm = curve(300, GRAPH.h * Math.max(0, grow));
  const st = curve(3000, GRAPH.h * 0.55);
  return (
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <linearGradient id="gc-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FF9A3A" stopOpacity="0.55" />
          <stop offset="1" stopColor="#AE2A8E" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      {star > 0.01 ? <polyline points={st.join(" ")} fill="none" stroke="#FFE9C2" strokeWidth={4} strokeDasharray="10 9" opacity={0.45 * star} strokeLinejoin="round" /> : null}
      {grow > 0.01 ? (
        <g>
          <polygon points={`${xOfL(LMIN)},${GRAPH.base} ${warm.join(" ")} ${xOfL(LMAX)},${GRAPH.base}`} fill="url(#gc-fill)" />
          <polyline points={warm.join(" ")} fill="none" stroke="#FF9A3A" strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" />
        </g>
      ) : null}
      {peak > 0.01 ? (
        <g opacity={Math.min(1, peak)}>
          <line x1={PEAK_300.x} y1={PEAK_300.y + 10} x2={PEAK_300.x} y2={GRAPH.base} stroke="#FFF3B0" strokeWidth={4} strokeDasharray="8 8" />
          <circle cx={PEAK_300.x} cy={PEAK_300.y} r={14 + 3 * Math.sin(frame / 7)} fill="#FFF3B0" />
          <circle cx={PEAK_300.x} cy={PEAK_300.y} r={30 + 24 * (1 - Math.min(1, peak))} fill="none" stroke="#FFF3B0" strokeWidth={4} opacity={0.6} />
        </g>
      ) : null}
    </svg>
  );
};
