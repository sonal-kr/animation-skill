/** Mars Air Part 17 (700.43–747.77 s): the breakout, the broken rule, doors by hand. Global frames. */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { ThreeFilm } from "./three/engine";
import { createPart17 } from "./part17/world";
import { Part17Sound } from "./sound/Part17Sound";
import type { Timeline } from "../../components/hybrid-kit";
import { P17 } from "./cues";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const MarsAirPart17: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#0A0022" }}>
    <Sequence from={-P17.start} durationInFrames={P17.start + P17.total} layout="none" name="global-time">
      <ThreeFilm create={(r, env) => createPart17(r, env)} />
      <Audio src={staticFile("mars-air/voiceover.mp3")} />
      <Part17Sound timeline={timeline} />
    </Sequence>
  </AbsoluteFill>
);
