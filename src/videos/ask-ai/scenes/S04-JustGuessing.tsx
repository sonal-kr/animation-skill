/**
 * S04 · Just Guessing? (global 1640–2004)
 * The only on-screen human beat of Part 1: her line. Her room at night, lit by neon strips, a palette-coloured
 * city in the window and her laptop. She was leaning in, reading; "Wait," → she rocks back, brows up;
 * "it's just guessing?" → sceptical tilt, hand open toward the screen. On the narrator's "Guessing?" the camera
 * leaves her and pushes into the laptop: the answer streams in, perfect; "Incredibly well." → a green ✓ and a
 * five-star burst. Exit: zDive through the screen (into the machine, under the microscope).
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ExperiencerCharacter, useCharacterDrive, ImpactBurst, springTrack, threePhaseEntry, breathe, rand, rgba, mix, shade } from "../../../components/hybrid-kit";
import { FocusLayer } from "../../only-one/props/camera";
import { Bokeh, Grade, Motes, SVG, FONT } from "../../only-one/props/cine";
import { LEAD } from "../../warm-stars/lead";
import { AskDefs } from "../props/blocks";
import { PAL, cyc } from "../props/palette";
import { P1, W1 } from "../cues";

const DESK_Y = 790;
const HER = { x: 640, y: 1190, h: 760 };
/** laptop screen (world = screen at the scene's first frame) */
export const LAP = { x: 1080, y: 380, w: 560, h: 350 };
export const S04_SCREEN_PATH = `M ${LAP.x} ${LAP.y} L ${LAP.x + LAP.w} ${LAP.y} L ${LAP.x + LAP.w} ${LAP.y + LAP.h} L ${LAP.x} ${LAP.y + LAP.h} Z`;
const LINES = [
  ["The", "sky", "looks", "blue", "because", "sunlight"],
  ["scatters", "off", "tiny", "air", "molecules,", "and"],
  ["blue", "light", "scatters", "the", "most."],
];

export const S04JustGuessing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P1.S04.offset;
  const L = (g: number) => g - o;
  const t = frame;

  const drive = useCharacterDrive("viewer", [
    { frame: 0, pose: { lean: 7, headTilt: 8, headTurn: 0.45, brow: 0.4, browAngle: 0.1, eyeOpen: 0.95, smile: 0.2, armL: 30, foreL: 70, armR: 34, foreR: 76 } },
    { frame: L(W1.herWait) - 6, pose: { lean: -12, headTilt: -8, headTurn: 0.25, brow: 1, browAngle: 0.3, eyeOpen: 1.42, smile: -0.05, jaw: 0.2, armL: 62, foreL: 128, armR: 62, foreR: 128, shrug: 0.6 } },
    { frame: L(W1.herIts) - 4, pose: { lean: -4, headTilt: 10, headTurn: 0.35, brow: 0.85, browAngle: 0.55, eyeOpen: 1.15, smile: -0.05, armL: 18, foreL: 60, armR: 64, foreR: 40, shrug: 0.25 } },
    { frame: L(W1.herEnd) + 6, pose: { lean: -2, headTilt: 12, headTurn: 0.45, brow: 0.9, browAngle: 0.6, eyeOpen: 1.1, smile: 0.05, armL: 20, foreL: 70, armR: 50, foreR: 60, shrug: 0.15 } },
  ], o);

  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 1.0, x: 960, y: 540, c: 0 } },
    { frame: L(W1.herWait) - 10, value: { z: 1.22, x: 860, y: 520, c: 0.25 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W1.herIts) - 6, value: { z: 1.32, x: 780, y: 480, c: 0.35 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W1.guessing) - 10, value: { z: 2.9, x: LAP.x + LAP.w / 2, y: LAP.y + LAP.h / 2, c: 1 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W1.wellEnd), value: { z: 3.1, x: LAP.x + LAP.w / 2, y: LAP.y + LAP.h / 2, c: 1 }, preset: "TACTILE_WEIGHT" },
  ]);
  const zoom = cam.z * (1 + 0.004 * breathe(frame, fps, 4, "s04z"));
  const focus = { x: cam.x, y: cam.y };

  // the answer on the laptop: streams in after "Guessing?"
  const streamAt = L(W1.guessing) - 2;
  const flat = LINES.flat();
  const shown = frame < 0 ? 0 : Math.min(flat.length, Math.max(6, Math.floor((frame - streamAt) / 3) + 6));
  const checkE = threePhaseEntry({ frame, fps, delay: L(W1.incredibly), preset: "HEAVY_SLAM", from: { x: 0, y: 0 } });
  const starsAt = L(W1.well) - 6;

  const screenLight = 0.75 + 0.15 * Math.sin(t / 13);

  return (
    <TactileStage mode="labViolet" baseColor={PAL.night} palette={{ shadow: PAL.ink, accents: [PAL.cyan, PAL.pink, PAL.yellow] }} vignette={0.5} grain={0.05}>
      <DepthLayer depth="farSky">
        <FocusLayer zoom={zoom} focus={focus} carry={cam.c} p={0.35}>
          {/* back wall */}
          <AbsoluteFill style={{ background: `linear-gradient(180deg, ${PAL.plum} 0%, ${PAL.deep} 55%, ${PAL.night} 100%)` }} />
          <svg width={1920} height={1080} style={SVG}>
            <AskDefs />
            {/* window onto a palette city */}
            <rect x={1180} y={70} width={600} height={430} rx={18} fill={PAL.night} />
            <rect x={1180} y={70} width={600} height={430} rx={18} fill="none" stroke={PAL.violet} strokeWidth={16} />
            <defs><clipPath id="s04win"><rect x={1188} y={78} width={584} height={414} rx={12} /></clipPath></defs>
            <g clipPath="url(#s04win)">
              <rect x={1180} y={70} width={600} height={430} fill={`url(#s04sky)`} />
              <defs>
                <linearGradient id="s04sky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor={PAL.night} />
                  <stop offset="0.6" stopColor={PAL.violet} />
                  <stop offset="1" stopColor={PAL.magenta} />
                </linearGradient>
              </defs>
              {Array.from({ length: 13 }, (_, i) => {
                const bx = 1180 + i * 48 + rand(`bx${i}`, -6, 6), bh = rand(`bh${i}`, 120, 330), c = cyc(i);
                return (
                  <g key={i}>
                    <rect x={bx} y={500 - bh} width={44} height={bh} fill={mix(PAL.night, c, 0.18)} />
                    {Array.from({ length: Math.floor(bh / 26) }, (_, j) => <rect key={j} x={bx + 8 + (j % 2) * 16} y={500 - bh + 12 + j * 24} width={10} height={10} fill={c} opacity={rand(`w${i}${j}${Math.floor(t / 90)}`) > 0.45 ? 0.9 : 0.15} />)}
                  </g>
                );
              })}
              <circle cx={1300} cy={150} r={34} fill={PAL.yellow} opacity={0.9} />
            </g>
            <path d="M 1480 70 L 1480 500 M 1180 285 L 1780 285" stroke={PAL.violet} strokeWidth={10} />
            {/* shelf with books */}
            <rect x={90} y={300} width={520} height={18} rx={6} fill={PAL.violet} />
            {Array.from({ length: 11 }, (_, i) => <rect key={i} x={110 + i * 44} y={300 - rand(`bk${i}`, 90, 140)} width={36} height={rand(`bk${i}`, 90, 140)} rx={5} fill={cyc(i + 2)} opacity={0.85} />)}
            {/* neon "?" sign on the wall */}
            <text x={890} y={260} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={190} fill="none" stroke={PAL.pink} strokeWidth={9} opacity={0.9}>?</text>
            <text x={890} y={260} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={190} fill="none" stroke={PAL.pink} strokeWidth={30} opacity={0.35} filter="url(#ab-blur12)">?</text>
            {/* ceiling LED strip */}
            <rect x={0} y={18} width={1920} height={10} fill={PAL.cyan} />
            <rect x={0} y={0} width={1920} height={70} fill={PAL.cyan} opacity={0.22} filter="url(#ab-blur30)" />
          </svg>
          <Bokeh seed="s04b" n={14} colors={[PAL.pink, PAL.cyan, PAL.yellow]} rMin={10} rMax={26} area={{ x: 1180, y: 80, w: 600, h: 400 }} opacity={0.5} blur={3} />
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="subject">
        <FocusLayer zoom={zoom} focus={focus} carry={cam.c} p={1}>
          {/* chair back */}
          <svg width={1920} height={1080} style={SVG}>
            <rect x={HER.x - 190} y={HER.y - HER.h * 0.62} width={380} height={420} rx={70} fill={shade(PAL.violet, 0.35)} />
            <rect x={HER.x - 170} y={HER.y - HER.h * 0.62 + 16} width={340} height={60} rx={30} fill={PAL.violet} opacity={0.7} />
          </svg>
          <div style={{ position: "absolute", inset: 0, clipPath: `inset(0 0 ${1080 - DESK_Y - 6}px 0)` }}>
            <ExperiencerCharacter id="viewer" x={HER.x} y={HER.y} height={HER.h} look={LEAD} rim={PAL.cyan} drive={drive} lookAt={frame < L(W1.herWait) - 4 ? { x: 0.9, y: 0.35 } : { x: 0.45, y: 0.05 }} timelineOffset={o} />
          </div>
          {/* screen light on her */}
          <div style={{ position: "absolute", left: HER.x - 120, top: HER.y - HER.h - 40, width: 520, height: 640, borderRadius: "50%", background: `radial-gradient(ellipse at 70% 40%, ${rgba(PAL.cyan, 0.3 * screenLight)}, ${rgba(PAL.cyan, 0)} 65%)`, mixBlendMode: "screen" }} />
          <svg width={1920} height={1080} style={SVG}>
            <AskDefs />
            {/* desk */}
            <rect x={-40} y={DESK_Y} width={2000} height={40} rx={10} fill={PAL.violet} />
            <rect x={-40} y={DESK_Y} width={2000} height={8} rx={4} fill={mix(PAL.violet, "#FFFFFF", 0.35)} />
            <rect x={-40} y={DESK_Y + 40} width={2000} height={300} fill={PAL.plum} />
            <rect x={-40} y={DESK_Y + 40} width={2000} height={6} fill={PAL.pink} opacity={0.8} />
            {/* mug */}
            <rect x={250} y={DESK_Y - 96} width={84} height={96} rx={16} fill={PAL.yellow} />
            <rect x={250} y={DESK_Y - 96} width={84} height={14} rx={7} fill={shade(PAL.yellow, 0.25)} />
            <path d={`M 334 ${DESK_Y - 76} C 372 ${DESK_Y - 76}, 372 ${DESK_Y - 26}, 334 ${DESK_Y - 26}`} stroke={PAL.yellow} strokeWidth={12} fill="none" />
            {/* laptop */}
            <rect x={LAP.x - 30} y={LAP.y - 26} width={LAP.w + 60} height={LAP.h + 52} rx={22} fill={shade(PAL.deep, 0.55)} />
            <rect x={LAP.x - 30} y={LAP.y - 26} width={LAP.w + 60} height={LAP.h + 52} rx={22} fill="none" stroke={rgba(PAL.sky, 0.6)} strokeWidth={3} />
            <rect x={LAP.x - 60} y={LAP.y + LAP.h + 26} width={LAP.w + 120} height={DESK_Y - (LAP.y + LAP.h + 26)} rx={10} fill={shade(PAL.deep, 0.35)} />
            <rect x={LAP.x - 60} y={DESK_Y - 12} width={LAP.w + 120} height={12} rx={6} fill={PAL.sky} opacity={0.5} />
            <defs>
              <linearGradient id="s04scr" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor={PAL.blue} />
                <stop offset="1" stopColor={PAL.violet} />
              </linearGradient>
              <clipPath id="s04clip"><rect x={LAP.x} y={LAP.y} width={LAP.w} height={LAP.h} rx={8} /></clipPath>
            </defs>
            <g clipPath="url(#s04clip)">
              <rect x={LAP.x} y={LAP.y} width={LAP.w} height={LAP.h} fill="url(#s04scr)" />
              <rect x={LAP.x + LAP.w - 220} y={LAP.y + 20} width={200} height={34} rx={17} fill={PAL.pink} />
              <text x={LAP.x + LAP.w - 120} y={LAP.y + 43} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={16} fill="#FFFFFF">Why is the sky blue?</text>
              <circle cx={LAP.x + 30} cy={LAP.y + 88} r={12} fill={PAL.cyan} />
              {LINES.map((ln, li) => {
                let x = LAP.x + 54;
                return ln.map((w, wi) => {
                  const idx = LINES.slice(0, li).flat().length + wi;
                  const wx0 = x;
                  x += w.length * 22 * 0.6 + 9;
                  if (idx >= shown) return null;
                  const age = frame - (streamAt + (idx - 6) * 3);
                  const pop = idx < 6 ? 1 : Math.min(1, Math.max(0, age / 5));
                  return <text key={`${li}-${wi}`} x={wx0} y={LAP.y + 96 + li * 40 - (1 - pop) * 8} fontFamily={FONT} fontWeight={900} fontSize={22} fill={idx === 0 ? PAL.yellow : PAL.white} opacity={pop}>{w}</text>;
                });
              })}
              {/* the ✓ verdict */}
              {checkE.opacity > 0.01 ? (
                <g transform={`translate(${LAP.x + LAP.w / 2} ${LAP.y + 236}) scale(${checkE.scale})`} opacity={checkE.opacity}>
                  <rect x={-150} y={-30} width={300} height={60} rx={30} fill={PAL.green} />
                  <text x={0} y={12} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill={PAL.night}>✓ SPOT ON</text>
                </g>
              ) : null}
              {[0, 1, 2, 3, 4].map((i) => {
                const e = threePhaseEntry({ frame, fps, delay: starsAt + i * 4, preset: "SNAPPY_POP", from: { x: 0, y: 0 } });
                if (e.opacity < 0.01) return null;
                const sx = LAP.x + LAP.w / 2 + (i - 2) * 44, sy = LAP.y + 318;
                return <text key={i} x={sx + e.x} y={sy + e.y} textAnchor="middle" fontSize={34 * e.scale} fill={PAL.yellow} opacity={e.opacity} fontFamily={FONT} fontWeight={900}>★</text>;
              })}
            </g>
            <rect x={LAP.x - 40} y={LAP.y - 40} width={LAP.w + 80} height={LAP.h + 80} rx={30} fill={rgba(PAL.cyan, 0.12)} filter="url(#ab-blur30)" />
          </svg>
          <ImpactBurst at={L(W1.incredibly) + 6} x={LAP.x + LAP.w / 2} y={LAP.y + 236} color={PAL.green} radius={200} flatten={0.6} particles={12} seed="s04ok" />
          <ImpactBurst at={starsAt + 16} x={LAP.x + LAP.w / 2} y={LAP.y + 318} color={PAL.yellow} radius={160} flatten={0.6} particles={14} seed="s04st" />
          <Motes seed="s04m" n={36} color={PAL.sky} t={t} size={2.2} opacity={0.35} />
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="foreground">
        <FocusLayer zoom={zoom} focus={focus} carry={cam.c} p={1.3}>
          <Bokeh seed="s04fg" n={6} colors={[PAL.pink, PAL.violet, PAL.cyan]} rMin={70} rMax={140} area={{ x: -100, y: 860, w: 2100, h: 260 }} opacity={0.3} blur={14} />
        </FocusLayer>
        <Grade shadows={PAL.plum} highlights={PAL.cyan} strength={0.3} />
      </DepthLayer>
    </TactileStage>
  );
};
