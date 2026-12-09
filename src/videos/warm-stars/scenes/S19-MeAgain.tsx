/**
 * S19 · Me Again (global 13960–14431, offset 13960; Part 7 continues through this window)
 * labViolet · her HOME LAB, now the alien engineer's lab · window insert → lateral pan into a two-plane
 * close-up with rack focus (her face foreground-left, the window right).
 * The Type II star became a red dwarf and lands in her window: outside is the alien world of Part 1 (red
 * star, dome skyline, her first gold mirrors). She has been gazing out; on "Me again?" she turns to us,
 * hand to her chest (focus racks to her). "You again.": a resigned grin and shrug. "Your mirrors work":
 * focus racks back, the mirrors glint one by one. "But you need billions more": the sky fills with the
 * dotted outlines of the swarm still to build; her eyes go wide; slow push toward the window.
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ExperiencerCharacter, KineticWrapper, Glow, POSES, springAt, springTrack, breathe, useCharacterDrive, type CharacterLook, type PoseKey, type PoseParams } from "../../../components/hybrid-kit";
import { LabWall, Chair, Radio, DeskStuff, Desk, Headphones, ThermalCam, leadPoints, LEAD_AT, CAM_REST } from "../props/homelab";
import { BoardIdeas } from "../props/scifi";
import { AlienWindow, AWIN, RED_STAR } from "../props/alienwindow";
import { Chip } from "../props/space";
import { P6, W6 } from "../cues";
import { LEAD } from "../lead";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const BG_P = 0.85;
const P0 = 0.6;
const S_BG0 = Math.exp(P0 * BG_P * 0.9);
const WIN_SCREEN = { x: 960, y: 470 };
const CAM0 = {
  x: (960 + S_BG0 * (AWIN.x + AWIN.w / 2 - 960) - WIN_SCREEN.x) / BG_P,
  y: (540 + S_BG0 * (AWIN.y + AWIN.h / 2 - 540) - WIN_SCREEN.y) / BG_P,
};
/** the red star on screen at frame 0 (morph target) */
const STAR0 = { x: 960 - CAM0.x * BG_P + S_BG0 * (RED_STAR.x - 960), y: 540 - CAM0.y * BG_P + S_BG0 * (RED_STAR.y - 540), r: RED_STAR.r * S_BG0 };
export const S19_STAR_PATH = `M ${STAR0.x - STAR0.r} ${STAR0.y} A ${STAR0.r} ${STAR0.r} 0 1 0 ${STAR0.x + STAR0.r} ${STAR0.y} A ${STAR0.r} ${STAR0.r} 0 1 0 ${STAR0.x - STAR0.r} ${STAR0.y} Z`;

const o = P6.S19.offset;
const L = (g: number) => g - o;
const ARMS = { armL: 8, foreL: 30, armR: 8, foreR: 30 };
const GAZE: PoseParams = { ...POSES.idle, ...ARMS, lean: 2, headTurn: 0.45, headTilt: -8, brow: 0.35, eyeOpen: 1, smile: 0.1 };
const ME: PoseParams = { ...POSES.curious, armL: 16, foreL: 142, armR: 8, foreR: 30, lean: -2, headTurn: -0.05, headTilt: 6, brow: 0.9, browAngle: 0.35, eyeOpen: 1.2, smile: 0.05 };
const SHRUG: PoseParams = { ...POSES.idle, armL: 30, foreL: 60, armR: 30, foreR: 60, lean: 0, headTurn: 0.05, headTilt: 9, brow: 0.4, browAngle: 0.5, eyeOpen: 0.8, smile: 0.45, shrug: 0.7 };
const BACK: PoseParams = { ...GAZE, smile: 0.35, brow: 0.5 };
const WIDE: PoseParams = { ...POSES.shocked, ...ARMS, lean: -4, headTurn: 0.4, headTilt: -6, eyeOpen: 1.3, jaw: 0.25, shrug: 0.3, smile: -0.1 };

export const S19MeAgain: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const reactions: PoseKey[] = [
    { frame: 0, pose: GAZE },
    { frame: L(W6.me) - 14, pose: ME },
    { frame: L(W6.you) + 6, pose: { ...SHRUG, shrug: 0.7 } },
    { frame: L(W6.you) + 34, pose: { ...SHRUG, shrug: 0 } },
    { frame: L(W6.mirrors) - 6, pose: BACK },
    { frame: L(W6.billions) - 6, pose: WIDE },
  ];
  const raw = useCharacterDrive("viewer", reactions, o);
  // her line is a gesture of her own (hand to her chest), not the generic talking arm
  const meW = springAt(frame, fps, "SNAPPY_POP", L(W6.me) - 14) - springAt(frame, fps, "TACTILE_WEIGHT", L(W6.you) + 4);
  const arm = (k: "armL" | "foreL" | "armR" | "foreR") => raw.pose[k] + (ME[k] - raw.pose[k]) * Math.max(0, Math.min(1, meW));
  const pose = { ...raw.pose, armL: arm("armL"), foreL: arm("foreL"), armR: arm("armR"), foreR: arm("foreR") };
  const drive = { ...raw, pose };
  const pts = leadPoints(pose, LEAD_AT.x, LEAD_AT.y, LEAD_AT.h);
  const lookAt = frame < L(W6.me) - 14 ? { x: 0.7, y: -0.5 } : frame < L(W6.mirrors) - 6 ? { x: 0, y: 0.05 } : { x: 0.75, y: -0.45 };

  const cam = springTrack(frame, fps, [
    { frame: 0, value: { x: CAM0.x, y: CAM0.y, push: P0 } },
    { frame: 34, value: { x: 260, y: 90, push: 0.72 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W6.billions) - 10, value: { x: 420, y: -60, push: 0.78 }, preset: "TACTILE_WEIGHT" },
  ]);

  // rack focus: window sharp → her sharp on "Me again?" → window sharp again on "mirrors work"
  const toHer = interpolate(frame, [L(W6.me) - 18, L(W6.me) + 2], [0, 1], clamp) * (1 - interpolate(frame, [L(W6.mirrors) - 16, L(W6.mirrors) + 4], [0, 1], clamp));
  const bgBlur = 6 * toHer;
  const fgBlur = 4.5 * (1 - toHer) * interpolate(frame, [10, 40], [0, 1], clamp);

  const glints = interpolate(frame, [L(W6.mirrors) - 4, L(W6.work) + 30], [0, 1], clamp);
  const ghosts = interpolate(frame, [L(W6.billions) - 8, L(W6.more2End) + 6], [0, 1], clamp);

  return (
    <TactileStage mode="labViolet" camera={{ ...cam, roll: 0.25 * breathe(frame, fps, 7, "s19roll") }} baseColor="#1E1650" palette={{ shadow: "#120C34", accents: ["#FF6A4A", "#2FD5C8", "#E2368F"] }} vignette={0.5}>
      <DepthLayer depth="background" parallax={BG_P} style={{ filter: bgBlur > 0.1 ? `blur(${bgBlur}px)` : undefined }}>
        <LabWall frame={frame} />
        <AlienWindow frame={frame} glints={glints} ghosts={ghosts} />
        <BoardIdeas rings={[1, 1, 1, 1, 1, 1, 1]} bolt={1} q={1} frame={frame} />
        <Glow x={400} y={330} radius={200} color="#FF9A3A" core="#FFE9C2" intensity={0.35 + 0.1 * Math.sin(frame / 10)} halo={2.2} />
        <Glow x={RED_STAR.x} y={RED_STAR.y + 40} radius={260} color="#E3164E" core="#FF8A5A" intensity={0.22} halo={2.4} />
      </DepthLayer>
      <DepthLayer depth="subject" style={{ filter: fgBlur > 0.1 ? `blur(${fgBlur}px)` : undefined }}>
        <Chair x={LEAD_AT.x} />
        <ExperiencerCharacter id="viewer" x={LEAD_AT.x} y={LEAD_AT.y} height={LEAD_AT.h} look={LEAD as CharacterLook} rim="#FF8A5A" drive={drive} lookAt={lookAt} />
        <Headphones head={pts.head} headR={pts.headR} tilt={pts.tilt} down={1} neck={pts.neck} />
        <Desk />
        <Radio frame={frame} staticAmp={0.3} antennaTilt={70} />
        <DeskStuff frame={frame} />
        <ThermalCam x={CAM_REST.x} y={CAM_REST.y} s={0.46} rot={-12} />
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        <KineticWrapper delay={L(W6.work) - 4} exitAt={L(W6.billions) - 10} preset="SNAPPY_POP" style={{ left: 1330, top: 640 }} origin="0% 50%" from={{ x: -20, y: 0 }}>
          <Chip text="mirrors ✓" size={34} color="#2A0E44" bg="#FFE36A" />
        </KineticWrapper>
        <KineticWrapper delay={L(W6.billions) + 4} preset="HEAVY_SLAM" style={{ left: 1300, top: 690 }} origin="0% 50%" from={{ x: -30, y: 0 }}>
          <Chip text="need: billions more" size={44} color="#2A0E44" bg="#FFB45A" />
        </KineticWrapper>
      </DepthLayer>
    </TactileStage>
  );
};
