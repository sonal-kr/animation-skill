/**
 * The supplier web on the night globe (S46): ~1,800 deterministic supplier lights placed on real land (clusters where
 * high-tech industry is dense: Benelux, Germany, the US coasts, Japan, Taiwan…), arcs that carry parts to Veldhoven,
 * and the red "only one" flares for the hardest parts.
 */
import React from "react";
import { rand, rgba } from "../../../components/hybrid-kit";
import { LAND, projectLonLat, type LL } from "./globe";
import { FONT } from "./cine";

function inPoly(lon: number, lat: number, poly: LL[]) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
const onLand = (lon: number, lat: number) => LAND.some((p) => inPoly(lon, lat, p));

const CLUSTERS: { c: LL; sp: number; w: number }[] = [
  { c: [5.2, 51.5], sp: 1.4, w: 0.12 },
  { c: [10, 50], sp: 2.8, w: 0.18 },
  { c: [2.5, 47], sp: 2.8, w: 0.06 },
  { c: [-1.5, 52.5], sp: 1.6, w: 0.05 },
  { c: [8.8, 46.3], sp: 1.6, w: 0.06 },
  { c: [15, 59], sp: 3.5, w: 0.03 },
  { c: [19, 50], sp: 3.5, w: 0.04 },
  { c: [12, 43], sp: 2.2, w: 0.03 },
  { c: [-77, 40], sp: 4.5, w: 0.1 },
  { c: [-120, 37], sp: 3.5, w: 0.07 },
  { c: [-92, 37], sp: 7, w: 0.06 },
  { c: [138, 36], sp: 2.6, w: 0.08 },
  { c: [127.5, 36.5], sp: 1.4, w: 0.03 },
  { c: [121, 23.8], sp: 0.5, w: 0.02 },
  { c: [115, 30], sp: 5, w: 0.04 },
  { c: [35, 32], sp: 0.8, w: 0.01 },
  { c: [-46, -23], sp: 3, w: 0.01 },
  { c: [-99, 20], sp: 3, w: 0.01 },
];
const gauss = (seed: string) => {
  const u = Math.max(1e-6, rand(`${seed}u`)), v = rand(`${seed}v`);
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
};

export type Dot = { ll: LL; b: number; arc: boolean };
export const SUPPLIER_DOTS: Dot[] = (() => {
  const out: Dot[] = [];
  const total = CLUSTERS.reduce((a, c) => a + c.w, 0);
  let tries = 0;
  while (out.length < 1800 && tries < 30000) {
    const r = rand(`sd${tries}`) * total;
    let acc = 0, cl = CLUSTERS[0];
    for (const c of CLUSTERS) { acc += c.w; if (r <= acc) { cl = c; break; } }
    const lon = cl.c[0] + gauss(`sx${tries}`) * cl.sp * 1.3;
    const lat = cl.c[1] + gauss(`sy${tries}`) * cl.sp * 0.8;
    tries++;
    if (!onLand(lon, lat)) continue;
    out.push({ ll: [lon, lat], b: 0.5 + 0.5 * rand(`sb${tries}`), arc: out.length % 26 === 0 });
  }
  return out;
})();

/** supplier lights + supply arcs to `hub`, on a globe at (cx, cy, r); `dim` 0..1 greys them; `flow` = time */
export const SupplierLights: React.FC<{ cx: number; cy: number; r: number; lon0: number; lat0: number; hub: LL; on: number; dim: number; arcs: number; flow: number }> = ({ cx, cy, r, lon0, lat0, hub, on, dim, arcs, flow }) => {
  const h = projectLonLat(hub[0], hub[1], lon0, lat0, r);
  const n = Math.round(SUPPLIER_DOTS.length * on);
  return (
    <g>
      {arcs > 0.01
        ? SUPPLIER_DOTS.slice(0, n).map((d, i) => {
            if (!d.arc) return null;
            const p = projectLonLat(d.ll[0], d.ll[1], lon0, lat0, r);
            if (p.front < 0.1 || h.front < 0.1) return null;
            const mx = (p.x + h.x) / 2, my = (p.y + h.y) / 2;
            const len = Math.hypot(p.x - h.x, p.y - h.y);
            const lift = 1 + Math.min(0.5, len / r) * 0.5;
            const qx = cx + mx * lift, qy = cy + my * lift - len * 0.12;
            return (
              <path key={i} d={`M ${cx + p.x} ${cy + p.y} Q ${qx} ${qy} ${cx + h.x} ${cy + h.y}`} fill="none" stroke="#C99BFF" strokeWidth={1.6} strokeOpacity={0.5 * arcs * (1 - dim)} strokeDasharray="6 10" strokeDashoffset={-flow * 2 - i * 3} />
            );
          })
        : null}
      {SUPPLIER_DOTS.slice(0, n).map((d, i) => {
        const p = projectLonLat(d.ll[0], d.ll[1], lon0, lat0, r);
        if (p.front < 0.04) return null;
        const vis = Math.min(1, (p.front - 0.04) / 0.2);
        const tw = 0.8 + 0.2 * Math.sin(flow * 0.15 + i * 1.7);
        const c = dim > 0.5 ? "#8A90A8" : "#FFE6B0";
        return <circle key={i} cx={cx + p.x} cy={cy + p.y} r={1.9 + d.b * 1.1} fill={c} opacity={vis * tw * d.b * (1 - 0.8 * dim)} />;
      })}
    </g>
  );
};

/** a red "only one" flare at (x, y) screen; `p` pops, `t` pulses */
export const OnlyOneFlare: React.FC<{ x: number; y: number; p: number; t: number; size?: number }> = ({ x, y, p, t, size = 1 }) => {
  if (p <= 0.01) return null;
  const s = Math.min(1.08, p) * size;
  const ring = (t % 40) / 40;
  return (
    <g>
      <circle cx={x} cy={y} r={(14 + 40 * ring) * s} fill="none" stroke="#FF5A6A" strokeWidth={3} opacity={(1 - ring) * 0.8} />
      <circle cx={x} cy={y} r={26 * s} fill={rgba("#FF4A5A", 0.3)} style={{ filter: "blur(4px)" }} />
      <circle cx={x} cy={y} r={8 * s} fill="#FF4A5A" />
      <circle cx={x} cy={y} r={3.5 * s} fill="#FFE0E4" />
    </g>
  );
};

/** tag: part name + a red ONLY ONE chip, with a leader to the flare */
export const OnlyOneTag: React.FC<{ x: number; y: number; at: { x: number; y: number }; label: string; p: number }> = ({ x, y, at, label, p }) => {
  if (p <= 0.01) return null;
  const s = Math.min(1.08, p);
  const W = 44 + label.length * 20 + 150, H = 58;
  return (
    <g opacity={Math.min(1, p * 1.5)}>
      <line x1={x} y1={y} x2={at.x} y2={at.y} stroke="#FF8A96" strokeWidth={2.5} strokeDasharray="6 6" opacity={0.8} />
      <g transform={`translate(${x} ${y}) scale(${s}) translate(${-W / 2} ${-H / 2})`}>
        <rect x={4} y={6} width={W} height={H} rx={29} fill="#05040C" opacity={0.45} />
        <rect width={W} height={H} rx={29} fill="rgba(20,8,16,0.93)" stroke="#FF5A6A" strokeWidth={3} />
        <text x={24} y={39} fontFamily={FONT} fontWeight={900} fontSize={31} fill="#FFFFFF">{label}</text>
        <rect x={W - 150} y={10} width={136} height={38} rx={19} fill="#FF4A5A" />
        <text x={W - 82} y={37} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={22} letterSpacing={2} fill="#FFFFFF">ONLY ONE</text>
      </g>
    </g>
  );
};
