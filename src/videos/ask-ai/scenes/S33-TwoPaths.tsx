/**
 * S33 · Two Paths (global 23870–24905)
 *  · "When it adds numbers" → 36 + 59 slams in. "it runs two paths at once" → two glowing tubes split from it.
 *  · "One makes a rough estimate" → a blurry ≈ 90 rides the upper tube (ROUGH). "The other works out the exact last
 *    digit" → a crisp …5 rides the lower tube (EXACT LAST DIGIT). "Then they meet" → they merge into 95.
 *  · "But ask the AI how it did the sum" → the diagram slides left (INSIDE), a chat bubble asks; "it describes the
 *    method you learned in school. Carry the one." → a chalkboard with column addition, the carried 1 circled.
 *  · "That's not what happened inside" → NOT WHAT HAPPENED INSIDE stamped across the chalkboard.
 * Exit: whip left (into her room).
 */
import React from "react";
import { AbsoluteFill, interpolate, Easing, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, ImpactBurst, springAt, threePhaseEntry, rgba, shade } from "../../../components/hybrid-kit";
import { Bokeh, Grade, Motes, SVG, FONT } from "../../only-one/props/cine";
import { AskDefs } from "../props/blocks";
import { PAL } from "../props/palette";
import { Pill, Stamp } from "../props/ui";
import { P7, W7 } from "../cues";

const UP = "M 520 520 C 760 520, 820 300, 1060 300 S 1360 520, 1540 520";
const DN = "M 520 520 C 760 520, 820 740, 1060 740 S 1360 520, 1540 520";

export const S33TwoPaths: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = (g: number) => g - P7.S33.offset;
  const t = frame;

  const sum = threePhaseEntry({ frame, fps, delay: L(W7.adds2) - 8, preset: "HEAVY_SLAM", from: { x: 0, y: -60 } });
  const tubes = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W7.paths) - 10));
  const rough = interpolate(frame, [L(W7.rough) - 6, L(W7.meet) - 4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const exact = interpolate(frame, [L(W7.exact) - 10, L(W7.meet) - 4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const merged = Math.min(1.1, springAt(frame, fps, "HEAVY_SLAM", L(W7.meet) - 4));
  const shrink = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W7.but) - 6));
  const bubble = threePhaseEntry({ frame, fps, delay: L(W7.howDid) - 8, preset: "SNAPPY_POP", from: { x: 0, y: 30 } });
  const board = threePhaseEntry({ frame, fps, delay: L(W7.describes) - 8, preset: "HEAVY_SLAM", from: { x: 200, y: 0 } });
  const chalk = interpolate(frame, [L(W7.describes), L(W7.theOne) + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ring = Math.min(1, springAt(frame, fps, "SNAPPY_POP", L(W7.carry) - 2));

  // positions along paths (approximate: sample the same cubic shape)
  const along = (up: boolean, k: number) => {
    const ys = up ? 300 : 740;
    const x = 520 + 1020 * k;
    const y = k < 0.5 ? 520 + (ys - 520) * Math.sin(k * Math.PI) : 520 + (ys - 520) * Math.sin(k * Math.PI);
    return { x, y };
  };
  const r = along(true, rough);
  const e = along(false, exact);
  const diag = { s: 1 - 0.45 * shrink, x: -380 * shrink, y: -60 * shrink };

  return (
    <TactileStage mode="voidNight" baseColor={PAL.ink} palette={{ shadow: PAL.ink, accents: [PAL.sky, PAL.pink, PAL.yellow] }} vignette={0.5} grain={0.05}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 50%, ${PAL.deep} 0%, ${PAL.night} 55%, ${PAL.ink} 100%)` }} />
      <Bokeh seed="s33b" n={24} colors={[PAL.sky, PAL.pink, PAL.yellow]} rMin={6} rMax={20} opacity={0.26} blur={5} />
      <svg width={1920} height={1080} style={SVG}>
        <AskDefs />
        <defs>
          <filter id="s33blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={5} /></filter>
        </defs>
        <g transform={`translate(${960 + diag.x} ${540 + diag.y}) scale(${diag.s}) translate(-960 -540)`}>
          {/* tubes */}
          {tubes > 0.01 ? (
            <g opacity={tubes}>
              <path d={UP} stroke={rgba(PAL.sky, 0.25)} strokeWidth={70} fill="none" strokeLinecap="round" />
              <path d={UP} pathLength={1} strokeDasharray={`${tubes} 1`} stroke={PAL.sky} strokeWidth={10} fill="none" strokeLinecap="round" />
              <path d={DN} stroke={rgba(PAL.pink, 0.25)} strokeWidth={70} fill="none" strokeLinecap="round" />
              <path d={DN} pathLength={1} strokeDasharray={`${tubes} 1`} stroke={PAL.pink} strokeWidth={10} fill="none" strokeLinecap="round" />
              <text x={1060} y={220} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} letterSpacing={4} fill={PAL.sky} opacity={rough > 0 ? 1 : 0.3}>ROUGH ESTIMATE</text>
              <text x={1060} y={860} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} letterSpacing={4} fill={PAL.pink} opacity={exact > 0 ? 1 : 0.3}>EXACT LAST DIGIT</text>
            </g>
          ) : null}
          {/* riders */}
          {rough > 0 && rough < 1 ? <g filter="url(#s33blur)"><circle cx={r.x} cy={r.y} r={60} fill={rgba(PAL.sky, 0.5)} /><text x={r.x} y={r.y + 20} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={60} fill={PAL.white}>≈90</text></g> : null}
          {exact > 0 && exact < 1 ? <g><circle cx={e.x} cy={e.y} r={56} fill={PAL.pink} /><text x={e.x} y={e.y + 20} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={58} fill={PAL.white}>…5</text></g> : null}
          {/* the sum */}
          {sum.opacity > 0.01 ? (
            <g transform={`translate(400 ${520 + sum.y}) scale(${sum.scale})`} opacity={sum.opacity}>
              <rect x={-190} y={-70} width={340} height={140} rx={34} fill={PAL.white} stroke={PAL.yellow} strokeWidth={6} />
              <text x={-20} y={26} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={76} fill={PAL.night}>36+59</text>
            </g>
          ) : null}
          {/* the meeting point */}
          {merged > 0.01 ? (
            <g transform={`translate(1600 520) scale(${merged})`}>
              <circle r={110} fill={rgba(PAL.yellow, 0.4)} filter="url(#ab-blur12)" />
              <circle r={90} fill={PAL.yellow} stroke={PAL.white} strokeWidth={6} />
              <text y={36} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={100} fill={PAL.ink}>95</text>
            </g>
          ) : null}
          {shrink > 0.3 ? <text x={1000} y={980} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={60} letterSpacing={8} fill={PAL.lime} opacity={shrink}>WHAT HAPPENED INSIDE</text> : null}
        </g>

        {/* chat bubble */}
        {bubble.opacity > 0.01 ? (
          <g transform={`translate(1360 ${170 + bubble.y}) scale(${bubble.scale})`} opacity={bubble.opacity}>
            <rect x={-300} y={-50} width={600} height={100} rx={50} fill={PAL.pink} />
            <text y={16} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill={PAL.white}>How did you do the sum?</text>
          </g>
        ) : null}
        {/* chalkboard */}
        {board.opacity > 0.01 ? (
          <g transform={`translate(${1360 + board.x} 590) scale(${board.scale})`} opacity={board.opacity}>
            <rect x={-330} y={-300} width={660} height={600} rx={20} fill={shade(PAL.lime, 0.78)} stroke={shade(PAL.yellow, 0.45)} strokeWidth={18} />
            <text x={-280} y={-240} fontFamily={FONT} fontWeight={800} fontSize={32} fill={rgba(PAL.white, 0.7)}>the school way:</text>
            {[
              { s: "1", x: 40, y: -160, k: 0.55, c: PAL.yellow, size: 54 },
              { s: "36", x: 0, y: -70, k: 0.0, c: PAL.white, size: 110 },
              { s: "+59", x: -70, y: 50, k: 0.2, c: PAL.white, size: 110 },
              { s: "95", x: 0, y: 220, k: 0.75, c: PAL.white, size: 110 },
            ].map((d, i) => (
              <text key={i} x={d.x} y={d.y} fontFamily={FONT} fontWeight={800} fontSize={d.size} fill={d.c} opacity={Math.max(0, Math.min(1, (chalk - d.k) * 5))}>{d.s}</text>
            ))}
            <path d="M -90 100 L 160 100" stroke={PAL.white} strokeWidth={8} strokeLinecap="round" opacity={Math.max(0, Math.min(1, (chalk - 0.4) * 5))} />
            {ring > 0.01 ? <ellipse cx={58} cy={-178} rx={44 * ring} ry={44 * ring} fill="none" stroke={PAL.yellow} strokeWidth={6} /> : null}
            {ring > 0.01 ? <text x={140} y={-168} fontFamily={FONT} fontWeight={900} fontSize={34} fill={PAL.yellow} opacity={ring}>carry the 1</text> : null}
          </g>
        ) : null}
      </svg>
      <ImpactBurst at={L(W7.meet) + 2} x={1600} y={520} color={PAL.yellow} radius={200} flatten={0.6} particles={14} seed="s33m" />
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        <Pill inAt={L(W7.paths) - 4} outAt={L(W7.but) - 10} y={90} c={PAL.yellow} size={44}>TWO PATHS AT ONCE</Pill>
        <Stamp inAt={L(W7.notWhat) - 4} x={1360} y={600} c={PAL.magenta} size={50} rot={-10}>NOT WHAT HAPPENED INSIDE</Stamp>
      </AbsoluteFill>
      <Motes seed="s33m" n={30} color={PAL.sky} t={t} size={2.4} opacity={0.3} />
      <Grade shadows={PAL.plum} highlights={PAL.sky} strength={0.22} />
    </TactileStage>
  );
};

