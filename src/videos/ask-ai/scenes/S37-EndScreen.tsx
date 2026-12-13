/**
 * S37 · The Machine, and the End Screen (global 26980–28000)
 *  · "And the chips behind today's most powerful AI?" → one chip glows in the dark, a "?" over it.
 *  · "They're printed by one machine that only one company on Earth can build" → the chip lifts, the light machine from
 *    video 3 rolls in beneath it with its violet beam: ONLY ONE ON EARTH.
 *  · "That story is right here." → the machine shrinks into a video card (WATCH NEXT · Only One Company Can Build This
 *    Machine) on the left, the space on the right stays clear for the platform's end-screen elements; the music
 *    rides out to the end.
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, ImpactBurst, springAt, threePhaseEntry, rand, rgba, shade } from "../../../components/hybrid-kit";
import { Bokeh, Grade, Motes, SVG, FONT } from "../../only-one/props/cine";
import { EuvMachine } from "../../only-one/props/machine";
import { AskDefs } from "../props/blocks";
import { PAL, cyc } from "../props/palette";
import { Pill } from "../props/ui";
import { P7, W7 } from "../cues";

const CARD = { x: 560, y: 520, w: 880, h: 495 };

const Chip: React.FC<{ t: number; s: number }> = ({ t, s }) => (
  <g transform={`scale(${s})`}>
    <rect x={-300} y={-300} width={600} height={600} rx={40} fill={rgba(PAL.purple, 0.35)} filter="url(#ab-blur30)" />
    {Array.from({ length: 14 }, (_, i) => {
      const p = -260 + i * 40;
      return (
        <g key={i} fill={PAL.yellow}>
          <rect x={p - 8} y={-300} width={16} height={40} rx={4} />
          <rect x={p - 8} y={260} width={16} height={40} rx={4} />
          <rect x={-300} y={p - 8} width={40} height={16} rx={4} />
          <rect x={260} y={p - 8} width={40} height={16} rx={4} />
        </g>
      );
    })}
    <rect x={-260} y={-260} width={520} height={520} rx={30} fill={PAL.night} stroke={PAL.azure} strokeWidth={6} />
    <rect x={-180} y={-180} width={360} height={360} rx={12} fill={PAL.deep} stroke={PAL.cyan} strokeWidth={4} />
    {Array.from({ length: 16 * 16 }, (_, n) => {
      const c = n % 16;
      const r = Math.floor(n / 16);
      const on = rand(`c37${n}-${Math.floor((t + n * 3) / 8)}`) > 0.5;
      return <rect key={n} x={-168 + c * 21.5} y={-168 + r * 21.5} width={17} height={17} rx={3} fill={on ? cyc(c + r) : rgba(PAL.white, 0.08)} opacity={0.8} />;
    })}
  </g>
);

export const S37EndScreen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = (g: number) => g - P7.S37.offset;
  const t = frame;

  const chip = threePhaseEntry({ frame, fps, delay: L(W7.chips) - 10, preset: "HEAVY_SLAM", from: { x: 0, y: 80 } });
  const q = threePhaseEntry({ frame, fps, delay: L(W7.ai) - 8, preset: "SNAPPY_POP", from: { x: 0, y: -40 } });
  const lift = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W7.printed) - 10));
  const mach = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W7.printed) - 6));
  const toCard = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W7.thatStory) - 6));
  const cardIn = threePhaseEntry({ frame, fps, delay: L(W7.thatStory) + 6, preset: "HEAVY_SLAM", from: { x: 0, y: 40 } });
  const next = threePhaseEntry({ frame, fps, delay: L(W7.rightHere) - 4, preset: "SNAPPY_POP", from: { x: 0, y: -30 } });

  // stage 1/2 world fades out as the card takes over
  const worldO = 1 - toCard;

  return (
    <TactileStage mode="voidNight" baseColor={PAL.ink} palette={{ shadow: PAL.ink, accents: [PAL.purple, PAL.cyan, PAL.yellow] }} vignette={0.5} grain={0.05}>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, ${PAL.ink} 0%, ${PAL.night} 45%, ${PAL.plum} 100%)` }} />
      <Bokeh seed="s37b" n={26} colors={[PAL.purple, PAL.cyan, PAL.pink]} rMin={6} rMax={20} opacity={0.26} blur={5} />
      <svg width={1920} height={1080} style={SVG}>
        <AskDefs />
        <defs>
          <linearGradient id="s37beam" x1="0" x2="0" y1="1" y2="0">
            <stop offset="0" stopColor={PAL.purple} stopOpacity={0.9} />
            <stop offset="1" stopColor={PAL.purple} stopOpacity={0.05} />
          </linearGradient>
        </defs>
        <g opacity={worldO} transform={`translate(${-420 * toCard} 0) scale(${1 - 0.3 * toCard})`}>
          {mach > 0.01 ? (
            <g transform={`translate(0 ${(1 - mach) * 500})`}>
              <ellipse cx={960} cy={1000} rx={900} ry={80} fill={rgba(PAL.violet, 0.5)} filter="url(#ab-blur30)" />
              <path d={`M 900 660 L 1020 660 L 990 ${420 - 230 * lift} L 930 ${420 - 230 * lift} Z`} fill="url(#s37beam)" />
              <EuvMachine x={300} y={1010} s={0.88} glow={1} t={t / 60} keyLight="#D8E6FF" ambient={PAL.violet} pipes={false} id="s37m" />
            </g>
          ) : null}
          {chip.opacity > 0.01 ? (
            <g transform={`translate(960 ${540 + chip.y - 330 * lift}) scale(${chip.scale * (1 - 0.6 * lift)})`} opacity={chip.opacity}>
              <Chip t={t} s={0.9} />
            </g>
          ) : null}
          {q.opacity > 0.01 && lift < 0.9 ? (
            <text x={960} y={190 + q.y} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={150 * q.scale} fill={PAL.yellow} opacity={q.opacity * (1 - lift)}>?</text>
          ) : null}
        </g>

        {/* the end-screen video card */}
        {cardIn.opacity > 0.01 ? (
          <g transform={`translate(${CARD.x} ${CARD.y + cardIn.y}) scale(${cardIn.scale})`} opacity={cardIn.opacity}>
            <rect x={-CARD.w / 2 - 14} y={-CARD.h / 2 - 14} width={CARD.w + 28} height={CARD.h + 28} rx={34} fill={PAL.purple} />
            <defs>
              <clipPath id="s37card"><rect x={-CARD.w / 2} y={-CARD.h / 2} width={CARD.w} height={CARD.h} rx={24} /></clipPath>
              <linearGradient id="s37cbg" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor={PAL.night} />
                <stop offset="1" stopColor={PAL.plum} />
              </linearGradient>
            </defs>
            <g clipPath="url(#s37card)">
              <rect x={-CARD.w / 2} y={-CARD.h / 2} width={CARD.w} height={CARD.h} fill="url(#s37cbg)" />
              <ellipse cx={0} cy={180} rx={500} ry={60} fill={rgba(PAL.violet, 0.6)} filter="url(#ab-blur30)" />
              <g transform="translate(-330 230) scale(0.44)">
                <EuvMachine x={0} y={0} s={1} glow={1} t={t / 60} keyLight="#D8E6FF" ambient={PAL.violet} pipes={false} id="s37c" />
              </g>
              <rect x={-CARD.w / 2} y={-CARD.h / 2} width={CARD.w} height={150} fill={rgba(PAL.ink, 0.6)} />
              <text x={0} y={-CARD.h / 2 + 62} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={46} fill={PAL.white}>Only One Company Can</text>
              <text x={0} y={-CARD.h / 2 + 118} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={46} fill={PAL.yellow}>Build This Machine</text>
            </g>
          </g>
        ) : null}
      </svg>
      {mach > 0.01 ? <ImpactBurst at={L(W7.printed) + 14} x={960} y={1000} color={PAL.purple} radius={300} flatten={0.25} particles={12} seed="s37m" /> : null}
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        <Pill inAt={L(W7.onlyOne) - 6} outAt={L(W7.thatStory) - 8} y={100} c={PAL.purple} size={52}>ONLY ONE ON EARTH</Pill>
        {next.opacity > 0.01 ? (
          <div style={{ position: "absolute", left: CARD.x, top: CARD.y - CARD.h / 2 - 70, transform: `translate(-50%, -50%) translate(${next.x}px, ${next.y}px) scale(${next.scale})`, opacity: next.opacity, padding: "8px 30px", borderRadius: 999, background: PAL.yellow, color: PAL.ink, fontFamily: FONT, fontWeight: 900, fontSize: 36, letterSpacing: 5, whiteSpace: "nowrap", boxShadow: `0 8px 0 ${shade(PAL.yellow, 0.45)}` }}>
            WATCH NEXT
          </div>
        ) : null}
      </AbsoluteFill>
      <Motes seed="s37mm" n={36} color={PAL.purple} t={t} size={2.4} opacity={0.3} />
      <Grade shadows={PAL.plum} highlights={PAL.purple} strength={0.24} />
    </TactileStage>
  );
};
