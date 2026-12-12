/**
 * S48 · Nothing To Copy (global 28159–28219, offset 28159) — Part 13 opens on S47's last frame: S47 plays on past
 * its end (the copier blinking amber, blank sheets fluttering) while the camera pushes onto the blank MISTAKES sheet
 * held at the centre. "Even delivering it…": matchMorph(the blank sheet → the weighbridge's display on S49's apron).
 */
import React from "react";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame, Easing } from "remotion";
import { S47CantPhotocopyIt } from "./S47-CantPhotocopyIt";
import { P12 } from "../cues";

const TAIL = P12.S47.duration; // S47's local frame at S48's frame 0
/** the held sheet on screen at S47's end (cam z 1.08 on 960,520; sheet at world 960,470, 370 wide) */
const SHEET = { x: 960, y: 540 + (470 - 520) * 1.08, w: 370 * 1.08 };
const PUSH = 1.42;
const PUSH_END = 28;

/** the blank sheet's outline on screen once the push has settled (matchMorph source) */
export const S48_SHEET_PATH = (() => {
  const w = SHEET.w * PUSH, h = w * (297 / 210);
  const x0 = SHEET.x - w / 2, y0 = SHEET.y - h / 2;
  return `M ${x0.toFixed(1)} ${y0.toFixed(1)} L ${(x0 + w).toFixed(1)} ${y0.toFixed(1)} L ${(x0 + w).toFixed(1)} ${(y0 + h).toFixed(1)} L ${x0.toFixed(1)} ${(y0 + h).toFixed(1)} Z`;
})();

export const S48NothingToCopy: React.FC = () => {
  const frame = useCurrentFrame();
  const k = interpolate(frame, [0, PUSH_END], [1, PUSH], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.45, 0, 0.2, 1) });
  return (
    <AbsoluteFill style={{ backgroundColor: "#0E1A1E" }}>
      <AbsoluteFill style={{ transform: `scale(${k})`, transformOrigin: `${SHEET.x}px ${SHEET.y}px` }}>
        <Sequence from={-TAIL} layout="none">
          <AbsoluteFill>
            <S47CantPhotocopyIt />
          </AbsoluteFill>
        </Sequence>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
