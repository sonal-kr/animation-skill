/**
 * S35 · Blue Versus Red (global 25127–25760, offset 25127)
 * magentaPlasma · side-on light bench (star → two wave lanes → two needle gauges) → push onto the obstacle.
 * The dive out of her laptop's −22 % dip lands on the bench: Tabby's star on the left, its light running right as a
 * tight BLUE wave and a long RED wave into two gauges. "The dimming was stronger in blue light than in red": the "?"
 * shape slides down between them; past it the blue wave thins a lot, the red one a little; each gauge pulses on its
 * word; gold ★ marks remember what Tabby's star actually did. "Solid mirrors block all colors the same way": the "?"
 * flips like a card into a gold mirror; both waves come out the same, both needles read 70 %, an "=" pops between
 * them; a red ✗ — it doesn't match the ★ marks. "Fine dust doesn't": the mirror crumbles into a cloud of grains; the
 * blue wave ricochets off them, the red slips through; the needles swing onto the ★ marks, ✓ ✓, "=" becomes "≠".
 * "It was dust.": a "dust" tag swings onto the cloud and the camera leans in.
 * Exit: matchMorph(the dust cloud → her laptop screen in S36).
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, Glow, springAt, springTrack, breathe, rgba } from "../../../components/hybrid-kit";
import { Starfield } from "../props/space";
import { NameTag } from "../props/tabby";
import { BenchStar, WaveLane, Gauge, Obstacle, Scatter, raggedPath, OBST, LANE } from "../props/dust";
import { P11, W11 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const o = P11.S35.offset;
const L = (g: number) => g - o;
const C = (p: number, wx: number, wy: number) => {
  const s = Math.exp(0.9 * p);
  return { x: s * (wx - 960), y: s * (wy - 540), push: p };
};
const CAM_END = C(0.32, 960, 520);
const OBS = { blue: 0.55, red: 0.85 };
const MIR = 0.7;

/** the dust cloud on screen at the end of the scene — the morph starts here */
export const S35_CLOUD_PATH = (() => {
  const s = Math.exp(0.9 * CAM_END.push);
  const d = raggedPath(OBST.x, OBST.y, 200, 330);
  return d.replace(/(-?\d+\.?\d*) (-?\d+\.?\d*)/g, (_, a, b) => `${(960 - CAM_END.x + s * (+a - 960)).toFixed(1)} ${(540 - CAM_END.y + s * (+b - 540)).toFixed(1)}`);
})();

export const S35BlueVersusRed: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sp = (at: number, preset: "SNAPPY_POP" | "HEAVY_SLAM" | "TACTILE_WEIGHT" | "ELASTIC_SQUASH" = "SNAPPY_POP") => springAt(frame, fps, preset, at);
  const pulseAt = (at: number) => {
    const t = frame - at;
    return t < 0 ? 0 : Math.exp(-t / 14) * Math.min(1, t / 3);
  };

  const cover = Math.min(1, sp(L(W11.dimming) - 14, "TACTILE_WEIGHT"));
  const flip = interpolate(frame, [L(W11.solid) - 6, L(W11.solid) + 12], [0, 1], clamp);
  const crumble = Math.min(1, sp(L(W11.fine) - 6, "TACTILE_WEIGHT"));
  const xStamp = Math.min(1.08, sp(L(W11.wayEnd) + 2, "HEAVY_SLAM"));

  // how much light gets past: observation → mirror (equal) → dust (back onto the marks)
  const toObs = Math.min(1, sp(L(W11.dimming) - 4, "TACTILE_WEIGHT"));
  const toMir = sp(L(W11.block) - 6, "TACTILE_WEIGHT");
  const toDust = sp(L(W11.dust) - 6, "TACTILE_WEIGHT");
  const tr = (obs: number) => {
    let v = 1 + (obs - 1) * toObs;
    v += (MIR - v) * toMir;
    v += (obs - v) * toDust;
    return v;
  };
  const tB = tr(OBS.blue);
  const tR = tr(OBS.red);
  const markO = Math.min(1, sp(L(W11.redEnd) - 4));
  const okB = Math.min(1.08, sp(L(W11.doesnt) - 6));
  const okR = Math.min(1.08, sp(L(W11.doesnt) - 2));
  const eqS = Math.min(1.08, sp(L(W11.same) - 6, "HEAVY_SLAM"));
  const neq = interpolate(frame, [L(W11.doesnt) - 4, L(W11.doesnt) + 6], [0, 1], clamp);

  // "It was dust."
  const tagS = Math.min(1.08, sp(L(W11.it2) - 8));
  const tagT = frame - (L(W11.it2) - 8);
  const swing = tagT > 0 ? -20 * Math.exp(-tagT / 30) * Math.cos(tagT / 6) + 2 * Math.sin(frame / 40) : 0;

  const cam = springTrack(frame, fps, [
    { frame: 0, value: C(0.06, 940, 540) },
    { frame: L(W11.dimming) - 10, value: C(0, 960, 540), preset: "TACTILE_WEIGHT" as const },
    { frame: L(W11.it2) - 12, value: CAM_END, preset: "TACTILE_WEIGHT" as const },
  ]);

  return (
    <TactileStage mode="magentaPlasma" camera={{ ...cam, roll: 0.25 * breathe(frame, fps, 8, "s35roll") }} baseColor="#24082F" palette={{ shadow: "#12041A", accents: ["#5AB8FF", "#FF5A5A", "#FFC72C"] }} vignette={0.5}>
      <DepthLayer depth="farSky" parallax={0.45}>
        <div style={{ position: "absolute", inset: -200, background: `radial-gradient(ellipse at 45% 50%, ${rgba("#7A1E6A", 0.55)} 0%, transparent 62%)` }} />
        <Starfield count={130} seed="s35" opacity={0.6} colors={["#FFF3E6", "#FFC9F0", "#C9E4FF"]} />
      </DepthLayer>
      <DepthLayer depth="background" parallax={0.8}>
        {/* the bench rail the whole set sits on */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <rect x={-200} y={936} width={2320} height={34} rx={17} fill="#4A1A5A" />
          <rect x={-200} y={936} width={2320} height={8} rx={4} fill="#8A4A9A" opacity={0.7} />
          {[320, 900, 1610].map((x) => (
            <rect key={x} x={x - 26} y={900} width={52} height={50} rx={12} fill="#5A2A6A" />
          ))}
        </svg>
      </DepthLayer>
      <DepthLayer depth="subject" parallax={1}>
        <WaveLane frame={frame} target={LANE.blueY} wl={44} color="#4AA8FF" trans={tB} />
        <WaveLane frame={frame} target={LANE.redY} wl={130} color="#FF4A4A" trans={tR} />
        <BenchStar frame={frame} />
        <Scatter frame={frame} from={L(W11.fine) + 4} o={Math.min(1, crumble * 1.4) * interpolate(frame, [L(W11.it2) + 40, L(W11.it2) + 70], [1, 0.4], clamp)} />
        <Obstacle frame={frame} cover={cover} flip={flip} crumble={crumble} xStamp={xStamp} />
        <Gauge y={LANE.blueY} value={tB} color="#2F86E8" label="BLUE" pulse={pulseAt(L(W11.blue) - 4)} mark={OBS.blue} markO={markO} ok={okB} />
        <Gauge y={LANE.redY} value={tR} color="#E8383A" label="RED" pulse={pulseAt(L(W11.red) - 4)} mark={OBS.red} markO={markO} ok={okR} />
        {eqS > 0.01 ? (
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <g transform={`translate(1610 516) scale(${eqS})`}>
              <circle r={44} fill="#FFF6EA" />
              <rect x={-24} y={-14} width={48} height={9} rx={4.5} fill="#3A1E5A" />
              <rect x={-24} y={6} width={48} height={9} rx={4.5} fill="#3A1E5A" />
              {neq > 0.01 ? <line x1={14} y1={-26} x2={-14 + 28 * (1 - neq)} y2={26 - 52 * (1 - neq)} stroke="#E0303A" strokeWidth={8} strokeLinecap="round" /> : null}
            </g>
          </svg>
        ) : null}
        {crumble > 0.5 ? <Glow x={OBST.x} y={OBST.y} radius={260} color="#D9B48A" core="#FFF1D8" intensity={0.12 * tagS} halo={1.6} /> : null}
        <NameTag x={OBST.x + 150} y={OBST.y - 380} s={tagS} swing={swing} text="dust" />
      </DepthLayer>
    </TactileStage>
  );
};
