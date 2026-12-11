/**
 * Part 6 (IMAGINATION) props for S21, the moment she is a star: the temperature readout, the ×40 Sun comparison,
 * the draining "moment" ring, the burst (shock ring + tin sparks), the spectrum of rays she glows with (all but
 * 13.5 nm fade), the collector's reflected cone, and the queue of the next drops sliding down.
 */
import React from "react";
import { mix, rgba, rand } from "../../../components/hybrid-kit";
import { FONT, SVG } from "./cine";
import { TinDroplet } from "./droplet";
import { LASER, STEEL } from "./vessel";
import { commas } from "./camera";

export const VIOLET = "#B46BFF";
export const EUV_HOT = "#E9C4FF";

const card: React.CSSProperties = { position: "absolute", borderRadius: 26, background: "rgba(14,6,34,0.84)", border: `3px solid ${rgba(VIOLET, 0.6)}`, fontFamily: FONT, color: "#F6ECFF", boxShadow: `0 0 40px ${rgba("#5A10D0", 0.35)}` };

/** "over 200,000 °C" with a thermometer bar. */
export const ThermoCard: React.FC<{ x: number; y: number; p: number; value: number; over: number }> = ({ x, y, p, value, over }) => {
  if (p <= 0.01) return null;
  const k = Math.min(1, value / 200000);
  return (
    <div style={{ ...card, left: x, top: y, width: 560, padding: "18px 28px 22px", transform: `scale(${Math.min(1.05, p)})`, transformOrigin: "100% 0", opacity: Math.min(1, p * 1.6) }}>
      <div style={{ fontWeight: 900, fontSize: 24, letterSpacing: 5, color: "#C9A8FF" }}>PLASMA TEMPERATURE</div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 14, marginTop: 4 }}>
        <span style={{ fontWeight: 900, fontSize: 34, color: "#FFB0E8", opacity: over }}>over</span>
        <span style={{ fontWeight: 900, fontSize: 84, lineHeight: 1.05, textShadow: `0 0 24px ${rgba(VIOLET, 0.9)}` }}>{commas(value)}</span>
        <span style={{ fontWeight: 900, fontSize: 44, color: "#E9C4FF" }}>°C</span>
      </div>
      <div style={{ marginTop: 10, height: 18, borderRadius: 9, background: "rgba(80,40,140,0.35)", overflow: "hidden" }}>
        <div style={{ width: `${k * 100}%`, height: "100%", borderRadius: 9, background: "linear-gradient(90deg, #FF7A3A, #FF3AB8 40%, #B46BFF 75%, #FFFFFF)" }} />
      </div>
    </div>
  );
};

const SunIcon: React.FC<{ r: number }> = ({ r }) => (
  <svg width={r * 2 + 16} height={r * 2 + 16} viewBox={`${-r - 8} ${-r - 8} ${r * 2 + 16} ${r * 2 + 16}`}>
    {Array.from({ length: 10 }, (_, i) => {
      const a = (i / 10) * Math.PI * 2;
      return <line key={i} x1={Math.cos(a) * r * 0.9} y1={Math.sin(a) * r * 0.9} x2={Math.cos(a) * (r + 7)} y2={Math.sin(a) * (r + 7)} stroke="#FFB347" strokeWidth={3} strokeLinecap="round" />;
    })}
    <circle r={r * 0.8} fill="#FF9A3A" />
    <circle r={r * 0.5} cx={-r * 0.15} cy={-r * 0.15} fill="#FFD27A" />
  </svg>
);
const StarIcon: React.FC<{ r: number }> = ({ r }) => (
  <svg width={r * 2 + 16} height={r * 2 + 16} viewBox={`${-r - 8} ${-r - 8} ${r * 2 + 16} ${r * 2 + 16}`}>
    <circle r={r + 6} fill={VIOLET} opacity={0.4} />
    <circle r={r * 0.8} fill="#F4DAFF" />
    <circle r={r * 0.45} fill="#FFFFFF" />
  </svg>
);

/** Sun's surface = 1 segment (orange) vs her = 40 segments (violet), "×40". `fill` 0..1 = violet segments lit. */
export const SunCompare: React.FC<{ x: number; y: number; p: number; fill: number; times: number; sunHi: number }> = ({ x, y, p, fill, times, sunHi }) => {
  if (p <= 0.01) return null;
  const SEG = 40;
  const lit = Math.round(fill * SEG);
  const seg = (on: boolean, color: string, key: number) => <div key={key} style={{ width: 9, height: 30, borderRadius: 3, background: on ? color : "rgba(120,90,180,0.18)", boxShadow: on ? `0 0 8px ${color}` : undefined }} />;
  return (
    <div style={{ ...card, left: x, top: y, width: 560, padding: "18px 28px 20px", transform: `scale(${Math.min(1.05, p)})`, transformOrigin: "100% 0", opacity: Math.min(1, p * 1.6) }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, height: 52 }}>
        <SunIcon r={18} />
        <span style={{ fontWeight: 900, fontSize: 28, width: 210, color: mix("#FFC88A", "#FFFFFF", sunHi), transform: `scale(${1 + 0.08 * sunHi})`, transformOrigin: "0 50%" }}>Sun's surface</span>
        <div style={{ display: "flex", gap: 2 }}>{seg(true, "#FF9A3A", 0)}</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12, height: 52, marginTop: 8 }}>
        <StarIcon r={16} />
        <span style={{ fontWeight: 900, fontSize: 28, width: 210 }}>you</span>
        <div style={{ display: "flex", gap: 2, flexWrap: "wrap", width: 230 }}>{Array.from({ length: SEG }, (_, i) => seg(i < lit, "#C98BFF", i)).slice(0, 20)}</div>
      </div>
      <div style={{ display: "flex", gap: 2, marginLeft: 270, marginTop: 4, width: 230 }}>{Array.from({ length: SEG }, (_, i) => seg(i < lit, "#C98BFF", i)).slice(20)}</div>
      {times > 0.01 ? (
        <div style={{ position: "absolute", right: -26, top: 40, transform: `rotate(-8deg) scale(${Math.min(1.1, times)})`, opacity: Math.min(1, times * 1.6), padding: "6px 18px", borderRadius: 18, background: "#FFF2FF", color: "#5A10D0", fontWeight: 900, fontSize: 54, boxShadow: `0 0 26px ${VIOLET}` }}>
          ×40
        </div>
      ) : null}
    </div>
  );
};

/** A ring around her that drains clockwise: "for a moment". `left` 1 → 0. */
export const MomentRing: React.FC<{ x: number; y: number; r: number; left: number; o: number }> = ({ x, y, r, left, o }) => {
  if (o <= 0.01) return null;
  const a1 = -Math.PI / 2 + Math.PI * 2 * Math.max(0.001, left);
  const big = left > 0.5 ? 1 : 0;
  const p0 = { x: x, y: y - r }, p1 = { x: x + Math.cos(a1) * r, y: y + Math.sin(a1) * r };
  return (
    <g opacity={o}>
      <circle cx={x} cy={y} r={r} fill="none" stroke={rgba("#FFFFFF", 0.14)} strokeWidth={10} />
      {left > 0.999 ? (
        <circle cx={x} cy={y} r={r} fill="none" stroke="#FFF2FF" strokeWidth={10} />
      ) : (
        <path d={`M ${p0.x} ${p0.y} A ${r} ${r} 0 ${big} 1 ${p1.x} ${p1.y}`} fill="none" stroke="#FFF2FF" strokeWidth={10} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 8px ${VIOLET})` }} />
      )}
    </g>
  );
};

/** The burst: a shock ring and tin sparks flying outward (b 0..1 since the explosion). */
export const Burst: React.FC<{ x: number; y: number; b: number; r: number; seed: string }> = ({ x, y, b, r, seed }) => {
  if (b <= 0 || b >= 1) return null;
  const e = 1 - Math.pow(1 - b, 3);
  return (
    <g style={{ mixBlendMode: "screen" }}>
      <circle cx={x} cy={y} r={r * (1 + 7 * e)} fill="none" stroke="#FFFFFF" strokeWidth={22 * (1 - b)} opacity={0.9 * (1 - b)} />
      <circle cx={x} cy={y} r={r * (1 + 5 * e)} fill="none" stroke={VIOLET} strokeWidth={50 * (1 - b)} opacity={0.5 * (1 - b)} style={{ filter: "blur(10px)" }} />
      {Array.from({ length: 46 }, (_, i) => {
        const a = rand(`${seed}a${i}`) * Math.PI * 2;
        const d = r * (1.1 + rand(`${seed}d${i}`, 2, 7) * e);
        const s = rand(`${seed}s${i}`, 2.5, 6);
        return (
          <g key={i} opacity={(1 - b) * rand(`${seed}o${i}`, 0.5, 1)}>
            <line x1={x + Math.cos(a) * (d - 26 * (1 - b))} y1={y + Math.sin(a) * (d - 26 * (1 - b))} x2={x + Math.cos(a) * d} y2={y + Math.sin(a) * d} stroke="#C9CCE0" strokeWidth={s * 0.6} strokeLinecap="round" />
            <circle cx={x + Math.cos(a) * d} cy={y + Math.sin(a) * d} r={s} fill="#EEF0F8" />
          </g>
        );
      })}
    </g>
  );
};

const RAYS = [
  { a: -2.5, c: "#FF4A4A", lambda: 120 },
  { a: -1.75, c: "#FFA23A", lambda: 104 },
  { a: -0.95, c: "#FFE36A", lambda: 88 },
  { a: -0.25, c: "#7FF5C8", lambda: 76 },
  { a: 0.45, c: "#5BC8FF", lambda: 66 },
  { a: 1.2, c: "#6A7BFF", lambda: 56 },
  { a: 2.0, c: VIOLET, lambda: 34, euv: true },
  { a: 2.7, c: "#FF7AC8", lambda: 96 },
  { a: 3.45, c: VIOLET, lambda: 34, euv: true },
  { a: 4.2, c: "#FFA23A", lambda: 110 },
  { a: 4.95, c: VIOLET, lambda: 34, euv: true },
  { a: 5.6, c: "#7FF5C8", lambda: 70 },
];

/** Wavy rays of every colour radiating from (x, y); `sel` 0..1 greys out everything but the 13.5 nm violet ones. */
export const SpectrumRays: React.FC<{ x: number; y: number; reach: number; sel: number; o: number; t: number }> = ({ x, y, reach, sel, o, t }) => {
  if (o <= 0.01 || reach <= 0.01) return null;
  const L = 900 * reach;
  return (
    <g style={{ mixBlendMode: "screen" }} opacity={o}>
      {RAYS.map((r, i) => {
        const step = r.euv ? 2.5 : 6;
        const amp = 10 + r.lambda * 0.12;
        let d = "";
        for (let s = 90; s <= L; s += step) {
          const w = Math.sin((s / r.lambda) * Math.PI * 2 - t * 0.35) * amp;
          const px = x + Math.cos(r.a) * s - Math.sin(r.a) * w;
          const py = y + Math.sin(r.a) * s + Math.cos(r.a) * w;
          d += `${s === 90 ? "M" : "L"} ${px.toFixed(1)} ${py.toFixed(1)} `;
        }
        const keep = r.euv ? 1 : 1 - sel;
        const color = r.euv ? mix(r.c, "#F4DAFF", sel * 0.5) : mix(r.c, "#4A4466", sel);
        return <path key={i} d={d} fill="none" stroke={color} strokeWidth={r.euv ? 5 + 3 * sel : 5} strokeLinecap="round" opacity={0.25 + 0.75 * keep} style={r.euv && sel > 0.5 ? { filter: `drop-shadow(0 0 10px ${VIOLET})` } : undefined} />;
      })}
    </g>
  );
};

/** The collector gathers the violet light: a cone from its curve (left) converging to the focus point (right). */
export const CollectedCone: React.FC<{ to: { x: number; y: number }; p: number; o: number; id: string }> = ({ to, p, o, id }) => {
  if (o <= 0.01 || p <= 0.01) return null;
  const x0 = 120;
  const tipX = x0 + (to.x - x0) * p;
  const tipSpread = 420 * (1 - p) + 6;
  return (
    <svg width={1920} height={1080} style={{ ...SVG, mixBlendMode: "screen" }} opacity={o}>
      <defs>
        <linearGradient id={`cc-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={VIOLET} stopOpacity={0.45} />
          <stop offset="0.8" stopColor="#D9A8FF" stopOpacity={0.6} />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity={0.9} />
        </linearGradient>
        <filter id={`ccb-${id}`}><feGaussianBlur stdDeviation={8} /></filter>
      </defs>
      <path d={`M ${x0} ${to.y - 440} L ${tipX} ${to.y - tipSpread / 2} L ${tipX} ${to.y + tipSpread / 2} L ${x0} ${to.y + 440} Z`} fill={`url(#cc-${id})`} filter={`url(#ccb-${id})`} opacity={0.55} />
      {[-300, -150, 150, 300].map((dy, i) => <line key={i} x1={x0 + 30} y1={to.y + dy * 1.4} x2={tipX} y2={to.y + dy * (1 - p) * 0.5} stroke="#F4DAFF" strokeWidth={3} opacity={0.5} />)}
      {p > 0.95 ? (
        <>
          <circle cx={to.x} cy={to.y} r={46} fill="#FFFFFF" opacity={0.8} filter={`url(#ccb-${id})`} />
          <circle cx={to.x} cy={to.y} r={14} fill="#FFFFFF" />
        </>
      ) : null}
    </svg>
  );
};

/**
 * The queue of next drops under the nozzle. `shift` 0..1 slides everyone down one slot; the first drop also
 * falls into her old spot (`target`) and grows to `rBig`. `face0` drives the arriving drop's face.
 */
export const NextDrops: React.FC<{
  x: number; y: number; gap: number; r: number; shift: number; target: { x: number; y: number }; rBig: number;
  lit: number; t: number; face0: React.ComponentProps<typeof TinDroplet>["face"]; red: number;
}> = ({ x, y, gap, r, shift, target, rBig, lit, t, face0, red }) => {
  const env = { sky: mix("#6A3AD8", "#B0202E", red), ground: "#06030F" };
  const rim = mix(VIOLET, LASER, red);
  const slotY = (k: number) => y - k * gap;
  const slotR = (k: number) => r * (1 - (k - 1) * 0.08);
  const lerp = (a: number, b: number) => a + (b - a) * shift;
  const nozzleTop = y - 3 * gap - 60;
  const queued = [
    { k: 2, y: lerp(slotY(2), slotY(1)), r: lerp(slotR(2), slotR(1)), s: 1 },
    { k: 3, y: lerp(slotY(3), slotY(2)), r: lerp(slotR(3), slotR(2)), s: 1 },
    { k: 4, y: slotY(3), r: slotR(3), s: shift },
  ];
  return (
    <svg width={1920} height={1080} style={SVG} opacity={Math.max(0.05, lit)}>
      <rect x={x - 46} y={-200} width={92} height={nozzleTop + 200} rx={20} fill={STEEL.lo} />
      <rect x={x - 16} y={nozzleTop - 10} width={32} height={34} rx={8} fill={STEEL.mid} />
      {queued.map((q, i) =>
        q.s > 0.01 ? <TinDroplet key={i} id={`nd${q.k}`} x={x + Math.sin(t * 0.04 + q.k) * 2} y={q.y} r={q.r * q.s} face={{ eyeOpen: 0.06, smile: 0.1 }} rim={rim} env={env} /> : null,
      )}
      <TinDroplet id="nd1" x={lerp(x, target.x)} y={lerp(slotY(1), target.y)} r={lerp(slotR(1), rBig)} face={face0} rim={rim} env={env} t={t} />
    </svg>
  );
};
