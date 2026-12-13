/**
 * S26 · A Roll of the Dice (global 17920–18520)
 * A felt-dark table. The top three of the board stand on the left as a short list.
 *  · "It doesn't always take the top pick" → "The" is highlighted, a TOP PICK? tag wobbles.
 *  · "A setting called temperature" → a thermometer rises a little (TEMPERATURE).
 *  · "adds a small roll of the dice" → a die tumbles in, bounces, lands on 2: "Sunlight" is picked this time.
 *  · "That's why the same question can get two different answers" → two chat windows slide up with the same
 *    question and two different answers: SAME QUESTION · TWO ANSWERS.
 * Exit: whip left.
 */
import React from "react";
import { AbsoluteFill, interpolate, Easing, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, ImpactBurst, springAt, threePhaseEntry, rgba, mix, shade } from "../../../components/hybrid-kit";
import { Bokeh, Grade, Motes, SVG, FONT } from "../../only-one/props/cine";
import { AskDefs, WordBlock } from "../props/blocks";
import { PAL } from "../props/palette";
import { Pill } from "../props/ui";
import { TOP } from "./S25-Leaderboard";
import { P7, W7 } from "../cues";

const PIPS: Record<number, [number, number][]> = {
  1: [[0, 0]],
  2: [[-0.5, -0.5], [0.5, 0.5]],
  3: [[-0.5, -0.5], [0, 0], [0.5, 0.5]],
  4: [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]],
  5: [[-0.5, -0.5], [0.5, -0.5], [0, 0], [-0.5, 0.5], [0.5, 0.5]],
  6: [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0], [0.5, 0], [-0.5, 0.5], [0.5, 0.5]],
};

/** isometric die, top face value `top`, front faces `l`, `r` */
const Die: React.FC<{ s: number; top: number; l: number; r: number }> = ({ s, top, l, r }) => {
  const T = (u: number, v: number) => ({ x: (u - v) * 0.87 * s, y: (u + v) * 0.5 * s - s });
  const face = (pts: { x: number; y: number }[], fill: string) => <path d={`M ${pts.map((p) => `${p.x} ${p.y}`).join(" L ")} Z`} fill={fill} stroke={shade(PAL.white, 0.25)} strokeWidth={3} strokeLinejoin="round" />;
  const topPts = [T(-0.5, -0.5), T(0.5, -0.5), T(0.5, 0.5), T(-0.5, 0.5)];
  const lPts = [T(-0.5, 0.5), T(0.5, 0.5), { x: T(0.5, 0.5).x, y: T(0.5, 0.5).y + s }, { x: T(-0.5, 0.5).x, y: T(-0.5, 0.5).y + s }];
  const rPts = [T(0.5, 0.5), T(0.5, -0.5), { x: T(0.5, -0.5).x, y: T(0.5, -0.5).y + s }, { x: T(0.5, 0.5).x, y: T(0.5, 0.5).y + s }];
  return (
    <g>
      {face(topPts, PAL.white)}
      {face(lPts, mix(PAL.white, PAL.sky, 0.25))}
      {face(rPts, mix(PAL.white, PAL.violet, 0.35))}
      {PIPS[top].map(([u, v], i) => { const p = T(u * 0.6, v * 0.6); return <ellipse key={`t${i}`} cx={p.x} cy={p.y} rx={0.1 * s} ry={0.06 * s} fill={PAL.magenta} />; })}
      {PIPS[l].map(([u, v], i) => { const a = T(-0.5 + (u * 0.6 + 0.5), 0.5); return <ellipse key={`l${i}`} cx={a.x} cy={a.y + (v * 0.6 + 0.5) * s} rx={0.07 * s} ry={0.09 * s} fill={PAL.violet} />; })}
      {PIPS[r].map(([u, v], i) => { const a = T(0.5, 0.5 - (u * 0.6 + 0.5)); return <ellipse key={`r${i}`} cx={a.x} cy={a.y + (v * 0.6 + 0.5) * s} rx={0.07 * s} ry={0.09 * s} fill={PAL.violet} />; })}
    </g>
  );
};

export const S26Dice: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = (g: number) => g - P7.S26.offset;
  const t = frame;

  const list = threePhaseEntry({ frame, fps, delay: 0, preset: "HEAVY_SLAM", from: { x: -80, y: 0 } });
  const wob = Math.max(0, 1 - Math.abs(frame - L(W7.top)) / 30);
  const thermo = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W7.temperature) - 6));
  const heat = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W7.adds) - 4));
  const roll = interpolate(frame, [L(W7.roll) - 14, L(W7.dice) + 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.quad) });
  const landed = roll >= 0.999;
  const pick = Math.min(1, springAt(frame, fps, "SNAPPY_POP", L(W7.dice) + 18));
  const split = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W7.thats) - 6));
  const answers = (i: number) => threePhaseEntry({ frame, fps, delay: L(W7.two) - 10 + i * 8, preset: "HEAVY_SLAM", from: { x: 0, y: 80 } });

  // die path: enters from the right, three bounces, lands at (1380, 700)
  const dx = 2100 - 720 * roll;
  const bounce = Math.abs(Math.sin(roll * Math.PI * 3.2)) * 220 * (1 - roll);
  const dy = 700 - bounce;
  const spin = (1 - roll) * 900;
  const faces = landed ? { top: 2, l: 3, r: 1 } : [{ top: 5, l: 6, r: 4 }, { top: 1, l: 2, r: 3 }, { top: 4, l: 5, r: 6 }, { top: 6, l: 1, r: 2 }][Math.floor(frame / 4) % 4];

  const LIST = { x: 420, y: 330 };
  const listOut = split;

  return (
    <TactileStage mode="voidNight" baseColor={PAL.ink} palette={{ shadow: PAL.ink, accents: [PAL.magenta, PAL.yellow, PAL.sky] }} vignette={0.55} grain={0.05}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 70%, ${PAL.plum} 0%, ${PAL.night} 55%, ${PAL.ink} 100%)` }} />
      <Bokeh seed="s26b" n={24} colors={[PAL.magenta, PAL.yellow, PAL.sky]} rMin={6} rMax={20} opacity={0.26} blur={5} />
      <svg width={1920} height={1080} style={SVG}>
        <AskDefs />
        {/* table */}
        <path d="M -40 620 L 1960 620 L 1960 1120 L -40 1120 Z" fill={PAL.plum} />
        <path d="M -40 620 L 1960 620 L 1960 1120 L -40 1120 Z" fill={rgba(PAL.deep, 0.5)} />
        <path d="M -40 620 L 1960 620" stroke={PAL.magenta} strokeWidth={6} opacity={0.7} />
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${960 + (i - 4.5) * 140} 620 L ${960 + (i - 4.5) * 420} 1100`} stroke={rgba(PAL.purple, 0.35)} strokeWidth={2} />)}

        {/* the top three */}
        <g opacity={list.opacity * (1 - listOut * 0.85)} transform={`translate(${list.x - listOut * 120} ${-listOut * 40})`}>
          {TOP.slice(0, 3).map((r, i) => {
            const y = LIST.y + i * 120;
            const chosen = i === 1 ? pick : 0;
            const first = i === 0 ? wob : 0;
            return (
              <g key={r.w} transform={`translate(${LIST.x} ${y}) rotate(${first * Math.sin(t / 2) * 4})`}>
                {chosen > 0.01 ? <rect x={-190} y={-52} width={560} height={104} rx={26} fill={rgba(PAL.sky, 0.25 * chosen)} stroke={PAL.sky} strokeWidth={5} /> : null}
                <WordBlock x={0} y={0} text={r.w} color={r.c} h={74} glow={chosen + first * 0.5} />
                <rect x={130} y={-14} width={200} height={28} rx={14} fill={rgba(PAL.white, 0.1)} />
                <rect x={130} y={-14} width={200 * (r.p / 45)} height={28} rx={14} fill={r.c} />
                <text x={350} y={12} fontFamily={FONT} fontWeight={900} fontSize={30} fill={r.c}>{r.p}%</text>
              </g>
            );
          })}
        </g>

        {/* thermometer */}
        {thermo > 0.01 ? (
          <g transform={`translate(1000 ${380 + (1 - thermo) * 60}) scale(${thermo})`} opacity={thermo * (1 - listOut * 0.9)}>
            <rect x={-26} y={-230} width={52} height={260} rx={26} fill={PAL.white} stroke={PAL.violet} strokeWidth={6} />
            <circle cx={0} cy={60} r={52} fill={PAL.white} stroke={PAL.violet} strokeWidth={6} />
            <circle cx={0} cy={60} r={38} fill={mix(PAL.sky, PAL.magenta, heat)} />
            <rect x={-12} y={20 - 170 * (0.25 + 0.3 * heat)} width={24} height={170 * (0.25 + 0.3 * heat) + 20} rx={12} fill={mix(PAL.sky, PAL.magenta, heat)} />
            {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M 30 ${-180 + k * 44} L 48 ${-180 + k * 44}`} stroke={PAL.violet} strokeWidth={5} />)}
            <text x={0} y={150} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} letterSpacing={4} fill={PAL.white}>TEMPERATURE</text>
          </g>
        ) : null}

        {/* the die */}
        {roll > 0.001 ? (
          <g opacity={1 - listOut * 0.9}>
            <ellipse cx={dx} cy={720} rx={90 * (1 - bounce / 400)} ry={22 * (1 - bounce / 400)} fill={rgba(PAL.ink, 0.5)} />
            <g transform={`translate(${dx} ${dy}) rotate(${spin})`}>
              <Die s={120} {...faces} />
            </g>
          </g>
        ) : null}
        {/* the pick: arrow from the die to Sunlight */}
        {pick > 0.01 && listOut < 0.5 ? (
          <path d={`M ${dx - 110} 640 Q 1100 520 ${LIST.x + list.x + 380 + (1 - pick) * 300} ${LIST.y + 120}`} stroke={PAL.sky} strokeWidth={8} fill="none" strokeDasharray="16 12" strokeDashoffset={-t * 2} opacity={pick} />
        ) : null}

        {/* same question, two answers */}
        {split > 0.01
          ? [
              { x: 520, a: ["The sky looks blue", "because sunlight", "scatters off tiny", "air molecules…"], c: PAL.yellow },
              { x: 1400, a: ["Sunlight is made of", "every colour, but", "blue gets bounced", "around the most…"], c: PAL.sky },
            ].map((w, i) => {
              const e = answers(i);
              if (e.opacity < 0.01) return null;
              return (
                <g key={i} transform={`translate(${w.x} ${540 + e.y}) scale(${e.scale})`} opacity={e.opacity}>
                  <rect x={-380} y={-300} width={760} height={560} rx={36} fill={rgba(PAL.ink, 0.94)} stroke={w.c} strokeWidth={5} />
                  <rect x={-30} y={-260} width={380} height={64} rx={32} fill={PAL.pink} />
                  <text x={160} y={-217} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill={PAL.white}>Why is the sky blue?</text>
                  <circle cx={-330} cy={-130} r={16} fill={w.c} />
                  {w.a.map((l, k) => <text key={k} x={-300} y={-110 + k * 62} fontFamily={FONT} fontWeight={900} fontSize={42} fill={k === 0 ? w.c : PAL.white}>{l}</text>)}
                  <text x={0} y={220} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={28} letterSpacing={4} fill={w.c}>{i === 0 ? "RUN 1" : "RUN 2"}</text>
                </g>
              );
            })
          : null}
      </svg>
      {landed ? <ImpactBurst at={L(W7.dice) + 16} x={1380} y={720} color={PAL.white} radius={160} flatten={0.35} particles={12} seed="s26d" /> : null}
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        <Pill inAt={L(W7.top) - 8} outAt={L(W7.setting) - 6} x={LIST.x + 300} y={200} c={PAL.yellow} size={40}>ALWAYS THE TOP PICK? NO</Pill>
        <Pill inAt={L(W7.roll) - 4} outAt={L(W7.thats) - 8} x={1380} y={900} c={PAL.sky} size={40}>SMALL ROLL OF THE DICE</Pill>
        <Pill inAt={L(W7.different) - 6} y={1010} c={PAL.pink} size={44}>SAME QUESTION · TWO ANSWERS</Pill>
      </AbsoluteFill>
      <Motes seed="s26m" n={30} color={PAL.sky} t={t} size={2.4} opacity={0.3} />
      <Grade shadows={PAL.plum} highlights={PAL.sky} strength={0.22} />
    </TactileStage>
  );
};
