/** One part of Rogue AI: the film world + the scoreboard on GLOBAL frames, and the part's finished voice-first mix. */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { ThreeFilm } from "../zombie-island/three/engine";
import { PARTS } from "./cues";
import { createMovie } from "./film";
import { VantaHUD } from "./hud/VantaHUD";
import { PAL } from "./palette";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const RoguePart: React.FC<{ n: number }> = ({ n }) => (
  <AbsoluteFill style={{ backgroundColor: PAL.ink }}>
    <Sequence from={-PARTS[n - 1].start} layout="none" name="global-time">
      <ThreeFilm create={(r, env) => { r.localClippingEnabled = true; return createMovie(env); }} />
      <VantaHUD />
    </Sequence>
    <Audio src={staticFile(`rogue-ai/audio/mix-p${n}.flac`)} />
  </AbsoluteFill>
);
