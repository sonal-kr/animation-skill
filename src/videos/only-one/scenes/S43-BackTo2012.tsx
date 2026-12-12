/**
 * S43 · Back to 2012 (global 25769–25995, offset 25769) — Part 12 opens on S42's last frame: S42 plays on past its
 * end (rain on the window, the globe's pin glowing, she breathes). "And the bill was so big that in 2012…": the
 * "1997 → 2019" pill drops away, she turns to the calendar, the camera pushes in, and the YEAR tiles riffle back
 * from 2019 and land on 2012 with the word (a warm flash, the tiles jolt). matchMorph(the calendar's frame → the
 * bill folder on S44's tray).
 */
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { ImpactBurst } from "../../../components/hybrid-kit";
import { S42TwentyTwoYears, CAL, CAL_CAM } from "./S42-TwentyTwoYears";
import { P11, P12, W12 } from "../cues";

const TAIL = P11.S42.duration; // S42's local frame at S43's frame 0

/** the calendar's dark frame on screen once the camera has settled (matchMorph source) */
export const S43_CAL_PATH = (() => {
  const total = 4 * 70 + 3 * 8;
  const left = CAL.x - total / 2, top = CAL.y - 104 - 40;
  const S = (x: number, y: number) => `${(960 + (x - CAL_CAM.fx) * CAL_CAM.z).toFixed(1)} ${(540 + (y - CAL_CAM.fy) * CAL_CAM.z).toFixed(1)}`;
  const x0 = left - 10, x1 = left + total + 10, y0 = top - 10, y1 = top + 114;
  return `M ${S(x0, y0)} L ${S(x1, y0)} L ${S(x1, y1)} L ${S(x0, y1)} Z`;
})();
const CAL_SCREEN = { x: 960 + (CAL.x - CAL_CAM.fx) * CAL_CAM.z, y: 540 + (CAL.y - 92 - CAL_CAM.fy) * CAL_CAM.z };

export const S43BackTo2012: React.FC = () => {
  const frame = useCurrentFrame();
  const L = (g: number) => g - P12.S43.offset;
  const LAND = L(W12.y2012) + 2;
  const jolt = frame >= LAND ? Math.exp(-(frame - LAND) / 5) * Math.sin((frame - LAND) * 2.6) : 0;
  return (
    <AbsoluteFill style={{ backgroundColor: "#0A0828" }}>
      <AbsoluteFill style={{ transform: `translate(${jolt * 6}px, ${jolt * 4}px)` }}>
        <Sequence from={-TAIL} layout="none">
          <AbsoluteFill>
            <S42TwentyTwoYears tail={TAIL} />
          </AbsoluteFill>
        </Sequence>
      </AbsoluteFill>
      <ImpactBurst at={LAND} x={CAL_SCREEN.x} y={CAL_SCREEN.y} color="#FFD27A" radius={420} flatten={0.45} particles={10} seed="s43cal" />
    </AbsoluteFill>
  );
};
