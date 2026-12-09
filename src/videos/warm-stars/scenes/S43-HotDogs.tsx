/**
 * S43 · Hot Dogs (global 30672–30940, offset 30672)
 * voidNight · a forward fly-through of a 3D field of galaxies (perspective sprites) that decelerates onto one hero galaxy.
 * The zDive out of candidate G opens into deep space: "the universe is full of galaxies" — the field thickens as we
 * fly; among the ordinary blue spirals are long, glowing, edge-on galaxies with a dark dust lane through the middle
 * (a sausage in a bun). "called hot dogs" — each of them gets a HOT DOG catalogue tag, the hero's last and biggest.
 * The camera settles with the hero galaxy filling the centre, horizontal.
 * Exit: matchMorph(hero galaxy → the hot dog in her hand) → S44.
 */
import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, KineticWrapper, springAt, rand, breathe } from "../../../components/hybrid-kit";
import { Galaxy } from "../props/wise";
import { HotDogGalaxy, HotDogTag, galaxyPath } from "../props/hotdogs";
import { P13, W13 } from "../cues";

const o = P13.S43.offset;
const L = (g: number) => g - o;
const F = 900;
const HERO = { X: 0, Y: 0, Z: 3000, r: 150 };
const D_END = (HERO.r * F) / 300; // hero half-length = 300 px at the end
const CAM_END = HERO.Z - D_END;
const ARRIVE = P13.S43.duration - P13.S43.out - 4;

/** the hero galaxy on screen when the morph starts */
export const S43_GALAXY_PATH = galaxyPath(960, 540, 300);

type Gal = { X: number; Y: number; Z: number; r: number; rot: number; tilt: number; kind: number; hue: number; dog: boolean; late: boolean };
const FIELD: Gal[] = Array.from({ length: 120 }, (_, i) => {
  const dog = i % 6 === 0;
  const Z = rand(`s43z${i}`, 300, 7200);
  // keep the flight corridor (and the hero) clear near the end
  let X = rand(`s43x${i}`, -2400, 2400), Y = rand(`s43y${i}`, -1400, 1400);
  if (Math.abs(X) < 420 && Math.abs(Y) < 260) X += X < 0 ? -520 : 520;
  return { X, Y, Z, r: rand(`s43r${i}`, 50, dog ? 150 : 120), rot: dog ? rand(`s43ro${i}`, -30, 30) : rand(`s43ro${i}`, 0, 360), tilt: rand(`s43t${i}`, 0.35, 1), kind: rand(`s43k${i}`) < 0.6 ? 0 : 1, hue: rand(`s43h${i}`), dog, late: rand(`s43l${i}`) < 0.45 };
});
const DOGS_AROUND: Gal[] = [
  { X: -620, Y: -300, Z: 3500, r: 130, rot: 18, tilt: 1, kind: 0, hue: 0, dog: true, late: false },
  { X: 700, Y: 260, Z: 3700, r: 120, rot: -22, tilt: 1, kind: 0, hue: 0, dog: true, late: false },
  { X: 900, Y: -420, Z: 4600, r: 140, rot: 8, tilt: 1, kind: 0, hue: 0, dog: true, late: false },
  { X: -760, Y: 330, Z: 4300, r: 140, rot: -10, tilt: 1, kind: 0, hue: 0, dog: true, late: false },
  { X: -60, Y: 700, Z: 5200, r: 150, rot: 26, tilt: 1, kind: 0, hue: 0, dog: true, late: false },
  { X: 1500, Y: -120, Z: 5600, r: 160, rot: -30, tilt: 1, kind: 0, hue: 0, dog: true, late: false },
  { X: -1250, Y: -60, Z: 5400, r: 150, rot: 12, tilt: 1, kind: 0, hue: 0, dog: true, late: false },
];
const STARS = Array.from({ length: 140 }, (_, i) => ({ x: rand(`s43sx${i}`, 0, 1920), y: rand(`s43sy${i}`, 0, 1080), r: rand(`s43sr${i}`, 0.8, 2.4) }));

export const S43HotDogs: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // the flight: fast through the field, decelerating onto the hero
  const camZ = interpolate(frame, [0, ARRIVE], [-400, CAM_END], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.3, 0.1, 0.25, 1) });
  const full = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W13.full) - 10));
  const sway = breathe(frame, fps, 6, "s43") * (1 - frame / ARRIVE > 0 ? 1 - frame / ARRIVE : 0);

  const proj = (g: Gal) => {
    const dz = g.Z - camZ;
    if (dz < 40) return null;
    const s = F / dz;
    const fade = Math.min(1, (7600 - dz) / 1400) * Math.min(1, (dz - 40) / 160);
    return { x: 960 + (g.X + sway * 30) * s, y: 540 + g.Y * s, r: g.r * s, o: Math.max(0, fade) * (g.late ? full : 1) };
  };
  const all = [...FIELD, ...DOGS_AROUND].map((g) => ({ g, p: proj(g) })).filter((e) => e.p && e.p.o > 0.01 && e.p.r > 0.6 && e.p.x > -600 && e.p.x < 2520 && e.p.y > -500 && e.p.y < 1580);
  all.sort((a, b) => b.g.Z - a.g.Z);
  const hero = proj({ ...HERO, rot: 0, tilt: 1, kind: 0, hue: 0, dog: true, late: false })!;

  // tags on the hot dogs still in view when the narrator says it (smallest/farthest first, the hero last)
  const tagAt = (k: number) => L(W13.hot) - 8 + k * 4;

  return (
    <TactileStage mode="voidNight" camera={{ x: 0, y: 0, push: 0, roll: 0.6 * Math.sin(frame / 50) * (1 - Math.min(1, frame / ARRIVE)) }} baseColor="#05040F" palette={{ shadow: "#0A0626", accents: ["#FF9A3A", "#9FD8FF", "#FFE9A6"] }} vignette={0.5}>
      <DepthLayer depth="background" parallax={0.2}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          {STARS.map((s, i) => (
            <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#E4DEFF" opacity={0.35 + 0.3 * Math.sin(frame / 20 + i)} />
          ))}
        </svg>
      </DepthLayer>
      <DepthLayer depth="subject" parallax={1}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {all.map(({ g, p }, i) =>
            g.dog ? (
              <HotDogGalaxy key={`d${i}`} id={`s43d${i}`} x={p!.x} y={p!.y} r={p!.r} rot={g.rot} o={p!.o} frame={frame} />
            ) : (
              <Galaxy key={`g${i}`} x={p!.x} y={p!.y} r={p!.r * 0.8} rot={g.rot + frame * 0.05} tilt={g.tilt} kind={g.kind} hue={g.hue} o={p!.o * 0.9} />
            ),
          )}
          <HotDogGalaxy id="s43hero" x={hero.x} y={hero.y} r={hero.r} rot={0} o={hero.o} frame={frame} />
        </svg>
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        {DOGS_AROUND.slice(0, 6).map((g, k) => {
          const p = proj(g);
          if (!p || frame < tagAt(k)) return null;
          return (
            <KineticWrapper key={k} delay={tagAt(k)} preset="HEAVY_SLAM" style={{ left: p.x, top: p.y - p.r * 0.45 - 34 }} origin="50% 100%" from={{ x: 0, y: -30 }} ambient={false}>
              <div style={{ transform: "translate(-50%, -100%)" }}>
                <HotDogTag size={Math.max(20, Math.min(34, p.r * 0.2))} />
              </div>
            </KineticWrapper>
          );
        })}
        {frame >= tagAt(6) ? (
          <KineticWrapper delay={tagAt(6)} preset="HEAVY_SLAM" style={{ left: hero.x, top: hero.y - hero.r * 0.5 - 70 }} origin="50% 100%" from={{ x: 0, y: -40 }} impacts={[tagAt(6) + 10]}>
            <div style={{ transform: "translate(-50%, -100%)" }}>
              <HotDogTag size={52} />
            </div>
          </KineticWrapper>
        ) : null}
      </DepthLayer>
    </TactileStage>
  );
};
