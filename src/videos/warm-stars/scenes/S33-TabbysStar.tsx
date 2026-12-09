/**
 * S33 · Tabby's Star (global 23822–24826, offset 23822)
 * voidNight · front-on star above a scrolling chart-recorder ribbon (a light-meter beam joins them) → push-in as a huge
 * shape crosses the star's face.
 * The dive out of S32's last dot lands on a star. "Then in 2015": a 2015 tag slams; the chart recorder rolls up, the
 * pen tracing a flat line. "Things got exciting": the REC lamp blinks. "A star known as Tabby's star": a name tag swings
 * on. "Started doing something no one could explain": the first strange dip, three "?" ride along on the paper.
 * "Every so often its light dropped": more dips, the star darkening each time. "By up to 22%": the deepest dip,
 * bracketed −22 %. "Something huge was passing in front of it": a huge ragged "?" shape slides over the star and the
 * pen dives with it. Exit: whip(left) into her lab.
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, KineticWrapper, springAt, breathe, rgba } from "../../../components/hybrid-kit";
import { Starfield, Chip, FONT } from "../props/space";
import { FStar, NameTag, ChartRecorder, MeterBeam, MysteryShape, brightness, paperX, paperY, STAR, PAPER, type Dip } from "../props/tabby";
import { P10, W10 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const o = P10.S33.offset;
const L = (g: number) => g - o;

const DIPS: Dip[] = [
  { c: L(W10.exciting) + 4, w: 5, d: 0.02 },
  { c: L(W10.something) + 40, w: 34, d: 0.09 },
  { c: L(W10.often) - 10, w: 22, d: 0.05 },
  { c: L(W10.dropped) - 34, w: 30, d: 0.13 },
  { c: L(W10.pct) + 18, w: 46, d: 0.22 },
];
const shapeX = (f: number) =>
  interpolate(f, [L(W10.something2) - 12, L(W10.something2) + 215], [-600, 1700], { ...clamp, easing: (t) => t * t * (3 - 2 * t) });
const bAt = (t: number) => (t < 0 ? 1 : brightness(t, DIPS, shapeX));

export const S33TabbysStar: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prog = (a: number, b: number) => interpolate(frame, [a, b], [0, 1], clamp);
  const b = bAt(frame);

  const rec = springAt(frame, fps, "TACTILE_WEIGHT", L(W10.then2) - 16);
  const recY = (1 - Math.min(1, rec)) * 380;
  const recOn = prog(L(W10.exciting) - 6, L(W10.exciting));

  // name tag
  const tagT = frame - (L(W10.tabbys) - 8);
  const tagS = Math.min(1.08, springAt(frame, fps, "SNAPPY_POP", L(W10.tabbys) - 8));
  const swing = tagT > 0 ? -22 * Math.exp(-tagT / 34) * Math.cos(tagT / 6) + 2 * Math.sin(frame / 40) : 0;

  // the shape
  const sx = shapeX(frame);
  const shapeO = prog(L(W10.something2) - 12, L(W10.something2) + 10);

  // −22 % bracket rides on the paper with the deepest dip
  const d4 = DIPS[4];
  const bx = paperX(frame, d4.c);
  const brO = prog(L(W10.pct) - 4, L(W10.pct) + 8);
  const qs = [0, 1, 2].map((i) => Math.min(1.08, springAt(frame, fps, "SNAPPY_POP", L(W10.explain) - 12 + i * 4)));
  const qx = paperX(frame, DIPS[1].c);

  const push = 0.05 * prog(0, L(W10.something2)) + 0.07 * springAt(frame, fps, "TACTILE_WEIGHT", L(W10.huge) - 10);
  const cam = { x: 0, y: -30 * springAt(frame, fps, "TACTILE_WEIGHT", L(W10.huge) - 10), push, roll: 0.2 * breathe(frame, fps, 9, "s33roll") };

  return (
    <TactileStage mode="voidNight" camera={cam} baseColor="#0A0820" palette={{ shadow: "#05040F", accents: ["#FFE9A6", "#D8CCFF", "#FF5A7A"] }} vignette={0.5}>
      <DepthLayer depth="farSky" parallax={0.5}>
        <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 50% 32%, ${rgba("#4A2A80", 0.5)} 0%, transparent 60%)` }} />
        <Starfield count={170} seed="s33" opacity={0.8} colors={["#FFF3E6", "#D8CCFF", "#FFC9A0"]} />
      </DepthLayer>
      <DepthLayer depth="subject" parallax={1}>
        <MeterBeam frame={frame} o={Math.min(1, rec) * 0.9} />
        <FStar frame={frame} b={b} />
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: tagS > 0.01 ? 1 : 0 }}>
          <path d={`M ${STAR.x + 130} ${STAR.y - 110} Q ${STAR.x + 250} ${STAR.y - 190} ${STAR.x + 370} ${STAR.y - 180}`} stroke="#FFE9A6" strokeWidth={5} fill="none" strokeDasharray={`${600 * Math.min(1, tagS)} 600`} />
        </svg>
        <NameTag x={STAR.x + 370} y={STAR.y - 180} s={tagS} swing={swing} text="Tabby's star" />
        <MysteryShape x={sx} y={STAR.y + 30} s={1} frame={frame} o={shapeO} />
        <div style={{ position: "absolute", inset: 0, transform: `translateY(${recY}px)` }}>
          <ChartRecorder frame={frame} bAt={bAt} rec={recOn} o={Math.min(1, rec * 1.4)} />
          {/* three "?" riding with the first strange dip */}
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            {qs.map((q, i) =>
              q > 0.01 ? (
                <text key={i} x={qx - 70 + i * 70} y={PAPER.base - 14 - (i % 2) * 22} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={54} fill="#E0303A" transform={`translate(${qx - 70 + i * 70} ${PAPER.base - 30}) scale(${q}) translate(${-(qx - 70 + i * 70)} ${-(PAPER.base - 30)})`}>
                  ?
                </text>
              ) : null,
            )}
            {brO > 0.01 ? (
              <g opacity={brO}>
                <path d={`M ${bx + 70} ${paperY(1)} L ${bx + 90} ${paperY(1)} L ${bx + 90} ${paperY(0.78)} L ${bx + 70} ${paperY(0.78)}`} stroke="#E0303A" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </g>
            ) : null}
          </svg>
          {brO > 0.01 ? (
            <div style={{ position: "absolute", left: bx + 110, top: (paperY(1) + paperY(0.78)) / 2, transform: `translate(0, -50%) scale(${Math.min(1.08, springAt(frame, fps, "SNAPPY_POP", L(W10.pct) - 6))})`, transformOrigin: "0% 50%" }}>
              <Chip text="−22%" size={46} color="#FFF3DE" bg="#E0303A" style={{ textTransform: "none" }} />
            </div>
          ) : null}
        </div>
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        <KineticWrapper delay={L(W10.y2015) - 10} preset="HEAVY_SLAM" style={{ left: 120, top: 110 }} origin="0% 50%" from={{ x: 0, y: -24 }}>
          <div style={{ transform: "translate(0, -50%)" }}>
            <Chip text="2015" size={72} color="#2A0E44" bg="#FFC56A" />
          </div>
        </KineticWrapper>
      </DepthLayer>
    </TactileStage>
  );
};
