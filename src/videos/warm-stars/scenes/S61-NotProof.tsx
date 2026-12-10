/**
 * S61 · Not Proof (global 39049–39271, offset 39049)
 * voidNight · tight on our small yellow star (the "us" of S60) → one smooth pull back to the neighbourhood → slow drift.
 * "So a quiet sky": S58's red EMPTY stamp lands on us, then ripples out over every star around us — by our test the
 * whole sky is empty.
 * "Doesn't prove": OUR stamp peels off and falls away: underneath, the pale-blue dot and "us" — we are right here.
 * "We're alone": the ripple runs back out from us and every other EMPTY flips over to a lavender "?".
 * Exit: whip(right) → S62.
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { TactileStage, DepthLayer, KineticWrapper, Glow, springAt, springTrack, breathe, rand } from "../../../components/hybrid-kit";
import { Chip, FONT } from "../props/space";
import { circlePath } from "../props/lookback";
import { P16, W16 } from "../cues";

const o = P16.S61.offset;
const L = (g: number) => g - o;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const C = (p: number, wx: number, wy: number) => {
  const s = Math.exp(0.9 * p);
  return { x: s * (wx - 960), y: s * (wy - 540), push: p };
};
const SVG: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };

const SUN = { x: 960, y: 560, r: 22 };
const P0 = 0.9;
/** our star at S61's first frame (morph target) */
export const S61_STAR_PATH = circlePath(960, 540, SUN.r * Math.exp(0.9 * P0));

const HUES = ["#FF8A5A", "#FF6A4A", "#FFB45A", "#FFE9A6", "#F2EEFF", "#FF9A7A", "#C9D8FF"];
const NEAR = (() => {
  const out: { x: number; y: number; r: number; c: string; d: number }[] = [];
  for (let i = 0; out.length < 20 && i < 400; i++) {
    const x = rand(`s61x${i}`, 120, 1800), y = rand(`s61y${i}`, 190, 1000);
    const d = Math.hypot(x - SUN.x, y - SUN.y);
    if (d < 230) continue;
    if (out.some((q) => Math.hypot(q.x - x, q.y - y) < 230)) continue;
    out.push({ x, y, r: rand(`s61r${i}`, 6, 12), c: HUES[i % HUES.length], d });
  }
  return out;
})();
const DMAX = Math.max(...NEAR.map((q) => q.d));

/** a little rubber stamp: `flip` 0..1 turns EMPTY over to "?" */
const Stamp: React.FC<{ x: number; y: number; pop: number; flip: number; s?: number }> = ({ x, y, pop, flip, s = 1 }) => {
  if (pop <= 0.01) return null;
  const sx = Math.abs(Math.cos(flip * Math.PI));
  const q = flip > 0.5;
  const col = q ? "#B3A4F5" : "#E0303A";
  return (
    <g transform={`translate(${x} ${y}) rotate(-9) scale(${(2 - Math.min(1, pop)) * s * sx} ${(2 - Math.min(1, pop)) * s})`} opacity={Math.min(1, pop * 2)}>
      {q ? (
        <g>
          <circle r={26} fill="rgba(20,10,40,0.6)" stroke={col} strokeWidth={5} />
          <text y={12} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={36} fill={col}>?</text>
        </g>
      ) : (
        <g>
          <rect x={-58} y={-20} width={116} height={40} rx={8} fill="rgba(40,8,16,0.45)" stroke={col} strokeWidth={4.5} />
          <text y={9} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={25} fill={col} letterSpacing="0.1em">EMPTY</text>
        </g>
      )}
    </g>
  );
};

export const S61NotProof: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cam = springTrack(frame, fps, [
    { frame: 0, value: C(P0, SUN.x, SUN.y) },
    { frame: L(W16.so2) - 14, value: C(-0.08, 960, 590), preset: "TACTILE_WEIGHT" as const },
  ]);
  const drift = interpolate(frame, [0, 222], [0, 40], clamp);

  // our stamp peels off on "doesn't prove"
  const peel = interpolate(frame, [L(W16.doesnt) - 4, L(W16.prove) + 10], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const ourStamp = springAt(frame, fps, "HEAVY_SLAM", L(W16.quiet) - 14);
  // "us" is visible from the morph (S60's tag), hidden under the stamp, and pops back when the stamp peels away
  const usPop = frame < L(W16.quiet) - 10 ? 1 : Math.min(1.1, springAt(frame, fps, "ELASTIC_SQUASH", L(W16.prove) - 6));

  return (
    <TactileStage mode="voidNight" camera={{ x: cam.x + drift, y: cam.y, push: cam.push, roll: 0.3 * breathe(frame, fps, 9, "s61roll") }} baseColor="#05040F" palette={{ shadow: "#020108", accents: ["#FFE36A", "#E0303A", "#B3A4F5"] }} vignette={0.55}>
      <DepthLayer depth="background" parallax={0.4}>
        <svg width={1920} height={1080} style={SVG}>
          <defs>
            <radialGradient id="s61-band" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="#2A1E6A" stopOpacity={0.5} />
              <stop offset="1" stopColor="#2A1E6A" stopOpacity={0} />
            </radialGradient>
          </defs>
          <ellipse cx={960} cy={560} rx={1700} ry={520} fill="url(#s61-band)" transform="rotate(-12 960 560)" />
          {Array.from({ length: 260 }, (_, i) => (
            <circle key={i} cx={rand(`s61bx${i}`, -400, 2320)} cy={rand(`s61by${i}`, -300, 1380)} r={rand(`s61br${i}`, 0.8, 2.2)} fill={i % 6 ? "#C9C2FF" : "#FFF3E6"} opacity={0.2 + 0.3 * Math.abs(Math.sin(frame / 40 + i * 1.7))} />
          ))}
        </svg>
      </DepthLayer>
      <DepthLayer depth="subject" parallax={1}>
        {NEAR.map((q, i) => (
          <Glow key={i} x={q.x} y={q.y} radius={q.r * 2.2} color={q.c} core="#FFFFFF" intensity={0.35} halo={2.6} />
        ))}
        <Glow x={SUN.x} y={SUN.y} radius={SUN.r * 2.4} color="#FFD24A" core="#FFFBEA" intensity={0.6} halo={3} />
        <svg width={1920} height={1080} style={SVG}>
          {NEAR.map((q, i) => (
            <circle key={i} cx={q.x} cy={q.y} r={q.r} fill={q.c} />
          ))}
          <circle cx={SUN.x} cy={SUN.y} r={SUN.r} fill="#FFE36A" />
          <circle cx={SUN.x - 6} cy={SUN.y - 7} r={SUN.r * 0.45} fill="#FFFBEA" opacity={0.8} />
          {/* us: the pale-blue dot, revealed when our stamp peels away */}
          {usPop > 0.01 ? (
            <g>
              <ellipse cx={SUN.x} cy={SUN.y} rx={48} ry={20} fill="none" stroke="#7FB8FF" strokeWidth={2} strokeDasharray="4 6" opacity={0.6 * Math.min(1, usPop)} />
              <circle cx={SUN.x + Math.cos(frame / 14) * 48} cy={SUN.y + Math.sin(frame / 14) * 20} r={7 * Math.min(1.1, usPop)} fill="#7FB8FF" />
              <g transform={`translate(${SUN.x + 46} ${SUN.y - 46}) scale(${usPop})`}>
                <rect x={0} y={-34} width={74} height={44} rx={13} fill="#7FB8FF" />
                <text x={37} y={-3} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={29} fill="#0E1A3A">us</text>
              </g>
            </g>
          ) : null}
          {/* everybody else's stamps: EMPTY rippling out, then flipping to "?" rippling out from us */}
          {NEAR.map((q, i) => {
            const t = q.d / DMAX;
            const pop = springAt(frame, fps, "HEAVY_SLAM", L(W16.quiet) - 4 + t * 30);
            const flip = interpolate(frame, [L(W16.alone) - 14 + t * 26, L(W16.alone) - 4 + t * 26], [0, 1], clamp);
            return <Stamp key={i} x={q.x + 4} y={q.y - q.r - 30} pop={pop} flip={flip} s={0.95} />;
          })}
          {/* our own stamp, carried over from S58, peeling off and falling away */}
          {peel < 0.99 && ourStamp > 0.01 ? (
            <g transform={`translate(${-60 * peel} ${240 * peel * peel}) rotate(${-50 * peel} ${SUN.x} ${SUN.y})`} opacity={1 - peel}>
              <Stamp x={SUN.x} y={SUN.y + 2} pop={ourStamp} flip={0} s={1.15} />
            </g>
          ) : null}
        </svg>
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        <KineticWrapper delay={L(W16.quiet) - 6} preset="SNAPPY_POP" style={{ left: 930, top: 110 }} origin="100% 50%" from={{ x: -20, y: 0 }}>
          <div style={{ transform: "translate(-100%, -50%)" }}>
            <Chip text="a quiet sky" size={56} color="#F2EEFF" bg="#2A1E5A" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
        <KineticWrapper delay={L(W16.prove) - 6} preset="HEAVY_SLAM" style={{ left: 960, top: 110 }} origin="0% 50%" from={{ x: 20, y: 0 }}>
          <div style={{ transform: "translate(0, -50%)" }}>
            <Chip text="≠ we're alone" size={56} color="#1A0E3A" bg="#B3A4F5" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
      </DepthLayer>
    </TactileStage>
  );
};
