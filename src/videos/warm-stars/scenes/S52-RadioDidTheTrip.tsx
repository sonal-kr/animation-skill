/**
 * S52 · Radio Did the Trip (global 34596–34832, offset 34596)
 * dayBloom · a golden-hour desert ARRAY of radio dishes in a long receding line · crane up from among the dishes to
 * the sky point they aim at. (S06 was a side-scroll past dishes of different eras; S13 a snowy 1964 observatory — this
 * is today's array, in daylight, all moving together.)
 * "In real life": the whip lands on the array, dishes pointing every which way. "Radio telescopes": they swivel one
 * after another, in a ripple, until all aim at one point in the sky — a reticle on a tiny red star tagged G. "Did that
 * trip for us": a dotted ghost of her toy probe flies off toward G and fades, while radio waves come back down along
 * the same line into the dishes.
 * Exit: zDive(the sky point, G) → S53.
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, KineticWrapper, springAt, springTrack, rand } from "../../../components/hybrid-kit";
import { Chip } from "../props/space";
import { Dish } from "../props/radio";
import { LetterTag } from "../props/hotdogs";
import { ProbeG } from "../props/probe";
import { P14, W14 } from "../cues";

const o = P14.S52.offset;
const L = (g: number) => g - o;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const C = (p: number, wx: number, wy: number) => {
  const s = Math.exp(0.9 * p);
  return { x: s * (wx - 960), y: s * (wy - 540), push: p };
};
const SKYPT = { x: 1400, y: 190 };
/** the dishes: front-left big → back-right small (ground line rises with distance) */
const DISHES = Array.from({ length: 7 }, (_, i) => {
  const t = i / 6;
  return { x: 330 + 1250 * Math.pow(t, 0.8), y: 1010 - 250 * Math.pow(t, 0.7), s: 0.95 - 0.68 * Math.pow(t, 0.6), wild: rand(`s52w${i}`, -55, 35) };
});
const aimAt = (d: (typeof DISHES)[number]) => {
  const yoke = { x: d.x, y: d.y - 280 * d.s };
  return (Math.atan2(SKYPT.x - yoke.x, yoke.y - SKYPT.y) * 180) / Math.PI;
};
const CAM_END = C(0.2, 1150, 430);
/** the sky point on screen at S52's last frame — the zDive dives here */
export const S52_SKY_FOCUS = (() => {
  const s = Math.exp(0.9 * CAM_END.push);
  return { x: (960 - CAM_END.x + s * (SKYPT.x - 960)) / 1920, y: (540 - CAM_END.y + s * (SKYPT.y - 540)) / 1080 };
})();

export const S52RadioDidTheTrip: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sp = (at: number, preset: "SNAPPY_POP" | "HEAVY_SLAM" | "TACTILE_WEIGHT" | "ELASTIC_SQUASH" = "TACTILE_WEIGHT") => springAt(frame, fps, preset, at);

  const cam = springTrack(frame, fps, [
    { frame: 0, value: C(0.12, 800, 700) },
    { frame: L(W14.radio) - 10, value: C(0.05, 960, 580), preset: "TACTILE_WEIGHT" as const },
    { frame: L(W14.did) - 6, value: CAM_END, preset: "TACTILE_WEIGHT" as const },
  ]);
  const tag = Math.min(1.08, sp(L(W14.telescopes) + 6, "HEAVY_SLAM"));
  const trip = interpolate(frame, [L(W14.did) - 4, L(W14.usEnd) + 4], [0, 1], clamp);
  const waves = interpolate(frame, [L(W14.trip) - 10, L(W14.trip)], [0, 1], clamp);
  const ghost = { x: 700 + (SKYPT.x - 700) * trip, y: 640 + (SKYPT.y - 640) * trip - 160 * Math.sin(trip * Math.PI) };

  return (
    <TactileStage mode="dayBloom" camera={{ ...cam, roll: 0 }} baseColor="#F6C98A" palette={{ shadow: "#5A2A3A", accents: ["#2FD5C8", "#FF6A3A", "#FFE9A6"] }} vignette={0.25}>
      <DepthLayer depth="background" parallax={0.3}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <defs>
            <linearGradient id="s52-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#4FA8E8" />
              <stop offset="0.55" stopColor="#9FD8F0" />
              <stop offset="1" stopColor="#FFE0B0" />
            </linearGradient>
            <radialGradient id="s52-sun" cx="0.15" cy="0.75" r="0.5">
              <stop offset="0" stopColor="#FFF3C8" stopOpacity={0.9} />
              <stop offset="1" stopColor="#FFF3C8" stopOpacity={0} />
            </radialGradient>
          </defs>
          <rect x={-400} y={-400} width={2720} height={1880} fill="url(#s52-sky)" />
          <rect x={-400} y={-400} width={2720} height={1880} fill="url(#s52-sun)" />
          {/* far mesas */}
          <path d="M -400 760 L 120 760 L 180 690 L 460 680 L 520 760 L 1180 760 L 1240 650 L 1600 640 L 1680 760 L 2320 760 L 2320 1480 L -400 1480 Z" fill="#D9886A" />
          <path d="M 180 690 L 460 680 L 470 700 L 190 708 Z M 1240 650 L 1600 640 L 1610 662 L 1250 670 Z" fill="#F2B08A" />
        </svg>
      </DepthLayer>
      <DepthLayer depth="midground" parallax={0.7}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <rect x={-600} y={740} width={3200} height={900} fill="#EAB57A" />
          <rect x={-600} y={740} width={3200} height={20} fill="#F6CF98" />
          {Array.from({ length: 40 }, (_, i) => (
            <ellipse key={i} cx={rand(`s52bx${i}`, -400, 2400)} cy={rand(`s52by${i}`, 770, 1200)} rx={rand(`s52br${i}`, 12, 30)} ry={rand(`s52br${i}`, 5, 10)} fill="#B9844E" opacity={0.5} />
          ))}
        </svg>
      </DepthLayer>
      <DepthLayer depth="subject" parallax={1}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* the sky point: G with a reticle */}
          <g opacity={Math.min(1, tag)}>
            <circle cx={SKYPT.x} cy={SKYPT.y} r={9} fill="#E8402A" />
            <circle cx={SKYPT.x} cy={SKYPT.y} r={22} fill="#FF6A3A" opacity={0.25} />
            <circle cx={SKYPT.x} cy={SKYPT.y} r={46 * Math.min(1.1, tag)} fill="none" stroke="#1E0C66" strokeWidth={5} strokeDasharray="16 10" transform={`rotate(${frame} ${SKYPT.x} ${SKYPT.y})`} />
          </g>
          {/* radio waves coming down the line into the dishes */}
          {waves > 0.01
            ? DISHES.slice(0, 5).flatMap((d, i) =>
                [0, 1, 2].map((k) => {
                  const t = (((frame - L(W14.trip)) / 30 + k / 3 + i * 0.13) % 1 + 1) % 1;
                  const yoke = { x: d.x, y: d.y - 280 * d.s };
                  const p = { x: SKYPT.x + (yoke.x - SKYPT.x) * t, y: SKYPT.y + (yoke.y - SKYPT.y) * t };
                  const ang = (Math.atan2(yoke.y - SKYPT.y, yoke.x - SKYPT.x) * 180) / Math.PI;
                  return <path key={`${i}-${k}`} d="M 0 -26 A 26 26 0 0 1 0 26" transform={`translate(${p.x} ${p.y}) rotate(${ang}) scale(${0.6 + 0.8 * t})`} stroke="#1FA8B8" strokeWidth={6} fill="none" strokeLinecap="round" opacity={waves * Math.sin(t * Math.PI) * 0.9} />;
                }),
              )
            : null}
          {/* back to front, so near dishes overlap far ones */}
          {[...DISHES].reverse().map((d, ri) => {
            const i = DISHES.length - 1 - ri;
            const turn = Math.min(1.04, springAt(frame, fps, "TACTILE_WEIGHT", L(W14.radio) - 8 + i * 5));
            const aim = d.wild + (aimAt(d) - d.wild) * turn;
            return <Dish key={i} x={d.x} y={d.y} s={d.s} aim={aim} variant={i} />;
          })}
          {/* the ghost of her probe, flying the trip */}
          {trip > 0.01 && trip < 0.99 ? (
            <g opacity={Math.sin(trip * Math.PI) * 0.8}>
              <path d={`M 700 640 Q ${(700 + SKYPT.x) / 2} ${(640 + SKYPT.y) / 2 - 320} ${SKYPT.x} ${SKYPT.y}`} stroke="#1E0C66" strokeWidth={5} strokeDasharray="4 16" strokeLinecap="round" fill="none" opacity={0.6} />
              <ProbeG x={ghost.x} y={ghost.y} s={0.42 * (1 - 0.7 * trip)} rot={-20} frame={frame} id="s52ghost" />
            </g>
          ) : null}
        </svg>
        <LetterTag x={SKYPT.x + 70} y={SKYPT.y - 44} s={tag} text="G" />
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        <KineticWrapper delay={L(W14.radio) - 4} preset="HEAVY_SLAM" style={{ left: 120, top: 120 }} origin="0% 50%">
          <Chip text="radio telescopes" size={46} color="#FFFDF6" bg="#1E0C66" style={{ textTransform: "none" }} />
        </KineticWrapper>
      </DepthLayer>
    </TactileStage>
  );
};
