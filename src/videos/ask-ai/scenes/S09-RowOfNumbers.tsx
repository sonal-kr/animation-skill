/**
 * S09 · A Row of Numbers (global 4857–5510)
 * The vocabulary as a place: a huge wall of numbered drawers (one drawer = one token, its number on a plate),
 * receding into the dark in real CSS perspective. The question's six tokens wait in a row at the bottom.
 * "Each chunk is then swapped for a number from a fixed list" → one by one: the wall riffles to the right drawer,
 * it slides out, the block flies in, and the drawer's number drops back into the block's place as a tag.
 * "A big model's list holds over a hundred thousand pieces" → the camera pulls back while the wall keeps riffling;
 * counter 100,000+ PIECES. "Your question is now just a row of numbers" → the wall dims, the six tags rise to
 * centre on a rail, the words above them fade to a ghost. Part 3 opens on this row.
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, ImpactBurst, springAt, threePhaseEntry, breathe, rgba, mix, shade } from "../../../components/hybrid-kit";
import { Bokeh, Grade, Motes, SVG, FONT } from "../../only-one/props/cine";
import { AskDefs, WordBlock } from "../props/blocks";
import { PAL, cyc } from "../props/palette";
import { P2, W2 } from "../cues";

const ROWS = 6;
const DW = 200;
const DH = 96;
const COLW = DW + 14;
const ROWH = DH + 14;
const SLOT_X = 640; // screen x of the drawer that opens (the wall's hinge, so it projects to itself)
const WT = 112;
const WL = SLOT_X - 4 * COLW - DW / 2;
const PERSP = 1400;

export const S09_TOKENS = [
  { t: "Why", id: 10445 },
  { t: "is", id: 374 },
  { t: "the", id: 279 },
  { t: "sky", id: 13180 },
  { t: "blue", id: 6437 },
  { t: "?", id: 30 },
];
const POOL = ["the", "ing", "of", "ed", "str", "ly", "Paris", "aw", "berry", "cat", "un", "tion", "!", "er", "42", "def", "{", "and", "ness", "pre", "ex", "ology", "ant", "ville", "dog", "ish", "ment", "cl", "oud", "ra", "in", "bow", "ä", "ize"];
const labelFor = (id: number) => {
  const hit = S09_TOKENS.find((k) => k.id === id);
  return hit ? hit.t : POOL[(id * 7 + Math.floor(id / 13)) % POOL.length];
};

const ROW_Y = 930;
const TAG_H = 74;
const rowX = (i: number) => 960 + (i - 2.5) * 236;

const tagW = (n: number) => String(n).length * 26 + 56;

export const S09RowOfNumbers: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = (g: number) => g - P2.S09.offset;
  const t = frame;

  // swap schedule (local frames)
  const SW = [W2.chunk - 8, W2.swapped - 6, W2.swapped + 22, W2.number + 4, W2.fixed - 6, W2.list + 10].map(L);
  const colOf = (id: number) => Math.floor(id / ROWS);
  const rowOf = (id: number) => id % ROWS;

  // wall scroll position S (in columns): start somewhere, spring to each target, then riffle on to 100k+
  // exact eased landings (a spring over thousands of columns would still be columns off when the drawer opens)
  const KEYS = [...S09_TOKENS.map((k, i) => ({ at: SW[i], s: colOf(k.id) - 4, len: 16 })), { at: L(W2.big) - 6, s: colOf(100_000), len: 110 }];
  let S = colOf(2000) - 4;
  for (const k of KEYS) {
    const p = Math.max(0, Math.min(1, (frame - k.at) / k.len));
    S = S + (k.s - S) * (1 - Math.pow(1 - p, 3));
  }
  S += frame > L(W2.big) ? (frame - L(W2.big)) * 0.6 : 0;
  const active = SW.reduce((a, s, i) => (frame >= s - 2 ? i : a), -1);

  const pull = springAt(frame, fps, "TACTILE_WEIGHT", L(W2.big) - 8);
  const finale = springAt(frame, fps, "HEAVY_SLAM", L(W2.yourQ) - 6);
  const camZ = 1 - 0.3 * Math.min(1, pull) + 0.003 * breathe(frame, fps, 4, "s09z");
  const rotY = 26 + 14 * Math.min(1, pull);

  // drawer open amount for token i
  const openAmt = (i: number) => springAt(frame, fps, "SNAPPY_POP", SW[i] + 12) - springAt(frame, fps, "TACTILE_WEIGHT", SW[i] + 34);

  const firstCol = Math.floor(S) - 4;
  const nCols = 46;

  const rowIn = threePhaseEntry({ frame, fps, delay: 4, preset: "HEAVY_SLAM", from: { x: 0, y: 160 } });
  const plaque = threePhaseEntry({ frame, fps, delay: L(W2.fixed) - 6, preset: "HEAVY_SLAM", from: { x: 0, y: -50 } });
  const cntE = threePhaseEntry({ frame, fps, delay: L(W2.big) - 2, preset: "HEAVY_SLAM", from: { x: 0, y: -40 } });
  let roll = 0;
  for (let f = Math.max(0, L(W2.holds) - 4); f <= frame; f++) roll = Math.max(roll, springAt(f, fps, "TACTILE_WEIGHT", L(W2.holds) - 4));
  const cnt = Math.min(1, roll) >= 0.995 ? 100_000 : Math.floor(100_000 * Math.min(1, roll) ** 1.4);
  const landed = frame >= L(W2.thousand) + 4;
  const cntPop = threePhaseEntry({ frame, fps, delay: L(W2.thousand) + 4, preset: "SNAPPY_POP", mode: "emphasis" });

  // the finale row
  const railE = springAt(frame, fps, "HEAVY_SLAM", L(W2.row) - 4);
  const pulseAt = L(W2.numbers) - 2;

  return (
    <TactileStage mode="voidNight" baseColor={PAL.ink} palette={{ shadow: PAL.ink, accents: [PAL.cyan, PAL.yellow, PAL.pink] }} vignette={0.55} grain={0.05}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 70% 40%, ${rgba(PAL.violet, 0.85)} 0%, ${rgba(PAL.blue, 0.6)} 30%, ${PAL.ink} 72%)` }} />
      <Bokeh seed="s09b" n={26} colors={[PAL.cyan, PAL.yellow, PAL.purple]} rMin={8} rMax={22} opacity={0.35} blur={5} />

      {/* the wall of drawers */}
      <AbsoluteFill style={{ transform: `scale(${camZ})`, transformOrigin: `${SLOT_X}px 420px`, opacity: 1 - 0.65 * Math.min(1, finale), filter: finale > 0.02 ? `blur(${4 * Math.min(1, finale)}px)` : undefined }}>
        <AbsoluteFill style={{ perspective: PERSP, perspectiveOrigin: `${SLOT_X}px 440px` }}>
          <div style={{ position: "absolute", left: WL, top: WT, width: nCols * COLW, height: ROWS * ROWH, transformStyle: "preserve-3d", transformOrigin: `${4 * COLW + DW / 2}px 50%`, transform: `rotateY(${rotY}deg)` }}>
            {/* cabinet back + rails */}
            <div style={{ position: "absolute", left: -4 * COLW - 20, top: -24, width: nCols * COLW + 40, height: ROWS * ROWH + 40, borderRadius: 18, background: `linear-gradient(180deg, ${PAL.plum}, ${PAL.night})`, border: `4px solid ${rgba(PAL.azure, 0.4)}` }} />
            {Array.from({ length: nCols }, (_, ci) => {
              const c = firstCol + ci;
              const x = (c - S) * COLW;
              if (x < -4 * COLW || x > nCols * COLW) return null;
              return Array.from({ length: ROWS }, (_, r) => {
                const id = c * ROWS + r;
                if (id < 0) return null;
                const tokIdx = S09_TOKENS.findIndex((k) => k.id === id);
                const op = tokIdx >= 0 && tokIdx === active ? Math.max(0, openAmt(tokIdx)) : 0;
                const col = tokIdx >= 0 ? cyc(tokIdx) : PAL.azure;
                const lit = op > 0.02 ? 1 : 0;
                return (
                  <div key={`${ci}-${r}`} style={{ position: "absolute", left: x, top: r * ROWH, width: DW, height: DH, transform: `translateZ(${op * 60}px)`, borderRadius: 12, background: lit ? `linear-gradient(180deg, ${mix(PAL.deep, col, 0.5)}, ${PAL.deep})` : `linear-gradient(180deg, ${PAL.deep}, ${shade(PAL.blue, 0.5)})`, border: `3px solid ${lit ? col : rgba(PAL.azure, 0.55)}`, boxShadow: lit ? `0 0 50px ${rgba(col, 0.8)}` : `inset 0 -6px 0 ${rgba(PAL.ink, 0.5)}`, fontFamily: FONT, fontWeight: 900 }}>
                    <div style={{ position: "absolute", left: 14, top: 8, fontSize: 30, color: lit ? "#FFFFFF" : rgba(PAL.white, 0.85), whiteSpace: "nowrap" }}>{labelFor(id)}</div>
                    <div style={{ position: "absolute", left: 14, bottom: 8, fontSize: 22, color: lit ? col : PAL.yellow, letterSpacing: 1, fontVariantNumeric: "tabular-nums" }}>#{id.toLocaleString("en-US")}</div>
                    <div style={{ position: "absolute", right: 14, top: DH / 2 - 7, width: 44, height: 14, borderRadius: 7, background: lit ? col : shade(PAL.yellow, 0.25) }} />
                  </div>
                );
              });
            })}
          </div>
        </AbsoluteFill>
      </AbsoluteFill>

      {/* plaque + counter */}
      <AbsoluteFill style={{ pointerEvents: "none", opacity: 1 - Math.min(1, finale) }}>
        {plaque.opacity > 0.01 ? (
          <div style={{ position: "absolute", left: 1380, top: 70, transform: `translate(-50%, 0) translate(${plaque.x}px, ${plaque.y}px) scale(${plaque.scale})`, opacity: plaque.opacity, padding: "10px 34px", borderRadius: 18, background: PAL.yellow, color: PAL.ink, fontFamily: FONT, fontWeight: 900, fontSize: 40, letterSpacing: 3, whiteSpace: "nowrap", boxShadow: `0 8px 0 ${shade(PAL.yellow, 0.45)}` }}>
            THE TOKEN LIST · FIXED
          </div>
        ) : null}
        {cntE.opacity > 0.01 ? (
          <div style={{ position: "absolute", left: 1380, top: 300, transform: `translate(-50%, -50%) translate(${cntE.x}px, ${cntE.y}px) scale(${cntE.scale * (landed ? cntPop.scale : 1)})`, opacity: cntE.opacity, textAlign: "center", padding: "12px 44px 16px", borderRadius: 30, background: rgba(PAL.ink, 0.85), border: `4px solid ${landed ? PAL.lime : PAL.cyan}`, boxShadow: `0 0 60px ${rgba(landed ? PAL.lime : PAL.cyan, 0.45)}`, fontFamily: FONT, fontWeight: 900 }}>
            <div style={{ fontSize: 78, color: landed ? PAL.lime : "#FFFFFF", fontVariantNumeric: "tabular-nums" }}>{cnt.toLocaleString("en-US")}{landed ? "+" : ""}</div>
            <div style={{ fontSize: 28, color: PAL.cyan, letterSpacing: 5 }}>PIECES IN THE LIST</div>
          </div>
        ) : null}
      </AbsoluteFill>

      {/* tokens → tags (screen space) */}
      <svg width={1920} height={1080} style={SVG}>
        <AskDefs />
        {finale > 0.01 ? (
          <g opacity={Math.min(1, finale)}>
            <text x={960} y={300} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={44} fill={rgba(PAL.white, 0.35)} letterSpacing={2}>Why is the sky blue?</text>
            <text x={960} y={380} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill={PAL.cyan} letterSpacing={6}>WHAT THE MODEL ACTUALLY GETS</text>
          </g>
        ) : null}
        {railE > 0.01 ? (
          <g>
            <rect x={960 - 760 * Math.min(1, railE)} y={606} width={1520 * Math.min(1, railE)} height={12} rx={6} fill={PAL.cyan} />
            <rect x={960 - 780 * Math.min(1, railE)} y={596} width={1560 * Math.min(1, railE)} height={32} rx={16} fill={rgba(PAL.cyan, 0.3)} filter="url(#ab-blur12)" />
          </g>
        ) : null}
        {S09_TOKENS.map((k, i) => {
          const s = SW[i];
          const fly = springAt(frame, fps, "HEAVY_SLAM", s + 6);
          const back = springAt(frame, fps, "HEAVY_SLAM", s + 30);
          const drawerY = WT + rowOf(k.id) * ROWH + ROWH / 2 - 7;
          const home = { x: rowX(i), y: ROW_Y };
          const fin = Math.min(1, finale);
          const finPos = { x: 960 + (i - 2.5) * 250, y: 540 };
          const c = cyc(i);
          const out: React.ReactNode[] = [];
          // the word block (flies into the drawer and vanishes)
          if (frame < s + 24) {
            const p = Math.min(1, fly);
            const x = home.x + (SLOT_X - home.x) * p;
            const y = home.y + (drawerY - home.y) * p - Math.sin(p * Math.PI) * 120;
            const sc = 1 - 0.55 * p;
            out.push(
              <g key="b" opacity={(frame > s + 16 ? Math.max(0, 1 - (frame - s - 16) / 8) : 1) * rowIn.opacity} transform={`translate(0 ${frame < 20 ? rowIn.y : 0})`}>
                <WordBlock x={x} y={y} text={k.t} color={c} h={TAG_H} glow={p} scaleX={sc} scaleY={sc} />
              </g>,
            );
          }
          // the number tag (drops from the drawer to the block's place, later rises to the finale row)
          if (frame >= s + 26) {
            const p = Math.min(1.06, back);
            let x = SLOT_X + (home.x - SLOT_X) * p;
            let y = drawerY + (home.y - drawerY) * p - Math.sin(Math.min(1, p) * Math.PI) * 90;
            x += (finPos.x - home.x) * fin;
            y += (finPos.y - home.y) * fin;
            const sc = (0.6 + 0.4 * Math.min(1, back)) * (1 + 0.25 * fin);
            const w = tagW(k.id);
            const pulse = Math.max(0, 1 - Math.abs(frame - (pulseAt + i * 4)) / 10);
            out.push(
              <g key="t" transform={`translate(${x} ${y - pulse * 16}) scale(${sc * (1 + 0.08 * pulse)})`}>
                <rect x={-w / 2 - 12} y={-TAG_H / 2 - 12} width={w + 24} height={TAG_H + 24} rx={(TAG_H + 24) / 2} fill={rgba(c, 0.3 + 0.4 * pulse)} filter="url(#ab-blur12)" />
                <rect x={-w / 2 + 4} y={-TAG_H / 2 + 8} width={w} height={TAG_H} rx={TAG_H / 2} fill={shade(c, 0.45)} />
                <rect x={-w / 2} y={-TAG_H / 2} width={w} height={TAG_H} rx={TAG_H / 2} fill={PAL.ink} stroke={c} strokeWidth={5} />
                <text x={0} y={14} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill={c} style={{ fontVariantNumeric: "tabular-nums" }}>{k.id.toLocaleString("en-US").replace(/,/g, "")}</text>
                <text x={0} y={-TAG_H / 2 - 14} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={24} fill={rgba(PAL.white, 0.5 * (1 - fin))}>{k.t}</text>
              </g>,
            );
          }
          // an empty socket under the row where each token sat
          const sock = (
            <rect key="s" x={home.x - 80} y={home.y + 46} width={160} height={10} rx={5} fill={rgba(c, 0.5 * (1 - fin) * rowIn.opacity)} />
          );
          return <g key={i}>{sock}{out}</g>;
        })}
        {/* "number from a list" arrow cue for the first swap */}
      </svg>
      {SW.map((s, i) => <ImpactBurst key={i} at={s + 26} x={SLOT_X} y={WT + rowOf(S09_TOKENS[i].id) * ROWH + ROWH / 2} color={cyc(i)} radius={150} flatten={0.6} particles={8} seed={`s09d${i}`} />)}
      <ImpactBurst at={L(W2.row) - 4} x={960} y={612} color={PAL.cyan} radius={500} flatten={0.25} particles={14} seed="s09rail" />
      <Motes seed="s09m" n={50} color={PAL.sky} t={t} size={2.4} opacity={0.4} />
      <Grade shadows={PAL.plum} highlights={PAL.cyan} strength={0.28} />
    </TactileStage>
  );
};
