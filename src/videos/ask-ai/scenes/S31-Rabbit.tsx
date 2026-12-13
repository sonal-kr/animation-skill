/**
 * S31 · The Rabbit (global 21434–23290)
 * The microscope from S05 is rebuilt part by part over the glass block of numbers; a round lens view opens on the
 * right showing "ideas" inside the model as glowing labelled nodes; a poem card runs along the bottom.
 *  · "Then, in 2025, researchers … built a kind of microscope for their AI" → 2025, the microscope slams together;
 *    STEP 7 · STATION 7 OF 7 · THE MICROSCOPE.
 *  · "It shows which ideas light up inside while it works" → the lens opens, nodes flicker.
 *  · "They asked it to finish a rhyme" → the poem card: line 1 types "He saw a carrot and had to grab it,".
 *  · "before it wrote a single word of the next line" → line 2 is empty, caret blinking, 0 WORDS WRITTEN.
 *  · "rabbit was already lit up inside" → the rabbit node flares: PLANNED AHEAD.
 *  · "It picked the ending first, then wrote a line to land there" → a ghost "rabbit" waits at the end of line 2,
 *    the line types toward it: "His hunger was like a starving rabbit".
 *  · "When the researchers switched rabbit off" → a toggle beside the node flips OFF, the node goes dark;
 *    "it wrote a new line ending in habit" → habit lights, line 2 rewrites: "His hunger was a powerful habit".
 * Exit: whip left.
 */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, ImpactBurst, springAt, threePhaseEntry, rand, rgba, mix, shade } from "../../../components/hybrid-kit";
import { Bokeh, Grade, Motes, SVG, FONT } from "../../only-one/props/cine";
import { AskDefs } from "../props/blocks";
import { AIBlock, Microscope } from "../props/microscope";
import { PAL } from "../props/palette";
import { ChapterCard, Pill, Cross } from "../props/ui";
import { P7, W7 } from "../cues";

const MS = { x: 150, y: 1010, s: 0.62 };
const LENS = { x: 1280, y: 360, r: 280 };
const NODES = [
  { w: "rabbit", x: 70, y: -20, c: PAL.pink, big: true },
  { w: "habit", x: -150, y: 120, c: PAL.lime, big: true },
  { w: "carrot", x: -170, y: -150, c: PAL.yellow },
  { w: "grab", x: 150, y: -170, c: PAL.cyan },
  { w: "hungry", x: 200, y: 110, c: PAL.purple },
  { w: "rhyme", x: -40, y: -230, c: PAL.sky },
  { w: "eat", x: 30, y: 200, c: PAL.magenta },
  { w: "ears", x: 240, y: -40, c: PAL.pink },
  { w: "jump", x: -250, y: 10, c: PAL.azure },
];
const LINE1 = "He saw a carrot and had to grab it,".split(" ");
const LINE2A = "His hunger was like a starving".split(" ");
const LINE2B = "His hunger was a powerful".split(" ");

export const S31Rabbit: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = (g: number) => g - P7.S31.offset;
  const t = frame;

  const parts = [0, 1, 2, 3, 4, 5].map((i) => springAt(frame, fps, "HEAVY_SLAM", L(W7.researchers) - 10 + i * 7));
  const blockIn = threePhaseEntry({ frame, fps, delay: L(W7.then3) - 4, preset: "HEAVY_SLAM", from: { x: 0, y: 60 } });
  const lens = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W7.shows) - 8));
  const card = threePhaseEntry({ frame, fps, delay: L(W7.asked) - 8, preset: "HEAVY_SLAM", from: { x: 0, y: 120 } });
  const l1 = Math.floor(interpolate(frame, [L(W7.firstLine) - 8, L(W7.grab) + 26], [0, LINE1.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const rabbitFlare = Math.min(1, springAt(frame, fps, "HEAVY_SLAM", L(W7.rabbit) - 6));
  const ghost = Math.min(1, springAt(frame, fps, "SNAPPY_POP", L(W7.picked) - 4));
  const l2a = Math.floor(interpolate(frame, [L(W7.wroteLine) - 6, L(W7.there) + 6], [0, LINE2A.length + 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const sw = Math.min(1, springAt(frame, fps, "SNAPPY_POP", L(W7.rabbitOff) - 2));
  const swIn = Math.min(1, springAt(frame, fps, "SNAPPY_POP", L(W7.switched) - 8));
  const off = frame >= L(W7.rabbitOff) + 2;
  const l2b = Math.floor(interpolate(frame, [L(W7.newLine) - 8, L(W7.habit) + 4], [0, LINE2B.length + 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const habitOn = Math.min(1, springAt(frame, fps, "HEAVY_SLAM", L(W7.habit) - 14));
  const cam = interpolate(frame, [L(W7.asked), L(W7.rabbit)], [1, 1.04], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const nodeGlow = (n: (typeof NODES)[number], i: number) => {
    const base = 0.25 + 0.35 * Math.max(0, Math.sin(t / (6 + i) + i * 2));
    if (n.w === "rabbit") return off ? 0.08 : Math.max(base * (1 - rabbitFlare), rabbitFlare);
    if (n.w === "habit") return Math.max(base * 0.6, habitOn);
    if (n.w === "carrot" || n.w === "grab") return Math.max(base, frame > L(W7.grab) - 10 && frame < L(W7.rabbit) ? 0.8 : 0);
    return base;
  };

  const showLine2: string[] = off ? LINE2B.slice(0, l2b) : LINE2A.slice(0, l2a);
  const endWord = off ? (l2b > LINE2B.length ? "habit" : "") : l2a > LINE2A.length ? "rabbit" : "";

  return (
    <TactileStage mode="labViolet" baseColor={PAL.night} palette={{ shadow: PAL.ink, accents: [PAL.purple, PAL.pink, PAL.lime] }} vignette={0.55} grain={0.05}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 30% 60%, ${PAL.plum} 0%, ${PAL.night} 55%, ${PAL.ink} 100%)` }} />
      <Bokeh seed="s31b" n={24} colors={[PAL.purple, PAL.pink, PAL.lime]} rMin={6} rMax={20} opacity={0.26} blur={5} />
      <AbsoluteFill style={{ transform: `scale(${cam})`, transformOrigin: "60% 50%" }}>
        <svg width={1920} height={1080} style={SVG}>
          <AskDefs />
          <rect x={-40} y={1010} width={2000} height={80} fill={shade(PAL.violet, 0.4)} />
          {/* microscope (back parts), the block, front parts */}
          <Microscope x={MS.x} y={MS.y} s={MS.s} parts={parts.slice(0, 3).concat([0, 0, 0])} lensGlow={lens} knob={t * 0.5} />
          {blockIn.opacity > 0.01 ? <g opacity={blockIn.opacity} transform={`translate(0 ${blockIn.y})`}><AIBlock cx={MS.x + 90 * MS.s + 60} cy={MS.y - 160 * MS.s - 110} s={70} tick={t / 8} open={lens} glow={0.6 + 0.4 * lens} /></g> : null}
          <Microscope x={MS.x} y={MS.y} s={MS.s} parts={[0, 0, 0].concat(parts.slice(3))} lensGlow={lens} knob={t * 0.5} />

          {/* light cone from the eyepiece into the lens view */}
          {lens > 0.01 ? (
            <path d={`M ${MS.x + 140 * MS.s} ${MS.y - 1200 * MS.s} L ${LENS.x - LENS.r * 0.5} ${LENS.y - LENS.r * 0.86} L ${LENS.x - LENS.r * 0.5} ${LENS.y + LENS.r * 0.86} Z`} fill={rgba(PAL.purple, 0.12 * lens)} />
          ) : null}
          {/* lens view */}
          {lens > 0.01 ? (
            <g transform={`translate(${LENS.x} ${LENS.y}) scale(${lens})`}>
              <circle r={LENS.r + 26} fill={shade(PAL.violet, 0.4)} />
              <circle r={LENS.r + 14} fill={PAL.yellow} />
              <circle r={LENS.r} fill={PAL.ink} />
              <defs><clipPath id="s31lens"><circle r={LENS.r} /></clipPath></defs>
              <g clipPath="url(#s31lens)">
                {/* faint wiring */}
                {NODES.map((a, i) => NODES.slice(i + 1).map((b, j) => (Math.hypot(a.x - b.x, a.y - b.y) < 260 ? <path key={`${i}-${j}`} d={`M ${a.x} ${a.y} L ${b.x} ${b.y}`} stroke={rgba(PAL.violet, 0.6)} strokeWidth={2} /> : null)))}
                {Array.from({ length: 60 }, (_, k) => <circle key={k} cx={rand(`s31d${k}`, -300, 300)} cy={rand(`s31e${k}`, -300, 300)} r={3} fill={PAL.purple} opacity={0.2 + 0.4 * Math.max(0, Math.sin(t / 7 + k))} />)}
                {NODES.map((n, i) => {
                  const gl = nodeGlow(n, i);
                  const big = n.w === "rabbit" ? rabbitFlare * (off ? 0 : 1) : n.w === "habit" ? habitOn : 0;
                  return (
                    <g key={n.w} transform={`translate(${n.x} ${n.y})`}>
                      <circle r={40 + 50 * big} fill={rgba(n.c, 0.4 * gl)} filter="url(#ab-blur12)" />
                      <circle r={18 + 10 * big} fill={mix(PAL.night, n.c, gl)} stroke={n.c} strokeWidth={3} />
                      <text y={-30 - 10 * big} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={24 + 14 * big} fill={mix(PAL.violet, n.c, Math.min(1, gl + 0.2))}>{n.w}</text>
                      {n.w === "rabbit" && off ? <Cross x={0} y={0} s={1} c={PAL.magenta} /> : null}
                    </g>
                  );
                })}
              </g>
              {/* the switch */}
              {swIn > 0.01 ? (
                <g transform={`translate(${NODES[0].x} ${NODES[0].y + 80}) scale(${swIn * 0.85})`}>
                  <rect x={-56} y={-28} width={112} height={56} rx={28} fill={sw > 0.5 ? shade(PAL.magenta, 0.3) : PAL.lime} stroke={PAL.white} strokeWidth={4} />
                  <circle cx={sw > 0.5 ? -28 : 28} cy={0} r={22} fill={PAL.white} />
                  <text y={60} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={24} fill={sw > 0.5 ? PAL.magenta : PAL.lime}>{sw > 0.5 ? "OFF" : "ON"}</text>
                </g>
              ) : null}
            </g>
          ) : null}

          {/* poem card */}
          {card.opacity > 0.01 ? (
            <g transform={`translate(1170 ${900 + card.y}) scale(${card.scale})`} opacity={card.opacity}>
              <rect x={-640} y={-120} width={1280} height={240} rx={30} fill={PAL.white} stroke={PAL.purple} strokeWidth={6} />
              <text x={-600} y={-40} fontFamily={FONT} fontWeight={900} fontSize={46} fill={PAL.night}>{LINE1.slice(0, l1).join(" ")}</text>
              <text x={-600} y={60} fontFamily={FONT} fontWeight={900} fontSize={46} fill={PAL.violet}>
                {showLine2.join(" ")}
                {endWord ? <tspan fill={endWord === "rabbit" ? PAL.pink : shade(PAL.lime, 0.35)}>{" " + endWord}</tspan> : null}
              </text>
              {showLine2.length === 0 && !endWord ? <rect x={-600} y={22} width={6} height={50} fill={PAL.purple} opacity={Math.floor(t / 15) % 2 ? 0.2 : 1} /> : null}
              {ghost > 0.01 && !off && !endWord ? (
                <g transform={`translate(420 44) scale(${ghost})`}>
                  <rect x={-90} y={-40} width={180} height={64} rx={16} fill={rgba(PAL.pink, 0.12)} stroke={PAL.pink} strokeWidth={4} strokeDasharray="10 8" />
                  <text y={6} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill={PAL.pink} opacity={0.7}>rabbit</text>
                </g>
              ) : null}
              <path d="M -600 86 L 600 86" stroke={rgba(PAL.violet, 0.25)} strokeWidth={3} />
            </g>
          ) : null}
          {/* arrow from the rabbit node to the end of line 2 */}
          {ghost > 0.01 && !off && lens > 0.5 ? (
            <path d={`M ${LENS.x + NODES[0].x} ${LENS.y + NODES[0].y + 30} C ${LENS.x + 200} 720, 1700 760, 1590 ${900 + 10}`} stroke={PAL.pink} strokeWidth={6} fill="none" strokeDasharray="14 10" strokeDashoffset={-t * 2} opacity={ghost * (endWord ? 0.3 : 1)} />
          ) : null}
        </svg>
      </AbsoluteFill>
      <ImpactBurst at={L(W7.rabbit) - 2} x={LENS.x + NODES[0].x} y={LENS.y + NODES[0].y} color={PAL.pink} radius={140} flatten={0.8} particles={12} seed="s31r" />
      <ImpactBurst at={L(W7.habit) - 8} x={LENS.x + NODES[1].x} y={LENS.y + NODES[1].y} color={PAL.lime} radius={140} flatten={0.8} particles={12} seed="s31h" />
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        <Pill inAt={L(W7.then3) - 4} outAt={L(W7.microscope) - 12} x={760} y={140} c={PAL.purple} size={60}>2025</Pill>
        <ChapterCard stepAt={L(W7.microscope) - 8} titleAt={L(W7.microscope) - 2} outAt={L(W7.shows) - 12} step="STEP 7 · STATION 7 OF 7" title="THE MICROSCOPE" c={PAL.purple} y={340} />
        <Pill inAt={L(W7.shows) - 4} outAt={L(W7.asked) - 10} x={LENS.x} y={LENS.y + LENS.r + 64} c={PAL.purple} size={36}>IDEAS LIGHTING UP INSIDE</Pill>
        <Pill inAt={L(W7.before) - 4} outAt={L(W7.rabbit) - 8} x={LENS.x} y={LENS.y + LENS.r + 64} c={PAL.sky} size={36}>LINE 2: 0 WORDS WRITTEN</Pill>
        <Pill inAt={L(W7.rabbit) + 4} outAt={L(W7.switched) - 10} x={LENS.x} y={LENS.y + LENS.r + 64} c={PAL.pink} size={40}>PLANNED AHEAD: rabbit</Pill>
        <Pill inAt={L(W7.newLine) - 4} x={LENS.x} y={LENS.y + LENS.r + 64} c={PAL.lime} size={40}>NEW PLAN: habit</Pill>
      </AbsoluteFill>
      <Motes seed="s31m" n={36} color={PAL.purple} t={t} size={2.4} opacity={0.3} />
      <Grade shadows={PAL.plum} highlights={PAL.purple} strength={0.24} />
    </TactileStage>
  );
};
