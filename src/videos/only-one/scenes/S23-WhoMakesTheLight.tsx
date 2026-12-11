/**
 * S23 · Who Makes the Light (global 14416–14921, offset 14416) — real scale, the white clean room (S22's set).
 * Opens on S22's last frame (machine strobing, counter, clock, the lead at right). "The laser": the counter folds
 * away, she glances down, a red x-ray glow runs from the machine's conduit down through the floor, and the camera
 * cranes down: the floor's front edge is a section cut, and under it is the sub-fab, where the laser line actually
 * lives (seed + four amplifiers, S20's imagination hall now seen for real). "German company": a dashed outline
 * draws around the whole line; "called Trumpf": its supplier tag pops (TRUMPF, German flag, Ditzingen).
 * "The light source": the camera climbs the beam riser up through the slab to the machine's source vessel;
 * "an American firm, Cymer": outline + tag (CYMER, US flag), "in San Diego" types on. Whip down (the camera rises
 * into the sky) to S24.
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ContactShadow, springAt, springTrack } from "../../../components/hybrid-kit";
import { EuvMachine, FloorReflection } from "../props/machine";
import { WhiteFabRoom, FAB_VP } from "../props/fab";
import { FocusLayer } from "../props/camera";
import { Shaft, Motes, Bokeh, Grade, SVG } from "../props/cine";
import { SuitLeadFigure } from "../sheet/SuitLeadFigure";
import { SubFabSection, LaserLine, PartOutline, SupplierTag, LASER_BOX, SOURCE_BOX, RISER_X } from "../props/subfab";
import { MX, MY, MS, PORT, HER, CLOCK, Counter, WallClock, DayBoard, s22Cam, s22Hours } from "./S22-FiftyThousandASecond";
import { P6, P7, W7 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const S23WhoMakesTheLight: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P7.S23.offset;
  const L = (g: number) => g - o;
  const t = frame + P6.S22.duration; // the machine's strobe phase carries on from S22

  // camera: S22's end framing → crane down into the section → the laser line → up the riser → the source vessel
  const z0 = s22Cam(P6.S22.duration, fps).zoom;
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: z0, fx: PORT.x, fy: PORT.y, c: 0 } },
    { frame: L(W7.laser) - 8, value: { z: 0.8, fx: 960, fy: 960, c: 1 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W7.company) - 6, value: { z: 1.3, fx: 1250, fy: 1400, c: 1 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W7.light) - 8, value: { z: 1.05, fx: RISER_X + 200, fy: 1060, c: 1 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W7.built) - 12, value: { z: 1.45, fx: 549, fy: 596, c: 1 }, preset: "TACTILE_WEIGHT" },
  ]);
  const zoom = cam.z * (1 + 0.003 * Math.sin(frame / 40));
  const focus = { x: cam.fx, y: cam.fy };

  // the machine keeps strobing
  const strobe = frame % 2 === 0 ? 1 : 0.55;
  const glow = 1.15 * (0.85 + 0.15 * strobe);

  // S22's overlays wind down: counter folds away, the clock's time-lapse slows to a stop
  const counterP = interpolate(frame, [10, 34], [1, 0], clamp);
  const end = s22Hours(P6.S22.duration);
  const tau = Math.min(frame, 25);
  const spinH = end.spinH + 0.32 * tau * (1 - tau / 50);
  const day = 1 + Math.floor(Math.max(0, spinH - 3) / 12);

  // x-ray glow down the conduit, the outlines and the tags
  const xray = interpolate(frame, [L(W7.laser) - 10, L(W7.laser) + 10], [0, 1], clamp) * interpolate(frame, [L(W7.trumpf) + 20, L(W7.light)], [1, 0.4], clamp);
  const laserBox = springAt(frame, fps, "SNAPPY_POP", L(W7.german) - 4);
  const trumpf = springAt(frame, fps, "SNAPPY_POP", L(W7.trumpf) - 6);
  const trumpfType = interpolate(frame, [L(W7.trumpf) + 6, L(W7.trumpf) + 36], [0, 1], clamp);
  const srcBox = springAt(frame, fps, "SNAPPY_POP", L(W7.source) - 4);
  const cymer = springAt(frame, fps, "SNAPPY_POP", L(W7.cymer) - 4);
  const cymerType = interpolate(frame, [L(W7.san) - 4, L(W7.diegoEnd)], [0, 1], clamp);
  const laserDim = interpolate(frame, [L(W7.source), L(W7.built)], [1, 0.45], clamp);

  // her: watching the porthole (S22's last pose) → glances down at the floor as the glow runs into it → follows the camera
  const keys = [
    { frame: 0, pose: { lean: 2, headTilt: 6, headTurn: -0.2, brow: 0.7, browAngle: 0.3, eyeOpen: 1.15, smile: 0.35, armL: 10, foreL: 10, armR: 14, foreR: 12 } },
    { frame: L(W7.laser), pose: { lean: 6, headTilt: 12, brow: 0.6, browAngle: 0.2, eyeOpen: 1.1, smile: 0.3, armL: 18, foreL: 40, armR: 18, foreR: 40 } },
  ];
  const lookAt = frame < L(W7.laser) - 4 ? { x: 0.6, y: -0.6 } : { x: -0.5, y: 0.9 };

  return (
    <TactileStage mode="dayBloom" baseColor="#141634" palette={{ shadow: "#14123A", accents: ["#B46BFF", "#5BE0FF", "#FF2A3A"] }} vignette={0.45} grain={0.05}>
      <DepthLayer depth="farSky">
        <FocusLayer zoom={zoom} focus={focus} carry={cam.c} p={1}>
          <WhiteFabRoom lights={() => 1} />
          <Shaft id="s23g1" x1={420} y1={40} x2={380} y2={900} w1={160} w2={420} color="#FFFFFF" opacity={0.14} />
          <Shaft id="s23g2" x1={1500} y1={40} x2={1560} y2={900} w1={160} w2={420} color="#FFFFFF" opacity={0.12} />
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="subject">
        <FocusLayer zoom={zoom} focus={focus} carry={cam.c} p={1}>
          <svg width={1920} height={1080} style={SVG}>
            <WallClock x={CLOCK.x} y={CLOCK.y} r={CLOCK.r} hours={10.1 + spinH} />
            <DayBoard x={CLOCK.x} y={CLOCK.y + 76} day={day} flip={0} o={1} />
            <FloorReflection y={MY} id="s23" opacity={0.3} fade={220}>
              <EuvMachine x={MX} y={MY} s={MS} t={t} glow={glow} keyLight="#FFFFFF" ambient="#C8D4FF" vpScreen={FAB_VP} id="s23r" />
            </FloorReflection>
          </svg>
          <SubFabSection lit={1} id="s23sf" />
          <LaserLine t={t} hot={laserDim} xray={xray} />
          <svg width={1920} height={1080} style={SVG}>
            <EuvMachine x={MX} y={MY} s={MS} t={t} glow={glow} keyLight="#FFFFFF" ambient="#C8D4FF" vpScreen={FAB_VP} id="s23" />
            <ellipse cx={PORT.x} cy={PORT.y} rx={150} ry={150} fill="#B46BFF" opacity={0.22 * strobe} style={{ filter: "blur(30px)", mixBlendMode: "screen" }} />
          </svg>
          <ContactShadow x={MX + 750 * MS} y={MY + 4} width={820} color="#1A1440" opacity={0.3} />
          <ContactShadow x={HER.x} y={HER.y} width={190} color="#1A1440" opacity={0.35} />
          <SuitLeadFigure x={HER.x} y={HER.y} h={HER.h} keys={keys} lookAt={lookAt} facing={-1} rim="#B46BFF" keyLight="#FFFFFF" offset={o} />
          <PartOutline box={LASER_BOX} p={laserBox} color="#FFC24A" t={frame} />
          <PartOutline box={SOURCE_BOX} p={srcBox} color="#5BE0FF" t={frame} />
          <SupplierTag x={1250} y={1124} name="TRUMPF" town="Ditzingen, Germany" flag="DE" p={trumpf} type={trumpfType} leader={{ x: 1250, y: LASER_BOX.y0 }} color="#FFC24A" />
          <SupplierTag x={830} y={400} name="CYMER" town="San Diego, USA" flag="US" p={cymer} type={cymerType} leader={{ x: SOURCE_BOX.x1, y: 470 }} color="#5BE0FF" />
          <Motes seed="s23" n={50} color="#FFFFFF" t={frame} area={{ x: 0, y: 60, w: 1920, h: 860 }} size={2.4} opacity={0.5} />
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="foreground">
        <Bokeh seed="s23fg" n={6} colors={["#FFFFFF", "#C9B8FF"]} rMin={40} rMax={90} area={{ x: 1500, y: 0, w: 420, h: 1080 }} opacity={0.18} blur={10} />
        <Counter value={4.32e9} unit="a day" p={counterP} roll={0} />
        <Grade shadows="#2A1A6A" highlights="#FFFFFF" strength={0.32} />
      </DepthLayer>
    </TactileStage>
  );
};
