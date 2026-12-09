/**
 * S39 · Seven (global 28066–28178, offset 28066)
 * labViolet · her HOME LAB (night-city window, she is "you") · insert on the whiteboard label → lateral pan to her.
 * The catch plate of S38 morphs into her whiteboard's "7 / 5,000,000" label (on her wall since Part 3). The camera
 * slides right off the label to her at the desk, turned toward the board. "Seven.": she leans back, hand to her chin, brows up,
 * a slow amazed smile, and the seven marker circles pulse one after another.
 * Exit: zDive(the seven circled stars) → S40 (the seven red dwarfs on the map).
 */
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ExperiencerCharacter, POSES, springAt, springTrack, breathe, useCharacterDrive, type CharacterLook, type PoseKey, type PoseParams } from "../../../components/hybrid-kit";
import { LabWall, Chair, Radio, DeskStuff, Desk, Headphones, ThermalCam, leadPoints, LEAD_AT, CAM_REST, WB, STARS, CIRCLED } from "../props/homelab";
import { BoardIdeas } from "../props/scifi";
import { LaptopSpin } from "../props/tabby";
import { P12, W12 } from "../cues";
import { LEAD } from "../lead";

const o = P12.S39.offset;
const L = (g: number) => g - o;
const BG_P = 0.85;
const C = (p: number, wx: number, wy: number) => {
  const s = Math.exp(0.9 * p);
  return { x: s * (wx - 960), y: s * (wy - 540), push: p };
};
const LAP = { x: 1170, y: 712 };
/** the board label, close (camera chosen so the label sits left of centre, big) */
const CAM0 = { x: -967, y: -167, push: 0.55 };
const CAM1 = C(0.06, 760, 500);
const LABEL = { x: WB.x + 14, y: WB.y + WB.h - 66, w: 250, h: 52 };

/** the whiteboard label on screen at S39's first frame — the morph lands here */
export const S39_LABEL_PATH = (() => {
  const s = Math.exp(0.9 * CAM0.push * BG_P);
  const X = (x: number) => 960 - CAM0.x * BG_P + s * (x - 960);
  const Y = (y: number) => 540 - CAM0.y * BG_P + s * (y - 540);
  const x0 = X(LABEL.x), x1 = X(LABEL.x + LABEL.w), y0 = Y(LABEL.y), y1 = Y(LABEL.y + LABEL.h);
  const r = 10 * s;
  return `M ${x0 + r} ${y0} L ${x1 - r} ${y0} Q ${x1} ${y0} ${x1} ${y0 + r} L ${x1} ${y1 - r} Q ${x1} ${y1} ${x1 - r} ${y1} L ${x0 + r} ${y1} Q ${x0} ${y1} ${x0} ${y1 - r} L ${x0} ${y0 + r} Q ${x0} ${y0} ${x0 + r} ${y0} Z`;
})();

/** the seven circled stars on screen at the end camera — the zDive dives here */
export const S39_BOARD_FOCUS = (() => {
  const c = CIRCLED.reduce((a, k) => ({ x: a.x + (WB.x + STARS[k].x * WB.w) / CIRCLED.length, y: a.y + (WB.y + STARS[k].y * WB.h) / CIRCLED.length }), { x: 0, y: 0 });
  const s = Math.exp(0.9 * CAM1.push * BG_P);
  return { x: (960 - CAM1.x * BG_P + s * (c.x - 960)) / 1920, y: (540 - CAM1.y * BG_P + s * (c.y - 540)) / 1080 };
})();

const TOWARD: PoseParams = { ...POSES.curious, lean: 4, headTilt: 6, headTurn: -0.35, brow: 0.7, browAngle: 0.15, eyeOpen: 1.1, smile: 0.2, armL: 18, foreL: 120, armR: 22, foreR: 70 };
const POINT: PoseParams = { ...TOWARD, lean: -2, headTilt: -5, headTurn: -0.3, brow: 1.05, browAngle: 0.1, eyeOpen: 1.28, smile: 0.9, jaw: 0.3, armL: 34, foreL: 135 };
const HOLD: PoseParams = { ...POINT, headTilt: 4, brow: 0.95, browAngle: 0.1, eyeOpen: 1.15, smile: 0.85, armL: 24, foreL: 140 };

export const S39Seven: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const reactions: PoseKey[] = [
    { frame: 0, pose: TOWARD },
    { frame: L(W12.herSeven) - 10, pose: POINT },
    { frame: L(W12.herSevenEnd) - 4, pose: HOLD },
  ];
  const raw = useCharacterDrive("viewer", reactions, o);
  // her own arm + awed brows on her line (not the generic talking arms / lowered talking brows)
  const own = springTrack(frame, fps, reactions.map((r) => {
    const q = r.pose as PoseParams;
    return { frame: r.frame, value: { armL: q.armL, foreL: q.foreL, armR: q.armR, foreR: q.foreR, brow: q.brow, browAngle: q.browAngle, eyeOpen: q.eyeOpen, smile: q.smile }, preset: "SNAPPY_POP" as const };
  }));
  const pose: PoseParams = { ...raw.pose, ...own };
  const drive = { ...raw, pose };
  const pts = leadPoints(pose, LEAD_AT.x, LEAD_AT.y, LEAD_AT.h);

  // the seven circles pulse one after another on "Seven."
  const rings = CIRCLED.map((_, i) => {
    const t = springAt(frame, fps, "SNAPPY_POP", L(W12.herSeven) - 4 + i * 4);
    const back = springAt(frame, fps, "TACTILE_WEIGHT", L(W12.herSeven) + 10 + i * 4);
    return 1 + 0.5 * Math.max(0, Math.min(1.08, t) - Math.min(1, back) * 0.7);
  });

  const cam = springTrack(frame, fps, [
    { frame: 0, value: CAM0 },
    { frame: 12, value: CAM1, preset: "TACTILE_WEIGHT" as const },
  ]);

  return (
    <TactileStage mode="labViolet" camera={{ ...cam, roll: 0.25 * breathe(frame, fps, 7, "s39roll") }} baseColor="#1E1650" palette={{ shadow: "#120C34", accents: ["#FFE9A6", "#2FD5C8", "#E2368F"] }} vignette={0.5}>
      <DepthLayer depth="background" parallax={BG_P}>
        <LabWall frame={frame} />
        <BoardIdeas rings={rings} bolt={1} q={1} frame={frame} />
      </DepthLayer>
      <DepthLayer depth="subject" parallax={1}>
        <Chair x={LEAD_AT.x} />
        <ExperiencerCharacter id="viewer" x={LEAD_AT.x} y={LEAD_AT.y} height={LEAD_AT.h} look={LEAD as CharacterLook} rim="#FFE9A6" drive={drive} lookAt={{ x: -0.85, y: -0.35 }} />
        <Headphones head={pts.head} headR={pts.headR} tilt={pts.tilt} down={1} neck={pts.neck} />
        <Desk />
        <Radio frame={frame} staticAmp={0.15} antennaTilt={70} />
        <DeskStuff frame={frame} noLaptop />
        <ThermalCam x={CAM_REST.x} y={CAM_REST.y} s={0.46} rot={-12} />
        <LaptopSpin x={LAP.x} y={LAP.y} spin={0} frame={frame} lift={0} shut={1} />
      </DepthLayer>
    </TactileStage>
  );
};
