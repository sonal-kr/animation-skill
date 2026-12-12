/**
 * Part 9 props (S32–S34): the light's long road.
 *  - Beam: the violet EUV beam (glow + body + hot core); width and brightness follow its intensity (0.7ⁿ).
 *  - LossGlow: the light a mirror keeps (it turns into heat): a warm glow soaking into the surface.
 *  - ROAD / RoadMirror / RoadTunnel / RoadCollector: the machine's light path "unrolled" into a straight vacuum
 *    tunnel, star → collector → 10 mirrors (mirror 6 is the mask) → the wafer, in world units (S33).
 *  - LightMeter: the instrument card, LIGHT LEFT %, a draining bar and the bounce counter.
 *  - MaskTop / plate geometry: the reflective mask up close with the chip pattern (S34).
 * Everything deterministic; drawn with gradients so it stays cheap at 4K.
 */
import React from "react";
import { mix, rgba, rand } from "../../../components/hybrid-kit";
import { FONT, SVG } from "./cine";
import { PATTERN } from "./litho";

export type Pt = { x: number; y: number };
export const VIOLET = "#B46BFF";
export const HEAT = "#FF8A4A";

const unit = (a: Pt, b: Pt) => {
  const dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1;
  return { x: dx / l, y: dy / l };
};
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/** a straight beam a → b, drawn up to `reveal` of its length; I = intensity 0..1 */
export const Beam: React.FC<{ a: Pt; b: Pt; I: number; reveal?: number; scale?: number; id: string; minW?: number; o?: number; color?: string }> = ({
  a, b, I, reveal = 1, scale = 1, id, minW = 6, o = 1, color = VIOLET,
}) => {
  const r = clamp01(reveal);
  if (r <= 0 || o <= 0.001) return null;
  const e = { x: a.x + (b.x - a.x) * r, y: a.y + (b.y - a.y) * r };
  const w = (minW + 70 * I) * scale;
  return (
    <g style={{ mixBlendMode: "screen" }} opacity={o}>
      <defs>
        <filter id={`bm-${id}`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={Math.max(4, w * 0.5)} /></filter>
      </defs>
      <line x1={a.x} y1={a.y} x2={e.x} y2={e.y} stroke={color} strokeWidth={w * 2.6} strokeOpacity={0.16 + 0.22 * I} strokeLinecap="round" filter={`url(#bm-${id})`} />
      <line x1={a.x} y1={a.y} x2={e.x} y2={e.y} stroke={mix(color, "#FFFFFF", 0.3)} strokeWidth={w} strokeOpacity={0.38 + 0.5 * I} strokeLinecap="round" />
      <line x1={a.x} y1={a.y} x2={e.x} y2={e.y} stroke="#FFFFFF" strokeWidth={Math.max(1.4 * scale, w * 0.24)} strokeOpacity={0.45 + 0.55 * I} strokeLinecap="round" />
    </g>
  );
};

/** the light a bounce keeps: a warm glow soaking into a surface (rx × ry ellipse), p 0..1, pulse optional */
export const LossGlow: React.FC<{ x: number; y: number; rx: number; ry: number; p: number; id: string; t?: number; normal?: boolean }> = ({ x, y, rx, ry, p, id, t = 0, normal = false }) => {
  if (p <= 0.01) return null;
  const br = 0.85 + 0.15 * Math.sin(t / 7);
  return (
    <g style={normal ? undefined : { mixBlendMode: "screen" }} opacity={Math.min(1, p) * br}>
      <defs>
        <radialGradient id={`lg-${id}`}>
          <stop offset="0" stopColor="#FFE2B8" stopOpacity={0.95} />
          <stop offset="0.3" stopColor={HEAT} stopOpacity={0.65} />
          <stop offset="0.7" stopColor="#C2408A" stopOpacity={0.22} />
          <stop offset="1" stopColor="#8A2BFF" stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={x} cy={y} rx={rx * (0.6 + 0.4 * Math.min(1, p))} ry={ry * (0.6 + 0.4 * Math.min(1, p))} fill={`url(#lg-${id})`} />
    </g>
  );
};

// ── S33 · the road ───────────────────────────────────────────────────────────

/** world layout of the unrolled light path: star + collector (reflection 1), IF, mirrors 2–11, wafer */
export const ROAD = {
  star: { x: 430, y: 545 },
  collector: { x: 170, y: 545 },
  IF: { x: 900, y: 545 },
  mirrors: [
    { x: 1400, y: 820 }, // 2
    { x: 1920, y: 270 }, // 3
    { x: 2440, y: 820 }, // 4
    { x: 2960, y: 270 }, // 5
    { x: 3480, y: 830 }, // 6 = the mask
    { x: 4000, y: 270 }, // 7
    { x: 4520, y: 820 }, // 8
    { x: 5040, y: 270 }, // 9
    { x: 5560, y: 820 }, // 10
    { x: 6080, y: 270 }, // 11
  ] as Pt[],
  wafer: { x: 6600, y: 850 },
  maskIdx: 4,
  ceil: 120,
  floor: 970,
};
/** beam vertices after the collector: IF, mirrors 2–11, wafer */
export const ROAD_PTS: Pt[] = [ROAD.IF, ...ROAD.mirrors, ROAD.wafer];
export const I_AFTER = (n: number) => Math.pow(0.7, n);

/** a road mirror, edge-on, auto-oriented (its normal bisects in/out), with its mount, tag, flash + heat */
export const RoadMirror: React.FC<{ prev: Pt; at: Pt; next: Pt; n: number; flash: number; heat: number; tagO: number; mask?: boolean; hi?: number; t: number; id: string }> = ({
  prev, at, next, n, flash, heat, tagO, mask = false, hi = 0, t, id,
}) => {
  const a = unit(prev, at), b = unit(at, next);
  const nx = b.x - a.x, ny = b.y - a.y, nl = Math.hypot(nx, ny) || 1;
  const ang = (Math.atan2(ny / nl, nx / nl) * 180) / Math.PI;
  const top = at.y < 545;
  const len = mask ? 250 : 230;
  const mountY = top ? ROAD.ceil : ROAD.floor;
  return (
    <g>
      <defs>
        <linearGradient id={`rm-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4A5084" />
          <stop offset="0.45" stopColor="#E3E8F6" />
          <stop offset="0.55" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#6C72A0" />
        </linearGradient>
        <linearGradient id={`ri-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5BE0FF" />
          <stop offset="0.35" stopColor="#B98CFF" />
          <stop offset="0.65" stopColor="#FF9AD8" />
          <stop offset="1" stopColor="#7FF5C8" />
        </linearGradient>
      </defs>
      {/* the strut to the wall (with a coolant line) */}
      <rect x={at.x - 16} y={Math.min(at.y, mountY)} width={32} height={Math.abs(at.y - mountY)} rx={10} fill="#262448" />
      <rect x={at.x - 16} y={Math.min(at.y, mountY)} width={9} height={Math.abs(at.y - mountY)} rx={4} fill="#3C3A66" />
      <rect x={at.x + 6} y={Math.min(at.y, mountY)} width={6} height={Math.abs(at.y - mountY)} rx={3} fill="#2E7BC4" opacity={0.6} />
      <rect x={at.x - 46} y={mountY - (top ? 0 : 22)} width={92} height={22} rx={8} fill="#1C1A38" />
      <g transform={`translate(${at.x} ${at.y}) rotate(${ang})`}>
        {/* housing behind the face (face = +x side) */}
        <rect x={-74} y={-len / 2 - 14} width={46} height={len + 28} rx={16} fill="#1E1C3C" />
        <rect x={-46} y={-len / 2} width={46} height={len} rx={12} fill={`url(#rm-${id})`} />
        {/* the multilayer face (or the mask's patterned face) */}
        <rect x={-8} y={-len / 2 + 6} width={10} height={len - 12} rx={5} fill={`url(#ri-${id})`} opacity={0.95} />
        {mask
          ? Array.from({ length: 16 }, (_, j) => (
              <rect key={j} x={-9} y={-len / 2 + 12 + j * ((len - 24) / 16)} width={12} height={j % 3 === 0 ? 9 : 5} rx={2} fill="#2A2050" opacity={0.9} />
            ))
          : null}
        {/* heat: the light the mirror keeps */}
        <rect x={-46} y={-len / 2} width={46} height={len} rx={12} fill={HEAT} opacity={0.55 * clamp01(heat) * (0.85 + 0.15 * Math.sin(t / 6 + n))} style={{ mixBlendMode: "screen" }} />
        {/* the flash at the bounce */}
        {flash > 0.01 ? <rect x={-4} y={-len / 2} width={14} height={len} rx={6} fill="#FFFFFF" opacity={flash} style={{ filter: "blur(3px)" }} /> : null}
      </g>
      {/* mask highlight ring */}
      {hi > 0.01 ? (
        <ellipse cx={at.x} cy={at.y} rx={190 * (1.25 - 0.25 * Math.min(1, hi))} ry={150 * (1.25 - 0.25 * Math.min(1, hi))} fill="none" stroke="#FFE36A" strokeWidth={10} strokeDasharray="22 14" opacity={Math.min(1, hi)} transform={`rotate(${t * 0.6} ${at.x} ${at.y})`} />
      ) : null}
      {/* number tag on the strut */}
      {tagO > 0.01 ? (
        <g opacity={tagO} transform={`translate(${at.x + 70} ${top ? at.y - 150 : at.y + 150})`}>
          <circle r={44} fill={mask ? "#3A2A70" : "#16143A"} stroke={mask ? "#FFE36A" : rgba("#C9A8FF", 0.7)} strokeWidth={6} />
          <text y={17} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={48} fill={mask ? "#FFE36A" : "#E9DEFF"}>{n}</text>
        </g>
      ) : null}
    </g>
  );
};

/** the collector dish (reflection 1) around the star, facing right */
export const RoadCollector: React.FC<{ flash: number; heat: number; t: number; tagO: number }> = ({ flash, heat, t, tagO }) => {
  const c = ROAD.collector, s = ROAD.star;
  return (
    <g>
      <defs>
        <linearGradient id="rc-col" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3E4478" />
          <stop offset="0.6" stopColor="#E8ECF8" />
          <stop offset="0.8" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#8A90B8" />
        </linearGradient>
        <linearGradient id="rc-irid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5BE0FF" />
          <stop offset="0.35" stopColor="#B98CFF" />
          <stop offset="0.65" stopColor="#FF9AD8" />
          <stop offset="1" stopColor="#7FF5C8" />
        </linearGradient>
      </defs>
      <rect x={c.x - 30} y={ROAD.floor - 240} width={60} height={240} rx={14} fill="#262448" />
      <path d={`M ${c.x + 150} ${s.y - 300} C ${c.x - 40} ${s.y - 200}, ${c.x - 40} ${s.y + 200}, ${c.x + 150} ${s.y + 300} L ${c.x + 128} ${s.y + 330} C ${c.x - 86} ${s.y + 220}, ${c.x - 86} ${s.y - 220}, ${c.x + 128} ${s.y - 330} Z`} fill="url(#rc-col)" />
      <path d={`M ${c.x + 150} ${s.y - 300} C ${c.x - 40} ${s.y - 200}, ${c.x - 40} ${s.y + 200}, ${c.x + 150} ${s.y + 300}`} fill="none" stroke="url(#rc-irid)" strokeWidth={12} />
      <path d={`M ${c.x + 150} ${s.y - 300} C ${c.x - 40} ${s.y - 200}, ${c.x - 40} ${s.y + 200}, ${c.x + 150} ${s.y + 300}`} fill="none" stroke={HEAT} strokeWidth={30} opacity={0.5 * clamp01(heat) * (0.85 + 0.15 * Math.sin(t / 6))} style={{ mixBlendMode: "screen", filter: "blur(6px)" }} />
      {flash > 0.01 ? <path d={`M ${c.x + 150} ${s.y - 300} C ${c.x - 40} ${s.y - 200}, ${c.x - 40} ${s.y + 200}, ${c.x + 150} ${s.y + 300}`} fill="none" stroke="#FFFFFF" strokeWidth={10} opacity={flash} style={{ filter: "blur(3px)" }} /> : null}
      {tagO > 0.01 ? (
        <g opacity={tagO} transform={`translate(${c.x + 40} ${s.y + 410})`}>
          <circle r={44} fill="#16143A" stroke={rgba("#C9A8FF", 0.7)} strokeWidth={6} />
          <text y={17} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={48} fill="#E9DEFF">1</text>
        </g>
      ) : null}
    </g>
  );
};

/** the vacuum tunnel the road runs through (world units; x0..x1), ribbed ceiling + floor, faint far frames */
export const RoadTunnel: React.FC<{ x0: number; x1: number; t: number }> = ({ x0, x1, t }) => {
  const ribs = [];
  for (let x = Math.floor(x0 / 260) * 260; x < x1; x += 260) ribs.push(x);
  return (
    <g>
      <defs>
        <linearGradient id="rt-ceil" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0A0820" />
          <stop offset="0.8" stopColor="#24204A" />
          <stop offset="1" stopColor="#4A4280" />
        </linearGradient>
        <linearGradient id="rt-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4A4280" />
          <stop offset="0.2" stopColor="#24204A" />
          <stop offset="1" stopColor="#0A0820" />
        </linearGradient>
      </defs>
      <rect x={x0} y={-900} width={x1 - x0} height={900 + ROAD.ceil} fill="url(#rt-ceil)" />
      <rect x={x0} y={ROAD.floor} width={x1 - x0} height={1200} fill="url(#rt-floor)" />
      <rect x={x0} y={ROAD.ceil - 6} width={x1 - x0} height={6} fill="#7A6CD0" opacity={0.5} />
      <rect x={x0} y={ROAD.floor} width={x1 - x0} height={6} fill="#7A6CD0" opacity={0.5} />
      {ribs.map((x, i) => (
        <g key={x}>
          <rect x={x} y={-900} width={26} height={900 + ROAD.ceil - 8} fill="#1A1638" />
          <rect x={x} y={ROAD.floor + 8} width={26} height={1200} fill="#1A1638" />
          {[ROAD.ceil - 40, ROAD.floor + 40].map((y, k) => (
            <circle key={k} cx={x + 13} cy={y} r={6} fill="#5A52A0" />
          ))}
          {i % 3 === 0 ? <circle cx={x + 120} cy={ROAD.floor + 70} r={7} fill={i % 2 ? "#5BE0FF" : "#7FF5C8"} opacity={0.5 + 0.5 * Math.sin(t / 9 + i)} /> : null}
        </g>
      ))}
    </g>
  );
};

/** far wall frames behind the road (screen-space parallax layer, drawn in world units) */
export const RoadFar: React.FC<{ x0: number; x1: number }> = ({ x0, x1 }) => {
  const xs = [];
  for (let x = Math.floor(x0 / 420) * 420; x < x1; x += 420) xs.push(x);
  return (
    <g opacity={0.55}>
      {xs.map((x, i) => (
        <g key={x}>
          <rect x={x} y={180} width={60} height={700} rx={14} fill="#1C1840" />
          <rect x={x + 60} y={500 + (i % 2) * 40} width={360} height={16} rx={8} fill="#18143A" />
          <circle cx={x + 30} cy={260 + rand(`rf${i}`, 0, 500)} r={5} fill="#8A6BFF" opacity={0.5} />
        </g>
      ))}
    </g>
  );
};

/** the wafer at the end of the road, edge-on on its stage, with a glow where the light lands */
export const RoadWafer: React.FC<{ at: Pt; hit: number; t: number }> = ({ at, hit, t }) => (
  <g>
    <rect x={at.x - 220} y={at.y + 30} width={440} height={ROAD.floor - at.y - 30} rx={14} fill="#262448" />
    <rect x={at.x - 250} y={at.y + 20} width={500} height={34} rx={12} fill="#3A3866" />
    <ellipse cx={at.x} cy={at.y + 14} rx={200} ry={26} fill="#5A6AA8" />
    <ellipse cx={at.x} cy={at.y + 10} rx={200} ry={24} fill="#9AB0E8" />
    <ellipse cx={at.x} cy={at.y + 8} rx={196} ry={20} fill="none" stroke="#FFFFFF" strokeOpacity={0.5} strokeWidth={3} />
    {hit > 0.01 ? <ellipse cx={at.x} cy={at.y + 8} rx={40 + 20 * hit} ry={9 + 4 * hit} fill={VIOLET} opacity={0.5 + 0.4 * Math.sin(t / 5)} style={{ mixBlendMode: "screen", filter: "blur(4px)" }} /> : null}
  </g>
);

/** HUD instrument card: LIGHT LEFT %, bar, bounce counter */
export const LightMeter: React.FC<{ x: number; y: number; value: number; bounce: number; p: number; alarm?: number }> = ({ x, y, value, bounce, p, alarm = 0 }) => {
  if (p <= 0.01) return null;
  const pct = value * 100;
  const label = pct >= 9.95 ? Math.round(pct).toString() : pct.toFixed(1);
  const barCol = mix(VIOLET, "#FF5A6A", clamp01(alarm));
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 560, transform: `scale(${Math.min(1.08, p)})`, transformOrigin: "0 0", opacity: Math.min(1, p * 1.5), fontFamily: FONT }}>
      <div style={{ background: "rgba(12,8,36,0.86)", border: `3px solid ${rgba("#C9A8FF", 0.45)}`, borderRadius: 26, padding: "18px 26px 22px", boxShadow: `0 0 40px ${rgba(VIOLET, 0.3)}` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", color: "#C9B8FF", fontWeight: 900, fontSize: 26, letterSpacing: 2 }}>
          <span>LIGHT LEFT</span>
          <span style={{ fontVariantNumeric: "tabular-nums" }}>BOUNCE {bounce} / 11</span>
        </div>
        <div style={{ color: "#FFFFFF", fontWeight: 900, fontSize: 96, lineHeight: 1.05, fontVariantNumeric: "tabular-nums", textShadow: `0 0 24px ${rgba(barCol, 0.7)}` }}>{label}%</div>
        <div style={{ height: 22, borderRadius: 11, background: "#231C4A", overflow: "hidden" }}>
          <div style={{ width: `${Math.max(0.6, pct)}%`, height: "100%", borderRadius: 11, background: `linear-gradient(90deg, ${barCol}, ${mix(barCol, "#FFFFFF", 0.45)})` }} />
        </div>
      </div>
    </div>
  );
};

// ── S34 · the mask up close ─────────────────────────────────────────────────

/** the plate's top face as a parallelogram: unit square 1000×1000 → screen */
export const PLATE = { x: 600, y: 470, ux: 0.78, vx: -0.17, vy: 0.36, th: 46 };
export const plateMatrix = `matrix(${PLATE.ux} 0 ${PLATE.vx} ${PLATE.vy} ${PLATE.x} ${PLATE.y})`;
export const platePt = (u: number, v: number): Pt => ({ x: PLATE.x + u * PLATE.ux + v * PLATE.vx, y: PLATE.y + v * PLATE.vy });

/** the reflective mask on its carrier: glass edge, multilayer mirror face, chip pattern (absorber) printed with `print` */
export const MaskTop: React.FC<{ print: number; sheen: number; t: number; glow?: number }> = ({ print, sheen, t, glow = 0 }) => {
  const c = [platePt(0, 0), platePt(1000, 0), platePt(1000, 1000), platePt(0, 1000)];
  const th = PLATE.th;
  const n = PATTERN.length;
  return (
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <linearGradient id="mk-face" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9CB4E8" />
          <stop offset="0.35" stopColor="#E6ECFA" />
          <stop offset="0.55" stopColor="#B6A4F0" />
          <stop offset="0.8" stopColor="#8FD8F0" />
          <stop offset="1" stopColor="#6A7AC0" />
        </linearGradient>
        <linearGradient id="mk-sheen" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity={0} />
          <stop offset="0.5" stopColor="#FFFFFF" stopOpacity={0.85} />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity={0} />
        </linearGradient>
        <clipPath id="mk-clip"><polygon points={c.map((p) => `${p.x},${p.y}`).join(" ")} /></clipPath>
      </defs>
      {/* carrier frame */}
      <polygon points={[platePt(-90, -90), platePt(1090, -90), platePt(1090, 1090), platePt(-90, 1090)].map((p) => `${p.x},${p.y}`).join(" ")} fill="#24204A" />
      <polygon points={[platePt(1090, 1090), platePt(-90, 1090), { x: platePt(-90, 1090).x, y: platePt(-90, 1090).y + 60 }, { x: platePt(1090, 1090).x, y: platePt(1090, 1090).y + 60 }].map((p) => `${p.x},${p.y}`).join(" ")} fill="#15122E" />
      {[platePt(-50, -50), platePt(1050, -50), platePt(1050, 1050), platePt(-50, 1050)].map((p, i) => (
        <ellipse key={i} cx={p.x} cy={p.y} rx={26} ry={12} fill="#4A4480" />
      ))}
      {/* glass edges (front + right) */}
      <polygon points={`${c[3].x},${c[3].y} ${c[2].x},${c[2].y} ${c[2].x},${c[2].y + th} ${c[3].x},${c[3].y + th}`} fill="#2A3A70" />
      <polygon points={`${c[3].x},${c[3].y + 6} ${c[2].x},${c[2].y + 6} ${c[2].x},${c[2].y + 14} ${c[3].x},${c[3].y + 14}`} fill="#8FD8F0" opacity={0.5} />
      <polygon points={`${c[1].x},${c[1].y} ${c[2].x},${c[2].y} ${c[2].x},${c[2].y + th} ${c[1].x},${c[1].y + th}`} fill="#1E2A58" />
      {/* the mirror face */}
      <polygon points={c.map((p) => `${p.x},${p.y}`).join(" ")} fill="url(#mk-face)" />
      <g clipPath="url(#mk-clip)">
        <g transform={plateMatrix}>
          {/* faint multilayer shimmer bands */}
          {Array.from({ length: 9 }, (_, i) => (
            <rect key={i} x={-200 + ((i * 160 + t * 1.2) % 1400)} y={-100} width={60} height={1200} fill="#FFFFFF" opacity={0.07} transform="rotate(20)" />
          ))}
          {/* the chip pattern (absorber, matte dark), printed in a cascade */}
          {PATTERN.map((r, i) => {
            const k = clamp01(print * (n + 6) - i);
            if (k <= 0) return null;
            return (
              <g key={i} opacity={k}>
                <rect x={r.x} y={r.y + 10} width={r.w} height={r.h} rx={6} fill="#0C0A22" opacity={0.35} />
                <rect x={r.x} y={r.y} width={r.w} height={r.h} rx={6} fill="#262046" />
                <rect x={r.x + 3} y={r.y + 3} width={r.w - 6} height={Math.min(10, r.h * 0.25)} rx={4} fill="#4C4280" />
              </g>
            );
          })}
          {/* sheen sweep */}
          {sheen > 0 && sheen < 1 ? <rect x={-600 + sheen * 2200} y={-200} width={400} height={1400} fill="url(#mk-sheen)" transform="rotate(18)" style={{ mixBlendMode: "screen" }} /> : null}
          {glow > 0.01 ? <rect x={0} y={0} width={1000} height={1000} fill={VIOLET} opacity={0.25 * glow} style={{ mixBlendMode: "screen" }} /> : null}
        </g>
      </g>
      <polygon points={c.map((p) => `${p.x},${p.y}`).join(" ")} fill="none" stroke="#FFFFFF" strokeOpacity={0.55} strokeWidth={3} />
    </svg>
  );
};
