/**
 * S04 · Five Million Stars (global 2344–3004, offset 2344)
 * labViolet · orbital wide → tilt-down into a big astronomy lab.
 * Part 1's story orb sharpens into a real star; the pull-back reveals a space telescope in Earth orbit
 * looking at that sky. On "a team of astronomers" its data beams down and the camera drops into the lab:
 * three astronomers at consoles watch the telescope's live sky on a huge wall screen. A cyan sweep scans
 * it while a counter rolls to 5,000,000; seven stars flare warm and the team reacts; a lavender ghost of
 * the Part 1 swarm settles round the centre star and the camera pushes into the screen (→ zDive).
 */
import React from "react";
import { interpolate, Easing, useCurrentFrame, useVideoConfig } from "remotion";
import {
  TactileStage, DepthLayer, KineticWrapper, ExperiencerCharacter, springAt, springTrack, breathe, POSES, type CharacterLook,
} from "../../../components/hybrid-kit";
import { Starfield, Chip } from "../props/space";
import { SurveySky, BandGlow, CandidateGlows, GhostSwarm, StoryOrbDot, SEVEN } from "../props/observatory";
import { EarthLimb, SpaceTelescope } from "../props/orbit";
import { LabBack, WallFeed, LiveTag, Console, WALL_CENTRE } from "../props/lab";
import { W2, P2 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const C = { x: 960, y: 540 };
const fmt = (n: number) => n.toLocaleString("en-US");

/** The team (narration only: no lines, so mouths stay closed). Varied cast, lab wardrobe. */
const TEAM: { id: string; look: CharacterLook; x: number; y: number; h: number; facing: 1 | -1 }[] = [
  { id: "astro-a", x: 150, y: 1190, h: 660, facing: 1, look: { gender: "female", skin: "umber", hairStyle: "curly", hairColor: "black", wardrobe: "labCoat", glasses: true } },
  { id: "astro-b", x: 1780, y: 1190, h: 660, facing: -1, look: { gender: "male", skin: "tan", hairStyle: "short", hairColor: "darkBrown", wardrobe: "labCoat", facialHair: "beard" } },
  { id: "astro-c", x: 1180, y: 930, h: 360, facing: 1, look: { gender: "male", skin: "porcelain", hairStyle: "short", hairColor: "ginger", wardrobe: "cozy", colors: { top: "#FFC93A", bottom: "#3A1E9E" } } },
];

export const S04FiveMillionStars: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P2.S04.offset;
  const L = (g: number) => g - o;
  const dur = P2.S04.duration;

  // ── orbit shot: orb → star, pull back to reveal the telescope over Earth ────
  const morph = interpolate(frame, [4, 40], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const density = interpolate(frame, [L(W2.y2024) - 10, L(W2.searched)], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });
  const reveal = springAt(frame, fps, "TACTILE_WEIGHT", 22);
  const orbitS = 3.2 - 2.2 * reveal;
  const scopeIn = springAt(frame, fps, "HEAVY_SLAM", 46);

  // ── tilt down into the lab on "a team of astronomers" ──────────────────────
  const drop = springAt(frame, fps, "TACTILE_WEIGHT", L(W2.aTeam) - 18);
  const orbitY = -drop * 1200;
  const labY = (1 - drop) * 1200;
  const beamT = interpolate(frame, [L(W2.aTeam) - 26, L(W2.aTeam) + 30], [0, 1], clamp);

  // ── scan sweep on the wall screen ──────────────────────────────────────────
  const s0 = L(W2.searched) + 6;
  const passes = [56, 46, 40];
  let sweepX: number | null = null;
  let acc = s0;
  for (const len of passes) {
    if (frame >= acc && frame < acc + len) sweepX = -80 + Easing.inOut(Easing.sin)((frame - acc) / len) * 2080;
    acc += len;
  }
  const scanEnd = acc;
  const count = Math.round(5_000_000 * Math.pow(interpolate(frame, [s0, scanEnd - 6], [0, 1], clamp), 2.2));

  // ── seven flare, the rest dim (ripple 2–4 f later) ─────────────────────────
  const at = SEVEN.map((_, k) => L(W2.seven) - 8 + k * 4);
  const lit = at.map((a) => springAt(frame, fps, "SNAPPY_POP", a));
  const dim = interpolate(frame, [at[0] + 3, at[0] + 22], [0, 1], clamp);
  const ghost = springAt(frame, fps, "TACTILE_WEIGHT", L(W2.theOne) - 14) * interpolate(frame, [L(W2.around), L(W2.aroundEnd)], [1, 0], clamp);

  // ── final push into the wall screen's centre star ──────────────────────────
  const pushT = Easing.in(Easing.cubic)(interpolate(frame, [L(W2.that), dur], [0, 1], clamp));
  const zoom = Math.exp(Math.log(3.4) * pushT);
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { x: 0, y: 0, roll: 0 } },
    { frame: L(W2.searched), value: { x: -10, y: 0, roll: -0.4 } },
    { frame: L(W2.seven), value: { x: 0, y: 0, roll: 0 } },
  ]);
  const sky = (
    <>
      <Starfield count={260} seed="s03real" colors={["#FFFDF6", "#E4DEFF", "#FFE9D6"]} />
      <BandGlow opacity={density} />
      <SurveySky frame={frame} fps={fps} sweepX={sweepX} dim={dim} density={density} lit={lit} />
    </>
  );
  const teamPose = (k: number) => {
    const look = [
      [{ frame: 0, pose: "idle" as const }, { frame: L(W2.searched), pose: { ...POSES.curious, headTurn: 0.5, headTilt: -8 } }, { frame: at[0] + 4, pose: "shocked" as const }, { frame: at[0] + 46, pose: { ...POSES.triumphant, headTurn: 0.4 } }, { frame: L(W2.theOne), pose: { ...POSES.curious, headTurn: 0.5 } }],
      [{ frame: 0, pose: "idle" as const }, { frame: L(W2.searched) + 10, pose: { ...POSES.thinking, headTurn: -0.4 } }, { frame: at[0] + 8, pose: "shocked" as const }, { frame: at[0] + 50, pose: { ...POSES.explaining, headTurn: -0.4 } }],
      [{ frame: 0, pose: "idle" as const }, { frame: L(W2.searched) + 4, pose: { ...POSES.curious, headTilt: -10 } }, { frame: at[0] + 2, pose: { ...POSES.curious, armL: 138, foreL: 12, armR: 12, foreR: 8, headTilt: -12, headTurn: -0.3, smile: 0.6 } }],
    ];
    return look[k];
  };

  return (
    <TactileStage mode="labViolet" camera={{ x: cam.x, y: cam.y, push: 0, roll: cam.roll + 0.3 * breathe(frame, fps, 7, "s04roll") }} baseColor="#05040F" palette={{ shadow: "#1E0C66", accents: ["#2FE8F5", "#FF8A3A", "#B3A4F5"] }} vignette={0.4}>
      {/* ── orbit: the sky, Earth's limb, the telescope ── */}
      <DepthLayer depth="farSky" parallax={0.2}>
        <div style={{ position: "absolute", inset: 0, transform: `translateY(${orbitY * 0.6}px)` }}>
          <div style={{ position: "absolute", inset: 0, background: "#05040F" }} />
          <div style={{ position: "absolute", inset: 0, transform: `scale(${1 + 0.2 * (1 - reveal)})`, transformOrigin: `${C.x}px ${C.y}px` }}>
            {sky}
            <StoryOrbDot x={C.x} y={C.y} t={morph} />
          </div>
        </div>
      </DepthLayer>
      <DepthLayer depth="subject" parallax={0.6}>
        <div style={{ position: "absolute", inset: 0, transform: `translateY(${orbitY}px) scale(${orbitS})`, transformOrigin: `${C.x}px ${C.y}px` }}>
          <div style={{ position: "absolute", inset: 0, opacity: Math.min(1, reveal * 1.6) }}>
            <EarthLimb cx={760} cy={2900} r={2100} drift={frame * 1.4} id="s04earth" />
          </div>
          {/* field of view toward the centre star */}
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: 0.25 * scopeIn }}>
            <path d={`M 1236 664 L ${C.x - 30} ${C.y - 40} L ${C.x + 30} ${C.y + 40} Z`} fill="#2FE8F5" />
          </svg>
          <div style={{ position: "absolute", inset: 0, transform: `translate(${(1 - scopeIn) * 500}px, ${(1 - scopeIn) * 120}px)` }}>
            <SpaceTelescope x={1420} y={740} s={0.95} angle={33 + 1.5 * Math.sin(frame / 60)} frame={frame} />
          </div>
          {/* data downlink to the ground */}
          {beamT > 0 ? (
            <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
              <line x1={1472} y1={921} x2={1472 - 200 * beamT} y2={921 + 1200 * beamT} stroke="#2FE8F5" strokeWidth={8} strokeDasharray="18 22" strokeDashoffset={-frame * 8} strokeLinecap="round" opacity={0.85} />
            </svg>
          ) : null}
        </div>
      </DepthLayer>

      {/* ── the lab ── */}
      <DepthLayer depth="midground" parallax={0.8}>
        {drop > 0.001 ? (
          <div style={{ position: "absolute", inset: 0, transform: `translateY(${labY}px) scale(${zoom})`, transformOrigin: `${WALL_CENTRE.x}px ${WALL_CENTRE.y}px` }}>
            <LabBack frame={frame} fps={fps} />
            <WallFeed>
              {sky}
              <CandidateGlows frame={frame} at={at} lit={lit} />
              <GhostSwarm x={C.x} y={C.y} frame={frame} o={ghost} />
              {sweepX !== null ? (
                <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
                  <defs>
                    <linearGradient id="sweep-g" x1="0" x2="1">
                      <stop offset="0" stopColor="#2FE8F5" stopOpacity={0} />
                      <stop offset="1" stopColor="#2FE8F5" stopOpacity={0.35} />
                    </linearGradient>
                  </defs>
                  <rect x={sweepX - 60} y={0} width={60} height={1080} fill="url(#sweep-g)" />
                  <rect x={sweepX - 4} y={0} width={8} height={1080} rx={4} fill="#A8FFF8" opacity={0.9} />
                </svg>
              ) : null}
            </WallFeed>
            <LiveTag frame={frame} />
            {TEAM.map((m, k) =>
              k === 2 ? (
                <ExperiencerCharacter key={m.id} id={m.id} x={m.x} y={m.y} height={m.h} facing={m.facing} look={m.look} rim="#2FE8F5" timelineOffset={o} reactions={teamPose(k)} lookAt={{ x: -0.3, y: -0.9 }} />
              ) : null,
            )}
          </div>
        ) : null}
      </DepthLayer>
      <DepthLayer depth="foreground" parallax={1.1}>
        {drop > 0.001 ? (
          <div style={{ position: "absolute", inset: 0, transform: `translateY(${labY * 1.3}px) scale(${zoom * zoom})`, transformOrigin: `${WALL_CENTRE.x}px ${WALL_CENTRE.y}px` }}>
            {TEAM.map((m, k) =>
              k < 2 ? (
                <ExperiencerCharacter key={m.id} id={m.id} x={m.x} y={m.y} height={m.h} facing={m.facing} look={m.look} rim="#2FE8F5" timelineOffset={o} reactions={teamPose(k)} lookAt={{ x: k === 0 ? 0.7 : -0.7, y: -0.6 }} />
              ) : null,
            )}
            <Console side={-1} frame={frame} bump={lit[3]} />
            <Console side={1} frame={frame} bump={lit[3]} />
          </div>
        ) : null}
      </DepthLayer>

      <DepthLayer depth="overlayFx" parallax={0}>
        <KineticWrapper delay={L(W2.y2024)} exitAt={L(W2.that) + 20} preset="HEAVY_SLAM" style={{ left: 110, top: 92 }} origin="50% 50%">
          <Chip text="2024" color="#FFC93A" bg="rgba(30,12,102,0.88)" size={46} />
        </KineticWrapper>
        <KineticWrapper delay={L(W2.searched)} exitAt={L(W2.that) + 26} preset="SNAPPY_POP" emphasizeAt={[scanEnd - 6]} style={{ left: 430, top: 640 }} origin="50% 50%">
          <Chip text={`${fmt(count)} stars`} color="#A8FFF8" bg="rgba(30,12,102,0.92)" size={38} style={{ minWidth: 440, textAlign: "center" }} />
        </KineticWrapper>
        <KineticWrapper delay={L(W2.seven) - 2} exitAt={L(W2.that) + 32} preset="HEAVY_SLAM" impacts={[L(W2.seven) + 14]} style={{ left: 1290, top: 640 }} origin="50% 50%">
          <Chip text="7 found" color="#FFB27A" bg="rgba(30,12,102,0.92)" size={38} />
        </KineticWrapper>
      </DepthLayer>
    </TactileStage>
  );
};
