/**
 * S28 · A Small German Town (global 17746–17946, offset 17746). The whip lands on a spring morning in a wooded valley
 * of the Swabian Jura: low sun and haze at left, ridges, conifer slopes with a limestone outcrop, mist on the valley
 * floor, a small town of steep red roofs and a church spire, and at its edge a long, low optics plant whose glass
 * band glows faintly violet. The camera dollies down the road into the valley; "a small German town called
 * Oberkochen": the yellow town-entry sign at right reads OBERKOCHEN · Ostalbkreis (parallax: it slides past faster
 * than the town). Then a push onto the plant's glowing window → zDive into S29 (inside: the optics hall).
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, springTrack } from "../../../components/hybrid-kit";
import { FocusLayer } from "../props/camera";
import { Grade, Motes, SVG, Flare } from "../props/cine";
import { MorningSky, FarRidges, WoodedSlopes, ValleyTown, ValleyMist, MeadowRoad, TownSign, PLANT } from "../props/oberkochen";
import { P8, W8 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const S28ASmallGermanTown: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P8.S28.offset;
  const L = (g: number) => g - o;
  const t = frame + 200;

  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 1.0 } },
    { frame: 6, value: { z: 1.16 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W8.oberkochenEnd) - 8, value: { z: 1.75 }, preset: "TACTILE_WEIGHT" },
  ]);
  const drift = interpolate(frame, [0, 200], [0, 1], clamp);
  const zoom = cam.z * (1 + 0.04 * drift);
  const focus = { x: PLANT.x, y: PLANT.y + 15 };
  const to = { x: 960, y: 560 };
  const plantGlow = interpolate(frame, [L(W8.oberkochen), L(W8.oberkochenEnd)], [0, 1], clamp);
  const birds = Array.from({ length: 5 }, (_, i) => ({ x: 300 + i * 70 + frame * (1.6 + i * 0.1), y: 260 + i * 18 + Math.sin(frame / 8 + i) * 6, i }));

  const layer = (p: number, node: React.ReactNode) => (
    <FocusLayer zoom={zoom} focus={focus} carry={1} to={to} p={p}>
      {node}
    </FocusLayer>
  );

  return (
    <TactileStage mode="dayBloom" baseColor="#A9CBEF" palette={{ shadow: "#2A3A50", accents: ["#FFD21A", "#B46BFF", "#FFFFFF"] }} vignette={0.35} grain={0.04}>
      <DepthLayer depth="farSky">
        {layer(0.15, <MorningSky t={t} />)}
        {layer(0.3, <FarRidges />)}
        {layer(0.3, (
          <svg width={1920} height={1080} style={SVG}>
            {birds.map((b) => <path key={b.i} d={`M ${b.x - 9} ${b.y - 4} Q ${b.x - 4} ${b.y - 7 + 3 * Math.sin(frame / 3 + b.i)} ${b.x} ${b.y} Q ${b.x + 4} ${b.y - 7 + 3 * Math.sin(frame / 3 + b.i)} ${b.x + 9} ${b.y - 4}`} fill="none" stroke="#3A4A60" strokeWidth={2.2} />)}
          </svg>
        ))}
      </DepthLayer>
      <DepthLayer depth="background">
        {layer(0.6, <WoodedSlopes />)}
        {layer(0.85, <ValleyTown t={t} plantGlow={plantGlow} />)}
        {layer(0.85, <ValleyMist t={t} o={0.9} />)}
      </DepthLayer>
      <DepthLayer depth="subject">
        {layer(1.1, <MeadowRoad />)}
        {layer(1.45, <TownSign x={1180} y={360} w={460} name="Oberkochen" district="Ostalbkreis" />)}
      </DepthLayer>
      <DepthLayer depth="foreground">
        <Flare x={340 - 200 * drift} y={620} color="#FFE6B0" size={0.9} streak={1100} opacity={0.45} />
        <Motes seed="s28" n={26} color="#FFF2D0" t={t} area={{ x: 0, y: 300, w: 1920, h: 700 }} size={2.4} opacity={0.4} />
        <Grade shadows="#2A3A50" highlights="#FFF4DC" strength={0.22} />
      </DepthLayer>
    </TactileStage>
  );
};
