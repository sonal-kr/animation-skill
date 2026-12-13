/**
 * S02 · Billions in a Blink (global 536–1002)
 * Through the chat box into the machine: a real-perspective (CSS 3D) data hall, two walls of giant number
 * matrices between server-rack posts, a glowing grid floor. The question's six word blocks fly down the hall
 * ahead of us; every matrix they pass lights up and its digits churn (multiplications). "machine" → the racks wake;
 * "hundreds of billions of calculations" → the counter rolls to ≈ 300,000,000,000; "just to produce the first word"
 * → the hall ends in a ring gate and ONE yellow block, "The", slams out toward us.
 * Exit: whip right (onto the bridge of words).
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, ImpactBurst, springAt, springTrack, threePhaseEntry, rand, rgba, mix, elasticSquash } from "../../../components/hybrid-kit";
import { Grade, Motes, SVG, FONT } from "../../only-one/props/cine";
import { AskDefs, WordBlock } from "../props/blocks";
import { PAL, cyc, tones3 } from "../props/palette";
import { P1, W1 } from "../cues";

const PERSP = 1000;
const N_PAIRS = 15;
const GAP = 640;
const PANEL = { w: 600, h: 720 };
const WALL_X = 640;
const panelZ = (i: number) => -500 - i * GAP;
const END_Z = panelZ(N_PAIRS - 1) - 900;
const TOKENS = ["Why", "is", "the", "sky", "blue", "?"];

const digits = (seed: string, rows: number, cols: number, tick: number) =>
  Array.from({ length: rows }, (_, r) =>
    Array.from({ length: cols }, (_, c) => {
      const v = rand(`${seed}-${r}-${c}-${tick}`) * 2 - 1;
      return (v >= 0 ? " " : "") + v.toFixed(2);
    }).join(" "),
  );

export const S02BillionsInABlink: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = (g: number) => g - P1.S02.offset;

  // camera travel down the hall (world z offset)
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 0, sway: 0 } },
    { frame: 2, value: { z: 1500, sway: 1 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W1.hundreds) - 10, value: { z: 5200, sway: -1 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W1.just) - 10, value: { z: 9100, sway: 0 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W1.word) + 30, value: { z: 9500, sway: 0 }, preset: "TACTILE_WEIGHT" },
  ]);
  const camZ = cam.z + frame * 2.2;
  const pulseZ = -(camZ + 900); // the token train flies ~900 ahead of us
  const rollDeg = Math.sin(frame / 50) * 1.2 + cam.sway * 1.5;

  // counter
  let cnt = 0;
  for (let f = Math.max(0, L(W1.hundreds) - 4); f <= frame; f++) cnt = Math.max(cnt, springAt(f, fps, "TACTILE_WEIGHT", L(W1.hundreds) - 4));
  const roll = Math.min(1, cnt) ** 1.6;
  const value = roll >= 0.995 ? 300_000_000_000 : Math.floor(300_000_000_000 * roll + rand(`c${frame}`) * 1e8);
  const done = frame >= L(W1.calculations) + 30;
  const cntE = threePhaseEntry({ frame, fps, delay: L(W1.machine) - 6, preset: "HEAVY_SLAM", from: { x: 0, y: -60 } });
  const cntPop = threePhaseEntry({ frame, fps, delay: L(W1.calculations) + 30, preset: "SNAPPY_POP", mode: "emphasis" });

  // the gate + the first word
  const gateOpen = springAt(frame, fps, "HEAVY_SLAM", L(W1.first) - 16);
  const wordE = threePhaseEntry({ frame, fps, delay: L(W1.word) - 6, preset: "HEAVY_SLAM", from: { x: 0, y: 0 } });
  const wordFly = springAt(frame, fps, "HEAVY_SLAM", L(W1.word) - 6);
  const sq = elasticSquash(frame, fps, L(W1.word) + 8, 0.2);
  const oneE = threePhaseEntry({ frame, fps, delay: L(W1.word) + 14, preset: "SNAPPY_POP", from: { x: 0, y: 30 } });
  const tokensGone = springAt(frame, fps, "TACTILE_WEIGHT", L(W1.produce));

  const tick = Math.floor(frame / 3);

  return (
    <TactileStage mode="voidNight" baseColor={PAL.ink} palette={{ shadow: PAL.ink, accents: [PAL.cyan, PAL.pink, PAL.yellow] }} vignette={0.55} grain={0.05}>
      {/* deep end glow */}
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 46%, ${rgba(PAL.violet, 0.9)} 0%, ${rgba(PAL.blue, 0.55)} 22%, ${PAL.ink} 60%)` }} />
      <AbsoluteFill style={{ perspective: PERSP, perspectiveOrigin: "50% 46%" }}>
        <div style={{ position: "absolute", left: "50%", top: "46%", width: 0, height: 0, transformStyle: "preserve-3d", transform: `rotateZ(${rollDeg}deg) translateZ(${camZ}px)` }}>
          {/* floor grid */}
          <div style={{ position: "absolute", left: -1400, top: 0, width: 2800, height: 12000, transform: `translate3d(0px, 420px, ${-11500}px) rotateX(90deg)`, transformOrigin: "50% 0%", background: `repeating-linear-gradient(90deg, ${rgba(PAL.cyan, 0.5)} 0 3px, transparent 3px 140px), repeating-linear-gradient(0deg, ${rgba(PAL.azure, 0.45)} 0 3px, transparent 3px 160px), linear-gradient(0deg, ${PAL.night}, ${PAL.plum})` }} />
          {/* ceiling light bars */}
          {Array.from({ length: N_PAIRS + 2 }, (_, i) => {
            const z = panelZ(i) + 200;
            if (z + camZ > PERSP - 50) return null;
            return <div key={`c${i}`} style={{ position: "absolute", left: -900, top: -6, width: 1800, height: 14, borderRadius: 7, transform: `translate3d(0px, -470px, ${z}px)`, background: i % 2 ? PAL.pink : PAL.cyan, boxShadow: `0 0 40px 10px ${rgba(i % 2 ? PAL.pink : PAL.cyan, 0.6)}` }} />;
          })}
          {/* matrix panels + rack posts */}
          {Array.from({ length: N_PAIRS * 2 }, (_, k) => {
            const i = Math.floor(k / 2), side = k % 2 ? 1 : -1;
            const z = panelZ(i);
            const rel = z + camZ;
            if (rel > PERSP - 60 || rel < -9000) return null;
            const lit = Math.exp(-Math.abs(z - pulseZ) / 520) * (frame > 2 ? 1 : 0);
            const c = cyc(i * 2 + (side > 0 ? 1 : 0));
            const t = tones3(c);
            const rows = digits(`p${k}`, 11, 5, lit > 0.25 ? tick : Math.floor(tick / 6));
            return (
              <React.Fragment key={k}>
                <div style={{ position: "absolute", left: -PANEL.w / 2, top: -PANEL.h / 2, width: PANEL.w, height: PANEL.h, transform: `translate3d(${side * WALL_X}px, -20px, ${z}px) rotateY(${-side * 64}deg)`, borderRadius: 26, background: `linear-gradient(160deg, ${mix(PAL.night, c, 0.12 + 0.35 * lit)}, ${mix(PAL.ink, t.deep, 0.5)})`, border: `5px solid ${mix(t.side, "#FFFFFF", lit * 0.6)}`, boxShadow: `0 0 ${30 + 90 * lit}px ${rgba(c, 0.25 + 0.6 * lit)}, inset 0 0 40px ${rgba(c, 0.2 + 0.4 * lit)}`, padding: "26px 22px", overflow: "hidden", fontFamily: FONT, fontWeight: 900, fontSize: 31, lineHeight: "57px", color: mix(c, "#FFFFFF", lit * 0.75), letterSpacing: 2, whiteSpace: "pre", fontVariantNumeric: "tabular-nums", opacity: Math.min(1, (rel + 9000) / 2500) }}>
                  {rows.map((r, ri) => <div key={ri} style={{ opacity: 0.55 + 0.45 * (lit > 0.2 ? rand(`o${k}${ri}${tick}`) : 0.6) }}>{r}</div>)}
                  {/* bracket marks: it is a matrix */}
                  <div style={{ position: "absolute", left: 8, top: 14, bottom: 14, width: 18, borderLeft: `5px solid ${t.rim}`, borderTop: `5px solid ${t.rim}`, borderBottom: `5px solid ${t.rim}`, borderRadius: 6, opacity: 0.8 }} />
                  <div style={{ position: "absolute", right: 8, top: 14, bottom: 14, width: 18, borderRight: `5px solid ${t.rim}`, borderTop: `5px solid ${t.rim}`, borderBottom: `5px solid ${t.rim}`, borderRadius: 6, opacity: 0.8 }} />
                </div>
                {/* rack post with blinking LEDs */}
                <div style={{ position: "absolute", left: -40, top: -440, width: 80, height: 860, transform: `translate3d(${side * (WALL_X + 330)}px, 0px, ${z - GAP / 2}px) rotateY(${-side * 64}deg)`, borderRadius: 12, background: `linear-gradient(90deg, ${PAL.deep}, ${PAL.ink})`, border: `3px solid ${rgba(PAL.azure, 0.5)}` }}>
                  {Array.from({ length: 14 }, (_, j) => (
                    <div key={j} style={{ position: "absolute", left: 18 + (j % 2) * 26, top: 30 + j * 58, width: 16, height: 16, borderRadius: 8, background: [PAL.lime, PAL.pink, PAL.cyan, PAL.yellow][(j + k) % 4], opacity: rand(`led${k}${j}${Math.floor(frame / (4 + (j % 3)))}`) > 0.4 ? 1 : 0.15, boxShadow: `0 0 12px ${[PAL.lime, PAL.pink, PAL.cyan, PAL.yellow][(j + k) % 4]}` }} />
                  ))}
                </div>
              </React.Fragment>
            );
          })}
          {/* the end gate */}
          <div style={{ position: "absolute", left: -520, top: -520, width: 1040, height: 1040, borderRadius: "50%", transform: `translate3d(0px, -20px, ${END_Z}px)`, border: `40px solid ${PAL.yellow}`, boxShadow: `0 0 ${120 + 200 * gateOpen}px ${rgba(PAL.yellow, 0.5 + 0.4 * gateOpen)}, inset 0 0 160px ${rgba(PAL.pink, 0.6)}`, background: `radial-gradient(circle, ${rgba("#FFFFFF", 0.9 * gateOpen)} 0%, ${rgba(PAL.yellow, 0.6 * gateOpen)} 30%, ${rgba(PAL.violet, 0.4)} 70%)` }} />
          {/* the question's tokens, flying ahead of us */}
          {tokensGone < 0.99 ? (
            <div style={{ position: "absolute", left: 0, top: 0, transform: `translate3d(0px, 60px, ${pulseZ + 300 * tokensGone - 2400 * tokensGone}px)`, opacity: 1 - tokensGone }}>
              <svg width={1} height={1} style={SVG}>
                <AskDefs />
                {TOKENS.map((w, i) => {
                  const x = (i - 2.5) * 150;
                  const bob = Math.sin(frame / 7 + i) * 8;
                  return <WordBlock key={i} x={x} y={bob} text={w} color={cyc(i)} h={78} glow={1} />;
                })}
              </svg>
            </div>
          ) : null}
        </div>
      </AbsoluteFill>
      <Motes seed="s02m" n={70} color={PAL.sky} t={frame * 3} size={2.6} opacity={0.5} />

      {/* "The": the one word all of this produced */}
      {wordE.opacity > 0.01 ? (
        <AbsoluteFill style={{ pointerEvents: "none" }}>
          <svg width={1920} height={1080} style={SVG}>
            <AskDefs />
            <g transform={`translate(960 ${520 + (1 - Math.min(1, wordFly)) * -10}) scale(${(0.15 + 1.05 * Math.min(1.08, wordFly)) * sq.scaleX} ${(0.15 + 1.05 * Math.min(1.08, wordFly)) * sq.scaleY})`}>
              <WordBlock x={0} y={0} text="The" color={PAL.yellow} h={180} glow={1.4} />
            </g>
          </svg>
          {oneE.opacity > 0.01 ? (
            <div style={{ position: "absolute", left: 960, top: 690, transform: `translate(-50%, -50%) translate(${oneE.x}px, ${oneE.y}px) scale(${oneE.scale})`, opacity: oneE.opacity, padding: "10px 30px", borderRadius: 999, background: rgba(PAL.ink, 0.8), border: `3px solid ${PAL.yellow}`, color: PAL.yellow, fontFamily: FONT, fontWeight: 900, fontSize: 38, letterSpacing: 2, whiteSpace: "nowrap" }}>
              WORD 1 OF THE ANSWER
            </div>
          ) : null}
        </AbsoluteFill>
      ) : null}
      <ImpactBurst at={L(W1.word) + 8} x={960} y={600} color={PAL.yellow} radius={420} flatten={0.35} particles={16} seed="s02the" />

      {/* calculation counter */}
      {cntE.opacity > 0.01 ? (
        <div style={{ position: "absolute", left: 960, top: 120, transform: `translate(-50%, -50%) translate(${cntE.x}px, ${cntE.y}px) scale(${cntE.scale * (done ? cntPop.scale : 1)})`, opacity: cntE.opacity, textAlign: "center", fontFamily: FONT, fontWeight: 900, padding: "14px 44px 18px", borderRadius: 34, background: rgba(PAL.ink, 0.78), border: `4px solid ${done ? PAL.yellow : PAL.cyan}`, boxShadow: `0 0 60px ${rgba(done ? PAL.yellow : PAL.cyan, 0.45)}` }}>
          <div style={{ fontSize: 24, letterSpacing: 6, color: PAL.cyan }}>CALCULATIONS</div>
          <div style={{ fontSize: 72, color: done ? PAL.yellow : "#FFFFFF", fontVariantNumeric: "tabular-nums", letterSpacing: 2 }}>{done ? "≈ " : ""}{value.toLocaleString("en-US")}</div>
          <div style={{ fontSize: 24, letterSpacing: 3, color: PAL.pink, opacity: Math.min(1, Math.max(0, (frame - L(W1.produce)) / 10)) }}>FOR ONE WORD · UNDER A SECOND</div>
        </div>
      ) : null}
      <Grade shadows={PAL.plum} highlights={PAL.cyan} strength={0.3} />
    </TactileStage>
  );
};
