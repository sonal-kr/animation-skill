/**
 * S32 · A Hundred Thousand Galaxies (global 22832–23852, offset 22832)
 * magentaPlasma · fly-across wipe (the sky sharpens behind WISE) → deep-field pull-back with a radial "checked" sweep →
 * a wanted card for one galaxy that is ✗'d and collapses to a single dot.
 * "Then came WISE, a sharper infrared telescope": WISE flies right → left over the sky and everything it has passed
 * turns from IRAS's soft blobs into crisp points and little galaxies. "One team used it to check about 100,000 entire
 * galaxies": the camera pulls back into a deep field crowded with galaxies, a cyan sweep ticks them off. "Looking for
 * Type Three empires": a wanted card — a whole galaxy repainted in heat colours, wrapped in swarms. "Nothing.": found: 0.
 * "No galaxy-wide empires": ✗. "At least none that big": the galaxy collapses to one tiny star — smaller ones?
 * Exit: zDive(that dot).
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, KineticWrapper, springAt, springTrack, breathe, rgba } from "../../../components/hybrid-kit";
import { Chip } from "../props/space";
import { Wise, SkyField, TypeThreeCard, T3 } from "../props/wise";
import { P10, W10 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const o = P10.S32.offset;
const L = (g: number) => g - o;

/** the dot the galaxy collapses into (zDive focus) */
export const S32_DOT_FOCUS = { x: T3.x / 1920, y: (T3.y + 10) / 1080 };

export const S32HundredThousandGalaxies: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prog = (a: number, b: number) => interpolate(frame, [a, b], [0, 1], clamp);

  // WISE flies across; the wipe line rides just behind it
  const { x: wipe } = springTrack(frame, fps, [
    { frame: 0, value: { x: 2150 } },
    { frame: L(W10.came) - 8, value: { x: 1560 }, preset: "TACTILE_WEIGHT" as const },
    { frame: L(W10.sharper) - 6, value: { x: 980 }, preset: "TACTILE_WEIGHT" as const },
    { frame: L(W10.telescope) - 6, value: { x: 420 }, preset: "TACTILE_WEIGHT" as const },
    { frame: L(W10.telescopeEnd) + 4, value: { x: -260 }, preset: "TACTILE_WEIGHT" as const },
  ]);
  const gone = springAt(frame, fps, "TACTILE_WEIGHT", L(W10.telescopeEnd) + 10);
  const wise = { x: wipe + 150 - 900 * gone, y: 250 + 8 * Math.sin(frame / 30), s: 0.6, rot: -8 + 2 * Math.sin(frame / 45) };

  // pull back into the deep field + the checked sweep
  const back = springAt(frame, fps, "TACTILE_WEIGHT", L(W10.one2) - 10);
  const zoom = 1 - 0.56 * back;
  const pop = interpolate(frame, [L(W10.team) - 10, L(W10.galaxies)], [0.3, 1], clamp);
  const checked = interpolate(frame, [L(W10.check) - 6, L(W10.galaxiesEnd) + 40], [0, 1], { ...clamp, easing: (t) => 1 - Math.pow(1 - t, 2) });

  // the Type III card
  const cIn = springAt(frame, fps, "HEAVY_SLAM", L(W10.type) - 12);
  const heat = prog(L(W10.three) - 4, L(W10.empires) + 30);
  const stamp = springAt(frame, fps, "HEAVY_SLAM", L(W10.no) - 6);
  const shrink = springAt(frame, fps, "TACTILE_WEIGHT", L(W10.none2) - 6);
  const dim = 0.45 * Math.min(1, cIn);
  const nothingHit = springAt(frame, fps, "ELASTIC_SQUASH", L(W10.nothing) - 2);
  const dotPulse = shrink > 0.8 ? 0.5 + 0.5 * Math.sin((frame - L(W10.big)) / 6) : 0;

  const cam = { x: 0, y: 14 * Math.sin(Math.min(1, nothingHit) * Math.PI), push: 0.03 * breathe(frame, fps, 6, "s32p") + 0.08 * shrink, roll: 0.2 * breathe(frame, fps, 9, "s32roll") };

  return (
    <TactileStage mode="magentaPlasma" camera={cam} baseColor="#10062A" palette={{ shadow: "#07021A", accents: ["#2FD5C8", "#D8CCFF", "#FF9A3A"] }} vignette={0.5}>
      <DepthLayer depth="farSky" parallax={0.5}>
        <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 50% 50%, ${rgba("#4A1A8A", 0.5)} 0%, transparent 70%)` }} />
      </DepthLayer>
      <DepthLayer depth="subject" parallax={1}>
        <SkyField frame={frame} zoom={zoom} wipe={wipe} checked={checked} pop={pop} />
        <div style={{ position: "absolute", inset: 0, background: "#07021A", opacity: dim }} />
        <Wise x={wise.x} y={wise.y} s={wise.s} rot={wise.rot} frame={frame} />
        <TypeThreeCard frame={frame} o={Math.min(1, cIn * 1.5)} s={Math.min(1.08, cIn)} heat={heat} shrink={shrink} stamp={stamp} cardO={1 - shrink} />
        {dotPulse > 0 ? (
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <circle cx={T3.x} cy={T3.y + 10} r={26 + 18 * dotPulse} fill="none" stroke="#FFF3B0" strokeWidth={4} opacity={0.6 * (1 - dotPulse * 0.5)} />
          </svg>
        ) : null}
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        {wipe > -200 ? (
          <KineticWrapper delay={L(W10.wise) - 6} preset="SNAPPY_POP" style={{ left: wise.x, top: wise.y + 170 }} origin="50% 0%" from={{ x: 0, y: -12 }}>
            <div style={{ transform: "translate(-50%, 0)" }}>
              <Chip text="WISE · 2009" size={42} color="#F2EEFF" bg="rgba(12,10,42,0.88)" />
            </div>
          </KineticWrapper>
        ) : null}
        <KineticWrapper delay={L(W10.sharper) - 8} exitAt={L(W10.one2) - 10} preset="SNAPPY_POP" style={{ left: 120, top: 1000 }} origin="0% 50%" from={{ x: -20, y: 0 }}>
          <div style={{ transform: "translate(0, -50%)" }}>
            <Chip text="IRAS · blurry" size={36} color="#1E0C66" bg="#B3A4F5" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
        <KineticWrapper delay={L(W10.sharper) - 4} exitAt={L(W10.one2) - 8} preset="SNAPPY_POP" style={{ left: 1800, top: 1000 }} origin="100% 50%" from={{ x: 20, y: 0 }}>
          <div style={{ transform: "translate(-100%, -50%)" }}>
            <Chip text="WISE · sharp" size={36} color="#072A2A" bg="#7FF0E2" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
        <KineticWrapper delay={L(W10.hundredK) - 8} exitAt={L(W10.type) - 14} preset="HEAVY_SLAM" style={{ left: 960, top: 990 }} origin="50% 50%" from={{ x: 0, y: 24 }}>
          <div style={{ transform: "translate(-50%, -50%)" }}>
            <Chip text="≈ 100,000 galaxies" size={46} color="#072A2A" bg="#7FF0E2" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
        <KineticWrapper delay={L(W10.type) - 6} exitAt={L(W10.none2) - 8} preset="SNAPPY_POP" style={{ left: T3.x, top: T3.y - T3.h / 2 - 10 }} origin="50% 100%" from={{ x: 0, y: -16 }}>
          <div style={{ transform: "translate(-50%, -100%)" }}>
            <Chip text="Type III?" size={44} color="#2A0E44" bg="#FFC56A" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
        <KineticWrapper delay={L(W10.nothing) - 6} exitAt={L(W10.none2) - 8} preset="HEAVY_SLAM" style={{ left: 560, top: 540 }} origin="50% 50%" from={{ x: 0, y: 24 }}>
          <div style={{ transform: "translate(-50%, -50%)" }}>
            <Chip text="found: 0" size={64} color="#FFF3DE" bg="#E0303A" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
        <KineticWrapper delay={L(W10.atLeast) - 6} exitAt={L(W10.big) + 4} preset="SNAPPY_POP" style={{ left: T3.x, top: T3.y + T3.h / 2 + 20 }} origin="50% 0%" from={{ x: 0, y: 16 }}>
          <div style={{ transform: "translate(-50%, 0)" }}>
            <Chip text="none THAT big" size={40} color="#F2EEFF" bg="rgba(12,10,42,0.88)" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
        <KineticWrapper delay={L(W10.big) - 4} preset="SNAPPY_POP" style={{ left: T3.x, top: T3.y + 70 }} origin="50% 0%" from={{ x: 0, y: 12 }}>
          <div style={{ transform: "translate(-50%, 0)" }}>
            <Chip text="smaller ones?" size={36} color="#2A0E44" bg="#FFF3B0" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
      </DepthLayer>
    </TactileStage>
  );
};
