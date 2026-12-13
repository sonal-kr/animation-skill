/**
 * S19 · Guess, Check, Nudge (global 12880–13740)
 * S18's world continues (wall of dials, TRAINING, the sentence with its hidden slot); the training loop plays on top.
 *  · "The cat sat on the…" → each block lights as it is read.
 *  · "Let it guess" → a guess panel: banana 31 % · roof 22 % · moon 18 % · mat 4 %; "banana" flies into the slot.
 *  · "Check the real answer" → the shutter card REAL ANSWER rises with "mat"; banana is crossed out and drops away,
 *    "mat" slides into the slot.
 *  · "Then nudge every dial, just a tiny bit" → a wave of light sweeps the wall; a lens shows one dial ticking +0.0003.
 *  · "so the right word becomes a little more likely" → mat 4 % → 7 % (+3 %).
 *  · "Now repeat that, trillions of times" → flash cards of other sentences whip through the slot, a ROUNDS counter
 *    spins into the trillions, mat climbs to 94 %.
 * Exit: whip left.
 */
import React from "react";
import { AbsoluteFill, Sequence, interpolate, Easing, useCurrentFrame, useVideoConfig } from "remotion";
import { ImpactBurst, springAt, threePhaseEntry, rgba, shade } from "../../../components/hybrid-kit";
import { SVG, FONT } from "../../only-one/props/cine";
import { AskDefs, WordBlock } from "../props/blocks";
import { PAL } from "../props/palette";
import { P5, P6, W6 } from "../cues";
import { S18Dials, SENT_LAYOUT, Dial } from "./S18-Dials";

const { xs, ws, Y, H } = SENT_LAYOUT;
const SLOT = { x: xs[5], y: Y, w: ws[5] };
const READ = [W6.the, W6.cat, W6.sat, W6.on, W6.the2];
const CANDS = [
  { w: "banana", c: PAL.yellow, p0: 31, p1: 29, p2: 2 },
  { w: "roof", c: PAL.purple, p0: 22, p1: 22, p2: 1 },
  { w: "moon", c: PAL.sky, p0: 18, p1: 18, p2: 1 },
  { w: "mat", c: PAL.lime, p0: 4, p1: 7, p2: 94 },
];
const CARDS = [
  ["The sky is", "blue"],
  ["Paris is in", "France"],
  ["Two plus two is", "four"],
  ["She sat on the river", "bank"],
  ["Rain makes the road", "wet"],
  ["The dog wagged its", "tail"],
  ["Once upon a", "time"],
  ["Ice is frozen", "water"],
];

export const S19GuessCheckNudge: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = (g: number) => g - P6.S19.offset;
  const t = frame;

  const panel = threePhaseEntry({ frame, fps, delay: L(W6.let) - 6, preset: "HEAVY_SLAM", from: { x: 60, y: 0 } });
  const fly = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W6.guess) - 2));
  const check = threePhaseEntry({ frame, fps, delay: L(W6.check) - 6, preset: "HEAVY_SLAM", from: { x: 0, y: 120 } });
  const cross = Math.min(1, springAt(frame, fps, "SNAPPY_POP", L(W6.real) - 2));
  const bananaOut = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W6.answerEnd) + 4));
  const matIn = Math.min(1, springAt(frame, fps, "HEAVY_SLAM", L(W6.answerEnd) + 10));
  const wave = interpolate(frame, [L(W6.nudge) - 6, L(W6.dial) + 16], [-0.2, 1.2], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const lens = threePhaseEntry({ frame, fps, delay: L(W6.nudge) - 8, preset: "SNAPPY_POP", from: { x: 0, y: 0 } });
  const tick = Math.min(1, springAt(frame, fps, "SNAPPY_POP", L(W6.tiny) - 2));
  const likely = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W6.right) - 4));
  const loop = interpolate(frame, [L(W6.repeat) - 4, L(W6.timesEnd) + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.quad) });
  const loopOn = frame >= L(W6.repeat) - 4;
  const bandK = Math.max(0, Math.min(1, (frame - (L(W6.repeat) - 4)) / 10));
  const pOf = (c: (typeof CANDS)[number]) => (loopOn ? c.p1 + (c.p2 - c.p1) * loop : c.p0 + (c.p1 - c.p0) * likely);
  const rounds = Math.round(Math.pow(10, 12.3 * interpolate(frame, [L(W6.repeat), L(W6.timesEnd)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })));

  return (
    <AbsoluteFill>
      <Sequence from={-P5.S18.duration} name="s18-continued">
        <S18Dials />
      </Sequence>

      {/* wave of nudges across the wall */}
      {wave > -0.2 && wave < 1.2 ? (
        <AbsoluteFill style={{ background: `linear-gradient(100deg, transparent ${wave * 100 - 14}%, ${rgba(PAL.lime, 0.0)} ${wave * 100 - 10}%, ${rgba(PAL.lime, 0.28)} ${wave * 100}%, ${rgba(PAL.lime, 0)} ${wave * 100 + 6}%, transparent ${wave * 100 + 10}%)`, mixBlendMode: "screen" }} />
      ) : null}

      <svg width={1920} height={1080} style={SVG}>
        <AskDefs />
        {/* read-along glow under each word */}
        {READ.map((g, i) => {
          const k = Math.max(0, 1 - Math.abs(frame - (L(g) + 4)) / 16);
          if (k < 0.01) return null;
          return <rect key={i} x={xs[i] - ws[i] / 2 - 10} y={Y + H / 2 + 6} width={ws[i] + 20} height={10} rx={5} fill={PAL.yellow} opacity={k} />;
        })}

        {/* REAL ANSWER card under the slot */}
        {check.opacity > 0.01 && matIn < 0.99 ? (
          <g opacity={check.opacity * (1 - matIn)} transform={`translate(${SLOT.x} ${Y + 190 + check.y}) scale(${check.scale})`}>
            <rect x={-150} y={-58} width={300} height={130} rx={24} fill={rgba(PAL.ink, 0.92)} stroke={PAL.lime} strokeWidth={5} />
            <text y={-20} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={24} letterSpacing={4} fill={PAL.lime}>REAL ANSWER</text>
            {matIn < 0.05 ? <WordBlock x={0} y={30} text="mat" color={PAL.lime} h={64} /> : null}
          </g>
        ) : null}

        {/* banana guess in the slot, crossed out, falls away */}
        {fly > 0.01 && bananaOut < 0.99 ? (
          (() => {
            const sx = xs[5] + 260;
            const sy = 470;
            const x = sx + (SLOT.x - sx) * fly;
            const y = sy + (SLOT.y - sy) * fly - Math.sin(fly * Math.PI) * 80 + bananaOut * 420;
            return (
              <g transform={`translate(${x} ${y}) rotate(${bananaOut * 40})`} opacity={1 - bananaOut}>
                <WordBlock x={0} y={0} text="banana" color={PAL.yellow} h={H} glow={0.4} />
                {cross > 0.01 ? (
                  <g opacity={cross}>
                    <path d={`M ${-90 * cross} ${-50 * cross} L ${90 * cross} ${50 * cross} M ${90 * cross} ${-50 * cross} L ${-90 * cross} ${50 * cross}`} stroke={PAL.magenta} strokeWidth={16} strokeLinecap="round" />
                  </g>
                ) : null}
              </g>
            );
          })()
        ) : null}
        {/* mat slides up into the slot */}
        {matIn > 0.01 && !loopOn ? (
          <g transform={`translate(0 ${(1 - matIn) * 190})`}>
            <WordBlock x={SLOT.x} y={Y} text="mat" color={PAL.lime} h={H} glow={0.6} />
          </g>
        ) : null}

        {/* repeat: a dark band hides the old row, flash cards whip through on it */}
        {loopOn ? <rect x={0} y={Y - 90} width={1920} height={180} fill={rgba(PAL.ink, 0.94 * bandK)} /> : null}
        {loopOn ? <rect x={0} y={Y - 92} width={1920} height={4} fill={PAL.sky} opacity={bandK} /> : null}
        {loopOn ? <rect x={0} y={Y + 88} width={1920} height={4} fill={PAL.sky} opacity={bandK} /> : null}
        {loopOn
          ? CARDS.map((c, i) => {
              const span = 7 - 4 * loop;
              const at = L(W6.repeat) - 2 + i * span + Math.floor(i / CARDS.length) * 0;
              const k = (frame - at) / (span * 2);
              if (k < 0 || k > 1) return null;
              const x = 960 + (1 - 2 * k) * 1400;
              return (
                <g key={i} transform={`translate(${x} ${Y})`} opacity={0.9}>
                  <rect x={-430} y={-62} width={860} height={124} rx={30} fill={rgba(PAL.ink, 0.92)} stroke={PAL.sky} strokeWidth={4} />
                  <text x={-80} y={16} textAnchor="end" fontFamily={FONT} fontWeight={900} fontSize={46} fill={PAL.white}>{c[0]}</text>
                  <WordBlock x={90 + c[1].length * 10} y={0} text={c[1]} color={PAL.lime} h={80} />
                </g>
              );
            })
          : null}
        {loopOn ? (
          <g opacity={bandK}>
            <WordBlock x={SLOT.x} y={Y} text="mat" color={PAL.lime} h={H} glow={0.6 + loop} />
          </g>
        ) : null}

        {/* the lens: one dial, nudged a tiny bit */}
        {lens.opacity > 0.01 ? (
          <g transform={`translate(330 400) scale(${lens.scale})`} opacity={lens.opacity}>
            <circle r={170} fill={rgba(PAL.ink, 0.9)} stroke={PAL.lime} strokeWidth={10} />
            <circle r={182} fill="none" stroke={shade(PAL.lime, 0.4)} strokeWidth={6} />
            <path d="M 120 120 L 200 200" stroke={shade(PAL.lime, 0.3)} strokeWidth={26} strokeLinecap="round" />
            <g transform="scale(2.6)">
              <Dial v={0.3} ang={40 + 6 * tick + (loopOn ? Math.sin(t * 1.7) * 18 * Math.min(1, loop * 3) : 0)} lod={1} />
            </g>
            {tick > 0.01 ? (
              <g transform={`translate(0 -136) scale(${Math.min(1.1, tick)})`}>
                <rect x={-80} y={-26} width={160} height={52} rx={26} fill={PAL.lime} />
                <text y={12} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill={PAL.ink}>+0.0003</text>
              </g>
            ) : null}
          </g>
        ) : null}

        {/* guess panel */}
        {panel.opacity > 0.01 ? (
          <g transform={`translate(${1520 + panel.x} 430) scale(${panel.scale})`} opacity={panel.opacity}>
            <rect x={-260} y={-170} width={520} height={340} rx={30} fill={rgba(PAL.ink, 0.92)} stroke={PAL.yellow} strokeWidth={5} />
            <text x={0} y={-122} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} letterSpacing={5} fill={PAL.yellow}>ITS GUESS</text>
            {CANDS.map((c, i) => {
              const p = pOf(c);
              const top = (loopOn ? c.w === "mat" : i === 0);
              const y = -70 + i * 62;
              return (
                <g key={c.w} transform={`translate(0 ${y})`}>
                  <text x={-230} y={12} fontFamily={FONT} fontWeight={900} fontSize={32} fill={top ? c.c : rgba(PAL.white, 0.85)}>{c.w}</text>
                  <rect x={-80} y={-14} width={250} height={28} rx={14} fill={rgba(PAL.white, 0.1)} />
                  <rect x={-80} y={-14} width={Math.max(8, 250 * (p / 100) * Math.min(1, panel.opacity) * (0.3 + 0.7 * Math.min(1, (frame - L(W6.let) + 6 - i * 3) / 14)))} height={28} rx={14} fill={c.c} />
                  <text x={232} y={11} textAnchor="end" fontFamily={FONT} fontWeight={900} fontSize={28} fill={top ? c.c : rgba(PAL.white, 0.75)}>{Math.round(p)}%</text>
                </g>
              );
            })}
            {likely > 0.3 && !loopOn ? (
              <g transform={`translate(${310} ${-70 + 3 * 62}) scale(${Math.min(1.1, likely)})`}>
                <rect x={-42} y={-20} width={84} height={40} rx={20} fill={PAL.lime} />
                <text y={10} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={24} fill={PAL.ink}>+3%</text>
              </g>
            ) : null}
          </g>
        ) : null}
      </svg>
      <ImpactBurst at={L(W6.guess) + 14} x={SLOT.x} y={Y} color={PAL.yellow} radius={120} flatten={0.5} particles={10} seed="s19g" />
      <ImpactBurst at={L(W6.answerEnd) + 20} x={SLOT.x} y={Y} color={PAL.lime} radius={140} flatten={0.5} particles={12} seed="s19m" />

      {/* rounds counter */}
      {loopOn ? (
        <div style={{ position: "absolute", left: 960, top: 560, transform: `translate(-50%, -50%) scale(${0.8 + 0.2 * Math.min(1, loop * 5)})`, padding: "10px 36px 12px", borderRadius: 26, background: rgba(PAL.ink, 0.92), border: `4px solid ${PAL.lime}`, boxShadow: `0 0 50px ${rgba(PAL.lime, 0.4)}`, fontFamily: FONT, fontWeight: 900, whiteSpace: "nowrap" }}>
          <span style={{ fontSize: 30, color: PAL.lime, letterSpacing: 4, marginRight: 18 }}>ROUNDS</span>
          <span style={{ fontSize: 56, color: PAL.white, fontVariantNumeric: "tabular-nums" }}>{rounds.toLocaleString("en-US")}{frame > L(W6.times) ? "+" : ""}</span>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
