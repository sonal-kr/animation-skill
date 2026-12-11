/**
 * S27 · Catch It, Shape It, Aim It (global 17060–17770, offset 17060) — Part 8's opener, chapter three.
 * Opens on S26's last frame (S26 keeps playing underneath). The CHAPTER THREE plate rises from below: polished
 * mirror, THE FLATTEST THING EVER MADE cut through it; a glint sweeps the polish; "the light": violet light comes on
 * behind the letters. "but it explodes": the plate is flung off the top and we are in the source chamber (cutaway,
 * 1.7× on the star): rays burst out in every direction and splash on the walls. "You need to catch it": the
 * collector lights up, the rays that hit it fold over to one point while the rest fade (wasted); "shape it": the
 * intermediate focus flares; "and aim it": the beam runs down the mirror chain as the camera pulls back to the whole
 * cutaway; "with mirrors": each mirror glints in turn. "These mirrors come from Zeiss": dashed rings on every mirror
 * (not the mask, not the wafer), the ZEISS supplier tag (German flag) pops and "Oberkochen, Germany" types on.
 * Whip (left) to S28.
 */
import React from "react";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, springAt, springTrack } from "../../../components/hybrid-kit";
import { FocusLayer } from "../props/camera";
import { Grade, Motes, SVG, Flare } from "../props/cine";
import { LightPath, CutShell, PLASMA } from "../props/cutaway";
import { SupplierTag } from "../props/subfab";
import { ChapterPlate3, LightBurst, FocusStar, MirrorGlints, MirrorRings, ZEISS_MIRRORS } from "../props/mirrors";
import { S26ACleaningCrew } from "./S26-ACleaningCrew";
import { P7, P8, W8 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const TAG_AT = { x: 1240, y: 300 };
const TAG_LEADER = ZEISS_MIRRORS[1].p;

export const S27CatchItShapeItAimIt: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P8.S27.offset;
  const L = (g: number) => g - o;
  const t = frame;

  // the plate
  const rise = springAt(frame, fps, "TACTILE_WEIGHT", 8);
  const sheen = interpolate(frame, [36, 96], [0, 1], clamp);
  const plateLight = interpolate(frame, [L(W8.light) - 6, L(W8.light) + 10], [0, 1], clamp);
  const lift = interpolate(frame, [L(W8.explodes) - 12, L(W8.explodes) + 6], [0, 1], { ...clamp, easing: (x) => x * x * x });
  const covered = frame > 46;

  // the chamber
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 1.75, fx: PLASMA.x, fy: PLASMA.y, tx: 760, ty: 540 } },
    { frame: L(W8.every) - 20, value: { z: 1.28, fx: 520, fy: 600, tx: 760, ty: 560 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W8.aim) - 6, value: { z: 1.0, fx: 960, fy: 575, tx: 960, ty: 540 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W8.these) - 10, value: { z: 1.06, fx: 1000, fy: 560, tx: 960, ty: 540 }, preset: "TACTILE_WEIGHT" },
  ]);
  const zoom = cam.z * (1 + 0.003 * Math.sin(frame / 37));
  const lastF = Math.floor(frame / 4) * 4;
  const flash = Math.exp(-(frame - lastF) / 2.2);
  const grow = interpolate(frame, [L(W8.explodes) - 4, L(W8.direction)], [0, 1], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 2) });
  const collLit = interpolate(frame, [L(W8.catch) - 10, L(W8.catch) + 8], [0.25, 1], clamp);
  const catchP = interpolate(frame, [L(W8.catch) - 4, L(W8.shape) - 4], [0, 1], { ...clamp, easing: (x) => x * x * (3 - 2 * x) });
  const burstO = interpolate(frame, [L(W8.aim) - 10, L(W8.aim) + 20], [1, 0], clamp);
  const cone = interpolate(frame, [L(W8.shape) - 16, L(W8.shape) + 10], [0, 1], clamp);
  const focusP = springAt(frame, fps, "SNAPPY_POP", L(W8.shape) - 4) * interpolate(frame, [L(W8.with), L(W8.mirrorsEnd)], [1, 0.4], clamp);
  const reveal = interpolate(frame, [L(W8.aim) - 2, L(W8.with) + 10], [0, 1], { ...clamp, easing: (x) => x * (2 - x) });
  const glint = (k: number) => {
    const at = L(W8.with) + 4 + (ZEISS_MIRRORS.findIndex((m) => m.k === k)) * 6;
    return Math.max(0, 1 - Math.abs(frame - at - 6) / 10);
  };
  const ring = (k: number) => springAt(frame, fps, "SNAPPY_POP", L(W8.mirrors2) - 4 + ZEISS_MIRRORS.findIndex((m) => m.k === k) * 4);
  const tagP = springAt(frame, fps, "SNAPPY_POP", L(W8.zeiss) - 6);
  const tagType = interpolate(frame, [L(W8.zeiss) + 10, L(W8.zeiss) + 46], [0, 1], clamp);

  return (
    <TactileStage mode="labViolet" baseColor="#0A0820" palette={{ shadow: "#05040F", accents: ["#B46BFF", "#5BE0FF", "#FFFFFF"] }} vignette={0.45} grain={0.05}>
      {!covered ? (
        <AbsoluteFill>
          <Sequence from={-P7.S26.duration} layout="none">
            <S26ACleaningCrew />
          </Sequence>
        </AbsoluteFill>
      ) : null}
      {covered ? (
        <DepthLayer depth="subject">
          <FocusLayer zoom={zoom} focus={{ x: cam.fx, y: cam.fy }} carry={1} to={{ x: cam.tx, y: cam.ty }} p={1}>
            <AbsoluteFill style={{ background: "#07061A" }} />
            <CutShell />
            <LightPath t={t} reveal={reveal} cone={cone} collector={1} beam={1} />
            {/* the collector waking up as it catches */}
            <svg width={1920} height={1080} style={SVG}>
              <path d="M 318 412 C 160 470, 132 810, 318 868" fill="none" stroke="#E9C4FF" strokeWidth={14} opacity={0.6 * (collLit - 0.25) * (0.8 + 0.2 * flash)} style={{ filter: "blur(6px)", mixBlendMode: "screen" }} />
              <circle cx={PLASMA.x} cy={PLASMA.y} r={70 + 60 * flash} fill="#E9C4FF" opacity={0.35 * flash} style={{ filter: "blur(16px)", mixBlendMode: "screen" }} />
            </svg>
            <LightBurst grow={grow} catchP={catchP} t={t} o={burstO} />
            <FocusStar p={focusP} t={t} />
            <MirrorGlints g={glint} />
            <MirrorRings p={ring} t={t} color="#FFE36A" />
            <SupplierTag x={TAG_AT.x} y={TAG_AT.y} name="ZEISS" town="Oberkochen, Germany" flag="DE" p={tagP} type={tagType} leader={{ x: TAG_LEADER.x + 50, y: TAG_LEADER.y - 60 }} color="#FFE36A" />
            <Motes seed="s27" n={30} color="#C9B8FF" t={t} area={{ x: 120, y: 150, w: 1700, h: 850 }} size={2} opacity={0.3} />
          </FocusLayer>
        </DepthLayer>
      ) : null}
      <DepthLayer depth="foreground">
        {covered && frame < L(W8.shape) + 30 ? <Flare x={cam.tx + (PLASMA.x - cam.fx) * zoom} y={cam.ty + (PLASMA.y - cam.fy) * zoom} color="#C77BFF" size={0.6 * flash * (1 - catchP * 0.6)} streak={900} opacity={0.5 * grow} /> : null}
        <ChapterPlate3 rise={rise} light={plateLight} lift={lift} sheen={sheen} t={t} />
        <Grade shadows="#14103A" highlights="#F0E6FF" strength={0.3} />
      </DepthLayer>
    </TactileStage>
  );
};
