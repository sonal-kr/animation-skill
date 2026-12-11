/**
 * S29 · A Hundred Layers (global 17916–18716, offset 17916) — the optics hall in Oberkochen (look-sheet frame 5).
 * The zDive opens on a steel-blue clean optics hall: a mirror blank on a black granite table under a metrology
 * bridge, the ceiling's light panels reflected dead straight in its top, caustics on the wall. "Each one is built":
 * a wedge slides out of the mirror like a slice of cake; "from around 100 layers": the camera pushes into the cut face
 * and a counter climbs to ≈ 100 layers; the face becomes a close-up of the stack: "alternating molybdenum and
 * silicon": dark Mo and pale Si bands with an atom texture, a label for each; "each just a few nanometers thick":
 * a bracket over one pair; 13.5 nm light comes in and every interface bounces a little of it back, adding up to
 * one bright reflection (why there are so many layers). "and they are flat": back out, the wedge slides home, a
 * glint sweeps the top; "Absurdly flat!": a height trace whose vertical zoom rolls up to ×1,000,000 and it is still
 * a straight line. "If one of these mirrors were stretched": the camera cranes overhead until the mirror is a
 * perfect circle → matchMorph into the shape of Germany (S30).
 */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, springAt, springTrack } from "../../../components/hybrid-kit";
import { FocusLayer, Pill } from "../props/camera";
import { Grade, Motes, SVG, Flare, Bokeh } from "../props/cine";
import { VBracket } from "../props/printshop";
import { OpticsHall, MetrologyBridge, MirrorDisc, LayerStack, LayerLabel, FlatTrace, circlePath, MO, SI } from "../props/mirrors";
import { P8, W8 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const smooth = (x: number) => x * x * (3 - 2 * x);

/** the top-down mirror at the end of S29 (morph source): centre of frame, r = 330 */
export const S29_DISC_PATH = circlePath(960, 540, 330);
const FACE = { x: 1085, y: 718 };
const BAND = 84;

export const S29AHundredLayers: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P8.S29.offset;
  const L = (g: number) => g - o;
  const t = frame + 400;

  // the crane overhead (pseudo-3D: the ellipse opens into a circle, the side wall flattens)
  const crane = smooth(interpolate(frame, [L(W8.if) - 4, L(W8.stretched) + 10], [0, 1], clamp));
  const g = { cx: 960, cy: 600 - 60 * crane, rx: 430, ry: 150 + 280 * crane, h: 190 * (1 - crane) };

  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 1.0, fx: 960, fy: 560, tx: 960, ty: 540 } },
    { frame: L(W8.around) + 10, value: { z: 4.4, fx: FACE.x, fy: FACE.y, tx: 960, ty: 540 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W8.thickEnd) + 4, value: { z: 1.0, fx: 960, fy: 560, tx: 960, ty: 540 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W8.absurdly) - 8, value: { z: 1.06, fx: 960, fy: 580, tx: 960, ty: 540 }, preset: "TACTILE_WEIGHT" },
  ]);
  // during the crane the camera settles so the disc ends as r = 330 at the centre of frame
  const zoom = cam.z * (1 - crane) + (330 / 430) * crane;
  const focus = { x: cam.fx * (1 - crane) + 960 * crane, y: cam.fy * (1 - crane) + 540 * crane };

  const out = springAt(frame, fps, "TACTILE_WEIGHT", L(W8.built) - 6) * (1 - springAt(frame, fps, "TACTILE_WEIGHT", L(W8.thickEnd) + 2));
  const stackK = interpolate(frame, [L(W8.layers) - 10, L(W8.layers) + 16], [0, 1], clamp) * interpolate(frame, [L(W8.thickEnd) - 6, L(W8.thickEnd) + 14], [1, 0], clamp);
  const count = Math.round(interpolate(frame, [L(W8.n100) - 14, L(W8.layersEnd)], [1, 100], { ...clamp, easing: (x) => x * x }));
  const mo = springAt(frame, fps, "SNAPPY_POP", L(W8.molybdenum) - 4);
  const si = springAt(frame, fps, "SNAPPY_POP", L(W8.silicon) - 4);
  const bracket = springAt(frame, fps, "SNAPPY_POP", L(W8.few) - 6);
  const ray = interpolate(frame, [L(W8.nanometers) - 4, L(W8.thickEnd)], [0, 1], clamp);
  const glint = interpolate(frame, [L(W8.flat) - 10, L(W8.flat) + 40], [-0.1, 1.1], clamp);
  const reflect = 0.45 + 0.55 * interpolate(frame, [L(W8.flat) - 10, L(W8.flat) + 10], [0, 1], clamp);
  const trace = springAt(frame, fps, "SNAPPY_POP", L(W8.absurdly) - 6) * interpolate(frame, [L(W8.if) - 6, L(W8.if) + 10], [1, 0], clamp);
  const zoomExp = interpolate(frame, [L(W8.absurdly), L(W8.flat2End)], [0, 6], { ...clamp, easing: (x) => x * (2 - x) });
  const probeX = 960 + 300 * Math.sin(frame / 60);
  const hallO = 1 - crane;

  return (
    <TactileStage mode="labViolet" baseColor="#0A1430" palette={{ shadow: "#050A1C", accents: ["#B46BFF", "#5BE0FF", "#FFE36A"] }} vignette={0.5} grain={0.05}>
      <DepthLayer depth="subject">
        <FocusLayer zoom={zoom} focus={focus} carry={1} to={{ x: cam.tx, y: cam.ty }} p={1}>
          <AbsoluteFill style={{ opacity: hallO }}>
            <OpticsHall t={t} id="s29h" />
          </AbsoluteFill>
          {/* overhead: dark granite fills the frame as the camera cranes up */}
          <AbsoluteFill style={{ opacity: crane, background: "radial-gradient(circle at 50% 45%, #1C2440 0%, #0C1124 60%, #060914 100%)" }} />
          <svg width={1920} height={1080} style={SVG}>
            {/* granite table */}
            <g opacity={hallO}>
              <path d="M 300 600 L 1620 600 L 1800 990 L 120 990 Z" fill="#141A30" />
              <path d="M 120 990 L 1800 990 L 1800 1060 L 120 1060 Z" fill="#0A0E1C" />
              <path d="M 300 600 L 1620 600 L 1800 990 L 120 990 Z" fill="none" stroke="#5A6AA0" strokeOpacity={0.35} strokeWidth={3} />
              {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={200 + ((i * 397) % 1500)} cy={620 + ((i * 131) % 360)} r={2} fill="#8A96C0" opacity={0.25} />)}
            </g>
          </svg>
          <AbsoluteFill style={{ opacity: hallO }}>
            <MetrologyBridge cx={960} top={262} floor={800} probeX={probeX} lit={0.5 + 0.5 * Math.sin(frame / 9)} />
          </AbsoluteFill>
          <MirrorDisc g={g} out={out} layers={100} reflect={reflect} glint={glint} id="s29d" />
          <Motes seed="s29" n={30} color="#CFE4FF" t={t} area={{ x: 0, y: 100, w: 1920, h: 800 }} size={2} opacity={0.35 * hallO} />
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="foreground">
        <LayerStack k={stackK} tilt={26} scroll={0} band={BAND} ray={ray} t={t} />
        {stackK > 0.5 ? (
          <>
            <LayerLabel x={110} y={540 + BAND / 2} p={mo * stackK} sym="Mo" name="molybdenum" swatch={MO} />
            <LayerLabel x={560} y={540 + BAND * 1.5} p={si * stackK} sym="Si" name="silicon" swatch={SI} />
            <svg width={1920} height={1080} style={SVG} opacity={stackK}>
              <rect x={1560} y={540} width={300} height={BAND * 2} fill="none" />
              <VBracket x={1600} y0={540} y1={540 + BAND * 2} color="#FFE36A" p={bracket} size={46} />
            </svg>
          </>
        ) : null}
        {stackK > 0.5 ? (
          <Pill frame={frame} fps={fps} at={L(W8.few) - 4} x={1630} y={540 + BAND} color="#FFE36A" bg="rgba(8,10,30,0.88)" size={42} anchor="left">
            a few nm
          </Pill>
        ) : null}
        <Pill frame={frame} fps={fps} at={L(W8.n100) - 16} out={L(W8.thickEnd) - 6} x={330} y={120} color="#FFE36A" bg="rgba(8,10,30,0.86)" size={48} mono>
          {count >= 100 ? "≈ 100 layers" : `layer ${count}`}
        </Pill>
        <Pill frame={frame} fps={fps} at={L(W8.flat) - 4} out={L(W8.if) - 6} x={960} y={110} color="#9FE8FF" bg="rgba(6,14,34,0.86)" size={50}>
          FLAT
        </Pill>
        <FlatTrace x={1500} y={330} p={trace} zoomExp={zoomExp} t={t} />
        {glint > 0 && glint < 1 ? <Flare x={520 + 880 * glint} y={560} color="#FFFFFF" size={0.5} streak={900} opacity={0.5 * Math.sin(glint * Math.PI)} /> : null}
        <Bokeh seed="s29fg" n={6} colors={["#5BE0FF", "#FFFFFF"]} rMin={50} rMax={100} area={{ x: 0, y: 860, w: 1920, h: 260 }} opacity={0.2 * hallO * (1 - stackK)} blur={12} />
        <Grade shadows="#050A3A" highlights="#E8F2FF" strength={0.35} />
      </DepthLayer>
    </TactileStage>
  );
};
