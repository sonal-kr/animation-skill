/** The whole film on one clock, without sound: final.yml joins the pieces and adds the soundtrack. */
import React from "react";
import { AbsoluteFill, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { createFilm } from "./film";
import { HUD } from "./hud";
import { ThreeFilm } from "./three/engine";
import { setBase } from "./three/kit";
const nunito = loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });
setBase((p) => staticFile("three-shops/" + p));
export const ShopsFull: React.FC = () => <AbsoluteFill style={{ backgroundColor: "#04104F" }}><ThreeFilm create={async (r) => { await nunito.waitUntilDone(); await document.fonts.load("900 60px Nunito", "0123456789ABC"); return createFilm(r); }} /><HUD /></AbsoluteFill>;
