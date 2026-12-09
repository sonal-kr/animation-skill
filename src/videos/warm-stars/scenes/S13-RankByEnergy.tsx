/**
 * S13 · Rank by Energy (global 9415–10204, offset 9415)
 * voidNight snow-blue exterior → phosphor-teal control room · pull-back from a lit window → push
 * through it (through-frame) → split-flap board.
 * Opens on Part 4's last frame (frozen): her whiteboard becomes the lit window of a 1964 radio
 * observatory on a snowy night. "In 1964 · a Soviet astronomer · Nikolai Kardashev": chips over the
 * snow. "found a way to rank civilizations": the camera pushes through the window into the control room,
 * where a mechanical board reads RANK CIVILIZATIONS BY and three worlds pop onto its rows.
 * "Not by art / kindness / follower count": the word flaps to each and a red ✗ slams over it.
 * "By energy": a wool-sleeved hand slams the lever, the board flips to ENERGY ⚡, the rows take ranks
 * I · II · III with golden bars → zDive into the ⚡ tile.
 */
import React from "react";
import { Easing, Freeze, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, KineticWrapper, ImpactBurst, Glow, springAt, springTrack, breathe } from "../../../components/hybrid-kit";
import { NightSky, SnowHills, Observatory, ForePines, Snowfall, RankBoard, ControlWall, Console, LeverHand, leverKnob, OBS_WIN, BOLT_AT, type FlapEvent } from "../props/rank";
import { Chip } from "../props/space";
import { S12FromSciFi } from "./S12-FromSciFi";
import { P4, P5, W5 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Part 4's last frame: her whiteboard on screen (S12 final camera, background plane) */
const WB_SCREEN = { x: 366, y: 174, w: 881, h: 581 };
const S0 = WB_SCREEN.w / OBS_WIN.w;
const PUSH0 = Math.log(S0) / 0.9;
const camFor = (wx: number, wy: number, sx: number, sy: number, S: number) => ({ x: 960 + (wx - 960) * S - sx, y: 540 + (wy - 540) * S - sy });
const START = camFor(OBS_WIN.x + OBS_WIN.w / 2, OBS_WIN.y + OBS_WIN.h / 2, WB_SCREEN.x + WB_SCREEN.w / 2, WB_SCREEN.y + WB_SCREEN.h / 2, S0);
/** window exactly fills the frame → the interior is shown 1:1 */
const S_IN = 1920 / OBS_WIN.w;
const IN = { x: 960 + (OBS_WIN.x - 960) * S_IN, y: 540 + (OBS_WIN.y - 540) * S_IN, push: Math.log(S_IN) / 0.9 };

// interior: final push onto the ⚡ tile
const BOLT_S = 0.1;
const BOLT_SCREEN = { x: 1420, y: 330 };
const BOLT_CAM = camFor(BOLT_AT.x, BOLT_AT.y, BOLT_SCREEN.x, BOLT_SCREEN.y, Math.exp(BOLT_S * 0.9));
export const S13_BOLT_FOCUS = { x: BOLT_SCREEN.x / 1920, y: BOLT_SCREEN.y / 1080 };

const BARS: Record<string, number[]> = {
  idle: [0.42, 0.6, 0.34],
  art: [0.82, 0.3, 0.58],
  kind: [0.28, 0.9, 0.5],
  fol: [0.55, 0.18, 0.94],
  energy: [0.14, 0.48, 0.98],
};

export const S13RankByEnergy: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P5.S13.offset;
  const L = (g: number) => g - o;
  const prog = (a: number, b: number) => interpolate(frame, [a, b], [0, 1], clamp);

  // ── exterior camera: on the window (= her board) → pull back → push through the window ──
  const ext = springTrack(frame, fps, [
    { frame: 0, value: { x: START.x, y: START.y, push: PUSH0 } },
    { frame: 12, value: { x: -60, y: 40, push: 0.05 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W5.soviet), value: { x: -30, y: 30, push: 0.12 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W5.found) - 26, value: { x: IN.x, y: IN.y, push: IN.push }, preset: "TACTILE_WEIGHT" },
  ]);
  const inside = prog(L(W5.found) - 6, L(W5.found) + 14);
  const plateO = Easing.inOut(Easing.quad)(interpolate(frame, [4, 24], [1, 0], clamp));

  // ── interior: board events ───────────────────────────────────────────────────
  const tArt = L(W5.art);
  const tKind = L(W5.kindness);
  const tFol = L(W5.follower);
  const tEnergy = L(W5.energy);
  const crit: FlapEvent[] = [
    { at: L(W5.rank), text: "?" },
    { at: tArt, text: "ART" },
    { at: tKind, text: "KINDNESS" },
    { at: tFol, text: "FOLLOWERS" },
    { at: tEnergy, text: "ENERGY" },
  ];
  const icon: FlapEvent[] = [
    { at: tArt, text: "0" },
    { at: tKind, text: "1" },
    { at: tFol, text: "2" },
    { at: tEnergy + 6, text: "3" },
  ];
  const rank: FlapEvent[][] = ["I", "II", "III"].map((r) => [
    { at: L(W5.rank) + 6, text: "?" },
    { at: tEnergy + 10, text: r },
  ]);
  const barKeys = (i: number) =>
    springTrack(frame, fps, [
      { frame: 0, value: { v: 0 } },
      { frame: L(W5.civilizations) + 10 + i * 4, value: { v: BARS.idle[i] }, preset: "SNAPPY_POP" },
      { frame: tArt + 8 + i * 4, value: { v: BARS.art[i] }, preset: "SNAPPY_POP" },
      { frame: tKind + 8 + i * 4, value: { v: BARS.kind[i] }, preset: "SNAPPY_POP" },
      { frame: tFol + 8 + i * 4, value: { v: BARS.fol[i] }, preset: "SNAPPY_POP" },
      { frame: tEnergy + 12 + i * 5, value: { v: BARS.energy[i] }, preset: "HEAVY_SLAM" },
    ]).v;
  const bars = [0, 1, 2].map(barKeys);
  const worlds = [0, 1, 2].map((i) => springAt(frame, fps, "SNAPPY_POP", L(W5.civilizations) + i * 4));
  const gold = prog(tEnergy + 12, tEnergy + 24);
  const stamps = [L(W5.or1), L(W5.or2), L(W5.count) + 22];
  const ends = [tKind, tFol, tEnergy - 10];
  let stamp = 0;
  let stampIdx = 0;
  stamps.forEach((s, i) => {
    if (frame >= s && frame < ends[i] + 8) {
      stamp = springAt(frame, fps, "HEAVY_SLAM", s) * (1 - prog(ends[i], ends[i] + 6));
      stampIdx = i;
    }
  });
  const leverPull = springAt(frame, fps, "HEAVY_SLAM", tEnergy - 10);
  const knob = leverKnob(Math.min(1.05, leverPull));
  const handIn = springAt(frame, fps, "TACTILE_WEIGHT", L(W5.by) - 34);
  const handOut = springAt(frame, fps, "TACTILE_WEIGHT", tEnergy + 22);
  const handOff = 1 - Math.min(1, handIn) + Math.min(1, handOut);
  const boltGlow = Math.min(1, springAt(frame, fps, "SNAPPY_POP", tEnergy + 6)) * (0.85 + 0.15 * Math.sin(frame / 5));
  const st = frame - tEnergy;
  const shake = st > 0 ? 9 * Math.exp(-st / 7) * Math.sin(st * 1.7) : 0;

  const icam = springTrack(frame, fps, [
    { frame: 0, value: { x: 0, y: 0, push: 0 } },
    { frame: L(W5.found) + 30, value: { x: 0, y: -10, push: 0.05 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W5.not) - 6, value: { x: -30, y: -50, push: 0.11 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W5.by) - 26, value: { x: 150, y: 60, push: 0.08 }, preset: "TACTILE_WEIGHT" },
    { frame: tEnergy - 2, value: { x: BOLT_CAM.x, y: BOLT_CAM.y, push: BOLT_S }, preset: "TACTILE_WEIGHT" },
  ]);

  const interior = (
    <TactileStage mode="voidNight" camera={{ ...icam, y: icam.y + shake, roll: 0.2 * breathe(frame, fps, 7, "s13roll") * inside }} baseColor="#0B2F31" palette={{ shadow: "#06191A", accents: ["#FFC72C", "#E8323A", "#2FD5C8"] }} vignette={0.42} grain={false}>
      <DepthLayer depth="background" parallax={0.8}>
        <ControlWall frame={frame} />
        <Glow x={960} y={120} radius={260} color="#FFD58A" core="#FFF1C8" intensity={0.35} halo={2.5} />
      </DepthLayer>
      <DepthLayer depth="subject">
        <RankBoard frame={frame} crit={crit} icon={icon} rank={rank} bars={bars} gold={gold} worlds={worlds} stamp={stamp} stampIdx={stampIdx} boltGlow={boltGlow} />
        <ImpactBurst at={tEnergy + 8} x={BOLT_AT.x} y={BOLT_AT.y + 90} color="#FFC72C" radius={190} particles={14} flatten={0.55} seed="s13-energy" />
      </DepthLayer>
      <DepthLayer depth="foreground" parallax={1.15}>
        <Console frame={frame} lever={Math.min(1.05, leverPull)} />
        {handOff < 0.99 ? <LeverHand knob={knob} out={handOff} /> : null}
      </DepthLayer>
    </TactileStage>
  );

  return (
    <>
      <TactileStage mode="voidNight" camera={{ ...ext }} baseColor="#0A1430" palette={{ shadow: "#060C22", accents: ["#FFD58A", "#BFD8FF", "#E8323A"] }} vignette={0.5 * (1 - inside)} grain={0.06}>
        <DepthLayer depth="farSky" parallax={0.25}>
          <NightSky frame={frame} />
        </DepthLayer>
        <DepthLayer depth="background" parallax={0.6}>
          <SnowHills />
        </DepthLayer>
        <DepthLayer depth="subject">
          <Observatory frame={frame} winGlow={1 - inside}>
            {interior}
          </Observatory>
        </DepthLayer>
        <DepthLayer depth="foreground" parallax={1.3}>
          <div style={{ position: "absolute", inset: 0, opacity: 1 - prog(L(W5.found) - 30, L(W5.found) - 6) }}>
            <ForePines frame={frame} />
          </div>
        </DepthLayer>
        <DepthLayer depth="overlayFx" parallax={0}>
          <Snowfall frame={frame} opacity={1 - prog(L(W5.found) - 24, L(W5.found) - 4)} />
          <KineticWrapper delay={L(W5.y1964)} exitAt={L(W5.found) - 30} preset="HEAVY_SLAM" style={{ left: 120, top: 96 }} origin="0% 100%" impacts={[L(W5.y1964) + 8]}>
            <Chip text="1964" color="#0A1430" bg="#F4F8FF" size={76} />
          </KineticWrapper>
          <ImpactBurst at={L(W5.y1964) + 8} x={250} y={210} color="#F4F8FF" radius={160} particles={12} flatten={0.5} seed="s13-1964" />
          <KineticWrapper delay={L(W5.soviet)} exitAt={L(W5.found) - 26} preset="SNAPPY_POP" style={{ left: 126, top: 236 }} origin="0% 50%" from={{ x: -40, y: 0 }}>
            <Chip text="Soviet astronomer" color="#FFD58A" bg="rgba(6,12,34,0.86)" size={36} />
          </KineticWrapper>
          <KineticWrapper delay={L(W5.nikolai)} exitAt={L(W5.found) - 22} preset="SNAPPY_POP" style={{ left: 126, top: 318 }} origin="0% 50%" from={{ x: -40, y: 0 }}>
            <Chip text="Nikolai Kardashev" color="#F4F8FF" bg="rgba(6,12,34,0.86)" size={44} />
          </KineticWrapper>
        </DepthLayer>
      </TactileStage>
      {plateO > 0 ? (
        <div style={{ position: "absolute", inset: 0, opacity: plateO }}>
          <Freeze frame={P4.S12.duration - 1}>
            <S12FromSciFi />
          </Freeze>
        </div>
      ) : null}
    </>
  );
};
