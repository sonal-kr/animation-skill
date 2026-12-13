/**
 * S17 · Who Taught It? (global 11140–11460)
 * Her line, in the same room as S04 (neon "?" sign, palette city window, books, mug, laptop), seen a little closer.
 * The laptop shows the paper from S16 and the TRANSFORMER tower. "Okay, but who taught it all this?" → she rocks back,
 * both hands open; "Who told it what bank means?" → she points at the screen, where the bank pin with its "?" pops up.
 * On the narrator's "Nobody" the camera pushes into the laptop. Exit: zDive through the screen (into the parameters).
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ExperiencerCharacter, useCharacterDrive, ImpactBurst, springTrack, threePhaseEntry, breathe, rand, rgba, mix, shade } from "../../../components/hybrid-kit";
import { FocusLayer } from "../../only-one/props/camera";
import { Bokeh, Grade, Motes, SVG, FONT } from "../../only-one/props/cine";
import { LEAD } from "../../warm-stars/lead";
import { AskDefs } from "../props/blocks";
import { PAL, cyc } from "../props/palette";
import { P5, W5 } from "../cues";
import { MapPin } from "../props/pin";

const DESK_Y = 790;
const HER = { x: 640, y: 1190, h: 760 };
/** laptop screen (world = screen at the scene's first frame) */
const LAP = { x: 1080, y: 380, w: 560, h: 350 };
export const S17WhoTaughtIt: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P5.S17.offset;
  const L = (g: number) => g - o;
  const t = frame;

  const drive = useCharacterDrive("viewer", [
    { frame: 0, pose: { lean: 6, headTilt: 6, headTurn: 0.45, brow: 0.45, browAngle: 0.2, eyeOpen: 1.0, smile: 0.1, armL: 30, foreL: 70, armR: 34, foreR: 76 } },
    { frame: L(W5.herOkay) - 6, pose: { lean: -10, headTilt: -6, headTurn: 0.2, brow: 0.9, browAngle: 0.45, eyeOpen: 1.2, smile: 0, armL: 58, foreL: 120, armR: 58, foreR: 120, shrug: 0.7 } },
    { frame: L(W5.herThis) - 4, pose: { lean: -6, headTilt: 9, headTurn: 0.3, brow: 0.8, browAngle: 0.65, eyeOpen: 1.1, smile: -0.1, armL: 50, foreL: 110, armR: 50, foreR: 110, shrug: 0.4 } },
    { frame: L(W5.herWho2) - 6, pose: { lean: 6, headTilt: 2, headTurn: 0.45, brow: 0.7, browAngle: 0.5, eyeOpen: 1.15, smile: 0, armL: 92, foreL: 4, armR: 14, foreR: 60, stance: 6 } },
    { frame: L(W5.herEnd) + 4, pose: { lean: 4, headTilt: 10, headTurn: 0.4, brow: 0.85, browAngle: 0.6, eyeOpen: 1.1, smile: 0, armL: 70, foreL: 30, armR: 18, foreR: 70 } },
  ], o);

  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 1.18, x: 820, y: 500, c: 0.2 } },
    { frame: L(W5.herOkay) - 8, value: { z: 1.3, x: 760, y: 470, c: 0.3 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W5.herWho2) - 8, value: { z: 1.24, x: 900, y: 480, c: 0.35 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W5.nobody) - 26, value: { z: 2.9, x: LAP.x + LAP.w / 2, y: LAP.y + LAP.h / 2, c: 1 }, preset: "TACTILE_WEIGHT" },
  ]);
  const zoom = cam.z * (1 + 0.004 * breathe(frame, fps, 4, "s17z"));
  const focus = { x: cam.x, y: cam.y };

  const bankPin = threePhaseEntry({ frame, fps, delay: L(W5.herBank) - 6, preset: "HEAVY_SLAM", from: { x: 0, y: -80 } });
  const q = Math.max(0, 1 - Math.abs(frame - L(W5.herMeans) - 6) / 20);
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
            <defs><clipPath id="s17win"><rect x={1188} y={78} width={584} height={414} rx={12} /></clipPath></defs>
            <g clipPath="url(#s17win)">
              <rect x={1180} y={70} width={600} height={430} fill={`url(#s17sky)`} />
              <defs>
                <linearGradient id="s17sky" x1="0" y1="0" x2="0" y2="1">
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
          <Bokeh seed="s17b" n={14} colors={[PAL.pink, PAL.cyan, PAL.yellow]} rMin={10} rMax={26} area={{ x: 1180, y: 80, w: 600, h: 400 }} opacity={0.5} blur={3} />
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
            <ExperiencerCharacter id="viewer" x={HER.x} y={HER.y} height={HER.h} look={LEAD} rim={PAL.cyan} drive={drive} lookAt={frame < L(W5.herOkay) - 4 || frame > L(W5.herWho2) - 6 ? { x: 0.9, y: 0.35 } : { x: 0.45, y: 0.05 }} timelineOffset={o} />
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
              <linearGradient id="s17scr" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor={PAL.blue} />
                <stop offset="1" stopColor={PAL.violet} />
              </linearGradient>
              <clipPath id="s17clip"><rect x={LAP.x} y={LAP.y} width={LAP.w} height={LAP.h} rx={8} /></clipPath>
            </defs>
            <g clipPath="url(#s17clip)">
              <rect x={LAP.x} y={LAP.y} width={LAP.w} height={LAP.h} fill="url(#s17scr)" />
              {/* the paper, small, on the left of the screen */}
              <rect x={LAP.x + 30} y={LAP.y + 30} width={210} height={290} rx={6} fill={PAL.white} transform={`rotate(-3 ${LAP.x + 135} ${LAP.y + 175})`} />
              <text x={LAP.x + 135} y={LAP.y + 70} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={17} fill={PAL.violet} transform={`rotate(-3 ${LAP.x + 135} ${LAP.y + 175})`}>Attention Is All You Need</text>
              {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={LAP.x + 52} y={LAP.y + 92 + k * 16} width={k === 5 ? 90 : 166} height={7} rx={3} fill={rgba(PAL.night, 0.2)} transform={`rotate(-3 ${LAP.x + 135} ${LAP.y + 175})`} />)}
              {[0, 1, 2, 3].map((k) => <rect key={`b${k}`} x={LAP.x + 95} y={LAP.y + 280 - k * 30} width={80} height={22} rx={5} fill={rgba([PAL.lime, PAL.cyan, PAL.yellow, PAL.pink][k], 0.5)} transform={`rotate(-3 ${LAP.x + 135} ${LAP.y + 175})`} />)}
              {/* TRANSFORMER label */}
              <rect x={LAP.x + 270} y={LAP.y + 34} width={260} height={50} rx={14} fill={PAL.yellow} />
              <text x={LAP.x + 400} y={LAP.y + 69} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={28} letterSpacing={2} fill={PAL.night}>TRANSFORMER</text>
              {/* the bank pin pops up when she asks */}
              {bankPin.opacity > 0.01 ? (
                <g opacity={bankPin.opacity} transform={`translate(0 ${bankPin.y})`}>
                  <ellipse cx={LAP.x + 400} cy={LAP.y + 300} rx={90} ry={22} fill={rgba(PAL.pink, 0.25)} />
                  <MapPin x={LAP.x + 400} tipY={LAP.y + 300} r={46 * bankPin.scale * (1 + 0.12 * q)} color={PAL.pink} icon="query" word="bank" glow={0.5 + q} />
                </g>
              ) : null}
            </g>
            <rect x={LAP.x - 40} y={LAP.y - 40} width={LAP.w + 80} height={LAP.h + 80} rx={30} fill={rgba(PAL.cyan, 0.12)} filter="url(#ab-blur30)" />
          </svg>
          <ImpactBurst at={L(W5.herBank) + 2} x={LAP.x + 400} y={LAP.y + 300} color={PAL.pink} radius={120} flatten={0.5} particles={10} seed="s17bank" />
          <Motes seed="s17m" n={36} color={PAL.sky} t={t} size={2.2} opacity={0.35} />
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="foreground">
        <FocusLayer zoom={zoom} focus={focus} carry={cam.c} p={1.3}>
          <Bokeh seed="s17fg" n={6} colors={[PAL.pink, PAL.violet, PAL.cyan]} rMin={70} rMax={140} area={{ x: -100, y: 860, w: 2100, h: 260 }} opacity={0.3} blur={14} />
        </FocusLayer>
        <Grade shadows={PAL.plum} highlights={PAL.cyan} strength={0.3} />
      </DepthLayer>
    </TactileStage>
  );
};
