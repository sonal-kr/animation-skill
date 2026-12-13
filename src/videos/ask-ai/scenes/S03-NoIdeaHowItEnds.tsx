/**
 * S03 · No Idea How It Ends (global 962–1676)
 * Side-on tracking shot at dusk over a chasm of fog. The answer is a bridge built out of word blocks.
 * "The" (made in S02) sits alone at the cliff edge. "no idea how its answer would end" → the camera pans out over
 * the fog: no far side, only a "?" glowing deep in it. "It doesn't write sentences" → a whole-sentence slab drops
 * in and is stamped ✕, then breaks into pieces that fall into the fog. "It guesses, one small piece at a time" →
 * at the bridge's end, candidate blocks pop up with probability bars; one is picked and slams onto the bridge,
 * four times: sky · looks · blue · because. Exit: matchMorph (the last block → her laptop screen).
 */
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ImpactBurst, springAt, springTrack, threePhaseEntry, elasticSquash, breathe, rand, rgba, mix } from "../../../components/hybrid-kit";
import { FocusLayer } from "../../only-one/props/camera";
import { Grade, Motes, SVG, FONT } from "../../only-one/props/cine";
import { AskDefs, WordBlock, blockW } from "../props/blocks";
import { PAL, cyc } from "../props/palette";
import { P1, W1 } from "../cues";

const DECK = 600;
const SLAB_CX = 1060;
const BH = 96;
const EDGE = 380; // cliff edge x
const WORDS = ["The", "sky", "looks", "blue", "because"];
const COLORS = [PAL.yellow, PAL.cyan, PAL.pink, PAL.azure, PAL.lime];
const wx = (() => {
  const out: number[] = [];
  let x = EDGE - 10;
  for (const w of WORDS) {
    const ww = blockW(w, BH);
    out.push(x + ww / 2);
    x += ww + 14;
  }
  return out;
})();
const STEPS = [
  { at: W1.guesses, cands: [["sky", 0.71], ["colour", 0.12], ["blue", 0.08]] },
  { at: W1.one + 26, cands: [["looks", 0.46], ["is", 0.38], ["seems", 0.09]] },
  { at: W1.piece - 4, cands: [["blue", 0.83], ["bright", 0.06], ["clear", 0.04]] },
  { at: W1.time - 4, cands: [["because", 0.64], ["during", 0.14], ["when", 0.1]] },
] as const;
/** the camera's end framing, shared with the match-morph (last block centred, zoom Z_END) */
export const S03_END = { z: 1.5, x: wx[4], y: DECK };
export const S03_BLOCK_PATH = (() => {
  const w = blockW("because", BH) * S03_END.z, h = BH * S03_END.z, r = BH * 0.24 * S03_END.z;
  const x0 = 960 - w / 2, y0 = 540 - h / 2;
  return `M ${x0 + r} ${y0} L ${x0 + w - r} ${y0} Q ${x0 + w} ${y0} ${x0 + w} ${y0 + r} L ${x0 + w} ${y0 + h - r} Q ${x0 + w} ${y0 + h} ${x0 + w - r} ${y0 + h} L ${x0 + r} ${y0 + h} Q ${x0} ${y0 + h} ${x0} ${y0 + h - r} L ${x0} ${y0 + r} Q ${x0} ${y0} ${x0 + r} ${y0} Z`;
})();

const Cloud: React.FC<{ x: number; y: number; s: number; c: string; o: number; seed: string }> = ({ x, y, s, c, o, seed }) => (
  <g opacity={o}>
    {Array.from({ length: 7 }, (_, i) => (
      <ellipse key={i} cx={x + (i - 3) * 90 * s + rand(`${seed}x${i}`, -30, 30) * s} cy={y + rand(`${seed}y${i}`, -40, 20) * s} rx={rand(`${seed}r${i}`, 110, 190) * s} ry={rand(`${seed}q${i}`, 60, 100) * s} fill={c} />
    ))}
  </g>
);

export const S03NoIdeaHowItEnds: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = (g: number) => g - P1.S03.offset;
  const t = frame;

  // camera (carry = 1 always: the focus point sits at frame centre)
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 1.35, x: wx[0] + 60, y: DECK - 40 } },
    { frame: L(W1.when) - 20, value: { z: 1.1, x: wx[0] + 220, y: DECK - 60 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W1.no) - 6, value: { z: 0.78, x: 1500, y: DECK - 120 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W1.doesnt) - 26, value: { z: 0.72, x: 1050, y: DECK - 160 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W1.guesses) - 30, value: { z: 1.0, x: wx[1] + 120, y: DECK - 150 }, preset: "TACTILE_WEIGHT" },
    { frame: L(STEPS[1].at) - 16, value: { z: 1.0, x: wx[2] + 120, y: DECK - 150 }, preset: "TACTILE_WEIGHT" },
    { frame: L(STEPS[2].at) - 16, value: { z: 1.0, x: wx[3] + 120, y: DECK - 150 }, preset: "TACTILE_WEIGHT" },
    { frame: L(STEPS[3].at) - 16, value: { z: 1.0, x: wx[4] + 90, y: DECK - 150 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W1.timeEnd) - 4, value: { z: S03_END.z, x: S03_END.x, y: S03_END.y }, preset: "TACTILE_WEIGHT" },
  ]);
  const zoom = cam.z * (1 + 0.004 * breathe(frame, fps, 4, "s03z"));
  const focus = { x: cam.x, y: cam.y };

  // planks: "The" is there from the start; the rest land on their step
  const landAt = (i: number) => (i === 0 ? -100 : L(STEPS[i - 1].at) + 10);
  const deckEnd = WORDS.reduce((e, w, i) => (frame >= landAt(i) ? wx[i] + blockW(w, BH) / 2 : e), EDGE);

  // whole sentence slab
  const slabIn = springAt(frame, fps, "HEAVY_SLAM", L(W1.doesnt) - 8);
  const stampE = threePhaseEntry({ frame, fps, delay: L(W1.sentences) - 2, preset: "HEAVY_SLAM", mode: "appear", from: { x: 0, y: -30 } });
  const breakAt = L(W1.sentencesEnd) + 4;
  const SLAB = "The sky looks blue because sunlight scatters off tiny air…";
  const slabParts = SLAB.split(" ");

  const qGlow = 0.6 + 0.4 * Math.sin(frame / 9);

  return (
    <TactileStage mode="dayBloom" baseColor={PAL.night} palette={{ shadow: PAL.plum, accents: [PAL.yellow, PAL.pink, PAL.cyan] }} vignette={0.42} grain={0.05}>
      <DepthLayer depth="farSky">
        <FocusLayer zoom={Math.pow(zoom, 0.3)} focus={focus} carry={1} p={0.15}>
          <div style={{ position: "absolute", left: -3000, top: -700, width: 9000, height: 2500, background: `linear-gradient(180deg, ${PAL.night} 0%, ${PAL.night} 26%, ${PAL.blue} 36%, ${PAL.violet} 46%, ${PAL.magenta} 56%, ${PAL.pink} 63%, ${PAL.yellow} 72%, ${PAL.yellow} 100%)` }} />
          <svg width={1920} height={1080} style={SVG}>
            <AskDefs />
            {Array.from({ length: 90 }, (_, i) => <circle key={i} cx={rand(`st${i}`, -800, 3000)} cy={rand(`sy${i}`, -300, 300)} r={rand(`sr${i}`, 1, 3)} fill="#FFFFFF" opacity={0.4 + 0.5 * Math.abs(Math.sin(t / 30 + i))} />)}
            {/* aurora ribbons */}
            {[{ c: PAL.cyan, y: 40 }, { c: PAL.lime, y: 110 }].map((a, i) => (
              <path key={i} d={`M -800 ${a.y} C 0 ${a.y - 120 + 30 * Math.sin(t / 40 + i)}, 800 ${a.y + 140}, 1600 ${a.y - 40} S 2800 ${a.y + 60}, 3200 ${a.y}`} stroke={a.c} strokeWidth={60} fill="none" opacity={0.28} filter="url(#ab-blur30)" />
            ))}
            {/* a big ringed planet low in the sky */}
            <circle cx={2100} cy={420} r={230} fill={PAL.purple} />
            <circle cx={2060} cy={380} r={200} fill={mix(PAL.purple, PAL.pink, 0.4)} opacity={0.7} />
            <ellipse cx={2100} cy={430} rx={420} ry={70} fill="none" stroke={PAL.yellow} strokeWidth={14} opacity={0.65} transform="rotate(-12 2100 430)" />
          </svg>
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="background">
        <FocusLayer zoom={Math.pow(zoom, 0.6)} focus={focus} carry={1} p={0.45}>
          <svg width={1920} height={1080} style={SVG}>
            <AskDefs />
            {/* far floating islands */}
            {[{ x: -500, y: 300, s: 0.85 }, { x: 2600, y: 320, s: 0.75 }].map((is, i) => (
              <g key={i} transform={`translate(${is.x} ${is.y + Math.sin(t / 60 + i) * 8}) scale(${is.s})`}>
                <path d="M -200 0 L 200 0 L 120 70 L 40 160 L -10 230 L -60 150 L -140 70 Z" fill={PAL.plum} />
                <path d="M -200 0 L 200 0 L 180 14 L -180 14 Z" fill={PAL.violet} />
                <rect x={-160} y={-26} width={320} height={26} rx={10} fill={mix(PAL.violet, PAL.pink, 0.3)} />
              </g>
            ))}
            <Cloud x={600} y={760} s={1.6} c={PAL.pink} o={0.5} seed="bc1" />
            <Cloud x={2200} y={720} s={1.8} c={PAL.magenta} o={0.4} seed="bc2" />
          </svg>
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="subject">
        <FocusLayer zoom={zoom} focus={focus} carry={1} p={1}>
          {/* the fog wall: no far side; where the bridge will go, only a "?" */}
          <svg width={1920} height={1080} style={SVG}>
            <AskDefs />
            <defs>
              <linearGradient id="s03fog" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor={PAL.white} stopOpacity={0} />
                <stop offset="0.25" stopColor={mix(PAL.pink, PAL.white, 0.2)} stopOpacity={0.82} />
                <stop offset="1" stopColor={mix(PAL.violet, PAL.magenta, 0.45)} stopOpacity={0.96} />
              </linearGradient>
            </defs>
            <rect x={deckEnd + 60} y={-600} width={4000} height={2400} fill="url(#s03fog)" filter="url(#ab-blur30)" />
            {Array.from({ length: 6 }, (_, i) => (
              <Cloud key={i} x={deckEnd + 260 + i * 320 + Math.sin(t / 50 + i) * 30} y={DECK - 280 + (i % 3) * 230} s={1.1} c={i % 2 ? mix(PAL.pink, PAL.white, 0.3) : PAL.magenta} o={0.5} seed={`fg${i}`} />
            ))}
            <g transform={`translate(${deckEnd + 760} ${DECK - 200})`} opacity={0.7 + 0.3 * qGlow}>
              <circle r={230} fill={PAL.yellow} opacity={0.5} filter="url(#ab-blur30)" />
              <text x={0} y={112} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={320} fill={PAL.yellow} stroke={PAL.white} strokeWidth={6}>?</text>
            </g>
            {/* fog in the chasm under the bridge */}
            {Array.from({ length: 8 }, (_, i) => <Cloud key={`u${i}`} x={-200 + i * 420 + Math.sin(t / 70 + i) * 40} y={DECK + 330} s={1.3} c={i % 2 ? PAL.pink : PAL.purple} o={0.55} seed={`uc${i}`} />)}
          </svg>
          <svg width={1920} height={1080} style={SVG}>
            <AskDefs />
            <defs>
              <linearGradient id="s03cliff" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor={PAL.violet} />
                <stop offset="1" stopColor={PAL.night} />
              </linearGradient>
            </defs>
            {/* the cliff the question stands on */}
            <path d={`M -1400 ${DECK + 50} L ${EDGE - 20} ${DECK + 50} L ${EDGE - 60} ${DECK + 260} L ${EDGE - 140} ${DECK + 520} L ${EDGE - 260} ${DECK + 900} L -1400 ${DECK + 900} Z`} fill="url(#s03cliff)" />
            <path d={`M -1400 ${DECK + 50} L ${EDGE - 20} ${DECK + 50} L ${EDGE - 20} ${DECK + 72} L -1400 ${DECK + 72} Z`} fill={PAL.pink} />
            {Array.from({ length: 9 }, (_, i) => { const cx = -1250 + i * 170, hh = 70 + (i % 3) * 55, c = [PAL.cyan, PAL.purple, PAL.sky][i % 3]; return (<g key={i}><polygon points={`${cx - 34},${DECK + 52} ${cx - 10},${DECK + 52 - hh} ${cx + 8},${DECK + 52 - hh - 22} ${cx + 30},${DECK + 52}`} fill={mix(c, PAL.night, 0.35)} /><polygon points={`${cx - 10},${DECK + 52 - hh} ${cx + 8},${DECK + 52 - hh - 22} ${cx + 30},${DECK + 52} ${cx + 4},${DECK + 52}`} fill={c} opacity={0.85} /><circle cx={cx} cy={DECK + 52 - hh * 0.5} r={hh * 0.6} fill={c} opacity={0.18} filter="url(#ab-blur12)" /></g>); })}
            {/* glow beams under each landed plank */}
            {WORDS.map((_w, i) => frame >= landAt(i) ? (
              <rect key={`b${i}`} x={wx[i] - 14} y={DECK + 50} width={28} height={420} fill={COLORS[i]} opacity={0.22} filter="url(#ab-blur12)" />
            ) : null)}
            {/* landed planks */}
            {WORDS.map((w, i) => {
              const at = landAt(i);
              if (frame < at - 14) return null;
              const fall = i === 0 ? 1 : springAt(frame, fps, "HEAVY_SLAM", at - 12);
              const sq = elasticSquash(frame, fps, at, 0.18);
              const y = DECK - (1 - Math.min(1, fall)) * 260;
              // neighbours hop when a plank lands
              let hop = 0;
              for (let j = i + 1; j < WORDS.length; j++) {
                const tt = frame - landAt(j) - 2 - (j - i);
                if (tt > 0) hop += 10 * Math.exp(-tt / 6) * Math.max(0, Math.sin((tt / 14) * Math.PI * 2 + 0.2)) / (j - i);
              }
              const pulse = i === 0 && frame > L(W1.wrote) && frame < L(W1.no) ? 0.6 + 0.4 * Math.sin((frame - L(W1.wrote)) / 5) : 0.5;
              return <WordBlock key={i} x={wx[i]} y={y - hop} text={w} color={COLORS[i]} h={BH} glow={pulse} scaleX={sq.scaleX} scaleY={sq.scaleY} />;
            })}
            {/* candidates with probability bars */}
            {STEPS.map((st, si) => {
              const at = L(st.at);
              if (frame < at - 26 || frame > at + 40) return null;
              const baseX = wx[si + 1];
              return st.cands.map(([w, p], ci) => {
                const e = threePhaseEntry({ frame, fps, delay: at - 24 + ci * 4, preset: "SNAPPY_POP", from: { x: 0, y: 30 } });
                const chosen = ci === 0;
                const pick = springAt(frame, fps, "SNAPPY_POP", at - 4);
                const leave = chosen ? 0 : springAt(frame, fps, "SNAPPY_POP", at);
                if (chosen && frame >= at - 4) return null; // the chosen one is now the falling plank
                const cx = baseX;
                const cy = DECK - 250 - ci * 118;
                const fill = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", at - 20 + ci * 3)) * (p as number);
                return (
                  <g key={`${si}-${ci}`} opacity={e.opacity * (1 - leave)} transform={`translate(${e.x} ${e.y + leave * 40}) scale(${1 - leave * 0.3})`} style={{ transformOrigin: `${cx}px ${cy}px` }}>
                    <WordBlock x={cx} y={cy} text={w as string} color={chosen ? COLORS[si + 1] : cyc(si + ci + 3)} h={74} ghost={chosen ? 0 : 1} glow={chosen ? 0.6 + 0.6 * pick : 0} />
                    <rect x={cx + 150} y={cy - 14} width={240} height={28} rx={14} fill={rgba(PAL.ink, 0.6)} />
                    <rect x={cx + 150} y={cy - 14} width={Math.max(28, 240 * fill)} height={28} rx={14} fill={chosen ? PAL.lime : PAL.sky} />
                    <text x={cx + 404} y={cy + 12} fontFamily={FONT} fontWeight={900} fontSize={32} fill="#FFFFFF">{Math.round((p as number) * 100)}%</text>
                  </g>
                );
              });
            })}
            {/* the whole-sentence slab: rejected */}
            {slabIn > 0.001 && frame < breakAt + 70 ? (
              <g>
                {slabParts.map((w, i) => {
                  const total = slabParts.reduce((a, p) => a + blockW(p, 70) + 8, -8);
                  let xx = SLAB_CX - total / 2;
                  for (let j = 0; j < i; j++) xx += blockW(slabParts[j], 70) + 8;
                  const bt = frame - breakAt;
                  const fallY = bt > 0 ? 0.5 * 0.9 * bt * bt * rand(`sf${i}`, 0.6, 1.2) : 0;
                  const spin = bt > 0 ? bt * rand(`sp${i}`, -3, 3) : 0;
                  const y = DECK - 330 - (1 - Math.min(1.05, slabIn)) * 600 + fallY;
                  return <WordBlock key={i} x={xx + blockW(w, 70) / 2} y={y} text={w} color={PAL.purple} h={70} rot={spin} opacity={bt > 0 ? Math.max(0, 1 - bt / 60) : 1} />;
                })}
                {stampE.opacity > 0.01 && frame < breakAt + 6 ? (
                  <g transform={`translate(${SLAB_CX + stampE.x} ${DECK - 330 + stampE.y}) scale(${stampE.scale * 1.3}) rotate(-8)`} opacity={stampE.opacity}>
                    <rect x={-330} y={-70} width={660} height={140} rx={30} fill="none" stroke={PAL.magenta} strokeWidth={14} />
                    <text x={0} y={30} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={84} fill={PAL.magenta} letterSpacing={4}>✕ NO SENTENCES</text>
                  </g>
                ) : null}
              </g>
            ) : null}
          </svg>
          {WORDS.map((_, i) => (i > 0 ? <ImpactBurst key={i} at={landAt(i)} x={wx[i]} y={DECK + 50} color={COLORS[i]} radius={170} flatten={0.35} particles={10} seed={`s03l${i}`} /> : null))}
          <Motes seed="s03m" n={50} color={PAL.yellow} t={t} area={{ x: -500, y: 0, w: 3500, h: 1080 }} size={2.6} opacity={0.5} />
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="foreground">
        <FocusLayer zoom={zoom} focus={focus} carry={1} p={1.35}>
          <svg width={1920} height={1080} style={{ ...SVG, filter: "blur(10px)" }}>
            {Array.from({ length: 5 }, (_, i) => <Cloud key={i} x={-600 + i * 900 + Math.sin(t / 45 + i) * 40} y={1160} s={1.4} c={i % 2 ? PAL.pink : PAL.violet} o={0.7} seed={`ff${i}`} />)}
          </svg>
        </FocusLayer>
        <Grade shadows={PAL.plum} highlights={PAL.yellow} strength={0.28} />
      </DepthLayer>
    </TactileStage>
  );
};
