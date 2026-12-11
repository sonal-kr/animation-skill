/**
 * S19 · The Real One (global 12191–12281, offset 12191) — Part 6 opens on S18's last frame.
 * S18 keeps running underneath (its own frames 1287+), so the seam is exact: the pancake at frame centre, eyes wide,
 * the red wall a third of the way in. "A pulse from a laser…": time slows to a crawl (bullet time: S18 is played at
 * a quarter speed), the frame cools and a time ripple runs through it, and the camera drifts left toward the
 * collector's centre hole where the pulse comes from → whip (direction "right": the camera swings left, upstream).
 */
import React from "react";
import { AbsoluteFill, Freeze, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { springTrack } from "../../../components/hybrid-kit";
import { S18IntoTheDark } from "./S18-IntoTheDark";
import { P5, P6, W6 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const S19TheRealOne: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P6.S19.offset;
  const L = (g: number) => g - o;

  // bullet time: full speed for the first frames, then a quarter speed from "A pulse"
  const SLOW = L(W6.a) + 4;
  const s18f = P5.S18.duration + (frame < SLOW ? frame : SLOW + (frame - SLOW) * 0.22);

  // camera drifts toward the collector's hole (screen x ≈ 120) and pushes in
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 1, ox: 960 } },
    { frame: SLOW, value: { z: 1.22, ox: 420 }, preset: "TACTILE_WEIGHT" },
  ]);
  const cool = interpolate(frame, [SLOW - 4, SLOW + 16], [0, 1], clamp);
  const ripple = interpolate(frame, [SLOW, SLOW + 40], [0, 1], clamp);

  return (
    <AbsoluteFill style={{ backgroundColor: "#030208" }}>
      <AbsoluteFill style={{ transform: `scale(${cam.z})`, transformOrigin: `${cam.ox}px 540px`, filter: `saturate(${1 - 0.25 * cool}) contrast(${1 + 0.08 * cool})` }}>
        <Freeze frame={s18f}>
          <S18IntoTheDark />
        </Freeze>
      </AbsoluteFill>
      {/* time-slows ripple: a ring of light running out from her */}
      {ripple > 0.01 && ripple < 0.99 ? (
        <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "screen" }}>
          <svg width={1920} height={1080}>
            <circle cx={960} cy={560} r={80 + 1300 * ripple} fill="none" stroke="#C9E4FF" strokeWidth={10 * (1 - ripple)} opacity={0.5 * (1 - ripple)} />
          </svg>
        </AbsoluteFill>
      ) : null}
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 50%, rgba(0,0,0,0) 45%, rgba(10,16,40,${0.45 * cool}) 100%)`, pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};
