/**
 * S27 · Room-Temperature Glow (global 18860–19794, offset 18860; Part 9 continues from the 10 µm peak)
 * lavaHeat · macro on one collector → pull-back and down into a graph.
 * We arrive (zDive out of S26's magnifier) at one collector, close: short colourful visible waves pour in from the
 * star on the left and stop on its gold face in sparks. "Then it uses that energy": gold pulses run down its
 * cable toward her world. "And leaks it back out as heat": its back face warms and long, lazy heat waves roll
 * out to the right. "Not scorching": a thermometer — the mercury shoots to SCORCHING, a red ✗, it drops to
 * ~300 K, "room temp"; "maybe a few hundred degrees": a band 300–700 K. "Anything that warm glows brightest in
 * infrared": the camera drops to a wavelength axis (visible rainbow sliver, wide infrared), the faint starlight
 * curve and the warm curve rising over the infrared. "About 10 micrometers": its peak lights, a dashed drop to
 * 10 on the axis, "≈ 10 µm". Hold for Part 9.
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, KineticWrapper, Glow, springAt, springTrack, breathe, rgba } from "../../../components/hybrid-kit";
import { Starfield, Chip } from "../props/space";
import { PANEL, THERMO, BigPanel, VisibleIn, HeatOut, PowerLine, Thermometer, GraphAxes, GlowCurves, PEAK_300 } from "../props/spectrum";
import { P8, W8 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const o = P8.S27.offset;
const L = (g: number) => g - o;
const K = (z: number, cx: number, cy: number) => ({ lz: Math.log(z), cx, cy });
const CAM_KEYS = [
  { frame: 0, value: K(1.55, PANEL.x - 20, PANEL.y) },
  { frame: L(W8.uses) - 10, value: K(1.32, PANEL.x + 40, PANEL.y + 60), preset: "TACTILE_WEIGHT" as const },
  { frame: L(W8.leaks) - 8, value: K(1.08, 860, 420), preset: "TACTILE_WEIGHT" as const },
  { frame: L(W8.not) - 10, value: K(0.94, 1010, 430), preset: "TACTILE_WEIGHT" as const },
  { frame: L(W8.anything) - 8, value: K(0.76, 950, 650), preset: "TACTILE_WEIGHT" as const },
  { frame: L(W8.wavelength) - 8, value: K(0.9, 960, 780), preset: "TACTILE_WEIGHT" as const },
];

export const S27RoomTemperatureGlow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prog = (a: number, b: number) => interpolate(frame, [a, b], [0, 1], clamp);

  const c = springTrack(frame, fps, CAM_KEYS);
  const z = Math.exp(c.lz);
  const S = (p: { x: number; y: number }) => ({ x: 960 + z * (p.x - c.cx), y: 540 + z * (p.y - c.cy) });

  // energy in → used → heat out
  const visO = 1 - 0.6 * prog(L(W8.anything) - 10, L(W8.anything) + 30);
  const powerO = prog(L(W8.uses) - 8, L(W8.energy) + 6) * (1 - prog(L(W8.not), L(W8.not) + 30));
  const heat = prog(L(W8.leaks) - 8, L(W8.heat) + 10);
  const heatO = prog(L(W8.leaks) - 4, L(W8.leaks) + 12);
  const reach = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W8.leaks) - 4));

  // the thermometer
  const thermoO = Math.min(1, springAt(frame, fps, "SNAPPY_POP", L(W8.not) - 18)) * (1 - prog(L(W8.wavelength) - 20, L(W8.wavelength) + 10));
  const up = springAt(frame, fps, "SNAPPY_POP", L(W8.scorching) - 8);
  const down = springAt(frame, fps, "TACTILE_WEIGHT", L(W8.room) - 8);
  const few = prog(L(W8.maybe), L(W8.hundred) + 10);
  const T = 40 + 1460 * up - 1200 * down + 160 * few * (0.55 + 0.45 * Math.sin(frame / 14));
  const cross = springAt(frame, fps, "HEAVY_SLAM", L(W8.scorchingEnd) - 14);
  const band = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W8.maybe) + 6));

  // the glow curve
  const axesO = Math.min(1, springAt(frame, fps, "SNAPPY_POP", L(W8.anything) - 12));
  const starCurve = prog(L(W8.anything) + 4, L(W8.warm2) + 10);
  const grow = springAt(frame, fps, "HEAVY_SLAM", L(W8.glows) - 8);
  const irHi = prog(L(W8.infrared) - 8, L(W8.infrared) + 20);
  const peak = springAt(frame, fps, "HEAVY_SLAM", L(W8.ten) - 12);

  const chipEnergy = S({ x: PANEL.x - 260, y: PANEL.y + 250 });
  const chipHeat = S({ x: 1000, y: PANEL.y - 230 });
  const chipBand = S({ x: THERMO.x - 230, y: THERMO.bot + 120 });
  const chipPeak = S({ x: PEAK_300.x + 60, y: PEAK_300.y - 70 });
  const pk = S(PEAK_300);

  return (
    <TactileStage mode="lavaHeat" camera={{ x: 0, y: 0, push: 0, roll: 0.2 * breathe(frame, fps, 8, "s27roll") }} baseColor="#1A0610" palette={{ shadow: "#0E0308", accents: ["#FF9A3A", "#FFE36A", "#AE2A8E"] }} vignette={0.5}>
      <DepthLayer depth="farSky" parallax={0}>
        <Starfield count={120} seed="s27" opacity={0.55} colors={["#FFE9D6", "#FFB27A", "#F5B3E8"]} />
        <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at ${(S({ x: -200, y: 420 }).x / 1920) * 100}% ${(S({ x: -200, y: 420 }).y / 1080) * 100}%, ${rgba("#FF6A3A", 0.55)} 0%, ${rgba("#E3164E", 0.2)} 30%, transparent 60%)` }} />
      </DepthLayer>
      <DepthLayer depth="subject" parallax={0}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transformOrigin: "0 0", transform: `translate(${960 - z * c.cx}px, ${540 - z * c.cy}px) scale(${z})` }}>
          <PowerLine frame={frame} o={powerO} />
          <VisibleIn frame={frame} o={visO} />
          <HeatOut frame={frame} o={heatO} reach={reach} />
          <BigPanel heat={heat * 0.8} lit={1} frame={frame} />
          <Thermometer T={T} o={thermoO} x={cross} band={band} frame={frame} />
          <GraphAxes o={axesO} irHi={irHi} />
          <GlowCurves star={starCurve} grow={grow} peak={peak} frame={frame} />
        </div>
        {peak > 0.01 ? <Glow x={pk.x} y={pk.y} radius={50} color="#FF9A3A" core="#FFF3B0" intensity={Math.min(1, peak)} halo={2.6} /> : null}
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        <KineticWrapper delay={L(W8.uses) - 4} exitAt={L(W8.leaks) - 8} preset="SNAPPY_POP" style={{ left: chipEnergy.x, top: chipEnergy.y }} origin="0% 50%" from={{ x: -20, y: 0 }}>
          <Chip text="⚡ energy used" size={38} color="#2A0E44" bg="#FFE36A" />
        </KineticWrapper>
        <KineticWrapper delay={L(W8.heat) - 6} exitAt={L(W8.not) - 4} preset="SNAPPY_POP" style={{ left: chipHeat.x, top: chipHeat.y }} origin="0% 50%" from={{ x: -20, y: 0 }}>
          <Chip text="heat out" size={40} color="#FFF3F8" bg="#F04E5A" />
        </KineticWrapper>
        <KineticWrapper delay={L(W8.hundred) - 6} exitAt={L(W8.anything) - 6} preset="SNAPPY_POP" style={{ left: chipBand.x, top: chipBand.y }} origin="0% 50%" from={{ x: -20, y: 0 }}>
          <Chip text="a few hundred K" size={36} color="#2A0E44" bg="#FFE36A" />
        </KineticWrapper>
        <KineticWrapper delay={L(W8.ten) - 8} preset="HEAVY_SLAM" style={{ left: chipPeak.x, top: chipPeak.y }} origin="0% 100%" from={{ x: -20, y: 20 }}>
          <Chip text="≈ 10 µm" size={56} color="#2A0E44" bg="#FFF3B0" style={{ textTransform: "none" }} />
        </KineticWrapper>
      </DepthLayer>
    </TactileStage>
  );
};
