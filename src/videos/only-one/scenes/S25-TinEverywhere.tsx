/**
 * S25 · Tin Everywhere (global 15285–16030, offset 15285) — real machine, cutaway (look-sheet frame 3).
 * The matchMorph lands on the star at 2.4× inside the source chamber (S15/S16's framing). "There's a messier problem
 * too": each flash throws tin specks; the first ones splat onto the collector and stay. "50,000 tiny explosions a
 * second spray tin everywhere": the bursts come thick and fast, specks hit the collector, the walls, the floor; the
 * camera eases back so the chamber fills up. "Left alone, it would coat every mirror in the machine within hours":
 * full cutaway, a time-lapse pill counts hours, a grey tin film creeps down the light path (collector first, then
 * mirror after mirror) and the beam dies part by part; "hours": a red ✕ "blind". Whip (right) to S26.
 */
import React, { useMemo } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, springAt, springTrack, rgba } from "../../../components/hybrid-kit";
import { FocusLayer, Pill, camPoint } from "../props/camera";
import { Grade, Motes, SVG, Flare } from "../props/cine";
import { LightPath, CutShell, PLASMA } from "../props/cutaway";
import { Nope } from "../props/absorb";
import { TinSpray, bursts } from "../props/tinclean";
import { P7, W7 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** the star as S25 opens (the matchMorph lands here): PLASMA carried to centre at 2.4× */
export const S25_STAR_PATH = (() => {
  const n = 64, r = 106;
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    return `${i ? "L" : "M"} ${(960 + Math.cos(a) * r).toFixed(1)} ${(540 + Math.sin(a) * r).toFixed(1)}`;
  }).join(" ") + " Z";
})();

export const S25TinEverywhere: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P7.S25.offset;
  const L = (g: number) => g - o;
  const t = frame;

  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 2.4, c: 1 } },
    { frame: L(W7.theres) - 10, value: { z: 2.05, c: 1 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W7.n50000) - 10, value: { z: 1.7, c: 0.85 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W7.left) - 6, value: { z: 1.0, c: 0 }, preset: "TACTILE_WEIGHT" },
  ]);
  const focus = PLASMA;

  const list = useMemo(() => [...bursts(40, L(W7.n50000) - 6, 5, 3), ...bursts(L(W7.n50000) - 6, L(W7.left), 3, 6), ...bursts(L(W7.left), P7.S25.duration, 3, 4)], []);
  const lastBurst = list.filter((b) => b.f <= frame).pop();
  const since = lastBurst ? frame - lastBurst.f : 99;
  const flash = Math.exp(-since / 2.2);

  // time-lapse: the tin film creeps down the light path
  const tin = interpolate(frame, [L(W7.coat) - 12, L(W7.hours) + 18], [0, 1], clamp);
  const hours = Math.min(4, Math.floor(interpolate(frame, [L(W7.coat) - 12, L(W7.hours) + 18], [0, 4.99], clamp)));
  const blind = springAt(frame, fps, "SNAPPY_POP", L(W7.hours) + 8);
  const dim = 1 - 0.45 * tin;

  return (
    <TactileStage mode="magentaPlasma" baseColor="#0A0820" palette={{ shadow: "#05040F", accents: ["#B46BFF", "#E8EAF2", "#FF2A3A"] }} vignette={0.5} grain={0.05}>
      <DepthLayer depth="subject">
        <FocusLayer zoom={cam.z} focus={focus} carry={cam.c} p={1}>
          <AbsoluteFill style={{ background: "#120E2C" }} />
          <CutShell />
          <LightPath t={t} tin={tin} beam={dim} />
          {/* each burst flashes the chamber */}
          <svg width={1920} height={1080} style={SVG}>
            <circle cx={PLASMA.x} cy={PLASMA.y} r={60 + 50 * flash} fill="#E9C4FF" opacity={0.35 * flash} style={{ filter: "blur(14px)", mixBlendMode: "screen" }} />
            <rect x={114} y={150} width={470} height={850} fill="#6E6C78" opacity={0.18 * tin} />
          </svg>
          <TinSpray frame={frame} list={list} mode="stick" seed="s25" />
          <svg width={1920} height={1080} style={SVG}>
            <Nope x={1080} y={560} p={blind} text="blind" size={72} />
          </svg>
          <Motes seed="s25" n={30} color="#C9A8FF" t={t} area={{ x: 120, y: 160, w: 1680, h: 840 }} size={2} opacity={0.25} />
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="foreground">
        <Flare x={camPoint(PLASMA, cam.z, focus, cam.c).x} y={camPoint(PLASMA, cam.z, focus, cam.c).y} color="#B46BFF" size={0.5 + 0.3 * flash} streak={420} opacity={0.25 * cam.c} ghosts={false} />
        <Pill frame={frame} fps={fps} at={L(W7.n50000) - 4} out={L(W7.left) - 14} x={960} y={86} color="#E9C4FF" size={42}>
          50,000 bursts a second
        </Pill>
        <Pill frame={frame} fps={fps} at={L(W7.coat) - 14} x={960} y={86} color="#FFD27A" bg="rgba(30,20,6,0.82)" size={42} mono>
          {`TIME-LAPSE ▶▶ ${hours} h`}
        </Pill>
        <AbsoluteFill style={{ background: rgba("#1A1A22", 0.25 * tin), mixBlendMode: "multiply", pointerEvents: "none" }} />
        <Grade shadows="#0A0418" highlights="#F2E6FF" strength={0.3} />
      </DepthLayer>
    </TactileStage>
  );
};
