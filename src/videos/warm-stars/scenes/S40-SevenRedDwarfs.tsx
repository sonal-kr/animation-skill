/**
 * S40 · Seven Red Dwarfs (global 28152–29012, offset 28152)
 * voidNight · top-down neighbourhood map → dive onto one star → close-up with six slices.
 * The zDive out of her whiteboard lands on a star map in the same pattern as her seven circles. "Seven red dwarfs":
 * seven small red stars pop in a cascade. "All within about a thousand light years": our Sun appears at the centre and
 * a cyan ring draws round all seven, a radius tick + chip. "Each glowing in infrared more than it should": a dashed
 * white "expected" ring sits on each star, then a warm halo swells past it. "If that glow came from a swarm": the map
 * dives into the right-most star; gold collectors fly in. "Up to about one sixth covered": six slices ring the star,
 * the swarm fills one of them and it lights gold — "up to ~1/6 covered".
 * Exit: matchMorph(this star's disc → the first red marble of S41).
 */
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, KineticWrapper, ImpactBurst, springAt, springTrack, breathe } from "../../../components/hybrid-kit";
import { Chip, RedDwarf } from "../props/space";
import { DWARFS, HERO, SUN_AT, RING_R, CLOSE, MapBackdrop, RangeRing, SunMark, IrHalo, SixSlices, WedgeSwarm } from "../props/dwarfs";
import { P12, W12 } from "../cues";

const o = P12.S40.offset;
const L = (g: number) => g - o;
const TICK_ANG = 150;
const END_CAM = { x: 0, y: 0, push: -0.06 };

/** the close-up star's disc on screen at S40's last frame — the morph starts here */
export const S40_STAR_PATH = (() => {
  const k = Math.exp(0.9 * END_CAM.push);
  const x = 960 - END_CAM.x + k * (CLOSE.x - 960), y = 540 - END_CAM.y + k * (CLOSE.y - 540), r = CLOSE.r * k;
  return `M ${x - r} ${y} A ${r} ${r} 0 1 0 ${x + r} ${y} A ${r} ${r} 0 1 0 ${x - r} ${y} Z`;
})();

export const S40SevenRedDwarfs: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sp = (at: number, preset: "SNAPPY_POP" | "HEAVY_SLAM" | "TACTILE_WEIGHT" | "ELASTIC_SQUASH" = "SNAPPY_POP") => springAt(frame, fps, preset, at);

  const pop = DWARFS.map((_, i) => Math.min(1.08, sp(L(W12.red) - 6 + i * 4)));
  const sun = Math.min(1.08, sp(L(W12.within) - 10, "HEAVY_SLAM"));
  const ring = Math.min(1, sp(L(W12.within) - 2, "TACTILE_WEIGHT"));
  const tick = sp(L(W12.thousand) - 8);
  const expect = DWARFS.map((_, i) => sp(L(W12.glowing) - 6 + i * 4));
  const ir = DWARFS.map((_, i) => Math.min(1.08, sp(L(W12.infrared) - 4 + i * 4, "ELASTIC_SQUASH")) + 0.6 * Math.min(1, sp(L(W12.more) - 4 + i * 3, "ELASTIC_SQUASH")));

  // the dive into the hero star
  const dive = Math.min(1, sp(L(W12.if) - 6, "TACTILE_WEIGHT"));
  const S = Math.exp(dive * Math.log(10));
  const h = DWARFS[HERO];
  const px = h.x + (960 - h.x) * dive, py = h.y + (540 - h.y) * dive;
  const mapO = 1 - Math.max(0, Math.min(1, (dive - 0.55) / 0.3));
  const closeO = Math.max(0, Math.min(1, (dive - 0.5) / 0.3));
  const swarmAt = L(W12.swarm) - 14;
  const slices = Array.from({ length: 6 }, (_, i) => sp(L(W12.some) - 6 + i * 4));
  const fill = Math.min(1, sp(L(W12.sixth) - 6, "HEAVY_SLAM"));

  const cam = springTrack(frame, fps, [
    { frame: 0, value: { x: 0, y: 0, push: 0.06 } },
    { frame: L(W12.within) - 10, value: { x: 0, y: 20, push: -0.04 }, preset: "TACTILE_WEIGHT" as const },
    { frame: L(W12.each) - 10, value: { x: 30, y: 10, push: 0.02 }, preset: "TACTILE_WEIGHT" as const },
    { frame: L(W12.if) - 6, value: { x: 0, y: 0, push: 0 }, preset: "TACTILE_WEIGHT" as const },
    { frame: L(W12.some) - 10, value: END_CAM, preset: "TACTILE_WEIGHT" as const },
  ]);

  const chip = (at: number, exit: number, text: string, left: number, top: number, align: "left" | "right" | "center", bg: string, color: string, size = 44) => (
    <KineticWrapper delay={at} exitAt={exit} preset="SNAPPY_POP" style={{ left, top }} origin="50% 50%">
      <div style={{ transform: align === "left" ? "translate(0, -50%)" : align === "right" ? "translate(-100%, -50%)" : "translate(-50%, -50%)" }}>
        <Chip text={text} size={size} color={color} bg={bg} style={{ textTransform: "none" }} />
      </div>
    </KineticWrapper>
  );
  const tickEnd = { x: SUN_AT.x + Math.cos((TICK_ANG * Math.PI) / 180) * RING_R, y: SUN_AT.y + Math.sin((TICK_ANG * Math.PI) / 180) * RING_R };

  return (
    <TactileStage mode="voidNight" camera={{ ...cam, roll: 0.3 * breathe(frame, fps, 9, "s40roll") }} baseColor="#07051A" palette={{ shadow: "#0A0626", accents: ["#FF6A3A", "#2FD5C8", "#FFE36A"] }} vignette={0.5}>
      <DepthLayer depth="farSky" parallax={0.3}>
        <MapBackdrop frame={frame} o={0.4 + 0.6 * mapO} />
      </DepthLayer>
      <DepthLayer depth="subject" parallax={1}>
        {/* the map, diving into the hero star */}
        {mapO > 0.001 ? (
          <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transformOrigin: "0 0", transform: `translate(${px - h.x * S}px, ${py - h.y * S}px) scale(${S})`, opacity: mapO }}>
            <RangeRing draw={ring} radius={tick} ang={TICK_ANG} />
            <SunMark s={sun} frame={frame} />
            {DWARFS.map((d, i) => (
              <IrHalo key={`h${i}`} x={d.x} y={d.y} expect={expect[i]} ir={ir[i] * pop[i]} frame={frame} k={i} />
            ))}
            {DWARFS.map((d, i) =>
              pop[i] > 0.01 ? (
                <div key={i} style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transformOrigin: `${d.x}px ${d.y}px`, transform: `scale(${pop[i]})` }}>
                  <RedDwarf x={d.x} y={d.y} r={15} glow={0.8} id={`s40d${i}`} />
                </div>
              ) : null,
            )}
          </div>
        ) : null}
        {/* the close-up */}
        {closeO > 0.001 ? (
          <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, opacity: closeO, transformOrigin: `${CLOSE.x}px ${CLOSE.y}px`, transform: `scale(${0.6 + 0.4 * closeO})` }}>
            <RedDwarf x={CLOSE.x} y={CLOSE.y} r={CLOSE.r} glow={1} id="s40close" />
            <SixSlices on={slices} fill={fill} frame={frame} />
            <WedgeSwarm frame={frame} at={swarmAt} o={1} />
          </div>
        ) : null}
        {DWARFS.map((d, i) => (
          <ImpactBurst key={i} at={L(W12.red) - 6 + i * 4 + 6} x={d.x} y={d.y} color="#FF8A5A" dust="#FFC56A" radius={70} particles={6} flatten={1} seed={`s40p${i}`} />
        ))}
        <ImpactBurst at={L(W12.sixth) + 2} x={CLOSE.x} y={CLOSE.y - CLOSE.r - 90} color="#FFE9A6" dust="#FFC56A" radius={220} particles={10} flatten={0.6} seed="s40six" />
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        {chip(L(W12.dwarfs) - 6, L(W12.if) - 4, "7 red dwarfs", 110, 96, "left", "#E8402A", "#FFF3DE", 48)}
        {chip(L(W12.thousand) - 2, L(W12.if) - 4, "≈ 1,000 light years", tickEnd.x - 20, tickEnd.y + 52, "right", "#2FD5C8", "#07051A")}
        {chip(L(W12.glowing) + 6, L(W12.if) - 4, "expected", DWARFS[HERO].x - 70, DWARFS[HERO].y - 110, "right", "#F2EEFF", "#2A1E7A", 34)}
        {chip(L(W12.more) - 2, L(W12.if) - 4, "measured: too warm", DWARFS[HERO].x - 70, DWARFS[HERO].y + 112, "right", "#FF6A3A", "#FFF3DE", 34)}
        {chip(L(W12.sixth) - 4, P12.S40.duration + 40, "up to ~1/6 covered", 1330, 300, "left", "#FFC56A", "#2A0E1E", 52)}
      </DepthLayer>
    </TactileStage>
  );
};
