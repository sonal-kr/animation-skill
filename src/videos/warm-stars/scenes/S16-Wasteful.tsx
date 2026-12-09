/**
 * S16 · Wasteful (global 11768–11892 in Part 5, offset 11768; Part 6 continues in the same set)
 * labViolet · her HOME LAB · insert on the night window → pull back to a medium of her at the desk.
 * The Earth speck from S15 morphs into her lab window (she lives on that speck). Pull back: she has
 * been looking up at the night sky, lets out a long sigh (shoulders rise, then drop, a little breath
 * puff), and deadpans "Wasteful." with a slow head shake. Her whiteboard still carries Part 4's warm
 * rings, bolt and question mark.
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ExperiencerCharacter, Glow, POSES, springTrack, breathe, useCharacterDrive, type CharacterLook, type PoseKey, type PoseParams, type SpringKey } from "../../../components/hybrid-kit";
import { LabWall, Chair, Radio, DeskStuff, Desk, Headphones, ThermalCam, leadPoints, LEAD_AT, CAM_REST } from "../props/homelab";
import { BoardIdeas } from "../props/scifi";
import { P5, W5 } from "../cues";
import { LEAD } from "../lead";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const BG_P = 0.85;
const WIN = { x: 1150, y: 150, w: 400, h: 420, rx: 28 };
const P0 = 0.6;
const S_BG0 = Math.exp(P0 * BG_P * 0.9);
const WIN_SCREEN = { x: 960, y: 480 };
const CAM0 = {
  x: (960 + S_BG0 * (WIN.x + WIN.w / 2 - 960) - WIN_SCREEN.x) / BG_P,
  y: (540 + S_BG0 * (WIN.y + WIN.h / 2 - 540) - WIN_SCREEN.y) / BG_P,
};
const rr = (x: number, y: number, w: number, h: number, r: number) =>
  `M ${x + r} ${y} H ${x + w - r} A ${r} ${r} 0 0 1 ${x + w} ${y + r} V ${y + h - r} A ${r} ${r} 0 0 1 ${x + w - r} ${y + h} H ${x + r} A ${r} ${r} 0 0 1 ${x} ${y + h - r} V ${y + r} A ${r} ${r} 0 0 1 ${x + r} ${y} Z`;
/** her window on screen when the scene opens (morph target) */
export const S16_WINDOW_PATH = rr(WIN_SCREEN.x - (WIN.w * S_BG0) / 2, WIN_SCREEN.y - (WIN.h * S_BG0) / 2, WIN.w * S_BG0, WIN.h * S_BG0, WIN.rx * S_BG0);

const ARMS_DOWN = { armL: 8, foreL: 30, armR: 8, foreR: 30 };
const SKY: PoseParams = { ...POSES.thinking, lean: -3, headTurn: 0.35, headTilt: -10, brow: 0.55, browAngle: 0.45, eyeOpen: 0.95, smile: -0.05, ...ARMS_DOWN };

/** S16's timing, exported so Part 6 (S17) continues the same shot without a pop (shift keys by −duration). */
const TW = W5.wasteful - P5.S16.offset;
export const S16_ARMS_DOWN = ARMS_DOWN;
export const S16_REACTIONS: PoseKey[] = [
  { frame: 0, pose: SKY },
  { frame: 18, pose: { ...SKY, shrug: 0.55, headTilt: -14, eyeOpen: 0.8 } }, // the in-breath
  { frame: 44, pose: { ...SKY, shrug: -0.35, headTurn: 0.1, headTilt: 6, eyeOpen: 0.55, brow: 0.2, browAngle: 0.6, smile: -0.25 } }, // the sigh
  { frame: TW - 4, pose: { ...POSES.idle, ...ARMS_DOWN, lean: -1, headTurn: 0.05, headTilt: 8, brow: 0.05, browAngle: 0.55, eyeOpen: 0.62, smile: -0.35, shrug: -0.2 } },
];
export const S16_CAM_KEYS: SpringKey<{ x: number; y: number; push: number }>[] = [
  { frame: 0, value: { x: CAM0.x, y: CAM0.y, push: P0 } },
  { frame: 4, value: { x: 70, y: 10, push: 0.14 }, preset: "TACTILE_WEIGHT" },
  { frame: TW + 10, value: { x: 40, y: 20, push: 0.2 }, preset: "TACTILE_WEIGHT" },
];
/** slow "unimpressed" head shake after the word (S16-local frame) */
export const s16Shake = (frame: number) => {
  const sh = frame - (W5.wastefulEnd - P5.S16.offset - 4);
  return sh > 0 ? 0.16 * Math.sin(sh / 4.5) * Math.exp(-sh / 30) : 0;
};
export const s16LookAt = (frame: number) => (frame < 40 ? { x: 0.55, y: -0.85 } : frame < TW - 8 ? { x: 0.2, y: -0.1 } : { x: 0.05, y: 0.15 });

export const S16Wasteful: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P5.S16.offset;

  const raw = useCharacterDrive("viewer", S16_REACTIONS, o);
  const shake = s16Shake(frame);
  const pose = { ...raw.pose, headTurn: raw.pose.headTurn + shake };
  const drive = { ...raw, pose };
  const pts = leadPoints(pose, LEAD_AT.x, LEAD_AT.y, LEAD_AT.h);
  const lookAt = s16LookAt(frame);

  const cam = springTrack(frame, fps, S16_CAM_KEYS);

  // sigh puff
  const pf = interpolate(frame, [40, 76], [0, 1], clamp);
  const mouth = { x: pts.head.x + pts.headR * 0.15, y: pts.head.y + pts.headR * 0.55 };

  return (
    <TactileStage mode="labViolet" camera={{ ...cam, roll: 0.25 * breathe(frame, fps, 7, "s16roll") }} baseColor="#1E1650" palette={{ shadow: "#120C34", accents: ["#FFB45A", "#2FD5C8", "#E2368F"] }} vignette={0.5}>
      <DepthLayer depth="background" parallax={BG_P}>
        <LabWall frame={frame} />
        <BoardIdeas rings={[1, 1, 1, 1, 1, 1, 1]} bolt={1} q={1} frame={frame} />
        <Glow x={400} y={330} radius={200} color="#FF9A3A" core="#FFE9C2" intensity={0.35 + 0.1 * Math.sin(frame / 10)} halo={2.2} />
        <Glow x={1600} y={600} radius={150} color="#FFB45A" core="#FFE9C2" intensity={0.45} halo={3} />
      </DepthLayer>
      <DepthLayer depth="subject">
        <Chair x={LEAD_AT.x} />
        <ExperiencerCharacter id="viewer" x={LEAD_AT.x} y={LEAD_AT.y} height={LEAD_AT.h} look={LEAD as CharacterLook} rim="#FFB45A" drive={drive} lookAt={lookAt} />
        <Headphones head={pts.head} headR={pts.headR} tilt={pts.tilt} down={1} neck={pts.neck} />
        {pf > 0 && pf < 1 ? (
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            {[0, 1, 2].map((k) => {
              const t = Math.max(0, Math.min(1, pf * 1.3 - k * 0.15));
              const x = mouth.x + 40 + t * 90 + k * 10;
              const y = mouth.y + 10 + t * 30 - k * 18;
              return <path key={k} d={`M ${x} ${y} q 14 -10 28 0`} stroke="#E9E4FF" strokeWidth={6} fill="none" strokeLinecap="round" opacity={Math.sin(t * Math.PI) * 0.8} />;
            })}
          </svg>
        ) : null}
        <Glow x={1215} y={700} radius={90} color="#2FD5C8" core="#DFFFFB" intensity={0.18} halo={2.4} />
        <Desk />
        <Radio frame={frame} staticAmp={0.3} antennaTilt={70} />
        <DeskStuff frame={frame} />
        <ThermalCam x={CAM_REST.x} y={CAM_REST.y} s={0.46} rot={-12} />
      </DepthLayer>
      <DepthLayer depth="foreground" parallax={1.25}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {[0, 1, 2].map((k) => (
            <ellipse key={k} cx={1860 - k * 70} cy={1040 - k * 40} rx={70} ry={150} fill={k === 1 ? "#1A1248" : "#120C34"} transform={`rotate(${40 - k * 30 + 2 * Math.sin(frame / 50 + k)} ${1860 - k * 70} ${1080})`} />
          ))}
        </svg>
      </DepthLayer>
    </TactileStage>
  );
};
