/**
 * S03 set: a crisp white clean room (ceiling of filter-light panels in one-point perspective, pale walls with a
 * corridor window band, perforated raised floor with a glossy reflection), the size-comparison hologram bus and the
 * swinging price tag.
 */
import React from "react";
import { mix, rgba } from "../../../components/hybrid-kit";
import { SVG, FONT } from "./cine";

export const FAB_VP = { x: 960, y: 470 };
export const FAB_FLOOR = 900;

/** `lights` 0..1 per row (index 0 = nearest) lets the ceiling switch on in a cascade */
export const WhiteFabRoom: React.FC<{ lights: (row: number) => number }> = ({ lights }) => {
  const VP = FAB_VP;
  const rows = Array.from({ length: 7 }, (_, i) => i);
  const tiles = Array.from({ length: 25 }, (_, i) => i - 12);
  const lit = (r: number) => Math.max(0, Math.min(1, lights(r)));
  const avg = rows.reduce((a, r) => a + lit(r), 0) / rows.length;
  return (
    <svg width={2400} height={1300} style={{ ...SVG, left: -240, top: -110 }} viewBox="-240 -110 2400 1300">
      <defs>
        <linearGradient id="wf-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={mix("#3A3E66", "#DDE2F4", avg)} />
          <stop offset="1" stopColor={mix("#4A4E7A", "#F2F4FC", avg)} />
        </linearGradient>
        <linearGradient id="wf-ceil" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={mix("#1A1C3A", "#B8BED8", avg)} />
          <stop offset="1" stopColor={mix("#2A2C50", "#DCE0F0", avg)} />
        </linearGradient>
        <linearGradient id="wf-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={mix("#3A3C62", "#E4E8F6", avg)} />
          <stop offset="0.5" stopColor={mix("#2A2C4E", "#B8BEDA", avg)} />
          <stop offset="1" stopColor={mix("#14142E", "#6A7098", avg)} />
        </linearGradient>
      </defs>
      <rect x={-240} y={-110} width={2400} height={360} fill="url(#wf-ceil)" />
      {rows.map((r) => {
        const y0 = 10 + r * 34;
        const k = (y0 - VP.y) / (0 - VP.y);
        const k2 = (y0 + 22 - VP.y) / (0 - VP.y);
        const on = lit(r);
        return tiles.map((c) => {
          const xa = VP.x + c * 170 * k, xb = VP.x + (c * 170 + 120) * k;
          const xc = VP.x + (c * 170 + 120) * k2, xd = VP.x + c * 170 * k2;
          return <path key={`${r}-${c}`} d={`M ${xa} ${y0} L ${xb} ${y0} L ${xc} ${y0 + 22 * (k2 / k)} L ${xd} ${y0 + 22 * (k2 / k)} Z`} fill={mix("#30335A", "#FFFFFF", on)} opacity={0.95 - r * 0.07} />;
        });
      })}
      {/* walls */}
      <rect x={-240} y={250} width={2400} height={FAB_FLOOR - 250 - 160} fill="url(#wf-wall)" />
      {Array.from({ length: 20 }, (_, i) => <rect key={i} x={-240 + i * 124} y={252} width={5} height={480} fill="#8A90B8" opacity={0.35} />)}
      <rect x={-240} y={300} width={2400} height={70} fill={mix("#141634", "#9AA6D8", avg * 0.7)} opacity={0.6} />
      <rect x={-240} y={300} width={2400} height={6} fill="#FFFFFF" opacity={0.3 + 0.4 * avg} />
      {/* corridor window band: other bays glowing violet far away */}
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-120 + i * 270} y={314} width={180} height={42} rx={6} fill="#B46BFF" opacity={0.18 + 0.1 * (i % 2)} />)}
      {/* floor */}
      <rect x={-240} y={FAB_FLOOR - 160} width={2400} height={1300 - FAB_FLOOR + 160} fill="url(#wf-floor)" />
      {tiles.map((c) => <line key={c} x1={VP.x + c * 40} y1={FAB_FLOOR - 160} x2={VP.x + c * 230} y2={1190} stroke="#5A6090" strokeOpacity={0.35} strokeWidth={2} />)}
      {[0, 1, 2, 3, 4, 5].map((r) => {
        const y = FAB_FLOOR - 160 + Math.pow(r / 5, 1.7) * (1190 - FAB_FLOOR + 160);
        return <line key={r} x1={-240} y1={y} x2={2160} y2={y} stroke="#5A6090" strokeOpacity={0.3} strokeWidth={2} />;
      })}
    </svg>
  );
};

/** holographic line-drawn city bus, origin at the front-bottom-left wheel line; 1130 × 420 */
export const HoloBus: React.FC<{ x: number; y: number; o?: number; t: number; sx?: number; sy?: number }> = ({ x, y, o = 1, t, sx = 1, sy = 1 }) => {
  const W = 1130, H = 420, c = "#5BE0FF";
  const flick = 0.85 + 0.15 * Math.sin(t * 1.3) * Math.sin(t * 0.31);
  return (
    <g transform={`translate(${x} ${y}) scale(${sx} ${sy})`} opacity={o * flick} style={{ mixBlendMode: "screen" }}>
      <defs>
        <pattern id="hb-scan" width="8" height="8" patternUnits="userSpaceOnUse">
          <rect width="8" height="2" fill={c} opacity={0.18} />
        </pattern>
      </defs>
      <path d={`M 30 -40 H ${W - 20} Q ${W} -40 ${W} -60 V ${-H + 50} Q ${W} ${-H} ${W - 50} ${-H} H 60 Q 0 ${-H} 0 ${-H + 60} V -70 Q 0 -40 30 -40 Z`} fill={rgba(c, 0.1)} stroke={c} strokeWidth={5} />
      <path d={`M 30 -40 H ${W - 20} Q ${W} -40 ${W} -60 V ${-H + 50} Q ${W} ${-H} ${W - 50} ${-H} H 60 Q 0 ${-H} 0 ${-H + 60} V -70 Q 0 -40 30 -40 Z`} fill="url(#hb-scan)" />
      {/* windows */}
      {Array.from({ length: 7 }, (_, i) => <rect key={i} x={150 + i * 128} y={-H + 50} width={104} height={130} rx={14} fill={rgba(c, 0.14)} stroke={c} strokeWidth={3} />)}
      <rect x={22} y={-H + 40} width={100} height={210} rx={18} fill={rgba(c, 0.18)} stroke={c} strokeWidth={3} />
      {/* doors */}
      <rect x={40} y={-210} width={80} height={160} rx={8} fill="none" stroke={c} strokeWidth={3} />
      <rect x={560} y={-210} width={80} height={160} rx={8} fill="none" stroke={c} strokeWidth={3} />
      <line x1={0} y1={-130} x2={W} y2={-130} stroke={c} strokeWidth={2} opacity={0.6} />
      {/* wheels */}
      {[230, 880].map((wx) => (
        <g key={wx}>
          <circle cx={wx} cy={-40} r={62} fill="#071A2A" stroke={c} strokeWidth={5} />
          <circle cx={wx} cy={-40} r={26} fill="none" stroke={c} strokeWidth={3} />
        </g>
      ))}
      {/* head/tail lights */}
      <rect x={4} y={-110} width={16} height={30} rx={6} fill="#FFFFFF" />
      <rect x={W - 18} y={-110} width={14} height={30} rx={6} fill="#FF6A6A" />
    </g>
  );
};

/** paper price tag on a cord, pivot at the cord's top (x, top); `angle` = pendulum swing */
export const PriceTag: React.FC<{ x: number; top: number; cord: number; angle: number; value: string; caption?: string; o?: number; cordColor?: string }> = ({ x, top, cord, angle, value, caption = "UP TO", o = 1, cordColor }) => {
  const TW = 560, TH = 170;
  return (
    <div style={{ position: "absolute", left: x, top, width: 0, height: 0, transform: `rotate(${angle}deg)`, transformOrigin: "0 0", opacity: o }}>
      <div style={{ position: "absolute", left: -2, top: 0, width: 4, height: cord, background: cordColor ?? "linear-gradient(90deg, #C8CCE0, #FFFFFF, #A8AECA)", borderRadius: 2 }} />
      <div
        style={{
          position: "absolute",
          left: -TW / 2,
          top: cord,
          width: TW,
          height: TH,
          borderRadius: 26,
          background: "linear-gradient(160deg, #FFF8E6 0%, #FFE9B8 60%, #F2CF86 100%)",
          boxShadow: "0 24px 48px rgba(40,30,90,0.35), inset 0 -8px 0 rgba(180,120,40,0.25)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: FONT,
          color: "#1A1450",
        }}
      >
        {/* eyelet */}
        <div style={{ position: "absolute", left: TW / 2 - 16, top: 12, width: 32, height: 32, borderRadius: "50%", background: "#D8B060", boxShadow: "inset 0 0 0 8px #F6E2B0" }} />
        <div style={{ fontWeight: 900, fontSize: 24, letterSpacing: 6, marginTop: 30, opacity: 0.7 }}>{caption}</div>
        <div style={{ fontWeight: 900, fontSize: 76, lineHeight: 1, fontVariantNumeric: "tabular-nums", letterSpacing: 1 }}>{value}</div>
      </div>
    </div>
  );
};
