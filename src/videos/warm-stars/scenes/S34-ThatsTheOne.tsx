/**
 * S34 · That's the One (global 24800–25005, offset 24800; Part 11 continues here with "It wasn't.")
 * labViolet · her HOME LAB (night-city window, she is "you" again) · whip arrival on a lean-in → snap crash-zoom.
 * The whip lands on her leaning into her laptop, eyes wide. "Okay": she shoots up out of her chair, hands up.
 * "That's it": she grabs the laptop and spins it round to face us — the light curve with its −22 % dip.
 * "That's the one!": she jabs a finger at the screen, the camera crash-zooms in, a ring bursts off the dip.
 *
 * Part 11 tail (global 25005–25155): the scene runs on past its end. "It wasn't.": her smile falls, brows go up and
 * worried, the finger drops and she sinks back into the chair; the laptop settles, the camera eases back.
 * Exit (Part 11): zDive into the laptop screen (S34T_FOCUS).
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ExperiencerCharacter, Glow, ImpactBurst, POSES, springAt, springTrack, breathe, useCharacterDrive, skin, type CharacterLook, type PoseKey, type PoseParams } from "../../../components/hybrid-kit";
import { LabWall, Chair, Radio, DeskStuff, Desk, Headphones, ThermalCam, leadPoints, LEAD_AT, CAM_REST } from "../props/homelab";
import { BoardIdeas } from "../props/scifi";
import { LaptopSpin } from "../props/tabby";
import { P10, W10, W11 } from "../cues";
import { LEAD } from "../lead";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const o = P10.S34.offset;
const L = (g: number) => g - o;
const BG_P = 0.85;
const C = (p: number, wx: number, wy: number) => {
  const s = Math.exp(0.9 * p);
  return { x: s * (wx - 960), y: s * (wy - 540), push: p };
};
const LAP = { x: 1170, y: 712 };
const SKIN = skin("peach");
/** Part 11 tail camera (from "It wasn't." to the dive) and where the laptop screen sits on screen, for the zDive */
const S34T_CAM = C(0.3, 1080, 680);
export const S34T_FOCUS = (() => {
  const s = Math.exp(0.9 * S34T_CAM.push);
  return { x: (960 - S34T_CAM.x + s * (LAP.x - 960)) / 1920, y: (540 - S34T_CAM.y + s * (LAP.y - 540)) / 1080 };
})();

const LEAN: PoseParams = { ...POSES.curious, lean: 9, headTilt: 8, headTurn: 0.3, brow: 0.95, browAngle: 0.05, eyeOpen: 1.3, pupil: 0.9, smile: 0.1, armL: 20, foreL: 150, armR: 30, foreR: 30 };
const UP: PoseParams = { ...POSES.shocked, lean: -3, smile: 0.75, jaw: 0.45, eyeOpen: 1.3, browAngle: 0.1 };
const GRAB: PoseParams = { ...POSES.idle, lean: 4, headTilt: -3, headTurn: 0.3, brow: 1, browAngle: 0.12, eyeOpen: 1.25, smile: 0.9, jaw: 0.3, armL: 38, foreL: 150, armR: 45, foreR: -60 };
const DEFLATE: PoseParams = { ...POSES.sad, lean: 4, headTilt: 10, headTurn: 0.2, brow: 1.05, browAngle: 0.75, eyeOpen: 0.85, smile: -0.35, jaw: 0, armL: 22, foreL: 150, armR: 26, foreR: 60 };
const POINT: PoseParams = { ...POSES.pointing, headTilt: -5, headTurn: 0.1, brow: 1, browAngle: 0.1, eyeOpen: 1.25, smile: 1, jaw: 0.45, armL: 38, foreL: 150, armR: 90, foreR: 20 };

export const S34ThatsTheOne: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prog = (a: number, b: number) => interpolate(frame, [a, b], [0, 1], clamp);

  const reactions: PoseKey[] = [
    { frame: 0, pose: LEAN },
    { frame: L(W10.okay) - 8, pose: UP },
    { frame: L(W10.thats) - 8, pose: GRAB },
    { frame: L(W10.thats2) - 6, pose: POINT },
    { frame: L(W11.it) - 2, pose: DEFLATE },
  ];
  const raw = useCharacterDrive("viewer", reactions, o);
  // her own gestures and face on her line (not the generic talking arms / lowered talking brows)
  const arms = springTrack(frame, fps, reactions.map((r) => {
    const q = r.pose as PoseParams;
    return { frame: r.frame, value: { armL: q.armL, foreL: q.foreL, armR: q.armR, foreR: q.foreR, brow: q.brow, browAngle: q.browAngle, eyeOpen: q.eyeOpen }, preset: "SNAPPY_POP" as const };
  }));
  const pose: PoseParams = { ...raw.pose, ...arms, brow: arms.brow + (raw.pose.brow - POSES.talking.brow) * 0.3 };
  const drive = { ...raw, pose };

  // she shoots up out of the chair
  const rise = springAt(frame, fps, "SNAPPY_POP", L(W10.okay) - 8);
  const sink = springAt(frame, fps, "TACTILE_WEIGHT", L(W11.wasnt) - 14);
  const leadY = LEAD_AT.y - 70 * rise + 70 * sink;
  const pts = leadPoints(pose, LEAD_AT.x, leadY, LEAD_AT.h);
  const lookAt = frame < L(W10.okay) - 8 ? { x: 0.6, y: 0.3 } : frame < L(W10.thats2) - 6 ? { x: 0.05, y: -0.05 } : frame < L(W11.it) - 2 ? { x: 0.1, y: 0 } : { x: 0.45, y: 0.35 };

  // the laptop spins round
  const spin = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W10.it2) - 26));
  const lift = 26 * Math.min(1, springAt(frame, fps, "SNAPPY_POP", L(W10.thats) - 4)) * (1 - Math.min(1, sink));
  const screenO = spin > 0.5 ? prog(L(W10.it2) - 10, L(W10.it2) + 10) : 0;
  const jab = springAt(frame, fps, "ELASTIC_SQUASH", L(W10.one3) - 6);

  // camera: lean-in medium → crash-zoom on "the one"
  const cam = springTrack(frame, fps, [
    { frame: 0, value: C(0.16, 1000, 650) },
    { frame: L(W10.okay) - 8, value: C(0.1, 1000, 610), preset: "SNAPPY_POP" as const },
    { frame: L(W10.thats2) - 8, value: C(0.42, 1090, 660), preset: "HEAVY_SLAM" as const },
    { frame: L(W11.it) - 4, value: S34T_CAM, preset: "TACTILE_WEIGHT" as const },
  ]);

  return (
    <TactileStage mode="labViolet" camera={{ ...cam, roll: 0.3 * breathe(frame, fps, 7, "s34roll") }} baseColor="#1E1650" palette={{ shadow: "#120C34", accents: ["#FFE9A6", "#2FD5C8", "#FF5A7A"] }} vignette={0.5}>
      <DepthLayer depth="background" parallax={BG_P}>
        <LabWall frame={frame} />
        <BoardIdeas rings={[1, 1, 1, 1, 1, 1, 1]} bolt={1} q={1} frame={frame} />
      </DepthLayer>
      <DepthLayer depth="subject" parallax={1}>
        <Chair x={LEAD_AT.x} />
        <ExperiencerCharacter id="viewer" x={LEAD_AT.x} y={leadY} height={LEAD_AT.h} look={LEAD as CharacterLook} rim="#FFE9A6" drive={drive} lookAt={lookAt} />
        <Headphones head={pts.head} headR={pts.headR} tilt={pts.tilt} down={1} neck={pts.neck} />
        <Desk />
        <Radio frame={frame} staticAmp={0.2} antennaTilt={70} />
        <DeskStuff frame={frame} noLaptop />
        <ThermalCam x={CAM_REST.x} y={CAM_REST.y} s={0.46} rot={-12} />
        {screenO > 0.01 ? <Glow x={LAP.x} y={LAP.y - lift} radius={150} color="#FFE9A6" core="#FFFFFF" intensity={0.25 * screenO + 0.25 * Math.max(0, Math.min(1, jab))} halo={2.2} /> : null}
        <LaptopSpin x={LAP.x} y={LAP.y} spin={spin} frame={frame} lift={lift} />
        {/* her hand on the laptop (in front of the lid): gripping the edge, then a pointing finger */}
        {frame >= L(W10.thats) - 8 && frame < L(W11.wasnt) ? (
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            {frame >= L(W10.thats2) - 6 && frame < L(W11.it) + 6 ? (
              <g transform={`translate(${pts.handR.x} ${pts.handR.y}) rotate(${-12 + 6 * Math.sin(Math.min(1, Math.max(0, jab)) * Math.PI)})`}>
                <rect x={-4} y={-pts.scale * 9} width={pts.scale * 46} height={pts.scale * 16} rx={pts.scale * 8} fill={SKIN.base} />
              </g>
            ) : null}
            <circle cx={pts.handR.x} cy={pts.handR.y} r={pts.scale * 17} fill={SKIN.base} />
            <circle cx={pts.handR.x - 4} cy={pts.handR.y - 4} r={pts.scale * 7} fill={SKIN.light} opacity={0.6} />
          </svg>
        ) : null}
        <ImpactBurst at={L(W10.one3) - 4} x={LAP.x + 64} y={LAP.y - lift} color="#FF5A7A" dust="#FFE9A6" radius={230} particles={14} flatten={1} seed="s34" />
      </DepthLayer>
    </TactileStage>
  );
};
