/**
 * A real-geography globe for video 3 (designed once, reused for every map/pin beat: Netherlands, Germany,
 * San Diego, Japan, Taiwan, China…). Coarse hand-placed coastline outlines in [lon, lat], drawn with an
 * orthographic projection that can be spun (lon0) and tilted (lat0). Points on the far side are pulled onto the
 * horizon so filled shapes stay closed.
 *
 *   <WorldGlobe cx cy r lon0 lat0 />        the sphere: ocean, land, graticule, lamp shading, rim
 *   projectLonLat(lon, lat, lon0, lat0, r)  → { x, y, front } relative to the globe centre
 *   <GlobePin …/>                           a push-pin standing on the surface at (lon, lat)
 */
import React from "react";
import { mix, rgba, shade, light } from "../../../components/hybrid-kit";

export type LL = [number, number];

// ── coastlines (coarse, recognisable at globe scale) ───────────────────────────
const NORTH_AMERICA: LL[] = [
  [-166, 68], [-156, 71], [-140, 70], [-125, 70], [-110, 68], [-95, 68], [-85, 70], [-80, 66], [-87, 64], [-94, 60], [-92, 57], [-82, 55], [-79, 52], [-78, 58], [-72, 61], [-64, 60], [-61, 56], [-56, 52], [-60, 47], [-66, 45], [-70, 43], [-74, 40], [-76, 37], [-76, 35], [-81, 31], [-80, 26], [-81, 25], [-83, 29], [-89, 30], [-94, 29], [-97, 26], [-97, 22], [-94, 18], [-91, 19], [-87, 21], [-88, 16], [-84, 15], [-83, 10], [-79, 9], [-77, 8], [-80, 7], [-83, 8], [-86, 12], [-91, 14], [-96, 16], [-105, 20], [-106, 23], [-112, 29], [-113, 31], [-115, 30], [-117, 33], [-121, 35], [-124, 40], [-124, 46], [-123, 49], [-128, 51], [-132, 55], [-137, 58], [-145, 60], [-152, 59], [-158, 57], [-164, 55], [-158, 59], [-165, 61], [-166, 64],
];
const GREENLAND: LL[] = [[-73, 78], [-60, 82], [-35, 83], [-20, 81], [-18, 76], [-22, 70], [-32, 68], [-40, 65], [-43, 60], [-48, 61], [-52, 65], [-54, 69], [-58, 75], [-68, 77]];
const BAFFIN: LL[] = [[-80, 73], [-68, 70], [-62, 66.5], [-66, 62], [-72, 63.5], [-78, 64.5], [-75, 67], [-86, 70]];
const ELLESMERE: LL[] = [[-90, 76], [-75, 77], [-62, 82], [-85, 83], [-100, 79]];
const VICTORIA: LL[] = [[-118, 70], [-105, 68.5], [-101, 70], [-107, 73], [-118, 73]];
const SOUTH_AMERICA: LL[] = [
  [-80, 9], [-75, 11], [-71, 12], [-64, 10], [-60, 8], [-52, 5], [-50, 0], [-44, -2], [-35, -5], [-35, -9], [-39, -14], [-40, -21], [-44, -23], [-48, -26], [-53, -34], [-58, -38], [-62, -39], [-65, -42], [-66, -47], [-69, -51], [-68, -55], [-72, -53], [-75, -48], [-73, -40], [-72, -30], [-71, -18], [-76, -14], [-80, -7], [-81, -3], [-80, 1], [-78, 4], [-77, 8],
];
const EURASIA: LL[] = [
  [-9, 37], [-9, 43], [-2, 43.5], [-1.5, 46], [-4.5, 48], [-1.5, 49.5], [1.5, 50.8], [3.5, 51.5], [4.7, 53], [7, 53.5], [8.6, 54], [8.3, 55.5], [8.2, 57], [10.5, 57.7], [10.5, 55], [12.5, 54.5], [14, 54], [18.5, 54.6], [21, 55], [21, 57], [24, 57.5], [24, 59.4], [28, 59.8], [23, 60], [21.5, 61], [21.5, 63.5], [25.5, 65], [22, 65.8], [17.5, 62.5], [18.5, 60], [16.5, 57], [14, 55.5], [12.5, 56.3], [11, 58.8], [10, 59], [8, 58], [5.5, 58.5], [5, 61], [7, 62.5], [12, 65.5], [15, 68.5], [19, 70], [25, 71], [31, 70], [41, 67], [44, 68.5], [53, 68.5], [60, 69.5], [68, 69], [73, 72.5], [80, 72.5], [87, 75], [100, 77], [106, 77.5], [113, 74], [126, 73], [140, 72.5], [150, 71], [160, 69.5], [170, 70], [180, 68], [180, 65], [178, 64], [172, 60.5], [163, 59.8], [162, 57], [156, 51], [156, 57], [163, 62], [155, 59.5], [143, 59], [135, 54.5], [141, 52], [140, 48], [135, 43], [130, 42.5], [129, 40], [129.5, 36], [126.5, 34.5], [126, 37.5], [125, 39.5], [121.5, 40], [122, 39], [118, 39], [119, 37], [122.5, 37], [120.5, 34], [122, 31], [122, 29], [119.5, 25.5], [116, 22.8], [110.5, 21], [108, 21.5], [106.5, 20], [106.5, 18], [109, 15], [109, 11.5], [105, 8.6], [103, 10.5], [100.5, 13.5], [100, 8.5], [103.5, 1.5], [101, 3], [98.5, 8], [98.5, 13], [97.5, 16.5], [94.5, 16], [94, 19], [92, 21.5], [90, 22], [86.5, 20], [85, 19.5], [80, 15.5], [80, 10], [77.5, 8], [76.5, 9.5], [74.5, 14], [73, 19.5], [72.5, 21.5], [70, 22.5], [67, 24.8], [62, 25.2], [57, 25.7], [56.3, 27], [52, 27.8], [49, 30], [48, 30], [50, 26.5], [51.5, 24.5], [54.5, 24.2], [56.4, 24.9], [56.5, 26.3], [58.6, 23.6], [59.8, 22.3], [57.5, 18.9], [55, 17], [52, 15.6], [48.5, 14], [45, 12.8], [43.4, 12.7], [42.6, 15], [41, 19.5], [39, 21.8], [37, 25], [35, 28], [33.5, 28], [32.5, 29.8], [34.3, 31.2], [35, 33], [36, 35.5], [36, 36.8], [32, 36.2], [30, 36.3], [27, 37.2], [26.5, 40], [29, 41], [28, 41.3], [26, 40.8], [24, 40.5], [23.5, 38], [22, 37], [21, 38.3], [19.5, 40.5], [19.5, 42], [16, 43.5], [13.5, 45.5], [12.3, 45.3], [12.5, 44], [14, 42.5], [16, 41.4], [18.5, 40.2], [16.6, 38.5], [15.7, 38], [16, 39.5], [14.5, 40.6], [12.5, 41.8], [10.5, 43], [9, 44.4], [7.5, 43.8], [4, 43.4], [3.2, 42], [0.8, 41], [-0.5, 39], [0, 38.7], [-0.7, 37.6], [-2, 36.7], [-5, 36.2], [-6.3, 36.6], [-7.5, 37.2],
];
const BLACK_SEA: LL[] = [[28, 41.2], [29, 44.5], [30.5, 46], [33.5, 46], [35, 45.2], [37.5, 47], [39, 47.2], [38, 45], [41.5, 41.5], [36, 41.5], [33, 42], [31, 41.2]];
const CASPIAN: LL[] = [[47, 45], [50, 46.5], [53, 45.5], [51.5, 43], [53, 41], [53.5, 38], [49, 37.5], [49.5, 40.5], [47.5, 42.5]];
const AFRICA: LL[] = [
  [-17, 21], [-16.5, 24], [-13, 27.5], [-9.8, 29.8], [-9.5, 32.5], [-6.8, 34], [-5.9, 35.8], [-2, 35.1], [3, 36.8], [10, 37.2], [11, 35.5], [10, 34], [11.5, 33], [15.5, 31.3], [19.5, 30.5], [20, 32], [23, 32.6], [25, 31.8], [29, 30.9], [32.3, 31.2], [34.2, 31.2], [34.9, 29.5], [35.5, 24], [37.5, 20], [39.5, 16], [41.6, 13.5], [43.3, 12.5], [44, 10.5], [51, 11.8], [51, 10], [48, 5], [45, 2], [41.5, -1.5], [40, -3], [39, -6], [39.5, -10], [40.5, -15], [35.5, -21], [35.5, -24], [32.8, -26], [32.5, -29], [30, -31.3], [27, -33.6], [22, -34], [19.8, -34.8], [18.3, -33], [17.5, -30], [15.2, -27], [14.5, -22], [11.8, -17], [12, -13.2], [13.7, -11], [12.3, -6], [11.5, -3], [9.5, -0.5], [9.5, 3.5], [8.5, 4.5], [6, 4.3], [4.5, 6.3], [1.5, 6.2], [-2, 4.7], [-4.5, 5.2], [-7.5, 4.4], [-11.5, 7], [-13.3, 9], [-15, 11], [-17, 13.5], [-17.4, 14.8], [-16.3, 19], [-16.9, 21.5],
];
const MADAGASCAR: LL[] = [[44, -25], [47, -25.3], [50.5, -15.5], [49.3, -12], [47.3, -14.5], [44.3, -16.5], [43.5, -22]];
const GREAT_BRITAIN: LL[] = [[-5.7, 50], [-3, 50.6], [1.4, 51.2], [1.7, 52.7], [0.2, 53.5], [-0.5, 54.5], [-1.6, 55.6], [-2.2, 56.8], [-1.8, 57.6], [-4, 57.7], [-3, 58.6], [-5, 58.6], [-6.2, 57.5], [-5.6, 56], [-4.8, 54.8], [-3.2, 54.2], [-3, 53.3], [-4.6, 53.3], [-4.3, 52.3], [-5.3, 51.8], [-3.2, 51.4]];
const IRELAND: LL[] = [[-6, 52], [-6, 54], [-7.5, 55.2], [-10, 54.2], [-10, 51.6], [-8, 51.6]];
const ICELAND: LL[] = [[-24, 65.5], [-22, 66.4], [-16, 66.5], [-13.5, 65.2], [-18, 63.4], [-22.5, 63.8]];
const SICILY: LL[] = [[12.4, 38], [15.6, 38.2], [15, 36.7]];
const HONSHU: LL[] = [[130, 31], [131.5, 31.5], [132, 33.8], [135, 33.5], [136.8, 34.3], [139.8, 35], [141, 36.5], [141, 38.5], [142, 40], [141.5, 41.5], [140, 40.5], [140, 39], [139, 38], [137, 37], [135.5, 35.6], [133, 35.5], [131, 34.2], [129.8, 33]];
const HOKKAIDO: LL[] = [[140, 41.5], [141.5, 42.6], [143.5, 42], [145.5, 43.3], [144, 44.2], [142, 45.4], [141.5, 43.5], [140, 43]];
const TAIWAN: LL[] = [[120.2, 22.5], [121, 22], [121.9, 25], [121.5, 25.3], [120.1, 23.6]];
const SUMATRA: LL[] = [[95.3, 5.6], [98, 4], [104, -1], [106, -3.5], [105, -5.8], [102, -4], [99, 0], [95.5, 3]];
const BORNEO: LL[] = [[109, 1.5], [110, -1.5], [114, -4], [116.5, -3], [118, 1], [119, 5], [117, 7], [115.5, 5], [111, 2]];
const JAVA: LL[] = [[105.5, -6.8], [110, -6.9], [114.5, -7.8], [114.5, -8.7], [110, -8.2], [106, -7.5]];
const NEW_GUINEA: LL[] = [[131, -1], [135, -3.3], [138, -1.6], [141, -2.6], [145, -4.5], [147.5, -6.5], [150, -10.5], [147, -10], [143, -9], [141, -9.1], [138, -8.3], [137.8, -5.3], [133, -4]];
const LUZON: LL[] = [[120, 18.5], [122.3, 18.5], [122, 16], [124, 13], [121, 13.8], [120.5, 14.5]];
const AUSTRALIA: LL[] = [[114, -22], [114.2, -26.5], [115, -34], [118, -35], [123.5, -34], [126, -32.3], [131, -31.5], [135, -34.8], [138, -35.6], [140, -38], [144, -38.5], [146.5, -39], [150, -37.5], [151.5, -33], [153.5, -28.5], [153, -25], [150.5, -22.4], [149, -20.5], [146, -19], [145.4, -15], [143.5, -14], [142.5, -10.7], [141.5, -13], [141.5, -17], [139.5, -17.5], [136.5, -15.5], [136.8, -12.2], [132.5, -11.5], [130, -13], [129, -15], [126.5, -14], [124, -16.5], [122, -18.2], [120, -20], [116.5, -20.7]];
const NZ_NORTH: LL[] = [[172.7, -34.5], [174.5, -36.8], [178.5, -37.7], [176.8, -40], [175, -41.5], [173, -40.8], [174, -39]];
const NZ_SOUTH: LL[] = [[172.5, -40.5], [174, -41.5], [171, -44], [169, -46.6], [166.5, -46], [168, -44], [171.5, -41.5]];

export const LAND: LL[][] = [
  NORTH_AMERICA, GREENLAND, BAFFIN, ELLESMERE, VICTORIA, SOUTH_AMERICA, EURASIA, AFRICA, MADAGASCAR, GREAT_BRITAIN, IRELAND, ICELAND, SICILY,
  HONSHU, HOKKAIDO, TAIWAN, SUMATRA, BORNEO, JAVA, NEW_GUINEA, LUZON, AUSTRALIA, NZ_NORTH, NZ_SOUTH,
];
export const INLAND_SEAS: LL[][] = [BLACK_SEA, CASPIAN];

/** Places pinned through the video (lon, lat). */
export const PLACES = {
  veldhoven: [5.48, 51.42] as LL,
  oberkochen: [10.1, 48.78] as LL,
  ditzingen: [9.07, 48.83] as LL,
  sanDiego: [-117.16, 32.72] as LL,
  tokyo: [139.7, 35.7] as LL,
  hsinchu: [120.97, 24.8] as LL,
  shenzhen: [114.06, 22.54] as LL,
};

const D = Math.PI / 180;

/** Orthographic projection, relative to the globe centre (y down). `front` = cos of the angle to the viewer. */
export function projectLonLat(lon: number, lat: number, lon0: number, lat0: number, r: number) {
  const l = (lon - lon0) * D, p = lat * D, p0 = lat0 * D;
  const x = Math.cos(p) * Math.sin(l);
  const y = Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(l);
  const front = Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(l);
  if (front >= 0) return { x: x * r, y: -y * r, front };
  // far side: pull onto the horizon so outlines stay closed
  const k = 1 / Math.max(1e-6, Math.hypot(x, y));
  return { x: x * k * r, y: -y * k * r, front };
}

function polyPath(poly: LL[], lon0: number, lat0: number, r: number): string | null {
  const pts = poly.map(([lo, la]) => projectLonLat(lo, la, lon0, lat0, r));
  if (pts.every((p) => p.front < 0)) return null;
  return `M ${pts.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" L ")} Z`;
}

/** graticule line (meridian or parallel) as a polyline of front-facing segments */
function gratLine(pts: LL[], lon0: number, lat0: number, r: number): string {
  let d = "";
  let pen = false;
  for (const [lo, la] of pts) {
    const p = projectLonLat(lo, la, lon0, lat0, r);
    if (p.front < 0.02) { pen = false; continue; }
    d += `${pen ? "L" : "M"} ${p.x.toFixed(1)} ${p.y.toFixed(1)} `;
    pen = true;
  }
  return d;
}

export const WorldGlobe: React.FC<{
  id: string;
  cx: number;
  cy: number;
  r: number;
  lon0: number;
  lat0?: number;
  ocean?: string;
  land?: string;
  /** light direction on screen (unit-ish), e.g. lamp up-left */
  lightDir?: { x: number; y: number };
  rim?: string;
  grid?: number;
  /** varnish highlight strength (0 for a planet in space) */
  gloss?: number;
}> = ({ id, cx, cy, r, lon0, lat0 = 28, ocean = "#1E6A9A", land = "#E9D6A6", lightDir = { x: -0.55, y: -0.5 }, rim = "#B46BFF", grid = 0.22, gloss = 0.22 }) => {
  const lx = 0.5 + lightDir.x * 0.32, ly = 0.5 + lightDir.y * 0.32;
  const merid = Array.from({ length: 12 }, (_, i) => i * 30 - 180);
  const paral = [-60, -30, 0, 30, 60];
  return (
    <g transform={`translate(${cx} ${cy})`}>
      <defs>
        <radialGradient id={`go-${id}`} cx={lx} cy={ly} r="0.75">
          <stop offset="0" stopColor={light(ocean, 0.22)} />
          <stop offset="0.55" stopColor={ocean} />
          <stop offset="1" stopColor={shade(ocean, 0.45)} />
        </radialGradient>
        <radialGradient id={`gs-${id}`} cx={lx} cy={ly} r="0.9">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity={0} />
          <stop offset="0.55" stopColor="#0A0620" stopOpacity={0.05} />
          <stop offset="1" stopColor="#0A0620" stopOpacity={0.62} />
        </radialGradient>
        <clipPath id={`gc-${id}`}><circle r={r} /></clipPath>
      </defs>
      <circle r={r} fill={`url(#go-${id})`} />
      <g clipPath={`url(#gc-${id})`}>
        {merid.map((lo) => (
          <path key={`m${lo}`} d={gratLine(Array.from({ length: 37 }, (_, k) => [lo, -90 + k * 5] as LL), lon0, lat0, r)} stroke="#FFFFFF" strokeOpacity={grid} strokeWidth={Math.max(1, r * 0.004)} fill="none" />
        ))}
        {paral.map((la) => (
          <path key={`p${la}`} d={gratLine(Array.from({ length: 73 }, (_, k) => [-180 + k * 5, la] as LL), lon0, lat0, r)} stroke="#FFFFFF" strokeOpacity={la === 0 ? grid * 1.6 : grid} strokeWidth={Math.max(1, r * (la === 0 ? 0.006 : 0.004))} fill="none" />
        ))}
        {LAND.map((poly, i) => {
          const d = polyPath(poly, lon0, lat0, r);
          return d ? (
            <g key={i}>
              <path d={d} fill={shade(land, 0.25)} transform={`translate(${r * 0.006} ${r * 0.008})`} />
              <path d={d} fill={land} stroke={light(land, 0.25)} strokeWidth={Math.max(1, r * 0.004)} strokeLinejoin="round" />
            </g>
          ) : null;
        })}
        {INLAND_SEAS.map((poly, i) => {
          const d = polyPath(poly, lon0, lat0, r);
          return d ? <path key={`s${i}`} d={d} fill={mix(ocean, land, 0.15)} /> : null;
        })}
        {/* lamp shading + terminator */}
        <circle r={r} fill={`url(#gs-${id})`} />
        {/* glossy varnish highlight */}
        <ellipse cx={(lx - 0.5) * 2 * r * 0.75} cy={(ly - 0.5) * 2 * r * 0.75} rx={r * 0.3} ry={r * 0.18} fill="#FFFFFF" opacity={gloss} transform={`rotate(-35 ${(lx - 0.5) * 2 * r * 0.75} ${(ly - 0.5) * 2 * r * 0.75})`} />
      </g>
      {/* rim light */}
      <circle r={r - r * 0.012} fill="none" stroke={rim} strokeOpacity={0.55} strokeWidth={r * 0.024} strokeDasharray={`${r * 2.2} ${r * 10}`} transform="rotate(10)" />
    </g>
  );
};

/** Push-pin standing on the globe at (lon, lat). `drop` 0..1 = falling in from above; `glow` lights the head. */
export const GlobePin: React.FC<{
  cx: number;
  cy: number;
  r: number;
  lon0: number;
  lat0: number;
  at: LL;
  color?: string;
  size?: number;
  drop?: number;
  glow?: number;
  squash?: number;
}> = ({ cx, cy, r, lon0, lat0, at, color = "#B46BFF", size = 1, drop = 1, glow = 0, squash = 0 }) => {
  const p = projectLonLat(at[0], at[1], lon0, lat0, r);
  if (p.front < 0.08) return null;
  const vis = Math.min(1, (p.front - 0.08) / 0.15);
  const nx = p.x / r, ny = p.y / r;
  const len = 54 * size;
  const fall = (1 - drop) * 420;
  const bx = cx + p.x, by = cy + p.y;
  const hx = bx + nx * len * 0.35, hy = by + ny * len * 0.35 - len * (1 - squash * 0.25) - fall;
  const hr = 15 * size;
  return (
    <g opacity={vis}>
      {/* contact shadow on the globe */}
      <ellipse cx={bx + 4} cy={by + 2} rx={hr * 0.9 * drop} ry={hr * 0.35 * drop} fill="#0A0620" opacity={0.35 * drop} />
      {glow > 0 ? (
        <g style={{ mixBlendMode: "screen" }}>
          <circle cx={hx} cy={hy} r={hr * (2.2 + 1.2 * glow)} fill={rgba(color, 0.12 * glow)} />
          <circle cx={hx} cy={hy} r={hr * (1.4 + 0.5 * glow)} fill={rgba(color, 0.3 * glow)} />
        </g>
      ) : null}
      <line x1={bx} y1={by} x2={hx} y2={hy} stroke="#D8DCEC" strokeWidth={4 * size} strokeLinecap="round" />
      <line x1={bx} y1={by} x2={hx} y2={hy} stroke="#FFFFFF" strokeWidth={1.4 * size} strokeLinecap="round" opacity={0.7} />
      <ellipse cx={hx} cy={hy} rx={hr * (1 + squash * 0.3)} ry={hr * (1 - squash * 0.25)} fill={shade(color, 0.15)} />
      <ellipse cx={hx} cy={hy - hr * 0.08} rx={hr * 0.86 * (1 + squash * 0.3)} ry={hr * 0.84 * (1 - squash * 0.25)} fill={mix(color, "#FFFFFF", 0.12 + 0.5 * glow)} />
      <circle cx={hx - hr * 0.35} cy={hy - hr * 0.38} r={hr * 0.28} fill="#FFFFFF" opacity={0.85} />
    </g>
  );
};

/** Where the pin's head sits on screen (for the zDive focus and tags). */
export function pinHead(cx: number, cy: number, r: number, lon0: number, lat0: number, at: LL, size = 1) {
  const p = projectLonLat(at[0], at[1], lon0, lat0, r);
  const nx = p.x / r, ny = p.y / r;
  const len = 54 * size;
  return { x: cx + p.x + nx * len * 0.35, y: cy + p.y + ny * len * 0.35 - len, front: p.front };
}
