/**
 * S07 · Not Talking (global 5034–5464, offset 5034)
 * labViolet, warm-lamp shift · eye-level medium, slow push · the lead's HOME LAB at night.
 * Opens on Part 2's last frame (frozen), whose dark ON AIR lamp match-morphs into the dark SIGNAL light
 * on her desk radio; the camera pulls back to reveal her lab. Headphones down: "So what if they're just…
 * not talking?" On "can't hide" she grabs the thermal camera from the desk; on "Their heat" she lifts it
 * to us and clicks → zDive into the lens.
 */
import React from "react";
import { Easing, Freeze, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  TactileStage, DepthLayer, ExperiencerCharacter, Glow, POSES, springAt, springTrack, breathe, useCharacterDrive,
  type CharacterLook, type PoseKey,
} from "../../../components/hybrid-kit";
import { LabWall, Chair, Radio, DeskStuff, Desk, Headphones, ThermalCam, leadPoints, LEAD_AT, SIGNAL, CAM_REST } from "../props/homelab";
import { S06PointAGiantDish } from "./S06-PointAGiantDish";
import { P2, P3, W3 } from "../cues";
import { LEAD } from "../lead";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** Part 2's last frame: the lamp pill sits here (see S06 end push). */
const P2_LAMP = { x: 1130, y: 364 };
const OPEN_PUSH = Math.log(267 / SIGNAL.w) / 0.9; // pill appears at the same size as Part 2's lamp

const HOLD: Partial<typeof POSES.idle> = { lean: 2, headTilt: -3, headTurn: 0, brow: 0.55, browAngle: -0.1, eyeOpen: 1.05, smile: 0.55, armL: 64, foreL: 118, armR: 64, foreR: 118 };

export const S07NotTalking: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P3.S07.offset;
  const L = (g: number) => g - o;

  // ── lead performance ─────────────────────────────────────────────────────────
  const reactions: PoseKey[] = [
    { frame: 0, pose: { ...POSES.thinking, headTilt: 6, armL: 10, foreL: 60, armR: 12, foreR: 70 } },
    { frame: L(W3.so) + 10, pose: { ...POSES.talking, headTilt: 4, armL: 16, foreL: 95, armR: 18, foreR: 100 } },
    { frame: L(W3.not) - 4, pose: { ...POSES.sad, smile: -0.1, headTilt: 9, shrug: 0.7, armL: 22, foreL: 70, armR: 22, foreR: 70 } },
    { frame: L(W3.then) + 8, pose: { ...POSES.curious, headTurn: -0.2 } },
    { frame: L(W3.cant) - 8, pose: { ...POSES.curious, lean: 7, headTurn: -0.45, headTilt: 6, armL: 36, foreL: -8, armR: 14, foreR: 40 } },
    { frame: L(W3.their) - 6, pose: HOLD },
    { frame: L(W3.heat) + 2, pose: { ...HOLD, smile: 0.75, brow: 0.7 } },
  ];
  const drive = useCharacterDrive("viewer", reactions, o);
  const pts = leadPoints(drive.pose, LEAD_AT.x, LEAD_AT.y, LEAD_AT.h);
  const lookAt =
    frame < L(W3.not) ? { x: 0.2, y: -0.1 } : frame < L(W3.then) ? { x: 0.8, y: -0.7 } : frame < L(W3.cant) - 8 ? { x: 0, y: 0 } : frame < L(W3.their) - 6 ? { x: -0.8, y: 0.7 } : { x: 0, y: 0.1 };

  const phonesDown = springAt(frame, fps, "TACTILE_WEIGHT", L(W3.so) + 16);

  // ── thermal camera: rest → in her left hand → held up in both hands ──────────
  const grab = springAt(frame, fps, "SNAPPY_POP", L(W3.cant) + 2);
  const lift = springAt(frame, fps, "HEAVY_SLAM", L(W3.their) - 4);
  const holdPos = { x: (pts.handL.x + pts.handR.x) / 2, y: (pts.handL.y + pts.handR.y) / 2 - 34 };
  const inHand = { x: pts.handL.x + 10, y: pts.handL.y - 30 };
  const camX = lerp(lerp(CAM_REST.x, inHand.x, Math.min(1, grab)), holdPos.x, Math.min(1.08, lift));
  const camY = lerp(lerp(CAM_REST.y, inHand.y, Math.min(1, grab)), holdPos.y, Math.min(1.08, lift));
  const camS = lerp(0.46, 0.92, Math.min(1, lift));
  const camR = lerp(-12, 0, Math.min(1, lift)) + (grab > 0 && lift < 0.5 ? 8 * Math.sin(frame / 5) * (1 - lift) : 0);
  const flash = interpolate(frame, [L(W3.heat) + 2, L(W3.heat) + 22], [0, 1], clamp);
  const live = interpolate(frame, [L(W3.their), L(W3.their) + 10], [0, 1], clamp);

  // ── camera: pushed in on the SIGNAL pill (matches Part 2's lamp) → pull back → gentle push ─────
  const s0 = Math.exp(OPEN_PUSH * 0.9);
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { x: (SIGNAL.x - 960) * s0, y: (SIGNAL.y - 540) * s0, push: OPEN_PUSH } },
    { frame: 18, value: { x: -40, y: 30, push: 0.06 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W3.then), value: { x: -30, y: 10, push: 0.12 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W3.their) - 4, value: { x: -60, y: -10, push: 0.22 }, preset: "TACTILE_WEIGHT" },
  ]);
  const kick = frame >= L(W3.heat) + 2 ? 6 * Math.exp(-(frame - L(W3.heat) - 2) / 6) * Math.sin((frame - L(W3.heat)) / 2) : 0;

  // ── the frozen Part 2 frame, sliding its lamp onto the SIGNAL pill ─────────
  const mt = Easing.inOut(Easing.cubic)(interpolate(frame, [0, 16], [0, 1], clamp));
  const plateO = interpolate(frame, [8, 22], [1, 0], clamp);

  const staticAmp = interpolate(frame, [L(W3.then), L(W3.then) + 40], [1, 0.35], clamp);

  return (
    <>
      <TactileStage mode="labViolet" camera={{ ...cam, y: cam.y + kick, roll: 0.25 * breathe(frame, fps, 7, "s07roll") }} baseColor="#1E1650" palette={{ shadow: "#120C34", accents: ["#FFB45A", "#2FD5C8", "#E2368F"] }} vignette={0.5}>
        <DepthLayer depth="background" parallax={0.85}>
          <LabWall frame={frame} />
          <Glow x={1600} y={600} radius={150} color="#FFB45A" core="#FFE9C2" intensity={0.45} halo={3} />
        </DepthLayer>
        <DepthLayer depth="subject">
          <Chair x={LEAD_AT.x} />
          <ExperiencerCharacter id="viewer" x={LEAD_AT.x} y={LEAD_AT.y} height={LEAD_AT.h} look={LEAD as CharacterLook} rim="#FFB45A" drive={drive} lookAt={lookAt} />
          <Headphones head={pts.head} headR={pts.headR} tilt={pts.tilt} down={phonesDown} neck={pts.neck} />
          <Glow x={1215} y={700} radius={90} color="#2FD5C8" core="#DFFFFB" intensity={0.18} halo={2.4} />
          <Desk />
          <Radio frame={frame} staticAmp={staticAmp} />
          <DeskStuff frame={frame} />
          <ThermalCam x={camX} y={camY} s={camS} rot={camR} flash={flash} live={live} />
          {flash > 0 && flash < 1 ? <Glow x={camX} y={camY} radius={60} color="#FFF3B0" core="#FFFFFF" intensity={0.8 * (1 - flash)} halo={3} /> : null}
        </DepthLayer>
        <DepthLayer depth="foreground" parallax={1.25}>
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            {[0, 1, 2].map((k) => (
              <ellipse key={k} cx={60 + k * 70} cy={1040 - k * 40} rx={70} ry={150} fill={k === 1 ? "#1A1248" : "#120C34"} transform={`rotate(${-40 + k * 30 + 2 * Math.sin(frame / 50 + k)} ${60 + k * 70} ${1080})`} />
            ))}
          </svg>
        </DepthLayer>
      </TactileStage>
      {plateO > 0 ? (
        <div style={{ position: "absolute", inset: 0, opacity: plateO, transform: `translate(${(960 - P2_LAMP.x) * mt}px, ${(540 - P2_LAMP.y) * mt}px)` }}>
          <Freeze frame={P2.S06.duration - 1}>
            <S06PointAGiantDish />
          </Freeze>
        </div>
      ) : null}
    </>
  );
};

/** Where the lens sits when the dive starts (for the zDive focus). */
export const S07_LENS_FOCUS = { x: 0.47, y: 0.5 };
