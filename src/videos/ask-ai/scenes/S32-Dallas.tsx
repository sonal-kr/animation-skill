/**
 * S32 · Two Steps Inside (global 23260–23900)
 * A wide lens view over dark water with three stepping stones.
 *  · "They found more" → THEY FOUND MORE. "Ask for the capital of the state that contains Dallas" → the question types
 *    on a card above; the Dallas stone lights.
 *  · "you can watch it think Texas" → a hop arc lands on the Texas stone (state outline); "then hop to Austin" → a
 *    second hop lands on Austin (capital star).
 *  · "Two steps. Inside." → STEP 1 / STEP 2 tags on the hops, INSIDE THE MODEL.
 * Exit: whip left.
 */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, ImpactBurst, springAt, threePhaseEntry, rgba, mix, shade } from "../../../components/hybrid-kit";
import { Bokeh, Grade, Motes, SVG, FONT } from "../../only-one/props/cine";
import { AskDefs } from "../props/blocks";
import { PAL } from "../props/palette";
import { Pill } from "../props/ui";
import { P7, W7 } from "../cues";

const LENS = { x: 960, y: 600, r: 430 };
const STONES = [
  { w: "Dallas", x: -280, y: 60, c: PAL.cyan, at: W7.dallas },
  { w: "Texas", x: 0, y: -40, c: PAL.yellow, at: W7.texas },
  { w: "Austin", x: 280, y: 60, c: PAL.pink, at: W7.austin },
];
const Q = "What is the capital of the state that contains Dallas?".split(" ");

export const S32Dallas: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = (g: number) => g - P7.S32.offset;
  const t = frame;

  const lens = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", 2));
  const card = threePhaseEntry({ frame, fps, delay: L(W7.ask) - 8, preset: "HEAVY_SLAM", from: { x: 0, y: -60 } });
  const typed = Math.floor(interpolate(frame, [L(W7.ask) - 4, L(W7.dallas) + 10], [0, Q.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const on = (i: number) => Math.min(1, springAt(frame, fps, "HEAVY_SLAM", L(STONES[i].at) - 6));
  const hop = (i: number) => Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(STONES[i + 1].at) - 22));
  const tags = Math.min(1, springAt(frame, fps, "SNAPPY_POP", L(W7.twoSteps) - 4));

  const hopPath = (a: (typeof STONES)[number], b: (typeof STONES)[number]) => `M ${a.x} ${a.y - 30} Q ${(a.x + b.x) / 2} ${Math.min(a.y, b.y) - 200} ${b.x} ${b.y - 30}`;

  return (
    <TactileStage mode="voidNight" baseColor={PAL.ink} palette={{ shadow: PAL.ink, accents: [PAL.cyan, PAL.yellow, PAL.pink] }} vignette={0.5} grain={0.05}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 55%, ${PAL.plum} 0%, ${PAL.night} 55%, ${PAL.ink} 100%)` }} />
      <Bokeh seed="s32b" n={24} colors={[PAL.purple, PAL.cyan, PAL.pink]} rMin={6} rMax={20} opacity={0.26} blur={5} />
      <svg width={1920} height={1080} style={SVG}>
        <AskDefs />
        <g transform={`translate(${LENS.x} ${LENS.y}) scale(${lens})`}>
          <circle r={LENS.r + 30} fill={shade(PAL.violet, 0.4)} />
          <circle r={LENS.r + 16} fill={PAL.yellow} />
          <circle r={LENS.r} fill={PAL.deep} />
          <defs><clipPath id="s32lens"><circle r={LENS.r} /></clipPath></defs>
          <g clipPath="url(#s32lens)">
            {/* water ripples */}
            {Array.from({ length: 14 }, (_, k) => (
              <path key={k} d={`M -460 ${-300 + k * 50} Q -230 ${-320 + k * 50 + 10 * Math.sin(t / 20 + k)} 0 ${-300 + k * 50} T 460 ${-300 + k * 50}`} stroke={rgba(PAL.azure, 0.35)} strokeWidth={3} fill="none" />
            ))}
            {STONES.map((s, i) => {
              const k = on(i);
              return (
                <g key={s.w} transform={`translate(${s.x} ${s.y})`}>
                  <ellipse cx={0} cy={30} rx={130} ry={40} fill={rgba(PAL.ink, 0.5)} />
                  <ellipse cx={0} cy={0} rx={120} ry={46} fill={mix(shade(PAL.violet, 0.3), s.c, k)} stroke={s.c} strokeWidth={4} />
                  <ellipse cx={0} cy={-8} rx={100} ry={32} fill={rgba(PAL.white, 0.12 * k)} />
                  {k > 0.01 ? <circle cx={0} cy={0} r={150 * k} fill={rgba(s.c, 0.25 * k)} filter="url(#ab-blur12)" /> : null}
                  <text y={-70} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={48} fill={mix(PAL.violet, s.c, Math.max(0.3, k))}>{s.w}</text>
                  {i === 1 && k > 0.01 ? <path d="M -30 -10 L 10 -10 L 10 -2 L 28 -2 L 30 16 L 16 24 L 4 18 L -14 2 L -30 2 Z" fill={PAL.ink} opacity={k} /> : null}
                  {i === 2 && k > 0.01 ? <text y={16} textAnchor="middle" fontSize={40} fill={PAL.ink} fontFamily={FONT} fontWeight={900}>★</text> : null}
                </g>
              );
            })}
            {[0, 1].map((i) => {
              const k = hop(i);
              if (k < 0.01) return null;
              return (
                <g key={i}>
                  <path d={hopPath(STONES[i], STONES[i + 1])} pathLength={1} strokeDasharray={`${k} 1`} stroke={STONES[i + 1].c} strokeWidth={8} fill="none" strokeLinecap="round" />
                  {tags > 0.01 ? (
                    <g transform={`translate(${(STONES[i].x + STONES[i + 1].x) / 2} ${Math.min(STONES[i].y, STONES[i + 1].y) - 150}) scale(${tags})`}>
                      <rect x={-70} y={-24} width={140} height={48} rx={24} fill={STONES[i + 1].c} />
                      <text y={10} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={26} fill={PAL.ink}>STEP {i + 1}</text>
                    </g>
                  ) : null}
                </g>
              );
            })}
          </g>
        </g>
        {/* the question card */}
        {card.opacity > 0.01 ? (
          <g transform={`translate(960 ${100 + card.y}) scale(${card.scale})`} opacity={card.opacity}>
            <rect x={-700} y={-50} width={1400} height={100} rx={50} fill={PAL.pink} />
            <text y={16} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={42} fill={PAL.white}>{Q.slice(0, typed).join(" ")}</text>
          </g>
        ) : null}
      </svg>
      {STONES.map((s) => <ImpactBurst key={s.w} at={L(s.at) + 2} x={LENS.x + s.x} y={LENS.y + s.y} color={s.c} radius={120} flatten={0.4} particles={10} seed={`s32${s.w}`} />)}
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        <Pill inAt={L(W7.found) - 8} outAt={L(W7.ask) - 10} y={100} c={PAL.purple} size={52}>THEY FOUND MORE</Pill>
        <Pill inAt={L(W7.inside2) - 6} y={1045} c={PAL.purple} size={40}>TWO STEPS · INSIDE THE MODEL</Pill>
      </AbsoluteFill>
      <Motes seed="s32m" n={30} color={PAL.cyan} t={t} size={2.4} opacity={0.3} />
      <Grade shadows={PAL.plum} highlights={PAL.cyan} strength={0.22} />
    </TactileStage>
  );
};
