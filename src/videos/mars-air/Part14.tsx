/** Mars Air Part 14 (582.33–628.60 s): the council says no, Ledger’s riot. Global frames. */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { ThreeFilm } from "./three/engine";
import { createPart14 } from "./part14/world";
import { Part14Sound } from "./sound/Part14Sound";
import type { Timeline } from "../../components/hybrid-kit";
import { P14 } from "./cues";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const MarsAirPart14: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#0A0022" }}>
    <Sequence from={-P14.start} durationInFrames={P14.start + P14.total} layout="none" name="global-time">
      <ThreeFilm create={(r, env) => createPart14(r, env)} />
      <Audio src={staticFile("mars-air/voiceover.mp3")} />
      <Part14Sound timeline={timeline} />
    </Sequence>
  </AbsoluteFill>
);
