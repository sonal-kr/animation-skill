/**
 * S40 · Plenty Tried (global 23762–23912, offset 23762) — Part 11 opens on S39's last frame: S39 plays on past its
 * end (the machine strobes, she breathes), the lasers · tin · mirrors pills drop away. "Plenty tried.": her amber "?"
 * lifts off to the centre, flipping like a coin; edge-on it becomes a brass survey benchmark disc that slams face-on
 * (the clean room behind it drains to sepia and dims: we are going back in time). The engraving cascades in:
 * CHAPTER FOUR · ▲ · WHY · ONLY ONE · ELEVATION IN YEARS. A sheen crosses the brass, the ▲ (a survey mark, and the
 * mountain of the next scene) warms with a violet point of light; zDive into the ▲.
 */
import React from "react";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { ImpactBurst, springAt, breathe } from "../../../components/hybrid-kit";
import { Grade, SVG } from "../props/cine";
import { BenchmarkDisc, BRASS } from "../props/history";
import { S39ItsOwnFloor, QMark, S39_Q } from "./S39-ItsOwnFloor";
import { P10, P11, W11 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const TAIL = P10.S39.duration; // S39's local frame at S40's frame 0
const Q_C = { x: S39_Q.left + 48, y: S39_Q.top + 96 }; // the glyph's centre
const DISC = { cx: 960, cy: 540, r: 450 };
export const S40_MARK = { x: 960, y: DISC.cy - 158 };

export const S40PlentyTried: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = (g: number) => g - P11.S40.offset;

  // the "?" travels to the centre, growing and flipping; edge-on it hands over to the disc
  const SWAP = L(W11.tried) + 2;
  const move = springAt(frame, fps, "TACTILE_WEIGHT", 4);
  const theta = interpolate(frame, [8, SWAP], [0, 2.5 * Math.PI], { ...clamp, easing: (x) => x * x * (3 - 2 * x) });
  const qScale = 1 + 1.7 * move;
  const qFlip = Math.cos(theta);

  // the disc completes the flip and slams in
  const flipIn = interpolate(frame, [SWAP, SWAP + 9], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) * (1 - x) });
  const slam = springAt(frame, fps, "HEAVY_SLAM", SWAP - 4);
  const IMPACT = SWAP + 9;
  const discS = 0.62 + 0.38 * slam;
  const reveal = [L(W11.tried) + 12, L(W11.tried) + 20, L(W11.tried) + 25, L(W11.tried) + 30, L(W11.tried) + 16].map((d) => springAt(frame, fps, "SNAPPY_POP", d));
  const sheen = interpolate(frame, [L(W11.triedEnd), L(W11.idea) + 10], [0, 1], clamp);
  const mark = interpolate(frame, [L(W11.idea) - 12, L(W11.idea) + 14], [0, 1], clamp);

  // the room behind: sepia, dimmer, defocused; it jolts on the impact
  const dim = interpolate(frame, [6, IMPACT], [0, 1], clamp);
  const jolt = frame >= IMPACT ? Math.exp(-(frame - IMPACT) / 6) * Math.sin((frame - IMPACT) * 2.4) : 0;
  const push = 1 + 0.06 * interpolate(frame, [IMPACT, P11.S40.duration], [0, 1], clamp) + 0.004 * breathe(frame, fps, 4, "s40");
  const drift = Math.sin(frame / 34) * 0.6;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0A0710" }}>
      <AbsoluteFill style={{ filter: `sepia(${0.85 * dim}) saturate(${1 - 0.25 * dim}) brightness(${1 - 0.5 * dim}) blur(${3 * dim}px)`, transform: `translate(${jolt * 10}px, ${jolt * 7}px) scale(${1 + 0.02 * dim})` }}>
        <Sequence from={-TAIL} layout="none">
          <AbsoluteFill>
            <S39ItsOwnFloor tail={TAIL} />
          </AbsoluteFill>
        </Sequence>
      </AbsoluteFill>

      {/* the "?" (same element S39 drew) */}
      {frame < SWAP ? (
        <QMark p={1} extra={`translate(${(960 - Q_C.x) * move}px, ${(540 - Q_C.y) * move}px) scale(${qScale}) scaleX(${qFlip})`} />
      ) : null}

      {/* the disc */}
      {frame >= SWAP ? (
        <AbsoluteFill style={{ transform: `scale(${push}) rotate(${drift}deg)`, transformOrigin: "960px 540px" }}>
          <svg width={1920} height={1080} style={SVG}>
            <g transform={`translate(${DISC.cx} ${DISC.cy}) scale(${discS * Math.max(0.02, flipIn)} ${discS}) translate(${-DISC.cx} ${-DISC.cy})`}>
              <BenchmarkDisc cx={DISC.cx} cy={DISC.cy} r={DISC.r} light={reveal[1]} sheen={sheen} reveal={reveal} id="s40d" />
            </g>
            {/* a violet point of light wakes in the ▲ */}
            {mark > 0.01 ? (
              <g style={{ mixBlendMode: "screen" }}>
                <circle cx={S40_MARK.x} cy={S40_MARK.y + 6} r={60 * mark} fill="#B46BFF" opacity={0.35 * mark} style={{ filter: "blur(16px)" }} />
                <circle cx={S40_MARK.x} cy={S40_MARK.y + 6} r={9 * mark} fill="#F2E2FF" />
              </g>
            ) : null}
          </svg>
          <ImpactBurst at={IMPACT} x={DISC.cx} y={DISC.cy} color={BRASS.hi} radius={560} flatten={1} particles={16} seed="s40disc" />
        </AbsoluteFill>
      ) : null}
      <Grade shadows="#2A1606" highlights="#FFF2D8" strength={0.25 * dim} />
    </AbsoluteFill>
  );
};
