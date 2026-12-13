/**
 * S30 · So That's the Machine (global 20960–21470)
 * Back on the metro map from S06: seven stations, the parcel (your question) at station 6.
 *  · "So that's the machine" → stations 1–6 tick done one after another.
 *  · "One word at a time" → ONE WORD AT A TIME; "No plan" → NO PLAN stamp.
 *  · "At least, that's what most people assumed" → the stamp cracks off, station 7 (MICROSCOPE) flickers on with a
 *    "?", the parcel slides toward it. Exit: zDive into station 7.
 */
import React from "react";
import { AbsoluteFill, interpolate, Easing, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, springAt, threePhaseEntry, rgba, mix, shade } from "../../../components/hybrid-kit";
import { Bokeh, Grade, Motes, SVG, FONT } from "../../only-one/props/cine";
import { AskDefs } from "../props/blocks";
import { PAL } from "../props/palette";
import { Pill, Stamp, Tick } from "../props/ui";
import { ROUTE, STATIONS, Icon } from "./S06-FollowYourQuestion";
import { P7, W7 } from "../cues";

export const S30_FOCUS = { x: ROUTE[7].x, y: ROUTE[7].y };

export const S30Recap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = (g: number) => g - P7.S30.offset;
  const t = frame;

  const done = (i: number) => Math.min(1.1, springAt(frame, fps, "SNAPPY_POP", L(W7.so) - 10 + i * 6));
  const seven = frame >= L(W7.atLeast) - 4 ? (Math.sin(t * 1.3) > -0.2 || frame > L(W7.most) ? 1 : 0.25) * Math.min(1, springAt(frame, fps, "SNAPPY_POP", L(W7.atLeast) - 4)) : 0;
  const move = interpolate(frame, [L(W7.most) - 4, L(W7.assumedEnd) + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const parcel = { x: ROUTE[6].x + (ROUTE[7].x - ROUTE[6].x) * move, y: ROUTE[6].y + (ROUTE[7].y - ROUTE[6].y) * move };
  const qMark = threePhaseEntry({ frame, fps, delay: L(W7.assumed) - 6, preset: "HEAVY_SLAM", from: { x: 0, y: -60 } });
  const path = "M " + ROUTE.map((p) => `${p.x} ${p.y}`).join(" L ");

  return (
    <TactileStage mode="voidNight" baseColor={PAL.ink} palette={{ shadow: PAL.ink, accents: [PAL.cyan, PAL.pink, PAL.yellow] }} vignette={0.5} grain={0.05}>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, ${PAL.ink} 0%, ${PAL.night} 45%, ${PAL.plum} 100%)` }} />
      <Bokeh seed="s30b" n={30} colors={[PAL.cyan, PAL.pink, PAL.yellow, PAL.purple]} rMin={6} rMax={20} opacity={0.28} blur={5} />
      <svg width={1920} height={1080} style={SVG}>
        <AskDefs />
        {/* map grid */}
        {Array.from({ length: 20 }, (_, i) => <path key={i} d={`M ${i * 100} 0 L ${i * 100} 1080`} stroke={rgba(PAL.azure, 0.12)} strokeWidth={2} />)}
        {Array.from({ length: 11 }, (_, i) => <path key={`h${i}`} d={`M 0 ${i * 100} L 1920 ${i * 100}`} stroke={rgba(PAL.azure, 0.12)} strokeWidth={2} />)}
        {/* the tube */}
        <path d={path} stroke={rgba(PAL.white, 0.15)} strokeWidth={56} fill="none" strokeLinejoin="round" strokeLinecap="round" />
        <path d={path} stroke={PAL.deep} strokeWidth={40} fill="none" strokeLinejoin="round" strokeLinecap="round" />
        <path d={"M " + ROUTE.slice(0, 7).map((p) => `${p.x} ${p.y}`).join(" L ")} stroke={PAL.cyan} strokeWidth={14} fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={0.85} />
        {STATIONS.map((s, i) => {
          const p = ROUTE[i + 1];
          const d = i < 6 ? done(i) : 0;
          const on = i < 6 ? 1 : seven;
          return (
            <g key={i} transform={`translate(${p.x} ${p.y}) scale(${1 + 0.12 * (i === 6 ? seven : Math.max(0, d - 1) * 3)})`}>
              <circle r={70} fill={rgba(s.c, 0.35 * on)} filter="url(#ab-blur12)" />
              <circle r={52} fill={shade(s.c, 0.2)} opacity={0.4 + 0.6 * on} />
              <circle r={46} fill={i === 6 ? mix(PAL.night, s.c, on) : s.c} />
              <circle r={46} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.6} />
              <g opacity={i === 6 ? 0.3 + 0.7 * on : 1}><Icon i={i} /></g>
              <text y={p.y < 700 ? -84 : 100} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={26} letterSpacing={2} fill={s.c} opacity={i === 6 ? 0.4 + 0.6 * on : 1}>{s.name}</text>
              {d > 0.01 ? (
                <g transform={`translate(34 -34) scale(${d})`}>
                  <circle r={20} fill={PAL.lime} />
                  <Tick x={1} y={0} s={0.55} c={PAL.ink} />
                </g>
              ) : null}
            </g>
          );
        })}
        {/* the parcel */}
        <g transform={`translate(${parcel.x} ${parcel.y - 140})`}>
          <rect x={-30} y={-22} width={60} height={44} rx={10} fill={PAL.pink} stroke={PAL.white} strokeWidth={4} />
          <path d="M -30 -6 L 30 -6 M 0 -22 L 0 22" stroke={PAL.yellow} strokeWidth={5} />
        </g>
        {qMark.opacity > 0.01 ? (
          <text x={ROUTE[7].x} y={ROUTE[7].y - 140 + qMark.y} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={150 * qMark.scale} fill={PAL.purple} opacity={qMark.opacity} style={{ filter: `drop-shadow(0 0 30px ${PAL.purple})` }}>?</text>
        ) : null}
      </svg>
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        <Pill inAt={L(W7.so) - 6} outAt={L(W7.oneWord) - 8} y={180} c={PAL.cyan} size={48}>SO THAT'S THE MACHINE</Pill>
        <Pill inAt={L(W7.oneWord) - 4} outAt={L(W7.atLeast) - 6} y={180} c={PAL.yellow} size={52}>ONE WORD AT A TIME</Pill>
        <Stamp inAt={L(W7.no) - 4} outAt={L(W7.atLeast) + 4} y={330} c={PAL.magenta} size={72}>NO PLAN</Stamp>
        <Pill inAt={L(W7.most) - 6} y={180} c={PAL.purple} size={46}>…OR SO MOST PEOPLE ASSUMED</Pill>
      </AbsoluteFill>
      <Motes seed="s30m" n={36} color={PAL.sky} t={t} size={2.4} opacity={0.3} />
      <Grade shadows={PAL.plum} highlights={PAL.cyan} strength={0.22} />
    </TactileStage>
  );
};
