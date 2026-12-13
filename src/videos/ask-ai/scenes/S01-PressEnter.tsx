/**
 * S01 · Press Enter (global 0–580)
 * Night desk, macro on a backlit keyboard in the palette gradient. "You type a question" → keys ripple awake;
 * "Why is the sky blue?" → each letter's key presses as it types into the chat box; "enter" → the Enter key
 * slams, the whole board hops in a ripple, the question flies up into a bubble; "less than a second" → a stopwatch
 * chip runs; "words start appearing" → the answer pops in word by word. The first answer word "The" is lit
 * yellow and carried to frame centre for the zDive into the machine ("In that blink…").
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ImpactBurst, springAt, springTrack, threePhaseEntry, breathe, rgba } from "../../../components/hybrid-kit";
import { FocusLayer } from "../../only-one/props/camera";
import { Bokeh, Grade, Motes, SVG, FONT } from "../../only-one/props/cine";
import { Keyboard, Monitor, SCREEN, keyAt, KEYS } from "../props/desk";
import { AskDefs, Caret } from "../props/blocks";
import { PAL } from "../props/palette";
import { P1, W1 } from "../cues";

export const QUESTION = "Why is the sky blue?";
const TYPE0 = W1.why - 4;
const CH_F = 4.3;
const charAt = (i: number) => Math.round(TYPE0 + i * CH_F);
export const ANSWER = ["The", "sky", "looks", "blue", "because", "sunlight", "scatters", "off", "tiny", "air"];
const ANS_F = 7;
const ANS = { x: 560, y: 300, fs: 40 };
/** x of each answer word (single line, Nunito 900 width estimate) */
const ansX = (() => {
  const out: number[] = [];
  let x = ANS.x;
  for (const w of ANSWER) {
    out.push(x);
    x += w.length * ANS.fs * 0.56 + ANS.fs * 0.34;
  }
  return out;
})();
/** the lit first word, world coords (the zDive target) */
export const S01_THE = { x: ANS.x + 3 * ANS.fs * 0.28, y: ANS.y - ANS.fs * 0.32 };

const INPUT = { x: SCREEN.x + 40, y: SCREEN.y + SCREEN.h - 80, w: SCREEN.w - 80, h: 64 };

export const S01PressEnter: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = (g: number) => g - P1.S01.offset;
  const enterAt = L(W1.enter) - 2;

  // typing
  const typed = QUESTION.split("").filter((_, i) => frame >= charAt(i)).length;
  const presses = QUESTION.split("").map((ch, i) => ({ id: ch === " " ? " " : ch.toUpperCase(), at: charAt(i) }));
  presses.push({ id: "SHIFT", at: charAt(0) - 1 });
  // a wake-up shimmer over the keys on "You type a question"
  const wake = KEYS.map((k, i) => ({ id: k.id, at: 6 + Math.round((k.x - 300) / 40) + (i % 3) }));
  const allPresses = [...presses, ...wake.filter((_, i) => i % 2 === 0)];

  // question flies from the input field up into a bubble
  const fly = springAt(frame, fps, "HEAVY_SLAM", enterAt + 2);
  const sent = frame >= enterAt + 2;
  const bubbleE = threePhaseEntry({ frame, fps, delay: enterAt + 2, preset: "HEAVY_SLAM", from: { x: -40, y: 330 } });

  // stopwatch
  const swE = threePhaseEntry({ frame, fps, delay: L(W1.less) - 6, preset: "SNAPPY_POP", from: { x: 30, y: 0 } });
  const stopAt = L(W1.words);
  const secs = frame < L(W1.less) ? 0 : (Math.min(frame, stopAt) - L(W1.less)) / ((stopAt - L(W1.less)) / 0.42);
  const swDone = springAt(frame, fps, "SNAPPY_POP", stopAt);

  // answer words
  const freezeAt = L(W1.inThat) - 14;
  const shownF = Math.min(frame, freezeAt);
  const typingDots = frame >= enterAt + 20 && frame < L(W1.words);

  // camera
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 1.85, fx: 960, fy: 880, c: 0 } },
    { frame: TYPE0 - 26, value: { z: 1.38, fx: 960, fy: 690, c: 0 }, preset: "TACTILE_WEIGHT" },
    { frame: enterAt + 6, value: { z: 1.0, fx: 960, fy: 520, c: 0 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W1.words) - 20, value: { z: 1.22, fx: 900, fy: 320, c: 0.2 }, preset: "TACTILE_WEIGHT" },
    { frame: freezeAt - 4, value: { z: 2.6, fx: S01_THE.x, fy: S01_THE.y, c: 1 }, preset: "TACTILE_WEIGHT" },
  ]);
  const zoom = cam.z * (1 + 0.005 * breathe(frame, fps, 4, "s01z"));
  const focus = { x: cam.fx, y: cam.fy };
  // impact shake on Enter
  const st = frame - enterAt;
  const shake = st > 0 ? Math.exp(-st / 7) * Math.sin(st * 1.9) * 10 : 0;

  const screenGlow = 0.6 + 0.4 * springAt(frame, fps, "TACTILE_WEIGHT", enterAt);
  const freeze = frame >= freezeAt ? Math.min(1, (frame - freezeAt) / 12) : 0;

  return (
    <TactileStage mode="voidNight" baseColor={PAL.night} palette={{ shadow: PAL.ink, accents: [PAL.cyan, PAL.pink, PAL.yellow] }} vignette={0.5} grain={0.05}>
      <AbsoluteFill style={{ transform: `translate(${shake * 0.6}px, ${shake}px)` }}>
        <DepthLayer depth="farSky">
          <FocusLayer zoom={zoom} focus={focus} carry={cam.c} p={0.3}>
            <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 30%, ${PAL.deep} 0%, ${PAL.plum} 45%, ${PAL.night} 80%)` }} />
            {/* neon wall strips */}
            <svg width={1920} height={1080} style={SVG}>
              <AskDefs />
              {[
                { x: 120, c: PAL.cyan }, { x: 1800, c: PAL.pink },
              ].map((s, i) => (
                <g key={i}>
                  <rect x={s.x - 6} y={-40} width={12} height={760} rx={6} fill={s.c} opacity={0.75} />
                  <rect x={s.x - 40} y={-40} width={80} height={760} rx={40} fill={s.c} opacity={0.3} filter="url(#ab-blur30)" />
                </g>
              ))}
              <path d="M 0 700 L 1920 700" stroke={PAL.violet} strokeWidth={4} opacity={0.5} />
            </svg>
            <Bokeh seed="s01b" n={26} colors={[PAL.cyan, PAL.pink, PAL.yellow, PAL.purple, PAL.sky]} rMin={10} rMax={34} area={{ x: 0, y: 40, w: 1920, h: 600 }} opacity={0.5} blur={5} />
          </FocusLayer>
        </DepthLayer>
        <DepthLayer depth="subject">
          <FocusLayer zoom={zoom} focus={focus} carry={cam.c} p={1}>
            {/* desk surface + monitor light pooled on it */}
            <AbsoluteFill style={{ top: 690, background: `linear-gradient(180deg, ${PAL.plum} 0%, ${PAL.night} 60%)` }} />
            <div style={{ position: "absolute", left: 300, top: 640, width: 1320, height: 300, borderRadius: "50%", background: `radial-gradient(closest-side, ${rgba(PAL.azure, 0.35 * screenGlow)}, ${rgba(PAL.azure, 0)})` }} />
            <svg width={1920} height={1080} style={SVG}>
              <AskDefs />
              <Monitor glow={screenGlow} />
              {/* screen */}
              <defs>
                <linearGradient id="s01scr" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor={PAL.blue} />
                  <stop offset="0.55" stopColor={PAL.deep} />
                  <stop offset="1" stopColor={PAL.violet} />
                </linearGradient>
                <linearGradient id="s01bub" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor={PAL.pink} />
                  <stop offset="1" stopColor={PAL.magenta} />
                </linearGradient>
                <radialGradient id="s01orb">
                  <stop offset="0" stopColor="#FFFFFF" />
                  <stop offset="0.35" stopColor={PAL.cyan} />
                  <stop offset="1" stopColor={PAL.violet} />
                </radialGradient>
                <clipPath id="s01clip"><rect x={SCREEN.x} y={SCREEN.y} width={SCREEN.w} height={SCREEN.h} rx={14} /></clipPath>
              </defs>
              <g clipPath="url(#s01clip)">
                <rect x={SCREEN.x} y={SCREEN.y} width={SCREEN.w} height={SCREEN.h} fill="url(#s01scr)" />
                {/* faint grid */}
                {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M ${SCREEN.x + i * 48} ${SCREEN.y} L ${SCREEN.x + i * 48} ${SCREEN.y + SCREEN.h}`} stroke={PAL.sky} strokeWidth={1} opacity={0.07} />)}
                {/* header */}
                <rect x={SCREEN.x} y={SCREEN.y} width={SCREEN.w} height={58} fill={rgba(PAL.ink, 0.45)} />
                <circle cx={SCREEN.x + 40} cy={SCREEN.y + 29} r={16} fill="url(#s01orb)" />
                <text x={SCREEN.x + 70} y={SCREEN.y + 38} fontFamily={FONT} fontWeight={900} fontSize={24} fill={PAL.white}>Assistant</text>
                {[0, 1, 2].map((i) => <circle key={i} cx={SCREEN.x + SCREEN.w - 40 - i * 26} cy={SCREEN.y + 29} r={7} fill={[PAL.lime, PAL.yellow, PAL.pink][i]} />)}

                {/* the sent question bubble */}
                {sent ? (
                  <g transform={`translate(${bubbleE.x} ${bubbleE.y}) scale(${bubbleE.scale})`} style={{ transformOrigin: `${SCREEN.x + SCREEN.w - 40}px ${SCREEN.y + 120}px` }} opacity={bubbleE.opacity}>
                    <rect x={SCREEN.x + SCREEN.w - 40 - 430} y={SCREEN.y + 88} width={430} height={66} rx={33} fill="url(#s01bub)" />
                    <text x={SCREEN.x + SCREEN.w - 40 - 215} y={SCREEN.y + 132} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill="#FFFFFF">{QUESTION}</text>
                  </g>
                ) : null}

                {/* answer */}
                {frame >= enterAt + 20 ? (
                  <g>
                    <circle cx={ANS.x - 46} cy={ANS.y - 12} r={22} fill="url(#s01orb)" opacity={Math.min(1, (frame - enterAt - 20) / 8)} />
                    {typingDots
                      ? [0, 1, 2].map((i) => <circle key={i} cx={ANS.x + 10 + i * 26} cy={ANS.y - 12 - 6 * Math.max(0, Math.sin(frame / 5 - i * 0.9))} r={8} fill={PAL.cyan} />)
                      : null}
                    {ANSWER.map((w, i) => {
                      const at = L(W1.words) + i * ANS_F;
                      if (shownF < at) return null;
                      const e = threePhaseEntry({ frame, fps, delay: at, preset: "SNAPPY_POP", from: { x: 0, y: 18 } });
                      const isThe = i === 0;
                      return (
                        <g key={i} transform={`translate(${ansX[i]} ${ANS.y + e.y}) scale(${e.scale})`} opacity={e.opacity}>
                          {isThe ? <rect x={-10} y={-ANS.fs * 0.95} width={w.length * ANS.fs * 0.6 + 16} height={ANS.fs * 1.3} rx={14} fill={PAL.yellow} /> : null}
                          <text x={0} y={0} fontFamily={FONT} fontWeight={900} fontSize={ANS.fs} fill={isThe ? PAL.night : PAL.white}>{w}</text>
                        </g>
                      );
                    })}
                    {frame >= L(W1.words) && frame < freezeAt ? <Caret x={ansX[Math.min(ANSWER.length - 1, Math.floor((frame - L(W1.words)) / ANS_F))] + 120} y={ANS.y - 12} h={40} frame={frame} color={PAL.cyan} on /> : null}
                  </g>
                ) : null}

                {/* stopwatch chip */}
                {swE.opacity > 0.01 ? (
                  <g transform={`translate(${SCREEN.x + SCREEN.w - 150 + swE.x} ${SCREEN.y + 205}) scale(${swE.scale})`} opacity={swE.opacity}>
                    <rect x={-110} y={-30} width={220} height={60} rx={30} fill={rgba(PAL.ink, 0.7)} stroke={swDone > 0.5 ? PAL.lime : PAL.cyan} strokeWidth={3} />
                    <circle cx={-72} cy={0} r={17} fill="none" stroke={PAL.cyan} strokeWidth={4} />
                    <path d={`M -72 0 L ${-72 + 12 * Math.sin(secs * 30)} ${-12 * Math.cos(secs * 30)}`} stroke={PAL.yellow} strokeWidth={4} strokeLinecap="round" />
                    <text x={18} y={12} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={32} fill={swDone > 0.5 ? PAL.lime : "#FFFFFF"} style={{ fontVariantNumeric: "tabular-nums" }}>{secs.toFixed(2)} s</text>
                  </g>
                ) : null}

                {/* input field */}
                <rect x={INPUT.x} y={INPUT.y} width={INPUT.w} height={INPUT.h} rx={32} fill={rgba(PAL.ink, 0.65)} stroke={frame < enterAt ? PAL.cyan : rgba(PAL.cyan, 0.4)} strokeWidth={3} />
                {!sent || fly < 0.05 ? (
                  typed === 0 ? (
                    <text x={INPUT.x + 34} y={INPUT.y + 43} fontFamily={FONT} fontWeight={800} fontSize={30} fill={rgba(PAL.white, 0.4)}>Ask anything…</text>
                  ) : (
                    <text x={INPUT.x + 34} y={INPUT.y + 43} fontFamily={FONT} fontWeight={900} fontSize={32} fill="#FFFFFF">{QUESTION.slice(0, typed)}</text>
                  )
                ) : null}
                {!sent ? <Caret x={INPUT.x + 36 + (typed === 0 ? 0 : typed * 32 * 0.55)} y={INPUT.y + 32} h={36} frame={frame} color={PAL.cyan} on={frame >= TYPE0 && frame < charAt(QUESTION.length) + 6 ? true : undefined} /> : null}
                {/* send button */}
                <circle cx={INPUT.x + INPUT.w - 36} cy={INPUT.y + 32} r={22 * (1 + 0.25 * (springAt(frame, fps, "SNAPPY_POP", enterAt) - springAt(frame, fps, "SNAPPY_POP", enterAt + 8)))} fill={typed > 0 && !sent ? PAL.pink : rgba(PAL.pink, 0.35)} />
                <path d={`M ${INPUT.x + INPUT.w - 46} ${INPUT.y + 32} L ${INPUT.x + INPUT.w - 26} ${INPUT.y + 32} M ${INPUT.x + INPUT.w - 34} ${INPUT.y + 23} L ${INPUT.x + INPUT.w - 25} ${INPUT.y + 32} L ${INPUT.x + INPUT.w - 34} ${INPUT.y + 41}`} stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" fill="none" />
                {/* screen sheen */}
                <path d={`M ${SCREEN.x} ${SCREEN.y + SCREEN.h * 0.75} L ${SCREEN.x + SCREEN.w * 0.4} ${SCREEN.y} L ${SCREEN.x + SCREEN.w * 0.55} ${SCREEN.y} L ${SCREEN.x} ${SCREEN.y + SCREEN.h}`} fill="#FFFFFF" opacity={0.04} />
              </g>
              <Keyboard frame={frame} fps={fps} presses={allPresses} enterAt={enterAt} />
            </svg>
            <ImpactBurst at={enterAt} x={keyAt("ENTER") === undefined ? 1500 : KEYS.find((k) => k.id === "ENTER")!.x} y={KEYS.find((k) => k.id === "ENTER")!.y + 10} color={PAL.yellow} radius={260} flatten={0.4} particles={12} seed="s01enter" />
            <Motes seed="s01m" n={40} color={PAL.sky} t={frame} area={{ x: 0, y: 0, w: 1920, h: 1080 }} size={2.4} opacity={0.35} />
          </FocusLayer>
        </DepthLayer>
        <DepthLayer depth="foreground">
          <FocusLayer zoom={zoom} focus={focus} carry={cam.c} p={1.3}>
            <Bokeh seed="s01fg" n={7} colors={[PAL.pink, PAL.cyan, PAL.yellow]} rMin={60} rMax={130} area={{ x: -100, y: 820, w: 2100, h: 300 }} opacity={0.28} blur={14} />
          </FocusLayer>
          <Grade shadows={PAL.plum} highlights={PAL.cyan} strength={0.3} />
        </DepthLayer>
      </AbsoluteFill>
      {/* "In that blink": time freezes, a cool flash ring around the lit word */}
      {freeze > 0 ? <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 50%, ${rgba(PAL.yellow, 0)} 8%, ${rgba(PAL.blue, 0.35 * freeze)} 60%)`, pointerEvents: "none" }} /> : null}
    </TactileStage>
  );
};
