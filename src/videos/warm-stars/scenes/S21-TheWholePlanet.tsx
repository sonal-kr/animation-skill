/**
 * S21 · The Whole Planet (global 15012–15290, offset 15012)
 * labViolet (dusk crimson outside) · reverse angle: OUTSIDE her home-lab window, slow push in.
 * The whip lands on the dome wall of her house at dusk; she is at the window, looking up at the sky where
 * the small rocky planet hangs. "The whole planet?": hands up, eyebrows up, leaning to the glass.
 * Narrator, deadpan: "The whole planet." — her hands come down, a gulp, a slow resigned nod. The camera
 * drifts to the glass, where the red star and the little planet are reflected → zDive into the planet.
 * (Home-lab rule kept: she is in her own lab; we only moved the camera outside.)
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ExperiencerCharacter, POSES, springAt, springTrack, breathe, useCharacterDrive, type CharacterLook, type PoseKey, type PoseParams } from "../../../components/hybrid-kit";
import { DuskSky, LabInterior, HouseWall, GlassReflection, Fronds, XWIN, REFL_PLANET } from "../props/exterior";
import { P7, W7 } from "../cues";
import { LEAD } from "../lead";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const o = P7.S21.offset;
const L = (g: number) => g - o;
const HER = { x: 790, y: 1340, h: 1000 };
const CLIP = `inset(${XWIN.y}px ${1920 - XWIN.x - XWIN.w}px ${1080 - XWIN.y - XWIN.h}px ${XWIN.x}px round ${XWIN.rx}px)`;

const CAM_KEYS = [
  { frame: 0, value: { x: 0, y: 30, push: -0.05 } },
  { frame: 8, value: { x: -70, y: -10, push: 0.2 }, preset: "TACTILE_WEIGHT" as const },
  { frame: L(W7.whole2) + 10, value: { x: 160, y: -110, push: 0.42 }, preset: "TACTILE_WEIGHT" as const },
];
const camAt = (frame: number) => springTrack(frame, 60, CAM_KEYS);
const toScreen = (p: { x: number; y: number }, c: { x: number; y: number; push: number }) => {
  const s = Math.exp(0.9 * c.push);
  return { x: 960 - c.x + s * (p.x - 960), y: 540 - c.y + s * (p.y - 540) };
};
/** the reflected planet on screen when the dive starts */
export const S21_PLANET_FOCUS = (() => {
  const p = toScreen(REFL_PLANET, camAt(P7.S21.duration - P7.S21.out));
  return { x: p.x / 1920, y: p.y / 1080 };
})();

const UP: PoseParams = { ...POSES.idle, armL: 10, foreL: 10, armR: 10, foreR: 10, lean: 1, headTurn: 0.3, headTilt: -12, brow: 0.45, eyeOpen: 1.1, smile: 0.1 };
const WHOA: PoseParams = { ...POSES.shocked, lean: 3, headTurn: 0.15, headTilt: -8, brow: 1, browAngle: 0.45, eyeOpen: 1.35, jaw: 0.4, armL: 42, foreL: 140, armR: 42, foreR: 140, shrug: 0.5 };
const GULP: PoseParams = { ...POSES.idle, armL: 14, foreL: 40, armR: 14, foreR: 40, lean: -1, headTurn: 0.1, headTilt: 4, brow: 0.6, browAngle: 0.6, eyeOpen: 1.0, smile: -0.25, jaw: 0, shrug: 0.25 };
const OKAY: PoseParams = { ...POSES.determined, armL: 18, foreL: 100, armR: 18, foreR: 100, lean: 1, headTurn: 0.2, headTilt: -4, eyeOpen: 1, smile: 0.3, brow: 0.1, browAngle: -0.4, stance: 4, crouch: 0 };

export const S21TheWholePlanet: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cam = camAt(frame);

  const reactions: PoseKey[] = [
    { frame: 0, pose: UP },
    { frame: L(W7.whole) - 12, pose: WHOA },
    { frame: L(W7.whole2) + 4, pose: GULP },
    { frame: L(W7.whole2End) - 20, pose: OKAY },
  ];
  const raw = useCharacterDrive("viewer", reactions, o);
  // her line keeps her own "whoa" hands (not the generic talking arm)
  const wW = springAt(frame, fps, "SNAPPY_POP", L(W7.whole) - 12) - springAt(frame, fps, "TACTILE_WEIGHT", L(W7.whole2) + 2);
  const arm = (k: "armL" | "foreL" | "armR" | "foreR") => raw.pose[k] + (WHOA[k] - raw.pose[k]) * Math.max(0, Math.min(1, wW));
  // a slow nod during "The whole planet."
  const nodT = frame - (L(W7.whole2) + 30);
  const nod = nodT > 0 && nodT < 70 ? Math.sin((nodT / 70) * Math.PI * 2) * 6 : 0;
  const pose = { ...raw.pose, armL: arm("armL"), foreL: arm("foreL"), armR: arm("armR"), foreR: arm("foreR"), headTilt: raw.pose.headTilt + nod };
  const drive = { ...raw, pose };
  const lookAt = frame < L(W7.whole2) + 4 ? { x: 0.35, y: -0.6 } : frame < L(W7.whole2End) - 20 ? { x: 0.1, y: -0.1 } : { x: 0.4, y: -0.5 };

  const refl = 0.55 + 0.45 * interpolate(frame, [L(W7.whole2), L(W7.whole2) + 40], [0, 1], clamp);
  const innerDx = -cam.x * 0.12;

  return (
    <TactileStage mode="labViolet" camera={{ ...cam, roll: 0.3 * breathe(frame, fps, 8, "s21roll") }} baseColor="#1A0830" palette={{ shadow: "#12061E", accents: ["#FF8A5A", "#2FD5C8", "#FFE36A"] }} vignette={0.5}>
      <DepthLayer depth="background" parallax={0.35}>
        <DuskSky frame={frame} glints={1} />
      </DepthLayer>
      <DepthLayer depth="subject" parallax={1}>
        <div style={{ position: "absolute", inset: 0, clipPath: CLIP }}>
          <div style={{ position: "absolute", inset: 0, filter: "blur(2.5px)" }}>
            <LabInterior frame={frame} dx={innerDx} />
          </div>
          <ExperiencerCharacter id="viewer" x={HER.x} y={HER.y} height={HER.h} look={LEAD as CharacterLook} rim="#FF8A5A" drive={drive} lookAt={lookAt} />
        </div>
        <HouseWall frame={frame} />
        <GlassReflection frame={frame} refl={refl} />
      </DepthLayer>
      <DepthLayer depth="foreground" parallax={1.4}>
        <Fronds frame={frame} />
      </DepthLayer>
    </TactileStage>
  );
};
