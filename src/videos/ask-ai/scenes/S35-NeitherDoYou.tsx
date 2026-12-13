/**
 * S35 · Neither Do You (global 25070–25910)
 * A glass head in profile (a generic one, not our lead), lit from inside.
 *  · "Honestly, neither do you" → NEITHER DO YOU. "You can't feel your neurons firing either" → a web of neurons
 *    inside the glass fires, sparks run along the links.
 *  · "You just get the answer" → a bubble: 95!; "and a story about where it came from" → a second bubble:
 *    "I carried the one." (STORY).
 *  · "Nobody wrote rules for grammar, or rhyme, or planning ahead" → the head slides aside, three rule books open on
 *    blank pages, each stamped NO RULES WRITTEN as its word is spoken.
 * Exit: whip left.
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, springAt, threePhaseEntry, rand, rgba, mix, shade } from "../../../components/hybrid-kit";
import { Bokeh, Grade, Motes, SVG, FONT } from "../../only-one/props/cine";
import { AskDefs } from "../props/blocks";
import { PAL, cyc } from "../props/palette";
import { Pill } from "../props/ui";
import { P7, W7 } from "../cues";

const HEAD = "M 200 720 L 200 570 C 110 520 70 420 82 320 C 100 160 236 60 386 72 C 530 84 612 196 612 300 C 612 342 600 362 624 402 C 640 430 652 452 630 470 C 610 482 600 492 604 522 C 608 560 578 584 534 584 L 484 588 L 476 720 Z";
const NEUR = Array.from({ length: 46 }, (_, i) => ({ x: rand(`n35x${i}`, 150, 560), y: rand(`n35y${i}`, 130, 520), c: cyc(i) }));
const EDGES: [number, number][] = [];
NEUR.forEach((a, i) => NEUR.forEach((b, j) => { if (j > i && Math.hypot(a.x - b.x, a.y - b.y) < 95) EDGES.push([i, j]); }));
const BOOKS = [
  { w: "GRAMMAR", at: W7.grammar, c: PAL.lime },
  { w: "RHYME", at: W7.rhyme2, c: PAL.pink },
  { w: "PLANNING AHEAD", at: W7.planning, c: PAL.sky },
];

export const S35NeitherDoYou: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = (g: number) => g - P7.S35.offset;
  const t = frame;

  const head = threePhaseEntry({ frame, fps, delay: 0, preset: "HEAVY_SLAM", from: { x: 0, y: 60 } });
  const fire = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W7.neurons) - 10));
  const b1 = threePhaseEntry({ frame, fps, delay: L(W7.justGet) - 6, preset: "SNAPPY_POP", from: { x: -30, y: 20 } });
  const b2 = threePhaseEntry({ frame, fps, delay: L(W7.story) - 8, preset: "SNAPPY_POP", from: { x: -30, y: 20 } });
  const aside = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W7.nobody) - 8));

  const HX = 640 - 300 * aside;
  const HS = 1.25 - 0.4 * aside;

  return (
    <TactileStage mode="voidNight" baseColor={PAL.ink} palette={{ shadow: PAL.ink, accents: [PAL.pink, PAL.cyan, PAL.lime] }} vignette={0.55} grain={0.05}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 35% 50%, ${PAL.plum} 0%, ${PAL.night} 55%, ${PAL.ink} 100%)` }} />
      <Bokeh seed="s35b" n={26} colors={[PAL.pink, PAL.cyan, PAL.lime]} rMin={6} rMax={20} opacity={0.26} blur={5} />
      <svg width={1920} height={1080} style={SVG}>
        <AskDefs />
        <g transform={`translate(${HX - 340 * HS} ${560 - 400 * HS + head.y}) scale(${HS})`} opacity={head.opacity * (1 - 0.3 * aside)}>
          <defs><clipPath id="s35head"><path d={HEAD} /></clipPath></defs>
          <path d={HEAD} fill={rgba(PAL.azure, 0.16)} />
          <g clipPath="url(#s35head)">
            {EDGES.map(([i, j], n) => {
              const a = NEUR[i];
              const b = NEUR[j];
              const on = fire * Math.max(0, Math.sin(t / 5 + n * 1.3));
              return <path key={n} d={`M ${a.x} ${a.y} L ${b.x} ${b.y}`} stroke={mix(PAL.violet, a.c, on)} strokeWidth={2 + 3 * on} opacity={0.35 + 0.6 * on} />;
            })}
            {EDGES.filter((_, n) => n % 3 === 0).map(([i, j], n) => {
              if (fire < 0.05) return null;
              const a = NEUR[i];
              const b = NEUR[j];
              const k = ((t * 0.05 + n * 0.37) % 1);
              return <circle key={`s${n}`} cx={a.x + (b.x - a.x) * k} cy={a.y + (b.y - a.y) * k} r={5} fill={PAL.white} opacity={fire} />;
            })}
            {NEUR.map((p, i) => {
              const on = fire * Math.max(0, Math.sin(t / 4 + i * 2.1));
              return <circle key={i} cx={p.x} cy={p.y} r={7 + 6 * on} fill={mix(PAL.violet, p.c, 0.3 + 0.7 * on)} />;
            })}
          </g>
          <path d={HEAD} fill="none" stroke={PAL.cyan} strokeWidth={6} />
          <path d={HEAD} fill="none" stroke={rgba(PAL.white, 0.4)} strokeWidth={2} transform="translate(-6 -6)" />
        </g>

        {/* bubbles */}
        {[
          { e: b1, text: "95!", c: PAL.yellow, y: 300, size: 90 },
          { e: b2, text: "I carried the one.", c: PAL.pink, y: 560, size: 56 },
        ].map((b, i) =>
          b.e.opacity > 0.01 ? (
            <g key={i} transform={`translate(${1220 - 300 * aside} ${b.y + b.e.y}) scale(${b.e.scale * (1 - 0.35 * aside)})`} opacity={b.e.opacity * (1 - 0.7 * aside)}>
              <rect x={-280} y={-90} width={560} height={180} rx={60} fill={PAL.white} stroke={b.c} strokeWidth={8} />
              <path d="M -280 40 L -350 90 L -250 70 Z" fill={PAL.white} stroke={b.c} strokeWidth={8} strokeLinejoin="round" />
              <text y={b.size * 0.36} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={b.size} fill={PAL.night}>{b.text}</text>
              {i === 1 ? (
                <g transform="translate(220 -90)">
                  <rect x={-70} y={-24} width={140} height={48} rx={24} fill={PAL.pink} />
                  <text y={10} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={26} fill={PAL.white}>STORY</text>
                </g>
              ) : i === 0 ? (
                <g transform="translate(220 -90)">
                  <rect x={-80} y={-24} width={160} height={48} rx={24} fill={PAL.yellow} />
                  <text y={10} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={26} fill={PAL.ink}>ANSWER</text>
                </g>
              ) : null}
            </g>
          ) : null,
        )}

        {/* the blank rule books */}
        {BOOKS.map((bk, i) => {
          const e = Math.min(1.08, springAt(frame, fps, "HEAVY_SLAM", L(W7.nobody) + 4 + i * 8));
          if (e < 0.01) return null;
          const st = Math.min(1.1, springAt(frame, fps, "HEAVY_SLAM", L(bk.at) - 2));
          const x = 980 + i * 330;
          return (
            <g key={bk.w} transform={`translate(${x} ${620 + (1 - Math.min(1, e)) * 300}) scale(${Math.min(1, e)})`}>
              <rect x={-150} y={-190} width={300} height={380} rx={16} fill={bk.c} />
              <rect x={-136} y={-176} width={130} height={352} rx={8} fill={PAL.white} />
              <rect x={6} y={-176} width={130} height={352} rx={8} fill={PAL.white} />
              <rect x={-4} y={-190} width={8} height={380} fill={shade(bk.c, 0.4)} />
              <text y={-216} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={i === 2 ? 30 : 38} letterSpacing={3} fill={bk.c}>{bk.w}</text>
              <text y={-150} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={20} fill={rgba(PAL.night, 0.35)}>RULES:</text>
              {st > 0.01 ? (
                <g transform={`rotate(-14) scale(${st})`}>
                  <rect x={-130} y={-40} width={260} height={80} rx={12} fill={rgba(PAL.white, 0.8)} stroke={PAL.magenta} strokeWidth={6} />
                  <text y={-4} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={28} fill={PAL.magenta}>NO RULES</text>
                  <text y={28} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={28} fill={PAL.magenta}>WRITTEN</text>
                </g>
              ) : null}
            </g>
          );
        })}
      </svg>
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        <Pill inAt={L(W7.neither) - 6} outAt={L(W7.nobody) - 10} x={640} y={110} c={PAL.cyan} size={56}>NEITHER DO YOU</Pill>
        <Pill inAt={L(W7.feel) - 4} outAt={L(W7.nobody) - 10} x={640} y={1010} c={PAL.pink} size={38}>YOU CAN'T FEEL YOUR NEURONS FIRE</Pill>
        <Pill inAt={L(W7.nobody) - 2} y={110} c={PAL.magenta} size={50}>NOBODY WROTE THE RULES</Pill>
      </AbsoluteFill>
      <Motes seed="s35m" n={30} color={PAL.pink} t={t} size={2.4} opacity={0.3} />
      <Grade shadows={PAL.plum} highlights={PAL.cyan} strength={0.22} />
    </TactileStage>
  );
};
