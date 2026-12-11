/**
 * S20 · Ten Thousand Times (global 12257–12568, offset 12257) — IMAGINATION.
 * The whip lands upstream, in the laser's amplifier line under the machine (props/amplifier.tsx): a dark hall, a
 * glass beam tube, a small SEED laser at the left. "laser": the seed sparks. "so powerful": a thin red pulse leaves
 * it and the camera tracks it to the right. "amplified more than 10,000 times": it passes four amplifier cabinets on
 * the beat of the words; each one's pink discharge tubes flash and the pulse comes out thicker and brighter; the
 * counter slams ×10 → ×100 → ×1,000 → ×10,000 (MORE THAN on "more"). "on the way in": the pulse reaches the vessel's
 * bulkhead port, the port's rim glows red and the camera pushes in → zDive through the hole into S21's hit.
 */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, springAt, springTrack } from "../../../components/hybrid-kit";
import { FocusLayer } from "../props/camera";
import { Bokeh, Grade, Motes, Flare } from "../props/cine";
import { AmpHall, AmpLine, GainCounter, AMP_X, AMP_Y, PORT_X, stagesAt } from "../props/amplifier";
import { LASER } from "../props/vessel";
import { P6, W6 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const LEAVE = 50; // local frame the pulse leaves the seed
const SPEED = 15; // px / frame
const PX0 = 330;
const PORT_C = PORT_X + 80;
const CAM_MAX = PORT_C - 1100;

export const pulseX = (f: number) => (f < LEAVE ? PX0 : Math.min(PORT_C, PX0 + (f - LEAVE) * SPEED));
export const PASS_F = AMP_X.map((x) => LEAVE + (x - PX0) / SPEED);
/** where the port lands on screen at the end (for the zDive) */
export const S20_PORT_SCREEN = { x: PORT_C - CAM_MAX, y: AMP_Y };

const LABELS = ["×1", "×10", "×100", "×1,000", "×10,000"];

export const S20TenThousandTimes: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P6.S20.offset;
  const L = (g: number) => g - o;
  const t = frame;

  const px = pulseX(frame);
  const camX = Math.max(0, Math.min(CAM_MAX, px - 760));
  const g = stagesAt(px);
  const spark = interpolate(frame, [L(W6.laser) - 2, LEAVE - 6, LEAVE + 10], [0.2, 1, 0.5], clamp);
  const moving = frame >= LEAVE - 2 ? 1 : 0;
  const arrived = frame >= (PORT_C - PX0) / SPEED + LEAVE;
  const portGlow = interpolate(frame, [L(W6.on), L(W6.in)], [0, 1], clamp);

  // counter pop on each stage
  const lastPass = PASS_F.filter((f) => f <= frame);
  const popSince = lastPass.length ? frame - lastPass[lastPass.length - 1] : 99;
  const pop = popSince < 14 ? Math.sin((popSince / 14) * Math.PI) : 0;
  const more = springAt(frame, fps, "SNAPPY_POP", L(W6.more) - 4);
  const counterO = interpolate(frame, [LEAVE - 10, LEAVE + 6], [0, 1], clamp) * interpolate(frame, [L(W6.in) - 6, L(W6.in) + 8], [1, 0], clamp);

  // camera: a gentle push as it gathers speed, then onto the port
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 1.0 } },
    { frame: L(W6.on) - 6, value: { z: 1.28 }, preset: "TACTILE_WEIGHT" },
  ]);
  const shake = pop * 5 * Math.sin(frame * 2.7);
  const focus = { x: S20_PORT_SCREEN.x, y: AMP_Y };

  // the pulse's light on the whole hall
  const lit = moving ? Math.min(1, 0.15 + g * 0.2) : 0.08 * spark;
  const pulseScreenX = px - camX;

  return (
    <TactileStage mode="magentaPlasma" baseColor="#05040C" palette={{ shadow: "#030208", accents: [LASER, "#FF7AC8", "#C9A8FF"] }} vignette={0.6} grain={0.06}>
      <DepthLayer depth="farSky">
        <FocusLayer zoom={Math.pow(cam.z, 0.6)} focus={focus} p={0.6}>
          <div style={{ position: "absolute", inset: 0, transform: `translate(0px, ${shake * 0.3}px)` }}>
            <AmpHall cx={camX * 0.55} lit={lit} />
          </div>
          {moving ? <AbsoluteFill style={{ background: `radial-gradient(ellipse 40% 30% at ${(pulseScreenX / 1920) * 100}% ${(AMP_Y / 1080) * 100}%, rgba(255,42,58,${0.12 + 0.05 * g}) 0%, rgba(255,42,58,0) 100%)`, mixBlendMode: "screen" }} /> : null}
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="subject">
        <FocusLayer zoom={cam.z} focus={focus} p={1}>
          <div style={{ position: "absolute", left: -camX, top: shake }}>
            <AmpLine px={px} f={frame} passF={PASS_F} spark={spark} portGlow={portGlow} moving={moving * (arrived ? interpolate(frame, [(PORT_C - PX0) / SPEED + LEAVE, (PORT_C - PX0) / SPEED + LEAVE + 10], [1, 0], clamp) : 1)} />
          </div>
          {moving && !arrived ? <Flare x={pulseScreenX} y={AMP_Y + shake} color={LASER} size={0.35 + 0.18 * g} streak={500 + 220 * g} opacity={0.35 + 0.1 * g} ghosts={false} /> : null}
          <Motes seed="s20m" n={50} color="#FFC8CE" t={t} area={{ x: 0, y: 120, w: 1920, h: 760 }} size={2} opacity={0.3 + 0.1 * g} />
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="foreground">
        {/* near pillars rushing past (parallax 1.5) */}
        <FocusLayer zoom={Math.pow(cam.z, 1.2)} focus={focus} p={1.2}>
          <div style={{ position: "absolute", left: -camX * 1.5, top: 0, filter: "blur(9px)" }}>
            {/* placed so none crosses the port at the end (camera x 2805 × 1.5 → screen 300 / 1700) */}
            {[307, 1707, 3107, 4507, 5907].map((x, i) => (
              <div key={i} style={{ position: "absolute", left: x, top: -40, width: 70, height: 1160, background: "linear-gradient(90deg, #0A0A16, #1C1A30 40%, #08080F)", opacity: 0.7 }} />
            ))}
          </div>
          <Bokeh seed="s20fg" n={7} colors={[LASER, "#FF7AC8"]} rMin={24} rMax={60} opacity={0.18} blur={10} />
        </FocusLayer>
        <GainCounter value={LABELS[g]} more={more} pop={pop} o={counterO} />
        <Grade shadows="#0A0208" highlights="#FFE0E8" strength={0.3} />
      </DepthLayer>
    </TactileStage>
  );
};
