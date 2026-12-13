/**
 * S22 · Chips (global 15100–15770)
 * One continuous zoom through three scales.
 *  · "This takes months on tens of thousands of chips running at once" → a data hall in one-point perspective: rows of
 *    racks to the vanishing point, every board blinking; a wall calendar flips month after month; TENS OF THOUSANDS
 *    OF CHIPS.
 *  · "and each of those chips holds billions of switches" → push into one board, one chip (gold pins, glowing die),
 *    then into the die: a grid of tiny switches flicking on and off; BILLIONS OF SWITCHES.
 *  · "printed with light by a machine you might remember" → a violet beam scans the die line by line, pull back: the
 *    chip floats above the light machine, beam rising out of it; PRINTED WITH LIGHT.
 * Part 7 continues from the last frame ("Last comes finishing school").
 */
import React from "react";
import { AbsoluteFill, interpolate, Easing, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, springAt, threePhaseEntry, rand, rgba, mix, shade } from "../../../components/hybrid-kit";
import { Bokeh, Grade, Motes, SVG, FONT } from "../../only-one/props/cine";
import { EuvMachine } from "../../only-one/props/machine";
import { AskDefs } from "../props/blocks";
import { PAL, cyc } from "../props/palette";
import { P6, W6 } from "../cues";

const VP = { x: 960, y: 470 };
const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP"];

/** a rack face as a quad from near (x0) to far, on one side of the aisle */
const Racks: React.FC<{ side: -1 | 1; t: number }> = ({ side, t }) => {
  const out: React.ReactNode[] = [];
  const n = 9;
  for (let i = n - 1; i >= 0; i--) {
    const k0 = Math.pow(0.72, i);
    const k1 = Math.pow(0.72, i + 1);
    const xa = VP.x + side * 900 * k0;
    const xb = VP.x + side * 900 * k1;
    const ta = VP.y - 520 * k0;
    const tb = VP.y - 520 * k1;
    const ba = VP.y + 560 * k0;
    const bb = VP.y + 560 * k1;
    out.push(
      <g key={i}>
        <path d={`M ${xa} ${ta} L ${xb} ${tb} L ${xb} ${bb} L ${xa} ${ba} Z`} fill={shade(PAL.deep, 0.25 + 0.04 * i)} stroke={rgba(PAL.azure, 0.6)} strokeWidth={2} />
        {Array.from({ length: 10 }, (_, r) => {
          const f = (r + 0.5) / 10;
          const ya = ta + (ba - ta) * f;
          const yb = tb + (bb - tb) * f;
          return (
            <g key={r}>
              <path d={`M ${xa} ${ya} L ${xb} ${yb}`} stroke={rgba(PAL.violet, 0.8)} strokeWidth={Math.max(1, 3 * k0)} />
              {Array.from({ length: 5 }, (_, j) => {
                const g = (j + 0.5) / 5;
                const x = xa + (xb - xa) * g;
                const y = ya + (yb - ya) * g - 8 * (k0 + (k1 - k0) * g);
                const on = rand(`led${side}${i}${r}${j}${Math.floor((t + i * 7 + j * 3) / 9)}`) > 0.45;
                return <circle key={j} cx={x} cy={y} r={Math.max(1.4, 5 * (k0 + (k1 - k0) * g))} fill={cyc(r + j + i)} opacity={on ? 0.95 : 0.2} />;
              })}
            </g>
          );
        })}
      </g>,
    );
  }
  return <g>{out}</g>;
};

export const S22Chips: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = (g: number) => g - P6.S22.offset;
  const t = frame;

  // stage weights: A hall → B chip/die → C machine
  const toB = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W6.each) - 12));
  const toDie = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W6.billions) - 10));
  const toC = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W6.machine) - 22));
  const hallZoom = 1 + toB * 7;
  const hallOp = 1 - Math.min(1, toB * 1.6);
  const month = Math.max(0, Math.min(MONTHS.length - 1, Math.floor(interpolate(frame, [L(W6.months) - 6, L(W6.each)], [0, MONTHS.length - 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }))));
  const cal = threePhaseEntry({ frame, fps, delay: L(W6.months) - 8, preset: "HEAVY_SLAM", from: { x: -40, y: 0 } });
  const tens = threePhaseEntry({ frame, fps, delay: L(W6.tens) - 6, preset: "SNAPPY_POP", from: { x: 0, y: -30 } });
  const bil = threePhaseEntry({ frame, fps, delay: L(W6.billions) - 4, preset: "SNAPPY_POP", from: { x: 0, y: -30 } });
  const scan = interpolate(frame, [L(W6.printed) - 6, L(W6.machine) - 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.quad) });
  const printedE = threePhaseEntry({ frame, fps, delay: L(W6.light) - 6, preset: "HEAVY_SLAM", from: { x: 0, y: -40 } });

  // chip transform: from a speck on the rack to full frame, then down onto the machine
  const chipScale = interpolate(toB, [0, 1], [0.05, 1]) * (1 + toDie * 1.6) * (1 - toC * 0.82);
  const chipX = 960;
  const chipY = 540 - toC * 230;
  const dieMix = toDie * (1 - toC * 0.3);

  return (
    <TactileStage mode="voidNight" baseColor={PAL.ink} palette={{ shadow: PAL.ink, accents: [PAL.purple, PAL.cyan, PAL.yellow] }} vignette={0.5} grain={0.05}>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, ${PAL.ink} 0%, ${PAL.night} 45%, ${PAL.plum} 100%)` }} />
      {/* A · data hall */}
      {hallOp > 0.01 ? (
        <AbsoluteFill style={{ opacity: hallOp, transform: `scale(${hallZoom})`, transformOrigin: `${VP.x}px ${VP.y}px` }}>
          <svg width={1920} height={1080} style={SVG}>
            <AskDefs />
            <ellipse cx={VP.x} cy={VP.y} rx={260} ry={120} fill={rgba(PAL.cyan, 0.45)} filter="url(#ab-blur30)" />
            {/* floor + ceiling lines */}
            {Array.from({ length: 12 }, (_, i) => {
              const a = -1 + (i / 11) * 2;
              return (
                <g key={i}>
                  <path d={`M ${VP.x} ${VP.y} L ${VP.x + a * 1400} 1100`} stroke={rgba(PAL.azure, 0.35)} strokeWidth={2} />
                  <path d={`M ${VP.x} ${VP.y} L ${VP.x + a * 1400} -40`} stroke={rgba(PAL.violet, 0.35)} strokeWidth={2} />
                </g>
              );
            })}
            {Array.from({ length: 8 }, (_, i) => {
              const k = Math.pow(0.72, i) * (1 - ((t * 0.01) % 1) * 0.28);
              return <path key={i} d={`M ${VP.x - 1400 * k} ${VP.y + 630 * k} L ${VP.x + 1400 * k} ${VP.y + 630 * k}`} stroke={rgba(PAL.cyan, 0.4)} strokeWidth={3 * k + 1} />;
            })}
            {[0, 1, 2, 3].map((i) => <rect key={i} x={VP.x - 40 * Math.pow(0.72, i * 2)} y={VP.y - 560 * Math.pow(0.72, i * 2)} width={80 * Math.pow(0.72, i * 2)} height={10} fill={PAL.cyan} opacity={0.8} />)}
            <Racks side={-1} t={t} />
            <Racks side={1} t={t} />
            {/* the chip we will dive into: on the nearest right rack */}
            <rect x={VP.x - 6} y={VP.y - 6} width={12} height={12} rx={2} fill={PAL.yellow} opacity={toB > 0.01 ? 1 : 0} />
          </svg>
        </AbsoluteFill>
      ) : null}

      {/* C · the machine (behind the chip) */}
      {toC > 0.01 ? (
        <AbsoluteFill style={{ opacity: Math.min(1, toC * 1.5), transform: `translateY(${(1 - toC) * 260}px)` }}>
          <svg width={1920} height={1080} style={SVG}>
            <defs>
              <linearGradient id="s22beam" x1="0" x2="0" y1="1" y2="0">
                <stop offset="0" stopColor={PAL.purple} stopOpacity={0.9} />
                <stop offset="1" stopColor={PAL.purple} stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <ellipse cx={960} cy={1000} rx={900} ry={80} fill={rgba(PAL.violet, 0.5)} filter="url(#ab-blur30)" />
            <path d={`M 900 660 L 1020 660 L 990 ${chipY + 70} L 930 ${chipY + 70} Z`} fill="url(#s22beam)" />
            <EuvMachine x={300} y={1010} s={0.88} glow={1} t={t / 60} keyLight="#D8E6FF" ambient={PAL.violet} pipes={false} id="s22m" />
          </svg>
        </AbsoluteFill>
      ) : null}

      {/* B · the chip and its die */}
      {toB > 0.01 ? (
        <AbsoluteFill style={{ opacity: Math.min(1, toB * 2) }}>
          <svg width={1920} height={1080} style={SVG}>
            <AskDefs />
            <g transform={`translate(${chipX} ${chipY}) scale(${chipScale})`}>
              <rect x={-330} y={-330} width={660} height={660} rx={40} fill={rgba(PAL.purple, 0.35)} filter="url(#ab-blur30)" />
              {/* pins */}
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
              {/* the die: switches */}
              {Array.from({ length: 24 * 24 }, (_, n) => {
                const c = n % 24;
                const r = Math.floor(n / 24);
                const on = rand(`sw${n}-${Math.floor((t + n * 3) / 7)}`) > 0.5;
                const x = -168 + c * 14.6;
                const y = -168 + r * 14.6;
                const scanned = scan > 0 && r / 24 < scan;
                return <rect key={n} x={x} y={y} width={11} height={11} rx={2} fill={on ? (scanned ? PAL.purple : cyc(c + r)) : rgba(PAL.white, 0.08)} opacity={0.35 + 0.65 * dieMix} />;
              })}
              {scan > 0 && scan < 1 ? <rect x={-200} y={-170 + scan * 340 - 8} width={400} height={16} fill={PAL.purple} opacity={0.9} filter="url(#ab-blur6)" /> : null}
              {/* switch close-up callout */}
              {toDie > 0.3 && toC < 0.5 ? (
                <g transform="translate(240 -230)" opacity={Math.min(1, (toDie - 0.3) * 2) * (1 - toC * 2)}>
                  <circle r={90} fill={rgba(PAL.ink, 0.92)} stroke={PAL.lime} strokeWidth={6} />
                  <rect x={-50} y={-20} width={100} height={40} rx={20} fill={rgba(PAL.white, 0.15)} />
                  {(() => {
                    const on = Math.floor(t / 14) % 2 === 0;
                    return (
                      <g>
                        <circle cx={on ? 26 : -26} cy={0} r={18} fill={on ? PAL.lime : PAL.sky} />
                        <text y={60} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={26} fill={on ? PAL.lime : PAL.sky}>{on ? "ON" : "OFF"}</text>
                      </g>
                    );
                  })()}
                </g>
              ) : null}
            </g>
          </svg>
        </AbsoluteFill>
      ) : null}

      {/* overlays */}
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        {cal.opacity > 0.01 && toB < 0.6 ? (
          <div style={{ position: "absolute", left: 230, top: 210, transform: `translate(-50%, -50%) translate(${cal.x}px, ${cal.y}px) scale(${cal.scale})`, opacity: cal.opacity * (1 - toB * 1.6), width: 220, borderRadius: 24, overflow: "hidden", background: PAL.white, boxShadow: `0 14px 0 ${shade(PAL.violet, 0.4)}`, fontFamily: FONT, fontWeight: 900, textAlign: "center" }}>
            <div style={{ background: PAL.pink, color: PAL.white, fontSize: 30, padding: "8px 0", letterSpacing: 4 }}>MONTH {month + 1}</div>
            <div style={{ color: PAL.night, fontSize: 84, padding: "6px 0 10px", transform: `rotateX(${((frame * 3) % 30) < 6 && frame < L(W6.each) ? 40 : 0}deg)` }}>{MONTHS[month]}</div>
          </div>
        ) : null}
        {tens.opacity > 0.01 && toB < 0.5 ? (
          <div style={{ position: "absolute", left: 960, top: 980, transform: `translate(-50%, -50%) translate(${tens.x}px, ${tens.y}px) scale(${tens.scale})`, opacity: tens.opacity * (1 - toB * 2), padding: "10px 36px", borderRadius: 999, background: rgba(PAL.ink, 0.9), border: `4px solid ${PAL.cyan}`, color: PAL.cyan, fontFamily: FONT, fontWeight: 900, fontSize: 44, letterSpacing: 3, whiteSpace: "nowrap" }}>
            TENS OF THOUSANDS OF CHIPS · AT ONCE
          </div>
        ) : null}
        {bil.opacity > 0.01 && toC < 0.6 ? (
          <div style={{ position: "absolute", left: 960, top: 90, transform: `translate(-50%, -50%) translate(${bil.x}px, ${bil.y}px) scale(${bil.scale})`, opacity: bil.opacity * (1 - toC * 1.6), padding: "10px 36px", borderRadius: 999, background: rgba(PAL.ink, 0.9), border: `4px solid ${PAL.lime}`, color: PAL.lime, fontFamily: FONT, fontWeight: 900, fontSize: 44, letterSpacing: 3, whiteSpace: "nowrap" }}>
            BILLIONS OF SWITCHES · EACH CHIP
          </div>
        ) : null}
        {printedE.opacity > 0.01 ? (
          <div style={{ position: "absolute", left: 960, top: 90, transform: `translate(-50%, -50%) translate(${printedE.x}px, ${printedE.y}px) scale(${printedE.scale})`, opacity: printedE.opacity, padding: "10px 36px", borderRadius: 999, background: rgba(PAL.ink, 0.9), border: `4px solid ${PAL.purple}`, color: mix(PAL.purple, PAL.white, 0.4), fontFamily: FONT, fontWeight: 900, fontSize: 46, letterSpacing: 3, whiteSpace: "nowrap", boxShadow: `0 0 50px ${rgba(PAL.purple, 0.5)}` }}>
            PRINTED WITH LIGHT
          </div>
        ) : null}
      </AbsoluteFill>
      <Bokeh seed="s22b" n={20} colors={[PAL.purple, PAL.cyan, PAL.pink]} rMin={6} rMax={18} opacity={0.25} blur={5} />
      <Motes seed="s22m" n={36} color={PAL.purple} t={t} size={2.4} opacity={0.3} />
      <Grade shadows={PAL.plum} highlights={PAL.purple} strength={0.24} />
    </TactileStage>
  );
};
