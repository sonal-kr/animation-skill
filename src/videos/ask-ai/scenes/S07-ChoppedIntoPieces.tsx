/**
 * S07 · Chopped Into Pieces (global 2972–3947)
 * Inside station 1: the tokenizer line, a factory floor seen side-on, the camera tracking right along one belt.
 *  A · "First surprise" → chapter card. The question rides in as one pink ribbon of letters. "the AI never sees your
 *      words" → it lurches toward THE MODEL's intake, a hazard shutter slams down, the lamp flashes ✕ WORDS.
 *      "chopped into chunks" → a hydraulic press with five blades slams exactly on the token boundaries; the pieces
 *      hop up as six coloured blocks; "called tokens" → bracket + 6 TOKENS.
 *  B · "A token can be a whole word, part of a word, or just a few letters" → three lit glass display bays.
 *  C · "Common words stay whole, rarer ones get broken up" → a KNOWN PIECE? gauge arch on the belt: the, and, sky
 *      ride through whole (✓); hippopotamus jams against it, three laser beams cut it, the pieces pass.
 * Exit: whip left (to the strawberry stage).
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ImpactBurst, springAt, springTrack, threePhaseEntry, elasticSquash, breathe, rgba, mix, shade } from "../../../components/hybrid-kit";
import { FocusLayer } from "../../only-one/props/camera";
import { Bokeh, Grade, Motes, SVG, FONT } from "../../only-one/props/cine";
import { AskDefs, WordBlock, blockW } from "../props/blocks";
import { PAL, cyc } from "../props/palette";
import { P2, W2 } from "../cues";

const BELT_Y = 800;
const PRESS_X = 880;
const GATE_X = 1420;
const WALL_X = 1560;
const BX = 3050;
const CX = 5120;
const CHAR = 27;
const SENT = "Why is the sky blue?";
const TOK = [
  { t: "Why", a: 0, b: 3 },
  { t: "is", a: 3, b: 6 },
  { t: "the", a: 6, b: 10 },
  { t: "sky", a: 10, b: 14 },
  { t: "blue", a: 14, b: 19 },
  { t: "?", a: 19, b: 20 },
];
const TOK_H = 84;
const TOK_GAP = 26;
const TOK_W = TOK.map((k) => blockW(k.t, TOK_H));
const TOK_TOTAL = TOK_W.reduce((a, b) => a + b, 0) + TOK_GAP * (TOK.length - 1);
const TOK_CX = 860;
const tokX = (i: number) => TOK_CX - TOK_TOTAL / 2 + TOK_W.slice(0, i).reduce((a, b) => a + b, 0) + TOK_GAP * i + TOK_W[i] / 2;

const Haz: React.FC<{ id: string }> = ({ id }) => (
  <pattern id={id} width={36} height={36} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
    <rect width={36} height={36} fill={PAL.ink} />
    <rect width={18} height={36} fill={PAL.yellow} />
  </pattern>
);

/** label printed on a glowing sign plate */
const Plate: React.FC<{ x: number; y: number; w: number; text: string; color: string; size?: number; on?: number }> = ({ x, y, w, text, color, size = 30, on = 1 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2 - 6} y={-size * 0.95 - 6} width={w + 12} height={size * 1.9 + 12} rx={18} fill={rgba(color, 0.25 * on)} filter="url(#ab-blur12)" />
    <rect x={-w / 2} y={-size * 0.95} width={w} height={size * 1.9} rx={14} fill={PAL.night} stroke={mix(PAL.deep, color, 0.3 + 0.7 * on)} strokeWidth={4} />
    <text x={0} y={size * 0.36} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={size} fill={mix(PAL.azure, color, on)} letterSpacing={2}>{text}</text>
  </g>
);

export const S07ChoppedIntoPieces: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = (g: number) => g - P2.S07.offset;
  const t = frame;

  const cam = springTrack(frame, fps, [
    { frame: 0, value: { x: 960, y: 560, z: 1.12 } },
    { frame: L(W2.theAi) - 22, value: { x: 1110, y: 540, z: 1.0 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W2.sentence) - 4, value: { x: 960, y: 580, z: 1.1 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W2.aToken) - 18, value: { x: BX, y: 560, z: 1.0 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W2.common) - 26, value: { x: CX - 80, y: 640, z: 1.15 }, preset: "TACTILE_WEIGHT" },
  ]);
  const zoom = cam.z * (1 + 0.004 * breathe(frame, fps, 4, "s07z"));
  const focus = { x: cam.x, y: cam.y };

  // ── chapter card
  const titleOut = springAt(frame, fps, "TACTILE_WEIGHT", L(W2.theAi) - 10);
  const dim = Math.max(0, 1 - titleOut) * Math.min(1, frame / 6);

  // ── zone A: ribbon, shutter, press
  const rib = springTrack(frame, fps, [
    { frame: 0, value: { x: -500 } },
    { frame: 8, value: { x: PRESS_X }, preset: "TACTILE_WEIGHT" },
    { frame: L(W2.never) - 4, value: { x: GATE_X - 290 }, preset: "SNAPPY_POP" },
    { frame: L(W2.sees) + 2, value: { x: PRESS_X }, preset: "HEAVY_SLAM" },
  ]);
  const ribX = rib.x;
  const ribY = BELT_Y - 40;
  const ribLeft = ribX - (SENT.length * CHAR) / 2;
  const shutter = springAt(frame, fps, "HEAVY_SLAM", L(W2.never) + 4);
  const shutterLand = L(W2.never) + 4 + 9;
  const lampOn = frame >= L(W2.sees) - 2 ? 0.55 + 0.45 * Math.sin((frame - L(W2.sees)) / 3) : 0;
  const noWords = threePhaseEntry({ frame, fps, delay: L(W2.words) - 6, preset: "SNAPPY_POP", from: { x: 0, y: 30 } });

  const chopAt = L(W2.chopped) - 2;
  const ramDown = springAt(frame, fps, "HEAVY_SLAM", chopAt - 8) - springAt(frame, fps, "TACTILE_WEIGHT", chopAt + 10);
  const chopped = frame >= chopAt;
  const sep = springAt(frame, fps, "HEAVY_SLAM", chopAt + 2);
  const hop = (i: number) => springAt(frame, fps, "SNAPPY_POP", L(W2.chunks) - 6 + i * 4);
  const tint = (i: number) => springAt(frame, fps, "SNAPPY_POP", L(W2.chunks) + i * 4);
  const bracket = threePhaseEntry({ frame, fps, delay: L(W2.tokens) - 6, preset: "HEAVY_SLAM", from: { x: 0, y: -30 } });
  const pressSq = elasticSquash(frame, fps, chopAt, 0.12);

  // ── zone B: three bays
  const BAYS = [
    { x: BX - 480, at: L(W2.whole) - 4, label: "WHOLE WORD", c: PAL.cyan },
    { x: BX, at: L(W2.part) - 4, label: "PART OF A WORD", c: PAL.yellow },
    { x: BX + 480, at: L(W2.few) - 4, label: "A FEW LETTERS", c: PAL.pink },
  ];
  const headB = threePhaseEntry({ frame, fps, delay: L(W2.aToken) - 4, preset: "HEAVY_SLAM", from: { x: 0, y: -40 } });

  // ── zone C: gauge arch
  const ARCH_W = 250;
  const COMMON = ["the", "and", "sky"];
  const commonX = (k: number) => {
    const s = L(W2.common) - 20 + k * 16;
    const p = Math.max(0, frame - s);
    return CX - 900 + p * 17;
  };
  const passed = (k: number) => commonX(k) > CX + 40;
  const rareIn = springAt(frame, fps, "TACTILE_WEIGHT", L(W2.rarer) - 26);
  const bonkAt = L(W2.rarer) + 4;
  const bonk = elasticSquash(frame, fps, bonkAt, 0.14);
  const laserAt = L(W2.broken) - 4;
  const laser = frame >= laserAt && frame < laserAt + 16 ? 1 - (frame - laserAt) / 16 : 0;
  const RARE = ["hipp", "opot", "amus"];
  const RH = 80;
  const rareW = blockW("hippopotamus", RH);
  const rareXF = CX - ARCH_W / 2 - 60 - rareW / 2 - 8;
  const rareX = CX - 1000 + (rareXF - (CX - 1000)) * Math.min(1, rareIn);
  const cut = frame >= laserAt + 2;
  const cutSep = springAt(frame, fps, "HEAVY_SLAM", laserAt + 2);
  const rareGo = Math.max(0, frame - (L(W2.up) - 4));
  const pieceX = (k: number) => {
    const w = blockW(RARE[k], RH);
    const packed = rareX - rareW / 2 + [0, 4, 8][k] * (rareW / 12) + w / 2 - 4;
    const spread = packed + (k - 1) * 40 * cutSep;
    return spread + Math.max(0, rareGo - k * 7) * 18;
  };
  const okCommon = COMMON.map((_, k) => passed(k));
  const okRare = RARE.map((_, k) => pieceX(k) > CX + 40);

  const beltShift = (t * 4) % 60;

  return (
    <TactileStage mode="voidNight" baseColor={PAL.night} palette={{ shadow: PAL.ink, accents: [PAL.cyan, PAL.pink, PAL.yellow] }} vignette={0.5} grain={0.05}>
      {/* far wall: deep blue factory wall with light tubes and windows */}
      <DepthLayer depth="farSky">
        <FocusLayer zoom={Math.pow(zoom, 0.4)} focus={focus} carry={1} p={0.35}>
          <div style={{ position: "absolute", left: -2400, top: -800, width: 9000, height: 2700, background: `linear-gradient(180deg, ${PAL.ink} 0%, ${PAL.deep} 46%, ${PAL.plum} 72%, ${PAL.night} 100%)` }} />
          <svg width={1920} height={1080} style={SVG}>
            {Array.from({ length: 34 }, (_, i) => {
              const x = -1200 + i * 300;
              const c = i % 2 ? PAL.pink : PAL.cyan;
              return (
                <g key={i}>
                  <rect x={x} y={-200} width={220} height={560} rx={16} fill={rgba(PAL.azure, 0.12)} stroke={rgba(PAL.sky, 0.25)} strokeWidth={3} />
                  {[0, 1, 2].map((r) => <path key={r} d={`M ${x} ${-20 + r * 140} L ${x + 220} ${-20 + r * 140}`} stroke={rgba(PAL.sky, 0.2)} strokeWidth={3} />)}
                  <rect x={x + 250} y={-240} width={12} height={980} rx={6} fill={c} opacity={0.75} />
                  <rect x={x + 238} y={-240} width={36} height={980} rx={18} fill={rgba(c, 0.25)} filter="url(#ab-blur12)" />
                </g>
              );
            })}
            {/* pipes */}
            <rect x={-1400} y={-60} width={10000} height={34} rx={17} fill={shade(PAL.azure, 0.45)} />
            <rect x={-1400} y={-56} width={10000} height={8} rx={4} fill={rgba(PAL.sky, 0.5)} />
            <rect x={-1400} y={-6} width={10000} height={18} rx={9} fill={shade(PAL.violet, 0.3)} />
            <text x={300} y={300} fontFamily={FONT} fontWeight={900} fontSize={150} fill={rgba(PAL.cyan, 0.08)} letterSpacing={20}>TOKENIZER · STATION 1</text>
            <text x={3500} y={300} fontFamily={FONT} fontWeight={900} fontSize={150} fill={rgba(PAL.pink, 0.08)} letterSpacing={20}>CHUNK LINE</text>
            <AskDefs />
          </svg>
          <Bokeh seed="s07b" n={34} colors={[PAL.cyan, PAL.pink, PAL.yellow, PAL.purple]} rMin={8} rMax={24} area={{ x: -800, y: -200, w: 7000, h: 1100 }} opacity={0.4} blur={4} />
        </FocusLayer>
      </DepthLayer>

      <DepthLayer depth="subject">
        <FocusLayer zoom={zoom} focus={focus} carry={1} p={1}>
          <svg width={1920} height={1080} style={SVG}>
            <AskDefs />
            <defs>
              <Haz id="s07haz" />
              <linearGradient id="s07steel" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor={mix(PAL.azure, "#FFFFFF", 0.2)} />
                <stop offset="0.5" stopColor={PAL.deep} />
                <stop offset="1" stopColor={PAL.ink} />
              </linearGradient>
            </defs>

            {/* floor + belt */}
            <rect x={-1600} y={BELT_Y + 60} width={9600} height={700} fill={PAL.ink} />
            <rect x={-1600} y={BELT_Y + 60} width={9600} height={10} fill={rgba(PAL.azure, 0.5)} />
            {Array.from({ length: 70 }, (_, i) => <path key={i} d={`M ${-1600 + i * 140} ${BELT_Y + 70} L ${-1600 + i * 140 - 200} ${BELT_Y + 400}`} stroke={rgba(PAL.sky, 0.12)} strokeWidth={2} />)}
            <rect x={-1600} y={BELT_Y} width={9600} height={46} fill="url(#s07steel)" />
            <rect x={-1600} y={BELT_Y} width={9600} height={6} fill={PAL.cyan} opacity={0.8} />
            {Array.from({ length: 170 }, (_, i) => <rect key={`d${i}`} x={-1600 + i * 60 + beltShift} y={BELT_Y + 12} width={30} height={6} rx={3} fill={rgba(PAL.sky, 0.35)} />)}
            {Array.from({ length: 80 }, (_, i) => (
              <g key={`r${i}`} transform={`translate(${-1600 + i * 120} ${BELT_Y + 46}) rotate(${t * 6})`}>
                <circle r={12} fill={PAL.deep} stroke={PAL.azure} strokeWidth={3} />
                <path d="M -8 0 L 8 0" stroke={PAL.sky} strokeWidth={3} />
              </g>
            ))}

            {/* ── ZONE A ── THE MODEL wall + shutter */}
            <g>
              <rect x={WALL_X} y={60} width={520} height={BELT_Y + 60 - 60} rx={30} fill={PAL.plum} stroke={PAL.violet} strokeWidth={6} />
              {Array.from({ length: 9 }, (_, i) => (
                <path key={i} d={`M ${WALL_X + 40 + i * 52} 140 L ${WALL_X + 40 + i * 52} ${260 + (i % 3) * 60} L ${WALL_X + 70 + i * 52} ${300 + (i % 3) * 60}`} stroke={i % 2 ? PAL.cyan : PAL.purple} strokeWidth={4} fill="none" opacity={0.55 + 0.45 * Math.sin(t / 9 + i)} />
              ))}
              <text x={WALL_X + 260} y={500} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={58} fill={PAL.white} letterSpacing={4}>THE MODEL</text>
              <Plate x={WALL_X + 260} y={570} w={380} text="INPUT: NUMBERS ONLY" color={PAL.lime} size={26} />
              <rect x={WALL_X - 10} y={BELT_Y - 190} width={200} height={190} rx={20} fill={PAL.ink} stroke={PAL.violet} strokeWidth={6} />
              <rect x={WALL_X + 10} y={BELT_Y - 170} width={160} height={170} rx={12} fill={rgba(PAL.cyan, 0.15 + 0.1 * Math.sin(t / 7))} />
            </g>
            {/* shutter frame + door */}
            <rect x={GATE_X - 44} y={420} width={20} height={BELT_Y - 420} fill={PAL.deep} stroke={PAL.azure} strokeWidth={3} />
            <rect x={GATE_X + 24} y={420} width={20} height={BELT_Y - 420} fill={PAL.deep} stroke={PAL.azure} strokeWidth={3} />
            <rect x={GATE_X - 60} y={400} width={120} height={30} rx={8} fill={PAL.deep} stroke={PAL.azure} strokeWidth={3} />
            <g transform={`translate(0 ${-260 * (1 - Math.min(1.04, shutter))})`}>
              <rect x={GATE_X - 24} y={BELT_Y - 220} width={48} height={220} fill="url(#s07haz)" stroke={PAL.ink} strokeWidth={4} />
            </g>
            {/* the press */}
            <g transform={`translate(${PRESS_X} 0)`}>
              <rect x={-430} y={130} width={70} height={BELT_Y + 60 - 130} rx={14} fill="url(#s07steel)" stroke={PAL.azure} strokeWidth={4} />
              <rect x={360} y={130} width={70} height={BELT_Y + 60 - 130} rx={14} fill="url(#s07steel)" stroke={PAL.azure} strokeWidth={4} />
              <rect x={-460} y={110} width={920} height={110} rx={22} fill={PAL.deep} stroke={PAL.azure} strokeWidth={5} />
              <rect x={-440} y={180} width={880} height={26} fill="url(#s07haz)" />
              <text x={0} y={166} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill={PAL.cyan} letterSpacing={8}>TOKEN PRESS</text>
              {/* ram */}
              {(() => {
                const barY = 330 + (BELT_Y - 150 - 330) * Math.max(0, Math.min(1.05, ramDown));
                return (
                  <g>
                    <rect x={-60} y={220} width={120} height={barY - 220} fill={mix(PAL.azure, "#FFFFFF", 0.15)} stroke={PAL.deep} strokeWidth={4} />
                    <rect x={-40} y={220} width={18} height={barY - 220} fill={rgba("#FFFFFF", 0.35)} />
                    <rect x={-340} y={barY} width={680} height={56} rx={14} fill={PAL.violet} stroke={PAL.purple} strokeWidth={4} transform={`translate(0 0) scale(${pressSq.scaleX} 1)`} />
                    {TOK.slice(1).map((k, i) => {
                      const bx = ribLeft + k.a * CHAR - PRESS_X;
                      return (
                        <g key={i}>
                          <polygon points={`${bx - 12},${barY + 56} ${bx + 12},${barY + 56} ${bx + 2},${barY + 150} ${bx - 2},${barY + 150}`} fill={mix(PAL.cyan, "#FFFFFF", 0.35)} stroke={PAL.cyan} strokeWidth={2} />
                          <rect x={bx - 3} y={barY + 60} width={4} height={80} fill="#FFFFFF" opacity={0.7} />
                        </g>
                      );
                    })}
                  </g>
                );
              })()}
            </g>

            <circle cx={GATE_X} cy={370} r={40} fill={rgba(PAL.magenta, 0.5 * lampOn)} filter="url(#ab-blur12)" />
            <circle cx={GATE_X} cy={370} r={24} fill={lampOn > 0 ? mix(shade(PAL.magenta, 0.5), PAL.magenta, lampOn) : shade(PAL.magenta, 0.6)} stroke={PAL.ink} strokeWidth={4} />
            {noWords.opacity > 0.01 ? (
              <g transform={`translate(${GATE_X + noWords.x} ${290 + noWords.y}) scale(${noWords.scale})`} opacity={noWords.opacity}>
                <rect x={-165} y={-38} width={330} height={76} rx={38} fill={PAL.ink} stroke={PAL.magenta} strokeWidth={5} />
                <path d="M -128 -13 L -102 13 M -102 -13 L -128 13" stroke={PAL.magenta} strokeWidth={8} strokeLinecap="round" />
                <text x={18} y={14} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={38} fill={PAL.magenta} letterSpacing={2}>NO WORDS</text>
              </g>
            ) : null}

            {/* the ribbon (before the chop) */}
            {!chopped ? (
              <g>
                <rect x={ribLeft - 22} y={ribY - 40} width={SENT.length * CHAR + 44} height={80} rx={26} fill={rgba(PAL.pink, 0.35)} filter="url(#ab-blur12)" />
                <rect x={ribLeft - 18} y={ribY - 32} width={SENT.length * CHAR + 36} height={72} rx={24} fill={shade(PAL.pink, 0.35)} />
                <rect x={ribLeft - 18} y={ribY - 38} width={SENT.length * CHAR + 36} height={70} rx={24} fill={PAL.pink} />
                {SENT.split("").map((ch, i) => (
                  <text key={i} x={ribLeft + i * CHAR + CHAR / 2} y={ribY + 11} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={42} fill="#FFFFFF">{ch}</text>
                ))}
              </g>
            ) : null}
            {/* the six tokens (after the chop) */}
            {chopped
              ? TOK.map((k, i) => {
                  const packed = ribLeft + ((k.a + k.b) / 2) * CHAR + (i === 0 ? 0 : 0);
                  const x = packed + (tokX(i) - packed) * Math.min(1.06, sep);
                  const h = hop(i);
                  const y = ribY - 110 * Math.min(1, h) - Math.sin(Math.min(1, h) * Math.PI) * 50;
                  const c = tint(i);
                  return (
                    <g key={i}>
                      <WordBlock x={x} y={y} text={k.t} color={PAL.pink} h={70 + 14 * Math.min(1, h)} opacity={1 - Math.min(1, c)} />
                      <WordBlock x={x} y={y} text={k.t} color={cyc(i)} h={70 + 14 * Math.min(1, h)} opacity={Math.min(1, c)} glow={c} />
                      {bracket.opacity > 0.01 ? (
                        <text x={x} y={y + 90} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={24} fill={cyc(i)} opacity={bracket.opacity}>#{i + 1}</text>
                      ) : null}
                    </g>
                  );
                })
              : null}
            {bracket.opacity > 0.01 ? (
              <g opacity={bracket.opacity} transform={`translate(0 ${bracket.y})`}>
                <path d={`M ${TOK_CX - TOK_TOTAL / 2 - 10} ${ribY - 170} L ${TOK_CX - TOK_TOTAL / 2 - 10} ${ribY - 200} L ${TOK_CX + TOK_TOTAL / 2 + 10} ${ribY - 200} L ${TOK_CX + TOK_TOTAL / 2 + 10} ${ribY - 170}`} stroke={PAL.cyan} strokeWidth={6} fill="none" strokeLinejoin="round" />
                <g transform={`translate(${TOK_CX} ${ribY - 236}) scale(${bracket.scale})`}>
                  <rect x={-150} y={-38} width={300} height={76} rx={38} fill={PAL.cyan} />
                  <text x={0} y={15} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={42} fill={PAL.ink} letterSpacing={3}>6 TOKENS</text>
                </g>
              </g>
            ) : null}

            {/* ── ZONE B ── three display bays */}
            {headB.opacity > 0.01 ? (
              <text x={BX + headB.x} y={250 + headB.y} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={64} fill={PAL.white} opacity={headB.opacity} letterSpacing={3}>A TOKEN CAN BE…</text>
            ) : null}
            {BAYS.map((b, i) => {
              const on = springAt(frame, fps, "SNAPPY_POP", b.at);
              const e = threePhaseEntry({ frame, fps, delay: b.at, preset: "HEAVY_SLAM", from: { x: 0, y: -60 } });
              const cy = 520;
              return (
                <g key={i}>
                  {/* pedestal */}
                  <rect x={b.x - 190} y={cy + 170} width={380} height={BELT_Y - cy - 170} rx={16} fill={PAL.deep} stroke={mix(PAL.azure, b.c, on)} strokeWidth={4} />
                  <rect x={b.x - 200} y={cy + 160} width={400} height={24} rx={10} fill={mix(PAL.azure, b.c, on)} />
                  {/* glass case */}
                  <rect x={b.x - 200} y={cy - 170} width={400} height={330} rx={26} fill={rgba(b.c, 0.06 + 0.12 * on)} stroke={rgba(mix(PAL.sky, b.c, on), 0.75)} strokeWidth={4} />
                  <path d={`M ${b.x - 170} ${cy - 150} L ${b.x - 120} ${cy - 150} L ${b.x - 180} ${cy + 120}`} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.18} />
                  <circle cx={b.x} cy={cy - 150} r={60} fill={rgba(b.c, 0.4 * on)} filter="url(#ab-blur30)" />
                  <Plate x={b.x} y={cy + 250} w={340} text={b.label} color={b.c} size={30} on={on} />
                  {e.opacity > 0.01 ? (
                    <g opacity={e.opacity} transform={`translate(${e.x} ${e.y})`}>
                      {i === 0 ? <WordBlock x={b.x} y={cy} text="sky" color={PAL.cyan} h={110} glow={on} scaleX={e.scale} scaleY={e.scale} /> : null}
                      {i === 1 ? (
                        <g>
                          <text x={b.x} y={cy - 80} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill={rgba(PAL.white, 0.55)} letterSpacing={1}>unbelievable</text>
                          {["un", "believ", "able"].map((w, k) => {
                            const split = springAt(frame, fps, "HEAVY_SLAM", b.at + 10);
                            const ws = [blockW("un", 62), blockW("believ", 62), blockW("able", 62)];
                            const x0 = b.x - (ws[0] + ws[1] + ws[2]) / 2 + ws.slice(0, k).reduce((a, c) => a + c, 0) + ws[k] / 2 + (k - 1) * 14 * split;
                            return <WordBlock key={k} x={x0} y={cy + 30} text={w} color={k === 1 ? PAL.yellow : PAL.azure} h={62} glow={k === 1 ? on : 0} />;
                          })}
                        </g>
                      ) : null}
                      {i === 2 ? (
                        <g>
                          {["ph", "zz", "Q"].map((w, k) => (
                            <WordBlock key={k} x={b.x - 115 + k * 115} y={cy + 10 + (k % 2) * -20} text={w} color={[PAL.pink, PAL.magenta, PAL.purple][k]} h={78} glow={on * 0.6} rot={[-6, 4, -3][k]} />
                          ))}
                        </g>
                      ) : null}
                    </g>
                  ) : null}
                </g>
              );
            })}

            {/* ── ZONE C ── the KNOWN PIECE? gauge arch */}
            {(() => {
              const okNow = [...okCommon, ...okRare].filter(Boolean).length;
              const jam = frame >= bonkAt && frame < laserAt + 4;
              const glowC = jam ? PAL.magenta : okNow > 0 ? PAL.lime : PAL.azure;
              return (
                <g>
                  <rect x={CX - ARCH_W / 2 - 60} y={BELT_Y - 260} width={60} height={260} rx={10} fill="url(#s07haz)" stroke={PAL.ink} strokeWidth={4} />
                  <rect x={CX + ARCH_W / 2} y={BELT_Y - 260} width={60} height={260} rx={10} fill="url(#s07haz)" stroke={PAL.ink} strokeWidth={4} />
                  <rect x={CX - ARCH_W / 2 - 80} y={BELT_Y - 330} width={ARCH_W + 160} height={84} rx={22} fill={PAL.deep} stroke={glowC} strokeWidth={6} />
                  <rect x={CX - ARCH_W / 2 - 90} y={BELT_Y - 340} width={ARCH_W + 180} height={104} rx={28} fill={rgba(glowC, 0.25)} filter="url(#ab-blur12)" />
                  <text x={CX} y={BELT_Y - 274} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={36} fill={glowC} letterSpacing={2}>KNOWN PIECE?</text>
                  {/* laser emitters */}
                  {[0, 1].map((k) => {
                    const lx = rareXF - rareW / 2 + [4, 8][k] * (rareW / 12) - 4;
                    return (
                      <g key={k}>
                        <rect x={lx - 40} y={BELT_Y - 470} width={80} height={70} rx={16} fill={PAL.violet} stroke={PAL.cyan} strokeWidth={3} opacity={frame > L(W2.rarer) - 10 ? 1 : 0} />
                        {laser > 0 ? (
                          <g>
                            <rect x={lx - 14} y={BELT_Y - 400} width={28} height={400} fill={rgba(PAL.cyan, 0.5 * laser)} filter="url(#ab-blur12)" />
                            <rect x={lx - 3} y={BELT_Y - 400} width={6} height={400} fill="#FFFFFF" opacity={laser} />
                          </g>
                        ) : null}
                      </g>
                    );
                  })}
                  {/* common words */}
                  {COMMON.map((w, k) => {
                    const x = commonX(k);
                    if (x < CX - 1300 || x > CX + 1400) return null;
                    return <WordBlock key={k} x={x} y={BELT_Y - 46} text={w} color={[PAL.cyan, PAL.lime, PAL.sky][k]} h={80} glow={okCommon[k] ? 0.8 : 0} />;
                  })}
                  {/* the rare word */}
                  {frame > L(W2.rarer) - 30 && !cut ? (
                    <g transform={`translate(${rareX} ${BELT_Y - 46}) scale(${bonk.scaleX} ${bonk.scaleY}) translate(${-rareX} ${-(BELT_Y - 46)})`}>
                      <WordBlock x={rareX} y={BELT_Y - 46} text="hippopotamus" color={PAL.pink} h={RH} />
                    </g>
                  ) : null}
                  {cut
                    ? RARE.map((w, k) => {
                        const x = pieceX(k);
                        if (x > CX + 1400) return null;
                        const y = BELT_Y - 46 - Math.sin(Math.min(1, cutSep) * Math.PI) * 40;
                        return <WordBlock key={k} x={x} y={y} text={w} color={[PAL.pink, PAL.magenta, PAL.purple][k]} h={RH} glow={okRare[k] ? 0.8 : 0.3} />;
                      })
                    : null}
                </g>
              );
            })()}
          </svg>
          <ImpactBurst at={shutterLand} x={GATE_X} y={BELT_Y} color={PAL.yellow} radius={160} flatten={0.4} particles={8} seed="s07shut" />
          <ImpactBurst at={chopAt} x={PRESS_X} y={BELT_Y - 40} color={PAL.cyan} radius={420} flatten={0.3} particles={16} seed="s07chop" />
          <ImpactBurst at={bonkAt} x={CX - ARCH_W / 2} y={BELT_Y - 46} color={PAL.magenta} radius={180} flatten={0.6} particles={8} seed="s07bonk" />
          <ImpactBurst at={laserAt + 2} x={rareX} y={BELT_Y - 46} color={PAL.cyan} radius={260} flatten={0.5} particles={12} seed="s07laser" />
          <Motes seed="s07m" n={50} color={PAL.sky} t={t} area={{ x: -800, y: 0, w: 7400, h: 1080 }} size={2.4} opacity={0.4} />
        </FocusLayer>
      </DepthLayer>

      {/* screen-locked: chapter card + zone captions */}
      <AbsoluteFill style={{ pointerEvents: "none", background: rgba(PAL.ink, 0.55 * dim) }} />
      {(() => {
        const e1 = threePhaseEntry({ frame, fps, delay: L(W2.first) - 8, preset: "HEAVY_SLAM", from: { x: 0, y: -50 } });
        const e2 = threePhaseEntry({ frame, fps, delay: L(W2.first) - 2, preset: "HEAVY_SLAM", from: { x: 0, y: 60 } });
        const e3 = threePhaseEntry({ frame, fps, delay: L(W2.surprise) - 4, preset: "SNAPPY_POP", from: { x: 0, y: 30 } });
        const up = -titleOut * 700;
        return (
          <AbsoluteFill style={{ pointerEvents: "none", transform: `translateY(${up}px)`, opacity: 1 - Math.max(0, titleOut - 0.6) * 2.5 }}>
            <div style={{ position: "absolute", left: 0, right: 0, top: 330, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 40, letterSpacing: 10, color: PAL.cyan, opacity: e1.opacity, transform: `translate(${e1.x}px, ${e1.y}px) scale(${e1.scale})` }}>STEP 1 · TOKENS</div>
            <div style={{ position: "absolute", left: 0, right: 0, top: 390, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 132, letterSpacing: 4, color: PAL.white, opacity: e2.opacity, transform: `translate(${e2.x}px, ${e2.y}px) scale(${e2.scale})`, textShadow: `0 6px 0 ${shade(PAL.cyan, 0.4)}, 0 12px 0 ${shade(PAL.violet, 0.5)}, 0 0 60px ${rgba(PAL.cyan, 0.6)}` }}>CHOPPED INTO PIECES</div>
            <div style={{ position: "absolute", left: 960, top: 620, transform: `translate(-50%, 0) translate(${e3.x}px, ${e3.y}px) scale(${e3.scale})`, opacity: e3.opacity, padding: "10px 34px", borderRadius: 999, background: PAL.yellow, color: PAL.ink, fontFamily: FONT, fontWeight: 900, fontSize: 40, letterSpacing: 4 }}>SURPRISE #1</div>
          </AbsoluteFill>
        );
      })()}
      {(() => {
        const cap = (at: number, out: number, text: string, c: string) => {
          const e = threePhaseEntry({ frame, fps, delay: at, preset: "SNAPPY_POP", from: { x: 0, y: 30 } });
          const x = threePhaseEntry({ frame, fps, delay: out, preset: "SNAPPY_POP", mode: "exit", from: { x: 0, y: -20 } });
          const o = e.opacity * x.opacity;
          if (o < 0.01) return null;
          return (
            <div style={{ position: "absolute", left: 960, top: 980, transform: `translate(-50%, -50%) translate(${e.x}px, ${e.y + x.y}px) scale(${e.scale * x.scale})`, opacity: o, padding: "10px 34px", borderRadius: 999, background: rgba(PAL.ink, 0.82), border: `4px solid ${c}`, color: c, fontFamily: FONT, fontWeight: 900, fontSize: 40, letterSpacing: 2, whiteSpace: "nowrap" }}>
              {text}
            </div>
          );
        };
        return (
          <>
            {cap(L(W2.wholeB) - 6, L(W2.rarer) - 8, "COMMON → STAYS WHOLE ✓", PAL.lime)}
            {cap(L(W2.broken) - 2, P2.S07.duration, "RARE → BROKEN INTO PIECES", PAL.pink)}
          </>
        );
      })()}
      <Grade shadows={PAL.plum} highlights={PAL.cyan} strength={0.28} />
    </TactileStage>
  );
};
