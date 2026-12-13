/**
 * S18 · Dials (global 11424–12880)
 * Inside the laptop: the model's parameters. One hand-projected wall, the camera changes grammar without a cut.
 *  · "Nobody" → an empty spotlight on a dark floor, NOBODY. slams in; "…the most surprising part".
 *  · "Everything it knows lives in a huge set of numbers" → word chips it has learned (cat, Paris, bank, river, sky,
 *    grammar, joke) fly into the light and dissolve into a 12 × 6 block of number cells; "called parameters" → label.
 *  · "Think of them as dials" → every cell turns into a dial (track, value arc, pointer), in a wave.
 *  · "A big model has hundreds of billions" → long pull-back, the wall of dials swings into perspective and runs off
 *    to both sides; counter → 400,000,000,000 DIALS.
 *  · "At the start, every dial is set at random" → every pointer whirls and lands somewhere random.
 *  · "Ask it anything and it spits out gibberish" → a chat window: "Why is the sky blue?" → garbled tokens, GIBBERISH.
 *  · "Then training begins" → STEP 5 · STATION 5 OF 7 · TRAINING.
 *  · "Show it a sentence with the last word hidden" → The · cat · sat · on · the · [ ] slide in on a rail; a shutter
 *    slams over the last slot with a "?". Part 6 continues from here ("The cat sat on the…").
 */
import React from "react";
import { AbsoluteFill, interpolate, Easing, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, ImpactBurst, springAt, springTrack, threePhaseEntry, elasticSquash, rand, rgba, mix, shade } from "../../../components/hybrid-kit";
import { Bokeh, Grade, Motes, Shaft, SVG, FONT } from "../../only-one/props/cine";
import { AskDefs, WordBlock, blockW } from "../props/blocks";
import { PAL } from "../props/palette";
import { P5, W5 } from "../cues";

const SP = 120;
const COLS = 12;
const ROWS = 6;
const F = 1000;

type Cam = { tx: number; ty: number; a: number; d: number };
const proj = (c: Cam, X: number, Y: number) => {
  const ar = (c.a * Math.PI) / 180;
  const xr = (X - c.tx) * Math.cos(ar);
  const zr = (X - c.tx) * Math.sin(ar);
  const s = F / Math.max(80, c.d + zr);
  return { x: 960 + xr * s, y: 540 + (Y - c.ty) * s, s, sx: s * Math.cos(ar) };
};

export const valColor = (v: number) => (v < 0 ? mix(PAL.sky, PAL.azure, -v) : mix(PAL.purple, PAL.pink, v));

/** one dial at the origin, radius 46; angle in degrees (−135 … 135) */
export const Dial: React.FC<{ v: number; ang: number; lod: number }> = ({ v, ang, lod }) => {
  const c = valColor(v);
  const rad = (a: number) => ((a - 90) * Math.PI) / 180;
  const arc = (a0: number, a1: number, r: number) => {
    const p0 = { x: Math.cos(rad(a0)) * r, y: Math.sin(rad(a0)) * r };
    const p1 = { x: Math.cos(rad(a1)) * r, y: Math.sin(rad(a1)) * r };
    return `M ${p0.x} ${p0.y} A ${r} ${r} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} ${a1 > a0 ? 1 : 0} ${p1.x} ${p1.y}`;
  };
  if (lod < 0.3) {
    return (
      <g>
        <circle r={46} fill={shade(PAL.deep, 0.3)} stroke={c} strokeWidth={8} />
        <path d={`M 0 0 L ${Math.cos(rad(ang)) * 36} ${Math.sin(rad(ang)) * 36}`} stroke={PAL.yellow} strokeWidth={10} strokeLinecap="round" />
      </g>
    );
  }
  return (
    <g>
      <circle r={52} fill={shade(PAL.violet, 0.55)} />
      <circle r={46} fill={PAL.night} stroke={rgba(PAL.white, 0.15)} strokeWidth={3} />
      <path d={arc(-135, 135, 36)} stroke={rgba(PAL.white, 0.12)} strokeWidth={8} fill="none" strokeLinecap="round" />
      {Math.abs(ang) > 1 ? <path d={arc(0, Math.max(-135, Math.min(135, ang)), 36)} stroke={c} strokeWidth={8} fill="none" strokeLinecap="round" /> : null}
      {[-135, -90, -45, 0, 45, 90, 135].map((a) => (
        <path key={a} d={`M ${Math.cos(rad(a)) * 42} ${Math.sin(rad(a)) * 42} L ${Math.cos(rad(a)) * 46} ${Math.sin(rad(a)) * 46}`} stroke={rgba(PAL.white, 0.4)} strokeWidth={2} />
      ))}
      <path d={`M 0 0 L ${Math.cos(rad(ang)) * 30} ${Math.sin(rad(ang)) * 30}`} stroke={PAL.yellow} strokeWidth={6} strokeLinecap="round" />
      <circle r={9} fill={PAL.yellow} stroke={shade(PAL.yellow, 0.4)} strokeWidth={3} />
    </g>
  );
};

const LEARNED = [
  { w: "cat", c: PAL.lime, x: -700, y: -300 },
  { w: "Paris", c: PAL.yellow, x: 760, y: -320 },
  { w: "bank", c: PAL.pink, x: -820, y: 180 },
  { w: "river", c: PAL.cyan, x: 840, y: 220 },
  { w: "sky", c: PAL.sky, x: -260, y: -460 },
  { w: "grammar", c: PAL.purple, x: 300, y: 470 },
  { w: "joke", c: PAL.magenta, x: -380, y: 480 },
];
const GIB = ["vlorp", "##sk", "7q", "blu", "ðrn", "the the", "zzk", "Ωmat", "…", "pf", "qq3", "yel"];
const SENT = ["The", "cat", "sat", "on", "the"];
/** the hidden-word sentence's layout (Part 6 continues on it) */
export const SENT_LAYOUT = (() => {
  const H = 100;
  const ws = [...SENT.map((w) => blockW(w, H)), 190];
  const total = ws.reduce((a, b) => a + b, 0) + 30 * (ws.length - 1);
  let x = 960 - total / 2;
  const xs = ws.map((w) => { const cx = x + w / 2; x += w + 30; return cx; });
  return { H, ws, xs, Y: 720, words: SENT };
})();

export const S18Dials: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = (g: number) => g - P5.S18.offset;
  const t = frame;

  // ── camera
  const ck = springTrack(frame, fps, [
    { frame: 0, value: { tx: 0, ty: 40, a: 0, d: 1500 } },
    { frame: L(W5.everything) - 10, value: { tx: 0, ty: 0, a: 0, d: 1250 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W5.think) - 6, value: { tx: 0, ty: 0, a: 0, d: 1120 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W5.big) - 4, value: { tx: 300, ty: 0, a: 38, d: 5200 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W5.atTheStart) - 6, value: { tx: 200, ty: 0, a: 26, d: 3000 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W5.then) - 6, value: { tx: 200, ty: -40, a: 30, d: 3600 }, preset: "TACTILE_WEIGHT" },
  ]);
  const cam: Cam = { ...ck, a: ck.a + Math.sin(t / 80) * 1.2 };

  // ── phases
  const nobodyIn = threePhaseEntry({ frame, fps, delay: L(W5.nobody) - 4, preset: "HEAVY_SLAM", from: { x: 0, y: -60 } });
  const nobodyOut = threePhaseEntry({ frame, fps, delay: L(W5.everything) - 12, preset: "SNAPPY_POP", mode: "exit", from: { x: 0, y: -40 } });
  const cellIn = (c: number, r: number) => springAt(frame, fps, "SNAPPY_POP", L(W5.huge) - 10 + (c + r) * 2);
  const dialK = (c: number, r: number) => Math.min(1, springAt(frame, fps, "SNAPPY_POP", L(W5.dials) - 10 + (c + r * 0.6) * 2.2));
  const wallIn = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W5.big) - 4));
  const spinEnv = interpolate(frame, [L(W5.every) - 10, L(W5.every) + 10, L(W5.random) - 4, L(W5.random) + 14], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const landed = frame >= L(W5.random) + 2;
  const spinPhase = interpolate(frame, [L(W5.every) - 10, L(W5.random) + 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const chatIn = threePhaseEntry({ frame, fps, delay: L(W5.ask) - 8, preset: "HEAVY_SLAM", from: { x: 120, y: 0 } });
  const chatOut = threePhaseEntry({ frame, fps, delay: L(W5.then) - 10, preset: "SNAPPY_POP", mode: "exit", from: { x: 120, y: 0 } });
  const trainDim = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W5.then) - 6));
  const cardUp = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W5.show) - 8));

  const angleOf = (seed: string, c: number, r: number) => {
    const v0 = rand(`${seed}v0-${c}-${r}`, -1, 1);
    const v1 = rand(`${seed}v1-${c}-${r}`, -1, 1);
    const base = (landed ? v1 : v0) * 135;
    const whirl = spinEnv > 0 ? Math.sin(spinPhase * Math.PI) * (720 + 360 * rand(`${seed}w-${c}-${r}`)) : 0;
    const v = landed ? v1 : v0;
    return { v, ang: base + whirl * (landed ? 0 : 1) + (landed ? (1 - Math.min(1, (frame - L(W5.random) - 2) / 12)) * 40 * Math.sin((frame - L(W5.random)) / 1.5) : 0) };
  };

  // real grid
  const gx = (c: number) => (c - (COLS - 1) / 2) * SP;
  const gy = (r: number) => (r - (ROWS - 1) / 2) * SP;

  // wall of dials beyond the real grid
  const wall: React.ReactNode[] = [];
  if (wallIn > 0.01) {
    for (let c = -34; c <= 46; c++) {
      for (let r = -9; r <= 9; r++) {
        const inGrid = c >= 0 && c < COLS && r >= 0 && r < ROWS;
        if (inGrid) continue;
        const X = gx(c);
        const Y = gy(r);
        const q = proj(cam, X, Y);
        if (q.x < -80 || q.x > 2000 || q.y < -80 || q.y > 1160) continue;
        const dist = Math.hypot(c - 5.5, r - 2.5);
        const appear = Math.max(0, Math.min(1, wallIn * 30 - dist * 0.7));
        if (appear < 0.02) continue;
        const { v, ang } = angleOf("w", c, r);
        wall.push(
          <g key={`${c}:${r}`} transform={`translate(${q.x} ${q.y}) scale(${q.sx} ${q.s})`} opacity={appear * Math.min(1, q.s * 3)}>
            <Dial v={v} ang={ang} lod={q.s} />
          </g>,
        );
      }
    }
  }

  const counterN = Math.round(4e11 * interpolate(frame, [L(W5.hundreds) - 6, L(W5.billionsEnd)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }));
  const counterE = threePhaseEntry({ frame, fps, delay: L(W5.hundreds) - 10, preset: "SNAPPY_POP", from: { x: 0, y: -40 } });
  const counterX = threePhaseEntry({ frame, fps, delay: L(W5.ask) - 10, preset: "SNAPPY_POP", mode: "exit", from: { x: 0, y: -30 } });

  const spot = 1 - Math.min(1, wallIn);
  const floorQ = proj(cam, 0, 520);

  return (
    <TactileStage mode="voidNight" baseColor={PAL.ink} palette={{ shadow: PAL.ink, accents: [PAL.sky, PAL.pink, PAL.yellow] }} vignette={0.55} grain={0.05}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, ${PAL.deep} 0%, ${PAL.night} 50%, ${PAL.ink} 100%)` }} />
      <Bokeh seed="s18b" n={26} colors={[PAL.sky, PAL.purple, PAL.pink]} rMin={6} rMax={20} opacity={0.28} blur={5} />
      <svg width={1920} height={1080} style={SVG}>
        <AskDefs />
        {/* the empty spotlight (nobody) */}
        {spot > 0.01 ? (
          <g opacity={spot}>
            <Shaft id="s18shaft" x1={900} y1={-60} x2={760} y2={floorQ.y} w1={120} w2={760} color={PAL.sky} opacity={0.22} />
            <ellipse cx={floorQ.x} cy={floorQ.y} rx={520 * floorQ.s} ry={110 * floorQ.s} fill={rgba(PAL.sky, 0.25)} />
            <ellipse cx={floorQ.x} cy={floorQ.y} rx={420 * floorQ.s} ry={80 * floorQ.s} fill="none" stroke={rgba(PAL.sky, 0.6)} strokeWidth={4} strokeDasharray="14 12" />
          </g>
        ) : null}
        {/* back glow behind the wall */}
        {wallIn > 0.01 ? <ellipse cx={960} cy={560} rx={1100} ry={420} fill={rgba(PAL.violet, 0.35 * wallIn)} filter="url(#ab-blur30)" /> : null}
        {wall}

        {/* learned things flying in and dissolving into the numbers */}
        {LEARNED.map((d, i) => {
          const k = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W5.knows) - 12 + i * 4));
          if (k < 0.01 || k > 0.995) return null;
          const tgt = proj(cam, gx((i * 5) % COLS), gy((i * 2) % ROWS));
          const sx = 960 + d.x;
          const sy = 540 + d.y;
          const x = sx + (tgt.x - sx) * k;
          const y = sy + (tgt.y - sy) * k;
          return <WordBlock key={d.w} x={x} y={y} text={d.w} color={d.c} h={64 * (1 - 0.7 * k)} opacity={Math.min(1, (1 - k) * 4)} glow={0.6} />;
        })}

        {/* the real 12 × 6 block: numbers, then dials */}
        {Array.from({ length: COLS * ROWS }, (_, n) => {
          const c = n % COLS;
          const r = Math.floor(n / COLS);
          const e = Math.min(1.1, cellIn(c, r));
          if (e < 0.01) return null;
          const q = proj(cam, gx(c), gy(r));
          const dk = dialK(c, r);
          const { v, ang } = angleOf("g", c, r);
          const num = (v >= 0 ? " " : "−") + Math.abs(v).toFixed(2);
          return (
            <g key={n} transform={`translate(${q.x} ${q.y}) scale(${q.sx * e} ${q.s * e})`}>
              {dk < 0.99 ? (
                <g opacity={1 - dk}>
                  <rect x={-52} y={-34} width={104} height={68} rx={14} fill={PAL.night} stroke={valColor(v)} strokeWidth={4} />
                  <text y={12} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill={mix(valColor(v), PAL.white, 0.5)}>{num}</text>
                </g>
              ) : null}
              {dk > 0.01 ? (
                <g transform={`scale(${dk})`} opacity={dk}>
                  <Dial v={v} ang={dk * ang} lod={1} />
                </g>
              ) : null}
            </g>
          );
        })}

        {/* gibberish chat */}
        {chatIn.opacity > 0.01 && chatOut.opacity > 0.01 ? (
          <g transform={`translate(${1290 + chatIn.x + chatOut.x} 520) scale(${chatIn.scale * chatOut.scale})`} opacity={chatIn.opacity * chatOut.opacity}>
            <rect x={-330} y={-230} width={660} height={460} rx={34} fill={rgba(PAL.ink, 0.94)} stroke={PAL.sky} strokeWidth={5} />
            <rect x={-330} y={-230} width={660} height={60} rx={30} fill={rgba(PAL.sky, 0.2)} />
            {[0, 1, 2].map((k) => <circle key={k} cx={-290 + k * 30} cy={-200} r={9} fill={[PAL.pink, PAL.yellow, PAL.lime][k]} />)}
            <rect x={-10} y={-150} width={310} height={56} rx={28} fill={PAL.pink} />
            <text x={145} y={-113} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={26} fill={PAL.white}>Why is the sky blue?</text>
            {GIB.map((g, i) => {
              const s = springAt(frame, fps, "SNAPPY_POP", L(W5.spits) - 6 + i * 4);
              if (s < 0.01) return null;
              const row = Math.floor(i / 4);
              const col = i % 4;
              const c = [PAL.lime, PAL.cyan, PAL.yellow, PAL.purple, PAL.magenta, PAL.sky][(i * 5) % 6];
              return (
                <g key={i} transform={`translate(${-290 + col * 140 + (row % 2) * 30} ${-40 + row * 62}) rotate(${(rand(`gb${i}`) - 0.5) * 16}) scale(${Math.min(1.1, s)})`}>
                  <rect x={0} y={-24} width={120} height={44} rx={12} fill={rgba(c, 0.25)} stroke={c} strokeWidth={3} />
                  <text x={60} y={8} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={24} fill={c}>{g}</text>
                </g>
              );
            })}
            {(() => {
              const e = threePhaseEntry({ frame, fps, delay: L(W5.gibberish) - 4, preset: "HEAVY_SLAM", from: { x: 0, y: -40 } });
              if (e.opacity < 0.01) return null;
              return (
                <g transform={`translate(40 ${170 + e.y}) rotate(-6) scale(${e.scale})`} opacity={e.opacity}>
                  <rect x={-170} y={-38} width={340} height={76} rx={14} fill={rgba(PAL.ink, 0.6)} stroke={PAL.magenta} strokeWidth={7} />
                  <text y={18} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={50} letterSpacing={4} fill={PAL.magenta}>GIBBERISH</text>
                </g>
              );
            })()}
          </g>
        ) : null}
      </svg>

      {/* dim the wall for training */}
      <AbsoluteFill style={{ background: rgba(PAL.ink, 0.45 * trainDim), pointerEvents: "none" }} />

      {/* the hidden-word sentence */}
      {frame > L(W5.show) - 12 ? (
        <svg width={1920} height={1080} style={SVG}>
          <AskDefs />
          {(() => {
            const H = 100;
            const ws = [...SENT.map((w) => blockW(w, H)), 190];
            const total = ws.reduce((a, b) => a + b, 0) + 30 * (ws.length - 1);
            let x = 960 - total / 2;
            const xs = ws.map((w) => { const cx = x + w / 2; x += w + 30; return cx; });
            const railE = threePhaseEntry({ frame, fps, delay: L(W5.show) - 10, preset: "TACTILE_WEIGHT", from: { x: 0, y: 40 } });
            const shut = springAt(frame, fps, "HEAVY_SLAM", L(W5.hidden) - 8);
            const sq = elasticSquash(frame, fps, L(W5.hidden) + 2, 0.12);
            const Y = 720;
            return (
              <g>
                <g opacity={railE.opacity} transform={`translate(0 ${railE.y})`}>
                  <rect x={xs[0] - ws[0] / 2 - 60} y={Y + 70} width={total + 120} height={18} rx={9} fill={PAL.violet} />
                  <rect x={xs[0] - ws[0] / 2 - 60} y={Y + 70} width={total + 120} height={5} rx={3} fill={PAL.sky} opacity={0.7} />
                </g>
                {SENT.map((w, i) => {
                  const e = threePhaseEntry({ frame, fps, delay: L(W5.sentence) - 14 + i * 4, preset: "HEAVY_SLAM", from: { x: -260, y: 0 } });
                  if (e.opacity < 0.01) return null;
                  return <WordBlock key={i} x={xs[i] + e.x} y={Y} text={w} color={[PAL.lime, PAL.cyan, PAL.purple, PAL.sky, PAL.azure][i]} h={H} opacity={e.opacity} />;
                })}
                {/* the empty slot */}
                {(() => {
                  const e = threePhaseEntry({ frame, fps, delay: L(W5.last) - 8, preset: "SNAPPY_POP", from: { x: 0, y: 30 } });
                  if (e.opacity < 0.01) return null;
                  const sx = xs[5];
                  const w = ws[5];
                  return (
                    <g opacity={e.opacity} transform={`translate(${sx} ${Y + e.y})`}>
                      <rect x={-w / 2} y={-H / 2} width={w} height={H} rx={24} fill={rgba(PAL.yellow, 0.12)} stroke={PAL.yellow} strokeWidth={5} strokeDasharray="14 10" />
                      {shut > 0.01 ? (
                        <g transform={`scale(${frame >= L(W5.hidden) + 2 ? sq.scaleX : 1} ${frame >= L(W5.hidden) + 2 ? sq.scaleY : 1})`}>
                          <clipPath id="s18slot"><rect x={-w / 2} y={-H / 2} width={w} height={H} rx={24} /></clipPath>
                          <g clipPath="url(#s18slot)">
                            <rect x={-w / 2} y={-H / 2 - H + H * Math.min(1, shut)} width={w} height={H} fill={PAL.plum} />
                            {Array.from({ length: 6 }, (_, k) => (
                              <rect key={k} x={-w / 2 - 40 + k * 46} y={-H / 2 - H + H * Math.min(1, shut)} width={22} height={H * 1.6} fill={PAL.yellow} opacity={0.85} transform={`skewX(-30)`} />
                            ))}
                            <circle cx={0} cy={-H + H * Math.min(1, shut)} r={34} fill={PAL.ink} stroke={PAL.yellow} strokeWidth={5} />
                            <text x={0} y={-H + H * Math.min(1, shut) + 17} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={48} fill={PAL.yellow}>?</text>
                          </g>
                        </g>
                      ) : null}
                    </g>
                  );
                })()}
              </g>
            );
          })()}
        </svg>
      ) : null}
      <ImpactBurst at={L(W5.hidden) + 2} x={1360} y={720} color={PAL.yellow} radius={160} flatten={0.5} particles={12} seed="s18hide" />

      {/* overlays */}
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        {nobodyIn.opacity > 0.01 && nobodyOut.opacity > 0.01 ? (
          <div style={{ position: "absolute", left: 960, top: 420, transform: `translate(-50%, -50%) translate(${nobodyIn.x}px, ${nobodyIn.y + nobodyOut.y}px) scale(${nobodyIn.scale * nobodyOut.scale})`, opacity: nobodyIn.opacity * nobodyOut.opacity, textAlign: "center", fontFamily: FONT, fontWeight: 900 }}>
            <div style={{ fontSize: 170, letterSpacing: 10, color: PAL.white, textShadow: `0 8px 0 ${shade(PAL.sky, 0.45)}, 0 16px 0 ${shade(PAL.violet, 0.5)}, 0 0 70px ${rgba(PAL.sky, 0.6)}` }}>NOBODY.</div>
            {(() => {
              const e = threePhaseEntry({ frame, fps, delay: L(W5.most) - 4, preset: "SNAPPY_POP", from: { x: 0, y: 30 } });
              return <div style={{ marginTop: 18, display: "inline-block", padding: "8px 30px", borderRadius: 999, background: PAL.sky, color: PAL.ink, fontSize: 36, letterSpacing: 4, opacity: e.opacity, transform: `translateY(${e.y}px) scale(${e.scale})` }}>THE MOST SURPRISING PART</div>;
            })()}
          </div>
        ) : null}
        {(() => {
          const e = threePhaseEntry({ frame, fps, delay: L(W5.parameters) - 6, preset: "HEAVY_SLAM", from: { x: 0, y: -40 } });
          const x = threePhaseEntry({ frame, fps, delay: L(W5.big) - 8, preset: "SNAPPY_POP", mode: "exit", from: { x: 0, y: -30 } });
          const o = e.opacity * x.opacity;
          if (o < 0.01) return null;
          const asDials = frame >= L(W5.dials) - 6;
          return (
            <div style={{ position: "absolute", left: 960, top: 92, transform: `translate(-50%, -50%) translate(${e.x}px, ${e.y + x.y}px) scale(${e.scale * x.scale})`, opacity: o, padding: "10px 36px", borderRadius: 999, background: rgba(PAL.ink, 0.9), border: `4px solid ${PAL.yellow}`, color: PAL.yellow, fontFamily: FONT, fontWeight: 900, fontSize: 46, letterSpacing: 4, whiteSpace: "nowrap" }}>
              PARAMETERS{asDials ? <span style={{ color: PAL.white }}> = DIALS</span> : null}
            </div>
          );
        })()}
        {counterE.opacity > 0.01 && counterX.opacity > 0.01 ? (
          <div style={{ position: "absolute", left: 960, top: 92, transform: `translate(-50%, -50%) translate(${counterE.x}px, ${counterE.y + counterX.y}px) scale(${counterE.scale * counterX.scale})`, opacity: counterE.opacity * counterX.opacity, padding: "10px 36px 12px", borderRadius: 26, background: rgba(PAL.ink, 0.9), border: `4px solid ${PAL.pink}`, boxShadow: `0 0 50px ${rgba(PAL.pink, 0.4)}`, fontFamily: FONT, fontWeight: 900, whiteSpace: "nowrap", textAlign: "center" }}>
            <span style={{ fontSize: 58, color: PAL.white, fontVariantNumeric: "tabular-nums" }}>{counterN.toLocaleString("en-US")}</span>
            <span style={{ fontSize: 32, color: PAL.pink, letterSpacing: 4, marginLeft: 18 }}>DIALS</span>
          </div>
        ) : null}
        {(() => {
          const e = threePhaseEntry({ frame, fps, delay: L(W5.random) - 4, preset: "SNAPPY_POP", from: { x: 0, y: 30 } });
          const x = threePhaseEntry({ frame, fps, delay: L(W5.ask) - 10, preset: "SNAPPY_POP", mode: "exit", from: { x: 0, y: 20 } });
          const o = e.opacity * x.opacity;
          if (o < 0.01) return null;
          return (
            <div style={{ position: "absolute", left: 960, top: 1000, transform: `translate(-50%, -50%) translate(${e.x}px, ${e.y + x.y}px) scale(${e.scale * x.scale})`, opacity: o, padding: "10px 34px", borderRadius: 999, background: rgba(PAL.ink, 0.88), border: `4px solid ${PAL.sky}`, color: PAL.sky, fontFamily: FONT, fontWeight: 900, fontSize: 42, letterSpacing: 3, whiteSpace: "nowrap" }}>
              EVERY DIAL STARTS AT RANDOM
            </div>
          );
        })()}
        {/* STEP 5 · TRAINING */}
        {(() => {
          const e1 = threePhaseEntry({ frame, fps, delay: L(W5.then) - 4, preset: "HEAVY_SLAM", from: { x: 0, y: -50 } });
          const e2 = threePhaseEntry({ frame, fps, delay: L(W5.training) - 6, preset: "HEAVY_SLAM", from: { x: 0, y: 80 } });
          if (e1.opacity < 0.01) return null;
          const up = cardUp;
          return (
            <AbsoluteFill style={{ transform: `translateY(${-170 * up}px) scale(${1 - 0.35 * up})`, transformOrigin: "50% 0%" }}>
              <div style={{ position: "absolute", left: 960, top: 300, transform: `translate(-50%, 0) translate(${e1.x}px, ${e1.y}px) scale(${e1.scale})`, opacity: e1.opacity, padding: "8px 30px", borderRadius: 999, background: PAL.sky, color: PAL.ink, fontFamily: FONT, fontWeight: 900, fontSize: 34, letterSpacing: 5, whiteSpace: "nowrap" }}>STEP 5 · STATION 5 OF 7</div>
              <div style={{ position: "absolute", left: 0, right: 0, top: 360, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 170, letterSpacing: 10, color: PAL.white, opacity: e2.opacity, transform: `translate(${e2.x}px, ${e2.y}px) scale(${e2.scale})`, textShadow: `0 7px 0 ${shade(PAL.sky, 0.4)}, 0 14px 0 ${shade(PAL.violet, 0.5)}, 0 0 70px ${rgba(PAL.sky, 0.6)}` }}>TRAINING</div>
            </AbsoluteFill>
          );
        })()}
      </AbsoluteFill>
      <Motes seed="s18m" n={44} color={PAL.sky} t={t} size={2.4} opacity={0.32} />
      <Grade shadows={PAL.plum} highlights={PAL.sky} strength={0.26} />
    </TactileStage>
  );
};
