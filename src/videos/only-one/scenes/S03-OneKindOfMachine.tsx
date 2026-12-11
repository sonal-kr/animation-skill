/**
 * S03 · One Kind of Machine (global 1074–1716, offset 1074)
 * The blood cell has morphed into the porthole of the light-source vessel: violet plasma glow fills the frame.
 * "The most advanced…": a long crane pull-back reveals the EUV machine in a dark clean room; on "machine" the ceiling
 * panels switch on row by row and the room goes crisp white. "Bigger than a bus": a holographic city bus slides in
 * and parks in front of it, clearly smaller. "$400 million": the bus flickers out, a paper price tag drops on a cord
 * and swings while its number rolls up to $400,000,000. "Only one company on Earth…": the camera starts to rise →
 * whip up into S04.
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ImpactBurst, ContactShadow, springAt, springTrack, breathe, threePhaseEntry, elasticSquash } from "../../../components/hybrid-kit";
import { EuvMachine, FloorReflection } from "../props/machine";
import { WhiteFabRoom, HoloBus, PriceTag, FAB_VP, FAB_FLOOR } from "../props/fab";
import { FocusLayer, commas } from "../props/camera";
import { Shaft, Motes, Bokeh, Grade, Flare, SVG, Defocus } from "../props/cine";
import { P1, W1 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const MX = 210, MY = FAB_FLOOR, MS = 1;
const PORT = { x: MX + 160 * MS, y: MY - 290 * MS, r: 86 * MS };
const Z0 = 3.4;

/** porthole outline in S03's first frame (camera fully pushed in, porthole at frame centre) */
export const S03_PORT_PATH = (() => {
  const r = PORT.r * Z0, n = 64;
  const pts = Array.from({ length: n }, (_, i) => [960 + Math.cos((i / n) * Math.PI * 2) * r, 540 + Math.sin((i / n) * Math.PI * 2) * r]);
  return `M ${pts.map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`).join(" L ")} Z`;
})();

export const S03OneKindOfMachine: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P1.S03.offset;
  const L = (g: number) => g - o;
  const t = frame;

  // camera: porthole close-up → long crane pull-back → settle; rises at the end for the whip
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: Z0, c: 1, rise: 0 } },
    { frame: L(W1.most) - 10, value: { z: 1.7, c: 0.55, rise: 0 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W1.printedBy) - 10, value: { z: 0.97, c: 0.0, rise: 0 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W1.only), value: { z: 1.02, c: 0.0, rise: 120 }, preset: "TACTILE_WEIGHT" },
  ]);
  const reveal = L(W1.machine) - 6;
  const shake = frame >= reveal && frame < reveal + 24 ? Math.sin((frame - reveal) * 2.1) * 7 * (1 - (frame - reveal) / 24) : 0;
  const zoom = cam.z * (1 + 0.003 * breathe(frame, fps, 5, "s03z"));
  const focus = { x: PORT.x, y: PORT.y };
  const to = { x: 960, y: 540 - cam.rise * 0 };

  // room lights: ceiling rows switch on near → far around "machine"
  const lights = (row: number) => springAt(frame, fps, "SNAPPY_POP", reveal - 18 + row * 4);
  const lightAvg = lights(3);
  const ambient = interpolate(lightAvg, [0, 1], [0.0, 1], clamp);
  const key = ambient > 0.5 ? "#FFFFFF" : "#C9B8FF";
  const amb = ambient > 0.5 ? "#C8D4FF" : "#6A4AD8";

  // the bus
  const busIn = threePhaseEntry({ frame, fps, delay: L(W1.bigger) - 8, preset: "HEAVY_SLAM", from: { x: 1500, y: 0 } });
  const busLand = L(W1.bigger) - 8 + 22;
  const busSq = elasticSquash(frame, fps, busLand, 0.08);
  const busOut = interpolate(frame, [L(W1.costs) - 10, L(W1.costs) + 6], [1, 0], clamp);
  const busFlicker = frame > L(W1.costs) - 10 && frame < L(W1.costs) + 6 ? (Math.floor(frame / 2) % 2 ? 0.3 : 1) : 1;

  // price tag
  const dropAt = L(W1.dollars) - 22;
  const drop = springAt(frame, fps, "HEAVY_SLAM", dropAt);
  const since = frame - dropAt - 12;
  const swing = since > 0 ? 16 * Math.exp(-since / 38) * Math.sin(since / 7.5) : 0;
  const value = interpolate(springAt(frame, fps, "TACTILE_WEIGHT", L(W1.dollars) - 4), [0, 1], [0, 400e6], clamp);
  const tagOut = threePhaseEntry({ frame, fps, delay: L(W1.only) - 6, preset: "SNAPPY_POP", mode: "exit", from: { x: 0, y: -700 } });
  const tagEmph = frame >= L(W1.million) ? threePhaseEntry({ frame, fps, delay: L(W1.million), preset: "SNAPPY_POP", mode: "emphasis", overshootScale: 1.06 }).scale : 1;

  const glow = 0.95 + 0.12 * Math.sin(frame / 5);

  return (
    <TactileStage mode="dayBloom" baseColor="#141634" palette={{ shadow: "#14123A", accents: ["#B46BFF", "#5BE0FF", "#FFC72C"] }} vignette={0.45} grain={0.05}>
      <DepthLayer depth="farSky">
        <FocusLayer zoom={zoom} focus={focus} carry={cam.c} to={to} p={0.6}>
          <div style={{ position: "absolute", inset: 0, transform: `translate(${shake * 0.4}px, ${cam.rise * 0.6}px)` }}>
            <WhiteFabRoom lights={lights} />
            <Shaft id="f1" x1={420} y1={40} x2={380} y2={900} w1={160} w2={420} color="#FFFFFF" opacity={0.14 * ambient} />
            <Shaft id="f2" x1={1500} y1={40} x2={1560} y2={900} w1={160} w2={420} color="#FFFFFF" opacity={0.12 * ambient} />
          </div>
        </FocusLayer>
      </DepthLayer>

      <DepthLayer depth="subject">
        <FocusLayer zoom={zoom} focus={focus} carry={cam.c} to={to} p={1}>
          <div style={{ position: "absolute", inset: 0, transform: `translate(${shake}px, ${cam.rise}px)` }}>
            <svg width={1920} height={1080} style={SVG}>
              <FloorReflection y={MY} id="s03" opacity={0.3} fade={220}>
                <EuvMachine x={MX} y={MY} s={MS} t={t} glow={glow} keyLight={key} ambient={amb} vpScreen={FAB_VP} id="s03r" />
              </FloorReflection>
              <EuvMachine x={MX} y={MY} s={MS} t={t} glow={glow} keyLight={key} ambient={amb} vpScreen={FAB_VP} id="s03" />
              {/* the bus: parks in front of the machine, clearly smaller */}
              {busIn.opacity > 0 && busOut > 0 ? (
                <g transform={`translate(${busIn.x} 0)`}>
                  <ellipse cx={330 + 565} cy={MY + 30} rx={600} ry={26} fill="#5BE0FF" opacity={0.14 * busOut} />
                  <HoloBus x={330} y={MY + 30} t={t} o={busIn.opacity * busOut * busFlicker} sx={busSq.scaleX} sy={busSq.scaleY} />
                </g>
              ) : null}
            </svg>
            <ContactShadow x={MX + 750 * MS} y={MY + 4} width={820} color="#1A1440" opacity={0.3} />
            <ImpactBurst at={busLand} x={330 + 565} y={MY + 30} color="#5BE0FF" radius={620} flatten={0.12} particles={10} seed="s03bus" />
            <Motes seed="s03" n={70} color="#FFFFFF" t={t} area={{ x: 0, y: 60, w: 1920, h: 860 }} size={2.4} opacity={0.5 * ambient + 0.15} />
          </div>
        </FocusLayer>
        {/* the price tag hangs in screen space so it reads at every zoom */}
        {drop > 0.001 ? (
          <div style={{ position: "absolute", inset: 0, transform: `translate(${tagOut.x}px, ${tagOut.y}px)`, opacity: tagOut.opacity }}>
            <div style={{ position: "absolute", inset: 0, transform: `scale(${tagEmph})`, transformOrigin: "1420px 330px" }}>
              <PriceTag x={1420} top={-40 - (1 - drop) * 600} cord={250} angle={swing} value={`$${commas(value)}`} />
            </div>
          </div>
        ) : null}
      </DepthLayer>

      <DepthLayer depth="foreground">
        {/* close glow of the porthole while we are in it */}
        <Flare x={960} y={540} color="#B46BFF" size={1.6} streak={1600} opacity={interpolate(zoom, [1.4, 3.2], [0, 0.55], clamp)} ghosts={false} />
        <Defocus px={10}>
          <svg width={1920} height={1080} style={SVG}>
            <rect x={1810} y={0} width={150} height={1080} fill="#14163A" opacity={0.9 * (1 - Math.min(1, (zoom - 1) / 0.6))} />
            <rect x={1806} y={0} width={10} height={1080} fill="#B46BFF" opacity={0.5 * (1 - Math.min(1, (zoom - 1) / 0.6))} />
          </svg>
        </Defocus>
        <Bokeh seed="s03fg" n={6} colors={["#FFFFFF", "#C9B8FF"]} rMin={40} rMax={90} area={{ x: 1500, y: 0, w: 420, h: 1080 }} opacity={0.25} blur={10} />
        <Grade shadows="#2A1A6A" highlights="#FFFFFF" strength={0.35} />
      </DepthLayer>
    </TactileStage>
  );
};
