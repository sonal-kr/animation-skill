/**
 * S23 · Finishing School (global 15770–16360)
 * A judging stage under two spotlights. Two answers to "Why is the sky blue?" stand on easels: a messy internet-style
 * ramble (caps, "lol", "!!!", tilted scrawl) and a tidy, polite answer.
 *  · "Last comes finishing school" → title chip. "People rate its answers" → score paddles pop up in front of
 *    each answer (2 · 3 · 1 vs 9 · 8 · 9).
 *  · "and it gets nudged again" → a strip of dials under the stage ticks; "toward being helpful and polite" → a big
 *    slider RAMBLING ↔ HELPFUL · POLITE slides right, tags pop.
 *  · "instead of rambling like the internet" → the messy card crumples and drops; the tidy card steps forward.
 * Exit: whip left (into her room).
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, ImpactBurst, springAt, threePhaseEntry, rgba, mix, shade } from "../../../components/hybrid-kit";
import { Bokeh, Grade, Motes, Shaft, SVG, FONT } from "../../only-one/props/cine";
import { AskDefs } from "../props/blocks";
import { PAL } from "../props/palette";
import { Pill } from "../props/ui";
import { Dial } from "./S18-Dials";
import { P7, W7 } from "../cues";

const MESSY = ["ok so LOL the sky", "is blue bc like...", "SCIENCE!!! idk tbh", "my cousin said its", "the ocean?? anyway", "first!!1"];
const TIDY = ["The sky looks blue", "because sunlight", "scatters off tiny", "air molecules, and", "blue light scatters", "the most. Hope that helps!"];

export const S23FinishingSchool: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = (g: number) => g - P7.S23.offset;
  const t = frame;

  const cards = threePhaseEntry({ frame, fps, delay: 4, preset: "HEAVY_SLAM", from: { x: 0, y: 80 } });
  const paddle = (i: number) => springAt(frame, fps, "HEAVY_SLAM", L(W7.rate) - 6 + i * 5);
  const nudge = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W7.nudged) - 6));
  const slide = Math.min(1.05, springAt(frame, fps, "TACTILE_WEIGHT", L(W7.toward) - 4));
  const crumple = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W7.rambling) - 6));
  const forward = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W7.internet) - 10));

  const card = (x: number, y: number, lines: string[], messy: boolean, k: number) => {
    const w = 560;
    const h = 380;
    return (
      <g transform={`translate(${x} ${y}) rotate(${messy ? -4 + crumple * 30 : 0}) scale(${messy ? 1 - 0.6 * crumple : 1 + 0.18 * forward})`} opacity={messy ? 1 - crumple * 0.9 : 1}>
        <rect x={-w / 2 + 14} y={-h / 2 + 18} width={w} height={h} rx={26} fill={rgba(PAL.ink, 0.6)} />
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} fill={messy ? mix(PAL.white, PAL.pink, 0.12) : PAL.white} stroke={messy ? PAL.magenta : PAL.lime} strokeWidth={6} />
        <rect x={-w / 2} y={-h / 2} width={w} height={56} rx={26} fill={messy ? PAL.magenta : PAL.lime} />
        <text x={0} y={-h / 2 + 38} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={26} letterSpacing={4} fill={messy ? PAL.white : PAL.ink}>{messy ? "RAW · FROM THE INTERNET" : "AFTER FINISHING SCHOOL"}</text>
        {lines.map((l, i) => (
          <text key={i} x={-w / 2 + 34 + (messy ? (i % 2) * 18 : 0)} y={-h / 2 + 104 + i * 46} fontFamily={FONT} fontWeight={messy ? 800 : 900} fontSize={messy ? 30 + (i % 3) * 3 : 32} fill={messy ? [PAL.magenta, PAL.violet, PAL.purple][i % 3] : PAL.night} transform={messy ? `rotate(${(i % 2 ? 2 : -2)} ${-w / 2 + 34} ${-h / 2 + 104 + i * 46})` : undefined} opacity={Math.min(1, k * 6 - i * 0.6)}>
            {l}
          </text>
        ))}
      </g>
    );
  };

  const L1 = { x: 560, y: 440 };
  const R1 = { x: 1360, y: 440 };
  const scores = [[2, 3, 1], [9, 8, 9]];

  return (
    <TactileStage mode="labViolet" baseColor={PAL.night} palette={{ shadow: PAL.ink, accents: [PAL.lime, PAL.pink, PAL.yellow] }} vignette={0.55} grain={0.05}>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, ${PAL.ink} 0%, ${PAL.plum} 60%, ${PAL.deep} 100%)` }} />
      <Bokeh seed="s23b" n={24} colors={[PAL.pink, PAL.lime, PAL.yellow]} rMin={8} rMax={22} opacity={0.26} blur={5} />
      <svg width={1920} height={1080} style={SVG}>
        <AskDefs />
        {/* curtain folds */}
        {Array.from({ length: 16 }, (_, i) => (
          <rect key={i} x={i * 124 - 10} y={-20} width={70} height={760} rx={35} fill={rgba(PAL.violet, 0.22 + 0.1 * (i % 2))} />
        ))}
        <Shaft id="s23a" x1={560} y1={-40} x2={560} y2={760} w1={80} w2={700} color={PAL.pink} opacity={0.2} />
        <Shaft id="s23b" x1={1360} y1={-40} x2={1360} y2={760} w1={80} w2={700} color={PAL.lime} opacity={0.22} />
        {/* stage */}
        <rect x={-40} y={720} width={2000} height={400} fill={shade(PAL.violet, 0.35)} />
        <rect x={-40} y={716} width={2000} height={10} fill={PAL.yellow} opacity={0.8} />
        {[560, 1360].map((x) => <ellipse key={x} cx={x} cy={740} rx={360} ry={40} fill={rgba(x < 900 ? PAL.pink : PAL.lime, 0.25)} />)}
        {/* easel legs */}
        {[560, 1360].map((x) => <path key={x} d={`M ${x - 160} 740 L ${x - 60} 600 M ${x + 160} 740 L ${x + 60} 600`} stroke={shade(PAL.violet, 0.5)} strokeWidth={14} strokeLinecap="round" />)}

        <g opacity={cards.opacity} transform={`translate(0 ${cards.y})`}>
          {card(L1.x, L1.y, MESSY, true, cards.opacity)}
          {card(R1.x - 200 * forward * 0, R1.y, TIDY, false, cards.opacity)}
        </g>

        {/* score paddles */}
        {[0, 1].map((side) =>
          [0, 1, 2].map((i) => {
            const k = Math.min(1.08, paddle(side * 3 + i));
            if (k < 0.01) return null;
            const x = (side ? R1.x : L1.x) - 170 + i * 170;
            const y = 1080 - 260 * k;
            const good = side === 1;
            const c = good ? PAL.lime : PAL.magenta;
            return (
              <g key={`${side}${i}`} transform={`translate(${x} ${y}) rotate(${(i - 1) * 5})`} opacity={side === 0 ? 1 - crumple * 0.8 : 1}>
                <rect x={-8} y={40} width={16} height={260} rx={8} fill={shade(PAL.violet, 0.4)} />
                <circle r={62} fill={PAL.white} stroke={c} strokeWidth={10} />
                <text y={26} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={72} fill={c}>{scores[side][i]}</text>
              </g>
            );
          }),
        )}

        {/* nudged: a strip of dials + the slider */}
        {nudge > 0.01 ? (
          <g opacity={nudge} transform={`translate(0 ${(1 - nudge) * 60})`}>
            <rect x={460} y={60} width={1000} height={130} rx={30} fill={rgba(PAL.ink, 0.88)} stroke={PAL.yellow} strokeWidth={4} />
            <text x={960} y={102} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={26} letterSpacing={4} fill={PAL.yellow}>NUDGED AGAIN</text>
            <rect x={540} y={138} width={840} height={16} rx={8} fill={rgba(PAL.white, 0.15)} />
            <rect x={540} y={138} width={840 * (0.15 + 0.75 * Math.max(0, slide))} height={16} rx={8} fill={mix(PAL.magenta, PAL.lime, Math.max(0, Math.min(1, slide)))} />
            <circle cx={540 + 840 * (0.15 + 0.75 * Math.max(0, slide))} cy={146} r={22} fill={PAL.white} stroke={mix(PAL.magenta, PAL.lime, Math.max(0, Math.min(1, slide)))} strokeWidth={6} />
            <text x={530} y={180} textAnchor="start" fontFamily={FONT} fontWeight={900} fontSize={22} fill={PAL.magenta}>RAMBLING</text>
            <text x={1390} y={180} textAnchor="end" fontFamily={FONT} fontWeight={900} fontSize={22} fill={PAL.lime}>HELPFUL · POLITE</text>
            {Array.from({ length: 8 }, (_, i) => (
              <g key={i} transform={`translate(${520 + i * 125} 235) scale(0.5)`}>
                <Dial v={0.2 + i * 0.05} ang={-30 + i * 8 + 25 * Math.min(1, slide) + Math.sin(t / 4 + i) * 3 * (1 - Math.min(1, slide))} lod={1} />
              </g>
            ))}
          </g>
        ) : null}
      </svg>
      <ImpactBurst at={L(W7.rambling) + 10} x={L1.x} y={L1.y + 120} color={PAL.magenta} radius={140} flatten={0.6} particles={10} seed="s23c" />
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        <Pill inAt={L(W7.finishing) - 6} outAt={L(W7.nudged) - 10} y={150} c={PAL.yellow} size={48}>LAST: FINISHING SCHOOL</Pill>
        <Pill inAt={L(W7.helpful) - 2} x={1360} y={690} c={PAL.lime} solid size={32}>HELPFUL</Pill>
        <Pill inAt={L(W7.polite) - 2} x={1560} y={690} c={PAL.sky} solid size={32}>POLITE</Pill>
      </AbsoluteFill>
      <Motes seed="s23m" n={36} color={PAL.yellow} t={t} size={2.4} opacity={0.3} />
      <Grade shadows={PAL.plum} highlights={PAL.lime} strength={0.22} />
    </TactileStage>
  );
};
