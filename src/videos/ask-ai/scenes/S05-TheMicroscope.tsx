/**
 * S05 · The Microscope (global 1960–2590)
 * Out of the laptop and into the model itself: a glass block of churning numbers on a stage in a dark lab.
 * "scientists finally built a microscope" → a giant microscope is built over it, part by part (base, pillar,
 * stage, arm, tube, eyepiece), each slamming in; "to look inside" → a beam from the lens turns the block to glass:
 * stacked layers of numbers inside; "they found something hiding in the guesses" → we look through the lens: a
 * field of number cells, and a cluster lights up lime in a shape nobody drew (a rabbit, which Part 11 pays off);
 * "Something nobody programmed." → the tag. Exit: whip left.
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ImpactBurst, springAt, springTrack, breathe, rand, rgba, mix } from "../../../components/hybrid-kit";
import { FocusLayer, Pill } from "../../only-one/props/camera";
import { Bokeh, Grade, Motes, SVG, FONT, Shaft } from "../../only-one/props/cine";
import { AskDefs } from "../props/blocks";
import { AIBlock, Microscope, inRabbit, RABBIT } from "../props/microscope";
import { PAL } from "../props/palette";
import { P1, W1 } from "../cues";

const FLOOR = 960;
const MS = { x: 739, y: FLOOR, s: 0.9 };
const CUBE = { x: 820, y: 644, s: 110 };
const LENS = { x: MS.x + 90 * MS.s, y: MS.y - 470 * MS.s };
const CELL = 32;

export const S05TheMicroscope: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = (g: number) => g - P1.S05.offset;
  const t = frame;
  const tick = frame / 4;

  // microscope parts slam in, 7 frames apart, the last on "microscope"
  const partAt = (i: number) => L(W1.microscope) - 6 - (5 - i) * 7;
  const parts = [0, 1, 2, 3, 4, 5].map((i) => springAt(frame, fps, "HEAVY_SLAM", partAt(i) - 12));
  const knob = frame > L(W1.look) ? (frame - L(W1.look)) * 3 : 0;
  const beam = springAt(frame, fps, "TACTILE_WEIGHT", L(W1.look) - 6);
  const open = springAt(frame, fps, "TACTILE_WEIGHT", L(W1.inside));

  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 2.4, x: CUBE.x, y: CUBE.y - 20 } },
    { frame: L(W1.scientists) - 6, value: { z: 0.78, x: 930, y: 430 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W1.look) - 10, value: { z: 1.25, x: CUBE.x + 40, y: CUBE.y - 60 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W1.they) - 8, value: { z: 2.2, x: CUBE.x, y: CUBE.y - 40 }, preset: "TACTILE_WEIGHT" },
  ]);
  const zoom = cam.z * (1 + 0.004 * breathe(frame, fps, 4, "s05z"));
  const focus = { x: cam.x, y: cam.y };

  // lens view
  const lensR = 500 * Math.min(1.04, springAt(frame, fps, "HEAVY_SLAM", L(W1.they) - 4));
  const hideAt = L(W1.hiding) - 6;
  const glintT = frame - (L(W1.guessesN) + 4);
  const progE = L(W1.something2) - 4;

  const land = (i: number) => partAt(i);

  return (
    <TactileStage mode="labViolet" baseColor={PAL.ink} palette={{ shadow: PAL.ink, accents: [PAL.cyan, PAL.lime, PAL.pink] }} vignette={0.55} grain={0.05}>
      <DepthLayer depth="farSky">
        <FocusLayer zoom={Math.pow(zoom, 0.5)} focus={focus} carry={1} p={0.3}>
          <div style={{ position: "absolute", left: -2000, top: -900, width: 5920, height: 2900, background: `radial-gradient(ellipse at 50% 40%, ${PAL.violet} 0%, ${PAL.plum} 35%, ${PAL.night} 70%)` }} />
          <svg width={1920} height={1080} style={SVG}>
            <AskDefs />
            {/* tall light columns at the back of the lab */}
            {Array.from({ length: 9 }, (_, i) => {
              const c = [PAL.cyan, PAL.pink, PAL.purple, PAL.sky, PAL.lime][i % 5];
              const x = -300 + i * 300;
              return (
                <g key={i}>
                  <rect x={x - 50} y={-600} width={100} height={1500} rx={50} fill={c} opacity={0.12} filter="url(#ab-blur30)" />
                  <rect x={x - 6} y={-600} width={12} height={1500} rx={6} fill={c} opacity={0.55} />
                </g>
              );
            })}
          </svg>
          <Bokeh seed="s05b" n={22} colors={[PAL.cyan, PAL.pink, PAL.lime, PAL.yellow]} rMin={8} rMax={24} area={{ x: -400, y: -200, w: 2700, h: 900 }} opacity={0.5} blur={4} />
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="subject">
        <FocusLayer zoom={zoom} focus={focus} carry={1} p={1}>
          <svg width={1920} height={1080} style={SVG}>
            <AskDefs />
            <defs>
              <linearGradient id="s05floor" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor={PAL.deep} />
                <stop offset="1" stopColor={PAL.night} />
              </linearGradient>
            </defs>
            <rect x={-1600} y={FLOOR} width={5000} height={1400} fill="url(#s05floor)" />
            {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M ${960 + (i - 15) * 90} ${FLOOR} L ${960 + (i - 15) * 400} ${FLOOR + 1200}`} stroke={PAL.azure} strokeWidth={2} opacity={0.3} />)}
            {Array.from({ length: 8 }, (_, i) => <path key={`h${i}`} d={`M -1600 ${FLOOR + 14 * (i + 1) ** 1.6} L 3400 ${FLOOR + 14 * (i + 1) ** 1.6}`} stroke={PAL.azure} strokeWidth={2} opacity={0.25} />)}
            <rect x={-1600} y={FLOOR - 3} width={5000} height={6} fill={PAL.cyan} opacity={0.6} />
            <Microscope x={MS.x} y={MS.y} s={MS.s} parts={parts.slice(0, 3).concat([0, 0, 0])} lensGlow={beam} knob={knob} />
            <AIBlock cx={CUBE.x} cy={CUBE.y} s={CUBE.s} tick={tick} open={open} glow={0.7 + 0.3 * Math.sin(t / 10)} pulse={beam} />
            <Microscope x={MS.x} y={MS.y} s={MS.s} parts={[0, 0, 0].concat(parts.slice(3))} lensGlow={beam} knob={knob} />
          </svg>
          {/* the lens beam into the block */}
          {beam > 0.01 ? <Shaft id="s05beam" x1={LENS.x} y1={LENS.y} x2={CUBE.x} y2={CUBE.y + 60} w1={40} w2={260} color={PAL.cyan} opacity={0.6 * Math.min(1, beam)} /> : null}
          {[0, 1, 2, 3, 4, 5].map((i) => <ImpactBurst key={i} at={land(i)} x={i === 0 ? MS.x + 230 * MS.s : LENS.x + 160} y={i === 0 ? FLOOR : FLOOR - 140} color={[PAL.cyan, PAL.pink, PAL.yellow, PAL.purple, PAL.pink, PAL.lime][i]} radius={i === 0 ? 420 : 220} flatten={0.3} particles={i === 0 ? 14 : 6} seed={`s05p${i}`} />)}
          <Motes seed="s05m" n={50} color={PAL.cyan} t={t} area={{ x: -400, y: 0, w: 2700, h: 1080 }} size={2.4} opacity={0.4} />
        </FocusLayer>
      </DepthLayer>

      {/* looking through the lens */}
      {lensR > 1 ? (
        <AbsoluteFill>
          <AbsoluteFill style={{ background: rgba(PAL.ink, 0.75 * Math.min(1, lensR / 500)) }} />
          <svg width={1920} height={1080} style={SVG}>
            <AskDefs />
            <defs>
              <clipPath id="s05lens"><circle cx={960} cy={520} r={lensR} /></clipPath>
              <radialGradient id="s05lg">
                <stop offset="0" stopColor={PAL.deep} />
                <stop offset="1" stopColor={PAL.night} />
              </radialGradient>
            </defs>
            <g clipPath="url(#s05lens)">
              <circle cx={960} cy={520} r={lensR} fill="url(#s05lg)" />
              {Array.from({ length: 33 * 33 }, (_, k) => {
                const i = k % 33, j = Math.floor(k / 33);
                const x = 960 + (i - 16) * CELL, y = 520 + (j - 16) * CELL;
                if (Math.hypot(x - 960, y - 520) > lensR + CELL) return null;
                const hit = inRabbit((x - 960) / 1.05, (y - 560) / 1.05);
                const d = Math.hypot(x - 960, y - 560);
                const on = hit ? Math.min(1, springAt(frame, fps, "SNAPPY_POP", hideAt + d / 22)) : 0;
                const v = rand(`lv${k}-${Math.floor(tick + rand(`lp${k}`) * 6)}`);
                const base = mix(PAL.blue, [PAL.azure, PAL.violet, PAL.sky][k % 3], v * 0.8);
                const glint = hit && glintT > 0 ? Math.max(0, 1 - Math.abs((x - 600) + (y - 300) - glintT * 26) / 90) : 0;
                return (
                  <g key={k}>
                    <rect x={x - CELL / 2 + 3} y={y - CELL / 2 + 3} width={CELL - 6} height={CELL - 6} rx={7} fill={mix(base, PAL.lime, on * 0.9)} opacity={0.55 + 0.45 * Math.max(v, on)} />
                    <text x={x} y={y + 6} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={15} fill={on > 0.5 ? PAL.night : mix(PAL.sky, "#FFFFFF", v)} opacity={0.6 + 0.4 * v}>{Math.floor(v * 10)}</text>
                    {glint > 0.01 ? <rect x={x - CELL / 2} y={y - CELL / 2} width={CELL} height={CELL} rx={7} fill="#FFFFFF" opacity={glint * 0.85} /> : null}
                  </g>
                );
              })}
              {/* a soft silhouette under the lit cells so the shape reads at a glance */}
              <g transform="translate(960 560) scale(1.05)" opacity={0.5 * Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", hideAt + 16))} filter="url(#ab-blur6)">
                {RABBIT.map(([cx, cy, rx, ry, rot], i) => <ellipse key={i} cx={cx} cy={cy} rx={rx + 8} ry={ry + 8} transform={`rotate(${rot} ${cx} ${cy})`} fill={PAL.green} opacity={0.55} />)}
              </g>
              {/* the shape's glow */}
              <circle cx={960} cy={540} r={360} fill={PAL.lime} opacity={0.16 * Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", hideAt + 10))} filter="url(#ab-blur30)" />
              {/* reticle */}
              <circle cx={960} cy={520} r={lensR * 0.62} fill="none" stroke={PAL.cyan} strokeWidth={2} opacity={0.5} strokeDasharray="6 10" />
              <path d={`M 960 ${520 - lensR} L 960 ${520 - lensR + 60} M 960 ${520 + lensR} L 960 ${520 + lensR - 60} M ${960 - lensR} 520 L ${960 - lensR + 60} 520 M ${960 + lensR} 520 L ${960 + lensR - 60} 520`} stroke={PAL.cyan} strokeWidth={4} />
            </g>
            {/* lens barrel rim */}
            <circle cx={960} cy={520} r={lensR + 18} fill="none" stroke={PAL.pink} strokeWidth={36} />
            <circle cx={960} cy={520} r={lensR + 2} fill="none" stroke={PAL.yellow} strokeWidth={6} />
            <circle cx={960} cy={520} r={lensR + 36} fill="none" stroke={mix(PAL.pink, PAL.violet, 0.5)} strokeWidth={6} />
            <path d={`M ${960 - lensR * 0.7} ${520 - lensR * 0.7} A ${lensR} ${lensR} 0 0 1 ${960 + lensR * 0.2} ${520 - lensR * 0.98}`} stroke="#FFFFFF" strokeWidth={8} fill="none" opacity={0.35} strokeLinecap="round" />
          </svg>
          <Pill frame={frame} fps={fps} at={progE} x={960} y={985} color={PAL.lime} bg={rgba(PAL.ink, 0.85)} size={46}>NOBODY PROGRAMMED THIS</Pill>
          <ImpactBurst at={progE + 4} x={960} y={985} color={PAL.lime} radius={260} flatten={0.3} particles={8} seed="s05prog" />
        </AbsoluteFill>
      ) : null}
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        <Grade shadows={PAL.plum} highlights={PAL.cyan} strength={0.3} />
      </AbsoluteFill>
    </TactileStage>
  );
};
