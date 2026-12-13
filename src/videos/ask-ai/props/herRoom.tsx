/**
 * Her room (video 4): the set of S04 / S17 as one reusable scene shell. Night room, neon "?" sign, palette city in
 * the window, books, mug, her laptop. She sits on the left, the laptop on the right. Each beat passes its own poses,
 * camera keys, gaze and laptop-screen content (drawn in screen space inside the laptop clip, LAP coordinates).
 * Rule (user): she appears only while her own line plays, so scenes built on this stay short.
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ExperiencerCharacter, useCharacterDrive, springTrack, breathe, rand, rgba, mix, shade } from "../../../components/hybrid-kit";
import type { PoseKey } from "../../../components/hybrid-kit/character/poses";
import { FocusLayer } from "../../only-one/props/camera";
import { Bokeh, Grade, Motes, SVG, FONT } from "../../only-one/props/cine";
import { LEAD } from "../../warm-stars/lead";
import { AskDefs } from "./blocks";
import { PAL, cyc } from "./palette";

export const DESK_Y = 790;
export const HER = { x: 640, y: 1190, h: 760 };
export const LAP = { x: 1080, y: 380, w: 560, h: 350 };

type CamKey = { frame: number; value: { z: number; x: number; y: number; c: number }; preset?: "TACTILE_WEIGHT" | "SNAPPY_POP" | "HEAVY_SLAM" };

export const HerRoom: React.FC<{
  id: string;
  /** global frame of the scene's local frame 0 (for lip sync) */
  offset: number;
  poses: PoseKey[];
  cam: CamKey[];
  lookAt: (frame: number) => { x: number; y: number };
  screen: React.ReactNode;
  /** drawn over everything in the subject layer (screen space, camera applied) */
  extra?: React.ReactNode;
  /** drawn on the desk in front of her (screen space, camera applied) */
  desk?: React.ReactNode;
}> = ({ id, offset, poses, cam: camKeys, lookAt, screen, extra, desk }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame;
  const drive = useCharacterDrive("viewer", poses, offset);
  const cam = springTrack(frame, fps, camKeys);
  const zoom = cam.z * (1 + 0.004 * breathe(frame, fps, 4, `${id}z`));
  const focus = { x: cam.x, y: cam.y };
  const screenLight = 0.75 + 0.15 * Math.sin(t / 13);

  return (
    <TactileStage mode="labViolet" baseColor={PAL.night} palette={{ shadow: PAL.ink, accents: [PAL.cyan, PAL.pink, PAL.yellow] }} vignette={0.5} grain={0.05}>
      <DepthLayer depth="farSky">
        <FocusLayer zoom={zoom} focus={focus} carry={cam.c} p={0.35}>
          <AbsoluteFill style={{ background: `linear-gradient(180deg, ${PAL.plum} 0%, ${PAL.deep} 55%, ${PAL.night} 100%)` }} />
          <svg width={1920} height={1080} style={SVG}>
            <AskDefs />
            <rect x={1180} y={70} width={600} height={430} rx={18} fill={PAL.night} />
            <rect x={1180} y={70} width={600} height={430} rx={18} fill="none" stroke={PAL.violet} strokeWidth={16} />
            <defs>
              <clipPath id={`${id}win`}><rect x={1188} y={78} width={584} height={414} rx={12} /></clipPath>
              <linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor={PAL.night} />
                <stop offset="0.6" stopColor={PAL.violet} />
                <stop offset="1" stopColor={PAL.magenta} />
              </linearGradient>
            </defs>
            <g clipPath={`url(#${id}win)`}>
              <rect x={1180} y={70} width={600} height={430} fill={`url(#${id}sky)`} />
              {Array.from({ length: 13 }, (_, i) => {
                const bx = 1180 + i * 48 + rand(`bx${i}`, -6, 6);
                const bh = rand(`bh${i}`, 120, 330);
                const c = cyc(i);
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
            <rect x={90} y={300} width={520} height={18} rx={6} fill={PAL.violet} />
            {Array.from({ length: 11 }, (_, i) => <rect key={i} x={110 + i * 44} y={300 - rand(`bk${i}`, 90, 140)} width={36} height={rand(`bk${i}`, 90, 140)} rx={5} fill={cyc(i + 2)} opacity={0.85} />)}
            <text x={890} y={260} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={190} fill="none" stroke={PAL.pink} strokeWidth={9} opacity={0.9}>?</text>
            <text x={890} y={260} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={190} fill="none" stroke={PAL.pink} strokeWidth={30} opacity={0.35} filter="url(#ab-blur12)">?</text>
            <rect x={0} y={18} width={1920} height={10} fill={PAL.cyan} />
            <rect x={0} y={0} width={1920} height={70} fill={PAL.cyan} opacity={0.22} filter="url(#ab-blur30)" />
          </svg>
          <Bokeh seed={`${id}b`} n={14} colors={[PAL.pink, PAL.cyan, PAL.yellow]} rMin={10} rMax={26} area={{ x: 1180, y: 80, w: 600, h: 400 }} opacity={0.5} blur={3} />
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="subject">
        <FocusLayer zoom={zoom} focus={focus} carry={cam.c} p={1}>
          <svg width={1920} height={1080} style={SVG}>
            <rect x={HER.x - 190} y={HER.y - HER.h * 0.62} width={380} height={420} rx={70} fill={shade(PAL.violet, 0.35)} />
            <rect x={HER.x - 170} y={HER.y - HER.h * 0.62 + 16} width={340} height={60} rx={30} fill={PAL.violet} opacity={0.7} />
          </svg>
          <div style={{ position: "absolute", inset: 0, clipPath: `inset(0 0 ${1080 - DESK_Y - 6}px 0)` }}>
            <ExperiencerCharacter id="viewer" x={HER.x} y={HER.y} height={HER.h} look={LEAD} rim={PAL.cyan} drive={drive} lookAt={lookAt(frame)} timelineOffset={offset} />
          </div>
          <div style={{ position: "absolute", left: HER.x - 120, top: HER.y - HER.h - 40, width: 520, height: 640, borderRadius: "50%", background: `radial-gradient(ellipse at 70% 40%, ${rgba(PAL.cyan, 0.3 * screenLight)}, ${rgba(PAL.cyan, 0)} 65%)`, mixBlendMode: "screen" }} />
          <svg width={1920} height={1080} style={SVG}>
            <AskDefs />
            <rect x={-40} y={DESK_Y} width={2000} height={40} rx={10} fill={PAL.violet} />
            <rect x={-40} y={DESK_Y} width={2000} height={8} rx={4} fill={mix(PAL.violet, "#FFFFFF", 0.35)} />
            <rect x={-40} y={DESK_Y + 40} width={2000} height={300} fill={PAL.plum} />
            <rect x={-40} y={DESK_Y + 40} width={2000} height={6} fill={PAL.pink} opacity={0.8} />
            <rect x={250} y={DESK_Y - 96} width={84} height={96} rx={16} fill={PAL.yellow} />
            <rect x={250} y={DESK_Y - 96} width={84} height={14} rx={7} fill={shade(PAL.yellow, 0.25)} />
            <path d={`M 334 ${DESK_Y - 76} C 372 ${DESK_Y - 76}, 372 ${DESK_Y - 26}, 334 ${DESK_Y - 26}`} stroke={PAL.yellow} strokeWidth={12} fill="none" />
            <rect x={LAP.x - 30} y={LAP.y - 26} width={LAP.w + 60} height={LAP.h + 52} rx={22} fill={shade(PAL.deep, 0.55)} />
            <rect x={LAP.x - 30} y={LAP.y - 26} width={LAP.w + 60} height={LAP.h + 52} rx={22} fill="none" stroke={rgba(PAL.sky, 0.6)} strokeWidth={3} />
            <rect x={LAP.x - 60} y={LAP.y + LAP.h + 26} width={LAP.w + 120} height={DESK_Y - (LAP.y + LAP.h + 26)} rx={10} fill={shade(PAL.deep, 0.35)} />
            <rect x={LAP.x - 60} y={DESK_Y - 12} width={LAP.w + 120} height={12} rx={6} fill={PAL.sky} opacity={0.5} />
            <defs>
              <linearGradient id={`${id}scr`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor={PAL.blue} />
                <stop offset="1" stopColor={PAL.violet} />
              </linearGradient>
              <clipPath id={`${id}clip`}><rect x={LAP.x} y={LAP.y} width={LAP.w} height={LAP.h} rx={8} /></clipPath>
            </defs>
            <g clipPath={`url(#${id}clip)`}>
              <rect x={LAP.x} y={LAP.y} width={LAP.w} height={LAP.h} fill={`url(#${id}scr)`} />
              {screen}
            </g>
            <rect x={LAP.x - 40} y={LAP.y - 40} width={LAP.w + 80} height={LAP.h + 80} rx={30} fill={rgba(PAL.cyan, 0.12)} filter="url(#ab-blur30)" />
            {desk}
          </svg>
          {extra}
          <Motes seed={`${id}m`} n={36} color={PAL.sky} t={t} size={2.2} opacity={0.35} />
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="foreground">
        <FocusLayer zoom={zoom} focus={focus} carry={cam.c} p={1.3}>
          <Bokeh seed={`${id}fg`} n={6} colors={[PAL.pink, PAL.violet, PAL.cyan]} rMin={70} rMax={140} area={{ x: -100, y: 860, w: 2100, h: 260 }} opacity={0.3} blur={14} />
        </FocusLayer>
        <Grade shadows={PAL.plum} highlights={PAL.cyan} strength={0.3} />
      </DepthLayer>
    </TactileStage>
  );
};
