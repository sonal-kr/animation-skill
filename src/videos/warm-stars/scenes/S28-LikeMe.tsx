/**
 * Part 9 opens on S27's last frame (the 10 µm peak) — S27 keeps running as the "tail".
 * S27 tail (global 19794–20148): "And here's the fun part": the camera leans into the peak. "You glow": a lavender
 * "you" curve (≈ 310 K) rises off the axis and lands with its peak at ≈ 9.4 µm, almost on top of the swarm's.
 * "Almost exactly that wavelength too": both peaks pulse together. Exit: matchMorph(the lavender "you" hump → her).
 *
 * S28 · Like Me? (global 20118–20654, offset 20118)
 * labViolet · her HOME LAB, back on Earth (the night-city window of Part 3: she is "you" again).
 * The morph lands on her glowing bust (close); she looks down at herself, laughs; "an alien megastructure" — a tiny
 * swarm pops onto her raised palm, "would glow" — it glows like her; "…like me?" — hand to her chest. The narrator:
 * "Like you" — her waves flare (≈ 10 µm chip); "your dog" — her dog pops up beside her, paws on the desk, and glows;
 * "and a warm cup of coffee" — she lifts her mug, the hottest glow of all. Camera: close → stepped pull-back to a
 * three-glow medium. Exit: whip(up).
 */
import React from "react";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ExperiencerCharacter, KineticWrapper, Glow, POSES, springAt, springTrack, breathe, useCharacterDrive, skin, type CharacterLook, type PoseKey, type PoseParams } from "../../../components/hybrid-kit";
import { LabWall, Chair, Radio, DeskStuff, Desk, Headphones, ThermalCam, leadPoints, LEAD_AT, CAM_REST, DESK_Y } from "../props/homelab";
import { BoardIdeas } from "../props/scifi";
import { Chip } from "../props/space";
import { GRAPH, PEAK_300, xOfL, planck, LMAX } from "../props/spectrum";
import { HeatRays, HeatRipples, DogHead, DogPaws, HandMug, SwarmIcon } from "../props/glowers";
import { S27RoomTemperatureGlow } from "./S27-RoomTemperatureGlow";
import { P8, P9, W9 } from "../cues";
import { LEAD } from "../lead";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const FPS = 60;

// ═══ S27 tail ══════════════════════════════════════════════════════════════════
const ot = P9.S27T.offset;
const Lt = (g: number) => g - ot;
/** S27's settled camera: stage → screen */
const s27 = (p: { x: number; y: number }) => ({ x: 960 + 0.9 * (p.x - 960), y: 540 + 0.9 * (p.y - 780) });
const PK = s27(PEAK_300);
const tailK = (frame: number) => 1 + 0.12 * springAt(frame, FPS, "TACTILE_WEIGHT", Lt(W9.fun) - 6);
const push = (p: { x: number; y: number }, k: number) => ({ x: PK.x + k * (p.x - PK.x), y: PK.y + k * (p.y - PK.y) });

const T_YOU = 310;
const YOU_H = GRAPH.h * 0.88;
const youPts = (h: number, from: number) => {
  const peak = planck(2898 / T_YOU, T_YOU);
  const n = 120;
  return Array.from({ length: n + 1 }, (_, k) => {
    const um = from * Math.pow(LMAX / from, k / n);
    return { x: xOfL(um), y: GRAPH.base - (planck(um, T_YOU) / peak) * h };
  });
};
const YOU_PEAK = { x: xOfL(2898 / T_YOU), y: GRAPH.base - YOU_H };

/** the lavender hump on screen at the start of the morph */
export const S27T_YOU_PATH = (() => {
  const k = tailK(P9.S27T.duration - P9.S27T.out);
  const pts = youPts(YOU_H, 3.4).map((p) => push(s27(p), k));
  const b0 = push(s27({ x: xOfL(3.4), y: GRAPH.base }), k);
  const b1 = push(s27({ x: xOfL(LMAX), y: GRAPH.base }), k);
  return `M ${b0.x.toFixed(1)} ${b0.y.toFixed(1)} ${pts.map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ")} L ${b1.x.toFixed(1)} ${b1.y.toFixed(1)} Z`;
})();

export const S27Tail: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const k = tailK(frame);
  const grow = springAt(frame, fps, "HEAVY_SLAM", Lt(W9.you) - 10);
  const glow = interpolate(frame, [Lt(W9.glow) - 4, Lt(W9.glow) + 20], [0, 1], clamp);
  const sync = interpolate(frame, [Lt(W9.almost), Lt(W9.almost) + 16], [0, 1], clamp);
  const pulse = sync * (0.5 + 0.5 * Math.sin((frame - Lt(W9.almost)) / 5));
  const pts = youPts(YOU_H * Math.max(0, grow), 0.9).map(s27);
  const line = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const base0 = s27({ x: xOfL(0.9), y: GRAPH.base });
  const base1 = s27({ x: xOfL(LMAX), y: GRAPH.base });
  const yp = s27(YOU_PEAK);
  const chip = s27({ x: xOfL(5.2), y: GRAPH.base - GRAPH.h * 0.5 });
  return (
    <AbsoluteFill style={{ transform: `scale(${k})`, transformOrigin: `${PK.x}px ${PK.y}px` }}>
      <Sequence from={-P8.S27.duration} name="S27-continued">
        <S27RoomTemperatureGlow />
      </Sequence>
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <defs>
          <linearGradient id="s27t-you" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#D8CCFF" stopOpacity={0.5 + 0.25 * glow} />
            <stop offset="1" stopColor="#7B5BFF" stopOpacity="0.08" />
          </linearGradient>
        </defs>
        {grow > 0.01 ? (
          <g>
            <polygon points={`${base0.x},${base0.y} ${line} ${base1.x},${base1.y}`} fill="url(#s27t-you)" />
            <polyline points={line} fill="none" stroke="#D8CCFF" strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
            {grow > 0.6 ? (
              <g>
                <circle cx={yp.x} cy={yp.y} r={11 + 3 * pulse} fill="#F2EEFF" />
                <circle cx={yp.x} cy={yp.y} r={22 + 14 * pulse} fill="none" stroke="#D8CCFF" strokeWidth={3} opacity={0.3 + 0.5 * pulse} />
                <circle cx={PK.x} cy={PK.y} r={28 + 14 * pulse} fill="none" stroke="#FFF3B0" strokeWidth={3} opacity={0.5 * pulse} />
              </g>
            ) : null}
          </g>
        ) : null}
      </svg>
      <KineticWrapper delay={Lt(W9.almost) - 6} preset="SNAPPY_POP" style={{ left: chip.x, top: chip.y }} origin="100% 50%" from={{ x: 20, y: 0 }}>
        <div style={{ transform: "translate(-100%, -50%)" }}>
          <Chip text="you ≈ 9.4 µm" size={42} color="#1E0C66" bg="#D8CCFF" style={{ textTransform: "none" }} />
        </div>
      </KineticWrapper>
    </AbsoluteFill>
  );
};

// ═══ S28 ═══════════════════════════════════════════════════════════════════════
const o = P9.S28.offset;
const L = (g: number) => g - o;
const BG_P = 0.85;
/** camera key that centres world point (wx, wy) at push p (subject layer, parallax 1) */
const C = (p: number, wx: number, wy: number) => {
  const s = Math.exp(0.9 * p);
  return { x: s * (wx - 960), y: s * (wy - 540), push: p };
};
const CAM0 = C(0.55, 905, 655);
const camKeys = [
  { frame: 0, value: CAM0 },
  { frame: L(W9.alien) - 14, value: C(0.42, 990, 640), preset: "TACTILE_WEIGHT" as const },
  { frame: L(W9.like) - 10, value: C(0.48, 925, 655), preset: "TACTILE_WEIGHT" as const },
  { frame: L(W9.like2) - 6, value: C(0.3, 975, 670), preset: "TACTILE_WEIGHT" as const },
  { frame: L(W9.and2) - 8, value: C(0.34, 940, 680), preset: "TACTILE_WEIGHT" as const },
];
const toScreen0 = (p: { x: number; y: number }) => {
  const s = Math.exp(0.9 * CAM0.push);
  return { x: 960 - CAM0.x + s * (p.x - 960), y: 540 - CAM0.y + s * (p.y - 540) };
};

const ARMS0 = { armL: 20, foreL: 157, armR: 14, foreR: 40 };
const DOWN: PoseParams = { ...POSES.idle, ...ARMS0, lean: 2, headTilt: 12, headTurn: 0.05, brow: 0.85, browAngle: 0.3, eyeOpen: 1.15, smile: 0.15 };
const LAUGH: PoseParams = { ...POSES.idle, ...ARMS0, lean: -4, headTilt: -10, headTurn: 0.05, brow: 0.6, browAngle: 0.1, eyeOpen: 0.3, smile: 1, shrug: 0.5 };
const PRESENT: PoseParams = { ...POSES.idle, armL: 20, foreL: 157, armR: 60, foreR: -120, lean: 2, headTilt: -4, headTurn: 0.35, brow: 0.6, eyeOpen: 1.1, smile: 0.6 };
const ME: PoseParams = { ...POSES.idle, armL: 20, foreL: 157, armR: 25, foreR: 125, lean: 4, headTilt: 9, headTurn: 0, brow: 0.95, browAngle: 0.15, eyeOpen: 1.15, smile: 0.8 };
const GRIN: PoseParams = { ...ME, lean: 1, headTilt: 4, brow: 0.5, browAngle: 0, eyeOpen: 0.85, smile: 1 };
const DOGLOOK: PoseParams = { ...POSES.idle, armL: 20, foreL: 157, armR: 22, foreR: 70, lean: 3, headTilt: 9, headTurn: 0.42, brow: 0.6, eyeOpen: 0.95, smile: 1 };
const TOAST: PoseParams = { ...POSES.idle, armL: 36, foreL: 160, armR: 22, foreR: 70, lean: 1, headTilt: -3, headTurn: 0.05, brow: 0.55, eyeOpen: 1, smile: 1 };

/** her glowing bust at S28's first frame — the morph lands here */
export const S28_BUST_PATH = (() => {
  const pts = leadPoints(DOWN, LEAD_AT.x, LEAD_AT.y, LEAD_AT.h);
  const h = toScreen0(pts.head);
  const s = Math.exp(0.9 * CAM0.push);
  const r = pts.headR * s * 1.04;
  const desk = toScreen0({ x: LEAD_AT.x, y: DESK_Y }).y;
  const shL = toScreen0({ x: LEAD_AT.x - 70, y: pts.neck.y + 8 });
  const shR = toScreen0({ x: LEAD_AT.x + 70, y: pts.neck.y + 8 });
  const nx = r * 0.3;
  const ny = Math.sqrt(r * r - nx * nx);
  return [
    `M ${(shL.x - 70).toFixed(1)} ${desk.toFixed(1)}`,
    `C ${(shL.x - 70).toFixed(1)} ${(shL.y + 120).toFixed(1)} ${(shL.x - 40).toFixed(1)} ${(shL.y + 10).toFixed(1)} ${shL.x.toFixed(1)} ${shL.y.toFixed(1)}`,
    `L ${(h.x - nx).toFixed(1)} ${(h.y + ny).toFixed(1)}`,
    `A ${r.toFixed(1)} ${r.toFixed(1)} 0 1 1 ${(h.x + nx).toFixed(1)} ${(h.y + ny).toFixed(1)}`,
    `L ${shR.x.toFixed(1)} ${shR.y.toFixed(1)}`,
    `C ${(shR.x + 40).toFixed(1)} ${(shR.y + 10).toFixed(1)} ${(shR.x + 70).toFixed(1)} ${(shR.y + 120).toFixed(1)} ${(shR.x + 70).toFixed(1)} ${desk.toFixed(1)}`,
    "Z",
  ].join(" ");
})();

const DOG = { x: 1018, y: 744 };
/** the warm outline glow every glower gets (0..1) */
const glowF = (g: number) =>
  g <= 0.01 ? "none" : `drop-shadow(0 0 ${10 + 8 * g}px rgba(255,170,80,${(0.35 + 0.5 * g).toFixed(3)})) drop-shadow(0 0 ${26 + 20 * g}px rgba(240,78,90,${(0.25 + 0.45 * g).toFixed(3)}))`;
const SKIN = skin("peach");

export const S28LikeMe: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prog = (a: number, b: number) => interpolate(frame, [a, b], [0, 1], clamp);

  const reactions: PoseKey[] = [
    { frame: 0, pose: DOWN },
    { frame: L(W9.so) - 6, pose: LAUGH },
    { frame: L(W9.alien) - 12, pose: PRESENT },
    { frame: L(W9.like) - 8, pose: ME },
    { frame: L(W9.like2) + 6, pose: GRIN },
    { frame: L(W9.your) - 4, pose: DOGLOOK },
    { frame: L(W9.and2) - 4, pose: TOAST },
  ];
  const raw = useCharacterDrive("viewer", reactions, o);
  // her own gestures on her line (not the generic talking arm): arms follow the reaction track only
  const arms = springTrack(frame, fps, reactions.map((r) => ({ frame: r.frame, value: { armL: (r.pose as PoseParams).armL, foreL: (r.pose as PoseParams).foreL, armR: (r.pose as PoseParams).armR, foreR: (r.pose as PoseParams).foreR }, preset: "SNAPPY_POP" as const })));
  const laughT = frame - (L(W9.so) - 4);
  const laughing = laughT > 0 && laughT < 52 ? Math.sin((laughT / 52) * Math.PI) : 0;
  const bounce = laughing * Math.sin(laughT / 2.6);
  const pose: PoseParams = {
    ...raw.pose,
    ...arms,
    shrug: raw.pose.shrug + 0.35 * bounce,
    headTilt: raw.pose.headTilt + 3 * bounce,
    eyeOpen: laughing > 0.3 ? Math.min(raw.pose.eyeOpen, 0.4) : raw.pose.eyeOpen,
  };
  const drive = { ...raw, pose };
  const pts = leadPoints(pose, LEAD_AT.x, LEAD_AT.y, LEAD_AT.h);
  const lookAt =
    frame < L(W9.so) - 6 ? { x: 0.1, y: 0.75 } : frame < L(W9.alien) - 12 ? { x: 0, y: -0.1 } : frame < L(W9.like) - 8 ? { x: 0.75, y: -0.55 } : frame < L(W9.your) - 4 ? { x: 0, y: 0.05 } : frame < L(W9.and2) - 4 ? { x: 0.7, y: 0.35 } : { x: -0.1, y: 0 };

  const cam = springTrack(frame, fps, camKeys);

  // her glow: full from the morph, settles, flares on "glow", "like me" and "like you"
  const flare = (g: number) => Math.max(0, 1 - Math.abs(frame - L(g)) / 40);
  const herGlow = Math.min(1, 0.5 + 0.5 * (1 - prog(0, 70)) + 0.35 * flare(W9.glow2 + 10) + 0.3 * flare(W9.me + 6) + 0.5 * flare(W9.you2 + 4));
  const herRays = Math.min(1, 0.45 + 0.55 * (1 - prog(10, 80)) + 0.55 * flare(W9.you2 + 4));
  // the little swarm on her palm
  const icon = Math.max(0, springAt(frame, fps, "SNAPPY_POP", L(W9.alien) - 4) - springAt(frame, fps, "SNAPPY_POP", L(W9.like) - 2));
  const iconWarm = prog(L(W9.glow2) - 6, L(W9.glow2) + 16);
  // the dog
  const pop = springAt(frame, fps, "SNAPPY_POP", L(W9.dog) - 12);
  const popV = springAt(frame, fps, "SNAPPY_POP", L(W9.dog) - 14);
  const earLag = Math.max(-1, Math.min(1, (popV - pop) * 6 + 0.4 * Math.sin((frame - L(W9.dog)) / 5) * Math.exp(-Math.max(0, frame - L(W9.dog)) / 40)));
  const dogGlow = prog(L(W9.dog) - 2, L(W9.dog) + 20) * (0.6 + 0.4 * flare(W9.dog + 8));
  const dogTilt = 6 * Math.sin((frame - L(W9.dog)) / 14) * (pop > 0.5 ? 1 : 0) + 6;
  const dogBlink = (frame % 170) > 162 ? 1 : 0;
  // the mug
  const mugGlow = Math.min(1, 0.35 + 0.65 * prog(L(W9.warm) - 8, L(W9.coffee)));
  const mugLift = springAt(frame, fps, "SNAPPY_POP", L(W9.and2) - 4);
  const mug = { x: pts.handL.x + 6, y: pts.handL.y - 30 - 14 * mugLift };

  return (
    <TactileStage mode="labViolet" camera={{ ...cam, roll: 0.25 * breathe(frame, fps, 7, "s28roll") }} baseColor="#1E1650" palette={{ shadow: "#120C34", accents: ["#FF9A3A", "#2FD5C8", "#D8CCFF"] }} vignette={0.5}>
      <DepthLayer depth="background" parallax={BG_P}>
        <LabWall frame={frame} />
        <BoardIdeas rings={[1, 1, 1, 1, 1, 1, 1]} bolt={1} q={1} frame={frame} />
      </DepthLayer>
      <DepthLayer depth="subject" parallax={1}>
        <HeatRipples cx={LEAD_AT.x} cy={pts.neck.y + 10} r0={150} r1={470} frame={frame} o={0.75 * herRays} squash={0.92} />
        <Chair x={LEAD_AT.x} />
        <Glow x={LEAD_AT.x} y={pts.neck.y + 30} radius={150} color="#F04E5A" core="#FFB45A" intensity={0.35 + 0.45 * herGlow} halo={2.4} />
        <div style={{ position: "absolute", inset: 0, filter: glowF(herGlow) }}>
          <ExperiencerCharacter id="viewer" x={LEAD_AT.x} y={LEAD_AT.y} height={LEAD_AT.h} look={LEAD as CharacterLook} rim="#FF9A3A" drive={drive} lookAt={lookAt} />
        </div>
        <Headphones head={pts.head} headR={pts.headR} tilt={pts.tilt} down={1} neck={pts.neck} />
        {/* the little swarm on her raised palm */}
        <SwarmIcon x={pts.handR.x} y={pts.handR.y - 78} s={0.9 * icon} frame={frame} warm={iconWarm} />
        <HeatRays id="s28-icon" cx={pts.handR.x} cy={pts.handR.y - 78} r0={72} len={150} angles={[-140, -90, -40]} frame={frame} o={iconWarm * Math.min(1, icon)} amp={9} width={5} />
        {/* her dog, behind the desk beside her chair */}
        {dogGlow > 0.01 ? <Glow x={DOG.x} y={DOG.y + 10} radius={90} color="#F04E5A" core="#FFB45A" intensity={0.3 + 0.4 * dogGlow} halo={2.2} /> : null}
        <HeatRipples cx={DOG.x} cy={DOG.y} r0={70} r1={250} frame={frame + 20} o={0.8 * dogGlow} width={6} />
        <div style={{ position: "absolute", inset: 0, filter: glowF(dogGlow) }}>
          {pop > 0.01 ? <DogHead x={DOG.x} y={DOG.y} s={0.95} pop={Math.min(1.08, pop)} tilt={dogTilt} earLag={earLag} tongue={prog(L(W9.dog) + 10, L(W9.dog) + 24)} blink={dogBlink} /> : null}
        </div>
        <Desk />
        <Radio frame={frame} staticAmp={0.15} antennaTilt={70} />
        <DeskStuff frame={frame} noMug />
        <ThermalCam x={CAM_REST.x} y={CAM_REST.y} s={0.46} rot={-12} />
        <DogPaws x={DOG.x} deskY={DESK_Y} s={0.95} pop={pop} />
        {/* her mug, held up; her hand over it */}
        <Glow x={mug.x} y={mug.y} radius={70} color="#FF9A3A" core="#FFF3B0" intensity={0.25 + 0.6 * mugGlow * (0.85 + 0.15 * Math.sin(frame / 8))} halo={2.4} />
        <div style={{ position: "absolute", inset: 0, filter: glowF(0.4 + 0.6 * mugGlow) }}>
          <HandMug x={mug.x} y={mug.y} s={0.78} frame={frame} heat={mugGlow} />
        </div>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <circle cx={pts.handL.x} cy={pts.handL.y} r={pts.scale * 16} fill={SKIN.base} />
          <circle cx={pts.handL.x - 4} cy={pts.handL.y - 4} r={pts.scale * 7} fill={SKIN.light} opacity={0.6} />
        </svg>
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        <KineticWrapper delay={L(W9.like2) - 2} preset="SNAPPY_POP" style={{ left: 880, top: 112 }} origin="50% 50%" from={{ x: 0, y: -20 }}>
          <div style={{ transform: "translateX(-50%)" }}>
            <Chip text="all glow at ≈ 10 µm" size={44} color="#2A0E44" bg="#FFC56A" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
      </DepthLayer>
    </TactileStage>
  );
};
