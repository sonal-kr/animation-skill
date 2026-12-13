/**
 * S08 · Strawberry (global 3911–4901)
 * A specimen stage: a glossy turntable under two spotlight shafts, one giant strawberry (palette magenta body,
 * yellow seeds, lime leaves) and its name in ten letter tiles. "might arrive as three chunks" → two cut lines.
 * "S-T-R" → s, t, r light up one per spoken letter and the left slice of the fruit flips into a cyan "str" block;
 * "A-W" → the middle slice becomes "aw"; "berry" → the rest becomes "berry". "That's partly why AI famously
 * struggled to count the R's" → the stage slides left, a chat window: "How many R's in strawberry?" → "There are
 * 2 R's" → ✕ WRONG. "It never saw the letters" → the three r's light lime, 1 2 3; "only the chunks" → the tiles
 * drop into the blocks and an AI-VIEW frame snaps round them: 3 CHUNKS · 0 LETTERS.
 * Exit: zDive into the middle block.
 */
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ImpactBurst, springAt, springTrack, threePhaseEntry, breathe, rgba, mix, shade } from "../../../components/hybrid-kit";
import { FocusLayer } from "../../only-one/props/camera";
import { Bokeh, Grade, Motes, Shaft, SVG, FONT } from "../../only-one/props/cine";
import { AskDefs, WordBlock, blockW } from "../props/blocks";
import { PAL } from "../props/palette";
import { P2, W2 } from "../cues";

const FX = 960;
const FY = 470;
const BERRY = "M 0 -170 C 120 -178, 205 -120, 196 -30 C 188 70, 92 170, 0 214 C -92 170, -188 70, -196 -30 C -205 -120, -120 -178, 0 -170 Z";
const CUTS = [-196, -78, 0, 200];
const CHUNKS = [
  { t: "str", c: PAL.cyan, letters: [0, 1, 2] },
  { t: "aw", c: PAL.yellow, letters: [3, 4] },
  { t: "berry", c: PAL.pink, letters: [5, 6, 7, 8, 9] },
];
const BH = 130;
const BGAP = 74;
const BW = CHUNKS.map((c) => blockW(c.t, BH));
const BTOT = BW.reduce((a, b) => a + b, 0) + BGAP * 2;
const blockX = (k: number) => FX - BTOT / 2 + BW.slice(0, k).reduce((a, b) => a + b, 0) + BGAP * k + BW[k] / 2;
export const S08_BLOCK_Y = FY + 10;
const WORD = "strawberry";
const TILE = 70;
const TSTEP = 78;
const TILE_Y = 170;
const R_IDX = [2, 7, 8];

export const S08Strawberry: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = (g: number) => g - P2.S08.offset;
  const t = frame;

  const cam = springTrack(frame, fps, [
    { frame: 0, value: { x: FX, y: 520, z: 1.08 } },
    { frame: L(W2.theWord) - 10, value: { x: FX, y: 500, z: 1.0 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W2.thats) + 2, value: { x: FX + 330, y: 520, z: 0.9 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W2.it) - 6, value: { x: FX, y: 470, z: 1.06 }, preset: "TACTILE_WEIGHT" },
  ]);
  const zoom = cam.z * (1 + 0.004 * breathe(frame, fps, 4, "s08z"));
  const focus = { x: cam.x, y: cam.y };

  const berryIn = threePhaseEntry({ frame, fps, delay: 4, preset: "HEAVY_SLAM", from: { x: 0, y: -120 } });
  const cutLines = springAt(frame, fps, "HEAVY_SLAM", L(W2.three) - 4);
  const POP = [L(W2.sR) + 10, L(W2.sW) + 12, L(W2.berry) + 4];
  const LIGHT = [[L(W2.sS), L(W2.sT), L(W2.sR)], [L(W2.sA), L(W2.sW)], [0, 2, 4, 6, 8].map((d) => L(W2.berry) - 2 + d)];
  const tileLit = (i: number) => {
    const k = CHUNKS.findIndex((c) => c.letters.includes(i));
    const j = CHUNKS[k].letters.indexOf(i);
    return { k, on: springAt(frame, fps, "SNAPPY_POP", LIGHT[k][j] - 2) };
  };
  const group = springAt(frame, fps, "HEAVY_SLAM", L(W2.berryEnd) + 6);
  const rLit = springAt(frame, fps, "SNAPPY_POP", L(W2.letters2) - 10);
  const swallow = springAt(frame, fps, "HEAVY_SLAM", L(W2.only) - 4);
  const aiView = threePhaseEntry({ frame, fps, delay: L(W2.only) + 2, preset: "HEAVY_SLAM", from: { x: 0, y: 0 } });

  // tile position: row → grouped over each block → dropped into the block
  const tilePos = (i: number) => {
    const row = FX - ((WORD.length - 1) * TSTEP) / 2 + i * TSTEP;
    const { k } = tileLit(i);
    const j = CHUNKS[k].letters.indexOf(i);
    const n = CHUNKS[k].letters.length;
    const grp = blockX(k) + (j - (n - 1) / 2) * TSTEP;
    const x = row + (grp - row) * Math.min(1, group);
    const y = TILE_Y + 40 * Math.min(1, group) + (S08_BLOCK_Y - TILE_Y - 40) * Math.min(1, swallow);
    return { x, y, s: 1 - 0.75 * Math.min(1, swallow), o: 1 - Math.min(1, Math.max(0, swallow - 0.55) * 2.4) };
  };

  // chat window
  const chatIn = springAt(frame, fps, "HEAVY_SLAM", L(W2.thats) + 8);
  const chatOut = springAt(frame, fps, "TACTILE_WEIGHT", L(W2.it) - 8);
  const chatX = 1950 - 690 * Math.min(1.04, chatIn) + 800 * chatOut;
  const qE = threePhaseEntry({ frame, fps, delay: L(W2.famously) - 14, preset: "SNAPPY_POP", from: { x: 40, y: 20 } });
  const aE = threePhaseEntry({ frame, fps, delay: L(W2.struggled) + 4, preset: "SNAPPY_POP", from: { x: -40, y: 20 } });
  const ANSWER = "There are 2 R's in strawberry.";
  const typed = Math.max(0, Math.min(ANSWER.length, Math.floor((frame - (L(W2.struggled) + 8)) / 1.4)));
  const stamp = threePhaseEntry({ frame, fps, delay: L(W2.rs) + 6, preset: "HEAVY_SLAM", from: { x: 0, y: 0 } });

  return (
    <TactileStage mode="voidNight" baseColor={PAL.night} palette={{ shadow: PAL.ink, accents: [PAL.magenta, PAL.cyan, PAL.lime] }} vignette={0.55} grain={0.05}>
      <DepthLayer depth="farSky">
        <FocusLayer zoom={Math.pow(zoom, 0.4)} focus={focus} carry={1} p={0.3}>
          <div style={{ position: "absolute", left: -1600, top: -900, width: 5200, height: 2900, background: `radial-gradient(ellipse at 50% 46%, ${PAL.violet} 0%, ${PAL.blue} 34%, ${PAL.night} 70%, ${PAL.ink} 100%)` }} />
          <svg width={1920} height={1080} style={SVG}>
            {/* hex backdrop arc */}
            {Array.from({ length: 15 }, (_, r) =>
              Array.from({ length: 30 }, (_, c) => {
                const x = -500 + c * 104 + (r % 2) * 52;
                const y = -200 + r * 90;
                const d = Math.hypot(x - 960, (y - 420) * 1.3);
                if (d < 420 || d > 1300) return null;
                const o = 0.05 + 0.12 * Math.max(0, Math.sin(t / 30 + c * 0.4 + r * 0.7));
                return <polygon key={`${r}-${c}`} transform={`translate(${x} ${y})`} points="0,-52 45,-26 45,26 0,52 -45,26 -45,-26" fill="none" stroke={(r + c) % 5 === 0 ? PAL.pink : PAL.cyan} strokeWidth={3} opacity={o} />;
              }),
            )}
          </svg>
          <Bokeh seed="s08b" n={28} colors={[PAL.magenta, PAL.cyan, PAL.yellow, PAL.purple]} rMin={10} rMax={28} area={{ x: -600, y: -200, w: 3200, h: 1300 }} opacity={0.4} blur={5} />
        </FocusLayer>
      </DepthLayer>

      <DepthLayer depth="subject">
        <FocusLayer zoom={zoom} focus={focus} carry={1} p={1}>
          <Shaft x1={600} y1={-80} x2={900} y2={760} w1={60} w2={520} color={PAL.cyan} opacity={0.32} id="s08a" />
          <Shaft x1={1340} y1={-80} x2={1020} y2={760} w1={60} w2={520} color={PAL.pink} opacity={0.3} id="s08b" />
          <svg width={1920} height={1080} style={SVG}>
            <AskDefs />
            <defs>
              <clipPath id="s08berry"><path d={BERRY} /></clipPath>
              <radialGradient id="s08body" cx="0.38" cy="0.3" r="0.8">
                <stop offset="0" stopColor={mix(PAL.pink, "#FFFFFF", 0.25)} />
                <stop offset="0.45" stopColor={PAL.magenta} />
                <stop offset="1" stopColor={shade(PAL.magenta, 0.45)} />
              </radialGradient>
              {CUTS.slice(0, 3).map((x0, k) => (
                <clipPath key={k} id={`s08cut${k}`}><rect x={x0} y={-300} width={CUTS[k + 1] - x0} height={600} /></clipPath>
              ))}
            </defs>

            {/* turntable */}
            <ellipse cx={FX} cy={780} rx={520} ry={96} fill={rgba(PAL.cyan, 0.18)} filter="url(#ab-blur12)" />
            <path d={`M ${FX - 470} 740 L ${FX - 470} 800 A 470 80 0 0 0 ${FX + 470} 800 L ${FX + 470} 740 Z`} fill={PAL.deep} />
            <ellipse cx={FX} cy={740} rx={470} ry={80} fill={mix(PAL.blue, PAL.azure, 0.35)} stroke={PAL.cyan} strokeWidth={5} />
            <ellipse cx={FX} cy={740} rx={380} ry={62} fill="none" stroke={rgba(PAL.sky, 0.4)} strokeWidth={3} />
            {Array.from({ length: 24 }, (_, i) => {
              const a = (i / 24) * Math.PI * 2 + t / 60;
              if (Math.sin(a) < 0) return null;
              return <circle key={i} cx={FX + Math.cos(a) * 470} cy={790 + Math.sin(a) * 80} r={6} fill={[PAL.cyan, PAL.pink, PAL.yellow, PAL.lime][i % 4]} />;
            })}
            <text x={FX} y={880} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={26} fill={rgba(PAL.sky, 0.7)} letterSpacing={6}>SPECIMEN · ONE WORD</text>

            {/* the strawberry, in three slices */}
            {berryIn.opacity > 0.01
              ? CHUNKS.map((_, k) => {
                  const pop = springAt(frame, fps, "HEAVY_SLAM", POP[k] - 6);
                  if (pop > 0.98) return null;
                  const sliceCx = (CUTS[k] + CUTS[k + 1]) / 2;
                  const dx = (blockX(k) - FX - sliceCx) * Math.min(1, pop);
                  const crack = Math.min(1, cutLines) * (k - 1) * 6;
                  const bob = Math.sin(t / 22) * 6;
                  return (
                    <g key={k} opacity={(1 - Math.max(0, pop - 0.35) * 1.6) * berryIn.opacity} transform={`translate(${FX + dx + crack + berryIn.x} ${FY + bob + berryIn.y}) scale(${berryIn.scale * (1 - 0.3 * Math.min(1, pop))}) rotate(${Math.sin(t / 40) * 2})`}>
                      <g clipPath={`url(#s08cut${k})`}>
                        <path d={BERRY} fill="url(#s08body)" />
                        <g clipPath="url(#s08berry)">
                          {Array.from({ length: 8 }, (_, r) =>
                            Array.from({ length: 9 }, (_, c) => {
                              const sx = -180 + c * 46 + (r % 2) * 23;
                              const sy = -140 + r * 44;
                              return <path key={`${r}-${c}`} d={`M ${sx} ${sy - 9} Q ${sx + 6} ${sy}, ${sx} ${sy + 9} Q ${sx - 6} ${sy}, ${sx} ${sy - 9} Z`} fill={PAL.yellow} stroke={shade(PAL.magenta, 0.4)} strokeWidth={2} />;
                            }),
                          )}
                          <ellipse cx={-90} cy={-90} rx={60} ry={34} fill="#FFFFFF" opacity={0.25} transform="rotate(-30 -90 -90)" />
                        </g>
                        {/* calyx */}
                        {[0, 1, 2, 3, 4].map((i) => {
                          const a = -90 + (i - 2) * 38;
                          return <path key={i} d="M 0 0 Q 26 -14, 92 0 Q 26 14, 0 0 Z" fill={i % 2 ? PAL.green : PAL.lime} stroke={shade(PAL.green, 0.4)} strokeWidth={3} transform={`translate(0 -168) rotate(${a + 180})`} />;
                        })}
                        <rect x={-9} y={-238} width={18} height={70} rx={9} fill={PAL.green} />
                        {/* cut faces: lit pink flesh along the cut edges */}
                        {pop > 0.02 && k > 0 ? <rect x={CUTS[k]} y={-170} width={10} height={380} fill={mix(PAL.pink, "#FFFFFF", 0.4)} /> : null}
                        {pop > 0.02 && k < 2 ? <rect x={CUTS[k + 1] - 10} y={-170} width={10} height={380} fill={mix(PAL.pink, "#FFFFFF", 0.4)} /> : null}
                      </g>
                    </g>
                  );
                })
              : null}
            {/* cut lines */}
            {cutLines > 0.01 && frame < POP[2]
              ? [CUTS[1], CUTS[2]].map((x, i) => (
                  <path key={i} d={`M ${FX + x} ${FY - 260} L ${FX + x} ${FY - 260 + 540 * Math.min(1, cutLines)}`} stroke={PAL.white} strokeWidth={5} strokeDasharray="16 12" strokeDashoffset={-t * 2} opacity={0.9} />
                ))
              : null}

            {/* the three chunk blocks */}
            {CHUNKS.map((ch, k) => {
              const e = threePhaseEntry({ frame, fps, delay: POP[k], preset: "SNAPPY_POP", from: { x: 0, y: 0 } });
              if (e.opacity < 0.01) return null;
              const bob = Math.sin(t / 18 + k) * 6;
              const gulp = Math.max(0, Math.sin(Math.min(1, swallow) * Math.PI)) * 0.08;
              return <WordBlock key={k} x={blockX(k)} y={S08_BLOCK_Y + bob} text={ch.t} color={ch.c} h={BH} glow={0.8 + aiView.opacity * 0.4} scaleX={e.scale * (1 + gulp)} scaleY={e.scale * (1 - gulp)} opacity={e.opacity} />;
            })}

            {/* letter tiles */}
            {WORD.split("").map((ch, i) => {
              const e = threePhaseEntry({ frame, fps, delay: L(W2.strawberry) - 6 + i * 2, preset: "SNAPPY_POP", from: { x: 0, y: -40 } });
              if (e.opacity < 0.01) return null;
              const { k, on } = tileLit(i);
              const p = tilePos(i);
              if (p.o < 0.01) return null;
              const isR = R_IDX.includes(i);
              const rl = isR ? rLit : 0;
              const c = rl > 0.05 ? PAL.lime : CHUNKS[k].c;
              const fill = mix(PAL.night, c, Math.min(1, on) * 0.9);
              return (
                <g key={i} opacity={e.opacity * p.o} transform={`translate(${p.x + e.x} ${p.y + e.y}) scale(${e.scale * p.s * (1 + 0.12 * rl)})`}>
                  {on > 0.05 || rl > 0.05 ? <rect x={-TILE / 2 - 10} y={-TILE / 2 - 10} width={TILE + 20} height={TILE + 20} rx={20} fill={rgba(c, 0.4)} filter="url(#ab-blur12)" /> : null}
                  <rect x={-TILE / 2 + 4} y={-TILE / 2 + 7} width={TILE} height={TILE} rx={14} fill={shade(fill, 0.4)} />
                  <rect x={-TILE / 2} y={-TILE / 2} width={TILE} height={TILE} rx={14} fill={rl > 0.05 ? mix(fill, PAL.lime, rl) : fill} stroke={mix(PAL.azure, c, Math.min(1, on))} strokeWidth={4} />
                  <text x={0} y={16} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={46} fill={on > 0.5 || rl > 0.3 ? PAL.ink : PAL.white}>{ch}</text>
                  {isR && rl > 0.05 ? (
                    <g transform={`translate(0 ${-TILE / 2 - 30}) scale(${rl})`}>
                      <circle r={20} fill={PAL.lime} />
                      <text y={9} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={26} fill={PAL.ink}>{R_IDX.indexOf(i) + 1}</text>
                    </g>
                  ) : null}
                </g>
              );
            })}
            {/* "3 R's" tally */}
            {rLit > 0.05 && swallow < 0.6 ? (
              <g transform={`translate(${FX} ${TILE_Y - 110}) scale(${Math.min(1, rLit)})`} opacity={1 - Math.min(1, swallow * 2)}>
                <rect x={-190} y={-34} width={380} height={68} rx={34} fill={PAL.lime} />
                <text x={0} y={13} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={38} fill={PAL.ink} letterSpacing={2}>REALLY: 3 R's</text>
              </g>
            ) : null}

            {/* AI view frame */}
            {aiView.opacity > 0.01 ? (
              <g opacity={aiView.opacity} transform={`translate(${FX} ${S08_BLOCK_Y}) scale(${aiView.scale})`}>
                {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy], i) => {
                  const hx = BTOT / 2 + 50, hy = 130;
                  return <path key={i} d={`M ${sx * hx} ${sy * (hy - 46)} L ${sx * hx} ${sy * hy} L ${sx * (hx - 60)} ${sy * hy}`} stroke={PAL.cyan} strokeWidth={8} fill="none" strokeLinecap="round" />;
                })}
                <rect x={-BTOT / 2 - 50} y={-130} width={BTOT + 100} height={260} fill={rgba(PAL.cyan, 0.05)} />
                <rect x={-BTOT / 2 - 40} y={-120 + ((t * 6) % 240)} width={BTOT + 80} height={4} fill={PAL.cyan} opacity={0.5} />
                <g transform="translate(0 -180)">
                  <rect x={-110} y={-26} width={220} height={52} rx={26} fill={PAL.cyan} />
                  <text x={0} y={10} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={28} fill={PAL.ink} letterSpacing={3}>AI SEES</text>
                </g>
                <g transform="translate(0 196)">
                  <rect x={-300} y={-32} width={600} height={64} rx={32} fill={PAL.ink} stroke={PAL.cyan} strokeWidth={4} />
                  <text x={0} y={12} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill={PAL.white} letterSpacing={2}>3 CHUNKS · 0 LETTERS</text>
                </g>
              </g>
            ) : null}
          </svg>
          {CHUNKS.map((ch, k) => <ImpactBurst key={k} at={POP[k]} x={blockX(k)} y={S08_BLOCK_Y} color={ch.c} radius={230} flatten={0.6} particles={10} seed={`s08p${k}`} />)}
          <ImpactBurst at={L(W2.only) + 6} x={FX} y={S08_BLOCK_Y} color={PAL.cyan} radius={360} flatten={0.4} particles={12} seed="s08sw" />
          <Motes seed="s08m" n={44} color={PAL.pink} t={t} area={{ x: -200, y: 0, w: 2400, h: 1080 }} size={2.4} opacity={0.35} />
        </FocusLayer>
      </DepthLayer>

      {/* chat window (screen-locked) */}
      {chatIn > 0.01 && chatOut < 0.99 ? (
        <div style={{ position: "absolute", left: chatX, top: 230, width: 600, height: 560, borderRadius: 36, background: rgba(PAL.ink, 0.92), border: `5px solid ${PAL.azure}`, boxShadow: `0 0 80px ${rgba(PAL.azure, 0.45)}, 0 30px 0 ${rgba(PAL.blue, 0.5)}`, fontFamily: FONT, fontWeight: 900, overflow: "hidden" }}>
          <div style={{ height: 64, background: PAL.deep, display: "flex", alignItems: "center", gap: 12, paddingLeft: 26 }}>
            {[PAL.magenta, PAL.yellow, PAL.lime].map((c, i) => <div key={i} style={{ width: 18, height: 18, borderRadius: 9, background: c }} />)}
            <div style={{ marginLeft: 18, color: PAL.sky, fontSize: 24, letterSpacing: 3 }}>CHAT</div>
          </div>
          {qE.opacity > 0.01 ? (
            <div style={{ position: "absolute", right: 28, top: 100, maxWidth: 440, padding: "18px 26px", borderRadius: "28px 28px 8px 28px", background: PAL.pink, color: "#FFFFFF", fontSize: 34, lineHeight: 1.2, opacity: qE.opacity, transform: `translate(${qE.x}px, ${qE.y}px) scale(${qE.scale})` }}>
              How many R's in strawberry?
            </div>
          ) : null}
          {aE.opacity > 0.01 ? (
            <div style={{ position: "absolute", left: 28, top: 260, display: "flex", gap: 16, alignItems: "flex-start", opacity: aE.opacity, transform: `translate(${aE.x}px, ${aE.y}px) scale(${aE.scale})` }}>
              <div style={{ width: 58, height: 58, borderRadius: 29, background: `conic-gradient(${PAL.cyan}, ${PAL.purple}, ${PAL.pink}, ${PAL.cyan})`, flexShrink: 0 }} />
              <div style={{ position: "relative", width: 400, minHeight: 92, padding: "18px 24px", borderRadius: "8px 28px 28px 28px", background: PAL.azure, color: "#FFFFFF", fontSize: 34, lineHeight: 1.2 }}>
                {ANSWER.slice(0, typed)}
                {typed < ANSWER.length ? <span style={{ opacity: Math.floor(frame / 10) % 2 ? 1 : 0.2 }}>▍</span> : null}
              </div>
            </div>
          ) : null}
          {stamp.opacity > 0.01 ? (
            <div style={{ position: "absolute", left: 140, top: 330, padding: "4px 26px", border: `7px solid ${PAL.magenta}`, borderRadius: 18, color: PAL.magenta, fontSize: 58, letterSpacing: 6, background: rgba(PAL.ink, 0.6), opacity: stamp.opacity, transform: `rotate(-10deg) scale(${stamp.scale})` }}>
              <svg width={62} height={62} style={{ verticalAlign: "-6px", marginRight: 14 }}><path d="M 10 10 L 52 52 M 52 10 L 10 52" stroke={PAL.magenta} strokeWidth={11} strokeLinecap="round" /></svg>WRONG
            </div>
          ) : null}
        </div>
      ) : null}
      <Grade shadows={PAL.plum} highlights={PAL.pink} strength={0.26} />
    </TactileStage>
  );
};
