/**
 * S01 set: a rain-wet city street at blue hour (shop windows, abstract neon, street lamps, distant towers) and
 * the phone she holds, which can turn see-through (x-ray) to show its board and the violet-lit chip.
 * No brands or readable signage anywhere.
 */
import React from "react";
import { AbsoluteFill } from "remotion";
import { rand, rgba, mix, shade, light } from "../../../components/hybrid-kit";
import { SVG } from "./cine";

const W = 2400, X0 = -240;

/** distant skyline under a deep blue sky with a magenta horizon haze */
export const StreetSky: React.FC<{ t: number }> = ({ t }) => (
  <>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #060A2E 0%, #0E1A5C 38%, #2A2A86 58%, #5A2A8A 70%, #1A1040 100%)" }} />
    <svg width={W} height={1080} style={{ ...SVG, left: X0 }}>
      {Array.from({ length: 34 }, (_, i) => {
        const w = rand(`ss-w${i}`, 50, 120), h = rand(`ss-h${i}`, 140, 420);
        const x = i * 72 - 20;
        const top = 700 - h;
        return (
          <g key={i}>
            <rect x={x} y={top} width={w} height={h + 400} fill={i % 3 === 0 ? "#15124A" : "#100E3C"} />
            {rand(`ss-a${i}`) > 0.7 ? <rect x={x + w / 2 - 2} y={top - 40} width={4} height={40} fill="#100E3C" /> : null}
            {rand(`ss-a${i}`) > 0.7 ? <circle cx={x + w / 2} cy={top - 42} r={4} fill="#FF4A6A" opacity={0.5 + 0.5 * Math.sin(t / 14 + i)} /> : null}
            {Array.from({ length: Math.floor(h / 26) }, (_, r) =>
              Array.from({ length: Math.floor(w / 20) }, (_, c) =>
                rand(`ss-l${i}-${r}-${c}`) > 0.72 ? <rect key={`${r}-${c}`} x={x + 6 + c * 20} y={top + 12 + r * 26} width={9} height={12} rx={2} fill={rand(`ss-k${i}-${r}`) > 0.5 ? "#FFD08A" : "#8AD8FF"} opacity={0.55} /> : null,
              ),
            )}
          </g>
        );
      })}
    </svg>
  </>
);

/** near buildings: shop windows, abstract neon tubes, awnings, street lamps */
export const StreetFacades: React.FC<{ t: number }> = ({ t }) => {
  const flick = (k: number) => (Math.sin(t * 0.9 + k) > -0.92 ? 1 : 0.35);
  return (
    <svg width={W} height={1080} style={{ ...SVG, left: X0 }}>
      <defs>
        <linearGradient id="sf-left" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0A0A2A" />
          <stop offset="1" stopColor="#1A1A50" />
        </linearGradient>
        <linearGradient id="sf-shop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFC77A" />
          <stop offset="1" stopColor="#FF8A4A" />
        </linearGradient>
        <linearGradient id="sf-shop2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7AF0FF" />
          <stop offset="1" stopColor="#2A8AD8" />
        </linearGradient>
      </defs>
      {/* left building */}
      <rect x={0} y={40} width={820} height={1100} fill="url(#sf-left)" />
      {Array.from({ length: 5 }, (_, r) => Array.from({ length: 5 }, (_, c) => (
        <rect key={`${r}-${c}`} x={70 + c * 150} y={90 + r * 110} width={90} height={70} rx={6} fill={rand(`fl${r}-${c}`) > 0.55 ? "#FFCE8A" : "#1E2260"} opacity={0.75} />
      )))}
      {/* shop window + awning */}
      <rect x={240} y={640} width={520} height={340} rx={10} fill="url(#sf-shop)" opacity={0.9} />
      <rect x={240} y={640} width={520} height={340} rx={10} fill="#2A0E2A" opacity={0.35} />
      {[0, 1, 2].map((i) => <rect key={i} x={280 + i * 160} y={700} width={120} height={200} rx={12} fill="#FFE6B0" opacity={0.45} />)}
      <path d="M 220 600 H 780 L 800 650 H 200 Z" fill="#B8304A" />
      {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${205 + i * 59} 650 h 59 l 0 0`} stroke="#FFD6E0" strokeOpacity={0.4} strokeWidth={8} />)}
      {/* neon: a violet ring + a teal wave tube (no lettering) */}
      <g style={{ mixBlendMode: "screen" }} opacity={flick(1)}>
        <circle cx={620} cy={470} r={70} fill="none" stroke="#C77BFF" strokeWidth={26} opacity={0.25} />
        <circle cx={620} cy={470} r={70} fill="none" stroke="#E9C4FF" strokeWidth={9} />
        <path d="M 470 520 q 40 -40 80 0 t 80 0" fill="none" stroke="#5BE0FF" strokeWidth={9} opacity={0.9} />
      </g>
      {/* right building */}
      <rect x={1860} y={0} width={560} height={1100} fill="#0C0C30" />
      {Array.from({ length: 6 }, (_, r) => Array.from({ length: 3 }, (_, c) => (
        <rect key={`${r}-${c}`} x={1910 + c * 150} y={60 + r * 100} width={96} height={64} rx={6} fill={rand(`fr${r}-${c}`) > 0.5 ? "#9AE6FF" : "#1C2058"} opacity={0.7} />
      )))}
      <rect x={1900} y={660} width={460} height={330} rx={10} fill="url(#sf-shop2)" opacity={0.85} />
      <rect x={1900} y={660} width={460} height={330} rx={10} fill="#0A1A3A" opacity={0.3} />
      <g style={{ mixBlendMode: "screen" }} opacity={flick(4)}>
        <rect x={1960} y={560} width={300} height={56} rx={28} fill="none" stroke="#FF6AB8" strokeWidth={10} />
        <rect x={1960} y={560} width={300} height={56} rx={28} fill="none" stroke="#FF6AB8" strokeWidth={30} opacity={0.22} />
      </g>
      {/* street lamps */}
      {[{ x: 980, h: 520 }, { x: 1560, h: 560 }].map((l, i) => (
        <g key={i}>
          <rect x={l.x - 7} y={980 - l.h} width={14} height={l.h + 200} rx={7} fill="#1A1A44" />
          <path d={`M ${l.x} ${985 - l.h} q 0 -40 60 -40 h 40`} stroke="#1A1A44" strokeWidth={12} fill="none" />
          <ellipse cx={l.x + 100} cy={950 - l.h} rx={38} ry={12} fill="#FFE6B0" />
          <circle cx={l.x + 100} cy={950 - l.h} r={60} fill={rgba("#FFD08A", 0.25)} />
        </g>
      ))}
    </svg>
  );
};

/** wet street with long light reflections */
export const WetStreet: React.FC<{ t: number }> = ({ t }) => (
  <svg width={W} height={1080} style={{ ...SVG, left: X0 }}>
    <defs>
      <linearGradient id="ws-g" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#141448" />
        <stop offset="1" stopColor="#06061E" />
      </linearGradient>
    </defs>
    <rect x={0} y={960} width={W} height={200} fill="url(#ws-g)" />
    {[{ x: 500, c: "#FF9A5A" }, { x: 860, c: "#C77BFF" }, { x: 1300, c: "#FFE6B0" }, { x: 1880, c: "#FFE6B0" }, { x: 2140, c: "#5BE0FF" }, { x: 2200, c: "#FF6AB8" }].map((r, i) => (
      <rect key={i} x={r.x - 22} y={966} width={44 + 8 * Math.sin(t / 9 + i)} height={130} rx={22} fill={r.c} opacity={0.22} />
    ))}
  </svg>
);

/** diagonal rain streaks (screen) */
export const Rain: React.FC<{ t: number; n?: number; opacity?: number; seed?: string }> = ({ t, n = 90, opacity = 0.35, seed = "rain" }) => (
  <svg width={1920} height={1080} style={{ ...SVG, mixBlendMode: "screen" }}>
    {Array.from({ length: n }, (_, i) => {
      const sp = rand(`${seed}v${i}`, 16, 26);
      const x0 = rand(`${seed}x${i}`, -200, 2100);
      const y = ((rand(`${seed}y${i}`) * 1300 + t * sp) % 1300) - 110;
      const x = x0 - (y + 110) * 0.18;
      const L = rand(`${seed}l${i}`, 26, 60);
      return <line key={i} x1={x} y1={y} x2={x - L * 0.18} y2={y + L} stroke="#BFD6FF" strokeWidth={rand(`${seed}w${i}`, 1.2, 2.6)} strokeLinecap="round" opacity={opacity * rand(`${seed}o${i}`, 0.4, 1)} />;
    })}
  </svg>
);

// ── the phone ──────────────────────────────────────────────────────────────────
export const PHONE = { w: 118, h: 236 };
/** chip centre relative to the phone centre (phone-local, before rotation) */
export const CHIP_LOCAL = { x: 6, y: -44 };
export const CHIP_SIZE = 24;

export function chipWorld(cx: number, cy: number, rot: number) {
  const a = (rot * Math.PI) / 180;
  return { x: cx + CHIP_LOCAL.x * Math.cos(a) - CHIP_LOCAL.y * Math.sin(a), y: cy + CHIP_LOCAL.x * Math.sin(a) + CHIP_LOCAL.y * Math.cos(a) };
}

export const Phone: React.FC<{ x: number; y: number; rot?: number; xray: number; chipGlow: number; t: number; chipPop?: number }> = ({ x, y, rot = 0, xray, chipGlow, t, chipPop = 1 }) => {
  const { w, h } = PHONE;
  const r = 22;
  const scanY = -h / 2 + h * Math.min(1, xray * 1.15);
  const plate = "#2C2A4A";
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <defs>
        <clipPath id="ph-clip"><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={r} /></clipPath>
        <linearGradient id="ph-plate" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={light(plate, 0.18)} />
          <stop offset="0.5" stopColor={plate} />
          <stop offset="1" stopColor={shade(plate, 0.3)} />
        </linearGradient>
        <radialGradient id="ph-chip">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.3" stopColor="#E2B4FF" />
          <stop offset="1" stopColor="#7A22F0" />
        </radialGradient>
      </defs>
      {/* metal rim */}
      <rect x={-w / 2 - 4} y={-h / 2 - 4} width={w + 8} height={h + 8} rx={r + 4} fill="#8A8EB0" />
      <rect x={-w / 2 - 4} y={-h / 2 - 4} width={w + 8} height={h + 8} rx={r + 4} fill="none" stroke="#DDE2F6" strokeWidth={2} opacity={0.7} />
      <g clipPath="url(#ph-clip)">
        {/* insides (always drawn; the back plate hides them until the x-ray) */}
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#0A0C26" />
        {/* logic board */}
        <rect x={-w / 2 + 8} y={-h / 2 + 10} width={w - 16} height={h * 0.46} rx={10} fill="#0C3A44" />
        {Array.from({ length: 9 }, (_, i) => (
          <path key={i} d={`M ${-w / 2 + 14} ${-h / 2 + 22 + i * 11} h ${20 + (i * 13) % 30} l 8 6 h ${24 + (i * 7) % 20}`} stroke="#E0B060" strokeWidth={1.4} fill="none" opacity={0.65} />
        ))}
        {[[-34, -92, 18, 12], [28, -96, 22, 10], [-30, -22, 14, 14], [34, -26, 16, 18], [-8, -6, 26, 8]].map(([a, b, c, d], i) => (
          <rect key={i} x={a - c / 2} y={b - d / 2} width={c} height={d} rx={2} fill="#2A3054" stroke="#6A7098" strokeWidth={1} />
        ))}
        {/* the chip */}
        <g transform={`translate(${CHIP_LOCAL.x} ${CHIP_LOCAL.y}) scale(${chipPop})`}>
          {chipGlow > 0 ? <circle r={CHIP_SIZE * (0.95 + 0.25 * chipGlow)} fill={rgba("#B46BFF", 0.45 * chipGlow)} style={{ mixBlendMode: "screen" }} /> : null}
          {Array.from({ length: 6 }, (_, k) => (
            <g key={k}>
              <rect x={-CHIP_SIZE / 2 + 2 + k * 4} y={-CHIP_SIZE / 2 - 3} width={1.6} height={3} fill="#E0B060" />
              <rect x={-CHIP_SIZE / 2 + 2 + k * 4} y={CHIP_SIZE / 2} width={1.6} height={3} fill="#E0B060" />
            </g>
          ))}
          <rect x={-CHIP_SIZE / 2} y={-CHIP_SIZE / 2} width={CHIP_SIZE} height={CHIP_SIZE} rx={3} fill={mix("#1A1440", "#7A22F0", chipGlow * 0.6)} />
          <rect x={-CHIP_SIZE / 2 + 4} y={-CHIP_SIZE / 2 + 4} width={CHIP_SIZE - 8} height={CHIP_SIZE - 8} rx={2} fill="url(#ph-chip)" opacity={0.25 + 0.75 * chipGlow} />
          <path d={`M ${-CHIP_SIZE / 2 + 3} ${-CHIP_SIZE / 2 + 5} h ${CHIP_SIZE * 0.4}`} stroke="#FFFFFF" strokeWidth={1.4} opacity={0.7} />
        </g>
        {/* battery */}
        <rect x={-w / 2 + 10} y={h * 0.04} width={w - 20} height={h * 0.42} rx={12} fill="#141A4A" stroke="#5BE0FF" strokeOpacity={0.5} strokeWidth={2} />
        <rect x={-w / 2 + 18} y={h * 0.04 + 10} width={w - 36} height={6} rx={3} fill="#5BE0FF" opacity={0.25} />
        {/* back plate fades away top → bottom with the scan */}
        <g opacity={1 - 0.88 * Math.min(1, xray * 1.6)}>
          <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="url(#ph-plate)" />
          {/* camera bump */}
          <rect x={-w / 2 + 10} y={-h / 2 + 10} width={50} height={60} rx={14} fill={shade(plate, 0.2)} stroke={light(plate, 0.3)} strokeWidth={1.5} />
          {[[-w / 2 + 25, -h / 2 + 26], [-w / 2 + 25, -h / 2 + 54], [-w / 2 + 47, -h / 2 + 40]].map(([a, b], i) => (
            <g key={i}>
              <circle cx={a} cy={b} r={i === 2 ? 4 : 9} fill="#0A0A1E" stroke="#6A6E90" strokeWidth={2} />
              {i < 2 ? <circle cx={a - 3} cy={b - 3} r={2.4} fill="#9AB8FF" /> : null}
            </g>
          ))}
          <path d={`M ${-w / 2 + 6} ${-h / 2 + 80} L ${w / 2 - 30} ${-h / 2 + 6}`} stroke="#FFFFFF" strokeWidth={10} opacity={0.08} />
        </g>
        {/* scan band */}
        {xray > 0 && xray < 0.95 ? <rect x={-w / 2} y={scanY - 5} width={w} height={10} fill="#C9A8FF" opacity={0.85} style={{ mixBlendMode: "screen" }} /> : null}
        {xray > 0 && xray < 0.95 ? <rect x={-w / 2} y={scanY - 26} width={w} height={52} fill={rgba("#B46BFF", 0.22)} style={{ mixBlendMode: "screen" }} /> : null}
      </g>
      {/* glass sheen */}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={r} fill="none" stroke="#FFFFFF" strokeOpacity={0.25} strokeWidth={2} />
      <path d={`M ${-w / 2 + 10} ${h / 2 - 20} Q ${-w / 2 + 6} ${-h / 2 + 20} ${-w / 2 + 30} ${-h / 2 + 6}`} stroke="#FFFFFF" strokeWidth={3} opacity={0.18 + 0.05 * Math.sin(t / 30)} fill="none" />
    </g>
  );
};

/** her thumb sliding in beside the chip: a fingernail the same size as the chip */
export const Thumb: React.FC<{ tip: { x: number; y: number }; angle: number; skin: string; nail?: number }> = ({ tip, angle, skin, nail = 26 }) => {
  const L = 260, Wd = nail * 1.45;
  return (
    <g transform={`translate(${tip.x} ${tip.y}) rotate(${angle})`}>
      <rect x={-Wd / 2} y={-6} width={Wd} height={L} rx={Wd / 2} fill={shade(skin, 0.08)} />
      <rect x={-Wd / 2 + 3} y={-6} width={Wd * 0.4} height={L} rx={Wd * 0.2} fill={light(skin, 0.12)} opacity={0.7} />
      <path d={`M ${-Wd / 2} ${L * 0.45} q ${Wd / 2} 10 ${Wd} 0`} stroke={shade(skin, 0.25)} strokeWidth={2} fill="none" opacity={0.6} />
      {/* nail */}
      <rect x={-nail / 2} y={-2} width={nail} height={nail * 1.05} rx={nail * 0.42} fill="#FFDCE4" />
      <rect x={-nail / 2 + 3} y={0} width={nail * 0.35} height={nail * 0.8} rx={nail * 0.18} fill="#FFFFFF" opacity={0.6} />
      <path d={`M ${-nail / 2 + 2} ${nail * 0.9} q ${nail / 2 - 2} 5 ${nail - 4} 0`} stroke="#E8A8B8" strokeWidth={2} fill="none" />
    </g>
  );
};
