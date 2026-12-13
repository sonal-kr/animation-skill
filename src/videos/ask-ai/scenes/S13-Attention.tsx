/**
 * S13 · Attention (global 8340–8906)
 * A dark glass hall with light shafts. The sentence "She sat on the river bank" stands as six word blocks on a glossy floor.
 *  · "So the AI lets every word…" → the blocks slam down one by one.
 *  · "…look" → every block opens a pair of eyes; "at every other word" → 15 arcs draw between every pair, the eyes dart.
 *  · "and ask" → the others turn to "bank"; a speech bubble types "Which of you changes what I mean?" word by word while
 *    bank's gaze sweeps the row: each arc lights in turn and a weight bar fills under each word
 *    (She 6 % · sat 9 % · on 5 % · the 3 % · river 77 %); on "mean" the bank → river arc swells thick and yellow.
 *  · "This trick is called attention" → STEP 3 · STATION 3 OF 7 + ATTENTION slams in over the web.
 * Exit: matchMorph (the bank block → the bank pin on the map).
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, ImpactBurst, springAt, threePhaseEntry, elasticSquash, rgba, mix, shade } from "../../../components/hybrid-kit";
import { Bokeh, Grade, Motes, Shaft, SVG, FONT } from "../../only-one/props/cine";
import { AskDefs, WordBlock, blockW } from "../props/blocks";
import { PAL } from "../props/palette";
import { P4, W4 } from "../cues";

const H = 96;
const Y = 700;
const WORDS = [
  { w: "She", c: PAL.lime, wt: 6 },
  { w: "sat", c: PAL.purple, wt: 9 },
  { w: "on", c: PAL.sky, wt: 5 },
  { w: "the", c: PAL.azure, wt: 3 },
  { w: "river", c: PAL.cyan, wt: 77 },
  { w: "bank", c: PAL.pink, wt: 0 },
];
const GAP = 70;
const XS = (() => {
  const ws = WORDS.map((d) => blockW(d.w, H));
  const total = ws.reduce((a, b) => a + b, 0) + GAP * (ws.length - 1);
  let x = 960 - total / 2;
  return ws.map((w) => { const c = x + w / 2; x += w + GAP; return c; });
})();
const BANK = 5;
const RIVER = 4;
export const S13_BANK_PATH = (() => {
  const w = blockW("bank", H);
  const x = XS[BANK] - w / 2;
  const y = Y - H / 2;
  const r = H * 0.24;
  return `M ${x + r} ${y} L ${x + w - r} ${y} Q ${x + w} ${y} ${x + w} ${y + r} L ${x + w} ${y + H - r} Q ${x + w} ${y + H} ${x + w - r} ${y + H} L ${x + r} ${y + H} Q ${x} ${y + H} ${x} ${y + H - r} L ${x} ${y + r} Q ${x} ${y} ${x + r} ${y} Z`;
})();

const PAIRS: [number, number][] = [];
for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) PAIRS.push([i, j]);
const TOP = Y - H / 2 - 44;
const arcD = (i: number, j: number) => {
  const a = XS[i];
  const b = XS[j];
  const hgt = 70 + 62 * (j - i);
  return `M ${a} ${TOP} C ${a} ${TOP - hgt} ${b} ${TOP - hgt} ${b} ${TOP}`;
};

/** bank's question: word → onset */
const ASK = [
  { w: "Which", at: W4.which },
  { w: "of", at: W4.of },
  { w: "you", at: W4.you },
  { w: "changes", at: W4.changes },
  { w: "what", at: W4.what },
  { w: "I", at: W4.i },
  { w: "mean?", at: W4.mean },
];
/** bank's gaze sweeps the row while it asks: target index → onset */
const SCAN = [
  { k: 0, at: W4.which },
  { k: 1, at: W4.of },
  { k: 2, at: W4.you },
  { k: 3, at: W4.changes },
  { k: 4, at: W4.what },
];

export const S13Attention: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = (g: number) => g - P4.S13.offset;
  const t = frame;

  const asking = springAt(frame, fps, "TACTILE_WEIGHT", L(W4.ask) - 4);
  const titleIn = springAt(frame, fps, "TACTILE_WEIGHT", L(W4.this) - 6);
  // camera: settle wide, lean in toward bank while it asks, back out for the title
  const push = Math.min(1, asking) * (1 - Math.min(1, titleIn));
  const camS = 1 + 0.05 * push;
  const camX = (XS[BANK] - 960) * 0.12 * push;
  const camY = -40 * push;

  const eyesOpen = (i: number) => springAt(frame, fps, "SNAPPY_POP", L(W4.look) - 6 + i * 3);
  const arcIn = (n: number) => springAt(frame, fps, "TACTILE_WEIGHT", L(W4.every2) - 6 + n * 3);
  const scanIdx = SCAN.reduce((acc, s) => (frame >= L(s.at) - 4 ? s.k : acc), -1);
  const weightOf = (k: number) => {
    const s = SCAN.find((x) => x.k === k);
    if (!s) return 0;
    return Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(s.at) - 2));
  };
  const swell = springAt(frame, fps, "HEAVY_SLAM", L(W4.mean) - 6);

  // gaze target per block (x on screen)
  const gaze = (i: number): number => {
    if (frame < L(W4.every2) - 6) return XS[Math.min(5, i + 1)] * 0.3 + XS[i] * 0.7 + Math.sin(t / 14 + i) * 30;
    if (frame < L(W4.ask) - 4) {
      const k = Math.floor((frame - L(W4.every2)) / 9 + i * 2) % 6;
      return XS[k === i ? (k + 1) % 6 : k];
    }
    if (i === BANK) return scanIdx >= 0 ? XS[frame >= L(W4.mean) - 6 ? RIVER : scanIdx] : XS[RIVER];
    return XS[BANK];
  };

  return (
    <TactileStage mode="voidNight" baseColor={PAL.ink} palette={{ shadow: PAL.ink, accents: [PAL.cyan, PAL.pink, PAL.yellow] }} vignette={0.55} grain={0.05}>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, ${PAL.ink} 0%, ${PAL.night} 40%, ${PAL.plum} 78%, ${PAL.deep} 100%)` }} />
      <Bokeh seed="s13b" n={28} colors={[PAL.purple, PAL.pink, PAL.azure, PAL.yellow]} rMin={6} rMax={20} opacity={0.28} blur={5} />
      <AbsoluteFill style={{ transform: `translate(${-camX}px, ${camY}px) scale(${camS})`, transformOrigin: `${960 + camX}px 600px` }}>
        <svg width={1920} height={1080} style={SVG}>
          <AskDefs />
          <defs>
            <linearGradient id="s13floor" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor={PAL.plum} />
              <stop offset="1" stopColor={PAL.ink} />
            </linearGradient>
          </defs>
          {/* hall: back wall panels with glowing seams */}
          {Array.from({ length: 13 }, (_, i) => (
            <rect key={i} x={-120 + i * 180} y={40} width={168} height={680} rx={10} fill={rgba(PAL.deep, 0.35)} stroke={rgba(PAL.violet, 0.6)} strokeWidth={2} />
          ))}
          <rect x={-200} y={300} width={2320} height={6} fill={rgba(PAL.purple, 0.5)} />
          <Shaft id="s13s1" x1={520} y1={-40} x2={420} y2={780} w1={90} w2={360} color={PAL.purple} opacity={0.28} />
          <Shaft id="s13s2" x1={1400} y1={-40} x2={1520} y2={780} w1={90} w2={380} color={PAL.pink} opacity={0.24} />
          {/* glossy floor with perspective lines */}
          <rect x={-200} y={760} width={2320} height={420} fill="url(#s13floor)" />
          <rect x={-200} y={758} width={2320} height={4} fill={PAL.azure} opacity={0.7} />
          {Array.from({ length: 23 }, (_, i) => {
            const x = -1240 + i * 200;
            return <path key={i} d={`M ${960 + (x - 960) * 0.35} 762 L ${x} 1100`} stroke={PAL.violet} strokeWidth={2} opacity={0.5} />;
          })}
          {[800, 860, 950, 1070].map((y) => <rect key={y} x={-200} y={y} width={2320} height={2} fill={PAL.violet} opacity={0.5} />)}

          {/* the attention web */}
          {PAIRS.map(([i, j], n) => {
            const s = Math.min(1, arcIn(n));
            if (s < 0.01) return null;
            const isBank = j === BANK;
            const k = isBank ? weightOf(i) : 0;
            const hot = isBank && i === RIVER ? Math.min(1.1, swell) : 0;
            const wt = WORDS[i].wt / 100;
            const dim = isBank ? 1 : 1 - 0.55 * Math.min(1, asking);
            const w = 3 + (isBank ? 4 + 22 * wt * k : 0) + 10 * hot;
            const c = hot > 0.01 ? mix(PAL.pink, PAL.yellow, Math.min(1, hot)) : isBank && k > 0.01 ? mix(PAL.sky, PAL.pink, k) : mix(WORDS[i].c, WORDS[j].c, 0.5);
            return (
              <g key={n} opacity={dim}>
                {hot > 0.01 ? <path d={arcD(i, j)} stroke={PAL.yellow} strokeWidth={w + 30} fill="none" opacity={0.35 * hot} filter="url(#ab-blur12)" /> : null}
                <path d={arcD(i, j)} pathLength={1} strokeDasharray={`${s} 1`} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" opacity={0.85} />
              </g>
            );
          })}
          {/* moving sparks (deterministic: placed by frame, not by SMIL) */}
          {PAIRS.map(([i, j], n) => {
            if (Math.min(1, arcIn(n)) < 0.99) return null;
            const isBank = j === BANK;
            const u = ((t * (isBank ? 0.018 : 0.011) + n * 0.137) % 1);
            const fwd = n % 2 === 0;
            const p = fwd ? u : 1 - u;
            const a = XS[i];
            const b = XS[j];
            const hgt = 70 + 62 * (j - i);
            const B3 = (p0: number, p1: number, p2: number, p3: number, x: number) => (1 - x) ** 3 * p0 + 3 * (1 - x) ** 2 * x * p1 + 3 * (1 - x) * x * x * p2 + x ** 3 * p3;
            const x = B3(a, a, b, b, p);
            const y = B3(TOP, TOP - hgt, TOP - hgt, TOP, p);
            const dim = isBank ? 1 : 1 - 0.6 * Math.min(1, asking);
            return <circle key={`sp${n}`} cx={x} cy={y} r={isBank && i === RIVER && swell > 0.5 ? 10 : 5} fill={isBank && i === RIVER && swell > 0.5 ? PAL.yellow : PAL.white} opacity={0.75 * dim} />;
          })}

          {/* reflections */}
          <g opacity={0.2 - 0.1 * Math.min(1, asking)} transform={`translate(0 ${2 * 760}) scale(1 -1)`}>
            {WORDS.map((d, i) => (frame >= L(W4.so) - 12 + i * 5 ? <WordBlock key={i} x={XS[i]} y={Y} text={d.w} color={d.c} h={H} /> : null))}
          </g>

          {/* blocks, eyes, weight bars */}
          {WORDS.map((d, i) => {
            const delay = L(W4.so) - 12 + i * 5;
            const e = threePhaseEntry({ frame, fps, delay, preset: "HEAVY_SLAM", from: { x: 0, y: -320 } });
            if (e.opacity < 0.01) return null;
            const sq = elasticSquash(frame, fps, delay + 10, 0.14);
            const w = blockW(d.w, H);
            const eo = Math.min(1, eyesOpen(i));
            const blink = Math.abs(((t + i * 37) % 150) - 4) < 4 ? 0.15 : 1;
            const gx = gaze(i);
            const dx = Math.max(-1, Math.min(1, (gx - XS[i]) / 260));
            const isBank = i === BANK;
            const hot = i === RIVER ? Math.min(1, swell) : 0;
            const asked = isBank ? Math.min(1, asking) : 0;
            const wk = weightOf(i);
            return (
              <g key={i} transform={`translate(0 ${e.y})`} opacity={e.opacity}>
                <g transform={`translate(${XS[i]} ${Y + H / 2}) scale(${frame >= delay + 10 ? sq.scaleX : 1} ${frame >= delay + 10 ? sq.scaleY : 1}) translate(${-XS[i]} ${-(Y + H / 2)})`}>
                  <WordBlock x={XS[i]} y={Y} text={d.w} color={d.c} h={H} glow={0.3 + hot * 1.2 + asked * 0.6} />
                  {/* eyes perched on top */}
                  {eo > 0.01
                    ? [-1, 1].map((s) => {
                        const ex = XS[i] + s * Math.min(30, w * 0.18);
                        const ey = Y - H / 2 - 22;
                        return (
                          <g key={s} transform={`translate(${ex} ${ey}) scale(${eo} ${eo * blink})`}>
                            <ellipse rx={20} ry={23} fill={PAL.white} stroke={shade(d.c, 0.4)} strokeWidth={4} />
                            <circle cx={dx * 8} cy={2} r={9.5} fill={PAL.ink} />
                            <circle cx={dx * 8 + 3} cy={-2} r={3} fill={PAL.white} />
                          </g>
                        );
                      })
                    : null}
                </g>
                {/* weight bar under each word that bank looks at */}
                {!isBank && wk > 0.01 ? (
                  <g transform={`translate(${XS[i]} ${Y + H / 2 + 56})`} opacity={Math.min(1, wk * 1.5)}>
                    <rect x={-70} y={-11} width={140} height={22} rx={11} fill={rgba(PAL.ink, 0.85)} stroke={rgba(PAL.white, 0.3)} strokeWidth={2} />
                    <rect x={-66} y={-7} width={Math.max(4, 132 * (d.wt / 100) * wk)} height={14} rx={7} fill={i === RIVER ? PAL.yellow : PAL.pink} />
                    <text x={0} y={48} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={i === RIVER ? 40 : 30} fill={i === RIVER ? PAL.yellow : mix(PAL.pink, PAL.white, 0.4)}>{Math.round(d.wt * wk)}%</text>
                  </g>
                ) : null}
              </g>
            );
          })}
        </svg>
        <ImpactBurst at={L(W4.mean) - 2} x={XS[RIVER]} y={Y - 40} color={PAL.yellow} radius={90} flatten={0.5} particles={12} seed="s13river" />

        {/* bank's question */}
        {(() => {
          const e = threePhaseEntry({ frame, fps, delay: L(W4.ask) - 2, preset: "SNAPPY_POP", from: { x: 30, y: 40 } });
          const x = threePhaseEntry({ frame, fps, delay: L(W4.this) - 8, preset: "SNAPPY_POP", mode: "exit", from: { x: 0, y: -30 } });
          const o = e.opacity * x.opacity;
          if (o < 0.01) return null;
          const bx = XS[BANK] - 120;
          return (
            <div style={{ position: "absolute", left: bx, top: 250, transform: `translate(-50%, -50%) translate(${e.x}px, ${e.y + x.y}px) scale(${e.scale * x.scale})`, transformOrigin: "80% 120%", opacity: o }}>
              <div style={{ padding: "18px 34px", borderRadius: 34, background: PAL.white, color: PAL.ink, fontFamily: FONT, fontWeight: 900, fontSize: 46, whiteSpace: "nowrap", boxShadow: `0 10px 0 ${shade(PAL.pink, 0.3)}, 0 0 50px ${rgba(PAL.pink, 0.5)}`, border: `5px solid ${PAL.pink}`, minWidth: 120, minHeight: 62 }}>
                {ASK.map((a, i) => {
                  const s = springAt(frame, fps, "SNAPPY_POP", L(a.at) - 3);
                  if (s < 0.01) return null;
                  const key = a.w === "mean?" || a.w === "changes";
                  return (
                    <span key={i} style={{ display: "inline-block", marginRight: 12, transform: `translateY(${(1 - Math.min(1, s)) * 16}px) scale(${0.6 + 0.4 * Math.min(1.1, s)})`, opacity: Math.min(1, s * 1.4), color: key ? PAL.magenta : PAL.ink }}>
                      {a.w}
                    </span>
                  );
                })}
              </div>
              <svg width={80} height={60} style={{ position: "absolute", left: "72%", top: "100%", overflow: "visible" }}>
                <path d="M 0 -6 L 50 -6 L 56 46 Z" fill={PAL.white} stroke={PAL.pink} strokeWidth={5} strokeLinejoin="round" />
                <rect x={-4} y={-12} width={62} height={10} fill={PAL.white} />
              </svg>
            </div>
          );
        })()}
      </AbsoluteFill>

      {/* STEP 3 · ATTENTION */}
      {(() => {
        const e1 = threePhaseEntry({ frame, fps, delay: L(W4.trick) - 4, preset: "HEAVY_SLAM", from: { x: 0, y: -50 } });
        const e2 = threePhaseEntry({ frame, fps, delay: L(W4.attention) - 6, preset: "HEAVY_SLAM", from: { x: 0, y: 80 } });
        if (e1.opacity < 0.01) return null;
        return (
          <AbsoluteFill style={{ pointerEvents: "none" }}>
            <div style={{ position: "absolute", left: 960, top: 92, transform: `translate(-50%, 0) translate(${e1.x}px, ${e1.y}px) scale(${e1.scale})`, opacity: e1.opacity, padding: "8px 30px", borderRadius: 999, background: PAL.yellow, color: PAL.ink, fontFamily: FONT, fontWeight: 900, fontSize: 34, letterSpacing: 5, whiteSpace: "nowrap" }}>STEP 3 · STATION 3 OF 7</div>
            <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 150, letterSpacing: 8, color: PAL.white, opacity: e2.opacity, transform: `translate(${e2.x}px, ${e2.y}px) scale(${e2.scale})`, textShadow: `0 7px 0 ${shade(PAL.yellow, 0.4)}, 0 14px 0 ${shade(PAL.violet, 0.5)}, 0 0 70px ${rgba(PAL.yellow, 0.6)}` }}>ATTENTION</div>
          </AbsoluteFill>
        );
      })()}
      <Motes seed="s13m" n={40} color={PAL.pink} t={t} size={2.4} opacity={0.3} />
      <Grade shadows={PAL.plum} highlights={PAL.pink} strength={0.24} />
    </TactileStage>
  );
};
