/**
 * S36 · Of Course It Was Dust (global 25734–25934, offset 25734)
 * labViolet · her HOME LAB (night-city window, she is "you") · locked-off deadpan wide, then a lean toward the whiteboard.
 * The morph out of S35's dust cloud lands on her laptop screen (still facing us, the −22 % dip on it). She is slumped
 * in the chair, half-lidded. "Of course": an eye-roll up to the ceiling. "it was": she reaches over and turns the laptop
 * away. "dust": she slaps the lid shut — a little puff of dust bursts out of it. "Which brings us to…": the camera
 * leans toward her whiteboard, where the seven circled stars and "7 / 5,000,000" wait.
 * Exit: zDive(the seven circled stars) → S37 (2024).
 */
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ExperiencerCharacter, ImpactBurst, POSES, springAt, springTrack, breathe, useCharacterDrive, skin, type CharacterLook, type PoseKey, type PoseParams } from "../../../components/hybrid-kit";
import { LabWall, Chair, Radio, DeskStuff, Desk, Headphones, ThermalCam, leadPoints, LEAD_AT, CAM_REST, WB, STARS, CIRCLED } from "../props/homelab";
import { BoardIdeas } from "../props/scifi";
import { LaptopSpin } from "../props/tabby";
import { P11, W11 } from "../cues";
import { LEAD } from "../lead";

const o = P11.S36.offset;
const L = (g: number) => g - o;
const BG_P = 0.85;
const C = (p: number, wx: number, wy: number) => {
  const s = Math.exp(0.9 * p);
  return { x: s * (wx - 960), y: s * (wy - 540), push: p };
};
const LAP = { x: 1170, y: 712 };
const SKIN = skin("peach");
const CAM0 = C(-0.02, 980, 560);
const LEAN_CAM = C(0.14, 700, 470);

/** her laptop screen on screen at S36's first frame — the morph lands here */
export const S36_LAPTOP_PATH = (() => {
  const s = Math.exp(0.9 * CAM0.push);
  const X = (x: number) => 960 - CAM0.x + s * (x - 960);
  const Y = (y: number) => 540 - CAM0.y + s * (y - 540);
  const x0 = X(LAP.x - 159), x1 = X(LAP.x + 159), y0 = Y(LAP.y - 114), y1 = Y(LAP.y + 114);
  const r = 22 * s;
  return `M ${x0 + r} ${y0} L ${x1 - r} ${y0} Q ${x1} ${y0} ${x1} ${y0 + r} L ${x1} ${y1 - r} Q ${x1} ${y1} ${x1 - r} ${y1} L ${x0 + r} ${y1} Q ${x0} ${y1} ${x0} ${y1 - r} L ${x0} ${y0 + r} Q ${x0} ${y0} ${x0 + r} ${y0} Z`;
})();

/** the seven circled stars on the whiteboard, on screen at the lean camera — the zDive dives here */
export const S36_BOARD_FOCUS = (() => {
  const c = CIRCLED.reduce((a, k) => ({ x: a.x + (WB.x + STARS[k].x * WB.w) / CIRCLED.length, y: a.y + (WB.y + STARS[k].y * WB.h) / CIRCLED.length }), { x: 0, y: 0 });
  const s = Math.exp(0.9 * LEAN_CAM.push * BG_P);
  return { x: (960 - LEAN_CAM.x * BG_P + s * (c.x - 960)) / 1920, y: (540 - LEAN_CAM.y * BG_P + s * (c.y - 540)) / 1080 };
})();

const SLUMP: PoseParams = { ...POSES.idle, lean: 7, headTilt: 12, headTurn: 0.15, brow: 0.7, browAngle: 0.35, eyeOpen: 0.5, smile: -0.2, armL: 22, foreL: 150, armR: 26, foreR: 60 };
const ROLL: PoseParams = { ...SLUMP, lean: 3, headTilt: -8, headTurn: 0.05, brow: 1.0, browAngle: 0.1, eyeOpen: 0.75, smile: -0.1 };
const REACH: PoseParams = { ...SLUMP, lean: 6, headTilt: 4, headTurn: 0.3, brow: 0.6, browAngle: 0.2, eyeOpen: 0.55, smile: -0.1, armR: 50, foreR: -40 };
const SLAP: PoseParams = { ...REACH, lean: 8, armR: 40, foreR: -10, eyeOpen: 0.4, brow: 0.5 };
const FLAT: PoseParams = { ...SLUMP, lean: 3, headTilt: 6, headTurn: 0.1, brow: 0.75, browAngle: 0.25, eyeOpen: 0.6, smile: 0.05, shrug: 0.4 };

export const S36OfCourseItWasDust: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const reactions: PoseKey[] = [
    { frame: 0, pose: SLUMP },
    { frame: L(W11.of) - 6, pose: ROLL },
    { frame: L(W11.it3) - 16, pose: REACH },
    { frame: L(W11.dust3) - 6, pose: SLAP },
    { frame: L(W11.dust3End) - 6, pose: FLAT },
  ];
  const raw = useCharacterDrive("viewer", reactions, o);
  // her own arms and deadpan face on her line (not the generic talking arms / lowered talking brows)
  const arms = springTrack(frame, fps, reactions.map((r) => {
    const q = r.pose as PoseParams;
    return { frame: r.frame, value: { armL: q.armL, foreL: q.foreL, armR: q.armR, foreR: q.foreR, brow: q.brow, browAngle: q.browAngle, eyeOpen: q.eyeOpen }, preset: "SNAPPY_POP" as const };
  }));
  const pose: PoseParams = { ...raw.pose, ...arms, brow: arms.brow + (raw.pose.brow - POSES.talking.brow) * 0.2 };
  const drive = { ...raw, pose };
  const pts = leadPoints(pose, LEAD_AT.x, LEAD_AT.y, LEAD_AT.h);
  const lookAt = frame < L(W11.of) - 6 ? { x: 0.5, y: 0.45 } : frame < L(W11.it3) - 16 ? { x: 0.15, y: -0.9 } : frame < L(W11.dust3End) - 6 ? { x: 0.6, y: 0.4 } : { x: 0.05, y: 0.05 };

  // laptop: turned away on "it was", slapped shut on "dust"
  const spin = 1 - Math.min(1, springAt(frame, fps, "SNAPPY_POP", L(W11.it3) - 12));
  const shut = Math.min(1, springAt(frame, fps, "HEAVY_SLAM", L(W11.dust3) - 6));
  const puffAt = L(W11.dust3) - 2;
  const handOn = frame >= L(W11.it3) - 10 && frame < L(W11.dust3End) - 2;

  const cam = springTrack(frame, fps, [
    { frame: 0, value: CAM0 },
    { frame: L(W11.dust3) + 8, value: LEAN_CAM, preset: "TACTILE_WEIGHT" as const },
  ]);
  const shake = frame > puffAt && frame < puffAt + 14 ? 3 * Math.sin((frame - puffAt) * 2.1) * (1 - (frame - puffAt) / 14) : 0;

  return (
    <TactileStage mode="labViolet" camera={{ ...cam, y: cam.y + shake, roll: 0.25 * breathe(frame, fps, 7, "s36roll") }} baseColor="#1E1650" palette={{ shadow: "#120C34", accents: ["#FFE9A6", "#2FD5C8", "#E2368F"] }} vignette={0.5}>
      <DepthLayer depth="background" parallax={BG_P}>
        <LabWall frame={frame} />
        <BoardIdeas rings={[1, 1, 1, 1, 1, 1, 1]} bolt={1} q={1} frame={frame} />
      </DepthLayer>
      <DepthLayer depth="subject" parallax={1}>
        <Chair x={LEAD_AT.x} />
        <ExperiencerCharacter id="viewer" x={LEAD_AT.x} y={LEAD_AT.y} height={LEAD_AT.h} look={LEAD as CharacterLook} rim="#FFE9A6" drive={drive} lookAt={lookAt} />
        <Headphones head={pts.head} headR={pts.headR} tilt={pts.tilt} down={1} neck={pts.neck} />
        <Desk />
        <Radio frame={frame} staticAmp={0.15} antennaTilt={70} />
        <DeskStuff frame={frame} noLaptop />
        <ThermalCam x={CAM_REST.x} y={CAM_REST.y} s={0.46} rot={-12} />
        <LaptopSpin x={LAP.x} y={LAP.y} spin={spin} frame={frame} lift={0} shut={shut} />
        {handOn ? (
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <circle cx={pts.handR.x} cy={pts.handR.y} r={pts.scale * 17} fill={SKIN.base} />
            <circle cx={pts.handR.x - 4} cy={pts.handR.y - 4} r={pts.scale * 7} fill={SKIN.light} opacity={0.6} />
          </svg>
        ) : null}
        {/* the puff of dust out of the shut lid */}
        {frame > puffAt && frame < puffAt + 70 ? (
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            {Array.from({ length: 9 }, (_, i) => {
              const t = (frame - puffAt) / 70;
              const side = i % 2 ? 1 : -1;
              const k = Math.floor(i / 2);
              const x = LAP.x + side * (60 + 130 * Math.sqrt(t) * (0.6 + 0.2 * k));
              const y = LAP.y + 96 - 70 * Math.sqrt(t) * (0.5 + 0.25 * k) - 20 * t;
              return <circle key={i} cx={x} cy={y} r={(18 + 8 * k) * (0.5 + t)} fill="#D9C3A0" opacity={0.55 * (1 - t)} />;
            })}
          </svg>
        ) : null}
        <ImpactBurst at={puffAt} x={LAP.x} y={LAP.y + 96} color="#D9C3A0" dust="#F2E2C4" radius={150} particles={12} flatten={0.6} seed="s36" />
      </DepthLayer>
    </TactileStage>
  );
};
