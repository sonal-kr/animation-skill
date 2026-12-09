/**
 * Part 10 opens on S30's last frame (the IRAS all-sky map) — S30 keeps running as the "tail".
 * S30 tail (global 22176–22286): "Years later": a "years later" chip; the camera leans into one bright source dot
 * on the map. Exit: zDive(that dot) — into its sources.
 *
 * S31 · A Quarter of a Million (global 22258–22858, offset 22258)
 * lavaHeat · low oblique macro over the front of an endless card-catalogue drawer (one-point perspective).
 * Every card is one IRAS source. "One researcher went through": the cards flick forward one after another and a
 * chrome tally counter clicks up; "a quarter of a million": it lands on 250,000. "Looking for Dyson spheres": the
 * fingerprint card (still in the corner, where S30 left it) swings in as the template. "A handful looked odd": five
 * cards spring up out of the stack with orange "?" flags. "None were convincing": a red ✗ stamp hits each in turn and
 * they sink back. Exit: whip(right).
 */
import React from "react";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, KineticWrapper, Glow, springAt, breathe } from "../../../components/hybrid-kit";
import { Chip } from "../props/space";
import { Fingerprint, SOURCES, toMap } from "../props/iras";
import { CardDrawer, TallyCounter, ArchiveWall, type OddCard } from "../props/catalog";
import { S30TheFingerprint } from "./S30-TheFingerprint";
import { P9, P10, W10 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// ═══ S30 tail ══════════════════════════════════════════════════════════════════
const ot = P10.S30T.offset;
const Lt = (g: number) => g - ot;
/** the bright source the camera dives into: a pale one just above the Milky Way, near the middle */
const DOT = (() => {
  const i = SOURCES.findIndex((s, k) => k % 7 === 0 && s.lat > 0.18 && s.lat < 0.5 && Math.abs(s.lon) < 0.35);
  const s = SOURCES[Math.max(0, i)];
  return toMap(s.lon, s.lat);
})();
export const S30T_FOCUS = { x: DOT.x / 1920, y: DOT.y / 1080 };

export const S30Tail: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const k = 1 + 0.45 * springAt(frame, fps, "TACTILE_WEIGHT", Lt(W10.later) - 10);
  const ping = interpolate(frame, [Lt(W10.one) - 20, Lt(W10.one) + 30], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transform: `scale(${k})`, transformOrigin: `${DOT.x}px ${DOT.y}px` }}>
        <Sequence from={-P9.S30.duration} name="S30-continued">
          <S30TheFingerprint />
        </Sequence>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {ping > 0 && ping < 1 ? <circle cx={DOT.x} cy={DOT.y} r={10 + 50 * ping} fill="none" stroke="#FFF3B0" strokeWidth={4} opacity={1 - ping} /> : null}
          <circle cx={DOT.x} cy={DOT.y} r={7 + 3 * Math.min(1, ping * 3)} fill="#FFF3B0" />
        </svg>
      </AbsoluteFill>
      <KineticWrapper delay={Lt(W10.years) - 8} preset="SNAPPY_POP" style={{ left: 960, top: 1000 }} origin="50% 50%" from={{ x: 0, y: 20 }}>
        <div style={{ transform: "translate(-50%, -50%)" }}>
          <Chip text="years later…" size={44} color="#2A0E44" bg="#FFC56A" style={{ textTransform: "none" }} />
        </div>
      </KineticWrapper>
    </AbsoluteFill>
  );
};

// ═══ S31 ═══════════════════════════════════════════════════════════════════════
const o = P10.S31.offset;
const L = (g: number) => g - o;

/** flick rate (cards / frame) */
const rate = (f: number) => {
  const up = interpolate(f, [L(W10.went) - 14, L(W10.went) + 20], [0, 0.16], clamp);
  const slow = interpolate(f, [L(W10.looking) - 10, L(W10.dyson)], [1, 0.35], clamp);
  const stop = interpolate(f, [L(W10.spheres), L(W10.handful) - 14], [1, 0], clamp);
  return up * slow * stop;
};
const N_AT: number[] = (() => {
  const out = [0];
  for (let f = 1; f <= P10.S31.duration; f++) out.push(out[f - 1] + rate(f));
  return out;
})();
const N_STOP = N_AT[P10.S31.duration];
const ODD_K = [1, 3, 5, 8, 11].map((d) => Math.ceil(N_STOP) + d);

export const S31QuarterMillion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prog = (a: number, b: number) => interpolate(frame, [a, b], [0, 1], clamp);
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

  // the flicking stack; once it stops, the last half-fallen card settles flat
  const raw = N_AT[Math.max(0, Math.min(P10.S31.duration, frame))];
  const settle = springAt(frame, fps, "SNAPPY_POP", L(W10.handful) - 18);
  const n = raw + (Math.ceil(N_STOP) - N_STOP) * Math.min(1, settle);

  // the five odd cards
  const odd: OddCard[] = ODD_K.map((k, i) => {
    const rise = springAt(frame, fps, "SNAPPY_POP", L(W10.handful) - 6 + i * 4);
    const sink = springAt(frame, fps, "TACTILE_WEIGHT", L(W10.convincing) + 6 + i * 5);
    return {
      k,
      rise: Math.max(0, rise - sink),
      flag: Math.min(1.08, springAt(frame, fps, "SNAPPY_POP", L(W10.odd) - 8 + i * 4)),
      dead: Math.min(1, springAt(frame, fps, "HEAVY_SLAM", L(W10.none) - 6 + i * 7)),
    };
  });

  // tally counter
  const cIn = springAt(frame, fps, "SNAPPY_POP", L(W10.went) - 16);
  const cT = prog(L(W10.went) - 4, L(W10.millionEnd));
  const value = Math.round(250000 * (cT < 0.5 ? 4 * cT * cT * cT : 1 - Math.pow(-2 * cT + 2, 3) / 2));
  const counting = cT > 0 && cT < 1;
  const press = counting ? Math.abs(Math.sin(frame / 2.2)) : 0;
  const thud = springAt(frame, fps, "ELASTIC_SQUASH", L(W10.millionEnd) - 2);
  const cs = 0.78 * Math.min(1.08, cIn) * (1 + 0.04 * Math.sin(Math.min(1, thud) * Math.PI));

  // the fingerprint template: from S30's corner to the drawer's side
  const tmp = springAt(frame, fps, "TACTILE_WEIGHT", L(W10.looking) - 10);
  const tPulse = frame > L(W10.dyson) - 10 && frame < L(W10.handful) ? 0.03 * Math.max(0, Math.sin((frame - L(W10.dyson)) / 5)) : 0;
  const tc = { x: lerp(178, 250, tmp), y: lerp(214, 290, tmp), s: lerp(0.3, 0.4, tmp) * (1 + tPulse) };

  // camera: slow track down the drawer, a lift to see the raised cards
  const lift = springAt(frame, fps, "TACTILE_WEIGHT", L(W10.handful) - 16);
  const cam = { x: 0, y: -40 * lift, push: 0.04 + 0.1 * prog(0, L(W10.handful)) - 0.06 * lift, roll: 0.25 * breathe(frame, fps, 8, "s31roll") };

  return (
    <TactileStage mode="lavaHeat" camera={cam} baseColor="#2A0E1E" palette={{ shadow: "#1A0610", accents: ["#FFC56A", "#FF9A3A", "#D8CCFF"] }} vignette={0.55}>
      <DepthLayer depth="background" parallax={0.5}>
        <ArchiveWall frame={frame} />
      </DepthLayer>
      <DepthLayer depth="subject" parallax={1}>
        <Glow x={820} y={520} radius={260} color="#FF9A3A" core="#FFE9A6" intensity={0.35} halo={2.6} />
        <CardDrawer n={n} frame={frame} odd={odd} />
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        <Fingerprint cx={tc.x} cy={tc.y} s={tc.s} draw={1} frame={frame} card={1} />
        <KineticWrapper delay={L(W10.dyson) - 8} exitAt={L(W10.handful) - 6} preset="SNAPPY_POP" style={{ left: 250, top: 492 }} origin="50% 50%" from={{ x: 0, y: -16 }}>
          <div style={{ transform: "translate(-50%, 0)" }}>
            <Chip text="Dyson sphere?" size={34} color="#2A0E44" bg="#FFC56A" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
        <TallyCounter x={1640} y={520} s={cs} value={value} press={press} />
        <KineticWrapper delay={L(W10.million) - 6} preset="HEAVY_SLAM" style={{ left: 1640, top: 790 }} origin="50% 50%" from={{ x: 0, y: 24 }}>
          <div style={{ transform: "translate(-50%, -50%)" }}>
            <Chip text="≈ 250,000 sources" size={40} color="#2A0E1E" bg="#FFF3DE" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
        <KineticWrapper delay={L(W10.convincing) - 8} preset="HEAVY_SLAM" style={{ left: 1640, top: 880 }} origin="50% 50%" from={{ x: 0, y: 24 }}>
          <div style={{ transform: "translate(-50%, -50%)" }}>
            <Chip text="convincing: 0" size={40} color="#FFF3DE" bg="#E0303A" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
      </DepthLayer>
    </TactileStage>
  );
};
