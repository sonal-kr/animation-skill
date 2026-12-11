/**
 * S01 · Inside Your Phone (global 0–290)
 * Rain-wet city street at blue hour. She stands under the shop lights looking down at her phone; we see its back.
 * "phone" → the camera pushes into the phone; "chip" → an x-ray scan turns the back see-through, the chip lights
 * violet (the film's hero colour starts here); "fingernail" → her thumb slides in, its nail the same size as the chip.
 * Exit: zDive into the chip (chip carried to frame centre).
 */
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ExperiencerCharacter, useCharacterDrive, springAt, springTrack, breathe, threePhaseEntry, skin } from "../../../components/hybrid-kit";
import { LEAD, joints } from "../props/lead";
import { StreetSky, StreetFacades, WetStreet, Rain, Phone, Thumb, chipWorld, CHIP_SIZE } from "../props/street";
import { FocusLayer } from "../props/camera";
import { Bokeh, Grade, Shaft, SVG, Motes } from "../props/cine";
import { P1, W1 } from "../cues";

const X = 1150, Y = 1800, H = 1560;
const PHONE_ROT = -8;
const HOLD = { lean: 2, headTilt: 14, headTurn: -0.1, brow: 0.35, browAngle: 0.1, eyeOpen: 0.8, smile: 0.25, armL: 24, foreL: 124, armR: 24, foreR: 124, shrug: 0.15 };

export const S01InsideYourPhone: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P1.S01.offset;
  const L = (g: number) => g - o;

  // her: looking down at the phone, a small curious lift on "chip"
  const drive = useCharacterDrive("viewer", [
    { frame: 0, pose: HOLD },
    { frame: L(W1.chip) + 4, pose: { ...HOLD, brow: 0.7, eyeOpen: 1.05, smile: 0.4, headTilt: 11 } },
  ], o);
  const pts = joints(drive.pose, X, Y, H);
  const phone = { x: (pts.handL.x + pts.handR.x) / 2, y: (pts.handL.y + pts.handR.y) / 2 - 70 };
  const chip = chipWorld(phone.x, phone.y, PHONE_ROT);

  // camera: slow dolly-in on the street, then the push into the phone on "phone", carrying the chip to centre
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 0.94, c: 0 } },
    { frame: 6, value: { z: 1.04, c: 0.05 } },
    { frame: L(W1.phone) - 4, value: { z: 2.6, c: 0.62 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W1.chip) + 10, value: { z: 4.2, c: 0.92 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W1.fingernail) - 6, value: { z: 4.9, c: 1 }, preset: "TACTILE_WEIGHT" },
  ]);
  const zoom = cam.z * (1 + 0.004 * breathe(frame, fps, 4, "s01z"));
  const focus = chip;
  const C = { x: 960, y: 540 };

  // x-ray + chip
  const xray = springAt(frame, fps, "TACTILE_WEIGHT", L(W1.chip) - 8);
  const chipE = threePhaseEntry({ frame, fps, delay: L(W1.chip) + 14, preset: "HEAVY_SLAM", mode: "emphasis" });
  const chipPop = frame >= L(W1.chip) + 14 ? chipE.scale : 1;
  const chipGlow = Math.min(1, springAt(frame, fps, "SNAPPY_POP", L(W1.chip) + 14)) * (0.9 + 0.1 * Math.sin(frame / 6));

  // thumb: slides in from lower right on "fingernail"; nail lands right beside the chip
  const th = springAt(frame, fps, "HEAVY_SLAM", L(W1.fingernail) - 10);
  const tipTarget = { x: chip.x + CHIP_SIZE * 1.55, y: chip.y + 4 };
  const tip = { x: tipTarget.x + (1 - th) * 190, y: tipTarget.y + (1 - th) * 260 };
  const same = springAt(frame, fps, "SNAPPY_POP", L(W1.fingernail) + 16);

  const t = frame;
  const glowFace = 0.75 + 0.25 * Math.sin(frame / 23);

  return (
    <TactileStage mode="voidNight" baseColor="#060A2E" palette={{ shadow: "#04061C", accents: ["#B46BFF", "#5BE0FF", "#FFC77A"] }} vignette={0.5} grain={0.06}>
      <DepthLayer depth="farSky">
        <FocusLayer zoom={zoom} focus={focus} carry={cam.c} p={0.15}>
          <StreetSky t={t} />
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="background">
        <FocusLayer zoom={zoom} focus={focus} carry={cam.c} p={0.4}>
          <StreetFacades t={t} />
          <Shaft id="s01lamp" x1={1300} y1={430} x2={1240} y2={1080} w1={40} w2={420} color="#FFD08A" opacity={0.22} />
          <Bokeh seed="s01far" n={24} colors={["#FFC77A", "#C77BFF", "#5BE0FF", "#FF6AB8"]} rMin={8} rMax={26} area={{ x: 0, y: 380, w: 1920, h: 420 }} opacity={0.55} blur={4} />
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="midground">
        <FocusLayer zoom={zoom} focus={focus} carry={cam.c} p={0.7}>
          <WetStreet t={t} />
          <Motes seed="s01m" n={50} color="#DCE6FF" t={t} area={{ x: 0, y: 0, w: 1920, h: 1080 }} size={2.2} opacity={0.4} />
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="subject">
        <FocusLayer zoom={zoom} focus={focus} carry={cam.c} p={1}>
          <ExperiencerCharacter id="viewer" x={X} y={Y} height={H} look={LEAD} rim="#C77BFF" drive={drive} lookAt={{ x: -0.05, y: 0.8 }} timelineOffset={o} />
          {/* screen light on her face (the screen faces her) */}
          <div style={{ position: "absolute", left: phone.x - 330, top: phone.y - 640, width: 660, height: 760, borderRadius: "50%", background: "radial-gradient(ellipse at 50% 60%, rgba(150,200,255,0.38), rgba(150,120,255,0.12) 45%, rgba(150,120,255,0) 70%)", mixBlendMode: "screen", opacity: glowFace * Math.max(0, 1 - (zoom - 1.1) / 1.2) }} />
          <svg width={1920} height={1080} style={SVG}>
            <Phone x={phone.x} y={phone.y} rot={PHONE_ROT} xray={xray} chipGlow={chipGlow} t={t} chipPop={chipPop} />
            {/* her fingertips wrapping the phone edges */}
            {[-1, 1].map((sd) => [28, 62].map((dy, k) => (
              <g key={`${sd}-${k}`}>
                <ellipse cx={phone.x + sd * 64} cy={phone.y + dy} rx={13} ry={17} fill={skin("peach").base} />
                <ellipse cx={phone.x + sd * 61} cy={phone.y + dy - 5} rx={5} ry={8} fill={skin("peach").light} opacity={0.7} />
              </g>
            )))}
            {th > 0.001 ? <Thumb tip={tip} angle={-34} skin={skin("peach").base} nail={CHIP_SIZE + 2} /> : null}
            {/* same-size marks: dotted rings around chip and nail */}
            {same > 0.01 ? (
              <g opacity={Math.min(1, same)} style={{ mixBlendMode: "screen" }}>
                <circle cx={chip.x} cy={chip.y} r={CHIP_SIZE * 0.95 * same} fill="none" stroke="#E9C4FF" strokeWidth={1.6} strokeDasharray="2 4" />
                <circle cx={tipTarget.x} cy={tipTarget.y + CHIP_SIZE * 0.5} r={CHIP_SIZE * 0.95 * same} fill="none" stroke="#E9C4FF" strokeWidth={1.6} strokeDasharray="2 4" />
                <text x={(chip.x + tipTarget.x) / 2} y={chip.y - CHIP_SIZE * 1.2} fill="#F6ECFF" fontSize={14} fontWeight={900} textAnchor="middle" fontFamily="Nunito, sans-serif">≈</text>
              </g>
            ) : null}
          </svg>
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="foreground">
        <FocusLayer zoom={zoom} focus={focus} carry={cam.c} p={1.25}>
          <Bokeh seed="s01fg" n={8} colors={["#FFC77A", "#C77BFF", "#FF6AB8"]} rMin={50} rMax={120} area={{ x: -100, y: 700, w: 2100, h: 420 }} opacity={0.32} blur={12} />
        </FocusLayer>
        <Rain t={t} n={70} opacity={0.3 * Math.max(0.25, 1 - (zoom - 1) / 3)} />
        <Grade shadows="#0A0A4A" highlights="#FFE0C8" strength={0.4} />
      </DepthLayer>
      {/* the screen's own glow keeps the frame's one hot spot on the chip once we are close */}
      <svg width={1920} height={1080} style={{ ...SVG, mixBlendMode: "screen", pointerEvents: "none" }}>
        <circle cx={C.x} cy={C.y} r={260} fill="rgba(180,107,255,0.10)" opacity={Math.max(0, Math.min(1, (zoom - 3) / 1.5)) * chipGlow} />
      </svg>
    </TactileStage>
  );
};
