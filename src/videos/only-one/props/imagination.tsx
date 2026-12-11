/**
 * The IMAGINATION tag as a part-level overlay (GLOBAL frames), so it stays put across scene transitions.
 * Part 5: on "Imagine" it stamps onto the chapter plate (big, tilted), and when the plate lifts it flies to the
 * top-left corner and rides there. Later parts keep it (`from` = already in the corner) until it peels off.
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { springAt } from "../../../components/hybrid-kit";
import { ImaginationTag } from "../sheet/FrameStar";

const CORNER = { x: 60, y: 52 };

export const ImaginationOverlay: React.FC<{ stampAt?: number; flyAt?: number; peelAt?: number }> = ({ stampAt, flyAt, peelAt }) => {
  const g = useCurrentFrame(); // the caller places this in global time
  const { fps } = useVideoConfig();
  if (stampAt !== undefined && g < stampAt - 4) return null;
  const slam = stampAt !== undefined ? springAt(g, fps, "HEAVY_SLAM", stampAt - 4) : 1;
  const fly = flyAt !== undefined ? Math.min(1, springAt(g, fps, "TACTILE_WEIGHT", flyAt)) : 1;
  const peel = peelAt !== undefined ? springAt(g, fps, "SNAPPY_POP", peelAt) : 0;
  if (peel > 0.98) return null;
  const STAMP = { x: 1180, y: 840, s: 1.5, rot: -7 };
  const s0 = STAMP.s * (1 + 1.4 * Math.max(0, 1 - slam));
  const x = STAMP.x + (CORNER.x - STAMP.x) * fly;
  const y = STAMP.y + (CORNER.y - STAMP.y) * fly;
  const s = s0 + (1 - s0) * fly;
  const rot = STAMP.rot * (1 - fly) - 25 * peel;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${x}px, ${y - 300 * peel}px) rotate(${rot}deg)`, transformOrigin: "0 0", opacity: Math.min(1, slam * 1.5) * (1 - peel) }}>
        <ImaginationTag x={0} y={0} s={s} />
      </div>
    </AbsoluteFill>
  );
};
