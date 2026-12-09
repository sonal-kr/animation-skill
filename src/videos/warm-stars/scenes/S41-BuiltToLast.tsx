/**
 * S41 · Built to Last (global 28984–29864, offset 28984)
 * magentaPlasma · front-on shelf → pull-out up a row of rising candles → push onto one flame.
 * The morph out of S40's covered star lands as a big red marble. "Red dwarfs make sense": it settles, glowing.
 * "The most common stars in our galaxy": it drops onto a shelf as a spiral galaxy blooms behind, three dots in four red.
 * "About three out of every four": two more red marbles and one yellow Sun-like marble slam onto the shelf beside it.
 * "And they can burn for trillions of years": every marble rides up on its own candle — the yellow one stops short,
 * burns down and gutters out ("~10 billion years"), the red ones keep climbing far out of the old frame as the camera
 * pulls out ("trillions of years"). "If you wanted a home that lasts": the camera rises to the first red flame, which
 * swells into a red dwarf, and a little domed planet with a lit window swings into orbit. "You'd pick a red dwarf":
 * a gold ring snaps round it.
 * Exit: whip(right) → S42 (the team's lab).
 */
import React from "react";
import { interpolate, Easing, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, KineticWrapper, ImpactBurst, springAt, springTrack, breathe } from "../../../components/hybrid-kit";
import { Chip } from "../props/space";
import { ROW_Y, SLOTS, KIND, MARBLE_R, RED_TALL, YELLOW_TALL, RedGalaxy, Marble, WaxColumn, FlameTongue, Smoke, homePos, HomePlanet } from "../props/candles";
import { P12, W12 } from "../cues";

const o = P12.S41.offset;
const L = (g: number) => g - o;
const C = (p: number, wx: number, wy: number) => {
  const s = Math.exp(0.9 * p);
  return { x: s * (wx - 960), y: s * (wy - 540), push: p };
};
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const SHELF = ROW_Y + MARBLE_R;
const SVG: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };

export const S41BuiltToLast: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sp = (at: number, preset: "SNAPPY_POP" | "HEAVY_SLAM" | "TACTILE_WEIGHT" | "ELASTIC_SQUASH" = "SNAPPY_POP") => springAt(frame, fps, preset, at);

  // hero marble: big at the centre (the morph lands here) → onto the shelf
  const settle = Math.min(1, sp(L(W12.most) - 14, "TACTILE_WEIGHT"));
  const galaxyO = Math.min(1, sp(L(W12.most) - 10, "TACTILE_WEIGHT")) * (1 - 0.6 * Math.min(1, sp(L(W12.three) - 8, "TACTILE_WEIGHT")));
  const twinkle = Math.min(1, sp(L(W12.galaxy) - 8)) * (1 - Math.min(1, sp(L(W12.galaxyEnd) + 10, "TACTILE_WEIGHT")));
  const drop = [1, 2, 3].map((k) => sp(L(W12.three) - 10 + (k - 1) * 5, "HEAVY_SLAM"));
  const shelfIn = Math.min(1, sp(L(W12.most) - 4, "HEAVY_SLAM"));

  // candles
  const t0 = L(W12.burn) - 14;
  const redH = RED_TALL * interpolate(frame, [t0, t0 + 110], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const yRise = YELLOW_TALL * Math.min(1, sp(t0, "TACTILE_WEIGHT"));
  const yBurn = interpolate(frame, [L(W12.trillions), L(W12.yearsEnd2)], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const yellowH = Math.max(0, yRise - (YELLOW_TALL - 40) * yBurn);
  const out = L(W12.yearsEnd2) + 2;
  const flames = Math.min(1, sp(t0 + 6));

  // home phase
  const home = Math.min(1, sp(L(W12.home) - 22, "TACTILE_WEIGHT"));
  const planetIn = Math.min(1.08, sp(L(W12.home) - 6, "HEAVY_SLAM"));
  const ring = Math.min(1.08, sp(L(W12.pick) - 6, "HEAVY_SLAM"));

  const heights = KIND.map((k) => (k === "red" ? redH : yellowH));
  const marbleAt = (i: number) => {
    const y = SHELF - heights[i] - MARBLE_R - 14 * Math.min(1, flames);
    if (i === 0) {
      return { x: 960 + (SLOTS[0] - 960) * settle, y: 540 + (y - 540) * settle, r: 189 + (MARBLE_R - 189) * settle + 46 * home };
    }
    const d = drop[i - 1];
    return { x: SLOTS[i], y: y - (1 - Math.min(1, d)) * 700, r: MARBLE_R };
  };
  const hero = marbleAt(0);

  const cam = springTrack(frame, fps, [
    { frame: 0, value: { x: 0, y: 0, push: 0 } },
    { frame: L(W12.most) - 14, value: C(-0.12, 960, 600), preset: "TACTILE_WEIGHT" as const },
    { frame: t0 + 6, value: C(-0.78, 960, 120), preset: "TACTILE_WEIGHT" as const },
    { frame: L(W12.home) - 24, value: C(0.1, SLOTS[0] + 120, SHELF - RED_TALL - MARBLE_R - 14), preset: "TACTILE_WEIGHT" as const },
  ]);

  const orbitAng = -1.2 + (frame - L(W12.home)) * 0.028;
  const hp = homePos(hero.x, hero.y, 250, orbitAng);
  const planetX = hp.x + (1 - Math.min(1, planetIn)) * 700;
  const planet = planetIn > 0.01 ? <HomePlanet x={planetX} y={hp.y} r={30 * Math.min(1.08, planetIn)} light={hero} frame={frame} /> : null;

  return (
    <TactileStage mode="magentaPlasma" camera={{ ...cam, roll: 0.3 * breathe(frame, fps, 8, "s41roll") }} baseColor="#1A0630" palette={{ shadow: "#12041E", accents: ["#FF5A4A", "#FFE36A", "#E2368F"] }} vignette={0.5}>
      <DepthLayer depth="background" parallax={0.45}>
        <RedGalaxy frame={frame} o={galaxyO} twinkle={twinkle} />
      </DepthLayer>
      <DepthLayer depth="subject" parallax={1}>
        {/* the far back of the orbit goes behind the star */}
        {!hp.front ? planet : null}
        {/* candle columns */}
        {KIND.map((k, i) => (i === 0 || drop[i - 1] > 0.98 ? <WaxColumn key={`w${i}`} x={SLOTS[i]} top={SHELF - heights[i]} h={heights[i]} kind={k} k={i} /> : null))}
        {/* shelf */}
        <svg width={1920} height={1080} style={{ ...SVG, opacity: shelfIn }}>
          <rect x={-1400} y={SHELF} width={4720} height={1400} fill="#1E0838" />
          <rect x={260} y={SHELF} width={1400} height={44} rx={22} fill="#7A2A8A" />
          <rect x={260} y={SHELF} width={1400} height={12} rx={6} fill="#C86AD8" opacity={0.7} />
          {SLOTS.map((x) => (
            <ellipse key={x} cx={x} cy={SHELF + 4} rx={70} ry={10} fill="#12041E" opacity={0.5} />
          ))}
        </svg>
        {/* flames + marbles */}
        {KIND.map((k, i) => {
          if (i > 0 && drop[i - 1] <= 0.01) return null;
          const m = i === 0 ? hero : marbleAt(i);
          const lit = k === "yellow" ? (frame < out ? flames : 0) : flames * (i === 0 ? 1 - home : 1);
          const dim = i > 0 ? 1 - 0.65 * home : 1;
          const gone = k === "yellow" ? interpolate(frame, [out - 4, out + 10], [1, 0.25], clamp) : 1;
          return (
            <div key={`m${i}`} style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, opacity: dim * gone }}>
              <FlameTongue x={m.x} y={m.y} r={m.r} kind={k} frame={frame} k={i} o={lit} />
              <Marble x={m.x} y={m.y} r={m.r} kind={k} frame={frame} k={i} glow={k === "yellow" ? gone : 1 + home} />
            </div>
          );
        })}
        <Smoke x={SLOTS[3]} y={SHELF - yellowH - 30} t={(frame - out) / 70} />
        {hp.front ? planet : null}
        {/* "you'd pick a red dwarf" */}
        {ring > 0.01 ? (
          <svg width={1920} height={1080} style={SVG}>
            <circle cx={hero.x} cy={hero.y} r={(hero.r + 70) * ring} fill="none" stroke="#FFE36A" strokeWidth={10} strokeLinecap="round" strokeDasharray="40 22" transform={`rotate(${frame * 0.6} ${hero.x} ${hero.y})`} opacity={Math.min(1, ring)} />
          </svg>
        ) : null}
        {drop.map((_, k) => (
          <ImpactBurst key={k} at={L(W12.three) - 10 + k * 5 + 10} x={SLOTS[k + 1]} y={SHELF} color="#FFC56A" dust="#E2368F" radius={150} particles={8} flatten={0.3} seed={`s41d${k}`} />
        ))}
        <ImpactBurst at={L(W12.pick) + 2} x={hero.x} y={hero.y} color="#FFE36A" dust="#FF8A3A" radius={260} particles={12} flatten={1} seed="s41pick" />
        {/* world-pinned labels on the candles */}
        <KineticWrapper delay={L(W12.burn) + 4} exitAt={L(W12.home) - 26} preset="SNAPPY_POP" style={{ left: SLOTS[3] + 90, top: SHELF - 330 }} origin="0% 50%" from={{ x: -24, y: 0 }}>
          <div style={{ transform: "translate(0, -50%)" }}>
            <Chip text="Sun-like: ~10 billion years" size={58} color="#2A0E1E" bg="#FFE36A" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
        <KineticWrapper delay={L(W12.trillions) - 4} exitAt={L(W12.home) - 26} preset="HEAVY_SLAM" style={{ left: SLOTS[2] + 110, top: SHELF - RED_TALL - 80 }} origin="0% 50%" from={{ x: -24, y: 0 }}>
          <div style={{ transform: "translate(0, -50%)" }}>
            <Chip text="red dwarfs: trillions of years" size={76} color="#FFF3DE" bg="#E8402A" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        <KineticWrapper delay={L(W12.three) - 4} exitAt={L(W12.burn) - 16} preset="HEAVY_SLAM" style={{ left: 960, top: 140 }} origin="50% 50%">
          <div style={{ transform: "translate(-50%, -50%)" }}>
            <Chip text="3 out of every 4 stars" size={56} color="#FFF3DE" bg="#E8402A" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
        <KineticWrapper delay={L(W12.home) - 4} preset="SNAPPY_POP" style={{ left: 1260, top: 250 }} origin="0% 50%" from={{ x: -24, y: 0 }}>
          <div style={{ transform: "translate(0, -50%)" }}>
            <Chip text="a home that lasts" size={50} color="#2A0E1E" bg="#B3A4F5" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
        <KineticWrapper delay={L(W12.pick) - 4} preset="HEAVY_SLAM" style={{ left: 1260, top: 340 }} origin="0% 50%" from={{ x: -24, y: 0 }}>
          <div style={{ transform: "translate(0, -50%)" }}>
            <Chip text="✓ pick a red dwarf" size={50} color="#2A0E1E" bg="#FFE36A" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
      </DepthLayer>
    </TactileStage>
  );
};
