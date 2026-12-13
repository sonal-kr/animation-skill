/**
 * S16 · The Paper (global 10511–11150)
 * A night reading desk under one warm spotlight. On the right stands a small glass model of the tower of layers.
 *  · "This design came from…" → the model glows, its floors light bottom → top.
 *  · "a 2017 paper" → a sheet flutters down and lands; a 2017 stamp slams in its corner.
 *  · "by researchers at…" → eight author dots + byline bars write in.
 *  · "called Attention Is All You Need" → the title types word by word; a small stacked-box figure draws in below
 *    (the same tower, as a diagram).
 *  · "It's the T in ChatGPT" → letter blocks C h a t G P T rise over the paper, the T bounces and glows.
 *  · "transformer" → the T drops onto the paper and the word TRANSFORMER unrolls from it; a dashed line ties it to the
 *    tower model: = TRANSFORMER.
 * Exit: whip left (into her room).
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, ImpactBurst, springAt, springTrack, threePhaseEntry, elasticSquash, rgba, mix, shade } from "../../../components/hybrid-kit";
import { Bokeh, Grade, Motes, SVG, FONT } from "../../only-one/props/cine";
import { AskDefs, WordBlock } from "../props/blocks";
import { PAL } from "../props/palette";
import { P5, W5 } from "../cues";

const PAPER = { x: 740, y: 600, w: 640, h: 820 };
const MODEL = { x: 1480, y: 830 };
const TITLE = ["Attention", "Is", "All", "You", "Need"];
const TITLE_AT = [W5.attention, W5.attention + 8, W5.all, W5.all + 16, W5.need];
const LETTERS = [
  { l: "C", c: PAL.azure },
  { l: "h", c: PAL.azure },
  { l: "a", c: PAL.azure },
  { l: "t", c: PAL.azure },
  { l: "G", c: PAL.purple },
  { l: "P", c: PAL.purple },
  { l: "T", c: PAL.yellow },
];

/** a small isometric glass tower: n slabs */
const Tower: React.FC<{ x: number; y: number; lit: number; glow: number; t: number }> = ({ x, y, lit, glow, t }) => {
  const n = 14;
  const cols = [PAL.blue, PAL.azure, PAL.cyan, PAL.lime, PAL.yellow, PAL.pink, PAL.purple];
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={0} cy={18} rx={230} ry={46} fill={rgba(PAL.ink, 0.6)} />
      <ellipse cx={0} cy={0} rx={260} ry={80} fill={rgba(PAL.cyan, 0.18 * glow)} filter="url(#ab-blur30)" />
      <path d="M -170 0 L 0 -50 L 170 0 L 0 50 Z" fill={PAL.deep} stroke={PAL.azure} strokeWidth={3} />
      {Array.from({ length: n }, (_, i) => {
        const yy = -20 - i * 30;
        const k = (i / (n - 1)) * (cols.length - 1);
        const c = mix(cols[Math.floor(k)], cols[Math.min(cols.length - 1, Math.floor(k) + 1)], k - Math.floor(k));
        const on = Math.max(0, Math.min(1, lit * n - i));
        return (
          <g key={i}>
            <path d={`M -140 ${yy} L 0 ${yy - 40} L 140 ${yy} L 0 ${yy + 40} Z`} fill={rgba(c, 0.12 + 0.3 * on)} stroke={mix(c, PAL.white, 0.3 * on)} strokeWidth={2 + on} />
            <path d={`M -140 ${yy} L 0 ${yy + 40} L 140 ${yy} L 140 ${yy + 5} L 0 ${yy + 45} L -140 ${yy + 5} Z`} fill={shade(c, 0.35)} opacity={0.5 + 0.5 * on} />
          </g>
        );
      })}
      {[-140, 0, 140].map((px) => (
        <path key={px} d={`M ${px} ${px === 0 ? 40 : 0} L ${px} ${(px === 0 ? 40 : 0) - (n - 1) * 30 - 20}`} stroke={rgba(PAL.cyan, 0.55)} strokeWidth={3} />
      ))}
      {/* a spark climbing */}
      <circle cx={0} cy={-20 - ((t * 2.2) % (n * 30))} r={7} fill={PAL.yellow} opacity={0.8 * glow} />
    </g>
  );
};

export const S16ThePaper: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = (g: number) => g - P5.S16.offset;
  const t = frame;

  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 1.0, x: 960, y: 540 } },
    { frame: L(W5.called) - 10, value: { z: 1.18, x: 820, y: 480 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W5.its) - 8, value: { z: 1.0, x: 960, y: 540 }, preset: "TACTILE_WEIGHT" },
  ]);

  const towerLit = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W5.design) - 10) * 1.0);
  // paper flutter: falls from above with a sway, lands on "paper"
  const fall = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W5.y2017) - 26));
  const landAt = L(W5.paper) - 4;
  const sway = (1 - fall) * Math.sin(frame / 6) * 14;
  const paperOut = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W5.its) - 12));
  const py = PAPER.y - (1 - fall) * 900 + paperOut * 760;
  const rot = -4 + sway;
  const sq = elasticSquash(frame, fps, landAt, 0.06);
  const stamp = threePhaseEntry({ frame, fps, delay: L(W5.y2017) - 4, preset: "HEAVY_SLAM", from: { x: 0, y: -40 } });
  const authors = (i: number) => springAt(frame, fps, "SNAPPY_POP", L(W5.researchers) - 6 + i * 3);
  const byline = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W5.by) - 2));
  const figure = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W5.need) + 4));
  const tGlow = springAt(frame, fps, "SNAPPY_POP", L(W5.tea) - 4);
  const tDrop = springAt(frame, fps, "HEAVY_SLAM", L(W5.transformer) - 10);
  const unroll = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W5.transformer) - 4));
  const tie = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W5.transformerEnd)));

  const pt = -PAPER.h / 2;

  return (
    <TactileStage mode="labViolet" baseColor={PAL.night} palette={{ shadow: PAL.ink, accents: [PAL.yellow, PAL.cyan, PAL.pink] }} vignette={0.55} grain={0.05}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 45% 40%, ${PAL.plum} 0%, ${PAL.night} 55%, ${PAL.ink} 100%)` }} />
      <Bokeh seed="s16b" n={22} colors={[PAL.yellow, PAL.pink, PAL.azure]} rMin={10} rMax={28} opacity={0.3} blur={6} />
      <AbsoluteFill style={{ transform: `scale(${cam.z})`, transformOrigin: `${cam.x}px ${cam.y}px` }}>
        <svg width={1920} height={1080} style={SVG}>
          <AskDefs />
          <defs>
            <linearGradient id="s16desk" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor={PAL.violet} />
              <stop offset="1" stopColor={PAL.plum} />
            </linearGradient>
            <radialGradient id="s16spot" cx="0.42" cy="0.55" r="0.5">
              <stop offset="0" stopColor={PAL.yellow} stopOpacity={0.28} />
              <stop offset="1" stopColor={PAL.yellow} stopOpacity={0} />
            </radialGradient>
          </defs>
          {/* back shelves of glowing paper stacks */}
          {Array.from({ length: 3 }, (_, r) => (
            <g key={r}>
              <rect x={-40} y={110 + r * 120} width={2000} height={12} fill={shade(PAL.violet, 0.3)} />
              {Array.from({ length: 22 }, (_, i) => {
                const h = 40 + ((i * 37 + r * 11) % 50);
                const c = [PAL.azure, PAL.purple, PAL.pink, PAL.sky][(i + r) % 4];
                return <rect key={i} x={20 + i * 90 + (r % 2) * 30} y={110 + r * 120 - h} width={60} height={h} rx={4} fill={rgba(c, 0.25)} stroke={rgba(c, 0.5)} strokeWidth={2} />;
              })}
            </g>
          ))}
          {/* desk */}
          <rect x={-40} y={430} width={2000} height={700} fill="url(#s16desk)" />
          <rect x={-40} y={430} width={2000} height={6} fill={PAL.pink} opacity={0.7} />
          <ellipse cx={820} cy={680} rx={900} ry={420} fill="url(#s16spot)" />
          {/* lamp cone */}
          <path d="M 640 -20 L 980 -20 L 1300 980 L 260 980 Z" fill={rgba(PAL.yellow, 0.06)} />

          <Tower x={MODEL.x} y={MODEL.y} lit={towerLit} glow={0.5 + 0.5 * towerLit} t={t} />

          {/* the paper */}
          {frame >= L(W5.y2017) - 26 ? (
            <g transform={`translate(${PAPER.x} ${py}) rotate(${rot}) scale(${frame >= landAt ? sq.scaleX : 1} ${frame >= landAt ? sq.scaleY : 1})`}>
              <rect x={-PAPER.w / 2 + 18} y={pt + 24} width={PAPER.w} height={PAPER.h} rx={10} fill={rgba(PAL.ink, 0.55)} />
              <rect x={-PAPER.w / 2} y={pt} width={PAPER.w} height={PAPER.h} rx={10} fill={PAL.white} />
              <path d={`M ${PAPER.w / 2 - 70} ${pt} L ${PAPER.w / 2} ${pt + 70} L ${PAPER.w / 2 - 70} ${pt + 70} Z`} fill={mix(PAL.white, PAL.azure, 0.2)} />
              {/* title */}
              {TITLE.map((w, i) => {
                const s = springAt(frame, fps, "SNAPPY_POP", L(TITLE_AT[i]) - 4);
                if (s < 0.01) return null;
                const xs = [-262, -68, -18, 64, 158];
                return (
                  <text key={w} x={xs[i]} y={pt + 120 - (1 - Math.min(1, s)) * 12} fontFamily={FONT} fontWeight={900} fontSize={48} fill={i === 0 ? PAL.violet : PAL.night} opacity={Math.min(1, s * 1.5)}>{w}</text>
                );
              })}
              {/* authors */}
              {Array.from({ length: 8 }, (_, i) => {
                const s = Math.min(1.1, authors(i));
                if (s < 0.01) return null;
                const c = [PAL.azure, PAL.pink, PAL.lime, PAL.purple, PAL.sky, PAL.magenta, PAL.yellow, PAL.cyan][i];
                return (
                  <g key={i} transform={`translate(${-252 + i * 72} ${pt + 190}) scale(${s})`}>
                    <circle r={22} fill={c} />
                    <circle cy={-6} r={8} fill={PAL.white} opacity={0.9} />
                    <path d="M -12 13 Q 0 2 12 13" fill={PAL.white} opacity={0.9} />
                  </g>
                );
              })}
              {/* byline + abstract bars */}
              {[0, 1, 2, 3, 4, 5, 6].map((k) => (
                <rect key={k} x={-262} y={pt + 240 + k * 26} width={(k === 6 ? 300 : 524) * Math.min(1, Math.max(0, byline * 7 - k))} height={12} rx={6} fill={k < 1 ? rgba(PAL.violet, 0.5) : rgba(PAL.night, 0.18)} />
              ))}
              {/* the figure: stacked boxes with arrows (the tower as a diagram) */}
              {figure > 0.01 ? (
                <g opacity={figure} transform={`translate(-120 ${pt + 470})`}>
                  {[0, 1, 2, 3, 4].map((k) => {
                    const s = Math.max(0, Math.min(1, figure * 5 - k));
                    const c = [PAL.lime, PAL.cyan, PAL.yellow, PAL.pink, PAL.purple][k];
                    return (
                      <g key={k} opacity={s}>
                        <rect x={-90} y={240 - k * 58} width={180} height={42} rx={10} fill={rgba(c, 0.35)} stroke={shade(c, 0.2)} strokeWidth={3} />
                        {k < 4 ? <path d={`M 0 ${240 - k * 58} L 0 ${226 - k * 58}`} stroke={PAL.night} strokeWidth={3} /> : null}
                      </g>
                    );
                  })}
                  <rect x={-110} y={-6} width={220} height={300} rx={16} fill="none" stroke={rgba(PAL.night, 0.35)} strokeWidth={3} strokeDasharray="10 8" />
                  <text x={0} y={322} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={20} fill={rgba(PAL.night, 0.6)}>× N layers</text>
                </g>
              ) : null}
              {[0, 1, 2, 3, 4, 5].map((k) => (
                <rect key={`r${k}`} x={70} y={pt + 480 + k * 26} width={190 * Math.min(1, Math.max(0, figure * 6 - k))} height={11} rx={5} fill={rgba(PAL.night, 0.16)} />
              ))}
              {/* 2017 stamp */}
              {stamp.opacity > 0.01 ? (
                <g transform={`translate(${PAPER.w / 2 - 130} ${pt + PAPER.h - 90}) rotate(-12) scale(${stamp.scale})`} opacity={stamp.opacity}>
                  <rect x={-100} y={-44} width={200} height={88} rx={14} fill="none" stroke={PAL.magenta} strokeWidth={8} />
                  <text x={0} y={22} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={60} fill={PAL.magenta}>2017</text>
                </g>
              ) : null}
            </g>
          ) : null}

          {/* C h a t G P T */}
          {LETTERS.map((d, i) => {
            const e = threePhaseEntry({ frame, fps, delay: L(W5.its) - 4 + i * 3, preset: "HEAVY_SLAM", from: { x: 0, y: 120 } });
            if (e.opacity < 0.01) return null;
            const isT = i === 6;
            const x0 = 600 + i * 104 + (i >= 4 ? 40 : 0);
            const y0 = 290;
            const bounce = isT ? -Math.max(0, Math.sin(Math.min(1, tGlow) * Math.PI)) * 40 : 0;
            const tx = x0;
            const ty = y0 + bounce;
            const fade = isT ? 1 : 1 - 0.55 * Math.min(1, tDrop);
            return (
              <g key={i} transform={`translate(0 ${e.y})`} opacity={e.opacity * fade}>
                <WordBlock x={tx} y={ty} text={d.l} color={d.c} h={isT ? 110 + 20 * Math.min(1, tGlow) : 100} glow={isT ? 0.4 + 1.2 * Math.min(1, tGlow) : 0.2} />
              </g>
            );
          })}
          {/* TRANSFORMER unrolls from the T */}
          {unroll > 0.01
            ? (() => {
                const tX = 960;
                const w = 760 * unroll;
                return (
                  <g>
                    <rect x={tX - 380} y={420} width={760} height={110} rx={30} fill={rgba(PAL.yellow, 0.3)} filter="url(#ab-blur12)" opacity={unroll} />
                    <g transform={`translate(${tX} 475)`}>
                      <clipPath id="s16clip"><rect x={-w / 2} y={-60} width={w} height={120} /></clipPath>
                      <g clipPath="url(#s16clip)">
                        <rect x={-380} y={-50} width={760} height={100} rx={26} fill={PAL.yellow} />
                        <rect x={-380} y={38} width={760} height={12} rx={6} fill={shade(PAL.yellow, 0.35)} />
                        <text x={0} y={22} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={66} letterSpacing={6} fill={PAL.night}>
                          <tspan fill={PAL.magenta}>T</tspan>RANSFORMER
                        </text>
                      </g>
                    </g>
                  </g>
                );
              })()
            : null}
          {/* tie the word to the tower model */}
          {tie > 0.01 ? (
            <g opacity={tie}>
              <path d={`M 1345 475 Q ${MODEL.x} 480 ${MODEL.x} ${MODEL.y - 470}`} stroke={PAL.yellow} strokeWidth={5} strokeDasharray="12 10" strokeDashoffset={-t * 1.4} fill="none" />
              <circle cx={MODEL.x} cy={MODEL.y - 470} r={10} fill={PAL.yellow} />
            </g>
          ) : null}
        </svg>
        <ImpactBurst at={landAt} x={PAPER.x} y={PAPER.y + PAPER.h / 2 - 20} color={PAL.white} radius={200} flatten={0.25} particles={10} seed="s16land" />
        <ImpactBurst at={L(W5.y2017) + 4} x={PAPER.x + PAPER.w / 2 - 130} y={PAPER.y + PAPER.h / 2 - 90} color={PAL.magenta} radius={90} flatten={0.5} particles={10} seed="s16stamp" />
        <ImpactBurst at={L(W5.tea)} x={600 + 6 * 104 + 40} y={290} color={PAL.yellow} radius={110} flatten={0.5} particles={12} seed="s16t" />
      </AbsoluteFill>
      <Motes seed="s16m" n={40} color={PAL.yellow} t={t} size={2.4} opacity={0.3} />
      <Grade shadows={PAL.plum} highlights={PAL.yellow} strength={0.22} />
    </TactileStage>
  );
};
