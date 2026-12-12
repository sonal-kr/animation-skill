/**
 * S55 set: a night map of Taiwan and the strait. Hand-placed lon/lat outlines (Taiwan's coast, the facing mainland
 * coast, Penghu), city lights, the central mountain spine, chip routes leaving the island for the world, and, for the
 * deep zoom, a science-park campus whose main fab has its roof cut away to show rows of machines.
 * Map units: 1 unit = 1 px at zoom 1. Projection: equirectangular around 23.7° N.
 */
import React from "react";
import { rand, rgba } from "../../../components/hybrid-kit";
import { FONT } from "./cine";

export type LL = [number, number];
export type Pt = { x: number; y: number };
const LON0 = 120.9, LAT0 = 23.7, K = 210, CX = 1060, CY = 540, COSL = Math.cos((LAT0 * Math.PI) / 180);
export const mapXY = ([lon, lat]: LL): Pt => ({ x: CX + (lon - LON0) * K * COSL, y: CY - (lat - LAT0) * K });

export const TAIWAN: LL[] = [
  [121.56, 25.3], [121.75, 25.16], [121.93, 25.03], [121.82, 24.85], [121.85, 24.58], [121.7, 24.3], [121.62, 24.0],
  [121.5, 23.6], [121.38, 23.2], [121.15, 22.75], [120.95, 22.4], [120.88, 22.05], [120.85, 21.9], [120.72, 22.0],
  [120.62, 22.3], [120.4, 22.5], [120.27, 22.62], [120.15, 22.95], [120.1, 23.3], [120.17, 23.7], [120.35, 24.05],
  [120.55, 24.35], [120.8, 24.72], [120.95, 24.9], [121.1, 25.05], [121.4, 25.17],
];
const MAINLAND: LL[] = [
  [121.2, 28.6], [120.6, 28.0], [120.3, 27.3], [120.1, 26.7], [119.7, 26.3], [119.6, 25.9], [119.5, 25.5], [119.1, 25.2],
  [118.9, 24.9], [118.6, 24.6], [118.1, 24.45], [117.7, 24.1], [117.2, 23.65], [116.7, 23.3], [116.3, 22.95],
  [115.6, 22.8], [115.0, 22.7], [114.5, 22.5], [114.1, 22.3], [113.6, 22.2], [113.0, 21.9],
];
const PENGHU: LL[] = [[119.58, 23.62], [119.62, 23.55], [119.55, 23.52], [119.52, 23.58]];
export const HSINCHU: LL = [121.0, 24.78];
const CITIES: { ll: LL; n: number; r: number }[] = [
  { ll: [121.52, 25.04], n: 70, r: 0.16 }, { ll: [121.3, 24.99], n: 40, r: 0.12 }, { ll: [120.98, 24.8], n: 36, r: 0.1 },
  { ll: [120.68, 24.15], n: 50, r: 0.13 }, { ll: [120.45, 23.48], n: 22, r: 0.08 }, { ll: [120.2, 23.0], n: 40, r: 0.12 },
  { ll: [120.3, 22.63], n: 50, r: 0.13 }, { ll: [121.6, 23.98], n: 12, r: 0.06 }, { ll: [121.15, 22.76], n: 10, r: 0.05 },
  { ll: [121.75, 24.75], n: 12, r: 0.06 },
  // the facing coast
  { ll: [119.3, 26.07], n: 40, r: 0.14 }, { ll: [118.6, 24.9], n: 30, r: 0.12 }, { ll: [118.1, 24.5], n: 40, r: 0.12 },
  { ll: [116.7, 23.37], n: 30, r: 0.12 },
];

/** closed Catmull-Rom spline through screen points */
export function smoothClosed(p: Pt[]): string {
  const n = p.length;
  let d = `M ${p[0].x.toFixed(1)} ${p[0].y.toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const p0 = p[(i - 1 + n) % n], p1 = p[i], p2 = p[(i + 1) % n], p3 = p[(i + 2) % n];
    d += ` C ${(p1.x + (p2.x - p0.x) / 6).toFixed(1)} ${(p1.y + (p2.y - p0.y) / 6).toFixed(1)}, ${(p2.x - (p3.x - p1.x) / 6).toFixed(1)} ${(p2.y - (p3.y - p1.y) / 6).toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d + " Z";
}
export const TAIWAN_D = smoothClosed(TAIWAN.map(mapXY));
const MAINLAND_D = (() => {
  const pts = MAINLAND.map(mapXY);
  return `M -3000 ${pts[0].y} L ${pts.map((q) => `${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join(" L ")} L -3000 ${pts[pts.length - 1].y + 600} Z`;
})();

export const NightSea: React.FC<{ t: number; dimTw?: number }> = ({ t }) => (
  <g>
    <defs>
      <radialGradient id="tw-sea" cx="0.55" cy="0.45" r="0.8">
        <stop offset="0" stopColor="#0C2440" />
        <stop offset="1" stopColor="#040A18" />
      </radialGradient>
      <linearGradient id="tw-land" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#1E3A34" />
        <stop offset="1" stopColor="#0E2220" />
      </linearGradient>
      <filter id="tw-soft"><feGaussianBlur stdDeviation={6} /></filter>
    </defs>
    <rect x={-3000} y={-2000} width={7000} height={5000} fill="url(#tw-sea)" />
    {/* faint sea swell lines */}
    {Array.from({ length: 26 }, (_, i) => (
      <path key={i} d={`M ${-600 + ((i * 97) % 300)} ${-200 + i * 60 + 6 * Math.sin(t * 0.01 + i)} q 400 -14 800 0 t 800 0 t 800 0`} fill="none" stroke="#2A5A8A" strokeWidth={1.2} opacity={0.12} />
    ))}
    <path d={MAINLAND_D} fill="url(#tw-land)" />
    <path d={MAINLAND_D} fill="none" stroke="#4A8A78" strokeWidth={2} opacity={0.5} />
    <path d={smoothClosed(PENGHU.map(mapXY))} fill="#1E3A34" stroke="#4A8A78" strokeWidth={1.5} />
  </g>
);

export const Island: React.FC<{ glow: number }> = ({ glow }) => {
  const spine = [[121.6, 25.0], [121.3, 24.3], [121.0, 23.5], [120.85, 22.6]].map((ll) => mapXY(ll as LL));
  return (
    <g>
      <path d={TAIWAN_D} fill="#2A6A5A" opacity={0.35 * glow} filter="url(#tw-soft)" transform="translate(0 0)" />
      <path d={TAIWAN_D} fill="url(#tw-land)" />
      <path d={`M ${spine.map((q) => `${q.x} ${q.y}`).join(" L ")}`} fill="none" stroke="#0A1A16" strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" opacity={0.6} filter="url(#tw-soft)" />
      <path d={`M ${spine.map((q) => `${q.x - 6} ${q.y - 2}`).join(" L ")}`} fill="none" stroke="#3A6A5A" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" opacity={0.35} />
      <path d={TAIWAN_D} fill="none" stroke="#7ADAB8" strokeWidth={2.5} opacity={0.55 + 0.35 * glow} />
    </g>
  );
};

/** seeded city lights; `dim` fades all but Hsinchu's park */
export const CityLights: React.FC<{ t: number; o: number; dim: number }> = ({ t, o, dim }) => (
  <g style={{ mixBlendMode: "screen" }} opacity={o}>
    {CITIES.map((c, ci) => {
      const ctr = mapXY(c.ll);
      const isPark = ci === 2;
      const k = isPark ? 1 : 1 - 0.55 * dim;
      return (
        <g key={ci} opacity={k}>
          <circle cx={ctr.x} cy={ctr.y} r={c.r * K * 0.9} fill="#FFB860" opacity={0.18} style={{ filter: "blur(8px)" }} />
          {Array.from({ length: c.n }, (_, i) => {
            const a = rand(`cl${ci}a${i}`) * Math.PI * 2, rr = Math.sqrt(rand(`cl${ci}r${i}`)) * c.r * K;
            const tw = 0.7 + 0.3 * Math.sin(t * 0.05 + i * 1.7);
            return <circle key={i} cx={ctr.x + Math.cos(a) * rr} cy={ctr.y + Math.sin(a) * rr * 0.9} r={rand(`cl${ci}s${i}`, 0.8, 2.2)} fill={i % 7 ? "#FFD49A" : "#FFFFFF"} opacity={tw} />;
          })}
        </g>
      );
    })}
  </g>
);

/** chip routes leaving the island for the world: curves from Hsinchu off the map, small violet chips riding them */
const ROUTES = Array.from({ length: 11 }, (_, i) => {
  const a = -Math.PI * 0.95 + i * ((Math.PI * 1.9) / 10) + 0.12 * Math.sin(i * 3.1);
  const far = 1500;
  return { a, far, bend: (i % 2 ? 1 : -1) * 0.35 };
});
export const ChipRoutes: React.FC<{ from: Pt; p: number; flow: number; o: number }> = ({ from, p, flow, o }) => {
  if (o <= 0.01) return null;
  return (
    <g opacity={o}>
      {ROUTES.map((r, i) => {
        const to = { x: from.x + Math.cos(r.a) * r.far, y: from.y + Math.sin(r.a) * r.far * 0.8 };
        const mid = { x: (from.x + to.x) / 2 - Math.sin(r.a) * r.far * r.bend, y: (from.y + to.y) / 2 + Math.cos(r.a) * r.far * r.bend * 0.8 };
        const at = (s: number) => ({ x: (1 - s) * (1 - s) * from.x + 2 * (1 - s) * s * mid.x + s * s * to.x, y: (1 - s) * (1 - s) * from.y + 2 * (1 - s) * s * mid.y + s * s * to.y });
        const reach = Math.max(0, Math.min(1, p * 1.4 - i * 0.04));
        const N = 18;
        const pts = Array.from({ length: N + 1 }, (_, k) => at((k / N) * reach));
        return (
          <g key={i}>
            <path d={`M ${pts.map((q) => `${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join(" L ")}`} fill="none" stroke="#B46BFF" strokeWidth={2.4} strokeDasharray="10 9" opacity={0.6} />
            {[0, 1, 2].map((j) => {
              const s = ((flow * 0.012 + j / 3 + i * 0.13) % 1) * reach;
              if (s < 0.03) return null;
              const q = at(s);
              return (
                <g key={j} transform={`translate(${q.x} ${q.y})`}>
                  <rect x={-14} y={-14} width={28} height={28} rx={8} fill="#B46BFF" opacity={0.35} style={{ filter: "blur(5px)" }} />
                  <rect x={-6} y={-6} width={12} height={12} rx={2} fill="#EBD9FF" stroke="#B46BFF" strokeWidth={2} />
                </g>
              );
            })}
          </g>
        );
      })}
    </g>
  );
};

/** plain-text company tag (no flag): name, a town line with an island glyph, leader to `at` */
export const CompanyTag: React.FC<{ x: number; y: number; at: Pt; name: string; town: string; p: number; type: number; color: string }> = ({ x, y, at, name, town, p, type, color }) => {
  if (p <= 0.01) return null;
  const s = Math.min(1.06, p);
  const W = 420, H = 128;
  const shown = town.slice(0, Math.round(town.length * Math.max(0, Math.min(1, type))));
  const glyph = smoothClosed(TAIWAN.map((ll) => { const q = mapXY(ll); return { x: (q.x - CX) * 0.085, y: (q.y - CY) * 0.085 }; }));
  return (
    <g opacity={Math.min(1, p * 1.6)}>
      <line x1={x - W / 2} y1={y + H / 2} x2={at.x} y2={at.y} stroke={color} strokeWidth={3} strokeDasharray="8 7" opacity={0.85} />
      <circle cx={at.x} cy={at.y} r={8} fill={color} />
      <g transform={`translate(${x} ${y}) scale(${s}) translate(${-W / 2} 0)`}>
        <rect x={6} y={10} width={W} height={H} rx={22} fill="#05040C" opacity={0.35} />
        <rect x={0} y={0} width={W} height={H} rx={22} fill="rgba(12,10,30,0.92)" stroke={color} strokeWidth={3} />
        <text x={28} y={62} fontFamily={FONT} fontWeight={900} fontSize={52} letterSpacing={3} fill="#FFFFFF">{name}</text>
        <g transform={`translate(${W - 60} 50)`}><path d={glyph} fill="#2A6A5A" stroke="#7ADAB8" strokeWidth={2} /></g>
        <g transform="translate(30 98)">
          <path d="M 0 -14 C -9 -14 -12 -6 -12 -3 C -12 5 0 14 0 14 C 0 14 12 5 12 -3 C 12 -6 9 -14 0 -14 Z" fill={color} />
          <circle cx={0} cy={-4} r={4} fill="#0C0A1E" />
          <text x={22} y={8} fontFamily={FONT} fontWeight={800} fontSize={27} letterSpacing={1} fill="#D9DCF2">{shown}</text>
        </g>
      </g>
    </g>
  );
};

/**
 * The science park seen from very high zoom, drawn in map units around `c` (Hsinchu): roads, fab blocks with lit
 * roofs, and the main fab with its roof cut away: a white clean-room floor with rows of machines whose windows light
 * in a travelling wave (`wave` = running phase). `o` fades the whole campus in.
 */
export const FAB = { w: 36, h: 17, rows: 4, cols: 7 };
export const Campus: React.FC<{ c: Pt; o: number; wave: number; on: number; t: number }> = ({ c, o, wave, on, t }) => {
  if (o <= 0.01) return null;
  const blocks = [
    { x: -44, y: -20, w: 20, h: 10 }, { x: 26, y: -22, w: 22, h: 12 }, { x: -48, y: 14, w: 24, h: 11 }, { x: 28, y: 14, w: 20, h: 12 },
    { x: -12, y: -30, w: 26, h: 8 }, { x: -6, y: 22, w: 22, h: 9 },
  ];
  const F = FAB;
  const mw = 3.7, mh = 1.55, gapX = (F.w - 4 - F.cols * mw) / (F.cols - 1), gapY = (F.h - 4 - F.rows * (mh + 1.1)) / (F.rows - 1);
  return (
    <g transform={`translate(${c.x} ${c.y})`} opacity={o}>
      {/* park ground + roads */}
      <rect x={-70} y={-44} width={140} height={88} rx={6} fill="#14261E" />
      {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={rand(`tr${i}`, -68, 68)} cy={rand(`ty${i}`, -42, 42)} r={rand(`trr${i}`, 1.2, 2.6)} fill="#1E3A2A" />)}
      {[-26, 12].map((yy) => <rect key={yy} x={-70} y={yy} width={140} height={1.4} fill="#3A4448" />)}
      {[-28, 24].map((xx) => <rect key={xx} x={xx} y={-44} width={1.4} height={88} fill="#3A4448" />)}
      {[-26, 12].map((yy) => Array.from({ length: 30 }, (_, i) => <circle key={`${yy}${i}`} cx={-68 + i * 4.6} cy={yy + 0.7} r={0.22} fill="#FFD49A" opacity={0.8} />))}
      {/* other fab blocks: roof + front face */}
      {blocks.map((b, i) => (
        <g key={i}>
          <rect x={b.x + 0.6} y={b.y + 0.8} width={b.w} height={b.h + 1.2} fill="#05080A" opacity={0.5} />
          <rect x={b.x} y={b.y + b.h} width={b.w} height={1.2} fill="#7A808C" />
          <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={0.4} fill="#B8BEC8" />
          {Array.from({ length: Math.floor(b.w / 3) }, (_, k) => <rect key={k} x={b.x + 1 + k * 3} y={b.y + 1} width={1.6} height={b.h - 2} fill="#9CA2AE" opacity={0.6} />)}
          <rect x={b.x} y={b.y} width={b.w} height={0.3} fill="#FFFFFF" opacity={0.6} />
        </g>
      ))}
      {/* the main fab, roof cut away */}
      <g transform={`translate(${-F.w / 2} ${-F.h / 2})`}>
        <rect x={0.8} y={1} width={F.w} height={F.h + 1.6} fill="#05080A" opacity={0.5} />
        <rect x={0} y={F.h} width={F.w} height={1.6} fill="#8A909C" />
        <rect x={0} y={0} width={F.w} height={F.h} fill="#E8ECF4" />
        {/* clean-room floor tiles */}
        {Array.from({ length: 18 }, (_, i) => <rect key={i} x={i * 2} y={0} width={0.08} height={F.h} fill="#C8D0E0" />)}
        <rect x={0} y={0} width={F.w} height={F.h} fill="none" stroke="#9CA2AE" strokeWidth={1.4} />
        <rect x={-0.7} y={-0.7} width={F.w + 1.4} height={1.4} fill="#C0C6D0" />
        {Array.from({ length: F.rows * F.cols }, (_, i) => {
          const r = Math.floor(i / F.cols), cc = i % F.cols;
          const x = 2 + cc * (mw + gapX), y = 2 + r * (mh + 1.1 + gapY);
          const show = Math.max(0, Math.min(1, on * (F.rows * F.cols + 6) - (r * 2 + cc)));
          const k = 0.35 + 0.65 * Math.pow(Math.max(0, Math.sin(wave - cc * 0.55 - r * 0.9)), 6);
          return (
            <g key={i} opacity={show} transform={`translate(${x + mw / 2} ${y + mh}) scale(${0.85 + 0.15 * show}) translate(${-mw / 2} ${-mh})`}>
              <rect x={0.2} y={0.3} width={mw} height={mh + 1.1} fill="#5A6070" opacity={0.25} />
              <rect x={0} y={mh} width={mw} height={1.0} fill="#9AA0B4" />
              <rect x={0} y={0} width={mw} height={mh} rx={0.25} fill="#F6F7FB" />
              <rect x={0.25} y={0.25} width={mw * 0.35} height={mh - 0.5} rx={0.15} fill="#D8DCE8" />
              <rect x={mw * 0.45} y={mh + 0.2} width={mw * 0.42} height={0.55} rx={0.12} fill="#B46BFF" opacity={0.4 + 0.6 * k} />
              <circle cx={mw * 0.66} cy={mh + 0.5} r={1.4} fill="#B46BFF" opacity={0.35 * k}/>
            </g>
          );
        })}
      </g>
      <text x={0} y={-F.h / 2 - 2.6} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={2.2} letterSpacing={0.3} fill="#E6E2FF" opacity={0.7 + 0.1 * Math.sin(t * 0.05)}>FAB · EUV FLEET</text>
    </g>
  );
};

export { rgba };
