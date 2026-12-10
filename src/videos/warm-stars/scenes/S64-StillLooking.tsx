/**
 * S64 · Still Looking (global 40691–41237, offset 40691; Part 16 ends here)
 * voidNight · out of her window into deep space: the three strange stars of S53 (the still-warm DWARFS 2, 4, 5, in the
 * same triangle) · slow drift across the three → one long tilt down to a dark ridge on Earth.
 * "The strange stars are still out there": the three red dwarfs, each with its lavender "?" (S61) and its warm halo
 * spilling past the dashed "expected" ring (S40's test).
 * "Still a little too dim": all three dip a little; the readout ticks ▼ a little too dim.
 * "Still a little too warm": the halos swell and pulse; ▲ a little too warm.
 * "And we're still looking": the camera tilts down to a night ridge where observatory domes open their slits and a
 * radio dish swings up; thin sight lines reach from them to the three. Part 17 opens on "But heat is only one way to
 * find someone. In 1977, a radio telescope in Ohio…" — the dish is the hand-off.
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { TactileStage, DepthLayer, Glow, springAt, springTrack, breathe, rand } from "../../../components/hybrid-kit";
import { FONT, RedDwarf } from "../props/space";
import { IrHalo, DWARFS } from "../props/dwarfs";
import { TRIO } from "../props/lookback";
import { Dish } from "../props/radio";
import { P16, W16, W17 } from "../cues";

const o = P16.S64.offset;
const L = (g: number) => g - o;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const C = (p: number, wx: number, wy: number) => {
  const s = Math.exp(0.9 * p);
  return { x: s * (wx - 960), y: s * (wy - 540), push: p };
};
const SVG: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };

/** the three, in the map's triangle, spread across the sky */
const THREE = (() => {
  const p = TRIO.map((i) => DWARFS[i]);
  const c = { x: p.reduce((a, q) => a + q.x, 0) / 3, y: p.reduce((a, q) => a + q.y, 0) / 3 };
  const far = Math.max(...p.map((q) => Math.hypot(q.x - c.x, q.y - c.y)));
  const k = 360 / far;
  return p.map((q) => ({ x: 960 + (q.x - c.x) * k, y: 470 + (q.y - c.y) * k * 0.62 }));
})();
const RIDGE_Y = 1190;
const DOMES = [
  { x: 520, y: RIDGE_Y + 30, r: 74, aim: 2 },
  { x: 1500, y: RIDGE_Y + 10, r: 90, aim: 0 },
  { x: 1180, y: RIDGE_Y + 70, r: 56, aim: 1 },
];
const DISH = { x: 860, y: RIDGE_Y + 64, s: 0.62 };
/** Part 17 ("But heat is only one way…"): the dish swings off the three and the camera pushes onto its receiver */
const DISH_AIM17 = -8;
/** the dish's receiver at its Part 17 aim (world coords) */
export const S64T_RX = (() => {
  const yoke = { x: DISH.x, y: DISH.y - (250 + 30) * DISH.s };
  const a = (DISH_AIM17 * Math.PI) / 180;
  return { x: yoke.x + 206 * DISH.s * Math.sin(a), y: yoke.y - 206 * DISH.s * Math.cos(a) };
})();
const P17_PUSH = 1.05;
const CAM17 = (() => {
  const c = C(P17_PUSH, S64T_RX.x, S64T_RX.y + 40);
  return { ...c, x: c.x - 30 }; // the drift has settled at +30
})();
/** the receiver on screen once the push has settled (zDive focus, 0..1) */
export const S64T_FOCUS = { x: 0.5, y: (540 - Math.exp(0.9 * P17_PUSH) * 40) / 1080 };

const Dome: React.FC<{ x: number; y: number; r: number; open: number; frame: number; aim: { x: number; y: number } }> = ({ x, y, r, open, frame, aim }) => {
  const a = Math.atan2(aim.y - (y - r * 0.6), aim.x - x);
  const deg = (a * 180) / Math.PI;
  return (
    <g>
      <rect x={x - r * 0.95} y={y - 6} width={r * 1.9} height={r * 0.9} rx={8} fill="#1A1440" />
      {/* the tube, rising through the slit toward its star */}
      <g transform={`translate(${x} ${y - r * 0.55}) rotate(${deg})`} opacity={open}>
        <rect x={0} y={-r * 0.14} width={r * (0.6 + 0.5 * open)} height={r * 0.28} rx={r * 0.1} fill="#6A5AC8" />
        <rect x={r * (0.5 + 0.5 * open)} y={-r * 0.17} width={r * 0.18} height={r * 0.34} rx={r * 0.06} fill="#8A7BE0" />
      </g>
      <path d={`M ${x - r} ${y} A ${r} ${r} 0 0 1 ${x + r} ${y} Z`} fill="#2C2470" />
      <path d={`M ${x - r} ${y} A ${r} ${r} 0 0 1 ${x - r * 0.2} ${y - r * 0.98}`} stroke="#4A3E9A" strokeWidth={6} fill="none" opacity={0.7} />
      {/* the slit, opening, warm light inside */}
      <path d={`M ${x - r * 0.13 * open} ${y - r} L ${x + r * 0.13 * open} ${y - r} L ${x + r * 0.13 * open} ${y - 4} L ${x - r * 0.13 * open} ${y - 4} Z`} fill="#FFC56A" opacity={0.85 * open * (0.85 + 0.15 * Math.sin(frame / 9 + x))} />
      <rect x={x - r * 0.3} y={y + r * 0.35} width={r * 0.14} height={r * 0.18} rx={3} fill="#FFD66A" opacity={0.8} />
    </g>
  );
};

export const S64StillLooking: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prog = (a: number, b: number, ease = Easing.inOut(Easing.quad)) => interpolate(frame, [a, b], [0, 1], { ...clamp, easing: ease });

  const cam = springTrack(frame, fps, [
    { frame: 0, value: C(0.55, 960, 470) },
    { frame: 14, value: C(0.18, 940, 480), preset: "TACTILE_WEIGHT" as const },
    { frame: L(W16.and2) - 16, value: C(-0.3, 960, 720), preset: "TACTILE_WEIGHT" as const },
    // Part 17: "But heat is only one way…" — the push onto the radio dish
    { frame: L(W17.one) - 10, value: CAM17, preset: "TACTILE_WEIGHT" as const },
  ]);
  // Part 17 beats (all zero until Part 16 has ended)
  const heatHi = prog(L(W17.heat) - 6, L(W17.heat) + 8) * (1 - prog(L(W17.one), L(W17.way) + 6));
  const heatOff = prog(L(W17.one), L(W17.way) + 10);
  const radioOn = prog(L(W17.find) - 10, L(W17.someone) + 6, Easing.out(Easing.cubic));
  const drift = interpolate(frame, [0, 546], [-30, 30], clamp);

  const dim = prog(L(W16.dim) - 12, L(W16.dim) + 8) * (1 - 0.5 * prog(L(W16.warm) + 6, L(W16.warmEnd) + 10));
  const warm = prog(L(W16.warm) - 12, L(W16.warm) + 10);
  const open = prog(L(W16.still4) - 14, L(W16.looking2) + 10, Easing.out(Easing.cubic));
  const lines = prog(L(W16.looking2) - 4, L(W16.lookingEnd) + 8);
  const q = Math.min(1.08, springAt(frame, fps, "ELASTIC_SQUASH", L(W16.strange) - 4));
  const dimRow = Math.min(1.06, springAt(frame, fps, "SNAPPY_POP", L(W16.dim) - 6));
  const warmRow = Math.min(1.06, springAt(frame, fps, "SNAPPY_POP", L(W16.warm) - 6));
  const panelOut = prog(L(W16.and2) - 14, L(W16.and2) + 6);
  const dishAim = interpolate(open, [0, 1], [70, 14]) + (DISH_AIM17 - 14) * prog(L(W17.only) - 6, L(W17.find), Easing.inOut(Easing.cubic));
  const targets = [THREE[0], THREE[2], THREE[1]];

  return (
    <TactileStage mode="voidNight" camera={{ x: cam.x + drift, y: cam.y, push: cam.push, roll: 0.3 * breathe(frame, fps, 10, "s64roll") }} baseColor="#05040F" palette={{ shadow: "#020108", accents: ["#FF8A5A", "#B3A4F5", "#FFC56A"] }} vignette={0.55}>
      <DepthLayer depth="background" parallax={0.4}>
        <svg width={1920} height={1080} style={SVG}>
          <defs>
            <radialGradient id="s64-band" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="#2A1E6A" stopOpacity={0.55} />
              <stop offset="1" stopColor="#2A1E6A" stopOpacity={0} />
            </radialGradient>
          </defs>
          <ellipse cx={960} cy={520} rx={1800} ry={560} fill="url(#s64-band)" transform="rotate(-16 960 520)" />
          {Array.from({ length: 300 }, (_, i) => (
            <circle key={i} cx={rand(`s64bx${i}`, -500, 2420)} cy={rand(`s64by${i}`, -400, 1500)} r={rand(`s64br${i}`, 0.8, 2.3)} fill={i % 6 ? "#C9C2FF" : "#FFF3E6"} opacity={0.2 + 0.32 * Math.abs(Math.sin(frame / 40 + i * 1.3))} />
          ))}
        </svg>
      </DepthLayer>
      <DepthLayer depth="subject" parallax={1}>
        {THREE.map((p, i) => (
          <IrHalo key={`h${i}`} x={p.x} y={p.y} expect={1.6} ir={(1.9 + 0.7 * warm + 0.12 * Math.sin(frame / 10 + i)) * 1.0} frame={frame} k={60 + i} />
        ))}
        {THREE.map((p, i) => (
          <RedDwarf key={`d${i}`} x={p.x} y={p.y} r={26} glow={1 - 0.45 * dim} loops={0.3} id={`s64d${i}`} />
        ))}
        <svg width={1920} height={1080} style={SVG}>
          {/* the "?" tags carried over from S61 */}
          {THREE.map((p, i) => (
            <g key={i} transform={`translate(${p.x + 92} ${p.y - 92}) scale(${q})`} opacity={Math.min(1, q * 2)}>
              <circle r={30} fill="rgba(20,10,40,0.65)" stroke="#B3A4F5" strokeWidth={5} />
              <text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill="#B3A4F5">?</text>
            </g>
          ))}
          {/* sight lines from the ground to the three */}
          {lines > 0.01
            ? [...DOMES.map((d) => ({ x: d.x, y: d.y - d.r * 0.6 })), { x: DISH.x, y: DISH.y - 250 * DISH.s }].map((a, i) => {
                const b = targets[i % 3];
                const op = i === 3 ? 0.55 * (1 - radioOn) : 0.55 * (1 + 0.8 * heatHi) * (1 - 0.85 * heatOff);
                return <line key={i} x1={a.x} y1={a.y} x2={a.x + (b.x - a.x) * lines} y2={a.y + (b.y - a.y) * lines} stroke={i === 3 ? "#7FF5EA" : "#FFC56A"} strokeWidth={3 + (i < 3 ? 2 * heatHi : 0)} strokeDasharray="6 12" strokeDashoffset={-frame * 2} opacity={op} />;
              })
            : null}
          {/* the night ridge on Earth */}
          <path d={`M -900 ${RIDGE_Y + 140} Q -300 ${RIDGE_Y - 40} 300 ${RIDGE_Y + 40} T 1100 ${RIDGE_Y + 50} T 1900 ${RIDGE_Y - 10} T 2800 ${RIDGE_Y + 60} L 2800 2600 L -900 2600 Z`} fill="#0E0A2A" />
          <path d={`M -900 ${RIDGE_Y + 140} Q -300 ${RIDGE_Y - 40} 300 ${RIDGE_Y + 40} T 1100 ${RIDGE_Y + 50} T 1900 ${RIDGE_Y - 10} T 2800 ${RIDGE_Y + 60}`} fill="none" stroke="#3A2E80" strokeWidth={5} opacity={0.8} />
          {DOMES.map((d, i) => (
            <Dome key={i} x={d.x} y={d.y} r={d.r} open={open} frame={frame} aim={targets[i]} />
          ))}
          <g opacity={0.92}>
            <Dish x={DISH.x} y={DISH.y} s={DISH.s} aim={dishAim} variant={1} />
          </g>
          {/* Part 17: the dish listens — radio rings rise from its receiver */}
          {radioOn > 0.01
            ? [0, 1, 2, 3].map((k) => {
                const t = (((frame - L(W17.find) + 10) / 40 + k / 4) % 1 + 1) % 1;
                const a = (DISH_AIM17 * Math.PI) / 180;
                const cx = S64T_RX.x + Math.sin(a) * 200 * t, cy = S64T_RX.y - Math.cos(a) * 200 * t;
                const w = 40 + 170 * t;
                return <path key={`rr${k}`} d={`M ${cx - w} ${cy + 30 + 20 * t} Q ${cx} ${cy - 40 - 30 * t} ${cx + w} ${cy + 30 + 20 * t}`} fill="none" stroke="#7FF5EA" strokeWidth={6 - 4 * t} strokeLinecap="round" opacity={radioOn * (1 - t) * 0.9} />;
              })
            : null}
          {radioOn > 0.01 ? <circle cx={S64T_RX.x} cy={S64T_RX.y} r={7 + 2.5 * Math.sin(frame / 4)} fill="#B8FFF8" opacity={radioOn} /> : null}
          {/* a few far town lights along the ridge */}
          {Array.from({ length: 16 }, (_, i) => (
            <circle key={`t${i}`} cx={-200 + i * 160 + rand(`s64t${i}`, -30, 30)} cy={RIDGE_Y + 150 + rand(`s64ty${i}`, 0, 60)} r={3} fill="#FFD66A" opacity={0.5 + 0.3 * Math.sin(frame / 20 + i)} />
          ))}
        </svg>
        <Glow x={DOMES[1].x} y={DOMES[1].y - 60} radius={80} color="#FFC56A" core="#FFE9A6" intensity={0.25 * open} halo={2} />
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        {dimRow > 0.01 && panelOut < 0.99 ? (
          <div style={{ position: "absolute", left: 1400, top: 760, opacity: 1 - panelOut, padding: "16px 26px 12px", borderRadius: 22, background: "rgba(10,6,30,0.88)", border: "4px solid #B3A4F5", fontFamily: FONT, color: "#F2EEFF" }}>
            <div style={{ fontWeight: 900, fontSize: 22, letterSpacing: "0.12em", color: "#B3A4F5", marginBottom: 6 }}>STILL…</div>
            {[
              { v: dimRow, icon: "▼", text: "a little too dim", bg: "#5A6AD0" },
              { v: warmRow, icon: "▲", text: "a little too warm", bg: "#FF6A3A" },
            ].map((r, i) =>
              r.v > 0.01 ? (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, fontWeight: 800, fontSize: 34, lineHeight: 1.45, transform: `translateX(${(1 - Math.min(1, r.v)) * -30}px)`, opacity: Math.min(1, r.v * 1.4) }}>
                  <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 38, height: 38, borderRadius: 19, background: r.bg, color: "#FFFFFF", fontSize: 22, transform: `scale(${r.v})` }}>{r.icon}</span>
                  {r.text}
                </div>
              ) : null,
            )}
          </div>
        ) : null}
      </DepthLayer>
    </TactileStage>
  );
};
