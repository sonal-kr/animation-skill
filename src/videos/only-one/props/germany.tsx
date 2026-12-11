/**
 * Part 8 · S30/S31 props: a sunlit regional map centred on Germany (hand-placed outlines in lon/lat, a local
 * equirectangular projection), Germany itself made of mirror, and the country-size mirror plain at ground level
 * (sky reflected, a 1 mm bump, an ant).
 */
import React from "react";
import { AbsoluteFill } from "remotion";
import { rand } from "../../../components/hybrid-kit";
import { FONT, SVG } from "./cine";

type LL = [number, number];

// ── outlines (lon, lat) ──────────────────────────────────────────────────────
export const GERMANY: LL[] = [
  [8.66, 54.91], [9.43, 54.83], [9.95, 54.78], [10.03, 54.55], [10.17, 54.33], [10.7, 54.33], [11.1, 54.42], [11.05, 54.15], [10.85, 53.98],
  [11.2, 53.95], [11.5, 54.05], [12.0, 54.18], [12.45, 54.47], [13.0, 54.43], [13.25, 54.65], [13.68, 54.55], [13.45, 54.2], [13.9, 54.05],
  [14.22, 53.93], [14.25, 53.75], [14.4, 53.3], [14.15, 52.95], [14.6, 52.6], [14.55, 52.3], [14.75, 52.05], [14.6, 51.8], [14.75, 51.5],
  [15.0, 51.25], [14.85, 50.87], [14.3, 50.95], [14.0, 50.83], [13.55, 50.7], [13.0, 50.45], [12.5, 50.4], [12.2, 50.32], [12.1, 50.25],
  [12.5, 49.95], [12.4, 49.7], [12.6, 49.5], [12.9, 49.33], [13.4, 49.0], [13.84, 48.77], [13.73, 48.52], [13.45, 48.57], [13.03, 48.25],
  [12.75, 48.12], [13.0, 47.85], [13.08, 47.6], [13.0, 47.47], [12.75, 47.68], [12.2, 47.7], [11.6, 47.58], [11.0, 47.4], [10.45, 47.55],
  [10.2, 47.3], [9.97, 47.55], [9.55, 47.54], [9.2, 47.66], [8.85, 47.7], [8.6, 47.8], [8.4, 47.6], [7.6, 47.58], [7.53, 47.8], [7.6, 48.1],
  [7.8, 48.5], [8.1, 48.85], [8.23, 48.97], [7.6, 49.07], [7.3, 49.12], [7.0, 49.15], [6.85, 49.2], [6.5, 49.4], [6.37, 49.46], [6.5, 49.8],
  [6.13, 50.13], [6.4, 50.32], [6.15, 50.55], [6.0, 50.75], [6.08, 51.17], [6.2, 51.4], [5.95, 51.75], [6.15, 51.85], [6.75, 51.95],
  [6.8, 52.1], [7.06, 52.24], [7.05, 52.65], [7.2, 53.0], [7.2, 53.25], [7.15, 53.62], [7.6, 53.7], [8.0, 53.7], [8.15, 53.5], [8.55, 53.55],
  [8.7, 53.87], [9.0, 53.88], [8.85, 54.05], [8.6, 54.3], [9.0, 54.5], [8.6, 54.6],
];
const CONTINENT: LL[] = [
  [-8, 44], [-1.3, 45.5], [-1.5, 46.5], [-2.5, 47.3], [-4.6, 48.0], [-3, 48.8], [-1.6, 48.7], [-1.4, 49.7], [0.2, 49.5], [1.5, 50.2],
  [1.6, 50.9], [2.5, 51.1], [3.4, 51.4], [4.0, 51.95], [4.5, 52.4], [4.75, 52.95], [5.0, 53.3], [6.0, 53.45], [6.9, 53.45], [7.2, 53.25],
  [7.15, 53.62], [7.6, 53.7], [8.0, 53.7], [8.15, 53.5], [8.55, 53.55], [8.7, 53.87], [9.0, 53.88], [8.85, 54.05], [8.6, 54.3], [9.0, 54.5],
  [8.6, 54.6], [8.66, 54.91], [8.6, 55.4], [8.15, 55.6], [8.1, 56.5], [8.3, 57.0], [9.5, 57.2], [10.6, 57.7], [10.4, 57.3], [10.5, 56.6],
  [10.9, 56.4], [10.3, 56.2], [10.0, 55.8], [9.7, 55.5], [9.6, 55.1], [9.95, 54.85], [9.95, 54.78], [10.03, 54.55], [10.17, 54.33],
  [10.7, 54.33], [11.1, 54.42], [11.05, 54.15], [10.85, 53.98], [11.2, 53.95], [11.5, 54.05], [12.0, 54.18], [12.45, 54.47], [13.0, 54.43],
  [13.25, 54.65], [13.68, 54.55], [13.45, 54.2], [13.9, 54.05], [14.22, 53.93], [15.5, 54.15], [16.5, 54.55], [17.9, 54.83], [18.6, 54.75],
  [18.6, 54.4], [19.6, 54.45], [20.5, 54.95], [21.1, 55.3], [21.0, 56.2], [21.0, 56.8], [22.5, 57.5], [24.3, 57.3], [24.4, 58.4], [28, 59.5],
  [30, 44], [-8, 44],
];
const SWEDEN: LL[] = [
  [11.2, 58.4], [11.9, 57.6], [12.4, 56.9], [12.9, 56.4], [12.6, 56.1], [12.9, 55.6], [13.4, 55.35], [14.2, 55.4], [14.4, 55.7], [14.6, 56.1],
  [15.9, 56.1], [16.5, 56.6], [16.6, 57.5], [16.8, 58.5], [18, 59.3], [19, 60], [19, 62], [11, 62],
];
const ZEALAND: LL[] = [[11.0, 55.4], [11.2, 55.75], [11.0, 56.0], [12.0, 56.1], [12.6, 56.05], [12.55, 55.6], [12.2, 55.4], [12.0, 55.0], [11.3, 55.2]];
const FUNEN: LL[] = [[9.7, 55.5], [10.4, 55.6], [10.8, 55.3], [10.6, 55.05], [10.2, 55.05], [9.8, 55.2]];
const LOLLAND: LL[] = [[11.0, 54.85], [11.6, 54.85], [12.1, 54.85], [11.9, 54.6], [11.4, 54.65], [11.0, 54.75]];
const BRITAIN: LL[] = [[-5.7, 50], [-3, 50.6], [1.4, 51.2], [1.7, 52.7], [0.2, 53.5], [-0.5, 54.5], [-1.6, 55.6], [-2.2, 56.8], [-1.8, 57.6], [-4, 57.7], [-6, 58], [-6, 50]];

export const MAP_PLACES: Record<string, LL> = {
  Berlin: [13.4, 52.52],
  Hamburg: [10.0, 53.55],
  Munich: [11.58, 48.14],
  Cologne: [6.96, 50.94],
  Frankfurt: [8.68, 50.11],
};
export const OBERKOCHEN: LL = [10.1, 48.78];
/** the "tallest bump": somewhere in the middle of the country */
export const BUMP_LL: LL = [10.2, 51.05];

// ── projection ───────────────────────────────────────────────────────────────
export const MAP = { lon0: 10.45, lat0: 51.15, s: 104, cos: Math.cos((51.15 * Math.PI) / 180) };
export const mapXY = ([lon, lat]: LL) => ({ x: 960 + (lon - MAP.lon0) * MAP.cos * MAP.s, y: 540 - (lat - MAP.lat0) * MAP.s });
const pathOf = (pts: LL[]) => pts.map((p, i) => { const q = mapXY(p); return `${i ? "L" : "M"} ${q.x.toFixed(1)} ${q.y.toFixed(1)}`; }).join(" ") + " Z";
export const GERMANY_PATH = pathOf(GERMANY);
/** ≈ 870 km north to south (List on Sylt → Oberstdorf); the map's N–S extent of the outline in px */
export const DE_TOP = mapXY([8.66, 55.06]).y;
export const DE_BOT = mapXY([10.2, 47.27]).y;

/** the sunlit map: sea, land, Germany made of mirror (clouds drift across its reflection) */
export const GermanyMap: React.FC<{ t: number; shine: number }> = ({ t, shine }) => (
  <AbsoluteFill>
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <linearGradient id="gm-sea" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2A5A8E" />
          <stop offset="1" stopColor="#1C4272" />
        </linearGradient>
        <linearGradient id="gm-land" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#B8C48E" />
          <stop offset="0.5" stopColor="#A6B47E" />
          <stop offset="1" stopColor="#C8B888" />
        </linearGradient>
        <linearGradient id="gm-mirror" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F4F8FF" />
          <stop offset="0.3" stopColor="#B8C6E8" />
          <stop offset="0.52" stopColor="#6A7AB4" />
          <stop offset="0.7" stopColor="#DCE6FF" />
          <stop offset="1" stopColor="#9AA8D8" />
        </linearGradient>
        <linearGradient id="gm-irid" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5BE0FF" />
          <stop offset="0.35" stopColor="#B98CFF" />
          <stop offset="0.65" stopColor="#FF9AD8" />
          <stop offset="1" stopColor="#FFE36A" />
        </linearGradient>
        <clipPath id="gm-de"><path d={GERMANY_PATH} /></clipPath>
        <filter id="gm-shadow" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx={10} dy={16} stdDeviation={12} floodColor="#0A1A30" floodOpacity={0.45} /></filter>
      </defs>
      <rect x={-200} y={-200} width={2320} height={1480} fill="url(#gm-sea)" />
      {/* sun glitter on the sea */}
      {Array.from({ length: 50 }, (_, i) => (
        <rect key={i} x={rand(`gs-x${i}`, 0, 1920)} y={rand(`gs-y${i}`, 0, 300)} width={rand(`gs-w${i}`, 10, 40)} height={2} fill="#FFFFFF" opacity={0.18 + 0.12 * Math.sin(t / 7 + i)} />
      ))}
      {[CONTINENT, SWEDEN, ZEALAND, FUNEN, LOLLAND, BRITAIN].map((pts, i) => (
        <path key={i} d={pathOf(pts)} fill="url(#gm-land)" stroke="#E8E0C0" strokeWidth={2} strokeOpacity={0.6} />
      ))}
      {/* relief: soft hill shading in the south (the Alps edge) */}
      <ellipse cx={mapXY([11, 47.2]).x} cy={mapXY([11, 47.2]).y + 30} rx={520} ry={60} fill="#FFFFFF" opacity={0.25} style={{ filter: "blur(20px)" }} />
      {/* Germany: a mirror */}
      <g filter="url(#gm-shadow)">
        <path d={GERMANY_PATH} fill="url(#gm-mirror)" />
      </g>
      <g clipPath="url(#gm-de)">
        {/* reflected clouds drifting */}
        {Array.from({ length: 7 }, (_, i) => {
          const x = ((rand(`gc-x${i}`, 0, 1200) + t * 0.6) % 1400) + 260;
          const y = rand(`gc-y${i}`, 150, 950);
          const w = rand(`gc-w${i}`, 90, 200);
          return <ellipse key={i} cx={x} cy={y} rx={w} ry={w * 0.38} fill="#FFFFFF" opacity={0.5} style={{ filter: "blur(12px)" }} />;
        })}
        <rect x={0} y={0} width={1920} height={1080} fill="url(#gm-irid)" opacity={0.18} style={{ mixBlendMode: "screen" }} />
        {/* the sweeping shine */}
        <rect x={-600 + 2600 * shine} y={-100} width={260} height={1300} fill="#FFFFFF" opacity={0.55} transform="skewX(-25)" style={{ filter: "blur(10px)" }} />
      </g>
      <path d={GERMANY_PATH} fill="none" stroke="url(#gm-irid)" strokeWidth={5} />
      <path d={GERMANY_PATH} fill="none" stroke="#FFFFFF" strokeWidth={1.5} strokeOpacity={0.8} />
      {/* city dots, faint */}
      {Object.entries(MAP_PLACES).map(([name, ll]) => {
        const p = mapXY(ll);
        return (
          <g key={name} opacity={0.75}>
            <circle cx={p.x} cy={p.y} r={6} fill="#1C2448" />
            <text x={p.x + 12} y={p.y + 8} fontFamily={FONT} fontWeight={800} fontSize={22} fill="#1C2448">{name}</text>
          </g>
        );
      })}
    </svg>
  </AbsoluteFill>
);

// ── the country-size mirror at ground level ─────────────────────────────────
export const HORIZON = 470;

/** sky + its perfect reflection; `macro` 1 = ant's-eye (horizon lower, sky bigger), 0 = her eye-height */
export const MirrorPlain: React.FC<{ t: number; horizon: number }> = ({ t, horizon }) => {
  const clouds = Array.from({ length: 7 }, (_, i) => ({
    x: ((rand(`mp-x${i}`, 0, 2200) + t * 0.25) % 2400) - 240,
    y: rand(`mp-y${i}`, 0.25, 0.75),
    w: rand(`mp-w${i}`, 160, 320),
    i,
  }));
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} style={SVG}>
        <defs>
          <linearGradient id="mp-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2E6AC8" />
            <stop offset="0.6" stopColor="#8CC0F0" />
            <stop offset="1" stopColor="#F2F4F0" />
          </linearGradient>
          <linearGradient id="mp-refl" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#E6EEF4" />
            <stop offset="0.4" stopColor="#86B6E8" />
            <stop offset="1" stopColor="#2A5CB4" />
          </linearGradient>
          <linearGradient id="mp-irid" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#5BE0FF" />
            <stop offset="0.35" stopColor="#B98CFF" />
            <stop offset="0.65" stopColor="#FF9AD8" />
            <stop offset="1" stopColor="#FFE36A" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1920} height={horizon} fill="url(#mp-sky)" />
        <rect x={0} y={horizon} width={1920} height={1080 - horizon} fill="url(#mp-refl)" />
        {/* sun, top-left, and its reflection */}
        <circle cx={420} cy={horizon * 0.28} r={60} fill="#FFFFFF" style={{ filter: "blur(4px)" }} />
        <circle cx={420} cy={horizon * 0.28} r={180} fill="#FFFFFF" opacity={0.35} style={{ filter: "blur(40px)" }} />
        <circle cx={420} cy={2 * horizon - horizon * 0.28} r={60} fill="#FFFFFF" opacity={0.85} style={{ filter: "blur(5px)" }} />
        {clouds.map((c) => {
          const y = horizon * c.y;
          const ry = horizon * (1 - c.y) + horizon; // mirrored about the horizon
          return (
            <g key={c.i}>
              <ellipse cx={c.x} cy={y} rx={c.w} ry={c.w * 0.22} fill="#FFFFFF" opacity={0.85} style={{ filter: "blur(8px)" }} />
              <ellipse cx={c.x} cy={2 * horizon - y} rx={c.w} ry={c.w * 0.22} fill="#FFFFFF" opacity={0.7} style={{ filter: "blur(9px)" }} />
              {ry > 0 ? null : null}
            </g>
          );
        })}
        {/* the horizon: a thin iridescent seam where mirror meets sky */}
        <rect x={0} y={horizon - 1} width={1920} height={3} fill="url(#mp-irid)" opacity={0.7} />
        <rect x={0} y={horizon} width={1920} height={1080 - horizon} fill="url(#mp-irid)" opacity={0.06} style={{ mixBlendMode: "screen" }} />
      </svg>
    </AbsoluteFill>
  );
};

/** a gentle 1 mm bump on the mirror (a smooth swelling); (x, y) = centre of its base; w, h in px */
export const Bump: React.FC<{ x: number; y: number; w: number; h: number; id: string }> = ({ x, y, w, h, id }) => (
  <g>
    <defs>
      <linearGradient id={`${id}-b`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#FFFFFF" />
        <stop offset="0.5" stopColor="#B8D2F4" />
        <stop offset="1" stopColor="#6E98D8" />
      </linearGradient>
    </defs>
    <path d={`M ${x - w / 2} ${y} C ${x - w * 0.22} ${y}, ${x - w * 0.16} ${y - h}, ${x} ${y - h} C ${x + w * 0.16} ${y - h}, ${x + w * 0.22} ${y}, ${x + w / 2} ${y} Z`} fill={`url(#${id}-b)`} />
    <path d={`M ${x - w * 0.2} ${y - h * 0.55} C ${x - w * 0.1} ${y - h * 0.95}, ${x + w * 0.02} ${y - h * 0.98}, ${x + w * 0.08} ${y - h * 0.9}`} fill="none" stroke="#FFFFFF" strokeWidth={Math.max(1, h * 0.12)} strokeLinecap="round" opacity={0.9} />
    {/* its reflection squashes the horizon a little: a faint darker rim at the base */}
    <ellipse cx={x} cy={y} rx={w / 2} ry={Math.max(1, h * 0.12)} fill="#2A5CB4" opacity={0.25} />
  </g>
);

/** an ant, side view, facing right; (x, y) = under its middle; L = body length px; step = walk phase */
export const Ant: React.FC<{ x: number; y: number; L: number; step: number; look?: number }> = ({ x, y, L, step, look = 0 }) => {
  const u = L / 10;
  const legY = y;
  const bodyY = y - u * 2.2;
  const legs = [-2.2, 0, 2.2].map((dx, i) => {
    const ph = step + i * 2.1;
    const swing = Math.sin(ph) * u * 0.9;
    const lift = Math.max(0, Math.cos(ph)) * u * 0.5;
    return { hip: { x: x + dx * u * 0.5, y: bodyY + u * 0.3 }, knee: { x: x + dx * u * 0.9 + swing * 0.5, y: bodyY - u * 0.6 - lift }, foot: { x: x + dx * u * 1.3 + swing, y: legY - lift * 0.4 } };
  });
  const head = { x: x + u * 3.4, y: bodyY - u * 0.4 };
  const ant = "#1A1416";
  return (
    <g>
      <ellipse cx={x} cy={legY + 2} rx={u * 4} ry={u * 0.4} fill="#1A3A70" opacity={0.25} style={{ filter: `blur(${u * 0.3}px)` }} />
      {/* far legs (lighter), body, near legs */}
      {legs.map((l, i) => <polyline key={`f${i}`} points={`${l.hip.x + u * 0.3},${l.hip.y} ${l.knee.x + u * 0.5},${l.knee.y} ${l.foot.x + u * 0.6},${l.foot.y}`} fill="none" stroke="#3A2E30" strokeWidth={u * 0.32} strokeLinejoin="round" strokeLinecap="round" />)}
      <ellipse cx={x - u * 3.2} cy={bodyY - u * 0.2} rx={u * 2.1} ry={u * 1.5} fill={ant} />
      <ellipse cx={x - u * 3.5} cy={bodyY - u * 0.8} rx={u * 1.1} ry={u * 0.5} fill="#5A4A50" opacity={0.6} />
      <circle cx={x - u * 0.7} cy={bodyY + u * 0.1} r={u * 0.5} fill={ant} />
      <ellipse cx={x + u * 1.2} cy={bodyY} rx={u * 1.4} ry={u * 0.7} fill={ant} />
      <ellipse cx={head.x} cy={head.y} rx={u * 1.15} ry={u * 1.0} fill={ant} />
      <circle cx={head.x + u * 0.45} cy={head.y - u * 0.25} r={u * 0.28} fill="#FFFFFF" opacity={0.5} />
      {[0, 1].map((k) => (
        <polyline key={k} points={`${head.x + u * 0.5},${head.y - u * 0.8} ${head.x + u * (1.4 + k * 0.3)},${head.y - u * (2.2 - look * 0.6) + k * u * 0.3} ${head.x + u * (2.4 + k * 0.4)},${head.y - u * (1.6 - look) + Math.sin(step * 0.7 + k) * u * 0.2}`} fill="none" stroke={ant} strokeWidth={u * 0.22} strokeLinecap="round" />
      ))}
      {legs.map((l, i) => <polyline key={`n${i}`} points={`${l.hip.x},${l.hip.y} ${l.knee.x},${l.knee.y} ${l.foot.x},${l.foot.y}`} fill="none" stroke={ant} strokeWidth={u * 0.38} strokeLinejoin="round" strokeLinecap="round" />)}
    </g>
  );
};
