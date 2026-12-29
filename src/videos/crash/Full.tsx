/** The whole film on one clock (silent; the soundtrack is added at the end of the final render). */
import React from "react";
import { AbsoluteFill, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { createFilm } from "./film";
import { HUD } from "./hud";
import { ThreeFilm } from "./three/engine";
import { setBase } from "./three/kit";
const nunito = loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });
setBase((p) => staticFile(p[0] === "@" ? "crash/" + p.slice(1) : "moth/" + p.replace(/^\//, "")));
const make = async (r: import("three").WebGLRenderer) => { await nunito.waitUntilDone(); return createFilm(r); };
export const CrashFull: React.FC = () => <AbsoluteFill style={{ backgroundColor: "#020617" }}><ThreeFilm create={make} /><HUD /></AbsoluteFill>;
