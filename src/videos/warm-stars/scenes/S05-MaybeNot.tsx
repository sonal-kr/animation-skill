/**
 * S05 · Maybe Not (global 2964–3898, offset 2964)
 * magentaPlasma, cosy-interior shift · cutaway of a space station made of big cylindrical modules, orbiting slowly
 * over Earth (the main module's near wall is cut open; truss, solar wings, nodes and more modules around it).
 * The dive opens on the warm star on the module's back-wall screen; the lead jumps: "Wait. Actual aliens?" and the
 * ALIENS? dial slams to YES. "Maybe not. Probably not." swings it back to NO while she deflates.
 * Three story cards pop out of the screen, then stack into one ("a much stranger story") → whip right.
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  TactileStage, DepthLayer, ExperiencerCharacter, ContactShadow, ImpactBurst, Glow,
  springAt, springTrack, breathe, POSES, type CharacterLook,
} from "../../../components/hybrid-kit";
import { WallScreen, AliensDial, StoryCard, PlasmaNight } from "../props/room";
import { EarthLimb } from "../props/orbit";
import { StationBehind, LeftNode, MainModule, RobotArm, SCREEN_AT, DIAL_AT, SCREEN_C, DIAL_C, DECK_Y, STATION_PIVOT, STATION_SCALE, stationPoint } from "../props/station";
import { W2, P2 } from "../cues";
import { LEAD } from "../lead";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const FEET = { x: 850, y: DECK_Y + 6 };
const TARGETS = [
  { x: 1600, y: 230 },
  { x: 1660, y: 480 },
  { x: 1600, y: 730 },
];
const STACK = { x: 1630, y: 480 };

export const S05MaybeNot: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P2.S05.offset;
  const L = (g: number) => g - o;
  const sc = stationPoint(SCREEN_C); // frame position of the screen (cards fly out of it)

  // ── dial needle ────────────────────────────────────────────────────────────
  const needleTrack = springTrack(frame, fps, [
    { frame: 0, value: { a: -14 } },
    { frame: L(W2.wait) + 6, value: { a: 18 }, preset: "SNAPPY_POP" },
    { frame: L(W2.aliens) - 2, value: { a: 70 }, preset: "HEAVY_SLAM" },
    { frame: L(W2.maybe) + 8, value: { a: 0 }, preset: "SNAPPY_POP" },
    { frame: L(W2.probably) + 8, value: { a: -62 }, preset: "SNAPPY_POP" },
    { frame: L(W2.thats) + 6, value: { a: -18 }, preset: "TACTILE_WEIGHT" },
  ]).a;
  const undecided = frame >= L(W2.thats) ? 16 * Math.sin((frame - L(W2.thats)) / 7) * interpolate(frame, [L(W2.thats), L(W2.thats) + 30], [0, 1], clamp) : 0;
  const needle = needleTrack + undecided + 1.5 * breathe(frame, fps, 1.3, "needle");
  const yes = interpolate(needle, [30, 66], [0, 1], clamp);
  const dialC = DIAL_C;

  // ── cards ──────────────────────────────────────────────────────────────────
  const cardAt = [L(W2.howWe) + 4, L(W2.whatThey) + 4, L(W2.andWhat) + 4];
  const stack = springAt(frame, fps, "TACTILE_WEIGHT", L(W2.thats) - 4);
  const seal = springAt(frame, fps, "HEAVY_SLAM", L(W2.stranger));

  // ── camera: settle from the dive, truck toward the cards, push on the stack ──
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { x: 0, y: 0, push: 0.06, roll: 0 } },
    { frame: 30, value: { x: 0, y: 0, push: 0, roll: 0 } },
    { frame: L(W2.howWe), value: { x: 80, y: -10, push: 0.06, roll: -0.4 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W2.thats) + 6, value: { x: 190, y: -30, push: 0.2, roll: 0 }, preset: "TACTILE_WEIGHT" },
  ]);
  const landing = L(W2.wait) + 18;
  // the station drifts slowly; Earth scrolls underneath (orbit)
  const drift = { x: -frame * 0.05, rot: -0.5 + frame * 0.001 };
  const float = 10 + 8 * breathe(frame, fps, 3.2, "float");
  const stationT = `translateX(${drift.x}px) rotate(${drift.rot}deg) scale(${STATION_SCALE})`;

  return (
    <TactileStage mode="magentaPlasma" camera={{ ...cam, roll: cam.roll + 0.3 * breathe(frame, fps, 8, "s05roll") }} baseColor="#1A0838" palette={{ shadow: "#12042A", accents: ["#FF3DF0", "#FFE36A", "#2FD5F5"] }} vignette={0.45}>
      <DepthLayer depth="farSky">
        <PlasmaNight frame={frame} fps={fps} />
        <EarthLimb cx={960} cy={2720} r={1950} drift={frame * 1.1} id="s05earth" night={0.5} />
      </DepthLayer>
      <DepthLayer depth="background" parallax={0.85}>
        <div style={{ position: "absolute", inset: 0, transform: stationT, transformOrigin: `${STATION_PIVOT.x}px ${STATION_PIVOT.y}px` }}>
          <StationBehind frame={frame} />
          <LeftNode />
        </div>
      </DepthLayer>

      <DepthLayer depth="subject">
        <div style={{ position: "absolute", inset: 0, transform: stationT, transformOrigin: `${STATION_PIVOT.x}px ${STATION_PIVOT.y}px` }}>
        <MainModule frame={frame} fps={fps} />
        <WallScreen frame={frame} fps={fps} glow={1} placement={SCREEN_AT} />
        <Glow x={SCREEN_C.x} y={SCREEN_C.y} radius={70} color="#FF8A3A" core="#FFE9D6" intensity={0.3} halo={2.6} />
        <AliensDial needle={needle} yes={yes} placement={DIAL_AT} />
        {yes > 0.01 ? <Glow x={dialC.x} y={dialC.y - 60} radius={120} color="#FF3DF0" core="#FFFFFF" intensity={0.4 * yes} halo={2.4} /> : null}
        <ImpactBurst at={L(W2.aliens) + 6} x={dialC.x + 60} y={dialC.y - 120} color="#FF3DF0" radius={160} particles={12} seed="dialyes" />
        <ContactShadow x={FEET.x} y={FEET.y} width={150} color="#12042A" height={float} />
        <ImpactBurst at={landing} x={FEET.x} y={FEET.y} color="#E05BFF" dust="#3A0A3E" radius={140} particles={10} flatten={0.4} seed="leadland" />
        <ExperiencerCharacter
          id="viewer"
          x={FEET.x}
          y={FEET.y - float}
          height={380}
          look={LEAD as CharacterLook}
          rim="#FF3DF0"
          timelineOffset={o}
          jumps={[{ at: L(W2.wait) - 4, height: 56, duration: 22 }]}
          lookAt={frame < L(W2.maybe) ? { x: 0.3, y: -0.1 } : frame < L(W2.howWe) ? { x: -0.5, y: -0.4 } : { x: 0.9, y: -0.5 }}
          reactions={[
            { frame: 0, pose: { ...POSES.curious, headTurn: 0.4 } },
            { frame: L(W2.wait) - 6, pose: "shocked" },
            { frame: L(W2.maybe) + 4, pose: { ...POSES.sad, browAngle: 0.5, smile: -0.1 } },
            { frame: L(W2.probably) + 4, pose: { ...POSES.sad, shrug: 0.6, crouch: 0.15, smile: -0.3 } },
            { frame: L(W2.probably) + 50, pose: { ...POSES.relieved, smile: 0.45 } },
            { frame: L(W2.howWe), pose: { ...POSES.curious, headTurn: 0.6, headTilt: -6 } },
            { frame: L(W2.thats), pose: { ...POSES.thinking, smile: 0.5, headTurn: 0.5 } },
          ]}
        />
        </div>
      </DepthLayer>
      <DepthLayer depth="foreground" parallax={1.3}>
        <div style={{ position: "absolute", inset: 0, transform: "translate(-120px, 90px) scale(0.8)", transformOrigin: "0 1080px" }}>
          <RobotArm frame={frame} />
        </div>
      </DepthLayer>

      <DepthLayer depth="overlayFx" parallax={1.2}>
        {[0, 1, 2].map((k) => {
          const t = springAt(frame, fps, "SNAPPY_POP", cardAt[k]);
          if (t <= 0.001) return null;
          const tgt = TARGETS[k];
          const st = { x: STACK.x + (k - 1) * 12, y: STACK.y - (k - 1) * 14 };
          const p = { x: lerp(lerp(sc.x, tgt.x, t), st.x, stack), y: lerp(lerp(sc.y, tgt.y, t), st.y, stack) };
          const s = 0.15 + 0.85 * t;
          const bob = 6 * breathe(frame, fps, 2.4, `card${k}`) * (1 - stack);
          const rot = (k - 1) * 2.5 * stack + 1.2 * breathe(frame, fps, 3.1, `cr${k}`);
          return (
            <div key={k} style={{ position: "absolute", left: p.x - 210, top: p.y - 75 + bob, transform: `scale(${s}) rotate(${rot}deg)`, transformOrigin: "50% 50%", opacity: Math.min(1, t * 3) }}>
              <StoryCard kind={k as 0 | 1 | 2} seal={k === 2 ? seal : 0} frame={frame} />
            </div>
          );
        })}
        {seal > 0.01 ? <Glow x={STACK.x + 200} y={STACK.y - 90} radius={60} color="#FFE36A" core="#FFFFFF" intensity={0.35 * seal} halo={2.4} /> : null}
      </DepthLayer>
    </TactileStage>
  );
};
