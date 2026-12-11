/**
 * S02 · Twenty Billion Switches (global 250–1110, offset 250)
 * Macro over the chip: a night city of switches seen at a low tilt. The dive lands top-down and the camera tilts
 * to the horizon while the blocks power on in a radial wave ("20 billion switches", counter). "Printed with light":
 * a violet print-curtain sweeps from near to far, each row flashing as it passes. "So tiny…": the camera sinks
 * lower; a red blood cell descends like a moon, and a comb of 100+ gold switches lights edge to edge beneath it.
 * Exit: matchMorph(blood cell → the machine's porthole).
 */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ImpactBurst, springAt, springTrack, breathe, threePhaseEntry } from "../../../components/hybrid-kit";
import { ChipCity, BloodCell, bloodCellPath } from "../props/chipcity";
import { Pill, commas } from "../props/camera";
import { Bokeh, Grade, Flare, SVG, Defocus, Motes } from "../props/cine";
import { P1, W1 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
/** the blood cell's resting place (frame coords) — also the match-morph's start shape */
export const RBC_REST = { x: 980, y: 420, s: 1, rot: -10 };
export const S02_RBC_PATH = bloodCellPath(RBC_REST.x, RBC_REST.y, RBC_REST.s, RBC_REST.rot);
const COMB = { x0: 650, x1: 1310, y: 690, n: 110 };

export const S02TwentyBillionSwitches: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P1.S02.offset;
  const L = (g: number) => g - o;

  // camera: lands top-down from the dive, tilts toward the horizon, sinks lower on "so tiny"
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { tilt: 26, top: 220, sc: 1.25, yaw: -4 } },
    { frame: 14, value: { tilt: 58, top: 130, sc: 1.0, yaw: 0 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W1.smallest) - 6, value: { tilt: 66, top: 60, sc: 1.1, yaw: 2 }, preset: "TACTILE_WEIGHT" },
  ]);
  const glide = frame * 0.55;

  // power-on wave + counter
  const powerT = frame - L(W1.onIt) + 6;
  const count = interpolate(springAt(frame, fps, "TACTILE_WEIGHT", L(W1.onIt) + 6), [0, 1], [0, 20e9]);
  // print curtain
  const c0 = L(W1.printed) - 10, c1 = L(W1.light) + 40;
  const curtain = frame >= c0 && frame <= c1 + 40 ? interpolate(frame, [c0, c1], [1500, -700], clamp) : null;
  const curtainSpeed = 2200 / (c1 - c0);

  // blood cell: drops in like a moon on "tiny", settles, pulses on "red blood cell"
  const rbcIn = threePhaseEntry({ frame, fps, delay: L(W1.tiny) - 4, preset: "HEAVY_SLAM", from: { x: 40, y: -560 }, fromRotate: -18 });
  const settle = Math.max(0, Math.min(1, (L(W1.cell) - frame) / 40));
  const bob = 10 * breathe(frame, fps, 3.6, "rbc") * settle;
  const pulse = frame >= L(W1.red) ? threePhaseEntry({ frame, fps, delay: L(W1.red), preset: "SNAPPY_POP", mode: "emphasis", overshootScale: 1.05, dipScale: 0.96 }).scale : 1;
  const rbcGlow = springAt(frame, fps, "SNAPPY_POP", L(W1.red)) * Math.max(0, 1 - (frame - L(W1.red) - 30) / 60);
  const landAt = L(W1.tiny) + 14;

  // comb of 100+ switches under the cell
  const combStart = L(W1.lineUp) - 6;
  const lit = Math.max(0, Math.min(COMB.n, Math.floor((frame - combStart) / 0.55)));
  const marks = springAt(frame, fps, "SNAPPY_POP", L(W1.across) + 20);

  const outAt = P1.S02.duration - P1.S02.out - 8;

  return (
    <TactileStage mode="voidNight" baseColor="#03051A" palette={{ shadow: "#02030F", accents: ["#FF3A4A", "#FFD36A", "#B46BFF"] }} vignette={0.55} grain={0.06}>
      <DepthLayer depth="background">
        <AbsoluteFill style={{ perspective: 1300, perspectiveOrigin: "50% 8%" }}>
          <div style={{ position: "absolute", left: (1920 - 2600) / 2, top: cam.top, width: 2600, height: 1700, transform: `scale(${cam.sc}) rotateX(${cam.tilt}deg) rotateZ(${cam.yaw}deg)`, transformOrigin: "50% 0%" }}>
            <ChipCity powerT={powerT} curtain={curtain} curtainSpeed={curtainSpeed} glide={glide} />
          </div>
        </AbsoluteFill>
        {/* horizon haze + far defocus */}
        <AbsoluteFill style={{ background: `linear-gradient(180deg, #050826 0%, #0A1648 ${12 + cam.tilt * 0.1}%, rgba(10,22,72,0.6) ${22 + cam.tilt * 0.12}%, rgba(10,22,72,0) ${42 + cam.tilt * 0.15}%)`, opacity: interpolate(cam.tilt, [26, 58], [0.2, 1], clamp) }} />
        <Bokeh seed="chip-far" n={30} colors={["#1FC8F0", "#FFD36A", "#B46BFF"]} rMin={6} rMax={22} area={{ x: 0, y: 100, w: 1920, h: 200 }} opacity={0.45 * interpolate(cam.tilt, [40, 58], [0, 1], clamp)} blur={5} drift={frame * 0.2} />
        {/* print light: a violet flare skimming the horizon while the curtain runs */}
        {curtain !== null ? <Flare x={960} y={interpolate(curtain, [-700, 1500], [210, 980], clamp)} color="#B46BFF" size={0.8} streak={1900} opacity={0.6} ghosts={false} /> : null}
        <Motes seed="s02m" n={40} color="#9FD8FF" t={frame} area={{ x: 0, y: 200, w: 1920, h: 880 }} size={2} opacity={0.4} />
      </DepthLayer>

      <DepthLayer depth="subject">
        <svg width={1920} height={1080} style={SVG}>
          <defs><filter id="s02-sh"><feGaussianBlur stdDeviation="22" /></filter></defs>
          {/* the cell's red light spilling on the grid */}
          <ellipse cx={RBC_REST.x} cy={790} rx={380} ry={70} fill="#FF2A3A" opacity={0.28 * rbcIn.opacity * (1 - 0.6 * Math.min(1, Math.abs(rbcIn.y) / 400))} filter="url(#s02-sh)" />
          <g opacity={rbcIn.opacity} transform={`translate(${rbcIn.x} ${rbcIn.y + bob}) rotate(${rbcIn.rotate} ${RBC_REST.x} ${RBC_REST.y})`}>
            <g transform={`translate(${RBC_REST.x} ${RBC_REST.y}) scale(${rbcIn.scale * pulse}) translate(${-RBC_REST.x} ${-RBC_REST.y})`}>
              <BloodCell x={RBC_REST.x} y={RBC_REST.y} rot={RBC_REST.rot} glow={rbcGlow} />
            </g>
          </g>
          {/* comb: 100+ switches lit gold, edge to edge */}
          {Array.from({ length: COMB.n }, (_, i) => {
            if (i >= lit) return null;
            const x = COMB.x0 + (i + 0.5) * ((COMB.x1 - COMB.x0) / COMB.n);
            const age = frame - combStart - i * 0.55;
            const pop = Math.min(1, age / 5);
            return <rect key={i} x={x - 1.7} y={COMB.y - 14 * pop} width={3.4} height={28 * pop} rx={1.7} fill={age < 8 ? "#FFFFFF" : "#FFE36A"} />;
          })}
          {lit > 0 ? <rect x={COMB.x0 - 8} y={COMB.y - 22} width={COMB.x1 - COMB.x0 + 16} height={44} rx={12} fill="#FFE36A" opacity={0.12} /> : null}
          {/* edge-to-edge measure marks */}
          {marks > 0.01 ? (
            <g opacity={Math.min(1, marks)}>
              <line x1={COMB.x0} y1={COMB.y + 40} x2={COMB.x0 + (COMB.x1 - COMB.x0) * Math.min(1, marks)} y2={COMB.y + 40} stroke="#FFE36A" strokeWidth={4} strokeDasharray="2 14" strokeLinecap="round" />
              <circle cx={COMB.x0} cy={COMB.y + 40} r={9} fill="#FFE36A" />
              <circle cx={COMB.x1} cy={COMB.y + 40} r={9 * Math.min(1, marks)} fill="#FFE36A" />
            </g>
          ) : null}
        </svg>
        <ImpactBurst at={landAt} x={RBC_REST.x} y={760} color="#FF6A5A" dust="#FFD36A" radius={360} flatten={0.25} particles={12} seed="s02land" />
      </DepthLayer>

      <DepthLayer depth="foreground">
        <Defocus px={14}>
          <Bokeh seed="chip-fg" n={8} colors={["#FFD36A", "#1FC8F0"]} rMin={50} rMax={120} area={{ x: 0, y: 840, w: 1920, h: 300 }} opacity={0.4} blur={0} drift={frame * 0.6} />
        </Defocus>
        {/* HUD */}
        <Pill frame={frame} fps={fps} at={L(W1.onIt) + 4} out={L(W1.printed) - 20} x={960} y={150} size={54} color="#7FF5EA" mono>
          ≈ {commas(count)} switches
        </Pill>
        <Pill frame={frame} fps={fps} at={L(W1.hundred) - 4} out={outAt} x={980} y={800} size={46} color="#FFE36A" mono>
          {lit >= 100 ? "100+" : String(lit)} switches
        </Pill>
        <Pill frame={frame} fps={fps} at={L(W1.red) - 2} out={outAt} x={1420} y={250} size={36} color="#FF8A7A" from={{ x: 40, y: 0 }}>
          1 red blood cell
        </Pill>
        <Grade shadows="#020A3A" highlights="#FFE6C8" strength={0.45} />
      </DepthLayer>
    </TactileStage>
  );
};
