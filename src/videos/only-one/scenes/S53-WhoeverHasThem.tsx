/**
 * S53 · Whoever Has Them (global 30373–30433, offset 30373) — Part 14 opens on S52's last frame: S52 plays on past
 * its end (rain, the shut padlock, her with the empty bag) while the camera pushes through the gate's mesh toward the
 * port beyond. "Because whoever has…": zDive through the gate into S54's container X-ray hall.
 */
import React from "react";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame, Easing } from "remotion";
import { S52NotOne } from "./S52-NotOne";
import { P13 } from "../cues";

const TAIL = P13.S52.duration; // S52's local frame at S53's frame 0
/** the gate's mesh on screen at S52's end (cam 1.18 on 1380,590; gate centre world 1450,500) */
export const S53_FOCUS = { x: 1043, y: 440 };

export const S53WhoeverHasThem: React.FC = () => {
  const frame = useCurrentFrame();
  const k = interpolate(frame, [0, 60], [1, 1.5], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.5, 0, 0.8, 0.6) });
  return (
    <AbsoluteFill style={{ backgroundColor: "#06121A" }}>
      <AbsoluteFill style={{ transform: `scale(${k})`, transformOrigin: `${S53_FOCUS.x}px ${S53_FOCUS.y}px` }}>
        <Sequence from={-TAIL} layout="none">
          <AbsoluteFill>
            <S52NotOne />
          </AbsoluteFill>
        </Sequence>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
