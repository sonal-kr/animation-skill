/**
 * S09 · The Bigger It Glows (global 6384–6989, offset 6384)
 * voidNight + the heat code · rising pull-out → split-plane under a sliding infrared lens.
 * Opens on her room's round window (morphed from her warm head); the camera pushes through it over the city
 * in heat, the city grows (time-lapse) and glows hotter, then pulls out to Earth's night side glowing.
 * "Not in light you can see": the IR lens slides off (split, then all ordinary). "In infrared": it slides back,
 * the spectrum marker moves past red into INFRARED. "Heat light": one warm pulse; hold for Part 4.
 */
import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, KineticWrapper, springAt, springTrack, breathe } from "../../../components/hybrid-kit";
import { ThermalDefs, PovRoom, HeatCity, EarthHeat, EarthNormal, SpectrumStrip, LensEdge, POV, HEAT_STOPS } from "../props/thermal";
import { Starfield, Chip } from "../props/space";
import { P3, W3 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const FILTER = "s09-heat";
/** the window as the scene opens (morph target) */
export const S09_WIN = { x: 960, y: 520, r: 300 };
const WIN_K = S09_WIN.r / POV.window.r;
const circle = (x: number, y: number, r: number) => `M ${x - r} ${y} A ${r} ${r} 0 1 0 ${x + r} ${y} A ${r} ${r} 0 1 0 ${x - r} ${y} Z`;
export const S09_WINDOW_PATH = circle(S09_WIN.x, S09_WIN.y, S09_WIN.r);
const CITY_ON_EARTH = { x: 870, y: 360 };
const ALL_WARM = { printer: 0.6, city: 1, dog: 0.6, laptop: 0.5, phone: 0.4, cable: 0.1 };

export const S09TheBiggerItGlows: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P3.S09.offset;
  const L = (gf: number) => gf - o;

  // ── A. push through the window ───────────────────────────────────────────────
  const push = Easing.in(Easing.cubic)(interpolate(frame, [L(W3.civilization) - 6, L(W3.different) - 10], [0, 1], clamp));
  const winScale = WIN_K * (1 + 9 * push);
  const roomO = interpolate(push, [0.55, 0.85], [1, 0], clamp);

  // ── B. over the city: rise, grow, glow ───────────────────────────────────────
  const cityIn = interpolate(push, [0.35, 0.8], [0, 1], clamp);
  const rise = Easing.inOut(Easing.cubic)(interpolate(frame, [L(W3.different) - 10, L(W3.more)], [0, 1], clamp));
  const grow = Easing.out(Easing.cubic)(interpolate(frame, [L(W3.bigger) - 4, L(W3.more) + 6], [0, 1], clamp));
  const cityGlow = interpolate(frame, [L(W3.civilization), L(W3.bigger), L(W3.more) + 6], [0.45, 0.6, 1], clamp);

  // ── C. pull out to Earth ─────────────────────────────────────────────────────
  const out = Easing.inOut(Easing.cubic)(interpolate(frame, [L(W3.more) - 8, L(W3.notIn) - 12], [0, 1], clamp));
  const cityScale = lerp(1.5 - 0.5 * rise, 0.04, Math.pow(out, 0.6));
  const cityO = cityIn * interpolate(out, [0.25, 0.55], [1, 0], clamp);
  const earthK = lerp(9, 1, out);
  const earthO = interpolate(out, [0.12, 0.4], [0, 1], clamp);
  const earthGlow = interpolate(frame, [L(W3.more) - 8, L(W3.glowsEnd) + 10], [0.35, 1], clamp);
  const pulse = interpolate(frame, [L(W3.heatLight), L(W3.heatLight) + 14, L(W3.heatLight) + 60], [0, 1, 0.25], clamp);
  const hold = interpolate(frame, [L(W3.notIn), P3.S09.duration], [0, 1], clamp);

  // ── D. the infrared lens + spectrum ──────────────────────────────────────────
  const lens = springTrack(frame, fps, [
    { frame: 0, value: { x: -140 } },
    { frame: L(W3.notIn) + 2, value: { x: 960 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W3.see) - 4, value: { x: 2080 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W3.infrared) - 8, value: { x: -140 }, preset: "TACTILE_WEIGHT" },
  ]).x;
  const strip = springAt(frame, fps, "HEAVY_SLAM", L(W3.notIn) - 4);
  const marker = springTrack(frame, fps, [
    { frame: 0, value: { m: 0.36 } },
    { frame: L(W3.infrared) - 4, value: { m: 0.864 }, preset: "TACTILE_WEIGHT" },
  ]).m;
  const ir = springAt(frame, fps, "SNAPPY_POP", L(W3.infrared) + 4);

  const earthT = `scale(${earthK * (1 + 0.035 * hold)})`;
  const sway = { x: 6 * breathe(frame, fps, 5, "s09x"), y: 4 * breathe(frame, fps, 4, "s09y") };

  return (
    <TactileStage mode="voidNight" camera={{ x: sway.x, y: sway.y, push: 0 }} baseColor={HEAT_STOPS[0]} palette={{ shadow: "#08031C", accents: ["#FF9A3A", "#AE2A8E", "#8FD3FF"] }} vignette={0.5}>
      <ThermalDefs id={FILTER} />
      {/* the eye's view (only seen where the lens is pulled away) */}
      <DepthLayer depth="farSky" parallax={0.3}>
        <div style={{ position: "absolute", inset: 0, background: "#05040F" }} />
        <Starfield count={160} seed="s09" opacity={1} colors={["#FFFDF6", "#E4DEFF", "#BDEFE6"]} />
      </DepthLayer>
      <DepthLayer depth="subject" parallax={1}>
        <div style={{ position: "absolute", inset: 0, transform: `scale(${1 + 0.035 * hold})`, transformOrigin: "960px 470px" }}>
          <EarthNormal />
        </div>
      </DepthLayer>

      {/* everything seen in heat, clipped by the lens */}
      <DepthLayer depth="subject" parallax={1} style={{ filter: `url(#${FILTER})`, clipPath: `inset(0 0 0 ${Math.max(0, lens)}px)` }}>
        <div style={{ position: "absolute", inset: 0, background: "#080808" }} />
        {earthO > 0 ? (
          <div style={{ position: "absolute", inset: 0, opacity: earthO, transform: earthT, transformOrigin: `${CITY_ON_EARTH.x}px ${CITY_ON_EARTH.y}px` }}>
            <EarthHeat glow={earthGlow} pulse={pulse} />
          </div>
        ) : null}
        {cityO > 0 ? (
          <div style={{ position: "absolute", inset: 0, opacity: cityO, transform: `translateY(${(rise * 90 - 60) * (1 - out)}px) scale(${cityScale})`, transformOrigin: `${lerp(960, CITY_ON_EARTH.x, out)}px ${lerp(980, CITY_ON_EARTH.y, out)}px` }}>
            <HeatCity frame={frame} grow={grow} glow={cityGlow} />
          </div>
        ) : null}
        {roomO > 0 ? (
          <div style={{ position: "absolute", inset: 0, opacity: roomO, transform: `translate(${S09_WIN.x - POV.window.x}px, ${S09_WIN.y - POV.window.y}px) scale(${winScale})`, transformOrigin: `${POV.window.x}px ${POV.window.y}px` }}>
            <PovRoom frame={frame} heat={ALL_WARM} ripple={0} bead={0} wisp={0} />
          </div>
        ) : null}
      </DepthLayer>

      <DepthLayer depth="overlayFx" parallax={0}>
        {lens > -60 && lens < 1990 ? <LensEdge x={lens} /> : null}
        {strip > 0.001 ? (
          <div style={{ position: "absolute", inset: 0, transform: `translateY(${(1 - Math.min(1, strip)) * 180}px)`, opacity: Math.min(1, strip * 2) }}>
            <SpectrumStrip marker={marker} ir={ir} pulse={pulse} />
          </div>
        ) : null}
        <KineticWrapper delay={L(W3.notIn) + 6} exitAt={L(W3.infrared) - 8} preset="SNAPPY_POP" style={{ left: 600, top: 846 }} origin="50% 100%">
          <Chip text="Light you can see" color="#F2EEFF" bg="rgba(12,10,42,0.85)" size={30} />
        </KineticWrapper>
        <KineticWrapper delay={L(W3.infrared) + 2} preset="HEAVY_SLAM" style={{ left: 1262, top: 846 }} origin="50% 100%" emphasizeAt={[L(W3.heatLight)]}>
          <Chip text="Infrared" color="#FFC75A" bg="rgba(12,10,42,0.9)" size={34} />
        </KineticWrapper>
        <KineticWrapper delay={L(W3.heatLight) + 2} preset="SNAPPY_POP" style={{ left: 1290, top: 1010 }} origin="50% 0%">
          <Chip text="= heat light" color="#FF9A3A" bg="rgba(12,10,42,0.9)" size={26} />
        </KineticWrapper>
      </DepthLayer>
    </TactileStage>
  );
};
