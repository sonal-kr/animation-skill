/**
 * S45 · Buried in Dust (global 31272–31920, offset 31272)
 * lavaHeat · whip arrival on a whole hot-dog galaxy → push deep into its core → pull back as dust buries it → an
 * iris closes into a telescope's filter-wheel aperture (locked-off) → the wheel clacks round.
 * "Each one has a giant black hole at its center": we dive into the glowing core — a black disc with a photon ring and
 * a swirling, lensed accretion disc. "Buried in so much dust": brown dust puffs roll in from every side, swirl, and pile
 * up until the core is gone under a lumpy cocoon. "Almost invisible in normal light": a housing plate irises in around
 * the cocoon — we're looking through the VISIBLE window of a filter wheel, and it's a barely-there dark smudge.
 * "But blazing in infrared": the wheel clacks one step, the INFRARED window wipes across the aperture and the same
 * cocoon blazes white-hot in the one heat colour code; it pulses on "infrared".
 * Exit: matchMorph(aperture → the blazing galaxy) → S46.
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, KineticWrapper, springAt, springTrack, rand } from "../../../components/hybrid-kit";
import { Chip } from "../props/space";
import { ThermalDefs, HEAT_CSS, g as grey } from "../props/thermal";
import { HotDogGalaxy } from "../props/hotdogs";
import { BlackHole, DustCocoon, WheelMetal, Housing, windowAt, AP, WIN_R, WHEEL, CORE } from "../props/buried";
import { P13, W13 } from "../cues";

const o = P13.S45.offset;
const L = (g: number) => g - o;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const CAM_SETTLED = 0.3;
const AP_R = 380;

/** the aperture on screen at S45's last frames — the morph starts here */
export const S45_APERTURE_PATH = `M ${AP.x - AP_R} ${AP.y} A ${AP_R} ${AP_R} 0 1 0 ${AP.x + AP_R} ${AP.y} A ${AP_R} ${AP_R} 0 1 0 ${AP.x - AP_R} ${AP.y} Z`;

const STARS = Array.from({ length: 90 }, (_, i) => ({ x: rand(`s45x${i}`, -400, 2320), y: rand(`s45y${i}`, -300, 1380), r: rand(`s45r${i}`, 0.8, 2.2) }));

export const S45BuriedInDust: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sp = (at: number, preset: "SNAPPY_POP" | "HEAVY_SLAM" | "TACTILE_WEIGHT" | "ELASTIC_SQUASH" = "TACTILE_WEIGHT") => springAt(frame, fps, preset, at);

  const cam = springTrack(frame, fps, [
    { frame: 0, value: { x: 0, y: 0, push: -0.08 } },
    { frame: L(W13.giant) - 16, value: { x: 0, y: 0, push: 1.25 }, preset: "TACTILE_WEIGHT" as const },
    { frame: L(W13.buried) - 12, value: { x: 0, y: 0, push: CAM_SETTLED }, preset: "TACTILE_WEIGHT" as const },
  ]);
  const s = Math.exp(0.9 * CAM_SETTLED);
  const toLayer = (p: { x: number; y: number }) => ({ x: 960 + (p.x - 960) / s, y: 540 + (p.y - 540) / s });

  // dust puffs roll in one after another
  const arrive = (i: number) => sp(L(W13.buried) - 8 + i * 2.4, "TACTILE_WEIGHT");
  // the iris + filter wheel
  const iris = Math.min(1.02, sp(L(W13.almost) - 26, "HEAVY_SLAM"));
  const ap = 1500 - (1500 - AP_R) * iris;
  const visDim = interpolate(frame, [L(W13.almost) - 6, L(W13.invisible) + 12], [0, 1], clamp);
  const turn = sp(L(W13.blazing) - 10, "HEAVY_SLAM");
  const rot = -WHEEL.step * turn;
  const w0 = toLayer(windowAt(0, rot)), w1 = toLayer(windowAt(1, rot));
  const flare = Math.max(0, 1 - Math.abs(frame - (L(W13.infrared) + 6)) / 30);
  const glow = Math.min(1, 0.45 + 0.55 * flare + 0.25 * Math.sin(frame / 6) * turn);
  const coreGlow = 1 - Math.min(1, arrive(PUFF_HIDE));

  const galaxy = (heat: boolean) => (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      {heat ? (
        <>
          <defs>
            <radialGradient id="s45-gh" cx="50%" cy="50%" r="50%">
              <stop offset="0" stopColor={grey(0.55)} />
              <stop offset="0.6" stopColor={grey(0.32)} />
              <stop offset="1" stopColor={grey(0.05)} stopOpacity={0} />
            </radialGradient>
          </defs>
          <ellipse cx={CORE.x} cy={CORE.y} rx={760} ry={300} fill="url(#s45-gh)" />
        </>
      ) : (
        <HotDogGalaxy id="s45gal" x={CORE.x} y={CORE.y} r={700} frame={frame} />
      )}
    </svg>
  );

  return (
    <TactileStage mode="lavaHeat" camera={{ ...cam, roll: 0 }} baseColor="#14060A" palette={{ shadow: "#14060A", accents: ["#FF9A3A", "#FFE9A6", "#E2368F"] }} vignette={0.5}>
      <ThermalDefs id="s45heat" />
      <DepthLayer depth="background" parallax={0.25}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {STARS.map((st, i) => (
            <circle key={i} cx={st.x} cy={st.y} r={st.r} fill="#FFE2D0" opacity={0.3 + 0.25 * Math.sin(frame / 25 + i)} />
          ))}
        </svg>
      </DepthLayer>
      <DepthLayer depth="subject" parallax={1}>
        {/* colour view */}
        {galaxy(false)}
        <div style={{ position: "absolute", inset: 0, opacity: 0.35 + 0.65 * coreGlow }}>
          <BlackHole frame={frame} />
        </div>
        <DustCocoon arrive={arrive} frame={frame} mode="color" />
        {/* VISIBLE window: almost invisible */}
        {visDim > 0.01 ? (
          <div style={{ position: "absolute", inset: 0, clipPath: `circle(${WIN_R / s}px at ${w0.x}px ${w0.y}px)` }}>
            <div style={{ position: "absolute", inset: -400, background: "#07030A", opacity: 0.93 * visDim }} />
            <div style={{ position: "absolute", inset: 0, opacity: visDim }}>
              <DustCocoon arrive={() => 1} frame={frame} mode="vis" />
            </div>
          </div>
        ) : null}
        {/* INFRARED window: blazing */}
        {turn > 0.02 ? (
          <div style={{ position: "absolute", inset: 0, clipPath: `circle(${WIN_R / s}px at ${w1.x}px ${w1.y}px)` }}>
            <div style={{ position: "absolute", inset: -400, filter: "url(#s45heat)" }}>
              <div style={{ position: "absolute", inset: 0, background: grey(0.02) }} />
              <div style={{ position: "absolute", left: 400, top: 400, width: 1920, height: 1080 }}>
                {galaxy(true)}
                <DustCocoon arrive={() => 1} frame={frame} mode="heat" glow={glow} />
              </div>
            </div>
          </div>
        ) : null}
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        {turn > 0.01 && turn < 0.999 ? <WheelMetal rot={rot} ap={ap} /> : null}
        <Housing ap={ap} frame={frame} o={iris * 1.4} />
        <KineticWrapper delay={L(W13.black) - 6} exitAt={L(W13.buried) - 2} preset="HEAVY_SLAM" style={{ left: 960, top: 930 }} origin="50% 50%">
          <div style={{ transform: "translate(-50%, -50%)" }}>
            <Chip text="giant black hole" size={46} color="#1E0A0E" bg="#FFE9A6" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
        <KineticWrapper delay={L(W13.dust2) - 6} exitAt={L(W13.almost) - 22} preset="HEAVY_SLAM" style={{ left: 960, top: 930 }} origin="50% 50%">
          <div style={{ transform: "translate(-50%, -50%)" }}>
            <Chip text="buried in dust" size={46} color="#FFE9A6" bg="#5E2A1E" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
        <KineticWrapper delay={L(W13.invisible) - 6} exitAt={L(W13.blazing) - 10} preset="HEAVY_SLAM" style={{ left: 960, top: 1000 }} origin="50% 50%">
          <div style={{ transform: "translate(-50%, -50%)" }}>
            <Chip text="visible light · almost invisible" size={40} color="#D8C8C0" bg="#2A1418" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
        <KineticWrapper delay={L(W13.blazing) - 2} preset="HEAVY_SLAM" style={{ left: 960, top: 1000 }} origin="50% 50%" impacts={[L(W13.infrared) + 4]}>
          <div style={{ transform: "translate(-50%, -50%)" }}>
            <Chip text="infrared · blazing" size={44} color="#1E0A0E" bg={HEAT_CSS("90deg")} style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
      </DepthLayer>
    </TactileStage>
  );
};

/** puff index whose arrival hides the core glow (the cocoon is closed) */
const PUFF_HIDE = 36;
