/**
 * S48 · Probe Launched (global 32987–33363, offset 32987)
 * labViolet · her HOME LAB (night-city window; she is "you") · start locked on her laptop screen → long pull back to a
 * medium shot → tilt up with the launch → slow push onto the toy in her hand.
 * S47's sensor window morphs into her laptop screen, still showing the candidate-G card (so the HUD was her screen all
 * along). "Imagine you could fly out there and check": the camera pulls back — she is eyeing a little gold probe she
 * 3D-printed, on its stand on the desk; on "check" she looks up at us with a sly smile. "Okay, probe launched": she
 * grabs it and swoops it up over her head like a kid with a toy plane (a whoosh trail follows it). "Coming up on
 * candidate G": she glides it slowly in front of her face at eye level, squinting along it; the camera pushes onto the
 * toy until it fills the frame.
 * Exit: matchMorph(the toy probe → the real probe, from behind) → S49.
 */
import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ExperiencerCharacter, POSES, springTrack, breathe, useCharacterDrive, skin, type CharacterLook, type PoseKey, type PoseParams } from "../../../components/hybrid-kit";
import { LabWall, Chair, Radio, DeskStuff, Desk, Headphones, ThermalCam, leadPoints, LEAD_AT, CAM_REST, DESK_Y } from "../props/homelab";
import { BoardIdeas } from "../props/scifi";
import { ProbeG, probePath, OpenLaptop, CandidateCard, laptopScreenPath } from "../props/probe";
import { P14, W14 } from "../cues";
import { LEAD } from "../lead";

const o = P14.S48.offset;
const L = (g: number) => g - o;
const BG_P = 0.85;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const C = (p: number, wx: number, wy: number) => {
  const s = Math.exp(0.9 * p);
  return { x: s * (wx - 960), y: s * (wy - 540), push: p };
};
export const LAP14 = { x: 1430, y: 712 };
const SKIN = skin("peach");
const TOY_S = 0.42;
const TOY_OFF = { x: 0, y: -36 };

const EYE: PoseParams = { ...POSES.curious, lean: 7, headTilt: 8, headTurn: 0.3, brow: 0.6, browAngle: 0.15, eyeOpen: 1.05, smile: 0.35, armL: 30, foreL: 140, armR: 12, foreR: 20 };
const SLY: PoseParams = { ...EYE, lean: 5, headTilt: -4, headTurn: 0.05, brow: 0.95, browAngle: -0.15, eyeOpen: 1.0, smile: 0.85 };
const GRAB: PoseParams = { ...SLY, lean: 8, headTilt: 4, headTurn: 0.25, armL: 20, foreL: 60, armR: 45, foreR: -30, brow: 0.8, smile: 0.7 };
const LIFT: PoseParams = { ...GRAB, lean: -2, headTilt: -8, headTurn: 0.2, armR: 140, foreR: -20, brow: 1.05, browAngle: 0.05, eyeOpen: 1.2, smile: 1, armL: 30, foreL: -20 };
const GLIDE: PoseParams = { ...LIFT, lean: 3, headTilt: 5, headTurn: 0.35, armR: 100, foreR: -10, brow: 0.7, browAngle: -0.25, eyeOpen: 0.8, smile: 0.55, armL: 22, foreL: 90 };

const KEYS = (): PoseKey[] => [
  { frame: 0, pose: EYE },
  { frame: L(W14.check) - 6, pose: SLY },
  { frame: L(W14.okay) - 12, pose: GRAB },
  { frame: L(W14.launched) - 16, pose: LIFT },
  { frame: L(W14.coming) - 2, pose: GLIDE },
];

/** where the toy sits on its stand = where her hand lands in the GRAB pose */
const handOf = (pose: PoseParams) => leadPoints(pose, LEAD_AT.x, LEAD_AT.y, LEAD_AT.h).handR;
export const S48_TOY_REST = (() => {
  const h = handOf(GRAB);
  return { x: h.x + TOY_OFF.x, y: h.y + TOY_OFF.y };
})();
const TOY_END = (() => {
  const h = handOf(GLIDE);
  return { x: h.x + TOY_OFF.x, y: h.y + TOY_OFF.y };
})();

const CAM0 = C(1.33, LAP14.x, LAP14.y);
const CAM_END = C(0.95, TOY_END.x, TOY_END.y);

/** her laptop screen at S48's first frame — the match-morph from S47's sensor lands here */
export const S48_SCREEN_PATH = laptopScreenPath(960, 540, Math.exp(0.9 * CAM0.push));
/** the toy at S48's last frame — the match-morph to S49's probe starts here */
export const S48_TOY_PATH = probePath(960, 540, TOY_S * Math.exp(0.9 * CAM_END.push));

/** the stand the toy was printed on */
export const ToyStand: React.FC = () => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <rect x={S48_TOY_REST.x - 6} y={S48_TOY_REST.y + 14} width={12} height={DESK_Y - S48_TOY_REST.y - 18} rx={4} fill="#8A7BE0" />
    <ellipse cx={S48_TOY_REST.x} cy={DESK_Y - 4} rx={40} ry={9} fill="#5A4BB0" />
    <ellipse cx={S48_TOY_REST.x} cy={DESK_Y - 7} rx={34} ry={6} fill="#8A7BE0" />
  </svg>
);

export const S48ProbeLaunched: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const keys = KEYS();
  const raw = useCharacterDrive("viewer", keys, o);
  const ownAt = (fr: number) =>
    springTrack(fr, fps, keys.map((r) => {
      const q = r.pose as PoseParams;
      return { frame: r.frame, value: { armL: q.armL, foreL: q.foreL, armR: q.armR, foreR: q.foreR, lean: q.lean, headTilt: q.headTilt, brow: q.brow, browAngle: q.browAngle, eyeOpen: q.eyeOpen, smile: q.smile }, preset: "SNAPPY_POP" as const };
    }));
  const pose: PoseParams = { ...raw.pose, ...ownAt(frame) };
  const drive = { ...raw, pose };
  const pts = leadPoints(pose, LEAD_AT.x, LEAD_AT.y, LEAD_AT.h);

  // the toy: on its stand until her hand arrives, then in her hand
  const held = interpolate(frame, [L(W14.okay) - 6, L(W14.okay) + 2], [0, 1], clamp);
  const inHand = (fr: number) => {
    const p = leadPoints({ ...raw.pose, ...ownAt(fr) }, LEAD_AT.x, LEAD_AT.y, LEAD_AT.h).handR;
    return { x: p.x + TOY_OFF.x, y: p.y + TOY_OFF.y };
  };
  const h = inHand(frame);
  const toy = { x: S48_TOY_REST.x + (h.x - S48_TOY_REST.x) * held, y: S48_TOY_REST.y + (h.y - S48_TOY_REST.y) * held };
  const glide = interpolate(frame, [L(W14.coming), L(W14.gEnd) - 10], [0, 1], clamp);
  const toyRot =
    held < 1 ? 0 : interpolate(frame, [L(W14.launched) - 16, L(W14.launched) + 4, L(W14.coming)], [0, -24, 0], clamp) + 7 * Math.sin(frame / 14) * glide * (1 - interpolate(frame, [L(W14.g), L(W14.gEnd) - 4], [0, 1], clamp));
  // the whoosh trail while it swoops
  const trailO = interpolate(frame, [L(W14.launched) - 14, L(W14.launched) - 4, L(W14.launchedEnd) + 4, L(W14.launchedEnd) + 22], [0, 1, 1, 0], clamp);
  const trail = trailO > 0.01 ? Array.from({ length: 16 }, (_, k) => inHand(Math.max(0, frame - k * 2.5))) : [];

  const lookAt =
    frame < L(W14.check) - 6 ? { x: 0.55, y: 0.75 } : frame < L(W14.okay) - 12 ? { x: 0, y: 0 } : frame < L(W14.launched) - 16 ? { x: 0.6, y: 0.8 } : frame < L(W14.coming) - 2 ? { x: 0.5, y: -0.85 } : { x: 0.9, y: 0.15 };

  // camera: locked on the laptop screen → pull back → follow the swoop up → slow push onto the toy
  const camA = springTrack(frame, fps, [
    { frame: 0, value: CAM0 },
    { frame: 24, value: C(0.1, 1120, 640), preset: "TACTILE_WEIGHT" as const },
    { frame: L(W14.launched) - 14, value: C(0.16, 1090, 590), preset: "TACTILE_WEIGHT" as const },
  ]);
  const u = interpolate(frame, [L(W14.coming), L(W14.gEnd)], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const cam = { x: camA.x + (CAM_END.x - camA.x) * u, y: camA.y + (CAM_END.y - camA.y) * u, push: camA.push + (CAM_END.push - camA.push) * u };

  return (
    <TactileStage mode="labViolet" camera={{ ...cam, roll: 0.25 * breathe(frame, fps, 7, "s48roll") * (1 - u) }} baseColor="#1E1650" palette={{ shadow: "#120C34", accents: ["#FFC56A", "#2FD5C8", "#E2368F"] }} vignette={0.5}>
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
        <OpenLaptop x={LAP14.x} y={LAP14.y} id="s48lap">
          <CandidateCard frame={frame} id="s48card" />
        </OpenLaptop>
        <ToyStand />
        {/* whoosh trail */}
        {trail.length ? (
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: trailO }}>
            {trail.slice(1).map((p, k) => (
              <circle key={k} cx={p.x} cy={p.y} r={22 * (1 - k / trail.length)} fill={k % 2 ? "#A8FFF8" : "#FFFFFF"} opacity={0.5 * (1 - k / trail.length)} />
            ))}
            <path d={`M ${trail.map((p) => `${p.x} ${p.y}`).join(" L ")}`} stroke="#A8FFF8" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.45} />
          </svg>
        ) : null}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <ProbeG x={toy.x} y={toy.y} s={TOY_S} rot={toyRot} frame={frame} id="s48toy" lens={glide} />
          {/* her fingers over the toy's body once she holds it */}
          {held > 0.5 ? (
            <g>
              <circle cx={pts.handR.x + 6} cy={pts.handR.y - 4} r={pts.scale * 17} fill={SKIN.base} />
              <circle cx={pts.handR.x + 2} cy={pts.handR.y - 9} r={pts.scale * 7} fill={SKIN.light} opacity={0.6} />
            </g>
          ) : null}
        </svg>
      </DepthLayer>
    </TactileStage>
  );
};
