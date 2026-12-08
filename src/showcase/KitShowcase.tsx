/**
 * KitShowcase — a 2-scene smoke test of the hybrid kit (NOT a template to copy).
 * Scene A: macro "void" world, 3D hero slams in, ripple + cascade, character reacts then speaks.
 * Scene B: opens from inside the hero via a Z-axis dive.
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import {
  Cascade,
  DepthLayer,
  ExperiencerCharacter,
  ExtrudedPolygon,
  Glow,
  GlowSprite3D,
  ImpactBurst,
  KineticWrapper,
  Kinetic3D,
  RoundedSlab,
  SeamlessSeries,
  Stage3D,
  TactileStage,
  VoiceoverProvider,
  breathe,
  rand,
  springTrack,
  useImpactReaction,
  useNarratorBeat,
  type Timeline,
} from "../components/hybrid-kit";

const SLAM_AT = 24;

const Pebble: React.FC<{ i: number; x: number; y: number }> = ({ i, x, y }) => {
  const r = useImpactReaction(SLAM_AT + 8, Math.hypot(x - 960, y - 600));
  const size = rand(`pb-${i}`, 18, 42);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: r.transform }}>
      <div style={{ width: size * 2.2, height: size, borderRadius: size, background: i % 2 ? "#34E8F5" : "#FF2BD6", opacity: 0.85 }} />
    </div>
  );
};

const SceneA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { beats } = useNarratorBeat();
  // camera keys come from narrator beats (beat 0 → slow push, beat 1 → orbit + push)
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { x: 0, y: 0, push: -0.15, orbit: 0 } },
    { frame: beats[0]?.startFrame ?? 18, value: { x: 0, y: -10, push: 0.05, orbit: 6 } },
    { frame: 240, value: { x: 120, y: 0, push: 0.12, orbit: -8 } },
  ]);
  const glow = breathe(frame, fps, 2.6, "core");
  return (
    <TactileStage mode="magentaPlasma" camera={{ ...cam, roll: 0, tilt: 0 }}>
      <DepthLayer depth="farSky">
        <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 55%, #6A1E9E 0%, #3A0A3E 45%, #1A0838 100%)" }} />
      </DepthLayer>
      <DepthLayer depth="background">
        <Glow x={960} y={560} radius={90} color="#FF3DF0" core="#FFE36A" intensity={0.8 + glow * 0.15} />
      </DepthLayer>
      <DepthLayer depth="midground">
        {Array.from({ length: 16 }, (_, i) => (
          <Pebble key={i} i={i} x={rand(`px-${i}`, 160, 1700)} y={rand(`py-${i}`, 650, 900)} />
        ))}
        <ImpactBurst at={SLAM_AT + 8} x={960} y={760} color="#FFE36A" dust="#34E8F5" />
      </DepthLayer>
      <Stage3D rim="#34E8F5">
        <Kinetic3D delay={SLAM_AT} from={[0, 3, 0]} impacts={[SLAM_AT + 8]} ambient={{ bob: 5, period: 3.4, seed: "cell" }}>
          <ExtrudedPolygon sides={6} radius={1.15} color="#8A3BFF" rotation={[-0.3, -0.45, 0]} />
          <RoundedSlab size={[0.9, 0.9, 0.9]} radius={0.3} color="#FF3DF0" position={[0, 0, 0.45]} material={{ emissive: "#FF3DF0", emissiveIntensity: 0.25 }} />
          <GlowSprite3D color="#FF6FE0" size={4} position={[0, 0, -0.6]} intensity={0.6} />
        </Kinetic3D>
      </Stage3D>
      <DepthLayer depth="subject">
        <Cascade delay={70} step={4} pattern="center-out" positions={[0, 1, 2, 3, 4].map((i) => ({ x: 640 + i * 140, y: 230 }))}>
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} style={{ width: 70, height: 70, borderRadius: 24, background: "#FFE36A", filter: "url(#thm-z2)" }} />
          ))}
        </Cascade>
        <ExperiencerCharacter
          id="maya"
          x={1480}
          y={940}
          height={440}
          enterAt={230}
          look={{ gender: "female", skin: "peach", hairStyle: "bob", hairColor: "auburn", wardrobe: "labCoat", glasses: true }}
          reactions={[
            { frame: 0, pose: "idle" },
            { frame: 250, pose: "curious" },
            { frame: 330, pose: "shocked" },
          ]}
          lookAt={{ x: -0.6, y: 0 }}
        />
      </DepthLayer>
      <DepthLayer depth="foreground">
        {Array.from({ length: 7 }, (_, i) => (
          <div key={i} style={{ position: "absolute", left: i * 300 - 120, top: 960 + rand(`fg-${i}`, -30, 40), width: 340, height: 260, borderRadius: 170, background: "#12042A" }} />
        ))}
      </DepthLayer>
    </TactileStage>
  );
};

const SceneB: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { push: 0.3, y: 40 } },
    { frame: 20, value: { push: 0, y: 0 }, preset: "TACTILE_WEIGHT" },
  ]);
  return (
    <TactileStage mode="dayBloom" camera={{ push: cam.push, y: cam.y }}>
      <DepthLayer depth="farSky">
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #3FF0D0 0%, #9FFFE0 60%, #DFFFE8 100%)" }} />
      </DepthLayer>
      <Stage3D rim="#FFC72C">
        {Array.from({ length: 9 }, (_, i) => (
          <Kinetic3D key={i} delay={10 + i * 4} preset="SNAPPY_POP" from={[0, -1.5, 0]} position={[(i % 3) - 1, Math.floor(i / 3) - 1, 0].map((v) => v * 1.5) as [number, number, number]} ambient={{ seed: `c${i}`, bob: 4 }}>
            <RoundedSlab size={[1.1, 1.1, 0.5]} radius={0.22} color={i % 2 ? "#4FB548" : "#3B8CE8"} />
          </Kinetic3D>
        ))}
      </Stage3D>
    </TactileStage>
  );
};

const ORB = "M 520 540 A 180 180 0 1 0 880 540 A 180 180 0 1 0 520 540 Z";
const SLAB = "M 1040 360 H 1400 Q 1460 360 1460 420 V 660 Q 1460 720 1400 720 H 1040 Q 980 720 980 660 V 420 Q 980 360 1040 360 Z";

/** Scene C: 2D-only lab world, hero orb that becomes scene D's slab via matchMorph. */
const SceneC: React.FC = () => (
  <TactileStage mode="labViolet">
    <DepthLayer depth="farSky">
      <AbsoluteFill style={{ background: "linear-gradient(180deg, #4A23B8 0%, #6A3BE0 70%, #3A1E9E 100%)" }} />
    </DepthLayer>
    <DepthLayer depth="subject">
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <path d={ORB} fill="#FFC93A" filter="url(#thm-z3)" />
      </svg>
    </DepthLayer>
    <DepthLayer depth="foreground">
      <div style={{ position: "absolute", left: 1500, top: 700, width: 600, height: 500, borderRadius: 300, background: "#1E0C66" }} />
    </DepthLayer>
  </TactileStage>
);

/** Scene D: lava world receiving the morphed slab. */
const SceneD: React.FC = () => (
  <TactileStage mode="lavaHeat">
    <DepthLayer depth="farSky">
      <AbsoluteFill style={{ background: "linear-gradient(160deg, #E3164E 0%, #F0283C 40%, #FF8A1A 80%, #FFB21E 100%)" }} />
    </DepthLayer>
    <DepthLayer depth="subject">
      {/* the real focal object takes over exactly at the morph hand-off (≈ 85 % of 32 frames) */}
      <KineticWrapper delay={26} mode="appear" from={{ x: 0, y: 0 }} preset="SNAPPY_POP" origin="1220px 540px" style={{ left: 0, top: 0 }}>
        <svg width={1920} height={1080} style={{ position: "absolute" }}>
          <path d={SLAB} fill="#4A0626" />
        </svg>
      </KineticWrapper>
    </DepthLayer>
  </TactileStage>
);

export const KitShowcase: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <VoiceoverProvider timeline={timeline}>
    <SeamlessSeries
      scenes={[
        { id: "macro-cell", durationInFrames: 420, node: <SceneA />, out: { kind: "zDive", frames: 40, props: { focusX: 0.5, focusY: 0.5, rim: "#FFE36A" } } },
        { id: "tissue-grid", durationInFrames: 260, node: <SceneB />, out: { kind: "whip", frames: 26, props: { direction: "left", slabColors: ["#3A1E9E", "#6A3BE0", "#FFC93A"] } } },
        { id: "lab-orb", durationInFrames: 200, node: <SceneC />, out: { kind: "matchMorph", frames: 32, props: { fromPath: ORB, toPath: SLAB, fromColor: "#FFC93A", toColor: "#4A0626" } } },
        { id: "lava-slab", durationInFrames: 160, node: <SceneD /> },
      ]}
    />
  </VoiceoverProvider>
);
