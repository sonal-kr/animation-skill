/** Mars Air Part 5 (179.30–229.30 s): Turn one, Ledger and Cinder. Global frames. */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { ThreeFilm } from "./three/engine";
import { createPart5 } from "./part5/world";
import { Part5Sound } from "./sound/Part5Sound";
import type { Timeline } from "../../components/hybrid-kit";
import { P5 } from "./cues";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const MarsAirPart5: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#0A0022" }}>
    <Sequence from={-P5.start} durationInFrames={P5.start + P5.total} layout="none" name="global-time">
      <ThreeFilm create={(r, env) => createPart5(r, env)} />
      <Audio src={staticFile("mars-air/voiceover.mp3")} />
      <Part5Sound timeline={timeline} />
    </Sequence>
  </AbsoluteFill>
);
