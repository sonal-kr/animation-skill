/**
 * Part 9 · S30 — the fingerprint (the fever halo's heat bands become ridges), the decades of searching, and IRAS
 * (1983), the infrared space telescope that mapped the whole sky: a cylinder telescope with an angled sunshade on
 * a gold-foil bus with a tall solar panel, and the all-sky infrared map it made (oval projection: the Milky Way as
 * a blazing band, the faint S of zodiacal dust, a quarter of a million point sources). Plain SVG, screen space.
 */
import React from "react";
import { rand, rgba } from "../../../components/hybrid-kit";
import { FONT } from "./space";
import { HEAT_STOPS } from "./thermal";

const SVG: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };

// ─── the fingerprint ──────────────────────────────────────────────────────────
export const PRINT = { x: 960, y: 500, rx: 228, ry: 285 };
const RIDGES = 13;
const ridgeCol = (i: number) => {
  const t = i / (RIDGES - 1); // 0 inner → 1 outer
  const stops = ["#FFF3B0", HEAT_STOPS[5], HEAT_STOPS[4], HEAT_STOPS[3], "#9A3AC8"];
  return stops[Math.min(stops.length - 1, Math.floor(t * (stops.length - 0.01)))];
};
/** ridge i: inner ones closed whorls, outer ones open loops (gap at the lower left), all slightly wobbly */
const ridgePath = (cx: number, cy: number, i: number) => {
  const rx = 24 + i * 17;
  const ry = rx * 1.25;
  const open = i >= 5;
  const a0 = open ? 2.2 + i * 0.04 : 0;
  const a1 = open ? a0 + Math.PI * 2 - 0.5 - i * 0.02 : Math.PI * 2;
  const n = 90;
  const pts = Array.from({ length: n + 1 }, (_, k) => {
    const a = a0 + (k / n) * (a1 - a0);
    const w = 1 + 0.045 * Math.sin(a * 3 + i * 0.9) + 0.03 * Math.sin(a * 5 - i * 1.3);
    return `${(cx + Math.cos(a) * rx * w).toFixed(1)} ${(cy + Math.sin(a) * ry * w).toFixed(1)}`;
  });
  return `M ${pts.join(" L ")}${open ? "" : " Z"}`;
};

/** `draw` 0..1 ridges stroke on from the core outward; `glow` 0..1 core brightness */
export const Fingerprint: React.FC<{ cx: number; cy: number; s: number; draw: number; frame: number; card: number }> = ({ cx, cy, s, draw, frame, card }) => (
  <svg width={1920} height={1080} style={SVG}>
    <g transform={`translate(${cx} ${cy}) scale(${s}) translate(${-PRINT.x} ${-PRINT.y})`}>
      {card > 0.01 ? (
        <g opacity={card}>
          <rect x={PRINT.x - 320} y={PRINT.y - 370} width={640} height={800} rx={48} fill="rgba(22,8,40,0.92)" stroke="#D8CCFF" strokeWidth={6} />
          <rect x={PRINT.x - 320} y={PRINT.y - 370} width={640} height={30} rx={15} fill="#D8CCFF" opacity={0.18} />
        </g>
      ) : null}
      <ellipse cx={PRINT.x} cy={PRINT.y} rx={PRINT.rx} ry={PRINT.ry} fill="#3A1250" opacity={0.85} />
      {Array.from({ length: RIDGES }, (_, i) => {
        const t = Math.max(0, Math.min(1, draw * 1.5 - (i / RIDGES) * 0.5));
        return t > 0.001 ? <path key={i} d={ridgePath(PRINT.x, PRINT.y, i)} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - t} stroke={ridgeCol(i)} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : null;
      })}
      <circle cx={PRINT.x} cy={PRINT.y} r={16 + 2 * Math.sin(frame / 7)} fill="#FFFBEA" />
      <circle cx={PRINT.x} cy={PRINT.y} r={30} fill={rgba("#FFE9A6", 0.25)} />
    </g>
  </svg>
);

// ─── decades of searching ─────────────────────────────────────────────────────
export const DECADES = ["1980s", "1990s", "2000s", "2010s", "2020s"];
export const RAIL = { x0: 420, x1: 1500, y: 950 };
/** `ins` per-tick entry 0..1 (cascaded by the caller), `hi` index lit (−1 none), `dimOthers` 0..1, `runner` 0..1 */
export const DecadeRail: React.FC<{ o: number; ins: number[]; hi: number; dimOthers: number; runner: number }> = ({ o, ins, hi, dimOthers, runner }) => {
  if (o <= 0.01) return null;
  const { x0, x1, y } = RAIL;
  const xs = DECADES.map((_, i) => x0 + ((x1 - x0) * i) / (DECADES.length - 1));
  return (
    <svg width={1920} height={1080} style={{ ...SVG, opacity: o }}>
      <line x1={x0 - 40} y1={y} x2={x0 - 40 + (x1 - x0 + 80) * Math.min(1, ins[0] ?? 0)} y2={y} stroke="#D8CCFF" strokeWidth={6} strokeLinecap="round" opacity={0.55} />
      {runner > 0.001 && runner < 1 ? <circle cx={x0 - 40 + (x1 - x0 + 80) * runner} cy={y} r={12} fill="#FFF3B0" /> : null}
      {xs.map((x, i) => {
        const k = Math.max(0, Math.min(1.1, ins[i] ?? 0));
        const lit = i === hi ? 1 : 0;
        const op = i === hi ? 1 : 1 - 0.7 * dimOthers;
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${k * (1 + 0.35 * lit * dimOthers)})`} opacity={op}>
            <circle cx={0} cy={0} r={13} fill={lit ? "#FFC56A" : "#D8CCFF"} />
            <text x={0} y={-30} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill={lit ? "#FFC56A" : "#F2EEFF"}>
              {DECADES[i]}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

// ─── IRAS ─────────────────────────────────────────────────────────────────────
/** IRAS, about 420 px tall at s = 1, centred on the middle of its tube */
export const Iras: React.FC<{ x: number; y: number; s: number; rot: number; frame: number }> = ({ x, y, s, rot, frame }) => {
  if (s <= 0.01) return null;
  return (
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <linearGradient id="iras-tube" x1="0" x2="1">
          <stop offset="0" stopColor="#B9B2E6" />
          <stop offset="0.35" stopColor="#F4F1FF" />
          <stop offset="1" stopColor="#8A80C8" />
        </linearGradient>
        <linearGradient id="iras-panel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3B7BFF" />
          <stop offset="1" stopColor="#1E2A8E" />
        </linearGradient>
        <linearGradient id="iras-foil" x1="0" x2="1">
          <stop offset="0" stopColor="#C9902A" />
          <stop offset="0.5" stopColor="#FFD86A" />
          <stop offset="1" stopColor="#A8742A" />
        </linearGradient>
      </defs>
      <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
        {/* solar panel (tall, beside the tube) */}
        <rect x={84} y={-150} width={22} height={18} rx={4} fill="#8A80C8" />
        <rect x={84} y={90} width={22} height={18} rx={4} fill="#8A80C8" />
        <rect x={104} y={-200} width={150} height={360} rx={16} fill="url(#iras-panel)" />
        {[1, 2, 3].map((k) => (
          <line key={`v${k}`} x1={104 + k * 37.5} y1={-196} x2={104 + k * 37.5} y2={156} stroke="#7FB0FF" strokeWidth={3} opacity={0.5} />
        ))}
        {[1, 2, 3, 4, 5, 6, 7].map((k) => (
          <line key={`h${k}`} x1={108} y1={-200 + k * 45} x2={250} y2={-200 + k * 45} stroke="#7FB0FF" strokeWidth={3} opacity={0.5} />
        ))}
        <rect x={104} y={-200} width={150} height={20} rx={10} fill="#BFD6FF" opacity={0.35} />
        {/* bus (gold foil) */}
        <path d="M -110 130 L 110 130 L 96 215 L -96 215 Z" fill="url(#iras-foil)" />
        <path d="M -110 130 L 110 130 L 106 150 L -106 150 Z" fill="#FFE9A6" opacity={0.5} />
        {/* the telescope tube */}
        <rect x={-84} y={-170} width={168} height={305} rx={20} fill="url(#iras-tube)" />
        {[-110, -40, 30, 100].map((yy) => (
          <rect key={yy} x={-84} y={yy} width={168} height={10} rx={5} fill="#8A80C8" opacity={0.55} />
        ))}
        {/* angled sunshade on top, dark aperture inside */}
        <path d="M -84 -160 L -84 -230 L 84 -300 L 84 -160 Z" fill="url(#iras-tube)" />
        <path d="M -70 -232 L 70 -290 L 70 -270 L -70 -212 Z" fill="#160838" />
        <ellipse cx={0} cy={-251} rx={52} ry={10} transform="rotate(-22.5 0 -251)" fill={rgba("#FF9A3A", 0.35 + 0.15 * Math.sin(frame / 9))} />
        <path d="M -84 -230 L 84 -300" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity={0.6} />
      </g>
    </svg>
  );
};
/** the aperture (top of the sunshade) for a given placement — where its viewing beam starts */
export const irasAperture = (x: number, y: number, s: number, rot: number) => {
  const a = (rot * Math.PI) / 180;
  const p = { x: 0, y: -262 };
  return { x: x + s * (p.x * Math.cos(a) - p.y * Math.sin(a)), y: y + s * (p.x * Math.sin(a) + p.y * Math.cos(a)) };
};

// ─── the all-sky infrared map ─────────────────────────────────────────────────
export const MAP = { x: 900, y: 450, rx: 640, ry: 320 };
export const SOURCES = Array.from({ length: 300 }, (_, i) => {
  // more sources near the galactic plane
  const u = rand(`ms-u${i}`, -1, 1);
  const lat = Math.sign(u) * Math.pow(Math.abs(u), 1.8);
  const lon = rand(`ms-l${i}`, -1, 1);
  return { lon, lat, r: rand(`ms-r${i}`, 1.6, 4.2), c: i % 7 === 0 ? "#FFF3B0" : i % 3 === 0 ? "#FF9A3A" : "#F5B3E8" };
});
export const toMap = (lon: number, lat: number) => ({ x: MAP.x + lon * MAP.rx * Math.sqrt(1 - lat * lat), y: MAP.y - lat * MAP.ry });

/** `paint` 0..1: the scan sweep (left → right) that has painted the map so far */
export const SkyMap: React.FC<{ frame: number; paint: number; o: number }> = ({ frame, paint, o }) => {
  if (o <= 0.01) return null;
  const { x, y, rx, ry } = MAP;
  const sx = x - rx + 2 * rx * Math.max(0, Math.min(1, paint));
  return (
    <svg width={1920} height={1080} style={{ ...SVG, opacity: o }}>
      <defs>
        <clipPath id="sm-oval">
          <ellipse cx={x} cy={y} rx={rx} ry={ry} />
        </clipPath>
        <clipPath id="sm-done">
          <rect x={x - rx - 10} y={y - ry - 10} width={Math.max(0, sx - (x - rx - 10))} height={2 * ry + 20} />
        </clipPath>
        <linearGradient id="sm-band" x1="0" x2="1">
          <stop offset="0" stopColor={HEAT_STOPS[3]} stopOpacity="0.5" />
          <stop offset="0.5" stopColor={HEAT_STOPS[5]} stopOpacity="1" />
          <stop offset="1" stopColor={HEAT_STOPS[3]} stopOpacity="0.5" />
        </linearGradient>
        <radialGradient id="sm-core">
          <stop offset="0" stopColor="#FFFBEA" />
          <stop offset="0.5" stopColor="#FFC96A" stopOpacity="0.8" />
          <stop offset="1" stopColor="#FF9A3A" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx={x} cy={y} rx={rx + 14} ry={ry + 14} fill="rgba(12,6,30,0.75)" />
      <g clipPath="url(#sm-oval)">
        <rect x={x - rx} y={y - ry} width={2 * rx} height={2 * ry} fill="#0E0730" />
        <g clipPath="url(#sm-done)">
          <rect x={x - rx} y={y - ry} width={2 * rx} height={2 * ry} fill="#1A0A44" />
          {/* faint scan strips */}
          {Array.from({ length: 16 }, (_, i) => (
            <rect key={i} x={x - rx + (i * 2 * rx) / 16} y={y - ry} width={(2 * rx) / 16} height={2 * ry} fill="#2A1460" opacity={i % 2 ? 0.35 : 0} />
          ))}
          {/* zodiacal dust: a faint S */}
          <path d={`M ${x - rx} ${y - ry * 0.55} C ${x - rx * 0.4} ${y - ry * 0.75}, ${x - rx * 0.2} ${y + ry * 0.1}, ${x} ${y} S ${x + rx * 0.4} ${y + ry * 0.75}, ${x + rx} ${y + ry * 0.55}`} stroke={HEAT_STOPS[3]} strokeWidth={70} fill="none" opacity={0.22} />
          {/* the Milky Way */}
          <ellipse cx={x} cy={y} rx={rx} ry={74} fill={HEAT_STOPS[2]} opacity={0.55} />
          <path d={`M ${x - rx} ${y + 6} Q ${x - rx * 0.5} ${y - 30}, ${x} ${y} T ${x + rx} ${y - 6} L ${x + rx} ${y + 30} Q ${x + rx * 0.5} ${y + 40}, ${x} ${y + 30} T ${x - rx} ${y + 40} Z`} fill="url(#sm-band)" opacity={0.9} />
          <ellipse cx={x} cy={y + 10} rx={170} ry={44} fill="url(#sm-core)" />
          {[
            { lon: -0.62, lat: -0.42, r: 26 },
            { lon: -0.48, lat: -0.55, r: 16 },
            { lon: 0.55, lat: -0.25, r: 20 },
            { lon: 0.3, lat: 0.35, r: 14 },
          ].map((c, i) => {
            const p = toMap(c.lon, c.lat);
            return <circle key={i} cx={p.x} cy={p.y} r={c.r} fill={HEAT_STOPS[4]} opacity={0.55} />;
          })}
          {SOURCES.map((s, i) => {
            const p = toMap(s.lon, s.lat);
            return <circle key={i} cx={p.x} cy={p.y} r={s.r * (0.85 + 0.15 * Math.sin(frame / 13 + i))} fill={s.c} opacity={0.9} />;
          })}
        </g>
        {/* graticule */}
        {[-0.66, -0.33, 0, 0.33, 0.66].map((lat) => (
          <line key={lat} x1={x - rx} y1={y - lat * ry} x2={x + rx} y2={y - lat * ry} stroke="#D8CCFF" strokeWidth={2} opacity={0.12} />
        ))}
        {[-0.66, -0.33, 0.33, 0.66].map((lon) => (
          <ellipse key={lon} cx={x} cy={y} rx={Math.abs(lon) * rx} ry={ry} fill="none" stroke="#D8CCFF" strokeWidth={2} opacity={0.12} />
        ))}
      </g>
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="none" stroke="#D8CCFF" strokeWidth={5} opacity={0.7} />
      {paint > 0.001 && paint < 0.999 ? (
        <g clipPath="url(#sm-oval)">
          <rect x={sx - 4} y={y - ry} width={8} height={2 * ry} fill="#FFF3B0" />
          <rect x={sx - 40} y={y - ry} width={40} height={2 * ry} fill="#FFC96A" opacity={0.22} />
        </g>
      ) : null}
    </svg>
  );
};
/** where the scan line currently is (for IRAS's viewing beam) */
export const scanX = (paint: number) => MAP.x - MAP.rx + 2 * MAP.rx * Math.max(0, Math.min(1, paint));

/** the curved limb of Earth under IRAS's orbit */
export const EarthLimb: React.FC<{ o: number }> = ({ o }) => {
  if (o <= 0.01) return null;
  return (
    <svg width={1920} height={1080} style={{ ...SVG, opacity: o }}>
      <defs>
        <radialGradient id="el-g" cx="0.5" cy="0" r="0.6">
          <stop offset="0" stopColor="#2FD5C8" />
          <stop offset="0.6" stopColor="#1E5AA8" />
          <stop offset="1" stopColor="#14205A" />
        </radialGradient>
      </defs>
      <circle cx={960} cy={2740} r={1800} fill="#7FF0E2" opacity={0.25} />
      <circle cx={960} cy={2742} r={1780} fill="url(#el-g)" />
    </svg>
  );
};
