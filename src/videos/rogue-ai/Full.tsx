/** Rogue AI, the whole film: one movie on one clock, one approved soundtrack. */
import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { ThreeFilm } from "../zombie-island/three/engine";
import { createMovie } from "./film";
import { VantaHUD } from "./hud/VantaHUD";
import { PAL } from "./palette";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const RogueAIFull: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PAL.ink }}>
    <ThreeFilm create={(r, env) => { r.localClippingEnabled = true; return createMovie(env); }} />
    <VantaHUD />
    <Audio src={staticFile("rogue-ai/final-mix.m4a")} />
  </AbsoluteFill>
);
