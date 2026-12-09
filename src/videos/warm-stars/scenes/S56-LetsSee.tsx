/**
 * S56 · Let's See (global 37258–37466, offset 37258)
 * labViolet · her HOME LAB as the alien engineer · opens locked on the laptop (the telescope's yellow star landed there)
 * → snap pull back to her → push straight back into the screen.
 * "Let's see what they've got.": she leans in, rubbing her hands, a mischievous grin (her line, lip-synced).
 * "You'd see a normal star.": a scan line sweeps the card, a plain "normal star" tag, she squints at it.
 * Exit: zDive into the laptop screen → S57.
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ExperiencerCharacter, KineticWrapper, Glow, POSES, springTrack, breathe, useCharacterDrive, type CharacterLook, type PoseKey, type PoseParams } from "../../../components/hybrid-kit";
import { LabWall, Chair, Radio, DeskStuff, Desk, Headphones, ThermalCam, leadPoints, LEAD_AT, CAM_REST } from "../props/homelab";
import { BoardIdeas } from "../props/scifi";
import { AlienWindow, RED_STAR } from "../props/alienwindow";
import { Chip } from "../props/space";
import { OpenLaptop } from "../props/probe";
import { SunCard, circlePath } from "../props/lookback";
import { LAP14 } from "./S48-ProbeLaunched";
import { P15, W15 } from "../cues";
import { LEAD } from "../lead";

const o = P15.S56.offset;
const L = (g: number) => g - o;
const BG_P = 0.85;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const C = (p: number, wx: number, wy: number) => {
  const s = Math.exp(0.9 * p);
  return { x: s * (wx - 960), y: s * (wy - 540), push: p };
};
const CARD_S = 0.72;
const STAR = { x: LAP14.x, y: LAP14.y + 8 * CARD_S, r: 18 * CARD_S };
const P0 = 1.33;
/** the yellow star on the laptop at S56's first frame (morph target) */
export const S56_STAR_PATH = circlePath(960, 540, STAR.r * Math.exp(0.9 * P0));
export const S56_FOCUS = { x: 0.5, y: 0.5 };

const EAGER: PoseParams = { ...POSES.idle, armL: 34, foreL: 118, armR: 34, foreR: 118, lean: 7, headTilt: 4, headTurn: 0.3, brow: 0.6, browAngle: -0.35, eyeOpen: 1.0, smile: 0.8 };
const SQUINT: PoseParams = { ...POSES.idle, armL: 12, foreL: 40, armR: 40, foreR: 60, lean: 9, headTilt: 6, headTurn: 0.45, brow: 0.2, browAngle: -0.2, eyeOpen: 0.6, smile: 0.2 };

export const S56LetsSee: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const keys: PoseKey[] = [
    { frame: 0, pose: EAGER },
    { frame: L(W15.youd) + 4, pose: SQUINT },
  ];
  const raw = useCharacterDrive("viewer", keys, o);
  // keep her own arms + brows during her line (the talking pose would lower them); hands rub together
  const own = springTrack(frame, fps, keys.map((r) => {
    const q = r.pose as PoseParams;
    return { frame: r.frame, value: { armL: q.armL, foreL: q.foreL, armR: q.armR, foreR: q.foreR, lean: q.lean, brow: q.brow, browAngle: q.browAngle, eyeOpen: q.eyeOpen, smile: q.smile }, preset: "SNAPPY_POP" as const };
  }));
  const rub = frame < L(W15.gotEnd) ? 9 * Math.sin(frame / 2.6) : 0;
  const pose: PoseParams = { ...raw.pose, ...own, foreL: own.foreL + rub, foreR: own.foreR - rub };
  const drive = { ...raw, pose };
  const pts = leadPoints(pose, LEAD_AT.x, LEAD_AT.y, LEAD_AT.h);
  const lookAt = { x: 0.75, y: 0.3 };

  const cam = springTrack(frame, fps, [
    { frame: 0, value: C(P0, STAR.x, STAR.y) },
    { frame: 4, value: C(0.22, 1110, 620), preset: "SNAPPY_POP" as const },
    { frame: L(W15.normal) - 6, value: C(1.45, LAP14.x, LAP14.y), preset: "TACTILE_WEIGHT" as const },
  ]);
  const scan = interpolate(frame, [L(W15.youd), L(W15.normal) + 10], [0, 1], clamp);

  return (
    <TactileStage mode="labViolet" camera={{ ...cam, roll: 0.25 * breathe(frame, fps, 7, "s56roll") }} baseColor="#1E1650" palette={{ shadow: "#120C34", accents: ["#FF6A4A", "#2FD5C8", "#FFE36A"] }} vignette={0.5}>
      <DepthLayer depth="background" parallax={BG_P}>
        <LabWall frame={frame} />
        <AlienWindow frame={frame} glints={1} ghosts={0} built={1} bright={1} />
        <BoardIdeas rings={[1, 1, 1, 1, 1, 1, 1]} bolt={1} q={1} frame={frame} />
        <Glow x={400} y={330} radius={200} color="#FF9A3A" core="#FFE9C2" intensity={0.5} halo={2.2} />
        <Glow x={RED_STAR.x} y={RED_STAR.y + 40} radius={260} color="#E3164E" core="#FF8A5A" intensity={0.32} halo={2.4} />
      </DepthLayer>
      <DepthLayer depth="subject" parallax={1}>
        <Chair x={LEAD_AT.x} />
        <ExperiencerCharacter id="viewer" x={LEAD_AT.x} y={LEAD_AT.y} height={LEAD_AT.h} look={LEAD as CharacterLook} rim="#FFE36A" drive={drive} lookAt={lookAt} />
        <Headphones head={pts.head} headR={pts.headR} tilt={pts.tilt} down={1} neck={pts.neck} />
        <Desk />
        <Radio frame={frame} staticAmp={0.15} antennaTilt={70} />
        <DeskStuff frame={frame} noLaptop />
        <ThermalCam x={CAM_REST.x} y={CAM_REST.y} s={0.46} rot={-12} />
        <OpenLaptop x={LAP14.x} y={LAP14.y} id="s56lap">
          <g transform={`scale(${CARD_S})`}>
            <SunCard frame={frame} ring={0} scan={scan} id="s56card" />
          </g>
        </OpenLaptop>
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        <KineticWrapper delay={L(W15.normal) - 4} preset="HEAVY_SLAM" style={{ left: 960, top: 170 }} origin="50% 50%" from={{ x: 0, y: -30 }}>
          <div style={{ transform: "translate(-50%, -50%)" }}>
            <Chip text="a normal star" size={50} color="#2A0E44" bg="#FFE36A" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
      </DepthLayer>
    </TactileStage>
  );
};
