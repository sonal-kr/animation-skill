/**
 * S57 · A Rounding Error (global 37440–38100, offset 37440)
 * lavaHeat · one continuous log-zoom out: a single glowing tile → the sunlit face of Earth cut into 10,000 equal
 * tiles → Earth a speck beside the Sun.
 * "Humanity's 20 trillion watts of waste heat": we open on ONE tile, glowing red, gold sunlit tiles round it
 * (chip: our waste heat · 20 trillion W). "Is less than a hundredth of a percent of the sunlight hitting Earth": the
 * camera pulls back and back — the tile is one of 10,000 equal tiles of sunlight over Earth's disc (chip: 1 tile in
 * 10,000 · ≈ 0.01 %). "Next to the Sun": keep pulling back, Earth shrinks to a dot, the Sun swells in from the left
 * pouring light. "It's a rounding error": the Sun's output as a long number; our 20 trillion rolls in as a single red
 * "2" deep in the zeros, then rounds away to 0; a "rounding error" stamp.
 * Exit: matchMorph(Sun → the small yellow star on her catalogue card) → S58.
 */
import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, KineticWrapper, springAt } from "../../../components/hybrid-kit";
import { Chip, EarthMarble, FONT } from "../props/space";
import { TEARTH, TILE, TileGrid, hotTileCentre, LongNumber, circlePath } from "../props/lookback";
import { P15, W15 } from "../cues";

const o = P15.S57.offset;
const L = (g: number) => g - o;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const HOT = hotTileCentre();
const SUN = { x: -4300, y: 560, r: 3300 };
const K0 = 56, K1 = 44, K3 = 0.1;
const C3 = { x: -2600, y: 560 };
/** the Sun on screen at the end (morph source) */
export const S57_SUN_PATH = circlePath(960 + (SUN.x - C3.x) * K3, 540 + (SUN.y - C3.y) * K3, SUN.r * K3);
/** 3.828 × 10^26 W, with humanity's 2 × 10^13 W landing at index 17 */
const DIGITS = "382,800,000,000,020,000,000,000,000 W";
const HI_AT = 17;

export const S57ARoundingError: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const tA = interpolate(frame, [0, L(W15.less) - 4], [0, 1], clamp);
  const tB = interpolate(frame, [L(W15.less) - 4, L(W15.earthEnd)], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const tC = interpolate(frame, [L(W15.next) - 8, L(W15.sun) + 24], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  let K: number, c: { x: number; y: number };
  if (tC > 0) {
    K = Math.exp(Math.log(K3) * tC);
    const w = (1 - K) / (1 - K3);
    c = { x: TEARTH.x + (C3.x - TEARTH.x) * w, y: TEARTH.y + (C3.y - TEARTH.y) * w };
  } else {
    K = Math.exp(Math.log(K0) + (Math.log(K1) - Math.log(K0)) * tA + (0 - Math.log(K1)) * tB);
    const w = (1 - K / K1) / (1 - 1 / K1);
    const ww = Math.max(0, Math.min(1, w));
    c = { x: HOT.x + (TEARTH.x - HOT.x) * ww, y: HOT.y + (TEARTH.y - HOT.y) * ww };
  }
  const worldT: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: `translate(${960 - c.x * K}px, ${540 - c.y * K}px) scale(${K})`, transformOrigin: "0 0" };
  const hotS = { x: 960 + (HOT.x - c.x) * K, y: 540 + (HOT.y - c.y) * K };
  const gridO = interpolate(K, [0.35, 0.9], [0, 1], clamp);
  const pin = interpolate(frame, [L(W15.percent) - 10, L(W15.percent) + 6, L(W15.next) - 6, L(W15.next) + 10], [0, 1, 1, 0], clamp);
  const sunIn = interpolate(frame, [L(W15.next) - 8, L(W15.sun)], [0, 1], clamp);
  const numIn = Math.min(1.05, springAt(frame, fps, "SNAPPY_POP", L(W15.sun) - 6));
  const add = interpolate(frame, [L(W15.sun) + 14, L(W15.sun) + 26], [0, 1], clamp);
  const round = interpolate(frame, [L(W15.rounding) + 2, L(W15.rounding) + 16], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const flare = 0.5 + 0.5 * Math.sin(frame / 13);

  return (
    <TactileStage mode="lavaHeat" camera={{ x: 0, y: 0, push: 0, roll: 0 }} baseColor="#14060A" palette={{ shadow: "#0A0306", accents: ["#FFC56A", "#E0303A", "#7FF5EA"] }} vignette={0.5}>
      <DepthLayer depth="background" parallax={0}>
        <div style={{ position: "absolute", inset: -100, background: "radial-gradient(ellipse at 40% 50%, #3A1418 0%, #1A080E 55%, #0A0306 100%)" }} />
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {Array.from({ length: 90 }, (_, i) => (
            <circle key={i} cx={(i * 211.7) % 1920} cy={(i * 97.3) % 1080} r={1 + (i % 3) * 0.6} fill="#FFE9D6" opacity={0.25 + 0.25 * Math.abs(Math.sin(frame / 40 + i))} />
          ))}
        </svg>
      </DepthLayer>
      <DepthLayer depth="subject" parallax={0}>
        <div style={worldT}>
          {/* the Sun, far to the left, and its light pouring toward Earth */}
          {sunIn > 0.001 ? (
            <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
              <defs>
                <radialGradient id="s57-sun" cx="0.5" cy="0.5" r="0.5">
                  <stop offset="0" stopColor="#FFF8DA" />
                  <stop offset="0.6" stopColor="#FFD24A" />
                  <stop offset="0.92" stopColor="#FF9A2A" />
                  <stop offset="1" stopColor="#F06A1A" />
                </radialGradient>
                <radialGradient id="s57-corona" cx="0.5" cy="0.5" r="0.5">
                  <stop offset="0.75" stopColor="#FFB23A" stopOpacity={0.45} />
                  <stop offset="1" stopColor="#FF7A2A" stopOpacity={0} />
                </radialGradient>
              </defs>
              <circle cx={SUN.x} cy={SUN.y} r={SUN.r * (1.25 + 0.03 * flare)} fill="url(#s57-corona)" />
              <circle cx={SUN.x} cy={SUN.y} r={SUN.r} fill="url(#s57-sun)" />
              {Array.from({ length: 30 }, (_, i) => {
                const a = (i / 30) * Math.PI * 2;
                const d = SUN.r * (0.3 + ((i * 0.37) % 0.6));
                return <circle key={i} cx={SUN.x + Math.cos(a + frame / 300) * d} cy={SUN.y + Math.sin(a + frame / 300) * d} r={SUN.r * 0.09} fill="#FFE58A" opacity={0.4} />;
              })}
              {Array.from({ length: 9 }, (_, i) => {
                const yy = TEARTH.y + (i - 4) * 110;
                const x0 = SUN.x + Math.sqrt(Math.max(0, SUN.r * SUN.r - (yy - SUN.y) ** 2));
                return <line key={i} x1={x0 + 80} y1={yy} x2={TEARTH.x - 420} y2={TEARTH.y + (i - 4) * 70} stroke="#FFE36A" strokeWidth={14} strokeDasharray="160 120" strokeDashoffset={-frame * 30} strokeLinecap="round" opacity={0.45 * sunIn} />;
              })}
            </svg>
          ) : null}
          <EarthMarble x={TEARTH.x} y={TEARTH.y} r={TEARTH.r} spin={frame * 0.0006} />
          <TileGrid frame={frame} gold={1} grid={gridO} hot={1} stroke={Math.min(0.5, 1.3 / K)} />
        </div>
        {/* a ring round the one red tile once it's tiny */}
        {pin > 0.01 ? (
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: pin }}>
            <circle cx={hotS.x} cy={hotS.y} r={Math.max(26, TILE * K * 2.2)} fill="none" stroke="#FFF3DE" strokeWidth={5} />
            <line x1={hotS.x - 30} y1={hotS.y - 30} x2={hotS.x - 130} y2={hotS.y - 150} stroke="#FFF3DE" strokeWidth={5} strokeLinecap="round" />
            <text x={hotS.x - 140} y={hotS.y - 166} textAnchor="end" fontFamily={FONT} fontWeight={900} fontSize={48} fill="#FFF3DE">
              us
            </text>
          </svg>
        ) : null}
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        <KineticWrapper delay={L(W15.trillion) - 6} exitAt={L(W15.less) - 6} preset="HEAVY_SLAM" style={{ left: 960, top: 140 }} origin="50% 50%" from={{ x: 0, y: -30 }}>
          <div style={{ transform: "translate(-50%, -50%)" }}>
            <Chip text="our waste heat · 20 trillion W" size={50} color="#FFF3DE" bg="#E0303A" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
        <KineticWrapper delay={L(W15.hundredth) - 4} exitAt={L(W15.next) - 8} preset="HEAVY_SLAM" style={{ left: 960, top: 1000 }} origin="50% 50%">
          <div style={{ transform: "translate(-50%, -50%)" }}>
            <Chip text="1 tile of sunlight in 10,000 · ≈ 0.01 %" size={46} color="#2A0E0A" bg="#FFD24A" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
        {/* the Sun + us as one long number */}
        {numIn > 0.01 ? (
          <div style={{ position: "absolute", left: 960, top: 930, transform: `translate(-50%, -50%) scale(${numIn})`, opacity: Math.min(1, numIn * 1.4), padding: "14px 34px 18px", borderRadius: 26, background: "rgba(20,6,10,0.88)", border: "4px solid #FFD24A", textAlign: "center" }}>
            <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 26, letterSpacing: "0.1em", color: "#FFD24A", marginBottom: 4 }}>THE SUN + US, IN WATTS</div>
            <LongNumber digits={DIGITS} hiAt={HI_AT} hi={1} add={add} round={round} size={50} color="#FFF3DE" />
          </div>
        ) : null}
        <KineticWrapper delay={L(W15.error) - 4} preset="HEAVY_SLAM" style={{ left: 1440, top: 700 }} origin="50% 50%">
          <div style={{ transform: "translate(-50%, -50%) rotate(-8deg)", fontFamily: FONT, fontWeight: 900, fontSize: 52, letterSpacing: "0.06em", textTransform: "uppercase", color: "#E0303A", border: "7px solid #E0303A", borderRadius: 16, padding: "4px 24px", background: "rgba(255,243,222,0.92)" }}>
            rounding error
          </div>
        </KineticWrapper>
      </DepthLayer>
    </TactileStage>
  );
};
