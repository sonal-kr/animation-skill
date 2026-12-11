/**
 * S16 · Let's Go Inside (global 10283–10393, offset 10283) — Part 5 opens on S15's last frame.
 * S15 keeps running underneath (its own frames 899+), so the seam is exact: the empty source chamber, the dashed
 * socket, the glowing "?" at frame centre (S15 ended at 2.35× on PLASMA with carry 1).
 * "So, let's go inside.": the "?" swells and burns brighter, the camera pushes on into it, and the zDive passes
 * through its white core into the chapter plate (S17).
 */
import React from "react";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { springTrack } from "../../../components/hybrid-kit";
import { Flare } from "../props/cine";
import { S15OnlyMirrors } from "./S15-OnlyMirrors";
import { P4, P5, W5 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const S16LetsGoInside: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P5.S16.offset;
  const L = (g: number) => g - o;

  // extra push on top of S15's held 2.35× (screen centre = the "?")
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 1 } },
    { frame: L(W5.lets) - 10, value: { z: 1.45 }, preset: "TACTILE_WEIGHT" },
  ]);
  const burn = interpolate(frame, [L(W5.lets), L(W5.inside) + 10], [0, 1], clamp);

  return (
    <AbsoluteFill style={{ backgroundColor: "#05040E" }}>
      <AbsoluteFill style={{ transform: `scale(${cam.z})`, transformOrigin: "960px 540px" }}>
        <Sequence from={-P4.S15.duration} layout="none" name="S15-continues">
          <S15OnlyMirrors />
        </Sequence>
      </AbsoluteFill>
      {burn > 0.01 ? (
        <>
          <Flare x={960} y={540} color="#B46BFF" size={0.8 + 1.6 * burn} streak={900 + 900 * burn} opacity={0.6 * burn} ghosts={false} />
          <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 50%, rgba(255,255,255,${0.85 * burn * burn}) 0%, rgba(201,168,255,${0.4 * burn}) ${8 + 10 * burn}%, rgba(20,8,48,0) ${30 + 20 * burn}%)`, mixBlendMode: "screen" }} />
        </>
      ) : null}
    </AbsoluteFill>
  );
};
