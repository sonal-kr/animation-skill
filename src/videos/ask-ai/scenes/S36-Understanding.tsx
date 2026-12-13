/**
 * S36 · Something Like Understanding (global 25880–27010)
 *  · "Engineers built a machine that guesses the next word" → one small glowing box: GUESS THE NEXT WORD.
 *  · "then fed it more text than you could read in a thousand lifetimes" → a waterfall of books pours into it;
 *    MORE TEXT THAN 1,000 LIFETIMES.
 *  · "to get good at guessing, it built something that looks a lot like understanding" → structure blooms out of the
 *    box: meaning-map neighbourhoods, attention arcs, a tower of layers; SOMETHING LIKE UNDERSTANDING.
 *  · "We still don't fully know what's in there, we're only just learning how to look" → a long pull-back: the whole
 *    bloom becomes a constellation in a dark sky, seen through the rim of a microscope lens.
 * Exit: whip left.
 */
import React from "react";
import { AbsoluteFill, interpolate, Easing, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, springAt, threePhaseEntry, rand, rgba, shade } from "../../../components/hybrid-kit";
import { Bokeh, Grade, Motes, SVG, FONT } from "../../only-one/props/cine";
import { AskDefs } from "../props/blocks";
import { PAL, cyc } from "../props/palette";
import { Pill } from "../props/ui";
import { P7, W7 } from "../cues";

const BOX = { x: 960, y: 620 };
const BOOKS = Array.from({ length: 60 }, (_, i) => ({ lane: rand(`b36l${i}`, -1, 1), off: rand(`b36o${i}`), sp: rand(`b36s${i}`, 0.8, 1.3), c: cyc(i), rot: rand(`b36r${i}`, -40, 40) }));
const HOODS = [
  { x: -420, y: -200, r: 120, c: PAL.lime },
  { x: 380, y: -240, r: 130, c: PAL.yellow },
  { x: -360, y: 200, r: 110, c: PAL.pink },
  { x: 420, y: 180, r: 120, c: PAL.purple },
  { x: 0, y: -360, r: 100, c: PAL.cyan },
];
const STARS = Array.from({ length: 260 }, (_, i) => ({ x: rand(`s36x${i}`, -2200, 2200), y: rand(`s36y${i}`, -1300, 1300), r: rand(`s36r${i}`, 1.5, 4.5), c: cyc(i) }));

export const S36Understanding: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = (g: number) => g - P7.S36.offset;
  const t = frame;

  const box = threePhaseEntry({ frame, fps, delay: L(W7.engineers) - 6, preset: "HEAVY_SLAM", from: { x: 0, y: 80 } });
  const pour = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W7.fed) - 8)) * (1 - Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W7.toGetGood) + 10)));
  const bloom = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W7.builtSomething) - 10));
  const back = interpolate(frame, [L(W7.still) - 10, L(W7.lookEnd)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const zoom = 1 - 0.62 * back;
  const rim = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W7.learning) - 8));

  return (
    <TactileStage mode="voidNight" baseColor={PAL.ink} palette={{ shadow: PAL.ink, accents: [PAL.cyan, PAL.pink, PAL.yellow] }} vignette={0.55} grain={0.05}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 55%, ${PAL.deep} 0%, ${PAL.night} 50%, ${PAL.ink} 100%)` }} />
      <Bokeh seed="s36b" n={20} colors={[PAL.cyan, PAL.pink, PAL.yellow]} rMin={6} rMax={18} opacity={0.22} blur={5} />
      <svg width={1920} height={1080} style={SVG}>
        <AskDefs />
        <g transform={`translate(${BOX.x} ${BOX.y}) scale(${zoom})`}>
          {/* the sky of lights (visible as we pull back) */}
          {STARS.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r / zoom} fill={s.c} opacity={(0.25 + 0.5 * Math.max(0, Math.sin(t / 15 + i))) * Math.min(1, back * 2 + 0.15)} />)}
          {/* bloom: neighbourhoods, arcs, a tower */}
          {bloom > 0.01 ? (
            <g opacity={bloom}>
              {[1, 2, 3].map((k) => <circle key={k} r={180 * k * bloom} fill="none" stroke={rgba(PAL.azure, 0.35 / k)} strokeWidth={3} />)}
              {HOODS.map((h, i) => (
                <g key={i} transform={`translate(${h.x * bloom} ${h.y * bloom})`}>
                  <circle r={h.r} fill={rgba(h.c, 0.16)} stroke={h.c} strokeWidth={3} />
                  {Array.from({ length: 14 }, (_, k) => <circle key={k} cx={Math.cos(k * 2.4) * h.r * 0.7 * rand(`h${i}${k}`)} cy={Math.sin(k * 2.4) * h.r * 0.7 * rand(`h${i}${k}`)} r={6} fill={h.c} />)}
                  <path d={`M 0 0 L ${-h.x * bloom} ${-h.y * bloom}`} stroke={rgba(h.c, 0.5)} strokeWidth={3} strokeDasharray="8 8" />
                </g>
              ))}
              {/* arcs */}
              {Array.from({ length: 5 }, (_, i) => (
                <path key={i} d={`M ${-250 + i * 100} 330 Q ${-250 + i * 100 + 150} ${200 - i * 10} ${-250 + i * 100 + 300} 330`} stroke={PAL.yellow} strokeWidth={4} fill="none" opacity={0.7} />
              ))}
              {/* tiny tower */}
              {Array.from({ length: 8 }, (_, i) => <path key={`t${i}`} d={`M ${560} ${360 - i * 22} l 80 -26 l 80 26 l -80 26 Z`} fill={rgba(cyc(i), 0.4)} stroke={cyc(i)} strokeWidth={2} />)}
            </g>
          ) : null}
          {/* the box */}
          {box.opacity > 0.01 ? (
            <g transform={`translate(0 ${box.y}) scale(${box.scale})`} opacity={box.opacity}>
              <rect x={-170} y={-110} width={340} height={220} rx={30} fill={PAL.night} stroke={PAL.cyan} strokeWidth={6} />
              <rect x={-170} y={-110} width={340} height={220} rx={30} fill={rgba(PAL.cyan, 0.15 + 0.25 * bloom)} />
              <text y={-40} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} letterSpacing={3} fill={PAL.cyan}>GUESS THE</text>
              <text y={0} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} letterSpacing={3} fill={PAL.cyan}>NEXT WORD</text>
              <rect x={-60} y={22} width={120} height={56} rx={14} fill={rgba(PAL.yellow, 0.15)} stroke={PAL.yellow} strokeWidth={4} strokeDasharray="10 8" />
              <text y={64} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill={PAL.yellow}>?</text>
            </g>
          ) : null}
          {/* books pouring in */}
          {pour > 0.01
            ? BOOKS.map((b, i) => {
                const k = (b.off + t * 0.009 * b.sp) % 1;
                const x = b.lane * (1 - k) * 700;
                const y = -900 + k * 800;
                if (k > 0.95) return null;
                return (
                  <g key={i} transform={`translate(${x} ${y}) rotate(${b.rot * (1 - k)})`} opacity={pour * Math.min(1, (1 - k) * 6)}>
                    <rect x={-34} y={-46} width={68} height={92} rx={6} fill={b.c} />
                    <rect x={-34} y={-46} width={12} height={92} fill={shade(b.c, 0.35)} />
                    <rect x={-14} y={-30} width={38} height={6} rx={3} fill={rgba(PAL.white, 0.8)} />
                  </g>
                );
              })
            : null}
        </g>
        {/* the lens rim we are looking through */}
        {rim > 0.01 ? (
          <g opacity={rim}>
            <circle cx={960} cy={540} r={1300 - 520 * rim} fill="none" stroke={shade(PAL.violet, 0.5)} strokeWidth={700} />
            <circle cx={960} cy={540} r={950 - 520 * rim + 0} fill="none" stroke={PAL.yellow} strokeWidth={14} />
          </g>
        ) : null}
      </svg>
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        <Pill inAt={L(W7.lifetimes) - 20} outAt={L(W7.toGetGood) - 4} y={1010} c={PAL.pink} size={40}>MORE TEXT THAN 1,000 LIFETIMES</Pill>
        <Pill inAt={L(W7.understanding) - 8} outAt={L(W7.still) - 6} y={110} c={PAL.yellow} size={46}>SOMETHING LIKE UNDERSTANDING</Pill>
        <Pill inAt={L(W7.learning) - 6} y={1010} c={PAL.purple} size={42}>WE'RE ONLY JUST LEARNING HOW TO LOOK</Pill>
      </AbsoluteFill>
      <Motes seed="s36m" n={30} color={PAL.sky} t={t} size={2.4} opacity={0.3} />
      <Grade shadows={PAL.plum} highlights={PAL.cyan} strength={0.22} />
    </TactileStage>
  );
};

