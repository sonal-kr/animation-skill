/** Mars Air Part 18 (747.77–785.93 s): the ark, year four, free air. Global frames. */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { ThreeFilm } from "./three/engine";
import { createPart18 } from "./part18/world";
import { Part18Sound } from "./sound/Part18Sound";
import type { Timeline } from "../../components/hybrid-kit";
import { P18 } from "./cues";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const MarsAirPart18: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#0A0022" }}>
    <Sequence from={-P18.start} durationInFrames={P18.start + P18.total} layout="none" name="global-time">
      <ThreeFilm create={(r, env) => createPart18(r, env)} />
      <Audio src={staticFile("mars-air/voiceover.mp3")} />
      <Part18Sound timeline={timeline} />
    </Sequence>
  </AbsoluteFill>
);
