/** Mars Air Part 9 (362.87–411.33 s): your vote, the mine again, dust season, 2018. Global frames. */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { ThreeFilm } from "./three/engine";
import { createPart9 } from "./part9/world";
import { Part9Sound } from "./sound/Part9Sound";
import type { Timeline } from "../../components/hybrid-kit";
import { P9 } from "./cues";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const MarsAirPart9: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#0A0022" }}>
    <Sequence from={-P9.start} durationInFrames={P9.start + P9.total} layout="none" name="global-time">
      <ThreeFilm create={(r, env) => createPart9(r, env)} />
      <Audio src={staticFile("mars-air/voiceover.mp3")} />
      <Part9Sound timeline={timeline} />
    </Sequence>
  </AbsoluteFill>
);
