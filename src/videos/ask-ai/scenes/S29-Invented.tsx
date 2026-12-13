/**
 * S29 · Invented (global 20200–20990)
 * Two gauges on the left, a book on the right.
 *  · "it learned to produce the most likely next word" → the LIKELY gauge swings high. "not the true one" → a second
 *    gauge, TRUE, appears beside it.
 *  · "Usually those match" → TRUE swings up to meet it: MATCH (tick). "When they don't" → TRUE drops, LIKELY stays
 *    high: the tick turns into a cross.
 *  · "you get a smooth, confident, completely invented answer" → a book cover builds itself: cover ("smooth"),
 *    title, author, five stars and a BESTSELLER seal ("confident"), then NEVER EXISTED is stamped across it.
 * Exit: whip left.
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, ImpactBurst, springAt, threePhaseEntry, rgba, mix, shade } from "../../../components/hybrid-kit";
import { Bokeh, Grade, Motes, SVG, FONT } from "../../only-one/props/cine";
import { AskDefs } from "../props/blocks";
import { PAL } from "../props/palette";
import { Stamp, Tick, Cross } from "../props/ui";
import { P7, W7 } from "../cues";

const Gauge: React.FC<{ x: number; y: number; v: number; label: string; c: string; o: number }> = ({ x, y, v, label, c, o }) => {
  const a = -90 + 180 * v;
  const rad = (d: number) => ((d - 90) * Math.PI) / 180;
  const arc = (a0: number, a1: number, r: number) => `M ${Math.cos(rad(a0)) * r} ${Math.sin(rad(a0)) * r} A ${r} ${r} 0 0 1 ${Math.cos(rad(a1)) * r} ${Math.sin(rad(a1)) * r}`;
  return (
    <g transform={`translate(${x} ${y})`} opacity={o}>
      <rect x={-200} y={-230} width={400} height={310} rx={36} fill={rgba(PAL.ink, 0.92)} stroke={c} strokeWidth={5} />
      <path d={arc(-90, 90, 140)} stroke={rgba(PAL.white, 0.12)} strokeWidth={30} fill="none" strokeLinecap="round" />
      <path d={arc(-90, Math.max(-89, a), 140)} stroke={c} strokeWidth={30} fill="none" strokeLinecap="round" />
      <g transform={`rotate(${a})`}>
        <path d="M -8 0 L 0 -126 L 8 0 Z" fill={PAL.white} />
      </g>
      <circle r={18} fill={PAL.white} stroke={c} strokeWidth={5} />
      <text y={58} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} letterSpacing={5} fill={c}>{label}</text>
    </g>
  );
};

export const S29Invented: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = (g: number) => g - P7.S29.offset;
  const t = frame;

  const likely = Math.min(1.05, springAt(frame, fps, "TACTILE_WEIGHT", L(W7.likely) - 6)) * 0.9;
  const trueIn = Math.min(1, springAt(frame, fps, "SNAPPY_POP", L(W7.true) - 6));
  const trueUp = Math.min(1.05, springAt(frame, fps, "TACTILE_WEIGHT", L(W7.usually) - 4));
  const trueDown = Math.min(1, springAt(frame, fps, "HEAVY_SLAM", L(W7.when) - 4));
  const trueV = (0.15 + 0.72 * trueUp) * (1 - 0.85 * trueDown);
  const verdict = Math.min(1, springAt(frame, fps, "SNAPPY_POP", L(W7.match) - 2));
  const broken = frame >= L(W7.dont) - 4;
  const cover = threePhaseEntry({ frame, fps, delay: L(W7.smooth) - 8, preset: "HEAVY_SLAM", from: { x: 120, y: 0 } });
  const conf = (i: number) => Math.min(1.1, springAt(frame, fps, "SNAPPY_POP", L(W7.confident) - 8 + i * 4));

  const BK = { x: 1380, y: 520 };

  return (
    <TactileStage mode="voidNight" baseColor={PAL.ink} palette={{ shadow: PAL.ink, accents: [PAL.lime, PAL.magenta, PAL.yellow] }} vignette={0.55} grain={0.05}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 40% 50%, ${PAL.deep} 0%, ${PAL.night} 55%, ${PAL.ink} 100%)` }} />
      <Bokeh seed="s29b" n={24} colors={[PAL.lime, PAL.magenta, PAL.yellow]} rMin={6} rMax={20} opacity={0.26} blur={5} />
      <svg width={1920} height={1080} style={SVG}>
        <AskDefs />
        <Gauge x={330} y={480} v={likely} label="LIKELY" c={PAL.yellow} o={1} />
        <Gauge x={790} y={480} v={trueV} label="TRUE" c={PAL.sky} o={trueIn} />
        {verdict > 0.01 ? (
          <g transform={`translate(560 700) scale(${verdict})`}>
            <rect x={-210} y={-50} width={420} height={100} rx={50} fill={broken ? PAL.magenta : PAL.lime} />
            {broken ? <Cross x={-150} y={0} s={1.1} c={PAL.white} /> : <Tick x={-150} y={4} s={1.1} c={PAL.ink} />}
            <text x={35} y={16} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={42} letterSpacing={3} fill={broken ? PAL.white : PAL.ink}>{broken ? "NO MATCH" : "MATCH"}</text>
          </g>
        ) : null}

        {/* the invented book */}
        {cover.opacity > 0.01 ? (
          <g transform={`translate(${BK.x + cover.x} ${BK.y}) scale(${cover.scale}) rotate(-4)`} opacity={cover.opacity}>
            <defs>
              <linearGradient id="s29cov" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0" stopColor={PAL.azure} />
                <stop offset="1" stopColor={PAL.violet} />
              </linearGradient>
            </defs>
            <rect x={-250 + 24} y={-340 + 24} width={500} height={680} rx={18} fill={rgba(PAL.ink, 0.6)} />
            <rect x={-250} y={-340} width={500} height={680} rx={18} fill="url(#s29cov)" />
            <rect x={-250} y={-340} width={40} height={680} fill={shade(PAL.violet, 0.4)} />
            {/* wave art */}
            {[0, 1, 2, 3].map((k) => <path key={k} d={`M -210 ${80 + k * 40} Q -100 ${50 + k * 40} 0 ${80 + k * 40} T 210 ${80 + k * 40}`} stroke={mix(PAL.cyan, PAL.white, 0.2 * k)} strokeWidth={10} fill="none" opacity={0.85} />)}
            {conf(0) > 0.01 ? <text x={20} y={-200} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={74} fill={PAL.white} transform={`scale(${conf(0)})`}>The Glass</text> : null}
            {conf(0) > 0.01 ? <text x={20} y={-120} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={74} fill={PAL.yellow} transform={`scale(${conf(0)})`}>Tides</text> : null}
            {conf(1) > 0.01 ? <text x={20} y={-50} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill={mix(PAL.white, PAL.sky, 0.3)} opacity={Math.min(1, conf(1))}>Prof. Lena Marsh · 1987</text> : null}
            {[0, 1, 2, 3, 4].map((k) => {
              const s = conf(2 + k * 0.5);
              return s > 0.01 ? <text key={k} x={-120 + k * 60} y={290} textAnchor="middle" fontSize={50 * s} fill={PAL.yellow} fontFamily={FONT} fontWeight={900}>★</text> : null;
            })}
            {conf(5) > 0.01 ? (
              <g transform={`translate(170 -280) rotate(12) scale(${conf(5)})`}>
                <circle r={70} fill={PAL.yellow} stroke={shade(PAL.yellow, 0.4)} strokeWidth={6} />
                <text y={-4} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={20} fill={PAL.ink}>BEST</text>
                <text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={20} fill={PAL.ink}>SELLER</text>
              </g>
            ) : null}
          </g>
        ) : null}
      </svg>
      <ImpactBurst at={L(W7.invented) + 2} x={BK.x} y={BK.y} color={PAL.magenta} radius={220} flatten={0.6} particles={14} seed="s29s" />
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        <div style={{ position: "absolute", left: 560, top: 140, transform: "translate(-50%, -50%)", fontFamily: FONT, fontWeight: 900, fontSize: 44, color: PAL.white, letterSpacing: 2, whiteSpace: "nowrap", opacity: Math.min(1, frame / 20) }}>IT LEARNED: MOST <span style={{ color: PAL.yellow }}>LIKELY</span></div>
        <Stamp inAt={L(W7.completely) - 2} x={BK.x} y={BK.y + 20} c={PAL.magenta} size={70} rot={-14}>NEVER EXISTED</Stamp>
        {cover.opacity > 0.01 ? <div style={{ position: "absolute", left: BK.x, top: 960, transform: "translate(-50%, -50%)", fontFamily: FONT, fontWeight: 900, fontSize: 34, letterSpacing: 4, whiteSpace: "nowrap", color: PAL.sky, opacity: cover.opacity }}>SMOOTH · CONFIDENT · {frame >= L(W7.completely) ? <span style={{ color: PAL.magenta }}>INVENTED</span> : "…"}</div> : null}
      </AbsoluteFill>
      <Motes seed="s29m" n={30} color={PAL.sky} t={t} size={2.4} opacity={0.3} />
      <Grade shadows={PAL.plum} highlights={PAL.sky} strength={0.22} />
    </TactileStage>
  );
};
