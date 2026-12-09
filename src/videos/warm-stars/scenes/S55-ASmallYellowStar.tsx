/**
 * S55 · A Small Yellow Star (global 37038–37282, offset 37038)
 * voidNight · her telescope's view (her lavender HUD, no round viewfinder: that was the probe in S50) · a fast slewing
 * pan that streaks the stars and brakes → lock-on → slow push.
 * "You point your best telescope": the field whips past — almost every star in it is red (red dwarfs are three in four).
 * "At a small yellow star": the pan brakes on the one small yellow star, the brackets close on it, the readout says
 * YELLOW · SMALL. "Ours.": a chip pops beside it.
 * Exit: matchMorph(yellow star → the yellow star on her laptop) → S56.
 */
import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, KineticWrapper, springAt, rand } from "../../../components/hybrid-kit";
import { Chip, FONT } from "../props/space";
import { YellowStar, circlePath } from "../props/lookback";
import { P15, W15 } from "../cues";

const o = P15.S55.offset;
const L = (g: number) => g - o;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const PAN0 = 2800;
const STAR_R = 16;
const PUSH_END = 0.35;
/** the yellow star on screen on the last frame (morph source) */
export const S55_STAR_PATH = circlePath(960, 540, STAR_R * Math.exp(0.9 * PUSH_END));

const FIELD = Array.from({ length: 190 }, (_, i) => {
  const red = rand(`s55-c${i}`) < 0.78;
  return {
    x: rand(`s55-x${i}`, -PAN0 - 300, 2200),
    y: rand(`s55-y${i}`, -60, 1140),
    r: rand(`s55-r${i}`, 1.4, red ? 5.5 : 3.2),
    c: red ? (i % 3 ? "#FF7A4A" : "#E0303A") : i % 2 ? "#F2EEFF" : "#C9C2FF",
  };
}).filter((s) => Math.hypot(s.x - 960, s.y - 540) > 120);

const panAt = (f: number) => PAN0 * (1 - Easing.out(Easing.cubic)(Math.max(0, Math.min(1, f / L(W15.yellow)))));

export const S55ASmallYellowStar: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pan = panAt(frame);
  const v = panAt(frame) - panAt(frame + 1);
  const push = interpolate(frame, [L(W15.yellow), L(W15.ours) - 6], [0, PUSH_END], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const lock = Math.min(1.05, springAt(frame, fps, "SNAPPY_POP", L(W15.yellow) - 2));
  const hud = Math.min(1, springAt(frame, fps, "SNAPPY_POP", 0));
  const d = 40 + 160 * (1 - Math.min(1, lock));

  return (
    <TactileStage mode="voidNight" camera={{ x: 0, y: 0, push, roll: 0 }} baseColor="#0A0620" palette={{ shadow: "#05040F", accents: ["#B3A4F5", "#FF7A4A", "#FFE36A"] }} vignette={0.55}>
      <DepthLayer depth="background" parallax={0.3}>
        <div style={{ position: "absolute", inset: -200, background: "radial-gradient(ellipse at 50% 50%, #241452 0%, #120A30 55%, #07051A 100%)" }} />
      </DepthLayer>
      <DepthLayer depth="subject" parallax={1}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {FIELD.map((s, i) => {
            const x = s.x + pan;
            if (x < -300 || x > 2220) return null;
            const streak = Math.min(220, v * 1.6);
            return streak > 3 ? (
              <line key={i} x1={x} y1={s.y} x2={x - streak} y2={s.y} stroke={s.c} strokeWidth={s.r * 1.5} strokeLinecap="round" opacity={0.85} />
            ) : (
              <circle key={i} cx={x} cy={s.y} r={s.r} fill={s.c} opacity={0.9} />
            );
          })}
        </svg>
        {v * 1.6 > 3 ? (
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <line x1={960 + pan} y1={540} x2={960 + pan - Math.min(220, v * 1.6)} y2={540} stroke="#FFE36A" strokeWidth={STAR_R * 1.6} strokeLinecap="round" />
          </svg>
        ) : (
          <YellowStar x={960 + pan} y={540} r={STAR_R} id="s55y" frame={frame} />
        )}
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        {/* her telescope HUD: lavender frame, corner ticks, readouts */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: hud }}>
          <rect x={60} y={50} width={1800} height={980} rx={40} fill="none" stroke="#B3A4F5" strokeWidth={5} opacity={0.6} />
          {[0, 1, 2, 3].map((k) => {
            const cx = k % 2 ? 1860 : 60, cy = k < 2 ? 50 : 1030;
            const sx = k % 2 ? -1 : 1, sy = k < 2 ? 1 : -1;
            return <path key={k} d={`M ${cx} ${cy + sy * 90} L ${cx} ${cy} L ${cx + sx * 90} ${cy}`} stroke="#F2EEFF" strokeWidth={10} fill="none" strokeLinecap="round" />;
          })}
          {Array.from({ length: 41 }, (_, i) => (
            <line key={i} x1={260 + i * 35} y1={1030} x2={260 + i * 35} y2={i % 5 ? 1012 : 996} stroke="#B3A4F5" strokeWidth={3} opacity={0.6} transform={`translate(${((pan * 0.25) % 35)} 0)`} />
          ))}
          {/* lock brackets */}
          {lock > 0.01
            ? [0, 90, 180, 270].map((a) => (
                <path key={a} d={`M ${-d} ${-d + 30} L ${-d} ${-d} L ${-d + 30} ${-d}`} transform={`translate(960 540) rotate(${a})`} stroke="#B3A4F5" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={Math.min(1, lock)} />
              ))
            : null}
          <g transform="translate(110 112)">
            <circle cx={10} cy={-9} r={9} fill="#E0183C" opacity={frame % 40 < 22 ? 1 : 0.3} />
            <text x={30} y={0} fontFamily={FONT} fontWeight={900} fontSize={28} fill="#F2EEFF" letterSpacing="0.1em">
              {lock > 0.5 ? "SCOPE 1 · LOCKED" : "SCOPE 1 · SLEWING"}
            </text>
          </g>
        </svg>
        <KineticWrapper delay={L(W15.small) - 4} preset="SNAPPY_POP" style={{ left: 1130, top: 420 }} origin="0% 50%" from={{ x: -20, y: 0 }}>
          <div style={{ transform: "translateY(-50%)", fontFamily: FONT, fontWeight: 900, fontSize: 30, letterSpacing: "0.08em", color: "#FFE36A", background: "rgba(10,6,32,0.8)", padding: "8px 20px", borderRadius: 14, border: "3px solid #FFE36A" }}>
            YELLOW · SMALL
          </div>
        </KineticWrapper>
        <KineticWrapper delay={L(W15.ours) - 4} preset="HEAVY_SLAM" style={{ left: 1130, top: 640 }} origin="0% 50%">
          <div style={{ transform: "translateY(-50%)" }}>
            <Chip text="ours" size={56} color="#2A0E44" bg="#FFE36A" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
      </DepthLayer>
    </TactileStage>
  );
};
