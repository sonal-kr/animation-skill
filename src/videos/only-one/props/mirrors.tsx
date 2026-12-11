/**
 * Part 8 (THE FLATTEST THING EVER MADE) props, part 1: the CHAPTER THREE plate (polished mirror, the title cut
 * through it, violet light behind the letters), the light burst from the star (rays in every direction, the
 * collector catching the ones that hit it and folding them to the intermediate focus), dashed rings marking the
 * mirrors, the optics hall, the mirror disc with a wedge cut out like cake (pseudo-3D: `ry` → `rx` cranes the
 * camera overhead), the Mo/Si layer stack seen up close, and the flatness trace card.
 */
import React from "react";
import { AbsoluteFill } from "remotion";
import { rand, rgba, mix } from "../../../components/hybrid-kit";
import { FONT, SVG, Shaft } from "./cine";
import { PLASMA, IF, BOUNCES, MASK_I } from "./cutaway";

type Pt = { x: number; y: number };
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

// ── CHAPTER THREE plate ────────────────────────────────────────────────────────
/** rise 0 → 1 brings it up from below; lift 0 → 1 flings it off the top; sheen 0 → 1 sweeps a glint across. */
export const ChapterPlate3: React.FC<{ rise: number; light: number; lift: number; sheen: number; t: number }> = ({ rise, light, lift, sheen, t }) => {
  if (lift >= 0.999 || rise <= 0.001) return null;
  const y = 1240 * (1 - rise) - 1300 * lift;
  const T1 = { y: 560, size: 196, text: "THE FLATTEST" };
  const T2 = { y: 760, size: 150, text: "THING EVER MADE" };
  const words = (fill: string, extra: React.SVGProps<SVGTextElement> = {}) => (
    <>
      <text x={960} y={T1.y} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={T1.size} letterSpacing={12} fill={fill} {...extra}>{T1.text}</text>
      <text x={960} y={T2.y} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={T2.size} letterSpacing={12} fill={fill} {...extra}>{T2.text}</text>
    </>
  );
  const sx = -700 + 3400 * sheen;
  return (
    <AbsoluteFill style={{ transform: `translate(0px, ${y}px)` }}>
      <svg width={1920} height={1240} style={SVG}>
        <defs>
          {/* polished chrome: a studio reflection, bright bands and dark bands, a cool tint */}
          <linearGradient id="cp3-plate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#E6ECFA" />
            <stop offset="0.18" stopColor="#9AA6C8" />
            <stop offset="0.36" stopColor="#3A4268" />
            <stop offset="0.5" stopColor="#1C2040" />
            <stop offset="0.62" stopColor="#4A5480" />
            <stop offset="0.8" stopColor="#C4CEE8" />
            <stop offset="1" stopColor="#6A74A0" />
          </linearGradient>
          <linearGradient id="cp3-irid" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#5BE0FF" />
            <stop offset="0.35" stopColor="#B98CFF" />
            <stop offset="0.65" stopColor="#FF9AD8" />
            <stop offset="1" stopColor="#FFE36A" />
          </linearGradient>
          <linearGradient id="cp3-light" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset="0.55" stopColor="#F0D8FF" />
            <stop offset="1" stopColor="#B46BFF" />
          </linearGradient>
          <linearGradient id="cp3-sheen" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity={0} />
            <stop offset="0.5" stopColor="#FFFFFF" stopOpacity={0.55} />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity={0} />
          </linearGradient>
          <filter id="cp3-glow" x="-10%" y="-40%" width="120%" height="180%"><feGaussianBlur stdDeviation={18} /></filter>
          <filter id="cp3-soft"><feGaussianBlur stdDeviation={30} /></filter>
        </defs>
        <rect x={-20} y={-20} width={1960} height={1280} fill="url(#cp3-plate)" />
        {/* reflected soft-boxes of the room, blurred */}
        <g filter="url(#cp3-soft)" opacity={0.55}>
          <rect x={160} y={120} width={360} height={90} rx={40} fill="#FFFFFF" />
          <rect x={1400} y={110} width={360} height={90} rx={40} fill="#FFFFFF" />
          <rect x={600} y={960} width={720} height={60} rx={30} fill="#DDE6FF" />
        </g>
        {/* faint iridescent bloom, as on a multilayer coating */}
        <rect x={-20} y={-20} width={1960} height={1280} fill="url(#cp3-irid)" opacity={0.12} style={{ mixBlendMode: "screen" }} />
        {[[90, 90], [1830, 90], [90, 1130], [1830, 1130]].map(([x, yy], i) => (
          <g key={i}>
            <circle cx={x} cy={yy} r={20} fill="#C8D0E8" />
            <circle cx={x} cy={yy} r={20} fill="none" stroke="#2A3050" strokeWidth={3} />
            <line x1={x - 12} y1={yy - 4} x2={x + 12} y2={yy + 4} stroke="#2A3050" strokeWidth={4} />
          </g>
        ))}
        {/* polished bevel along the bottom edge */}
        <rect x={0} y={1206} width={1920} height={10} fill="url(#cp3-irid)" opacity={0.8} />
        <rect x={0} y={1216} width={1920} height={24} fill="#0A0C1C" />
        <g opacity={light} style={{ mixBlendMode: "screen" }}>{words("#B46BFF", { filter: "url(#cp3-glow)" })}</g>
        <g transform="translate(3 4)">{words("#F4F7FF")}</g>
        {words("#0A0C1C")}
        <g opacity={light}>{words("url(#cp3-light)")}</g>
        <text x={960} y={300} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} letterSpacing={12} fill="#1C2040" opacity={0.85}>CHAPTER THREE</text>
        <rect x={760} y={330} width={400} height={3} fill="#1C2040" opacity={0.5} />
        {/* the glint sweeping across the polish */}
        {sheen > 0 && sheen < 1 ? <rect x={sx} y={-20} width={420} height={1280} fill="url(#cp3-sheen)" transform={`skewX(-24)`} style={{ mixBlendMode: "screen" }} /> : null}
        {/* a hint of the star behind the letters, flickering */}
        <rect x={-20} y={-20} width={1960} height={1280} fill="#B46BFF" opacity={0.04 * light * (0.6 + 0.4 * Math.sin(t * 1.3))} />
      </svg>
      {light > 0 ? <Shaft id="cp3-sh" x1={960} y1={660} x2={960} y2={1300} w1={1200} w2={1900} color="#D9A8FF" opacity={0.12 * light} /> : null}
    </AbsoluteFill>
  );
};

// ── the light bursting out of the star ─────────────────────────────────────────
/** the collector's face (same curve as LightPath) sampled for hit points */
const COLL = (() => {
  const pts: Pt[] = [];
  for (let i = 0; i <= 80; i++) {
    const u = i / 80, w = 1 - u;
    pts.push({
      x: w * w * w * 318 + 3 * w * w * u * 160 + 3 * w * u * u * 132 + u * u * u * 318,
      y: w * w * w * 412 + 3 * w * w * u * 470 + 3 * w * u * u * 810 + u * u * u * 868,
    });
  }
  return pts;
})();
const angOf = (p: Pt) => Math.atan2(p.y - PLASMA.y, p.x - PLASMA.x);
const COLL_A = COLL.map(angOf);
/** the source compartment's inner walls (the rays stop where they hit) */
const BOX = { x0: 150, x1: 584, y0: 150, y1: 1000 };
const N_RAYS = 44;

type Ray = { a: number; end: Pt; len: number; hitsCollector: boolean };
const RAYS: Ray[] = Array.from({ length: N_RAYS }, (_, i) => {
  const a = (i / N_RAYS) * Math.PI * 2 + 0.05;
  const dx = Math.cos(a), dy = Math.sin(a);
  // collector?
  const deg = ((a * 180) / Math.PI + 360) % 360;
  if (deg > 120 && deg < 240) {
    let best = 0, bd = 9;
    COLL_A.forEach((ca, j) => {
      let d = Math.abs(ca - Math.atan2(dy, dx));
      if (d > Math.PI) d = 2 * Math.PI - d;
      if (d < bd) { bd = d; best = j; }
    });
    const end = COLL[best];
    return { a, end, len: Math.hypot(end.x - PLASMA.x, end.y - PLASMA.y), hitsCollector: true };
  }
  const tx = dx > 0 ? (BOX.x1 - PLASMA.x) / dx : dx < 0 ? (BOX.x0 - PLASMA.x) / dx : 1e9;
  const ty = dy > 0 ? (BOX.y1 - PLASMA.y) / dy : dy < 0 ? (BOX.y0 - PLASMA.y) / dy : 1e9;
  const len = Math.min(tx, ty);
  return { a, end: { x: PLASMA.x + dx * len, y: PLASMA.y + dy * len }, len, hitsCollector: false };
});

/**
 * grow 0..1: rays shoot out from the star; t animates the pulses running outward; catchP 0..1: the rays that hit
 * the collector fold back to the intermediate focus while the others fade (wasted light); o = overall opacity.
 */
export const LightBurst: React.FC<{ grow: number; catchP: number; t: number; o?: number }> = ({ grow, catchP, t, o = 1 }) => {
  if (o <= 0.01 || grow <= 0.001) return null;
  const reach = grow * 560;
  return (
    <svg width={1920} height={1080} style={SVG} opacity={o}>
      <defs>
        <filter id="lb-blur"><feGaussianBlur stdDeviation={6} /></filter>
        <radialGradient id="lb-splash">
          <stop offset="0" stopColor="#F0D8FF" stopOpacity={0.9} />
          <stop offset="1" stopColor="#B46BFF" stopOpacity={0} />
        </radialGradient>
      </defs>
      <g style={{ mixBlendMode: "screen" }}>
        {RAYS.map((r, i) => {
          const l = Math.min(r.len, reach);
          const e = { x: PLASMA.x + Math.cos(r.a) * l, y: PLASMA.y + Math.sin(r.a) * l };
          const fade = r.hitsCollector ? 1 : 1 - 0.85 * catchP;
          const hit = l >= r.len - 1;
          const w = 3 + (i % 3);
          return (
            <g key={i} opacity={fade}>
              <line x1={PLASMA.x} y1={PLASMA.y} x2={e.x} y2={e.y} stroke="#B46BFF" strokeWidth={w * 4} strokeOpacity={0.16} filter="url(#lb-blur)" />
              <line x1={PLASMA.x} y1={PLASMA.y} x2={e.x} y2={e.y} stroke="#E9C4FF" strokeWidth={w} strokeOpacity={0.55} strokeDasharray="26 18" strokeDashoffset={-t * 9 - i * 7} strokeLinecap="round" />
              {hit && !r.hitsCollector ? <circle cx={r.end.x} cy={r.end.y} r={22 + 8 * Math.sin(t * 0.7 + i)} fill="url(#lb-splash)" /> : null}
              {hit && r.hitsCollector && catchP > 0.01 ? (() => {
                const k = clamp01(catchP * 1.25 - (i % 5) * 0.05);
                const f = { x: r.end.x + (IF.x - r.end.x) * k, y: r.end.y + (IF.y - r.end.y) * k };
                return (
                  <>
                    <circle cx={r.end.x} cy={r.end.y} r={10} fill="#FFFFFF" opacity={0.7 * catchP} />
                    <line x1={r.end.x} y1={r.end.y} x2={f.x} y2={f.y} stroke="#B46BFF" strokeWidth={w * 4} strokeOpacity={0.18} filter="url(#lb-blur)" />
                    <line x1={r.end.x} y1={r.end.y} x2={f.x} y2={f.y} stroke="#FFFFFF" strokeWidth={w * 0.8} strokeOpacity={0.7} strokeDasharray="26 18" strokeDashoffset={-t * 9 - i * 7} strokeLinecap="round" />
                  </>
                );
              })() : null}
            </g>
          );
        })}
      </g>
    </svg>
  );
};

/** the intermediate focus: where the collector "shapes" the light into one point */
export const FocusStar: React.FC<{ p: number; t: number }> = ({ p, t }) =>
  p > 0.01 ? (
    <svg width={1920} height={1080} style={SVG}>
      <circle cx={IF.x} cy={IF.y} r={60 * p} fill="#B46BFF" opacity={0.35} style={{ filter: "blur(14px)", mixBlendMode: "screen" }} />
      <circle cx={IF.x} cy={IF.y} r={14 * p} fill="#FFFFFF" />
      <circle cx={IF.x} cy={IF.y} r={30 + 40 * ((t % 40) / 40)} fill="none" stroke="#E9C4FF" strokeWidth={3} opacity={p * (1 - (t % 40) / 40)} />
      <path d={`M ${IF.x - 70 * p} ${IF.y} L ${IF.x + 70 * p} ${IF.y} M ${IF.x} ${IF.y - 70 * p} L ${IF.x} ${IF.y + 70 * p}`} stroke="#FFFFFF" strokeWidth={2} opacity={0.6 * p} />
    </svg>
  ) : null;

/** the mirrors in the chain (not the mask, not the wafer) */
export const ZEISS_MIRRORS = BOUNCES.slice(0, -1).map((p, k) => ({ p, k })).filter(({ k }) => k !== MASK_I);

/** a white glint on mirror k, g = 0..1 envelope */
export const MirrorGlints: React.FC<{ g: (k: number) => number }> = ({ g }) => (
  <svg width={1920} height={1080} style={SVG}>
    {ZEISS_MIRRORS.map(({ p, k }) => {
      const v = g(k);
      if (v <= 0.01) return null;
      return (
        <g key={k} style={{ mixBlendMode: "screen" }} opacity={v}>
          <circle cx={p.x} cy={p.y} r={70} fill="#E9C4FF" opacity={0.5} style={{ filter: "blur(16px)" }} />
          <path d={`M ${p.x - 90} ${p.y} L ${p.x + 90} ${p.y} M ${p.x} ${p.y - 60} L ${p.x} ${p.y + 60}`} stroke="#FFFFFF" strokeWidth={3} />
          <circle cx={p.x} cy={p.y} r={9} fill="#FFFFFF" />
        </g>
      );
    })}
  </svg>
);

/** dashed rings around the mirrors (the supplier highlight, like PartOutline but round) */
export const MirrorRings: React.FC<{ p: (k: number) => number; t: number; color: string }> = ({ p, t, color }) => (
  <svg width={1920} height={1080} style={SVG}>
    {ZEISS_MIRRORS.map(({ p: at, k }) => {
      const v = p(k);
      if (v <= 0.01) return null;
      const r = 84 * Math.min(1.08, v);
      return (
        <g key={k} opacity={Math.min(1, v * 1.5)}>
          <circle cx={at.x} cy={at.y} r={r} fill={rgba(color, 0.07)} stroke={color} strokeWidth={4} strokeDasharray="16 11" strokeDashoffset={-t * 1.2} />
        </g>
      );
    })}
  </svg>
);

// ── the optics hall ────────────────────────────────────────────────────────────
/** a clean optics hall: steel-blue wall panels, a ceiling of light panels, caustics, a glossy floor */
export const OpticsHall: React.FC<{ t: number; id: string }> = ({ t, id }) => (
  <AbsoluteFill>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #0C1630 0%, #1A2C58 38%, #22386C 58%, #0A1228 59%, #070C1C 100%)" }} />
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <linearGradient id={`${id}-panel`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#24386A" />
          <stop offset="0.5" stopColor="#2E4680" />
          <stop offset="1" stopColor="#1E3060" />
        </linearGradient>
        <linearGradient id={`${id}-floor`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#16244A" />
          <stop offset="1" stopColor="#060A18" />
        </linearGradient>
      </defs>
      {/* ceiling light panels in perspective */}
      {Array.from({ length: 4 }, (_, r) => {
        const y = 30 + r * 46 + r * r * 6, w = 200 + r * 40, gap = 90 + r * 20;
        return Array.from({ length: 6 }, (_, c) => {
          const x = 960 + (c - 2.5) * (w + gap) - w / 2;
          return <rect key={`${r}-${c}`} x={x} y={y} width={w} height={18 + r * 5} rx={6} fill="#EAF2FF" opacity={0.75 - r * 0.1} />;
        });
      })}
      {/* back wall panels */}
      {Array.from({ length: 13 }, (_, i) => (
        <rect key={i} x={i * 150 - 15} y={250} width={140} height={385} rx={6} fill={`url(#${id}-panel)`} opacity={0.9} />
      ))}
      <rect x={0} y={630} width={1920} height={8} fill="#5A7AC0" opacity={0.6} />
      {/* glossy floor */}
      <rect x={0} y={638} width={1920} height={442} fill={`url(#${id}-floor)`} />
      {Array.from({ length: 8 }, (_, i) => <line key={i} x1={960 + (i - 3.5) * 120} y1={638} x2={960 + (i - 3.5) * 520} y2={1080} stroke="#3A5290" strokeWidth={2} opacity={0.35} />)}
      {[690, 760, 860, 1000].map((y, i) => <line key={i} x1={0} y1={y} x2={1920} y2={y} stroke="#3A5290" strokeWidth={2} opacity={0.25} />)}
    </svg>
    {/* caustics on the wall (light bounced off the mirror) */}
    <AbsoluteFill style={{ filter: "blur(16px)", mixBlendMode: "screen" }}>
      {Array.from({ length: 34 }, (_, i) => {
        const x = rand(`${id}-cx${i}`, 80, 1840) + 18 * Math.sin(t / 50 + i);
        const y = rand(`${id}-cy${i}`, 260, 600) + 10 * Math.cos(t / 60 + i * 2);
        const w = rand(`${id}-cw${i}`, 40, 130), h = w * rand(`${id}-ch${i}`, 0.3, 0.6);
        return <div key={i} style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, borderRadius: "50%", transform: `rotate(${rand(`${id}-cr${i}`, -30, 30)}deg)`, background: "radial-gradient(closest-side, rgba(170,220,255,0) 35%, rgba(170,220,255,0.3) 80%, rgba(170,220,255,0) 100%)" }} />;
      })}
    </AbsoluteFill>
  </AbsoluteFill>
);

/** the metrology bridge arching over the mirror, its probe head parked at x */
export const MetrologyBridge: React.FC<{ cx: number; top: number; floor: number; probeX: number; lit: number }> = ({ cx, top, floor, probeX, lit }) => (
  <svg width={1920} height={1080} style={SVG}>
    <defs>
      <linearGradient id="mb-steel" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#3A4670" />
        <stop offset="0.5" stopColor="#8A96C0" />
        <stop offset="1" stopColor="#2A345A" />
      </linearGradient>
    </defs>
    {[-560, 560].map((dx, i) => (
      <g key={i}>
        <rect x={cx + dx - 34} y={top} width={68} height={floor - top} rx={10} fill="url(#mb-steel)" />
        <rect x={cx + dx - 52} y={floor - 20} width={104} height={24} rx={6} fill="#1A2244" />
      </g>
    ))}
    <rect x={cx - 600} y={top - 40} width={1200} height={56} rx={14} fill="url(#mb-steel)" />
    <rect x={cx - 600} y={top - 40} width={1200} height={8} rx={4} fill="#C8D4F0" opacity={0.6} />
    {/* probe carriage */}
    <rect x={probeX - 50} y={top - 54} width={100} height={84} rx={14} fill="#1C2448" stroke="#5BE0FF" strokeOpacity={0.4} strokeWidth={2} />
    <rect x={probeX - 10} y={top + 30} width={20} height={70} rx={6} fill="#8A96C0" />
    <circle cx={probeX} cy={top + 106} r={10} fill="#5BE0FF" opacity={0.5 + 0.5 * lit} />
    <circle cx={probeX + 30} cy={top - 30} r={6} fill="#7FFFB0" opacity={0.8} />
  </svg>
);

// ── the mirror disc with the wedge ─────────────────────────────────────────────
export type DiscGeo = { cx: number; cy: number; rx: number; ry: number; h: number };
/** wedge: front-right of the disc, angles a0..a1 (radians, screen) */
export const WEDGE = { a0: -0.15, a1: 0.95 };

/**
 * The mirror blank: a thick disc, chrome top, multilayer stripes on any cut face. `out` 0..1 pulls the wedge out
 * toward the camera (0 = whole disc); `layers` = stripes drawn on the cut faces; `reflect` 0..1 brightens the straight
 * reflections of the ceiling panels; `glint` 0..1 sweeps a highlight; `sheen` = iridescence.
 */
export const MirrorDisc: React.FC<{ g: DiscGeo; out: number; layers?: number; reflect?: number; glint?: number; id: string }> = ({ g, out, layers = 100, reflect = 0.5, glint = -1, id }) => {
  const { cx, cy, rx, ry, h } = g;
  const { a0, a1 } = WEDGE;
  const P = (a: number, dy = 0) => ({ x: cx + Math.cos(a) * rx, y: cy + Math.sin(a) * ry + dy });
  const cut = out > 0.001;
  const p0 = P(a0), p1 = P(a1);
  const am = (a0 + a1) / 2;
  const d = { x: Math.cos(am) * rx * 0.75 * out, y: Math.sin(am) * ry * 0.75 * out + 60 * out };
  const LH = 0.62;
  const topCut = `M ${cx} ${cy} L ${p1.x} ${p1.y} A ${rx} ${ry} 0 1 1 ${p0.x} ${p0.y} Z`;
  const topFull = `M ${cx - rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx + rx} ${cy} A ${rx} ${ry} 0 1 0 ${cx - rx} ${cy} Z`;
  // the visible front side wall: from angle 0 to π (the lower half of the ellipse)
  const sideWall = (aS: number, aE: number, off = { x: 0, y: 0 }) => {
    const s = P(aS), e = P(aE);
    const large = Math.abs(aE - aS) > Math.PI ? 1 : 0;
    return `M ${s.x + off.x} ${s.y + off.y} A ${rx} ${ry} 0 ${large} 1 ${e.x + off.x} ${e.y + off.y} L ${e.x + off.x} ${e.y + h + off.y} A ${rx} ${ry} 0 ${large} 0 ${s.x + off.x} ${s.y + h + off.y} Z`;
  };
  const face = (p: Pt, k: number, off = { x: 0, y: 0 }) => (
    <g key={k} transform={`translate(${off.x} ${off.y})`}>
      <path d={`M ${cx} ${cy} L ${p.x} ${p.y} L ${p.x} ${p.y + h} L ${cx} ${cy + h} Z`} fill={k ? "#2A3260" : "#3A4478"} />
      {Array.from({ length: layers }, (_, i) => {
        const y0 = ((i + 0.5) / layers) * h * LH;
        return <path key={i} d={`M ${cx} ${cy + y0} L ${p.x} ${p.y + y0}`} stroke={i % 2 ? "#E2EAFF" : "#25286A"} strokeWidth={(h * LH) / layers + 0.3} />;
      })}
      <path d={`M ${cx} ${cy} L ${p.x} ${p.y} L ${p.x} ${p.y + h * LH} L ${cx} ${cy + h * LH} Z`} fill={`url(#${id}-irid)`} style={{ mixBlendMode: "screen" }} />
      <path d={`M ${cx} ${cy + h * LH} L ${p.x} ${p.y + h * LH} L ${p.x} ${p.y + h} L ${cx} ${cy + h} Z`} fill={k ? "#4A5078" : "#5A6290"} />
    </g>
  );
  // straight reflections of the ceiling panels across the top (clipped to the top ellipse)
  const reflections = (
    <g clipPath={`url(#${id}-topclip)`} opacity={0.25 + 0.6 * reflect}>
      {[-0.55, -0.2, 0.15, 0.5].map((k, i) => (
        <rect key={i} x={cx - rx * 1.2} y={cy + k * ry - 6} width={rx * 2.4} height={10 + i * 2} fill="#FFFFFF" opacity={0.5} transform={`rotate(-4 ${cx} ${cy})`} />
      ))}
      {glint >= 0 && glint <= 1 ? <rect x={cx - rx * 1.4 + glint * rx * 2.8} y={cy - ry * 1.2} width={rx * 0.22} height={ry * 2.4} fill="#FFFFFF" opacity={0.8} transform={`skewX(-30)`} style={{ filter: "blur(6px)" }} /> : null}
    </g>
  );
  return (
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <linearGradient id={`${id}-side`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2A3460" />
          <stop offset="0.5" stopColor="#6A78A8" />
          <stop offset="1" stopColor="#1A2246" />
        </linearGradient>
        <linearGradient id={`${id}-top`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.3" stopColor="#C8D6F0" />
          <stop offset="0.5" stopColor="#5A6AA8" />
          <stop offset="0.7" stopColor="#D6E2FF" />
          <stop offset="1" stopColor="#8A98D0" />
        </linearGradient>
        <linearGradient id={`${id}-irid`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5BE0FF" stopOpacity="0.5" />
          <stop offset="0.4" stopColor="#B98CFF" stopOpacity="0.35" />
          <stop offset="0.7" stopColor="#FF9AD8" stopOpacity="0.3" />
          <stop offset="1" stopColor="#FFE36A" stopOpacity="0.4" />
        </linearGradient>
        <clipPath id={`${id}-topclip`}><path d={cut ? topCut : topFull} /></clipPath>
      </defs>
      {/* contact shadow */}
      <ellipse cx={cx} cy={cy + h + 10} rx={rx * 1.05} ry={ry * 1.05 + 8} fill="#02040C" opacity={0.55} style={{ filter: "blur(14px)" }} />
      {h > 1 ? (
        cut ? (
          <>
            {/* side wall: from a1 round the front-left to π, the rest hidden at the back */}
            <path d={sideWall(a1, Math.PI)} fill={`url(#${id}-side)`} />
            {face(p0, 0)}
            {face(p1, 1)}
          </>
        ) : (
          <path d={sideWall(0, Math.PI)} fill={`url(#${id}-side)`} />
        )
      ) : null}
      <path d={cut ? topCut : topFull} fill={`url(#${id}-top)`} />
      <path d={cut ? topCut : topFull} fill={`url(#${id}-irid)`} opacity={0.35} style={{ mixBlendMode: "screen" }} />
      {reflections}
      <path d={cut ? topCut : topFull} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.7} />
      {/* the wedge itself, pulled toward the camera */}
      {cut ? (
        <g transform={`translate(${d.x} ${d.y})`}>
          <path d={`M ${cx} ${cy + h + 14} L ${p0.x} ${p0.y + h + 14} A ${rx} ${ry} 0 0 1 ${p1.x} ${p1.y + h + 14} Z`} fill="#02040C" opacity={0.45} style={{ filter: "blur(10px)" }} />
          {h > 1 ? <path d={sideWall(a0, a1)} fill={`url(#${id}-side)`} /> : null}
          {h > 1 ? face(p1, 1) : null}
          <path d={`M ${cx} ${cy} L ${p0.x} ${p0.y} A ${rx} ${ry} 0 0 1 ${p1.x} ${p1.y} Z`} fill={`url(#${id}-top)`} />
          <path d={`M ${cx} ${cy} L ${p0.x} ${p0.y} A ${rx} ${ry} 0 0 1 ${p1.x} ${p1.y} Z`} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.7} />
        </g>
      ) : null}
    </svg>
  );
};

/** the round mirror seen from straight above (morph source) */
export const circlePath = (cx: number, cy: number, r: number, n = 96) =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return `${i ? "L" : "M"} ${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r).toFixed(1)}`;
  }).join(" ") + " Z";

// ── the Mo / Si stack up close ─────────────────────────────────────────────────
export const MO = "#2C3266";
export const SI = "#DCE4FA";

/**
 * Close-up of the cut face: alternating molybdenum (dark) and silicon (pale) bands with an atom texture; the stack
 * scrolls (scroll px) so the counter can climb; ray 0..1 sends a 13.5 nm violet ray in that reflects a little at
 * every interface (the reason for the layers). k = cross-dissolve 0..1, tilt = band angle (deg) at k = 0.
 */
export const LayerStack: React.FC<{ k: number; tilt: number; scroll: number; band: number; ray: number; t: number }> = ({ k, tilt, scroll, band, ray }) => {
  if (k <= 0.01) return null;
  const n = Math.ceil(1400 / band) + 4;
  const first = Math.floor(scroll / band);
  const top = 540 - 700;
  return (
    <AbsoluteFill style={{ opacity: k }}>
      <div style={{ position: "absolute", left: -400, top: -400, width: 2720, height: 1880, transform: `rotate(${tilt * (1 - k)}deg)`, transformOrigin: "1360px 940px" }}>
        <svg width={2720} height={1880} style={SVG}>
          <defs>
            <pattern id="ls-atoms-mo" width="26" height="26" patternUnits="userSpaceOnUse">
              <circle cx={7} cy={7} r={7} fill="#3A4280" />
              <circle cx={20} cy={20} r={7} fill="#3A4280" />
            </pattern>
            <pattern id="ls-atoms-si" width="22" height="22" patternUnits="userSpaceOnUse">
              <circle cx={6} cy={6} r={5} fill="#F2F6FF" />
              <circle cx={17} cy={17} r={5} fill="#F2F6FF" />
            </pattern>
          </defs>
          <rect x={0} y={0} width={2720} height={1880} fill="#1A1E40" />
          {Array.from({ length: n }, (_, j) => {
            const i = first + j - 2;
            const y = 400 + top + i * band - scroll + 700;
            const mo = i % 2 === 0;
            return (
              <g key={i}>
                <rect x={0} y={y} width={2720} height={band + 0.5} fill={mo ? MO : SI} />
                <rect x={0} y={y} width={2720} height={band + 0.5} fill={`url(#ls-atoms-${mo ? "mo" : "si"})`} opacity={0.55} />
                <rect x={0} y={y} width={2720} height={2} fill="#FFFFFF" opacity={0.12} />
              </g>
            );
          })}
        </svg>
      </div>
      {/* 13.5 nm light: in from the top-left, a little reflected at every interface, all adding into one beam */}
      {ray > 0.01 ? (
        <svg width={1920} height={1080} style={SVG}>
          <defs><filter id="ls-blur"><feGaussianBlur stdDeviation={8} /></filter></defs>
          {(() => {
            const entry = { x: 380, y: -40 };
            const slope = 0.85;
            const ifaces = Array.from({ length: 7 }, (_, j) => 540 + (j - 2) * band);
            const els: React.ReactNode[] = [];
            const depth = ray * 8;
            ifaces.forEach((yy, j) => {
              if (depth < j) return;
              const x = entry.x + (yy - entry.y) * slope;
              const vis = clamp01(depth - j);
              const back = { x: x + (yy - -40) * slope * vis, y: yy - (yy + 40) * vis };
              els.push(<line key={`r${j}`} x1={x} y1={yy} x2={back.x} y2={back.y} stroke="#C77BFF" strokeWidth={8 - j * 0.7} strokeOpacity={0.55 - j * 0.05} strokeLinecap="round" style={{ mixBlendMode: "screen" }} />);
              els.push(<circle key={`c${j}`} cx={x} cy={yy} r={10 - j} fill="#FFFFFF" opacity={0.8 * vis} />);
            });
            const lastY = ifaces[Math.min(ifaces.length - 1, Math.floor(depth))];
            const inX = entry.x + (lastY - entry.y) * slope;
            return (
              <>
                <line x1={entry.x} y1={entry.y} x2={inX} y2={lastY} stroke="#C77BFF" strokeWidth={30} strokeOpacity={0.25} filter="url(#ls-blur)" />
                <line x1={entry.x} y1={entry.y} x2={inX} y2={lastY} stroke="#F0D8FF" strokeWidth={8} strokeLinecap="round" />
                {els}
                {/* the summed reflection, bright, out to the top-right */}
                {(() => {
                  const S = { x: entry.x + (ifaces[0] - entry.y) * slope, y: ifaces[0] };
                  const q = clamp01(ray * 1.6 - 0.6) * 620;
                  const E = { x: S.x + slope * q, y: S.y - q };
                  return (
                    <>
                      <line x1={S.x} y1={S.y} x2={E.x} y2={E.y} stroke="#B46BFF" strokeWidth={40} strokeOpacity={0.3} filter="url(#ls-blur)" />
                      <line x1={S.x} y1={S.y} x2={E.x} y2={E.y} stroke="#FFFFFF" strokeWidth={10} strokeOpacity={0.9} strokeLinecap="round" />
                    </>
                  );
                })()}
              </>
            );
          })()}
        </svg>
      ) : null}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 55%, rgba(4,6,20,0.55) 100%)" }} />
    </AbsoluteFill>
  );
};

/** label chip with a swatch (Mo / Si) */
export const LayerLabel: React.FC<{ x: number; y: number; p: number; sym: string; name: string; swatch: string }> = ({ x, y, p, sym, name, swatch }) =>
  p > 0.01 ? (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(0, -50%) scale(${Math.min(1.06, p)})`, transformOrigin: "0 50%", opacity: Math.min(1, p * 1.5), display: "flex", alignItems: "center", gap: 18, padding: "12px 28px 12px 14px", borderRadius: 999, background: "rgba(8,10,30,0.86)", border: "3px solid rgba(233,196,255,0.5)", fontFamily: FONT, color: "#FFFFFF" }}>
      <div style={{ width: 64, height: 64, borderRadius: 14, background: swatch, border: "3px solid rgba(255,255,255,0.6)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 30, color: swatch === SI ? "#1A1E40" : "#FFFFFF" }}>{sym}</div>
      <span style={{ fontWeight: 900, fontSize: 44 }}>{name}</span>
    </div>
  ) : null;

/** the flatness readout: a height trace whose vertical zoom climbs ×1 → ×1,000,000 and it stays a straight line */
export const FlatTrace: React.FC<{ x: number; y: number; p: number; zoomExp: number; t: number }> = ({ x, y, p, zoomExp, t }) => {
  if (p <= 0.01) return null;
  const W = 620, H = 250;
  const z = Math.pow(10, zoomExp);
  const label = `×${Math.round(z).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: W, height: H, transform: `translate(-50%, -50%) scale(${Math.min(1.05, p)})`, opacity: Math.min(1, p * 1.5) }}>
      <svg width={W} height={H} style={SVG}>
        <rect x={0} y={0} width={W} height={H} rx={24} fill="rgba(6,10,30,0.9)" stroke="#5BE0FF" strokeOpacity={0.55} strokeWidth={3} />
        <text x={28} y={50} fontFamily={FONT} fontWeight={900} fontSize={30} letterSpacing={2} fill="#9FE8FF">SURFACE HEIGHT</text>
        <text x={W - 28} y={50} textAnchor="end" fontFamily={FONT} fontWeight={900} fontSize={34} fill="#FFE36A">{label}</text>
        {/* grid */}
        {Array.from({ length: 5 }, (_, i) => <line key={i} x1={28} y1={90 + i * 30} x2={W - 28} y2={90 + i * 30} stroke="#5BE0FF" strokeOpacity={i === 2 ? 0.35 : 0.12} strokeWidth={2} />)}
        {/* the trace: still flat */}
        <polyline points={Array.from({ length: 60 }, (_, i) => `${28 + (i / 59) * (W - 56)},${150 + Math.sin(i * 1.7 + t * 0.3) * 0.6}`).join(" ")} fill="none" stroke="#7FFFB0" strokeWidth={5} strokeLinejoin="round" />
        <circle cx={28 + ((t * 6) % (W - 56))} cy={150} r={8} fill="#FFFFFF" />
        <text x={W / 2} y={H - 24} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill="#C8D4F0">still a straight line</text>
      </svg>
    </div>
  );
};

export { mix };
