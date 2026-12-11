/**
 * S24 · A Football Field (global 14895–15317, offset 14895) — real scale, the old way.
 * The whip lands high over open country at dusk: a ring-shaped building among fields and roads (a synchrotron).
 * "Before this, the main way to make light like this": its tunnel lights up under the roof as an x-ray glow, an
 * electron bunch races round, and violet light sprays out along each beamline as it passes. "a particle
 * accelerator": label. "the size of a football field": a full pitch drops out of the sky and lands on the ring:
 * the same size. matchMorph: the ring shrinks into S25's star (a football field's job, now done in a dot).
 */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, springAt, springTrack, rgba } from "../../../components/hybrid-kit";
import { FocusLayer, Pill } from "../props/camera";
import { Motes, Grade, Bokeh } from "../props/cine";
import { DuskLand, Synchrotron, Pitch, RING, RING_PATH } from "../props/accelerator";
import { P7, W7 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export { RING_PATH as S24_RING_PATH };

export const S24AFootballField: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P7.S24.offset;
  const L = (g: number) => g - o;

  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 1.16 } },
    { frame: 2, value: { z: 1.0 }, preset: "TACTILE_WEIGHT" },
  ]);
  const focus = { x: RING.cx, y: RING.cy };

  const xray = interpolate(frame, [L(W7.before) + 10, L(W7.make)], [0, 1], clamp);
  const beams = interpolate(frame, [L(W7.lightLike) - 8, L(W7.lightLike) + 14], [0, 1], clamp);
  const e = (frame / 70) * Math.PI * 2;
  const pitchP = springAt(frame, fps, "HEAVY_SLAM", L(W7.football) - 10);
  const drop = 320 * Math.max(0, 1 - pitchP);
  const fade = interpolate(frame, [L(W7.fieldEnd) + 2, L(W7.fieldEnd) + 14], [1, 0], clamp);

  return (
    <TactileStage mode="voidNight" baseColor="#141428" palette={{ shadow: "#0A0A1A", accents: ["#B46BFF", "#FFB070", "#FFE6B0"] }} vignette={0.5} grain={0.06}>
      <DepthLayer depth="farSky">
        <FocusLayer zoom={cam.z} focus={focus} p={0.7}>
          <DuskLand t={frame} />
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="subject">
        <FocusLayer zoom={cam.z} focus={focus} p={1}>
          <AbsoluteFill style={{ background: `radial-gradient(ellipse 34% 20% at 50% 59%, ${rgba("#B46BFF", 0.16 * beams)} 0%, rgba(0,0,0,0) 100%)`, mixBlendMode: "screen" }} />
          <Synchrotron xray={xray} e={e} beams={beams} t={frame} />
          <div style={{ position: "absolute", inset: 0, opacity: fade }}>
            <Pitch p={pitchP} drop={drop} />
          </div>
          <Motes seed="s24" n={40} color="#FFD6A0" t={frame} area={{ x: 0, y: 260, w: 1920, h: 820 }} size={2} opacity={0.35} />
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="foreground">
        <Bokeh seed="s24fg" n={5} colors={["#FFB070", "#B46BFF"]} rMin={50} rMax={110} area={{ x: 0, y: 0, w: 1920, h: 300 }} opacity={0.14} blur={14} />
        <div style={{ position: "absolute", inset: 0, opacity: fade }}>
          <Pill frame={frame} fps={fps} at={L(W7.particle) - 4} x={960} y={112} color="#E9C4FF" size={46}>
            PARTICLE ACCELERATOR
          </Pill>
          <Pill frame={frame} fps={fps} at={L(W7.field) - 6} x={960} y={985} color="#9BF0A8" bg="rgba(8,30,14,0.82)" size={44}>
            ≈ a football field
          </Pill>
        </div>
        <Grade shadows="#1A0E3A" highlights="#FFE6C8" strength={0.3} />
      </DepthLayer>
    </TactileStage>
  );
};
