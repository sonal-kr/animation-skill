/**
 * S21 · Carved (global 14380–15136)
 * A front-on wall of 24 × 11 dials (the same dials as S18), close enough to read every pointer.
 *  · "To predict the next word in all of that" → the dials jitter with training noise; PREDICT THE NEXT WORD.
 *  · "the dials slowly organize themselves" → pointer by pointer they turn into coherent patterns and take on colours.
 *  · "Into grammar" → the left zone locks into row-by-row stripes: GRAMMAR. "facts" → the middle zone points at one
 *    centre: FACTS (Paris → France). "that map of meaning" → the right zone splits into neighbourhoods with pins
 *    (cat · dog, sky · cloud, king · queen): MAP OF MEANING.
 *  · "Nobody placed them there" → a stamp. "prediction carved them out" → a beam labelled PREDICTION sweeps the
 *    wall and leaves glowing carved borders between the zones.
 * Exit: zDive (into the data hall).
 */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, ImpactBurst, springAt, threePhaseEntry, rand, rgba, mix, shade } from "../../../components/hybrid-kit";
import { Bokeh, Grade, Motes, SVG, FONT } from "../../only-one/props/cine";
import { AskDefs, WordBlock } from "../props/blocks";
import { PAL } from "../props/palette";
import { P6, W6 } from "../cues";
import { Dial, valColor } from "./S18-Dials";

const C = 24;
const R = 11;
const SP = 76;
const X0 = 960 - ((C - 1) / 2) * SP;
const Y0 = 560 - ((R - 1) / 2) * SP;
const b1 = (r: number) => 8 + Math.round(Math.sin(r * 0.9) * 1.2);
const b2 = (r: number) => 15 + Math.round(Math.cos(r * 0.7) * 1.5);
const zoneOf = (c: number, r: number) => (c < b1(r) ? 0 : c < b2(r) ? 1 : 2);
const sub = (r: number) => (r < 4 ? 0 : r < 7 ? 1 : 2);
const MEAN_C = [PAL.pink, PAL.cyan, PAL.purple];

const target = (c: number, r: number) => {
  const z = zoneOf(c, r);
  if (z === 0) return { ang: r % 2 ? 60 : -60, col: r % 2 ? PAL.lime : PAL.sky };
  if (z === 1) {
    const dx = c - 11;
    const dy = r - 5;
    const a = (Math.atan2(-dx, dy) * 180) / Math.PI;
    return { ang: Math.max(-135, Math.min(135, a)), col: PAL.yellow };
  }
  const s = sub(r);
  return { ang: [-80, 0, 80][s] + 25 * Math.sin(c * 0.8 + r), col: MEAN_C[s] };
};

export const S21Carved: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = (g: number) => g - P6.S21.offset;
  const t = frame;

  const push = interpolate(frame, [0, P6.S21.duration], [1.0, 1.06]);
  const chip = threePhaseEntry({ frame, fps, delay: L(W6.predict) - 6, preset: "SNAPPY_POP", from: { x: 0, y: -30 } });
  const chipOut = threePhaseEntry({ frame, fps, delay: L(W6.grammar) - 10, preset: "SNAPPY_POP", mode: "exit", from: { x: 0, y: -30 } });
  const zoneOn = [W6.grammar, W6.facts, W6.map].map((g) => Math.min(1, springAt(frame, fps, "SNAPPY_POP", L(g) - 4)));
  const stamp = threePhaseEntry({ frame, fps, delay: L(W6.placed) - 6, preset: "HEAVY_SLAM", from: { x: 0, y: -60 } });
  const stampOut = threePhaseEntry({ frame, fps, delay: L(W6.prediction) - 6, preset: "SNAPPY_POP", mode: "exit", from: { x: 0, y: -40 } });
  const beam = interpolate(frame, [L(W6.prediction) - 6, L(W6.outEnd) + 6], [-0.1, 1.1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const beamX = X0 - 80 + beam * (C * SP + 160);

  const cellX = (c: number) => X0 + c * SP;
  const cellY = (r: number) => Y0 + r * SP;
  // carved borders between zones (vertical-ish polylines along b1 / b2)
  const border = (b: (r: number) => number) => {
    const pts: string[] = [];
    for (let r = 0; r < R; r++) {
      const x = cellX(b(r)) - SP / 2;
      pts.push(`${x} ${cellY(r) - SP / 2}`, `${x} ${cellY(r) + SP / 2}`);
    }
    return "M " + pts.join(" L ");
  };
  const horiz = (r0: number) => {
    const pts: string[] = [];
    for (let c = 0; c < C; c++) if (c >= b2(r0)) pts.push(`${cellX(c) - SP / 2} ${cellY(r0) - SP / 2}`, `${cellX(c) + SP / 2} ${cellY(r0) - SP / 2}`);
    return pts.length ? "M " + pts.join(" L ") : "";
  };

  return (
    <TactileStage mode="voidNight" baseColor={PAL.ink} palette={{ shadow: PAL.ink, accents: [PAL.lime, PAL.yellow, PAL.pink] }} vignette={0.5} grain={0.05}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 50%, ${PAL.deep} 0%, ${PAL.night} 55%, ${PAL.ink} 100%)` }} />
      <Bokeh seed="s21b" n={24} colors={[PAL.lime, PAL.yellow, PAL.pink, PAL.cyan]} rMin={6} rMax={18} opacity={0.26} blur={5} />
      <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: "50% 55%" }}>
        <svg width={1920} height={1080} style={SVG}>
          <AskDefs />
          {/* zone glows */}
          {[0, 1, 2].map((z) => {
            const k = zoneOn[z];
            if (k < 0.01) return null;
            const cells: React.ReactNode[] = [];
            for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
              if (zoneOf(c, r) !== z) continue;
              const col = target(c, r).col;
              cells.push(<rect key={`${c}-${r}`} x={cellX(c) - SP / 2} y={cellY(r) - SP / 2} width={SP} height={SP} fill={rgba(col, 0.16 * k)} />);
            }
            return <g key={z}>{cells}</g>;
          })}
          {/* dials */}
          {Array.from({ length: C * R }, (_, n) => {
            const c = n % C;
            const r = Math.floor(n / C);
            const v0 = rand(`s21v-${c}-${r}`, -1, 1);
            const noise = Math.sin(t / 3 + n * 1.7) * 14;
            const delay = L(W6.slowly) - 10 + ((c * 7 + r * 13) % 40) * 1.2;
            const k = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", delay));
            const tg = target(c, r);
            const ang = v0 * 135 * (1 - k) + tg.ang * k + noise * (1 - k);
            const v = (1 - k) * v0 + k * (tg.ang / 135);
            const col = mix(valColor(v0), tg.col, k);
            return (
              <g key={n} transform={`translate(${cellX(c)} ${cellY(r)}) scale(0.62)`}>
                <circle r={50} fill={rgba(col, 0.18)} />
                <Dial v={v} ang={ang} lod={1} />
                <circle r={46} fill="none" stroke={col} strokeWidth={4} opacity={0.9} />
              </g>
            );
          })}
          {/* carved borders, revealed behind the beam */}
          {beam > -0.1
            ? [border(b1), border(b2), horiz(4), horiz(7)].map((d, i) => (
                <g key={i}>
                  <defs>
                    <clipPath id={`s21cut${i}`}><rect x={0} y={0} width={Math.max(0, beamX)} height={1080} /></clipPath>
                  </defs>
                  <g clipPath={`url(#s21cut${i})`}>
                    <path d={d} stroke={PAL.white} strokeWidth={16} fill="none" opacity={0.25} filter="url(#ab-blur6)" />
                    <path d={d} stroke={i < 2 ? PAL.white : MEAN_C[i - 1]} strokeWidth={6} fill="none" strokeLinejoin="round" />
                  </g>
                </g>
              ))
            : null}
          {/* prediction beam */}
          {beam > -0.1 && beam < 1.1 ? (
            <g>
              <rect x={beamX - 60} y={Y0 - 80} width={120} height={R * SP + 160} fill={rgba(PAL.yellow, 0.25)} filter="url(#ab-blur12)" />
              <rect x={beamX - 6} y={Y0 - 80} width={12} height={R * SP + 160} rx={6} fill={PAL.white} />
              <g transform={`translate(${beamX} ${Y0 - 110})`}>
                <rect x={-120} y={-28} width={240} height={56} rx={28} fill={PAL.yellow} />
                <text y={11} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} letterSpacing={3} fill={PAL.ink}>PREDICTION</text>
              </g>
            </g>
          ) : null}
          {/* facts: Paris → France */}
          {zoneOn[1] > 0.01 ? (
            <g transform={`translate(${cellX(11)} ${cellY(5)}) scale(${zoneOn[1]})`}>
              <circle r={34} fill={PAL.yellow} />
              <circle r={14} fill={PAL.ink} />
            </g>
          ) : null}
          {/* meaning: pin words */}
          {zoneOn[2] > 0.01
            ? [
                { w: "cat · dog", c: PAL.pink, x: cellX(19), y: cellY(1.5) },
                { w: "sky · cloud", c: PAL.cyan, x: cellX(19), y: cellY(5) },
                { w: "king · queen", c: PAL.purple, x: cellX(19), y: cellY(8.5) },
              ].map((p, i) => {
                const s = Math.min(1.1, springAt(frame, fps, "SNAPPY_POP", L(W6.map) + i * 5));
                return (
                  <g key={i} transform={`translate(${p.x} ${p.y}) scale(${s})`}>
                    <WordBlock x={0} y={0} text={p.w} color={p.c} h={58} glow={0.5} />
                  </g>
                );
              })
            : null}
        </svg>
      </AbsoluteFill>
      <ImpactBurst at={L(W6.grammar)} x={cellX(3.5)} y={cellY(5)} color={PAL.lime} radius={200} flatten={0.6} particles={10} seed="s21g" />
      <ImpactBurst at={L(W6.facts)} x={cellX(11)} y={cellY(5)} color={PAL.yellow} radius={160} flatten={0.6} particles={10} seed="s21f" />
      <ImpactBurst at={L(W6.map)} x={cellX(19)} y={cellY(5)} color={PAL.pink} radius={200} flatten={0.6} particles={10} seed="s21m" />

      <AbsoluteFill style={{ pointerEvents: "none" }}>
        {chip.opacity * chipOut.opacity > 0.01 ? (
          <div style={{ position: "absolute", left: 960, top: 60, transform: `translate(-50%, -50%) translate(${chip.x}px, ${chip.y + chipOut.y}px) scale(${chip.scale * chipOut.scale})`, opacity: chip.opacity * chipOut.opacity, padding: "8px 32px", borderRadius: 999, background: rgba(PAL.ink, 0.9), border: `4px solid ${PAL.sky}`, color: PAL.sky, fontFamily: FONT, fontWeight: 900, fontSize: 38, letterSpacing: 3, whiteSpace: "nowrap" }}>
            PREDICT THE NEXT WORD
          </div>
        ) : null}
        {/* zone labels */}
        {[
          { l: "GRAMMAR", c: PAL.lime, x: cellX(3.5) },
          { l: "FACTS", c: PAL.yellow, x: cellX(11) },
          { l: "MAP OF MEANING", c: PAL.pink, x: cellX(19) },
        ].map((z, i) => {
          const s = zoneOn[i];
          if (s < 0.01) return null;
          return (
            <div key={i} style={{ position: "absolute", left: z.x, top: Y0 - 76, transform: `translate(-50%, -50%) scale(${Math.min(1.1, s)})`, padding: "6px 26px", borderRadius: 999, background: z.c, color: PAL.ink, fontFamily: FONT, fontWeight: 900, fontSize: 32, letterSpacing: 3, whiteSpace: "nowrap", boxShadow: `0 6px 0 ${shade(z.c, 0.45)}`, opacity: beam > -0.1 && beam < 1.1 ? 0.35 : 1 }}>
              {z.l}
            </div>
          );
        })}
        {zoneOn[1] > 0.01 ? (
          <div style={{ position: "absolute", left: cellX(11), top: cellY(5) + 70, transform: `translate(-50%, 0) scale(${Math.min(1.1, zoneOn[1])})`, padding: "4px 18px", borderRadius: 14, background: rgba(PAL.ink, 0.9), border: `3px solid ${PAL.yellow}`, color: PAL.yellow, fontFamily: FONT, fontWeight: 900, fontSize: 28, whiteSpace: "nowrap" }}>Paris → France</div>
        ) : null}
        {stamp.opacity * stampOut.opacity > 0.01 ? (
          <div style={{ position: "absolute", left: 960, top: 1010, transform: `translate(-50%, -50%) translate(${stamp.x}px, ${stamp.y + stampOut.y}px) rotate(-3deg) scale(${stamp.scale * stampOut.scale})`, opacity: stamp.opacity * stampOut.opacity, padding: "8px 36px", borderRadius: 20, background: rgba(PAL.ink, 0.92), border: `6px solid ${PAL.magenta}`, color: PAL.magenta, fontFamily: FONT, fontWeight: 900, fontSize: 46, letterSpacing: 4, whiteSpace: "nowrap" }}>
            NOBODY PLACED THEM
          </div>
        ) : null}
        {(() => {
          const e = threePhaseEntry({ frame, fps, delay: L(W6.carved) - 4, preset: "HEAVY_SLAM", from: { x: 0, y: 40 } });
          if (e.opacity < 0.01) return null;
          return (
            <div style={{ position: "absolute", left: 960, top: 1010, transform: `translate(-50%, -50%) translate(${e.x}px, ${e.y}px) scale(${e.scale})`, opacity: e.opacity, padding: "8px 36px", borderRadius: 999, background: rgba(PAL.ink, 0.92), border: `4px solid ${PAL.yellow}`, color: PAL.yellow, fontFamily: FONT, fontWeight: 900, fontSize: 44, letterSpacing: 3, whiteSpace: "nowrap" }}>
              PREDICTION CARVED THEM OUT
            </div>
          );
        })()}
      </AbsoluteFill>
      <Motes seed="s21m" n={36} color={PAL.lime} t={t} size={2.4} opacity={0.3} />
      <Grade shadows={PAL.plum} highlights={PAL.yellow} strength={0.22} />
    </TactileStage>
  );
};
