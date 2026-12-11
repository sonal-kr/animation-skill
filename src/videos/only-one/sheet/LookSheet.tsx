/**
 * Video 3 look sheet: one style frame per composition frame (render stills only).
 *   0 cast · 1 cold open · 2 machine in its bay · 3 light path · 4 star in a box · 5 flattest mirror · 6 fought-over · 7 closing
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FrameCast } from "./FrameCast";
import { FrameBay } from "./FrameBay";
import { FramePath } from "./FramePath";
import { FrameStar } from "./FrameStar";
import { FrameChip } from "./FrameChip";
import { FrameMirror } from "./FrameMirror";
import { FrameChess } from "./FrameChess";
import { FrameClosing } from "./FrameClosing";

const FRAMES: Record<number, React.FC<{ t: number }>> = { 0: FrameCast, 1: FrameChip, 2: FrameBay, 3: FramePath, 4: FrameStar, 5: FrameMirror, 6: FrameChess, 7: FrameClosing };
export const LOOK_SHEET_FRAMES = 8;

export const OnlyOneLookSheet: React.FC = () => {
  const f = useCurrentFrame();
  const F = FRAMES[f];
  return F ? <F t={40} /> : <AbsoluteFill style={{ background: "#120A36" }} />;
};
