/**
 * S64 · Think About It (global 34466–34560, offset 34466) — Part 16 opens on S63's last frame: S63 plays on past its
 * end (the full planner, four amber weeks, 48 MACHINES < 52 WEEKS). "So think about it.": the camera pushes onto one
 * machine magnet (week 23) and carries it to the centre; matchMorph(the magnet → her phone) → S65.
 */
import React from "react";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame, Easing } from "remotion";
import { S63FewerThanOneAWeek, S63_CAM_END } from "./S63-FewerThanOneAWeek";
import { cellXY, GRID } from "../props/planner";
import { P15, P16, W16 } from "../cues";

const TAIL = P15.S63.duration; // S63's local frame at S64's frame 0
/** the magnet we push onto: week 23 (index 22), world centre as S63 draws it */
const MAG_W = { x: cellXY(22).x + GRID.cw / 2, y: cellXY(22).y + GRID.rh / 2 + 6 };
const Z = S63_CAM_END.z;
/** its screen point at S63's end */
const M = { x: 960 + (MAG_W.x - S63_CAM_END.fx) * Z, y: 540 + (MAG_W.y - S63_CAM_END.fy) * Z };
const K = 3.6;
/** the magnet's outline once the push is done (for the matchMorph) */
export const S64_MAGNET_PATH = (() => {
  const w = 64 * Z * K, h = 48 * Z * K, r = 10 * Z * K;
  const x0 = 960 - w / 2, y0 = 540 - h / 2 - 0, x1 = x0 + w, y1 = y0 + h;
  return `M ${x0 + r} ${y0} L ${x1 - r} ${y0} Q ${x1} ${y0} ${x1} ${y0 + r} L ${x1} ${y1 - r} Q ${x1} ${y1} ${x1 - r} ${y1} L ${x0 + r} ${y1} Q ${x0} ${y1} ${x0} ${y1 - r} L ${x0} ${y0 + r} Q ${x0} ${y0} ${x0 + r} ${y0} Z`;
})();

export const S64ThinkAboutIt: React.FC = () => {
  const frame = useCurrentFrame();
  const L = (g: number) => g - P16.S64.offset;
  // hold a beat on "So", then push through "think about it" and land before the morph starts
  const u = interpolate(frame, [L(W16.think) - 4, P16.S64.duration - P16.S64.out], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.45, 0, 0.2, 1) });
  const s = 1 + (K - 1) * u;
  const tx = M.x + (960 - M.x) * u - s * M.x;
  const ty = M.y + (540 - M.y) * u - s * M.y;
  return (
    <AbsoluteFill style={{ backgroundColor: "#2E2432" }}>
      <AbsoluteFill style={{ transform: `translate(${tx}px, ${ty}px) scale(${s})`, transformOrigin: "0 0" }}>
        <Sequence from={-TAIL} layout="none">
          <AbsoluteFill>
            <S63FewerThanOneAWeek />
          </AbsoluteFill>
        </Sequence>
      </AbsoluteFill>
      {/* a soft violet bloom on the magnet as it arrives */}
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 50%, rgba(201,155,255,${0.22 * u}) 0%, rgba(201,155,255,0) 32%)`, mixBlendMode: "screen" }} />
    </AbsoluteFill>
  );
};
