/** Zombie Island Part 16 (639.3 to 679.7 s, frames 38360 to 40780): the sardine tin, the contracts run out, the radio, the quarantine label. Drawn on GLOBAL frames inside a shifted sequence. */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { P16 } from "./cues";
import { IslandHUD } from "./hud/IslandHUD";
import { createPart16 } from "./part16/world";
import { ThreeFilm } from "./three/engine";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const Part16Hud: React.FC = () => (
  <IslandHUD
    show={[{ from: 38858, to: 38960, mode: "full" }, { from: 39140, to: 39236, mode: "full" }, { from: 39972, to: 40130, mode: "full" }, { from: 40690, to: 40780, mode: "full" }]}
    places={[
      { from: 38500, to: 38600, place: "factory", island: "ledger" }, { from: 38990, to: 39080, place: "ring", island: "ledger" }, { from: 39276, to: 39370, place: "radioroom", island: "cinder" }, { from: 39724, to: 39840, place: "bridge", island: "cinder" },
    ]}
  />
);
export const ZombieIslandPart16: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#05002A" }}>
    <Sequence from={-P16.start} layout="none" name="global-time">
      <ThreeFilm create={(_r, env) => createPart16(env)} />
      <Part16Hud />
    </Sequence>
    <Audio src={staticFile("zombie-island/audio/mix-p16.flac")} />
  </AbsoluteFill>
);
