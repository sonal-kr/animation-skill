/**
 * S15 · Flies Off (global 10995–11800, offset 10995)
 * lavaHeat (solar fire) · wide on the boiling Sun → ride along with its light to a speck of Earth →
 * big pull-back.
 * "Our Sun pours out": the Sun's limb fills the left of frame and light starts pouring off it in every
 * direction; "≈ 4 × 10²⁶ W" slams in. "Earth catches less than one two-billionth": the camera rides
 * with the light thousands of px to a tiny Earth — only the few lanes that meet its disc stop on it,
 * the rest stream past. "Nearly all the sunlight ever made… flies off into space": pull far back,
 * light radiating off every edge of the frame, accelerating into streaks → matchMorph(Earth speck →
 * her lab window).
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, KineticWrapper, Glow, springAt, springTrack, breathe } from "../../../components/hybrid-kit";
import { BoilingSun, SunRays, EarthLanes, SpeckEarth, PowerChip, SUN5, EARTH5 } from "../props/sunlight";
import { Chip, Starfield } from "../props/space";
import { P5, W5 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const centre = (wx: number, wy: number, push: number) => {
  const S = Math.exp(push * 0.9);
  return { x: (wx - 960) * S, y: (wy - 540) * S, push };
};
const WIDE = { x: 1500, y: 540 };
const END_PUSH = -1.02;
const END_S = Math.exp(END_PUSH * 0.9);
const circle = (x: number, y: number, r: number) => `M ${x - r} ${y} A ${r} ${r} 0 1 0 ${x + r} ${y} A ${r} ${r} 0 1 0 ${x - r} ${y} Z`;
/** Earth on screen when the scene hands over (final camera) */
export const S15_EARTH_PATH = circle(960 + (EARTH5.x - WIDE.x) * END_S, 540 + (EARTH5.y - WIDE.y) * END_S, 12);

export const S15FliesOff: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P5.S15.offset;
  const L = (g: number) => g - o;
  const prog = (a: number, b: number) => interpolate(frame, [a, b], [0, 1], clamp);

  const keys = [
    { frame: 0, value: centre(520, 540, 0) },
    { frame: L(W5.our), value: centre(430, 520, 0.1), preset: "TACTILE_WEIGHT" as const },
    { frame: L(W5.earth) - 26, value: centre(EARTH5.x - 140, 540, 1.15), preset: "TACTILE_WEIGHT" as const },
    { frame: L(W5.billionth), value: centre(EARTH5.x - 110, 540, 1.3), preset: "TACTILE_WEIGHT" as const },
    { frame: L(W5.nearly) - 8, value: centre(WIDE.x, WIDE.y, -0.95), preset: "TACTILE_WEIGHT" as const },
    { frame: L(W5.flies), value: centre(WIDE.x, WIDE.y, END_PUSH), preset: "TACTILE_WEIGHT" as const },
  ];
  const cam = springTrack(frame, fps, keys);
  const camPrev = springTrack(Math.max(0, frame - 1), fps, keys);
  const vx = cam.x - camPrev.x;
  const S = Math.exp(cam.push * 0.9);
  const toScreen = (wx: number, wy: number) => ({ x: 960 + (wx - 960) * S - cam.x, y: 540 + (wy - 540) * S - cam.y });

  // ── the light ────────────────────────────────────────────────────────────────
  const t0 = L(W5.pours) - 8;
  const fl = Math.max(0, frame - L(W5.flies));
  const d = Math.max(0, frame - t0) * 15 + 0.6 * fl * fl;
  const stretch = prog(L(W5.flies), L(W5.flies) + 30);
  const flare = Math.min(1.1, springAt(frame, fps, "HEAVY_SLAM", L(W5.pours) - 4)) * (1 - 0.5 * prog(L(W5.earth) - 20, L(W5.earth) + 20)) + 0.6 * stretch;
  const lanesO = prog(L(W5.earth) - 60, L(W5.earth) - 20) * (1 - prog(L(W5.nearly) - 8, L(W5.nearly) + 40) * 0.85);
  const ringO = prog(L(W5.nearly) + 20, L(W5.nearly) + 40);
  const earthS = toScreen(EARTH5.x, EARTH5.y);
  const streak = Math.min(1, Math.abs(vx) / 45);

  return (
    <TactileStage mode="lavaHeat" camera={{ ...cam, roll: 0.25 * breathe(frame, fps, 8, "s15roll") }} baseColor="#0A0306" palette={{ shadow: "#120408", accents: ["#FFE36A", "#FF9A2A", "#5AB8FF"] }} vignette={0.5}>
      <DepthLayer depth="farSky" parallax={0.12}>
        <Starfield count={150} seed="s15" colors={["#FFF3E6", "#FFD9B0", "#C9D8FF"]} />
      </DepthLayer>
      <DepthLayer depth="subject">
        <SunRays d={d} stretch={stretch} />
        <Glow x={SUN5.x} y={SUN5.y} radius={SUN5.r * 1.05} color="#FF9A2A" core="#FFF1C8" intensity={0.5 + 0.25 * flare} halo={2.2} />
        <BoilingSun frame={frame} flare={flare} />
        <EarthLanes d={d} o={lanesO} frame={frame} />
        <SpeckEarth frame={frame} />
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        {streak > 0.02 ? (
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
            {Array.from({ length: 22 }, (_, i) => {
              const y = (i * 173 + 41) % 1080;
              const x = 1920 - (((i * 389 + frame * 70) % 2400) - 200);
              return <rect key={i} x={x} y={y} width={160 + (i % 3) * 90} height={4} rx={2} fill="#FFE9C2" opacity={0.28 * streak} />;
            })}
          </svg>
        ) : null}
        {ringO > 0.01 ? (
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
            <circle cx={earthS.x} cy={earthS.y} r={34 + 3 * Math.sin(frame / 6)} fill="none" stroke="#5AB8FF" strokeWidth={4} strokeDasharray="10 8" opacity={ringO} transform={`rotate(${frame} ${earthS.x} ${earthS.y})`} />
          </svg>
        ) : null}
        <KineticWrapper delay={L(W5.nearly) + 22} exitAt={P5.S15.duration - 40} preset="SNAPPY_POP" style={{ left: earthS.x - 70, top: earthS.y + 50 }} origin="50% 0%" from={{ x: 0, y: -20 }}>
          <Chip text="Earth" color="#06123A" bg="#BFE6FF" size={30} />
        </KineticWrapper>
        <KineticWrapper delay={L(W5.watts400) - 2} exitAt={L(W5.earth) - 34} preset="HEAVY_SLAM" style={{ left: 760, top: 110 }} origin="0% 100%" impacts={[L(W5.watts400) + 6]}>
          <PowerChip size={78} />
        </KineticWrapper>
        <KineticWrapper delay={L(W5.catches)} exitAt={L(W5.nearly) - 14} preset="SNAPPY_POP" style={{ left: 200, top: 700 }} origin="0% 50%" from={{ x: -40, y: 0 }}>
          <Chip text="Earth catches" color="#BFE6FF" bg="rgba(6,18,58,0.88)" size={34} />
        </KineticWrapper>
        <KineticWrapper delay={L(W5.billionth) - 4} exitAt={L(W5.nearly) - 10} preset="HEAVY_SLAM" style={{ left: 200, top: 790 }} origin="0% 50%" from={{ x: -40, y: 0 }}>
          <Chip text="< 1 / 2,000,000,000" color="#2A0A10" bg="#FFE36A" size={56} />
        </KineticWrapper>
        <KineticWrapper delay={L(W5.flies) - 4} exitAt={P5.S15.duration - 34} preset="HEAVY_SLAM" style={{ left: 1060, top: 840 }} origin="50% 50%">
          <Chip text="99.99999995% → into space" color="#FFF6D0" bg="rgba(42,10,16,0.9)" size={36} />
        </KineticWrapper>
      </DepthLayer>
    </TactileStage>
  );
};
