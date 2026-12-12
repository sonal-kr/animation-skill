/**
 * S59 · Pretty Much (global 32654–32764, offset 32654) — Part 15 opens on S58's last frame: S58 plays on past its end
 * (the queue, NOW SERVING 48, her at the back). "Pretty much.": she sags a little and looks back up the queue, then the
 * camera pushes up the line onto the ASML factory on the horizon. "And ASML…": zDive into the factory → S60's hall.
 */
import React from "react";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame, Easing } from "remotion";
import { S58WaitingOnEurope } from "./S58-WaitingOnEurope";
import { P14, P15, W15 } from "../cues";

const TAIL = P14.S58.duration; // S58's local frame at S59's frame 0
/** the ASML factory on screen at S58's end (cam 1.12 on 1080,560; factory world 700,447) */
export const S59_FOCUS = { x: 534, y: 405 };

export const S59PrettyMuch: React.FC = () => {
  const frame = useCurrentFrame();
  const L = (g: number) => g - P15.S59.offset;
  // hold on her for "Pretty much.", then push up the queue onto the factory
  const k = interpolate(frame, [L(W15.much) + 4, P15.S59.duration], [1, 2.7], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.55, 0, 0.75, 0.55) });
  return (
    <AbsoluteFill style={{ backgroundColor: "#D8D4D0" }}>
      <AbsoluteFill style={{ transform: `scale(${k})`, transformOrigin: `${S59_FOCUS.x}px ${S59_FOCUS.y}px` }}>
        <Sequence from={-TAIL} layout="none">
          <AbsoluteFill>
            <S58WaitingOnEurope />
          </AbsoluteFill>
        </Sequence>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
