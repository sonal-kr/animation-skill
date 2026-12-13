/**
 * S20 · Fifteen Trillion (global 13710–14410)
 * Two stops on one wide stage, the camera slides between them.
 *  · "One open model… was trained on 15 trillion tokens of text" → a waterfall of token chips pours from the dark
 *    into a small glowing model cube; counter → 15,000,000,000,000 TOKENS OF TEXT.
 *  · "For a person reading non-stop, with no sleep" → slide right: an open book flipping pages under a sun and moon
 *    that chase each other round it (24/7, NO SLEEP).
 *  · "that would take more than 80,000 years" → a timeline from 80,000 YEARS AGO to TODAY, era icons pop along it
 *    (hand print, mammoth tusk, pyramid, temple, castle, printing press, rocket) as a reading marker races across;
 *    80,000+ YEARS.
 * Exit: whip left.
 */
import React from "react";
import { AbsoluteFill, interpolate, Easing, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, ImpactBurst, springAt, threePhaseEntry, rand, rgba, mix, shade } from "../../../components/hybrid-kit";
import { Bokeh, Grade, Motes, SVG, FONT } from "../../only-one/props/cine";
import { AskDefs } from "../props/blocks";
import { PAL, cyc } from "../props/palette";
import { P6, W6 } from "../cues";

const WORDS = ["the", "of", "sky", "and", "cat", "a", "river", "is", "blue", "to", "in", "light", "bank", "said", "you", "rain", "king", "we", "Paris", "on"];
const CHIPS = Array.from({ length: 110 }, (_, i) => ({
  lane: rand(`tc-l${i}`, -1, 1),
  off: rand(`tc-o${i}`, 0, 1),
  sp: rand(`tc-s${i}`, 0.8, 1.4),
  w: WORDS[i % WORDS.length],
  c: cyc(i),
  rot: rand(`tc-r${i}`, -18, 18),
}));
const CUBE = { x: 960, y: 830 };

const ERAS: { at: number; k: number; label: string; draw: (c: string) => React.ReactNode }[] = [
  { at: 0, k: 0.02, label: "CAVES", draw: (c) => <path d="M -14 22 L -14 -4 L -22 -20 M -14 -4 L -6 -26 L -4 -4 M -4 -4 L 4 -28 L 6 -4 M 6 -4 L 14 -22 L 14 0 M 14 0 L 24 -8 L 16 22 Z" fill="none" stroke={c} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" /> },
  { at: 1, k: 0.18, label: "ICE AGE", draw: (c) => <path d="M -26 20 Q -30 -20 6 -26 Q 30 -26 26 4 M -6 20 Q -8 -6 10 -10" fill="none" stroke={c} strokeWidth={7} strokeLinecap="round" /> },
  { at: 2, k: 0.94, label: "PYRAMIDS", draw: (c) => <path d="M -30 22 L 0 -28 L 30 22 Z M 0 -28 L 6 22" fill={rgba(c, 0.4)} stroke={c} strokeWidth={5} strokeLinejoin="round" /> },
  { at: 3, k: 0.965, label: "TEMPLES", draw: (c) => <g fill={c}><path d="M -32 -12 L 0 -30 L 32 -12 Z" /><rect x={-28} y={-8} width={8} height={26} /><rect x={-10} y={-8} width={8} height={26} /><rect x={8} y={-8} width={8} height={26} /><rect x={-32} y={18} width={64} height={6} /></g> },
  { at: 4, k: 0.985, label: "CASTLES", draw: (c) => <path d="M -28 24 L -28 -18 L -20 -18 L -20 -10 L -10 -10 L -10 -18 L 0 -18 L 0 -10 L 10 -10 L 10 -18 L 20 -18 L 20 -10 L 28 -10 L 28 24 Z" fill={rgba(c, 0.4)} stroke={c} strokeWidth={5} strokeLinejoin="round" /> },
  { at: 5, k: 0.994, label: "PRINTING", draw: (c) => <g fill="none" stroke={c} strokeWidth={5}><rect x={-26} y={-22} width={52} height={36} rx={4} /><path d="M -18 -10 L 18 -10 M -18 0 L 18 0" /><path d="M 0 14 L 0 26 M -16 26 L 16 26" /></g> },
  { at: 6, k: 0.9995, label: "ROCKETS", draw: (c) => <g><path d="M 0 -30 Q 14 -12 12 16 L -12 16 Q -14 -12 0 -30 Z" fill={c} /><path d="M -12 6 L -22 22 L -12 18 M 12 6 L 22 22 L 12 18" fill={c} /><path d="M -6 18 L 0 30 L 6 18" fill={PAL.yellow} /></g> },
];

export const S20FifteenTrillion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = (g: number) => g - P6.S20.offset;
  const t = frame;

  const pan = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W6.for) - 14));
  const camX = -1920 * pan;
  const flow = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", 0)) * (1 - 0.6 * pan);
  const count = interpolate(frame, [L(W6.n15) - 8, L(W6.tokens) + 4], [0, 15e12], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const cntE = threePhaseEntry({ frame, fps, delay: L(W6.trained) - 6, preset: "SNAPPY_POP", from: { x: 0, y: -40 } });
  const cubeE = threePhaseEntry({ frame, fps, delay: 0, preset: "HEAVY_SLAM", from: { x: 0, y: 60 } });
  const book = threePhaseEntry({ frame, fps, delay: L(W6.person) - 6, preset: "HEAVY_SLAM", from: { x: 0, y: 60 } });
  const line = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W6.reading) - 6));
  const marker = interpolate(frame, [L(W6.would), L(W6.yearsEnd)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const yrsE = threePhaseEntry({ frame, fps, delay: L(W6.n80000) - 6, preset: "HEAVY_SLAM", from: { x: 0, y: -50 } });
  const sun = (t / 40) * Math.PI * 2;

  const TL = { x0: 1920 + 260, x1: 1920 + 1660, y: 840 };

  return (
    <TactileStage mode="voidNight" baseColor={PAL.ink} palette={{ shadow: PAL.ink, accents: [PAL.cyan, PAL.pink, PAL.yellow] }} vignette={0.5} grain={0.05}>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, ${PAL.ink} 0%, ${PAL.night} 40%, ${PAL.plum} 85%, ${PAL.deep} 100%)` }} />
      <Bokeh seed="s20b" n={30} colors={[PAL.cyan, PAL.pink, PAL.yellow, PAL.purple]} rMin={6} rMax={20} opacity={0.28} blur={5} />
      <svg width={1920} height={1080} style={SVG}>
        <AskDefs />
        <g transform={`translate(${camX} 0)`}>
          {/* ── stop 1: the token waterfall */}
          <ellipse cx={CUBE.x} cy={CUBE.y + 40} rx={520} ry={90} fill={rgba(PAL.cyan, 0.25)} filter="url(#ab-blur30)" />
          {CHIPS.map((c, i) => {
            const k = (c.off + (t * 0.0042 * c.sp)) % 1;
            const fall = k * k;
            const spread = (1 - fall) * 800 + 40;
            const x = CUBE.x + c.lane * spread;
            const y = -60 + fall * (CUBE.y - 20 + 60);
            const s = 0.55 + 0.6 * (1 - fall);
            if (fall > 0.96) return null;
            return (
              <g key={i} transform={`translate(${x} ${y}) rotate(${c.rot * (1 - fall)}) scale(${s})`} opacity={flow * Math.min(1, (1 - fall) * 8)}>
                <rect x={-c.w.length * 9 - 14} y={-20} width={c.w.length * 18 + 28} height={40} rx={12} fill={c.c} />
                <rect x={-c.w.length * 9 - 14} y={14} width={c.w.length * 18 + 28} height={6} rx={3} fill={shade(c.c, 0.35)} />
                <text y={9} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={24} fill={([PAL.yellow, PAL.lime, PAL.cyan, PAL.sky] as string[]).includes(c.c) ? PAL.ink : PAL.white}>{c.w}</text>
              </g>
            );
          })}
          {/* the model cube */}
          <g transform={`translate(${CUBE.x} ${CUBE.y + cubeE.y}) scale(${cubeE.scale})`} opacity={cubeE.opacity}>
            <path d="M -110 -40 L 0 -90 L 110 -40 L 0 10 Z" fill={light(PAL.azure)} />
            <path d="M -110 -40 L 0 10 L 0 130 L -110 80 Z" fill={PAL.azure} />
            <path d="M 110 -40 L 0 10 L 0 130 L 110 80 Z" fill={shade(PAL.azure, 0.35)} />
            {[0, 1, 2].map((r) => [0, 1].map((c) => (
              <circle key={`${r}${c}`} cx={-80 + c * 44} cy={10 + r * 34 + c * 20} r={12} fill={PAL.night} stroke={PAL.yellow} strokeWidth={3} />
            )))}
            <path d="M -110 -40 L 0 -90 L 110 -40" fill="none" stroke={PAL.cyan} strokeWidth={4} />
            <circle cx={0} cy={-40} r={40} fill={rgba(PAL.cyan, 0.5 + 0.3 * Math.sin(t / 5))} filter="url(#ab-blur12)" />
          </g>

          {/* ── stop 2: the reader's book + the 80,000-year line */}
          {book.opacity > 0.01 ? (
            <g transform={`translate(${1920 + 960} ${400 + book.y}) scale(${book.scale * 1.3})`} opacity={book.opacity}>
              <circle r={210} fill="none" stroke={rgba(PAL.white, 0.15)} strokeWidth={3} strokeDasharray="8 10" />
              <g transform={`translate(${Math.cos(sun) * 210} ${Math.sin(sun) * 210})`}>
                <circle r={34} fill={PAL.yellow} />
                {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M ${Math.cos(k * 0.785) * 44} ${Math.sin(k * 0.785) * 44} L ${Math.cos(k * 0.785) * 56} ${Math.sin(k * 0.785) * 56}`} stroke={PAL.yellow} strokeWidth={6} strokeLinecap="round" />)}
              </g>
              <g transform={`translate(${-Math.cos(sun) * 210} ${-Math.sin(sun) * 210})`}>
                <path d="M 14 -32 A 34 34 0 1 0 14 32 A 26 26 0 1 1 14 -32 Z" fill={PAL.sky} />
              </g>
              {/* open book with flipping page */}
              <path d="M -170 70 Q -90 40 0 70 L 0 -60 Q -90 -90 -170 -60 Z" fill={PAL.white} stroke={PAL.violet} strokeWidth={5} />
              <path d="M 170 70 Q 90 40 0 70 L 0 -60 Q 90 -90 170 -60 Z" fill={PAL.white} stroke={PAL.violet} strokeWidth={5} />
              {[0, 1, 2, 3].map((k) => <path key={k} d={`M -150 ${-40 + k * 24} Q -80 ${-58 + k * 24} -20 ${-40 + k * 24}`} stroke={rgba(PAL.night, 0.25)} strokeWidth={6} fill="none" />)}
              {[0, 1, 2, 3].map((k) => <path key={`r${k}`} d={`M 20 ${-40 + k * 24} Q 80 ${-58 + k * 24} 150 ${-40 + k * 24}`} stroke={rgba(PAL.night, 0.25)} strokeWidth={6} fill="none" />)}
              {(() => {
                const ph = (t % 14) / 14;
                const w = 170 * Math.cos(ph * Math.PI);
                return <path d={`M 0 70 L 0 -60 Q ${w / 2} ${-80 - 20 * Math.sin(ph * Math.PI)} ${w} -60 L ${w} 70 Q ${w / 2} 50 0 70 Z`} fill={mix(PAL.white, PAL.sky, 0.25)} stroke={PAL.violet} strokeWidth={4} />;
              })()}
              <g transform="translate(0 140)">
                <rect x={-150} y={-30} width={300} height={60} rx={30} fill={PAL.pink} />
                <text y={12} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={32} letterSpacing={3} fill={PAL.white}>24/7 · NO SLEEP</text>
              </g>
            </g>
          ) : null}
          {line > 0.01 ? (
            <g opacity={line}>
              <rect x={TL.x0} y={TL.y - 8} width={(TL.x1 - TL.x0) * line} height={16} rx={8} fill={rgba(PAL.white, 0.2)} />
              <rect x={TL.x0} y={TL.y - 8} width={(TL.x1 - TL.x0) * marker} height={16} rx={8} fill={PAL.lime} />
              <text x={TL.x0} y={TL.y + 60} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={26} letterSpacing={2} fill={PAL.lime}>80,000 YEARS AGO</text>
              <text x={TL.x1} y={TL.y + 60} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={26} letterSpacing={2} fill={PAL.white}>TODAY</text>
              {ERAS.map((e, i) => {
                // icons spread for readability (time is squeezed: almost all of it is the first stretch)
                const x = TL.x0 + (TL.x1 - TL.x0) * (i / (ERAS.length - 1));
                const on = Math.min(1.1, springAt(frame, fps, "SNAPPY_POP", L(W6.would) + Math.round(marker * 0) + i * 14 - 6));
                const c = cyc(i + 1);
                if (on < 0.01) return null;
                return (
                  <g key={i} transform={`translate(${x} ${TL.y - 90}) scale(${on})`}>
                    <circle r={48} fill={rgba(PAL.ink, 0.85)} stroke={c} strokeWidth={5} />
                    {e.draw(c)}
                    <text y={-62} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={20} letterSpacing={2} fill={c}>{e.label}</text>
                    <path d="M 0 48 L 0 82" stroke={c} strokeWidth={4} />
                  </g>
                );
              })}
              {/* the reading marker */}
              <g transform={`translate(${TL.x0 + (TL.x1 - TL.x0) * marker} ${TL.y})`}>
                <circle r={30} fill={PAL.lime} />
                <path d="M -16 8 Q -8 2 0 8 L 0 -10 Q -8 -16 -16 -10 Z M 16 8 Q 8 2 0 8 L 0 -10 Q 8 -16 16 -10 Z" fill={PAL.ink} />
              </g>
            </g>
          ) : null}
        </g>
      </svg>
      <ImpactBurst at={L(W6.tokens) + 4} x={960} y={120} color={PAL.cyan} radius={200} flatten={0.4} particles={12} seed="s20t" />

      <AbsoluteFill style={{ pointerEvents: "none" }}>
        {cntE.opacity > 0.01 && pan < 0.5 ? (
          <div style={{ position: "absolute", left: 960 + camX, top: 110, transform: `translate(-50%, -50%) translate(${cntE.x}px, ${cntE.y}px) scale(${cntE.scale})`, opacity: cntE.opacity, padding: "10px 36px 12px", borderRadius: 26, background: rgba(PAL.ink, 0.9), border: `4px solid ${PAL.cyan}`, boxShadow: `0 0 50px ${rgba(PAL.cyan, 0.4)}`, fontFamily: FONT, fontWeight: 900, whiteSpace: "nowrap", textAlign: "center" }}>
            <span style={{ fontSize: 60, color: PAL.white, fontVariantNumeric: "tabular-nums" }}>{Math.round(count).toLocaleString("en-US")}</span>
            <span style={{ fontSize: 30, color: PAL.cyan, letterSpacing: 4, marginLeft: 18 }}>{frame >= L(W6.text) - 4 ? "TOKENS OF TEXT" : "TOKENS"}</span>
          </div>
        ) : null}
        {yrsE.opacity > 0.01 ? (
          <div style={{ position: "absolute", left: 960, top: 110, transform: `translate(-50%, -50%) translate(${yrsE.x}px, ${yrsE.y}px) scale(${yrsE.scale})`, opacity: yrsE.opacity, padding: "10px 40px 12px", borderRadius: 26, background: rgba(PAL.ink, 0.9), border: `4px solid ${PAL.lime}`, boxShadow: `0 0 50px ${rgba(PAL.lime, 0.4)}`, fontFamily: FONT, fontWeight: 900, whiteSpace: "nowrap" }}>
            <span style={{ fontSize: 64, color: PAL.lime }}>80,000+</span>
            <span style={{ fontSize: 34, color: PAL.white, letterSpacing: 4, marginLeft: 18 }}>YEARS OF READING</span>
          </div>
        ) : null}
      </AbsoluteFill>
      <Motes seed="s20m" n={40} color={PAL.sky} t={t} size={2.4} opacity={0.3} />
      <Grade shadows={PAL.plum} highlights={PAL.cyan} strength={0.24} />
    </TactileStage>
  );
};

const light = (c: string) => mix(c, "#FFFFFF", 0.2);
