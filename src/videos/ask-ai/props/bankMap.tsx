/**
 * The "bank" corner of the meaning map (video 4, Part 4: S12 + S14). Same plate, grid and perspective camera as S11
 * (props/meaningMap.ts project()), seen up close: a WATER neighbourhood with a flowing river on the left, a MONEY
 * neighbourhood with stacks of coins on the right, and the word "bank" starting exactly between them.
 * Also the shared ground helpers (near-plane clipped polygons / segments, circles, flat arrows).
 */
import React from "react";
import { rand, rgba, mix, shade } from "../../../components/hybrid-kit";
import { FONT } from "../../only-one/props/cine";
import { PER, project, type MapCam } from "./meaningMap";
import { PAL } from "./palette";

export type UV = { u: number; v: number };
const NEAR = PER - 160;
export const zOf = (cam: MapCam, u: number, v: number) => {
  const sp = (cam.spin * Math.PI) / 180;
  const y1 = (u - cam.cu) * Math.sin(sp) + (v - cam.cv) * Math.cos(sp);
  return y1 * Math.sin((cam.tilt * Math.PI) / 180) + cam.dz;
};
/** clip a ground polygon to the camera's near plane, then project it */
export const groundPoly = (cam: MapCam, pts: UV[]) => {
  const out: UV[] = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    const za = zOf(cam, a.u, a.v);
    const zb = zOf(cam, b.u, b.v);
    if (za <= NEAR) out.push(a);
    if ((za <= NEAR) !== (zb <= NEAR)) {
      const k = (NEAR - za) / (zb - za);
      out.push({ u: a.u + (b.u - a.u) * k, v: a.v + (b.v - a.v) * k });
    }
  }
  return out.map((p) => { const q = project(cam, p.u, p.v); return `${q.x.toFixed(1)},${q.y.toFixed(1)}`; }).join(" ");
};
export const groundSeg = (cam: MapCam, a: UV, b: UV): string | null => {
  const za = zOf(cam, a.u, a.v);
  const zb = zOf(cam, b.u, b.v);
  if (za > NEAR && zb > NEAR) return null;
  let A = a;
  let B = b;
  if (za > NEAR) { const k = (NEAR - za) / (zb - za); A = { u: a.u + (b.u - a.u) * k, v: a.v + (b.v - a.v) * k }; }
  if (zb > NEAR) { const k = (NEAR - za) / (zb - za); B = { u: a.u + (b.u - a.u) * k, v: a.v + (b.v - a.v) * k }; }
  const p = project(cam, A.u, A.v);
  const q = project(cam, B.u, B.v);
  return `M ${p.x.toFixed(1)} ${p.y.toFixed(1)} L ${q.x.toFixed(1)} ${q.y.toFixed(1)}`;
};
/** polyline along the ground (each point projected; points behind the near plane dropped) */
export const groundLine = (cam: MapCam, pts: UV[]) => {
  const ok = pts.filter((p) => zOf(cam, p.u, p.v) <= NEAR).map((p) => project(cam, p.u, p.v));
  return ok.length < 2 ? null : "M " + ok.map((q) => `${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join(" L ");
};
export const circ = (u: number, v: number, r: number, n = 36): UV[] => Array.from({ length: n }, (_, i) => ({ u: u + Math.cos((i / n) * Math.PI * 2) * r, v: v + Math.sin((i / n) * Math.PI * 2) * r }));
/** flat arrow on the ground from a to b (width w), drawn to progress p */
export const arrowPts = (a: UV, b: UV, w: number, p: number): UV[] => {
  const dx = b.u - a.u;
  const dy = b.v - a.v;
  const len = Math.hypot(dx, dy) * Math.max(0.001, p);
  const ux = dx / Math.hypot(dx, dy);
  const uy = dy / Math.hypot(dx, dy);
  const nx = -uy;
  const ny = ux;
  const head = Math.min(len, w * 2.2);
  const sh = len - head;
  const P = (s: number, o: number): UV => ({ u: a.u + ux * s + nx * o, v: a.v + uy * s + ny * o });
  return [P(0, -w / 2), P(sh, -w / 2), P(sh, -w * 1.25), P(len, 0), P(sh, w * 1.25), P(sh, w / 2), P(0, w / 2)];
};

// ── the bank corner ────────────────────────────────────────────────────────────
export const BHALF = 1900;
export const START: UV = { u: 0, v: 0 };
export const WATER = { u: -760, v: -60, r: 430 };
export const MONEY = { u: 760, v: -60, r: 430 };
/** where "bank" lands once its neighbours have pulled it */
export const BANK_W: UV = { u: -420, v: -10 };
export const BANK_M: UV = { u: 420, v: -10 };
/** the context words that do the pulling in S14 */
export const RIVER: UV = { u: -660, v: -170 };
export const LOAN: UV = { u: 660, v: -170 };

type Region = { u: number; v: number; r: number; c: string; name?: string };
export const BREGIONS: Region[] = [
  { ...WATER, c: PAL.cyan, name: "WATER" },
  { ...MONEY, c: PAL.yellow, name: "MONEY" },
  { u: -60, v: -1150, r: 360, c: PAL.lime },
  { u: -1450, v: 900, r: 330, c: PAL.pink },
  { u: 1350, v: 950, r: 330, c: PAL.purple },
  { u: 60, v: 1150, r: 300, c: PAL.magenta },
  { u: -1450, v: -1250, r: 300, c: PAL.sky },
  { u: 1400, v: -1250, r: 300, c: PAL.azure },
];

export type SmallWord = { w: string; u: number; v: number; c: string };
export const BSMALL: SmallWord[] = [
  { w: "river", u: RIVER.u, v: RIVER.v, c: PAL.cyan },
  { w: "shore", u: -560, v: 150, c: PAL.cyan },
  { w: "fish", u: -980, v: -260, c: PAL.cyan },
  { w: "boat", u: -880, v: 200, c: PAL.cyan },
  { w: "lake", u: -1040, v: 40, c: PAL.cyan },
  { w: "loan", u: LOAN.u, v: LOAN.v, c: PAL.yellow },
  { w: "cash", u: 560, v: 150, c: PAL.yellow },
  { w: "coin", u: 980, v: -250, c: PAL.yellow },
  { w: "vault", u: 900, v: 200, c: PAL.yellow },
  { w: "credit", u: 1060, v: 30, c: PAL.yellow },
];

export type BDot = { u: number; v: number; c: string; r: number; ph: number };
export const BDOTS: BDot[] = (() => {
  const out: BDot[] = [];
  BREGIONS.forEach((g, gi) => {
    const n = g.name ? 52 : 40;
    for (let i = 0; i < n; i++) {
      const a = rand(`bd-a-${gi}-${i}`) * Math.PI * 2;
      const d = Math.pow(rand(`bd-d-${gi}-${i}`), 0.7) * g.r * 0.95;
      out.push({ u: g.u + Math.cos(a) * d, v: g.v + Math.sin(a) * d, c: g.c, r: rand(`bd-r-${gi}-${i}`, 7, 13), ph: rand(`bd-p-${gi}-${i}`, 0, 6.28) });
    }
  });
  for (let i = 0; i < 110; i++) {
    const u = rand(`bs-u${i}`, -BHALF * 0.95, BHALF * 0.95);
    const v = rand(`bs-v${i}`, -BHALF * 0.95, BHALF * 0.95);
    if (Math.hypot(u, v) < 260) continue; // keep the starting address clear
    out.push({ u, v, c: [PAL.azure, PAL.violet, PAL.sky][i % 3], r: rand(`bs-r${i}`, 5, 9), ph: rand(`bs-p${i}`, 0, 6.28) });
  }
  return out;
})();

/** the river: a wavy band through the WATER neighbourhood, north → south */
const RIVER_C: UV[] = Array.from({ length: 41 }, (_, i) => {
  const k = i / 40;
  return { u: -800 + Math.sin(k * Math.PI * 2.2) * 120 + (k - 0.5) * 160, v: -760 + k * 1400 };
});
const riverEdge = (side: number, w: number) =>
  RIVER_C.map((p, i) => {
    const q = RIVER_C[Math.min(i + 1, RIVER_C.length - 1)];
    const o = RIVER_C[Math.max(i - 1, 0)];
    const dx = q.u - o.u;
    const dy = q.v - o.v;
    const l = Math.hypot(dx, dy) || 1;
    return { u: p.u + (-dy / l) * w * side, v: p.v + (dx / l) * w * side };
  });
const RIVER_POLY = [...riverEdge(1, 90), ...riverEdge(-1, 90).reverse()];

/** coin stacks in the MONEY neighbourhood (ground point + number of coins) */
const STACKS = [
  { u: 700, v: -360, n: 7 },
  { u: 830, v: -330, n: 5 },
  { u: 760, v: -250, n: 9 },
  { u: 1120, v: -150, n: 4 },
  { u: 640, v: 330, n: 6 },
  { u: 1000, v: 340, n: 8 },
];

/**
 * The plate, grid, neighbourhoods, river, coin stacks, word dots and small words.
 * `nudge(i, u, v)` optionally displaces dot i (S14: every word nudges every other); `hide` drops small words by name.
 */
export const BankMapWorld: React.FC<{
  cam: MapCam;
  t: number;
  reveal?: number;
  nudge?: (i: number, u: number, v: number) => UV;
  hide?: string[];
  highlight?: Record<string, number>;
}> = ({ cam, t, reveal = 1, nudge, hide = [], highlight = {} }) => {
  const plate = [{ u: -BHALF, v: -BHALF }, { u: BHALF, v: -BHALF }, { u: BHALF, v: BHALF }, { u: -BHALF, v: BHALF }];
  const horizon = project(cam, cam.cu, -BHALF);
  const depthK = (u: number, v: number) => project(cam, u, v).s;
  return (
    <g>
      <defs>
        <linearGradient id="bmplate" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={PAL.deep} />
          <stop offset="1" stopColor={PAL.plum} />
        </linearGradient>
        <linearGradient id="bmriver" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor={PAL.azure} />
          <stop offset="0.5" stopColor={PAL.sky} />
          <stop offset="1" stopColor={PAL.azure} />
        </linearGradient>
      </defs>
      <ellipse cx={horizon.x} cy={horizon.y} rx={1300} ry={170} fill={rgba(PAL.pink, 0.3)} filter="url(#ab-blur30)" />
      <ellipse cx={horizon.x} cy={horizon.y} rx={800} ry={70} fill={rgba(PAL.purple, 0.45)} filter="url(#ab-blur30)" />
      <polygon points={groundPoly(cam, plate)} fill="url(#bmplate)" stroke={PAL.azure} strokeWidth={4} />
      <polygon points={groundPoly(cam, plate)} fill={rgba(PAL.night, 0.45)} />

      {/* grid */}
      {Array.from({ length: 20 }, (_, i) => {
        const k = -BHALF + i * 200;
        const major = i % 5 === 0;
        const out: React.ReactNode[] = [];
        for (let s = 0; s < 10; s++) {
          const a0 = -BHALF + s * 380;
          [groundSeg(cam, { u: k, v: a0 }, { u: k, v: a0 + 380 }), groundSeg(cam, { u: a0, v: k }, { u: a0 + 380, v: k })].forEach((d, j) => {
            if (d) out.push(<path key={`${s}-${j}`} d={d} stroke={major ? PAL.azure : PAL.sky} strokeWidth={major ? 3 : 1.6} opacity={(major ? 0.5 : 0.2) * reveal} />);
          });
        }
        return <g key={i}>{out}</g>;
      })}

      {/* neighbourhood glows + contour rings */}
      {BREGIONS.map((g, i) => (
        <g key={i} opacity={reveal * (g.name ? 1 : 0.75)}>
          <polygon points={groundPoly(cam, circ(g.u, g.v, g.r * 1.1))} fill={rgba(g.c, g.name ? 0.12 : 0.08)} />
          <polygon points={groundPoly(cam, circ(g.u, g.v, g.r * 0.62))} fill={rgba(g.c, 0.12)} />
          {[0.42, 0.72, 1.0].map((k) => (
            <polygon key={k} points={groundPoly(cam, circ(g.u + k * 14, g.v - k * 10, g.r * k))} fill="none" stroke={g.c} strokeWidth={2} opacity={0.4 + 0.2 * Math.sin(t / 30 + i + k * 3)} />
          ))}
        </g>
      ))}

      {/* the river: water band, bright banks, flowing dashes */}
      <g opacity={reveal}>
        <polygon points={groundPoly(cam, RIVER_POLY)} fill={rgba(PAL.azure, 0.55)} />
        <polygon points={groundPoly(cam, RIVER_POLY)} fill="none" stroke={PAL.cyan} strokeWidth={4} opacity={0.8} />
        {[-50, 0, 50].map((o, j) => {
          const d = groundLine(cam, riverEdge(1, o));
          return d ? <path key={j} d={d} fill="none" stroke={j === 1 ? PAL.cyan : PAL.sky} strokeWidth={j === 1 ? 5 : 3} strokeDasharray="26 40" strokeDashoffset={-t * (2.2 + j * 0.5)} strokeLinecap="round" opacity={0.75} /> : null;
        })}
      </g>

      {/* coin stacks (billboard cylinders, back to front) */}
      {STACKS.map((st) => ({ st, q: project(cam, st.u, st.v) }))
        .sort((a, b) => a.q.z - b.q.z)
        .map(({ st, q }, i) => {
          if (!q.ok) return null;
          const rx = 34 * q.s;
          const ry = 12 * q.s;
          const hh = 11 * q.s;
          return (
            <g key={i} opacity={reveal}>
              <ellipse cx={q.x + rx * 0.3} cy={q.y + ry * 0.4} rx={rx * 1.2} ry={ry * 1.2} fill={rgba(shade(PAL.yellow, 0.7), 0.5)} />
              {Array.from({ length: st.n }, (_, k) => {
                const y = q.y - k * hh;
                return (
                  <g key={k}>
                    <path d={`M ${q.x - rx} ${y} L ${q.x - rx} ${y - hh * 0.8} A ${rx} ${ry} 0 0 0 ${q.x + rx} ${y - hh * 0.8} L ${q.x + rx} ${y} A ${rx} ${ry} 0 0 1 ${q.x - rx} ${y} Z`} fill={k % 2 ? shade(PAL.yellow, 0.25) : shade(PAL.yellow, 0.35)} />
                    <ellipse cx={q.x} cy={y - hh * 0.8} rx={rx} ry={ry} fill={PAL.yellow} stroke={shade(PAL.yellow, 0.3)} strokeWidth={Math.max(1, 2 * q.s)} />
                  </g>
                );
              })}
              <ellipse cx={q.x} cy={q.y - (st.n - 1) * hh - hh * 0.8} rx={rx * 0.55} ry={ry * 0.55} fill="none" stroke={mix(PAL.yellow, PAL.white, 0.6)} strokeWidth={Math.max(1, 2.5 * q.s)} />
            </g>
          );
        })}

      {/* word dots */}
      {BDOTS.map((d, i) => {
        const n = nudge ? nudge(i, d.u, d.v) : { u: 0, v: 0 };
        const q = project(cam, d.u + n.u, d.v + n.v);
        if (!q.ok) return null;
        return <circle key={i} cx={q.x} cy={q.y} r={Math.max(3.2, d.r * q.s)} fill={d.c} opacity={(0.55 + 0.35 * Math.sin(t / 20 + d.ph)) * reveal} />;
      })}

      {/* small neighbour words */}
      {BSMALL.filter((w) => !hide.includes(w.w)).map((w, i) => {
        const q = project(cam, w.u, w.v);
        if (!q.ok) return null;
        const hl = highlight[w.w] ?? 0;
        return (
          <g key={i} opacity={reveal}>
            {hl > 0.01 ? <circle cx={q.x} cy={q.y} r={60 * q.s * (1 + hl)} fill={rgba(w.c, 0.35 * hl)} filter="url(#ab-blur12)" /> : null}
            <circle cx={q.x} cy={q.y} r={Math.max(3, 11 * q.s)} fill={w.c} />
            <circle cx={q.x} cy={q.y} r={Math.max(5, 20 * q.s)} fill="none" stroke={w.c} strokeWidth={2} opacity={0.6} />
            <text x={q.x} y={q.y - 26 * q.s} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={Math.max(10, 32 * q.s * (1 + 0.3 * hl))} fill={mix(w.c, PAL.white, 0.5 + 0.3 * hl)}>{w.w}</text>
          </g>
        );
      })}
      {/* region names */}
      {BREGIONS.filter((g) => g.name).map((g) => {
        const q = project(cam, g.u, g.v - g.r * 1.12);
        if (!q.ok) return null;
        return <text key={g.name} x={q.x} y={q.y} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={Math.max(14, 50 * depthK(g.u, g.v))} letterSpacing={Math.max(2, 8 * q.s)} fill={g.c} opacity={0.85 * reveal}>{g.name}</text>;
      })}
    </g>
  );
};
