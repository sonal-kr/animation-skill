/** Mars Air Part 22 (913.20–942.50 s): the ark, your seat, the question. Global frames. */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { ThreeFilm } from "./three/engine";
import { createPart22 } from "./part22/world";
import { Part22Sound } from "./sound/Part22Sound";
import type { Timeline } from "../../components/hybrid-kit";
import { P22 } from "./cues";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const MarsAirPart22: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#0A0022" }}>
    <Sequence from={-P22.start} durationInFrames={P22.start + P22.total} layout="none" name="global-time">
      <ThreeFilm create={(r, env) => createPart22(r, env)} />
      <Audio src={staticFile("mars-air/voiceover.mp3")} />
      <Part22Sound timeline={timeline} />
    </Sequence>
  </AbsoluteFill>
);
