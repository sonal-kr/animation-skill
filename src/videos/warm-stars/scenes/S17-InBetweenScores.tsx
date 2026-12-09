/**
 * S17 · In-Between Scores (global 11892–12836, offset 11892) — Part 6 opens exactly where S16 ends.
 * labViolet · her HOME LAB · medium → tabletop push onto a tape measure → medium-close for her line.
 * "And where are we?": a chunky tape measure slams onto her desk and its blade shoots out: 0 … I.
 * "Carl Sagan … in-between scores": the decimal ticks cascade onto the blank blade. "Humanity today sits
 * at about 0.73": a tiny Earth bead drops on 0 and slides to 0.73 ("so close!"). Her line "Hold on. We're
 * not even Type One?". "Not even close": the I end snaps away to the right — the last 0.27 is really ×500
 * → zDive into the Earth bead.
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  TactileStage, DepthLayer, ExperiencerCharacter, KineticWrapper, ImpactBurst, Glow, POSES, springAt, springTrack, breathe, elasticSquash,
  useCharacterDrive, type CharacterLook, type PoseKey, type PoseParams,
} from "../../../components/hybrid-kit";
import { LabWall, Chair, Radio, DeskStuff, Desk, Headphones, ThermalCam, leadPoints, LEAD_AT, CAM_REST } from "../props/homelab";
import { BoardIdeas } from "../props/scifi";
import { TapeCase, TapeBlade, SpeedLines, TAPE, CASE, BEAD_V, tapeX } from "../props/tape";
import { Chip, EarthMarble } from "../props/space";
import { S16_REACTIONS, S16_CAM_KEYS, S16_ARMS_DOWN, s16Shake, s16LookAt } from "./S16-Wasteful";
import { P5, P6, W6 } from "../cues";
import { LEAD } from "../lead";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const BG_P = 0.85;
const SHIFT = P5.S16.duration; // S17 frame 0 = S16 frame 124
const o = P6.S17.offset;
const L = (g: number) => g - o;
const centre = (wx: number, wy: number, push: number) => {
  const S = Math.exp(push * 0.9);
  return { x: (wx - 960) * S, y: (wy - 540) * S, push };
};

const CAM_KEYS = [
  ...S16_CAM_KEYS.map((k) => ({ ...k, frame: k.frame - SHIFT })),
  { frame: L(W6.where) - 6, value: centre(1120, 720, 0.35), preset: "TACTILE_WEIGHT" as const },
  { frame: L(W6.humanity) - 10, value: centre(1180, 730, 0.4), preset: "TACTILE_WEIGHT" as const },
  { frame: L(W6.hold) - 24, value: centre(1050, 690, 0.3), preset: "TACTILE_WEIGHT" as const },
  { frame: L(W6.not) + 2, value: centre(1240, 760, 0.42), preset: "TACTILE_WEIGHT" as const },
];
const BEAD_R = 22;
const BEAD_Y = TAPE.y - TAPE.h / 2 - BEAD_R + 2;
/** the Earth bead on screen when the dive starts (zDive focus) */
export const S17_BEAD_FOCUS = (() => {
  const fr = P6.S17.duration - P6.S17.out;
  const c = springTrack(fr, 60, CAM_KEYS);
  const S = Math.exp(c.push * 0.9);
  return { x: (960 - c.x + S * (tapeX(BEAD_V) - 960)) / 1920, y: (540 - c.y + S * (BEAD_Y - 540)) / 1080 };
})();

const ARMS = S16_ARMS_DOWN;
const DOWN: PoseParams = { ...POSES.idle, ...ARMS, lean: 2, headTurn: -0.15, headTilt: 12, brow: 0.25, browAngle: 0.2, eyeOpen: 0.85, smile: 0 };
const READ: PoseParams = { ...POSES.curious, ...ARMS, lean: 4, headTurn: 0.2, headTilt: 9, brow: 0.45, eyeOpen: 1, smile: 0.1 };
const THINK: PoseParams = { ...POSES.thinking, lean: 3, headTurn: 0.25, headTilt: 7, brow: 0.35, browAngle: 0.1 };

export const S17InBetweenScores: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ── the tape ──────────────────────────────────────────────────────────────
  const tCase = L(W6.and) - 2;
  const caseIn = springAt(frame, fps, "HEAVY_SLAM", tCase);
  const caseY = CASE.y - 620 * (1 - Math.min(1, caseIn));
  const caseSq = elasticSquash(frame, fps, tCase + 9, 0.16).scaleX - 1;
  const tOut = L(W6.where) + 2;
  const out = Math.min(1.02, springAt(frame, fps, "SNAPPY_POP", tOut));
  const decimals = interpolate(frame, [L(W6.inBetween) - 4, L(W6.scores) + 10], [0, 1], clamp);
  const fine = interpolate(frame, [L(W6.scores) + 6, L(W6.scoresEnd) + 16], [0, 1.4], clamp);
  const stretch = springAt(frame, fps, "TACTILE_WEIGHT", L(W6.not) + 6);
  const flagPop = springAt(frame, fps, "SNAPPY_POP", tOut + 14);
  // the bead: drops on 0, then slides to 0.73 (overshoot past, settle)
  const drop = springAt(frame, fps, "HEAVY_SLAM", L(W6.humanity));
  const slide = springAt(frame, fps, "HEAVY_SLAM", L(W6.sits) - 4);
  const beadV = BEAD_V * slide;
  const beadX = tapeX(beadV, 0);
  const beadY = BEAD_Y - 260 * (1 - Math.min(1, drop));
  const spin = slide * 1.6;
  const iX = tapeX(1, stretch);

  // ── her ──────────────────────────────────────────────────────────────────
  const reactions: PoseKey[] = [
    ...S16_REACTIONS.map((r) => ({ ...r, frame: r.frame - SHIFT })),
    { frame: L(W6.and) - 4, pose: DOWN },
    { frame: L(W6.where) + 8, pose: READ },
    { frame: L(W6.carl) + 6, pose: THINK },
    { frame: L(W6.inBetween), pose: { ...THINK, brow: 0.6, smile: 0.2, headTilt: 4 } },
    { frame: L(W6.humanity) - 6, pose: { ...READ, lean: 7, headTurn: 0.35, headTilt: 10, eyeOpen: 1.1 } },
    { frame: L(W6.n073) + 14, pose: { ...READ, lean: 6, headTurn: 0.3, smile: 0.5, brow: 0.55 } }, // "oh — nearly!"
    { frame: L(W6.hold) - 12, pose: { ...READ, lean: 2, headTurn: 0.05, brow: -0.2, browAngle: -0.35, eyeOpen: 1.12, smile: -0.1 } },
    { frame: L(W6.not) + 4, pose: { ...POSES.shocked, lean: -7, headTurn: 0.45, headTilt: -4, eyeOpen: 1.32, jaw: 0.35 } },
  ];
  const raw = useCharacterDrive("viewer", reactions, o);
  const pose = { ...raw.pose, headTurn: raw.pose.headTurn + s16Shake(frame + SHIFT) };
  const drive = { ...raw, pose };
  const pts = leadPoints(pose, LEAD_AT.x, LEAD_AT.y, LEAD_AT.h);
  const lookAt =
    frame < L(W6.and) - 4 ? s16LookAt(frame + SHIFT)
    : frame < L(W6.where) + 8 ? { x: -0.45, y: 0.85 }
    : frame < L(W6.humanity) - 6 ? { x: 0.35, y: 0.75 }
    : frame < L(W6.hold) - 12 ? { x: 0.7, y: 0.6 }
    : frame < L(W6.not) + 4 ? { x: 0.05, y: 0.1 }
    : { x: 1, y: 0.35 };

  const cam = springTrack(frame, fps, CAM_KEYS);
  const leafOut = springAt(frame, fps, "TACTILE_WEIGHT", L(W6.where) - 10);
  const chipAt = (wx: number, wy: number) => ({ left: wx, top: wy });

  return (
    <TactileStage mode="labViolet" camera={{ ...cam, roll: 0.25 * breathe(frame + SHIFT, fps, 7, "s16roll") }} baseColor="#1E1650" palette={{ shadow: "#120C34", accents: ["#FFB45A", "#2FD5C8", "#E2368F"] }} vignette={0.5}>
      <DepthLayer depth="background" parallax={BG_P}>
        <LabWall frame={frame + SHIFT} />
        <BoardIdeas rings={[1, 1, 1, 1, 1, 1, 1]} bolt={1} q={1} frame={frame + SHIFT} />
        <Glow x={400} y={330} radius={200} color="#FF9A3A" core="#FFE9C2" intensity={0.35 + 0.1 * Math.sin((frame + SHIFT) / 10)} halo={2.2} />
        <Glow x={1600} y={600} radius={150} color="#FFB45A" core="#FFE9C2" intensity={0.45} halo={3} />
      </DepthLayer>
      <DepthLayer depth="subject">
        <Chair x={LEAD_AT.x} />
        <ExperiencerCharacter id="viewer" x={LEAD_AT.x} y={LEAD_AT.y} height={LEAD_AT.h} look={LEAD as CharacterLook} rim="#FFB45A" drive={drive} lookAt={lookAt} />
        <Headphones head={pts.head} headR={pts.headR} tilt={pts.tilt} down={1} neck={pts.neck} />
        <Glow x={1215} y={700} radius={90} color="#2FD5C8" core="#DFFFFB" intensity={0.18} halo={2.4} />
        <Desk />
        <Radio frame={frame + SHIFT} staticAmp={0.3} antennaTilt={70} />
        <DeskStuff frame={frame + SHIFT} />
        <ThermalCam x={CAM_REST.x} y={CAM_REST.y} s={0.46} rot={-12} />
        {/* the tape measure */}
        <TapeBlade out={out} decimals={decimals} fine={fine} stretch={stretch} flagPop={flagPop} />
        <SpeedLines x={Math.min(1900, iX)} y={TAPE.y} o={interpolate(stretch, [0.02, 0.2, 0.7, 1], [0, 1, 0.6, 0], clamp)} />
        {caseIn > 0.01 ? <TapeCase x={CASE.x} y={caseY} squash={caseSq} frame={frame} /> : null}
        <ImpactBurst at={tCase + 9} x={CASE.x} y={CASE.y + CASE.h / 2} color="#FFE36A" radius={150} particles={10} flatten={0.3} seed="s17-case" />
        {drop > 0.01 ? (
          <>
            <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
              <ellipse cx={beadX} cy={TAPE.y - TAPE.h / 2 + 3} rx={BEAD_R * (0.4 + 0.6 * Math.min(1, drop))} ry={5} fill="#1A1248" opacity={0.35} />
            </svg>
            <EarthMarble x={beadX} y={beadY} r={BEAD_R} spin={spin} />
          </>
        ) : null}
        <ImpactBurst at={L(W6.humanity) + 9} x={tapeX(0)} y={TAPE.y - TAPE.h / 2} color="#7FE0FF" radius={70} particles={8} flatten={0.35} seed="s17-bead" />
        {/* chips */}
        <KineticWrapper delay={L(W6.carl) - 2} exitAt={L(W6.humanity) - 14} preset="SNAPPY_POP" style={chipAt(760, 690)} origin="0% 100%" from={{ x: 0, y: 30 }}>
          <Chip text="Carl Sagan" size={34} color="#FFF3E6" />
        </KineticWrapper>
        <KineticWrapper delay={L(W6.inBetween) - 6} exitAt={L(W6.humanity) - 10} preset="SNAPPY_POP" style={chipAt(1010, 760)} origin="0% 100%" from={{ x: 0, y: 24 }}>
          <Chip text="in-between scores" size={26} color="#2A0E44" bg="#B3A4F5" />
        </KineticWrapper>
        <KineticWrapper delay={L(W6.n073) - 2} preset="HEAVY_SLAM" style={chipAt(tapeX(BEAD_V) - 74, 716)} origin="50% 100%" from={{ x: 0, y: -50 }} emphasizeAt={[L(W6.oneL)]}>
          <Chip text="0.73" size={54} color="#2A0E44" bg="#7FE0FF" />
        </KineticWrapper>
      </DepthLayer>
      <DepthLayer depth="foreground" parallax={1.25}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", transform: `translate(${leafOut * 300}px, ${leafOut * 460}px)` }}>
          {[0, 1, 2].map((k) => (
            <ellipse key={k} cx={1860 - k * 70} cy={1040 - k * 40} rx={70} ry={150} fill={k === 1 ? "#1A1248" : "#120C34"} transform={`rotate(${40 - k * 30 + 2 * Math.sin((frame + SHIFT) / 50 + k)} ${1860 - k * 70} ${1080})`} />
          ))}
        </svg>
      </DepthLayer>
    </TactileStage>
  );
};
