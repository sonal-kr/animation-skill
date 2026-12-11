/**
 * Part 5 (A STAR IN A BOX, IMAGINATION) props: the chapter-two plate, the source vessel seen at her scale
 * (ribbed dome, portholes, the collector rim far below), the droplet nozzle with its service ring, the service
 * gantry she stands on, the giant hair, fall streaks, the speed dial, the pre-pulse, the main-pulse wall.
 */
import React from "react";
import { AbsoluteFill } from "remotion";
import { rand, rgba, mix } from "../../../components/hybrid-kit";
import { FONT, SVG, Shaft } from "./cine";
import { HairBand } from "./absorb";
import { TinDroplet } from "./droplet";

export const LASER = "#FF2A3A";
export const STEEL = { hi: "#8C92B4", mid: "#4A5074", lo: "#181A2E" };

/** CHAPTER TWO plate: steel, the title cut through it, violet-white light behind the letters with a red edge. */
export const ChapterPlate: React.FC<{ light: number; lift: number; t: number; shake?: number }> = ({ light, lift, t, shake = 0 }) => {
  if (lift >= 0.999) return null;
  const y = -1200 * lift;
  const sx = shake * Math.sin(t * 2.1) * 6, sy = shake * Math.cos(t * 2.7) * 4;
  const T1 = { y: 560, size: 210, text: "A STAR" };
  const T2 = { y: 770, size: 168, text: "IN A BOX" };
  const words = (fill: string, extra: React.SVGProps<SVGTextElement> = {}) => (
    <>
      <text x={960} y={T1.y} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={T1.size} letterSpacing={16} fill={fill} {...extra}>{T1.text}</text>
      <text x={960} y={T2.y} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={T2.size} letterSpacing={18} fill={fill} {...extra}>{T2.text}</text>
    </>
  );
  return (
    <AbsoluteFill style={{ transform: `translate(${sx}px, ${y + sy}px)` }}>
      <svg width={1920} height={1200} style={SVG}>
        <defs>
          <linearGradient id="cp2-plate" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#46424F" />
            <stop offset="0.5" stopColor="#28242F" />
            <stop offset="1" stopColor="#17141C" />
          </linearGradient>
          <linearGradient id="cp2-light" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset="0.5" stopColor="#F0D8FF" />
            <stop offset="0.85" stopColor="#C27BFF" />
            <stop offset="1" stopColor="#FF5A6A" />
          </linearGradient>
          <filter id="cp2-glow" x="-10%" y="-40%" width="120%" height="180%"><feGaussianBlur stdDeviation={20} /></filter>
        </defs>
        <rect x={-20} y={-20} width={1960} height={1240} fill="url(#cp2-plate)" />
        {Array.from({ length: 60 }, (_, i) => <rect key={i} x={-20} y={i * 20 + rand(`cp2${i}`, 0, 8)} width={1960} height={1.5} fill="#FFFFFF" opacity={0.035} />)}
        {[[90, 90], [1830, 90], [90, 1110], [1830, 1110]].map(([x, yy], i) => (
          <g key={i}>
            <circle cx={x} cy={yy} r={20} fill="#5A5664" />
            <circle cx={x} cy={yy} r={20} fill="none" stroke="#141018" strokeWidth={3} />
            <line x1={x - 12} y1={yy - 4} x2={x + 12} y2={yy + 4} stroke="#141018" strokeWidth={4} />
          </g>
        ))}
        <rect x={0} y={1190} width={1920} height={10} fill="#0A080C" />
        <g opacity={light} style={{ mixBlendMode: "screen" }}>
          <text x={960} y={T1.y} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={T1.size} letterSpacing={16} fill="#C27BFF" filter="url(#cp2-glow)">{T1.text}</text>
          <text x={960} y={T2.y} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={T2.size} letterSpacing={18} fill="#FF3A4A" filter="url(#cp2-glow)">{T2.text}</text>
        </g>
        {words("#0C0A10", { stroke: "#6A6672", strokeWidth: 3 })}
        <g opacity={light}>{words("url(#cp2-light)")}</g>
        <text x={960} y={300} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} letterSpacing={12} fill="#B8B2C4" opacity={0.85}>CHAPTER TWO</text>
        <rect x={760} y={330} width={400} height={3} fill="#B8B2C4" opacity={0.5} />
      </svg>
      {light > 0 ? <Shaft id="cp2-sh" x1={960} y1={640} x2={960} y2={1300} w1={1200} w2={1900} color="#D9A8FF" opacity={0.13 * light} /> : null}
    </AbsoluteFill>
  );
};

/** The source vessel's interior at imagination scale (world 1920×1080 drawn wider for camera moves). */
export const VesselInterior: React.FC<{ t: number; id: string; collector?: number; red?: number }> = ({ t, id, collector = 1, red = 0 }) => {
  const ribs = Array.from({ length: 9 }, (_, i) => i);
  return (
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <radialGradient id={`${id}-bg`} cx="0.55" cy="0.75" r="0.9">
          <stop offset="0" stopColor={mix("#2A1460", "#5A0E1E", red)} />
          <stop offset="0.45" stopColor={mix("#140A34", "#2A0610", red)} />
          <stop offset="1" stopColor="#05030C" />
        </radialGradient>
        <linearGradient id={`${id}-irid`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5BE0FF" />
          <stop offset="0.3" stopColor="#B98CFF" />
          <stop offset="0.55" stopColor="#FF9AD8" />
          <stop offset="0.8" stopColor="#FFE36A" />
          <stop offset="1" stopColor="#7FF5C8" />
        </linearGradient>
        <filter id={`${id}-b`} x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation={22} /></filter>
      </defs>
      <rect x={-1400} y={-1200} width={4720} height={3600} fill={`url(#${id}-bg)`} />
      {/* curved wall ribs of the dome */}
      {ribs.map((i) => {
        const x = -900 + i * 460;
        const bow = (x - 960) * 0.35;
        return (
          <g key={i} opacity={0.55}>
            <path d={`M ${x} -1100 Q ${x + bow} 400 ${x + bow * 0.2} 2000`} fill="none" stroke="#1C1440" strokeWidth={46} />
            <path d={`M ${x - 18} -1100 Q ${x + bow - 18} 400 ${x + bow * 0.2 - 18} 2000`} fill="none" stroke={mix("#6A5AD8", "#FF4A5A", red)} strokeWidth={3} opacity={0.35} />
            {Array.from({ length: 10 }, (_, k) => {
              const yy = -900 + k * 300;
              const s = (yy + 1100) / 3100;
              const bx = x + bow * 2 * s * (1 - s) * 2 + bow * 0.2 * s * s;
              return <circle key={k} cx={bx} cy={yy} r={7} fill="#2A2258" />;
            })}
          </g>
        );
      })}
      {/* portholes */}
      {[{ x: 240, y: 260 }, { x: 1700, y: 210 }, { x: 1560, y: 690 }].map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r={56} fill="#120C2A" stroke="#3A3070" strokeWidth={12} />
          <circle cx={p.x} cy={p.y} r={40} fill={rgba(mix("#8A6AFF", "#FF5A6A", red), 0.25 + 0.05 * Math.sin(t * 0.05 + i))} />
          <ellipse cx={p.x - 14} cy={p.y - 16} rx={14} ry={7} fill="#FFFFFF" opacity={0.25} transform={`rotate(-30 ${p.x - 14} ${p.y - 16})`} />
        </g>
      ))}
      {/* the collector rim far below: an iridescent ring glowing up into the dark */}
      <g opacity={collector}>
        <ellipse cx={960} cy={1330} rx={1500} ry={330} fill="none" stroke={`url(#${id}-irid)`} strokeWidth={60} opacity={0.4} filter={`url(#${id}-b)`} />
        <ellipse cx={960} cy={1330} rx={1500} ry={330} fill="none" stroke={`url(#${id}-irid)`} strokeWidth={10} opacity={0.6} />
        <ellipse cx={960} cy={1330} rx={1430} ry={300} fill="none" stroke="#FFFFFF" strokeWidth={2} opacity={0.25} />
      </g>
    </svg>
  );
};

/** The droplet generator: a steel body hanging from the dark, tapering to a fine tip at (x, tipY).
 *  `ring` = service light (0..1), `pulse` = pressure ring position down the body (−1 = none, 0..1). */
export const Nozzle: React.FC<{ x: number; tipY: number; ring: number; pulse?: number; id: string; red?: number }> = ({ x, tipY, ring, pulse = -1, id, red = 0 }) => {
  const bodyBot = tipY - 230;
  const ringY = tipY - 270;
  const py = pulse >= 0 ? bodyBot - 200 + pulse * 420 : 0;
  const halfAt = (yy: number) => (yy < bodyBot ? 74 : 74 - (64 * (yy - bodyBot)) / 230 + 2);
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-st`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={STEEL.lo} />
          <stop offset="0.28" stopColor={STEEL.hi} />
          <stop offset="0.36" stopColor="#D8DCEC" />
          <stop offset="0.44" stopColor={STEEL.hi} />
          <stop offset="0.62" stopColor={STEEL.mid} />
          <stop offset="1" stopColor="#14162A" />
        </linearGradient>
      </defs>
      {/* body */}
      <rect x={x - 96} y={-1400} width={192} height={1400 + bodyBot - 300} fill={`url(#${id}-st)`} />
      <rect x={x - 110} y={bodyBot - 330} width={220} height={40} rx={8} fill={`url(#${id}-st)`} />
      <rect x={x - 74} y={bodyBot - 290} width={148} height={290} fill={`url(#${id}-st)`} />
      <path d={`M ${x - 74} ${bodyBot} L ${x - 8} ${tipY - 6} Q ${x} ${tipY + 2} ${x + 8} ${tipY - 6} L ${x + 74} ${bodyBot} Z`} fill={`url(#${id}-st)`} />
      {/* machined grooves + a seam, so it reads as a steel part */}
      {Array.from({ length: 14 }, (_, i) => <rect key={i} x={x - 96} y={bodyBot - 360 - i * 64} width={192} height={5} fill="#0E1020" opacity={0.55} />)}
      {[0.25, 0.5, 0.75].map((k, i) => {
        const yy = bodyBot + 230 * k, hw = 74 - 64 * k;
        return <line key={i} x1={x - hw} y1={yy} x2={x + hw} y2={yy} stroke="#0E1020" strokeWidth={4} opacity={0.6} />;
      })}
      <rect x={x - 74} y={bodyBot - 200} width={148} height={34} fill="#2A2C48" />
      <rect x={x - 74} y={bodyBot - 200} width={148} height={4} fill="#8C92B4" opacity={0.6} />
      <text x={x} y={bodyBot - 176} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={18} letterSpacing={3} fill="#E8B020">Sn</text>
      {/* flange bolts + a cable */}
      {[-90, -45, 0, 45, 90].map((dx, i) => <circle key={i} cx={x + dx} cy={bodyBot - 310} r={6} fill="#2A2C48" />)}
      <path d={`M ${x + 96} ${bodyBot - 420} C ${x + 220} ${bodyBot - 380}, ${x + 260} ${bodyBot - 700}, ${x + 420} ${bodyBot - 1100}`} fill="none" stroke="#1A1630" strokeWidth={18} />
      {/* red reflection when the laser fires */}
      {red > 0.01 ? <path d={`M ${x - 74} ${bodyBot - 290} L ${x - 74} ${bodyBot} L ${x - 8} ${tipY - 6}`} fill="none" stroke={LASER} strokeWidth={10} opacity={red * 0.7} /> : null}
      {/* service ring: warm LEDs around the body */}
      <g>
        <ellipse cx={x} cy={ringY} rx={108} ry={24} fill="none" stroke="#3A3650" strokeWidth={18} />
        {Array.from({ length: 11 }, (_, i) => {
          const a = Math.PI * (i / 10);
          return <circle key={i} cx={x - Math.cos(a) * 104} cy={ringY + Math.sin(a) * 22} r={5.5} fill={mix("#4A4458", "#FFF6E0", ring)} />;
        })}
        {ring > 0.02 ? <ellipse cx={x} cy={ringY + 8} rx={150} ry={46} fill="#FFE9C0" opacity={0.28 * ring} style={{ filter: "blur(18px)", mixBlendMode: "screen" }} /> : null}
      </g>
      {/* pressure pulse running down to the tip */}
      {pulse >= 0 && pulse <= 1 ? (
        <g style={{ mixBlendMode: "screen" }}>
          <ellipse cx={x} cy={py} rx={halfAt(py) + 10} ry={10} fill="none" stroke="#E9C4FF" strokeWidth={8} opacity={0.9} />
          <ellipse cx={x} cy={py} rx={halfAt(py) + 30} ry={22} fill="#B46BFF" opacity={0.35} style={{ filter: "blur(10px)" }} />
        </g>
      ) : null}
    </g>
  );
};

/** Pool of light the service ring throws down (draw behind her). */
export const NozzleLight: React.FC<{ x: number; tipY: number; on: number }> = ({ x, tipY, on }) =>
  on > 0.01 ? <Shaft id="nz-l" x1={x} y1={tipY - 260} x2={x - 180} y2={tipY + 560} w1={200} w2={900} color="#FFE6C0" opacity={0.2 * on} /> : null;

/** Cantilevered service gantry: grated deck from x0 to x1 at deck height y, railing, a truss under it. */
export const Gantry: React.FC<{ x0: number; x1: number; y: number; id: string; lit?: number }> = ({ x0, x1, y, id, lit = 1 }) => {
  const depth = 46;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-deck`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1A1630" />
          <stop offset="0.75" stopColor={mix("#2A2448", "#5A5070", lit)} />
          <stop offset="1" stopColor={mix("#2A2448", "#8A80A0", lit)} />
        </linearGradient>
      </defs>
      {/* truss */}
      {Array.from({ length: Math.ceil((x1 - x0) / 120) }, (_, i) => {
        const a = x0 + i * 120;
        return <path key={i} d={`M ${a} ${y + 24} L ${a + 60} ${y + 110} L ${a + 120} ${y + 24}`} fill="none" stroke="#1E1838" strokeWidth={9} />;
      })}
      <rect x={x0} y={y + 104} width={x1 - x0 - 40} height={12} fill="#1E1838" />
      {/* deck top (seen slightly from above) + front edge */}
      <path d={`M ${x0} ${y} L ${x1} ${y} L ${x1 - 30} ${y - depth} L ${x0 - 30} ${y - depth} Z`} fill={`url(#${id}-deck)`} />
      {Array.from({ length: Math.ceil((x1 - x0) / 22) }, (_, i) => (
        <line key={i} x1={x0 + i * 22} y1={y - 2} x2={x0 + i * 22 - 30} y2={y - depth + 2} stroke="#0E0B1E" strokeWidth={4} opacity={0.6} />
      ))}
      <rect x={x0} y={y} width={x1 - x0} height={24} fill={mix("#262040", "#4A4060", lit)} />
      <rect x={x0} y={y} width={x1 - x0} height={3} fill="#FFE6C0" opacity={0.35 * lit} />
      {/* railing (back rail behind her, posts) */}
      {Array.from({ length: Math.ceil((x1 - x0) / 180) + 1 }, (_, i) => {
        const px = Math.min(x1 - 12, x0 + i * 180);
        return <rect key={i} x={px - 4} y={y - depth - 150} width={8} height={150} fill="#2A2448" />;
      })}
      <rect x={x0 - 30} y={y - depth - 154} width={x1 - x0 + 18} height={9} rx={4} fill="#3A3460" />
      <rect x={x0 - 30} y={y - depth - 80} width={x1 - x0 + 18} height={6} rx={3} fill="#2E2850" />
      {/* hazard stripe on the end plate */}
      <g>
        <rect x={x1 - 6} y={y - 4} width={14} height={30} fill="#E8B020" />
        {[0, 1, 2].map((k) => <rect key={k} x={x1 - 6} y={y - 4 + k * 10} width={14} height={4} fill="#1A1408" />)}
      </g>
    </g>
  );
};

/** A giant human hair seen side-on (cuticle scales), centred at (cx, cy), width w, along `angle` deg. */
export const GiantHair: React.FC<{ cx: number; cy: number; w: number; angle: number; len?: number; slide?: number; id: string; rim?: string }> = ({ cx, cy, w, angle, len = 4200, slide = 0, id, rim = "#B46BFF" }) => (
  <g transform={`translate(${cx} ${cy}) rotate(${angle})`}>
    <g transform={`translate(${slide % (w * 0.55)} 0)`}>
      <HairBand id={id} y0={-w / 2} h={w} x0={-len / 2 - w} x1={len / 2 + w} />
    </g>
    <rect x={-len / 2} y={-w / 2 - 3} width={len} height={6} fill={rim} opacity={0.5} style={{ filter: "blur(3px)" }} />
    <rect x={-len / 2} y={w / 2 - 10} width={len} height={10} fill="#000000" opacity={0.35} style={{ filter: "blur(4px)" }} />
  </g>
);

/** The neck of liquid tin between the nozzle tip and a hanging drop. */
export const TinNeck: React.FC<{ x: number; y0: number; y1: number; w: number; o?: number }> = ({ x, y0, y1, w, o = 1 }) =>
  y1 - y0 > 1 ? (
    <g opacity={o}>
      <path d={`M ${x - 9} ${y0} C ${x - 9} ${(y0 + y1) / 2}, ${x - w} ${y1 - 6}, ${x - w} ${y1 + 8} L ${x + w} ${y1 + 8} C ${x + w} ${y1 - 6}, ${x + 9} ${(y0 + y1) / 2}, ${x + 9} ${y0} Z`} fill="#A6ADC6" />
      <path d={`M ${x - 4} ${y0} C ${x - 4} ${(y0 + y1) / 2}, ${x - w * 0.5} ${y1 - 6}, ${x - w * 0.6} ${y1 + 4}`} fill="none" stroke="#FFFFFF" strokeWidth={3} opacity={0.8} />
    </g>
  ) : null;

/** Fall streaks: thin lines rushing upward past the camera; `speed` 0..1. `scroll` = accumulated travel (px). */
export const FallStreaks: React.FC<{ seed: string; n: number; speed: number; scroll: number; color: string; opacity?: number }> = ({ seed, n, speed, scroll, color, opacity = 0.6 }) =>
  speed > 0.01 ? (
    <svg width={1920} height={1080} style={{ ...SVG, mixBlendMode: "screen" }}>
      {Array.from({ length: n }, (_, i) => {
        const x = rand(`${seed}x${i}`, -100, 2020);
        const depth = rand(`${seed}z${i}`, 0.3, 1.4);
        const H = 1400;
        const y = (((rand(`${seed}y${i}`) * H - scroll * depth) % H) + H) % H - 160;
        const len = (40 + 340 * speed) * depth;
        return <line key={i} x1={x} y1={y} x2={x} y2={y + len} stroke={color} strokeWidth={1 + 2.4 * depth} strokeLinecap="round" opacity={opacity * speed * rand(`${seed}o${i}`, 0.3, 1)} />;
      })}
    </svg>
  ) : null;

/** Speed dial: an arc gauge with a big number. */
export const SpeedDial: React.FC<{ x: number; y: number; value: number; max?: number; p: number; r?: number }> = ({ x, y, value, max = 300, p, r = 120 }) => {
  if (p <= 0.01) return null;
  const k = Math.min(1, value / max);
  const a0 = Math.PI * 0.8, a1 = Math.PI * 2.2;
  const arc = (a: number) => ({ x: Math.cos(a) * r, y: Math.sin(a) * r });
  const s = arc(a0), e = arc(a0 + (a1 - a0) * k), full = arc(a1);
  const big = (a1 - a0) * k > Math.PI ? 1 : 0;
  return (
    <svg width={1920} height={1080} style={SVG}>
      <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p)})`} opacity={Math.min(1, p * 1.6)}>
        <circle r={r + 34} fill="rgba(10,6,26,0.86)" stroke="#3A2E6A" strokeWidth={3} />
        <path d={`M ${s.x} ${s.y} A ${r} ${r} 0 1 1 ${full.x} ${full.y}`} fill="none" stroke="#2A2250" strokeWidth={16} strokeLinecap="round" />
        {k > 0.002 ? <path d={`M ${s.x} ${s.y} A ${r} ${r} 0 ${big} 1 ${e.x} ${e.y}`} fill="none" stroke="#E9C4FF" strokeWidth={16} strokeLinecap="round" style={{ filter: "drop-shadow(0 0 8px #B46BFF)" }} /> : null}
        {Array.from({ length: 13 }, (_, i) => {
          const a = a0 + ((a1 - a0) * i) / 12;
          return <line key={i} x1={Math.cos(a) * (r - 22)} y1={Math.sin(a) * (r - 22)} x2={Math.cos(a) * (r - 34)} y2={Math.sin(a) * (r - 34)} stroke="#8A7AC8" strokeWidth={3} />;
        })}
        <text x={0} y={18} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={76} fill="#F6ECFF">{Math.round(value)}</text>
        <text x={0} y={66} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} letterSpacing={3} fill="#C9A8FF">km/h</text>
      </g>
    </svg>
  );
};

/** "weak pre-pulse" tag with a 5-bar power meter, one bar lit. */
export const PowerTag: React.FC<{ x: number; y: number; p: number; lit?: number; label: string }> = ({ x, y, p, lit = 1, label }) => {
  if (p <= 0.01) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${Math.min(1.06, p)})`, opacity: Math.min(1, p * 1.6), display: "flex", alignItems: "center", gap: 18, padding: "14px 26px", borderRadius: 999, background: "rgba(30,6,12,0.86)", border: `3px solid ${rgba(LASER, 0.8)}`, fontFamily: FONT, fontWeight: 900, fontSize: 44, color: "#FFD8DC", letterSpacing: 1 }}>
      <div style={{ display: "flex", gap: 6, alignItems: "flex-end" }}>
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} style={{ width: 12, height: 16 + i * 8, borderRadius: 3, background: i < lit ? LASER : "rgba(255,90,106,0.18)", boxShadow: i < lit ? `0 0 10px ${LASER}` : undefined }} />
        ))}
      </div>
      {label}
    </div>
  );
};

/** A thin red laser packet flying from x0 to x1 along y (p 0..1), with a fading trail. */
export const PrePulse: React.FC<{ x0: number; x1: number; y: number; p: number; fade?: number }> = ({ x0, x1, y, p, fade = 1 }) => {
  if (p <= 0 || fade <= 0.01) return null;
  const head = x0 + (x1 - x0) * Math.min(1, p);
  const tail = Math.max(x0, head - 520);
  return (
    <g style={{ mixBlendMode: "screen" }} opacity={fade}>
      <line x1={tail} y1={y} x2={head} y2={y} stroke={LASER} strokeWidth={22} strokeOpacity={0.35} strokeLinecap="round" style={{ filter: "blur(8px)" }} />
      <line x1={tail + (head - tail) * 0.4} y1={y} x2={head} y2={y} stroke="#FF7A84" strokeWidth={7} strokeLinecap="round" />
      <line x1={head - 140} y1={y} x2={head} y2={y} stroke="#FFE0E2" strokeWidth={3} strokeLinecap="round" />
      <circle cx={head} cy={y} r={14} fill="#FFFFFF" opacity={0.9} style={{ filter: "blur(3px)" }} />
    </g>
  );
};

/** The main pulse: a towering red wall of light rolling in from the left; `front` = its leading edge x. */
export const MainPulseWall: React.FC<{ front: number; y: number; h: number; o: number; t: number }> = ({ front, y, h, o, t }) => {
  if (o <= 0.01) return null;
  const top = y - h / 2;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity: o }}>
      {/* the light it throws ahead of itself */}
      <div style={{ position: "absolute", left: front - 200, top: top - 200, width: 900, height: h + 400, background: `linear-gradient(90deg, ${rgba(LASER, 0.45)} 0%, ${rgba(LASER, 0.12)} 40%, ${rgba(LASER, 0)} 100%)`, mixBlendMode: "screen" }} />
      {/* the column itself */}
      <div style={{ position: "absolute", left: -600, top, width: front + 600, height: h, background: `linear-gradient(90deg, ${rgba("#6A0812", 0.5)} 0%, ${rgba("#C0101E", 0.75)} 60%, ${rgba(LASER, 0.95)} 92%, #FFD6DA 100%)`, mixBlendMode: "screen" }} />
      {/* hot leading edge */}
      <div style={{ position: "absolute", left: front - 26, top, width: 34, height: h, background: `linear-gradient(90deg, ${rgba("#FFFFFF", 0)}, #FFFFFF 70%, ${rgba("#FFFFFF", 0)})`, filter: "blur(4px)", mixBlendMode: "screen" }} />
      <div style={{ position: "absolute", left: front - 80, top, width: 160, height: h, background: rgba(LASER, 0.5), filter: "blur(40px)", mixBlendMode: "screen" }} />
      <svg width={1920} height={1080} style={{ ...SVG, mixBlendMode: "screen" }}>
        {Array.from({ length: 22 }, (_, i) => {
          const yy = top + 20 + ((h - 40) * i) / 21;
          const L = 220 + 300 * rand(`mw${i}`);
          const off = ((t * 11 + rand(`mwo${i}`) * 900) % (front + 600)) - 600;
          return <line key={i} x1={off} y1={yy} x2={Math.min(front - 10, off + L)} y2={yy} stroke="#FFD0D4" strokeWidth={3} opacity={0.4} strokeLinecap="round" />;
        })}
      </svg>
    </AbsoluteFill>
  );
};

/** The collector seen from droplet scale (look-sheet frame 4): a giant iridescent dish curving at frame left,
 *  its centre hole where the laser comes through. `lit` = how much light is on it (0 in the dark). */
export const CollectorCurve: React.FC<{ lit: number; red: number; id: string }> = ({ lit, red, id }) =>
  lit > 0.01 ? (
    <svg width={1920} height={1080} style={SVG} opacity={lit}>
      <defs>
        <linearGradient id={`${id}-irid`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={mix("#5BE0FF", "#FF6A74", red * 0.6)} />
          <stop offset="0.3" stopColor={mix("#B98CFF", "#FF4A5A", red * 0.6)} />
          <stop offset="0.55" stopColor={mix("#FF9AD8", "#FF8A90", red * 0.5)} />
          <stop offset="0.8" stopColor={mix("#FFE36A", "#FFB0A0", red * 0.5)} />
          <stop offset="1" stopColor="#7FF5C8" />
        </linearGradient>
        <filter id={`${id}-b`} x="-30%" y="-10%" width="160%" height="120%"><feGaussianBlur stdDeviation={4} /></filter>
      </defs>
      <g filter={`url(#${id}-b)`}>
        <path d="M 220 -120 C -140 280, -140 800, 220 1200" fill="none" stroke={`url(#${id}-irid)`} strokeWidth={96} opacity={0.6} />
        <path d="M 304 -120 C -10 280, -10 800, 304 1200" fill="none" stroke="#FFFFFF" strokeWidth={6} opacity={0.35} />
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${168 - i * 3} ${110 + i * 110} l 60 0`} stroke="#0A0620" strokeWidth={4} opacity={0.4} />)}
      </g>
      {/* centre hole */}
      <ellipse cx={72} cy={545} rx={26} ry={64} fill="#05020A" stroke={mix("#3A2E6A", LASER, red)} strokeWidth={6} />
    </svg>
  ) : null;

/** The next drops waiting in line above her (eyes shut), with the nozzle tip far above. */
export const DropQueue: React.FC<{ x: number; y: number; n: number; gap: number; r: number; lit: number; red: number; t: number }> = ({ x, y, n, gap, r, lit, red, t }) =>
  lit > 0.01 ? (
    <svg width={1920} height={1080} style={SVG} opacity={lit}>
      <rect x={x - 46} y={-200} width={92} height={y - n * gap - 60 + 200} rx={20} fill={STEEL.lo} />
      <rect x={x - 16} y={y - n * gap - 70} width={32} height={34} rx={8} fill={STEEL.mid} />
      {Array.from({ length: n }, (_, i) => (
        <TinDroplet key={i} id={`dq${i}`} x={x + Math.sin(t * 0.04 + i) * 2} y={y - (i + 1) * gap} r={r * (1 - i * 0.08)} face={{ eyeOpen: 0.06, smile: 0.1 }} rim={mix("#B46BFF", LASER, red)} env={{ sky: mix("#6A3AD8", "#B0202E", red), ground: "#06030F" }} />
      ))}
    </svg>
  ) : null;
