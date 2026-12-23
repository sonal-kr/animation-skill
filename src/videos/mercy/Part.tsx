/** One part of Mercy: the film world and the small counter on GLOBAL frames, and the part's finished mix. */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { loadFont as loadCaveat } from "@remotion/google-fonts/Caveat";
import { PARTS } from "./cues";
import { createFilm } from "./film";
import { HUD } from "./hud";
import { ThreeFilm } from "./three/engine";
import { setBase } from "./three/kit";
const nunito = loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] }), caveat = loadCaveat("normal", { weights: ["600", "700"], subsets: ["latin"] });
setBase((p) => staticFile("mercy/" + p));
export const MercyPart: React.FC<{ n: number; mute?: boolean }> = ({ n, mute }) => (
  <AbsoluteFill style={{ backgroundColor: "#020617" }}>
    <Sequence from={-PARTS[n - 1].start} layout="none" name="global-time">
      <ThreeFilm create={async (r, env) => { await Promise.all([nunito.waitUntilDone(), caveat.waitUntilDone()]); return createFilm(r, env, n); }} />
      <HUD />
    </Sequence>
    {mute ? null : <Audio src={staticFile(`mercy/audio/mix-p${n}.flac`)} />}
  </AbsoluteFill>
);
/** the whole film on one clock, without sound: final.yml joins the pieces and adds the soundtrack. A piece never crosses a part, so each browser tab loads one part only. */
export const MercyFull: React.FC = () => {
  const f = useCurrentFrame(), n = PARTS.findIndex((p) => f >= p.start && f < p.end) + 1 || PARTS.length;
  return <AbsoluteFill style={{ backgroundColor: "#020617" }}>
    <ThreeFilm key={n} create={async (r, env) => { await Promise.all([nunito.waitUntilDone(), caveat.waitUntilDone()]); return createFilm(r, env, n); }} />
    <HUD />
  </AbsoluteFill>;
};
