/**
 * S25 · The Leaderboard (global 16580–17950)
 * The tower of layers (small, glass, on the left) and a giant scoreboard on the right.
 *  · "In a way, yes" → IN A WAY · YES. "Watch what happens to your question" → STEP 6 · STATION 6 OF 7 · NEXT WORD.
 *  · "After the last layer" → the question row climbs the tower, the top floor flashes; "the AI gives a score to every
 *    token on its list" → a beam from the top floor, rows flood the board; "all hundred thousand of them" →
 *    100,000 TOKENS SCORED.
 *  · "For the first word of the answer" → WORD 1 OF THE ANSWER: The 41 % · Sunlight 22 % · Because 13 %, then the rest.
 *  · "Way down at the bottom" → the board races down to rank 100,000: banana, 0.00001 %.
 * Exit: whip left.
 */
import React from "react";
import { AbsoluteFill, interpolate, Easing, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, ImpactBurst, springAt, threePhaseEntry, rand, rgba, mix, shade } from "../../../components/hybrid-kit";
import { Bokeh, Grade, Motes, SVG, FONT } from "../../only-one/props/cine";
import { AskDefs, WordBlock } from "../props/blocks";
import { PAL, cyc } from "../props/palette";
import { ChapterCard, Pill } from "../props/ui";
import { P7, W7 } from "../cues";

export const TOP = [
  { w: "The", p: 41, c: PAL.yellow },
  { w: "Sunlight", p: 22, c: PAL.sky },
  { w: "Because", p: 13, c: PAL.pink },
  { w: "Light", p: 6, c: PAL.lime },
  { w: "Blue", p: 4, c: PAL.azure },
  { w: "It", p: 3, c: PAL.purple },
  { w: "Air", p: 2, c: PAL.cyan },
];
const FILL = ["sky", "the", "of", "rain", "is", "cat", "Paris", "king", "river", "we", "bank", "on", "said", "light", "a", "and", "to", "music", "red", "you"];
const BOARD = { x: 1180, y: 160, w: 1180, row: 96 };

/** small isometric glass tower (n floors), floors lit up to `lit` (0..1) */
export const MiniTower: React.FC<{ x: number; y: number; lit: number; flashTop: number; n?: number; s?: number }> = ({ x, y, lit, flashTop, n = 14, s = 1 }) => {
  const cols = [PAL.blue, PAL.azure, PAL.cyan, PAL.lime, PAL.yellow, PAL.pink, PAL.purple];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={18} rx={230} ry={46} fill={rgba(PAL.ink, 0.6)} />
      <path d="M -170 0 L 0 -50 L 170 0 L 0 50 Z" fill={PAL.deep} stroke={PAL.azure} strokeWidth={3} />
      {Array.from({ length: n }, (_, i) => {
        const yy = -20 - i * 30;
        const k = (i / (n - 1)) * (cols.length - 1);
        const c = mix(cols[Math.floor(k)], cols[Math.min(cols.length - 1, Math.floor(k) + 1)], k - Math.floor(k));
        const on = Math.max(0, Math.min(1, lit * n - i));
        const fl = i === n - 1 ? flashTop : 0;
        return (
          <g key={i}>
            <path d={`M -140 ${yy} L 0 ${yy - 40} L 140 ${yy} L 0 ${yy + 40} Z`} fill={rgba(c, 0.12 + 0.3 * on + 0.5 * fl)} stroke={mix(c, PAL.white, 0.3 * on + 0.5 * fl)} strokeWidth={2 + on + 3 * fl} />
            <path d={`M -140 ${yy} L 0 ${yy + 40} L 140 ${yy} L 140 ${yy + 5} L 0 ${yy + 45} L -140 ${yy + 5} Z`} fill={shade(c, 0.35)} opacity={0.5 + 0.5 * on} />
          </g>
        );
      })}
      {[-140, 0, 140].map((px) => <path key={px} d={`M ${px} ${px === 0 ? 40 : 0} L ${px} ${(px === 0 ? 40 : 0) - (n - 1) * 30 - 20}`} stroke={rgba(PAL.cyan, 0.55)} strokeWidth={3} />)}
    </g>
  );
};

const Row: React.FC<{ y: number; rank: string; w: string; p: number; c: string; k: number; hot?: number }> = ({ y, rank, w, p, c, k, hot = 0 }) => (
  <g transform={`translate(0 ${y})`} opacity={Math.min(1, k * 1.5)}>
    {hot > 0.01 ? <rect x={BOARD.x - BOARD.w / 2 + 10} y={-42} width={BOARD.w - 20} height={84} rx={20} fill={rgba(c, 0.18 * hot)} /> : null}
    <text x={BOARD.x - BOARD.w / 2 + 40} y={14} fontFamily={FONT} fontWeight={900} fontSize={34} fill={rgba(PAL.white, 0.6)}>{rank}</text>
    <WordBlock x={BOARD.x - BOARD.w / 2 + 290} y={0} text={w} color={c} h={64} />
    <rect x={BOARD.x - 120} y={-16} width={560} height={32} rx={16} fill={rgba(PAL.white, 0.08)} />
    <rect x={BOARD.x - 120} y={-16} width={Math.max(6, 560 * Math.min(1, p / 45) * k)} height={32} rx={16} fill={c} />
    <text x={BOARD.x + BOARD.w / 2 - 36} y={14} textAnchor="end" fontFamily={FONT} fontWeight={900} fontSize={36} fill={c}>{p >= 1 ? `${Math.round(p * k)}%` : `${p}%`}</text>
  </g>
);

export const S25Leaderboard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = (g: number) => g - P7.S25.offset;
  const t = frame;

  const climb = interpolate(frame, [L(W7.after) - 6, L(W7.layer) + 4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const flash = Math.max(0, 1 - Math.abs(frame - (L(W7.layer) + 6)) / 18);
  const boardIn = threePhaseEntry({ frame, fps, delay: L(W7.gives) - 8, preset: "HEAVY_SLAM", from: { x: 120, y: 0 } });
  const beam = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W7.score) - 6));
  const flood = interpolate(frame, [L(W7.every) - 4, L(W7.first) - 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const floodOn = frame >= L(W7.every) - 4 && frame < L(W7.first) - 6;
  const firstOn = frame >= L(W7.first) - 6;
  const rowK = (i: number) => {
    const at = [L(W7.the) - 6, L(W7.sunlight) - 6, L(W7.because) - 6, L(W7.because) + 14, L(W7.because) + 20, L(W7.because) + 26, L(W7.because) + 32][i];
    return Math.min(1, springAt(frame, fps, "SNAPPY_POP", at));
  };
  const scroll = interpolate(frame, [L(W7.way) - 6, L(W7.banana) - 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const banana = Math.min(1, springAt(frame, fps, "HEAVY_SLAM", L(W7.banana) - 6));
  const rankNow = Math.round(7 + (100000 - 7) * Math.pow(scroll, 3));

  const TW = { x: 300, y: 860 };
  const topY = TW.y - 20 - 13 * 30;

  return (
    <TactileStage mode="voidNight" baseColor={PAL.ink} palette={{ shadow: PAL.ink, accents: [PAL.magenta, PAL.yellow, PAL.cyan] }} vignette={0.5} grain={0.05}>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, ${PAL.ink} 0%, ${PAL.night} 40%, ${PAL.plum} 100%)` }} />
      <Bokeh seed="s25b" n={26} colors={[PAL.magenta, PAL.yellow, PAL.cyan]} rMin={6} rMax={20} opacity={0.26} blur={5} />
      <svg width={1920} height={1080} style={SVG}>
        <AskDefs />
        <ellipse cx={TW.x} cy={TW.y + 20} rx={300} ry={70} fill={rgba(PAL.cyan, 0.3)} filter="url(#ab-blur30)" />
        <MiniTower x={TW.x} y={TW.y} lit={climb} flashTop={flash} />
        {/* the question riding up */}
        {climb > 0.001 && climb < 0.999 ? (
          <g transform={`translate(${TW.x} ${TW.y - 40 - climb * 390})`}>
            {["Why", "is", "the", "sky", "blue", "?"].map((_w, i) => <rect key={i} x={-110 + i * 38} y={-10} width={32} height={20} rx={6} fill={cyc(i)} />)}
          </g>
        ) : null}
        {/* beam to the board */}
        {beam > 0.01 ? (
          <path d={`M ${TW.x + 60} ${topY} Q ${(TW.x + BOARD.x) / 2} ${topY - 160} ${TW.x + 60 + (BOARD.x - BOARD.w / 2 - TW.x - 60) * beam} ${BOARD.y + 200}`} stroke={PAL.magenta} strokeWidth={8} fill="none" strokeDasharray="18 12" strokeDashoffset={-t * 2} opacity={0.9} />
        ) : null}

        {/* the board */}
        {boardIn.opacity > 0.01 ? (
          <g opacity={boardIn.opacity} transform={`translate(${boardIn.x} 0)`}>
            <rect x={BOARD.x - BOARD.w / 2} y={BOARD.y} width={BOARD.w} height={820} rx={36} fill={rgba(PAL.ink, 0.92)} stroke={PAL.magenta} strokeWidth={5} />
            <rect x={BOARD.x - BOARD.w / 2} y={BOARD.y} width={BOARD.w} height={80} rx={36} fill={rgba(PAL.magenta, 0.25)} />
            <text x={BOARD.x} y={BOARD.y + 54} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={36} letterSpacing={5} fill={PAL.white}>
              {firstOn ? "WORD 1 OF THE ANSWER" : "EVERY TOKEN · SCORED"}
            </text>
            <defs><clipPath id="s25clip"><rect x={BOARD.x - BOARD.w / 2} y={BOARD.y + 86} width={BOARD.w} height={724} /></clipPath></defs>
            <g clipPath="url(#s25clip)">
              {floodOn
                ? Array.from({ length: 9 }, (_, i) => {
                    const n = Math.floor(flood * 400) + i;
                    const y = BOARD.y + 140 + i * BOARD.row - ((flood * 400 * BOARD.row) % BOARD.row);
                    return <Row key={n} y={y} rank={`#${(n * 250 + 1).toLocaleString("en-US")}`} w={FILL[n % FILL.length]} p={Math.round(rand(`fl${n}`) * 90) / 1000 + 0.001} c={cyc(n)} k={1} />;
                  })
                : null}
              {firstOn ? (
                <g transform={`translate(0 ${-scroll * 1400})`}>
                  {TOP.map((r, i) => <Row key={r.w} y={BOARD.y + 140 + i * BOARD.row} rank={`#${i + 1}`} w={r.w} p={r.p} c={r.c} k={rowK(i)} hot={i === 0 ? rowK(0) : 0} />)}
                  {/* blur rows while racing down */}
                  {scroll > 0.01 && scroll < 0.99
                    ? Array.from({ length: 14 }, (_, i) => (
                        <g key={i} opacity={0.5}>
                          <Row y={BOARD.y + 140 + (7 + i) * BOARD.row} rank={`#${(7 + Math.round(Math.pow((7 + i) / 21, 3) * 100000)).toLocaleString("en-US")}`} w={FILL[(i * 7) % FILL.length]} p={0.01} c={PAL.violet} k={1} />
                        </g>
                      ))
                    : null}
                </g>
              ) : null}
              {banana > 0.01 ? (
                <g transform={`translate(0 ${(1 - banana) * 200})`}>
                  {[0, 1, 2, 3, 4, 5].map((i) => (
                    <g key={i} opacity={0.45}>
                      <Row y={BOARD.y + 140 + i * BOARD.row} rank={`#${(99994 + i).toLocaleString("en-US")}`} w={["zygote", "quark", "ooze", "fjord", "xylem", "plinth"][i]} p={0.00002} c={PAL.violet} k={1} />
                    </g>
                  ))}
                  <Row y={BOARD.y + 140 + 6 * BOARD.row} rank="#100,000" w="banana" p={0.00001} c={PAL.magenta} k={1} hot={banana} />
                </g>
              ) : null}
            </g>
            {scroll > 0.01 && banana < 0.99 ? (
              <text x={BOARD.x + BOARD.w / 2 - 30} y={BOARD.y + 54} textAnchor="end" fontFamily={FONT} fontWeight={900} fontSize={34} fill={PAL.magenta}>{`#${rankNow.toLocaleString("en-US")}`}</text>
            ) : null}
          </g>
        ) : null}
      </svg>
      <ImpactBurst at={L(W7.the) - 2} x={BOARD.x - 300} y={BOARD.y + 140} color={PAL.yellow} radius={120} flatten={0.5} particles={10} seed="s25the" />
      <ImpactBurst at={L(W7.banana) + 2} x={BOARD.x - 300} y={BOARD.y + 140 + 6 * BOARD.row} color={PAL.magenta} radius={120} flatten={0.5} particles={10} seed="s25ban" />
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        <Pill inAt={L(W7.inAWay) - 4} outAt={L(W7.watch) - 10} y={540} c={PAL.yellow} size={64}>IN A WAY · YES</Pill>
        <ChapterCard stepAt={L(W7.watch) - 6} titleAt={L(W7.question) - 10} outAt={L(W7.after) - 10} step="STEP 6 · STATION 6 OF 7" title="NEXT WORD" c={PAL.magenta} />
        <Pill inAt={L(W7.all) - 6} outAt={L(W7.first) - 10} x={BOARD.x} y={1030} c={PAL.magenta} size={40}>100,000 TOKENS SCORED</Pill>
      </AbsoluteFill>
      <Motes seed="s25m" n={36} color={PAL.magenta} t={t} size={2.4} opacity={0.3} />
      <Grade shadows={PAL.plum} highlights={PAL.magenta} strength={0.22} />
    </TactileStage>
  );
};
