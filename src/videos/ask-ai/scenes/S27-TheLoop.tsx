/**
 * S27 · The Loop (global 18490–20040)
 * The tower of layers stands in the middle; the question runs along a rail under it as a row of blocks.
 *  · "The chosen word is added to the end" → "The" flies out of the tower top and lands at the end of the row.
 *  · "and the whole thing runs again" → light runs along the row into the tower base, the floors light bottom → top
 *    ("every layer, every attention check"), and "to pick one more word" → "sky" pops out and lands.
 *  · "Each new word looks back at everything before it" → "sky" throws attention arcs back to every earlier block;
 *    "Your question and every word already written" → YOUR QUESTION (cyan) and WRITTEN SO FAR (yellow) brackets.
 *  · "That's how it stays on topic" → STAYS ON TOPIC.
 *  · "A 500 word answer means roughly 650 trips…" → the loop speeds up, words stream out one after another, the row
 *    scrolls, TRIPS counter → 650; 500 WORDS ≈ 650 TRIPS.
 * Exit: whip left (into her room).
 */
import React from "react";
import { AbsoluteFill, interpolate, Easing, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, ImpactBurst, springAt, rgba, mix } from "../../../components/hybrid-kit";
import { Bokeh, Grade, Motes, SVG, FONT } from "../../only-one/props/cine";
import { AskDefs, WordBlock, blockW } from "../props/blocks";
import { PAL, cyc } from "../props/palette";
import { Pill } from "../props/ui";
import { MiniTower } from "./S25-Leaderboard";
import { P7, W7 } from "../cues";

const Q = ["Why", "is", "the", "sky", "blue", "?"];
const A = "The sky looks blue because sunlight scatters off tiny air molecules , and blue light scatters the most . Shorter waves bounce around more , so when you look up , blue reaches your eyes from every direction . At sunset the light crosses more air , so the blues scatter away and the reds remain".split(" ");
const H = 56;
const GAP = 12;
const ROW_Y = 975;
const TW = { x: 960, y: 760 };
const TOP_Y = TW.y - 20 - 13 * 30 - 30;

/** arrival frames (global) of each answer word */
const ARRIVE: number[] = (() => {
  const out = [W7.end, W7.word + 4];
  let t = 19640;
  let step = 20;
  while (t < 19990 && out.length < A.length) {
    out.push(Math.round(t));
    step = Math.max(4, step * 0.88);
    t += step;
  }
  return out;
})();
const FLY = (i: number) => (i < 2 ? 26 : 10);

export const S27TheLoop: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P7.S27.offset;
  const L = (g: number) => g - o;
  const t = frame;
  const g = frame + o;

  const nA = ARRIVE.filter((a) => g >= a - FLY(ARRIVE.indexOf(a))).length;
  const tokens = [...Q.map((w) => ({ w, q: true })), ...A.slice(0, nA).map((w) => ({ w, q: false }))];
  const xs: number[] = [];
  let x = 0;
  tokens.forEach((tk) => { const w = blockW(tk.w, H); xs.push(x + w / 2); x += w + GAP; });
  const total = x;
  const shiftTarget = Math.max(0, total - 1700);
  const shift = shiftTarget; // row follows its own end
  const X0 = 110 - shift;

  // tower light: one climb per trip
  const climbOf = () => {
    const runs: [number, number][] = [[W7.whole - 6, W7.word - 2]];
    for (let i = 2; i < ARRIVE.length; i++) runs.push([ARRIVE[i - 1] - 2, ARRIVE[i] - FLY(i)]);
    for (const [a, b] of runs) if (g >= a && g <= b) return (g - a) / Math.max(1, b - a);
    return 0;
  };
  const lit = climbOf();
  const flash = ARRIVE.reduce((acc, a, i) => Math.max(acc, Math.max(0, 1 - Math.abs(g - (a - FLY(i))) / 8)), 0);

  // the newest word: flight
  const flying = (() => {
    for (let i = ARRIVE.length - 1; i >= 0; i--) {
      const s = ARRIVE[i] - FLY(i);
      if (g >= s && g < ARRIVE[i]) return { i, k: (g - s) / FLY(i) };
    }
    return null;
  })();

  const back = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W7.looks) - 6));
  const backOut = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W7.n500) - 10));
  const brackets = Math.min(1, springAt(frame, fps, "SNAPPY_POP", L(W7.yourQ) - 4)) * (1 - backOut);
  const trips = Math.round(interpolate(g, [19640, 19960], [2, 650], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.quad) }));
  const runLight = interpolate(g, [W7.whole - 6, W7.runs + 4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const tokX = (i: number) => X0 + xs[i];
  const newest = tokens.length - 1;

  return (
    <TactileStage mode="voidNight" baseColor={PAL.ink} palette={{ shadow: PAL.ink, accents: [PAL.yellow, PAL.cyan, PAL.magenta] }} vignette={0.5} grain={0.05}>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, ${PAL.ink} 0%, ${PAL.night} 40%, ${PAL.plum} 100%)` }} />
      <Bokeh seed="s27b" n={26} colors={[PAL.yellow, PAL.cyan, PAL.magenta]} rMin={6} rMax={20} opacity={0.26} blur={5} />
      <svg width={1920} height={1080} style={SVG}>
        <AskDefs />
        <ellipse cx={TW.x} cy={TW.y + 20} rx={340} ry={80} fill={rgba(PAL.cyan, 0.3 + 0.3 * flash)} filter="url(#ab-blur30)" />
        {/* the loop track: row end → tower base, tower top → row end */}
        <path d={`M 1810 ${ROW_Y - 40} C 1810 ${TW.y + 60}, 1300 ${TW.y + 60}, ${TW.x + 170} ${TW.y}`} stroke={rgba(PAL.cyan, 0.5)} strokeWidth={6} fill="none" strokeDasharray="14 12" strokeDashoffset={-t * 2} />
        <path d={`M ${TW.x + 30} ${TOP_Y} C ${TW.x + 400} ${TOP_Y - 160}, 1760 ${TOP_Y - 60}, 1810 ${ROW_Y - 90}`} stroke={rgba(PAL.yellow, 0.55)} strokeWidth={6} fill="none" strokeDasharray="14 12" strokeDashoffset={-t * 2} />
        <polygon points={`1810,${ROW_Y - 80} 1796,${ROW_Y - 106} 1824,${ROW_Y - 106}`} fill={PAL.yellow} />
        <MiniTower x={TW.x} y={TW.y} lit={lit} flashTop={flash} s={1} />
        {/* rail */}
        <rect x={60} y={ROW_Y + 36} width={1800} height={14} rx={7} fill={PAL.violet} />
        <rect x={60} y={ROW_Y + 36} width={1800} height={4} rx={2} fill={PAL.sky} opacity={0.7} />
        {/* light running along the row into the machine */}
        {runLight > 0 && runLight < 1 ? <rect x={60} y={ROW_Y + 30} width={1800 * runLight} height={26} rx={13} fill={rgba(PAL.cyan, 0.5)} filter="url(#ab-blur6)" /> : null}

        {/* attention arcs from the newest word back to all earlier ones */}
        {back > 0.01 && backOut < 0.99
          ? tokens.slice(0, Math.min(tokens.length - 1, 8)).map((_, i) => {
              const a = tokX(Math.min(newest, 7));
              const b = tokX(i);
              const h = 60 + Math.abs(a - b) * 0.28;
              return <path key={i} d={`M ${a} ${ROW_Y - H / 2 - 6} C ${a} ${ROW_Y - H / 2 - 6 - h}, ${b} ${ROW_Y - H / 2 - 6 - h}, ${b} ${ROW_Y - H / 2 - 6}`} pathLength={1} strokeDasharray={`${back} 1`} stroke={i < Q.length ? PAL.cyan : PAL.yellow} strokeWidth={5} fill="none" opacity={(1 - backOut) * 0.9} />;
            })
          : null}

        {/* the row */}
        {tokens.map((tk, i) => {
          const xx = tokX(i);
          if (xx < -100 || xx > 2020) return null;
          const isFly = flying && i === newest;
          if (isFly) return null;
          const c = tk.q ? cyc(i) : i === newest && nA > 0 ? PAL.yellow : mix(PAL.yellow, PAL.lime, 0.4);
          return <WordBlock key={i} x={xx} y={ROW_Y} text={tk.w} color={c} h={H} glow={i === newest && !tk.q ? 0.6 : 0} />;
        })}
        {flying ? (() => {
          const k = Easing.inOut(Easing.cubic)(flying.k);
          const ex = tokX(newest);
          const sx = TW.x;
          const sy = TOP_Y;
          const xx = sx + (ex - sx) * k;
          const yy = sy + (ROW_Y - sy) * k - Math.sin(k * Math.PI) * 160;
          return <WordBlock x={xx} y={yy} text={tokens[newest].w} color={PAL.yellow} h={H * (1.4 - 0.4 * k)} glow={1} />;
        })() : null}

        {/* brackets: your question / written so far */}
        {brackets > 0.01 ? (
          <g opacity={brackets}>
            <path d={`M ${tokX(0) - 40} ${ROW_Y + 64} L ${tokX(0) - 40} ${ROW_Y + 74} L ${tokX(Q.length - 1) + 30} ${ROW_Y + 74} L ${tokX(Q.length - 1) + 30} ${ROW_Y + 64}`} stroke={PAL.cyan} strokeWidth={5} fill="none" />
            <path d={`M ${tokX(Q.length) - 40} ${ROW_Y + 64} L ${tokX(Q.length) - 40} ${ROW_Y + 74} L ${tokX(newest) + 50} ${ROW_Y + 74} L ${tokX(newest) + 50} ${ROW_Y + 64}`} stroke={PAL.yellow} strokeWidth={5} fill="none" />
          </g>
        ) : null}
      </svg>
      {ARRIVE.slice(0, 2).map((a, i) => <ImpactBurst key={i} at={L(a)} x={tokX(Q.length + i)} y={ROW_Y} color={PAL.yellow} radius={90} flatten={0.5} particles={8} seed={`s27a${i}`} />)}
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        <Pill inAt={L(W7.everyLayer) - 6} outAt={L(W7.each) - 10} y={90} c={PAL.lime} size={40}>EVERY LAYER · EVERY ATTENTION CHECK</Pill>
        <Pill inAt={L(W7.looks) - 4} outAt={L(W7.yourQ) - 8} y={90} c={PAL.yellow} size={40}>EACH NEW WORD LOOKS BACK</Pill>
        {brackets > 0.01 ? (
          <>
            <div style={{ position: "absolute", left: (tokX(0) + tokX(Q.length - 1)) / 2, top: ROW_Y + 98, transform: "translate(-50%, 0)", opacity: brackets, color: PAL.cyan, fontFamily: FONT, fontWeight: 900, fontSize: 24, letterSpacing: 3 }}>YOUR QUESTION</div>
            <div style={{ position: "absolute", left: (tokX(Q.length) + tokX(newest)) / 2, top: ROW_Y + 98, transform: "translate(-50%, 0)", opacity: brackets, color: PAL.yellow, fontFamily: FONT, fontWeight: 900, fontSize: 24, letterSpacing: 3, whiteSpace: "nowrap" }}>WRITTEN SO FAR</div>
          </>
        ) : null}
        <Pill inAt={L(W7.how) - 6} outAt={L(W7.n500) - 8} y={90} c={PAL.cyan} size={44}>STAYS ON TOPIC</Pill>
        {g >= 19630 ? (
          <div style={{ position: "absolute", left: 1560, top: 300, transform: "translate(-50%, -50%)", padding: "12px 36px 14px", borderRadius: 26, background: rgba(PAL.ink, 0.92), border: `4px solid ${PAL.yellow}`, boxShadow: `0 0 50px ${rgba(PAL.yellow, 0.4)}`, fontFamily: FONT, fontWeight: 900, whiteSpace: "nowrap", textAlign: "center" }}>
            <div style={{ fontSize: 28, color: PAL.yellow, letterSpacing: 5 }}>TRIPS</div>
            <div style={{ fontSize: 84, color: PAL.white, fontVariantNumeric: "tabular-nums", lineHeight: 1 }}>{trips}</div>
          </div>
        ) : null}
        <Pill inAt={L(W7.n650) - 6} y={90} c={PAL.yellow} size={46}>500 WORDS ≈ 650 TRIPS</Pill>
      </AbsoluteFill>
      <Motes seed="s27m" n={34} color={PAL.yellow} t={t} size={2.4} opacity={0.3} />
      <Grade shadows={PAL.plum} highlights={PAL.yellow} strength={0.22} />
    </TactileStage>
  );
};
