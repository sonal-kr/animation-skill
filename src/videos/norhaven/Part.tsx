/** Norhaven on the timeline: one part on its own, or the whole film on one clock (silent; the soundtrack is added at the end of the final render). */
import React from "react";
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { PARTS } from "./cues";
import { createFilm } from "./film";
import { HUD } from "./hud";
import { ThreeFilm } from "./three/engine";
import { setBase } from "./three/kit";
const nunito = loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });
setBase((p) => staticFile(p.replace(/^\//, "")));
const World: React.FC<{ n: number }> = ({ n }) => <><ThreeFilm key={n} create={async (r, env) => { await nunito.waitUntilDone(); return createFilm(r, env, n); }} /><HUD /></>;
export const NorhavenPart: React.FC<{ n: number }> = ({ n }) => <AbsoluteFill style={{ backgroundColor: "#020617" }}><Sequence from={-PARTS[n - 1].start} layout="none" name="global-time"><World n={n} /></Sequence></AbsoluteFill>;
/** a piece of the final render never crosses a part, so each browser tab loads one part only */
export const NorhavenFull: React.FC = () => { const f = useCurrentFrame(), n = PARTS.findIndex((p) => f >= p.start && f < p.end) + 1 || PARTS.length; return <AbsoluteFill style={{ backgroundColor: "#020617" }}><World n={n} /></AbsoluteFill>; };
