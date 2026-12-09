/**
 * S58 · Earth Looks Empty (global 38076–38431, offset 38076; Part 15 ends here)
 * magentaPlasma · locked-off on her catalogue card for the small yellow star, slow push.
 * The Sun of S57 lands on the card as the little yellow star inside the dashed "expected" ring (S40's test).
 * "No swarm. No glow.": her readout ticks ✗ swarm · none, ✗ warm glow · none (the probe readout of S49, now hers).
 * "By our own test": the fingerprint card from S30 slides in, hovers over the star — no match, it flashes red and
 * slides off. "Earth looks empty": a pale-blue dot "Earth" pops beside the star, then a red EMPTY stamp slams across
 * the card. Part 16 opens on her "So they'd scroll right past us?".
 */
import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, springAt } from "../../../components/hybrid-kit";
import { FONT } from "../props/space";
import { Fingerprint } from "../props/iras";
import { SunCard, circlePath } from "../props/lookback";
import { P15, W15 } from "../cues";

const o = P15.S58.offset;
const L = (g: number) => g - o;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const CS = 2.6;
const CARD = { x: 790, y: 540 };
/** the star on the card at S58's first frame (morph target) */
export const S58_STAR_PATH = circlePath(CARD.x, CARD.y + 8 * CS, 18 * CS);
export const S58_CARD = { ...CARD, s: CS };

const ROWS = [
  { text: "swarm · none", at: W15.swarm2 - 4 },
  { text: "warm glow · none", at: W15.glow - 4 },
];

export const S58EarthLooksEmpty: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const push = interpolate(frame, [0, 355], [0, 0.12], clamp);
  const star = { x: CARD.x, y: CARD.y + 8 * CS };
  // the fingerprint template: slides in, hovers over the star, no match (red flash), slides out
  const fpIn = interpolate(frame, [L(W15.by) - 8, L(W15.own) + 6], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const fpOut = interpolate(frame, [L(W15.earth2) - 10, L(W15.earth2) + 10], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const fpX = -400 + (star.x + 30 + 400) * fpIn + 1500 * fpOut;
  const miss = interpolate(frame, [L(W15.test) - 2, L(W15.test) + 6, L(W15.test) + 26], [0, 1, 0.35], clamp);
  const earthPop = Math.min(1.1, springAt(frame, fps, "ELASTIC_SQUASH", L(W15.earth2) - 6));
  const stamp = springAt(frame, fps, "HEAVY_SLAM", L(W15.empty) - 4);
  const panel = Math.min(1.04, springAt(frame, fps, "SNAPPY_POP", L(W15.no) - 8));

  return (
    <TactileStage mode="magentaPlasma" camera={{ x: 0, y: 0, push, roll: 0 }} baseColor="#14061E" palette={{ shadow: "#0A0310", accents: ["#B3A4F5", "#FFE36A", "#E0303A"] }} vignette={0.55}>
      <DepthLayer depth="background" parallax={0.4}>
        <div style={{ position: "absolute", inset: -120, background: "radial-gradient(ellipse at 50% 50%, #3A1450 0%, #1E0A30 55%, #0A0310 100%)" }} />
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {Array.from({ length: 24 }, (_, i) => (
            <line key={i} x1={0} y1={i * 48} x2={1920} y2={i * 48} stroke="#B3A4F5" strokeWidth={1} opacity={0.06} />
          ))}
        </svg>
      </DepthLayer>
      <DepthLayer depth="subject" parallax={1}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <g transform={`translate(${CARD.x} ${CARD.y}) scale(${CS})`}>
            <rect x={-206} y={-146} width={412} height={292} rx={14} fill="#B3A4F5" />
            <SunCard frame={frame} ring={1} id="s58card" />
          </g>
          {/* Earth: a pale-blue dot beside the star */}
          {earthPop > 0.01 ? (
            <g transform={`translate(${star.x + 170} ${star.y - 50}) scale(${earthPop})`}>
              <circle r={22} fill="#7FB8FF" opacity={0.25} />
              <circle r={9} fill="#7FB8FF" />
              <text x={20} y={-18} fontFamily={FONT} fontWeight={900} fontSize={34} fill="#CFE6FF">
                Earth
              </text>
            </g>
          ) : null}
        </svg>
        {/* the fingerprint template from S30: no match */}
        {fpIn > 0.01 && fpOut < 0.99 ? (
          <div style={{ position: "absolute", inset: 0 }}>
            <Fingerprint cx={fpX} cy={star.y} s={0.28} draw={1} frame={frame} card={1} />
            {miss > 0.01 ? (
              <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: miss }}>
                <rect x={fpX - 92} y={star.y - 106} width={184} height={226} rx={16} fill="none" stroke="#E0303A" strokeWidth={8} />
                <text x={fpX} y={star.y + 158} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={32} fill="#FF8A7A">
                  no match
                </text>
              </svg>
            ) : null}
          </div>
        ) : null}
        {/* her readout */}
        {panel > 0.01 ? (
          <div style={{ position: "absolute", left: 1390, top: 200, transform: `scale(${panel})`, transformOrigin: "0% 0%", opacity: Math.min(1, panel * 1.5), padding: "20px 28px 16px", borderRadius: 24, background: "rgba(16,6,30,0.9)", border: "4px solid #B3A4F5", fontFamily: FONT, color: "#F2EEFF" }}>
            <div style={{ fontWeight: 900, fontSize: 24, letterSpacing: "0.1em", color: "#B3A4F5", marginBottom: 8 }}>HER TEST</div>
            {ROWS.map((r, i) => {
              const v = Math.min(1.06, springAt(frame, fps, "SNAPPY_POP", L(r.at)));
              if (v <= 0.01) return null;
              return (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, fontWeight: 800, fontSize: 36, lineHeight: 1.4, transform: `translateX(${(1 - Math.min(1, v)) * -40}px)`, opacity: Math.min(1, v * 1.4) }}>
                  <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 40, height: 40, borderRadius: 20, background: "#E0303A", color: "#FFFFFF", fontSize: 28, fontWeight: 900, transform: `scale(${v})` }}>✗</span>
                  {r.text}
                </div>
              );
            })}
          </div>
        ) : null}
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        {stamp > 0.01 ? (
          <div style={{ position: "absolute", left: 790, top: 790, transform: `translate(-50%, -50%) rotate(-9deg) scale(${2.2 - 1.2 * Math.min(1, stamp)})`, opacity: Math.min(1, stamp * 2), fontFamily: FONT, fontWeight: 900, fontSize: 120, letterSpacing: "0.12em", color: "#E0303A", border: "14px solid #E0303A", borderRadius: 30, padding: "0 50px", background: "rgba(255,243,222,0.12)", textShadow: "0 0 30px rgba(224,48,58,0.4)" }}>
            EMPTY
          </div>
        ) : null}
      </DepthLayer>
    </TactileStage>
  );
};
