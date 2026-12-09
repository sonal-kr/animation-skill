/**
 * S51 · Not Aliens (global 34234–34618, offset 34234)
 * labViolet · her HOME LAB · a static medium two-shot (her + the laptop) with a slow drift → a comic snap push on the bite.
 * Callback to S44: the blazing galaxy morphs into the hot dog she hid under the desk — it's back in her hand.
 * The laptop now shows the probe's picture (a galaxy blazing right behind G); the toy probe is back on its stand.
 * "Not aliens.": slumped back, deadpan half-lidded eyes, a palm-up shrug; a red "✗ not aliens" chip. "Just a really,
 * really far away galaxy.": she waves the hot dog at the laptop, eyes rolling up on "really, really"; a chip on the
 * laptop "a really far galaxy". Then she takes a big bite — chomp — and chews.
 * Exit: whip(right) → S52 (radio telescopes did that trip for us).
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ExperiencerCharacter, KineticWrapper, POSES, springTrack, breathe, useCharacterDrive, skin, type CharacterLook, type PoseKey, type PoseParams } from "../../../components/hybrid-kit";
import { LabWall, Chair, Radio, DeskStuff, Desk, Headphones, ThermalCam, leadPoints, LEAD_AT, CAM_REST } from "../props/homelab";
import { BoardIdeas } from "../props/scifi";
import { Chip } from "../props/space";
import { HotDog, hotDogPath } from "../props/hotdogs";
import { ProbeG, OpenLaptop, CandidateCard } from "../props/probe";
import { LAP14, S48_TOY_REST, ToyStand } from "./S48-ProbeLaunched";
import { P14, W14 } from "../cues";
import { LEAD } from "../lead";

const o = P14.S51.offset;
const L = (g: number) => g - o;
const BG_P = 0.85;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const C = (p: number, wx: number, wy: number) => {
  const s = Math.exp(0.9 * p);
  return { x: s * (wx - 960), y: s * (wy - 540), push: p };
};
const SKIN = skin("peach");
const DOG_S = 0.95;
const DOG_OFF = { x: -34, y: -27 };

const SLUMP: PoseParams = { ...POSES.idle, lean: -5, headTilt: 6, headTurn: 0.1, brow: 0.25, browAngle: 0.2, eyeOpen: 0.65, smile: -0.05, armR: 48, foreR: 118, armL: 12, foreL: 10 };
const DEADPAN: PoseParams = { ...SLUMP, headTilt: 9, brow: 0.15, browAngle: 0, eyeOpen: 0.55, smile: 0.1, armL: 45, foreL: -60, shrug: 0.5 };
const POINT: PoseParams = { ...DEADPAN, lean: -3, headTilt: 3, headTurn: 0.35, armR: 70, foreR: 30, armL: 14, foreL: 20, shrug: 0, brow: 0.55, browAngle: 0.3, eyeOpen: 0.9, smile: 0.3 };
const ROLL: PoseParams = { ...POINT, headTilt: -6, headTurn: 0.15, brow: 0.95, browAngle: 0.35, eyeOpen: 1.0, smile: 0.45 };
const BITE: PoseParams = { ...ROLL, lean: 4, headTilt: -4, headTurn: 0.05, armR: 160, foreR: 120, brow: 0.6, browAngle: 0.1, eyeOpen: 1.0, smile: 0.2 };
const CHEW: PoseParams = { ...BITE, lean: 1, headTilt: 5, brow: 0.7, browAngle: -0.1, eyeOpen: 0.7, smile: 0.55 };

const CAM0 = C(0.3, 1080, 680);

/** the hot dog on screen at S51's first frame — the match-morph from S50's galaxy lands here */
export const S51_DOG_PATH = (() => {
  const h = leadPoints(SLUMP, LEAD_AT.x, LEAD_AT.y, LEAD_AT.h).handR;
  const s = Math.exp(0.9 * CAM0.push);
  return hotDogPath(960 - CAM0.x + s * (h.x + DOG_OFF.x - 960), 540 - CAM0.y + s * (h.y + DOG_OFF.y - 540), DOG_S * s, 0);
})();

export const S51NotAliens: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const keys: PoseKey[] = [
    { frame: 0, pose: SLUMP },
    { frame: L(W14.not) - 8, pose: DEADPAN },
    { frame: L(W14.just) - 6, pose: POINT },
    { frame: L(W14.really) - 4, pose: ROLL },
    { frame: L(W14.galaxy2) - 6, pose: BITE },
    { frame: L(W14.galaxy2End) + 10, pose: CHEW },
  ];
  const raw = useCharacterDrive("viewer", keys, o);
  const own = springTrack(frame, fps, keys.map((r) => {
    const q = r.pose as PoseParams;
    return { frame: r.frame, value: { armL: q.armL, foreL: q.foreL, armR: q.armR, foreR: q.foreR, lean: q.lean, headTilt: q.headTilt, brow: q.brow, browAngle: q.browAngle, eyeOpen: q.eyeOpen, smile: q.smile, shrug: q.shrug }, preset: "SNAPPY_POP" as const };
  }));
  // after her line: the chomp, then chewing
  const after = frame >= L(W14.galaxy2End);
  const chew = frame > L(W14.galaxy2End) + 8 ? 0.16 * (1 + Math.sin((frame - L(W14.galaxy2End)) / 3.2)) : 0;
  const openWide = interpolate(frame, [L(W14.galaxy2End) - 2, L(W14.galaxy2End) + 2, L(W14.galaxy2End) + 6], [0.2, 0.7, 0], clamp);
  const pose: PoseParams = { ...raw.pose, ...own, ...(after ? { jaw: openWide + chew } : {}) };
  const drive = { ...raw, pose };
  const pts = leadPoints(pose, LEAD_AT.x, LEAD_AT.y, LEAD_AT.h);
  // during the bite the snack is pushed right up to her mouth
  const toMouth = interpolate(frame, [L(W14.galaxy2) - 6, L(W14.galaxy2End) - 4, L(W14.galaxy2End) + 8, L(W14.galaxy2End) + 26], [0, 1, 1, 0], clamp);
  const dog = { x: pts.handR.x + DOG_OFF.x - 52 * toMouth, y: pts.handR.y + DOG_OFF.y - 8 * toMouth };
  const bite = interpolate(frame, [L(W14.galaxy2End) + 2, L(W14.galaxy2End) + 6], [0, 1], clamp);

  const lookAt =
    frame < L(W14.not) - 8 ? { x: 0.3, y: 0.2 } : frame < L(W14.just) - 6 ? { x: 0, y: 0 } : frame < L(W14.really) - 4 ? { x: 0.9, y: 0.3 } : frame < L(W14.galaxy2) - 6 ? { x: 0.3, y: -1 } : frame < L(W14.galaxy2End) + 10 ? { x: 0.4, y: 0.4 } : { x: 0, y: 0.05 };

  const cam = springTrack(frame, fps, [
    { frame: 0, value: CAM0 },
    { frame: 30, value: C(0.22, 1080, 660), preset: "TACTILE_WEIGHT" as const },
    { frame: L(W14.galaxy2End) - 4, value: C(0.6, 980, 640), preset: "SNAPPY_POP" as const },
  ]);

  return (
    <TactileStage mode="labViolet" camera={{ ...cam, roll: 0.25 * breathe(frame, fps, 7, "s51roll") }} baseColor="#1E1650" palette={{ shadow: "#120C34", accents: ["#FF9A3A", "#2FD5C8", "#E2368F"] }} vignette={0.5}>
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
        <DeskStuff frame={frame} noLaptop noMug />
        <ThermalCam x={CAM_REST.x} y={CAM_REST.y} s={0.46} rot={-12} />
        <OpenLaptop x={LAP14.x} y={LAP14.y} id="s51lap">
          <CandidateCard frame={frame} id="s51card" halo={0.5} gal={1} />
        </OpenLaptop>
        <ToyStand />
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <ProbeG x={S48_TOY_REST.x} y={S48_TOY_REST.y} s={0.42} frame={frame} id="s51toy" />
        </svg>
        {/* the snack, in front of her face for the bite */}
        <HotDog x={dog.x} y={dog.y} s={DOG_S} rot={0} bite={bite} flip />
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <circle cx={pts.handR.x} cy={pts.handR.y} r={pts.scale * 17} fill={SKIN.base} />
          <circle cx={pts.handR.x - 4} cy={pts.handR.y - 5} r={pts.scale * 7} fill={SKIN.light} opacity={0.6} />
          {/* crumbs on the chomp */}
          {bite > 0 && frame < L(W14.galaxy2End) + 30
            ? [0, 1, 2, 3].map((k) => {
                const t = (frame - L(W14.galaxy2End) - 2) / 28;
                return <circle key={k} cx={dog.x - 100 + (k - 1.5) * 18 * (1 + t * 2)} cy={dog.y + 10 + 120 * t * t + k * 4} r={5 - k * 0.6} fill="#E9A55A" opacity={1 - t} />;
              })
            : null}
        </svg>
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        <KineticWrapper delay={L(W14.not) - 4} exitAt={L(W14.galaxy2End) - 8} preset="HEAVY_SLAM" style={{ left: 960, top: 150 }} origin="50% 50%" from={{ x: 0, y: -30 }}>
          <div style={{ transform: "translate(-50%, -50%)" }}>
            <Chip text="✗ not aliens" size={52} color="#FFF3DE" bg="#E0303A" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
        <KineticWrapper delay={L(W14.far2) - 6} exitAt={L(W14.galaxy2End) - 8} preset="HEAVY_SLAM" style={{ left: 1500, top: 330 }} origin="50% 100%">
          <div style={{ transform: "translate(-50%, -100%)" }}>
            <Chip text="a really, really far galaxy" size={38} color="#1E0A0E" bg="#FFC56A" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
      </DepthLayer>
    </TactileStage>
  );
};
