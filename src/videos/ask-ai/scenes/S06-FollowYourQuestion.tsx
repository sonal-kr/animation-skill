/**
 * S06 · Follow Your Question (global 2560–2952)
 * The video's map. "To see it" → the title slams in word by word. "let's follow your question" → the pink
 * question bubble folds into a glowing parcel and drops into the mouth of a glass tube. "every step" → the camera
 * pulls back: the tube is a metro line through seven stations, one per chapter (tokens · meaning map · attention ·
 * layers · training · next word · microscope), each popping in with its icon. "from the moment you press enter" →
 * an Enter key under the tube mouth slams and the parcel shoots off toward station 1. Part 2 opens there.
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ImpactBurst, springAt, springTrack, threePhaseEntry, elasticSquash, breathe, rgba, mix, shade } from "../../../components/hybrid-kit";
import { FocusLayer } from "../../only-one/props/camera";
import { Bokeh, Grade, Motes, SVG, FONT } from "../../only-one/props/cine";
import { AskDefs } from "../props/blocks";
import { PAL } from "../props/palette";
import { QUESTION } from "./S01-PressEnter";
import { P1, W1 } from "../cues";

type P = { x: number; y: number };
export const ROUTE: P[] = [
  { x: 230, y: 770 }, { x: 470, y: 770 }, { x: 690, y: 640 }, { x: 910, y: 770 }, { x: 1130, y: 640 }, { x: 1350, y: 770 }, { x: 1570, y: 640 }, { x: 1780, y: 770 },
];
export const STATIONS = [
  { name: "TOKENS", c: PAL.cyan },
  { name: "MEANING MAP", c: PAL.pink },
  { name: "ATTENTION", c: PAL.yellow },
  { name: "100 LAYERS", c: PAL.lime },
  { name: "TRAINING", c: PAL.sky },
  { name: "NEXT WORD", c: PAL.magenta },
  { name: "MICROSCOPE", c: PAL.purple },
];
const SEG = ROUTE.slice(1).map((p, i) => Math.hypot(p.x - ROUTE[i].x, p.y - ROUTE[i].y));
const along = (d: number): P => {
  let rem = d;
  for (let i = 0; i < SEG.length; i++) {
    if (rem <= SEG[i]) {
      const k = rem / SEG[i];
      return { x: ROUTE[i].x + (ROUTE[i + 1].x - ROUTE[i].x) * k, y: ROUTE[i].y + (ROUTE[i + 1].y - ROUTE[i].y) * k };
    }
    rem -= SEG[i];
  }
  return ROUTE[ROUTE.length - 1];
};

export const Icon: React.FC<{ i: number }> = ({ i }) => {
  const w = "#FFFFFF";
  switch (i) {
    case 0:
      return <g>{[-22, 0, 22].map((x, k) => <rect key={k} x={x - 9} y={-12 + (k % 2) * 4} width={18} height={22} rx={5} fill={w} />)}</g>;
    case 1:
      return <g><path d="M 0 26 C -6 12, -20 2, -20 -8 A 20 20 0 1 1 20 -8 C 20 2, 6 12, 0 26 Z" fill={w} /><circle cx={0} cy={-8} r={7} fill={PAL.pink} /></g>;
    case 2:
      return <g><path d="M -26 0 Q 0 -24 26 0 Q 0 24 -26 0 Z" fill={w} /><circle r={9} fill={shade(PAL.yellow, 0.4)} /><circle r={4} fill={PAL.night} /></g>;
    case 3:
      return <g>{[0, 1, 2, 3].map((k) => <rect key={k} x={-22} y={14 - k * 11} width={44} height={8} rx={4} fill={w} />)}</g>;
    case 4:
      return <g><path d="M -22 8 A 24 24 0 0 1 22 8" stroke={w} strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M 0 8 L 12 -12" stroke={w} strokeWidth={5} strokeLinecap="round" /><circle cx={0} cy={8} r={5} fill={w} /></g>;
    case 5:
      return <g><rect x={-20} y={-20} width={40} height={40} rx={9} fill={w} />{[[-9, -9], [9, 9], [0, 0], [9, -9], [-9, 9]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r={4} fill={PAL.magenta} />)}</g>;
    default:
      return <g><circle cx={-4} cy={-4} r={15} stroke={w} strokeWidth={6} fill="none" /><path d="M 7 7 L 20 20" stroke={w} strokeWidth={7} strokeLinecap="round" /></g>;
  }
};

const TITLE = [["WHAT", "ACTUALLY", "HAPPENS"], ["WHEN", "YOU", "ASK", "AI", "A", "QUESTION"]];
const TITLE_C = [PAL.white, PAL.cyan, PAL.white, PAL.white, PAL.white, PAL.yellow, PAL.pink, PAL.white, PAL.white];

export const S06FollowYourQuestion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = (g: number) => g - P1.S06.offset;
  const t = frame;

  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 1.35, x: 700, y: 560 } },
    { frame: L(W1.every) - 14, value: { z: 0.96, x: 990, y: 560 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W1.press2) + 8, value: { z: 1.3, x: 640, y: 640 }, preset: "TACTILE_WEIGHT" },
  ]);
  const zoom = cam.z * (1 + 0.004 * breathe(frame, fps, 4, "s06z"));
  const focus = { x: cam.x, y: cam.y };

  // bubble → parcel → tube mouth
  const bubbleIn = threePhaseEntry({ frame, fps, delay: 2, preset: "SNAPPY_POP", from: { x: -40, y: 20 } });
  const fold = springAt(frame, fps, "HEAVY_SLAM", L(W1.follow) - 4);
  const drop = springAt(frame, fps, "HEAVY_SLAM", L(W1.questionN) + 6);
  const dropLand = L(W1.questionN) + 6 + 8;
  const sq = elasticSquash(frame, fps, dropLand, 0.22);
  const enterAt = L(W1.press2) + 2;
  const shoot = springAt(frame, fps, "TACTILE_WEIGHT", enterAt + 4);
  const mouth = ROUTE[0];
  const bubbleHome = { x: 330, y: 470 };
  const pFold = Math.min(1, fold);
  const pDrop = Math.min(1, drop);
  let parcel = { x: bubbleHome.x + (mouth.x - bubbleHome.x) * pDrop, y: bubbleHome.y + (mouth.y - bubbleHome.y) * pDrop - Math.sin(pDrop * Math.PI) * 120 };
  if (frame >= enterAt + 4) parcel = along(SEG[0] * Math.min(1, shoot));
  const arrive = L(W1.press2) + 50;

  const enterPress = Math.max(0, springAt(frame, fps, "HEAVY_SLAM", enterAt) - springAt(frame, fps, "TACTILE_WEIGHT", enterAt + 14));

  return (
    <TactileStage mode="voidNight" baseColor={PAL.night} palette={{ shadow: PAL.ink, accents: [PAL.cyan, PAL.pink, PAL.yellow] }} vignette={0.5} grain={0.05}>
      <DepthLayer depth="farSky">
        <FocusLayer zoom={Math.pow(zoom, 0.4)} focus={focus} carry={1} p={0.25}>
          <div style={{ position: "absolute", left: -2000, top: -900, width: 5920, height: 2900, background: `radial-gradient(ellipse at 50% 70%, ${PAL.violet} 0%, ${PAL.blue} 40%, ${PAL.night} 85%)` }} />
          <svg width={1920} height={1080} style={SVG}>
            {Array.from({ length: 40 }, (_, i) => <path key={i} d={`M ${-600 + i * 80} -400 L ${-600 + i * 80} 1500`} stroke={PAL.sky} strokeWidth={1.5} opacity={0.08} />)}
            {Array.from({ length: 24 }, (_, i) => <path key={`h${i}`} d={`M -600 ${-400 + i * 80} L 2600 ${-400 + i * 80}`} stroke={PAL.sky} strokeWidth={1.5} opacity={0.08} />)}
          </svg>
          <Bokeh seed="s06b" n={30} colors={[PAL.cyan, PAL.pink, PAL.yellow, PAL.lime, PAL.purple]} rMin={8} rMax={26} area={{ x: -400, y: -200, w: 2700, h: 1400 }} opacity={0.45} blur={4} />
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="subject">
        <FocusLayer zoom={zoom} focus={focus} carry={1} p={1}>
          <svg width={1920} height={1080} style={SVG}>
            <AskDefs />
            {/* the glass tube */}
            <polyline points={ROUTE.map((p) => `${p.x},${p.y}`).join(" ")} fill="none" stroke={rgba(PAL.cyan, 0.25)} strokeWidth={70} strokeLinejoin="round" strokeLinecap="round" filter="url(#ab-blur12)" />
            <polyline points={ROUTE.map((p) => `${p.x},${p.y}`).join(" ")} fill="none" stroke={rgba(PAL.sky, 0.55)} strokeWidth={50} strokeLinejoin="round" strokeLinecap="round" />
            <polyline points={ROUTE.map((p) => `${p.x},${p.y}`).join(" ")} fill="none" stroke={PAL.night} strokeWidth={38} strokeLinejoin="round" strokeLinecap="round" />
            <polyline points={ROUTE.map((p) => `${p.x},${p.y - 12}`).join(" ")} fill="none" stroke="#FFFFFF" strokeWidth={4} strokeLinejoin="round" opacity={0.35} />
            {/* energy dashes flowing along the line */}
            <polyline points={ROUTE.map((p) => `${p.x},${p.y}`).join(" ")} fill="none" stroke={PAL.cyan} strokeWidth={6} strokeDasharray="10 34" strokeDashoffset={-t * 3} strokeLinejoin="round" opacity={0.6} />
            {/* tube mouth */}
            <rect x={mouth.x - 52} y={mouth.y - 52} width={104} height={104} rx={26} fill={shade(PAL.violet, 0.2)} stroke={PAL.pink} strokeWidth={6} />
            <rect x={mouth.x - 34} y={mouth.y - 34} width={68} height={68} rx={18} fill={PAL.night} />
            {/* the Enter key under the mouth */}
            <g transform={`translate(${mouth.x} ${mouth.y + 130 + enterPress * 14})`}>
              <rect x={-90} y={-30} width={180} height={78} rx={20} fill={shade(PAL.yellow, 0.4)} />
              <rect x={-90} y={-42} width={180} height={72} rx={20} fill={mix(PAL.yellow, "#FFFFFF", enterPress * 0.4)} />
              <text x={0} y={6} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={32} fill={PAL.night}>enter ⏎</text>
            </g>
            {/* stations */}
            {STATIONS.map((s, i) => {
              const p = ROUTE[i + 1];
              const e = threePhaseEntry({ frame, fps, delay: L(W1.every) - 4 + i * 5, preset: "SNAPPY_POP", from: { x: 0, y: 30 } });
              if (e.opacity < 0.01) return null;
              const high = p.y < 700;
              const lit = i === 0 ? springAt(frame, fps, "SNAPPY_POP", arrive) : 0;
              return (
                <g key={i} opacity={e.opacity} transform={`translate(${p.x + e.x} ${p.y + e.y}) scale(${e.scale * (1 + 0.15 * lit)})`}>
                  <circle r={70} fill={rgba(s.c, 0.35 + 0.4 * lit)} filter="url(#ab-blur12)" />
                  <circle r={52} fill={shade(s.c, 0.2)} />
                  <circle r={46} fill={s.c} />
                  <circle r={46} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.6} />
                  <g transform="scale(1.05)"><Icon i={i} /></g>
                  <text x={0} y={high ? -84 : 100} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill={s.c} letterSpacing={1.5}>{s.name}</text>
                  <text x={0} y={high ? -118 : 134} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={20} fill={rgba(PAL.white, 0.6)} letterSpacing={3}>STEP {i + 1}</text>
                </g>
              );
            })}
            {/* the question: bubble, folding into a parcel */}
            {bubbleIn.opacity > 0.01 ? (
              <g transform={`translate(${parcel.x + bubbleIn.x * (1 - pFold)} ${parcel.y + bubbleIn.y * (1 - pFold)}) scale(${bubbleIn.scale * (frame >= dropLand ? sq.scaleX : 1)} ${bubbleIn.scale * (frame >= dropLand ? sq.scaleY : 1)})`} opacity={bubbleIn.opacity}>
                {/* trail when shooting */}
                {frame >= enterAt + 4 && shoot < 0.98 ? <rect x={-200} y={-20} width={200} height={40} rx={20} fill={PAL.yellow} opacity={0.5 * (1 - shoot)} filter="url(#ab-blur12)" /> : null}
                {pFold < 0.6 ? <rect x={-(230 - 196 * pFold)} y={-(40 + 2 * pFold)} width={2 * (230 - 196 * pFold)} height={2 * (40 + 2 * pFold)} rx={40 - 26 * pFold} fill={mix(PAL.pink, PAL.yellow, pFold)} opacity={Math.min(1, (0.6 - pFold) * 5)} /> : null}
                {pFold < 0.5 ? (
                  <text x={0} y={13} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={38} fill="#FFFFFF" opacity={1 - pFold * 2}>{QUESTION}</text>
                ) : (
                  <g opacity={(pFold - 0.5) * 2}>
                    <circle r={80} fill={PAL.yellow} opacity={0.4} filter="url(#ab-blur12)" />
                    {/* an isometric parcel: top, left and right faces, pink ribbon, a "?" tag */}
                    <polygon points="0,-44 40,-24 0,-4 -40,-24" fill={mix(PAL.yellow, "#FFFFFF", 0.35)} />
                    <polygon points="-40,-24 0,-4 0,42 -40,22" fill={PAL.yellow} />
                    <polygon points="0,-4 40,-24 40,22 0,42" fill={shade(PAL.yellow, 0.28)} />
                    <polyline points="-20,-34 20,-14 20,32" fill="none" stroke={PAL.pink} strokeWidth={8} strokeLinejoin="round" />
                    <polyline points="20,-34 -20,-14 -20,32" fill="none" stroke={PAL.magenta} strokeWidth={8} strokeLinejoin="round" />
                    <circle cx={0} cy={-26} r={9} fill={PAL.pink} />
                    <text x={0} y={-56} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill={PAL.yellow}>?</text>
                  </g>
                )}
              </g>
            ) : null}
          </svg>
          <ImpactBurst at={dropLand} x={mouth.x} y={mouth.y} color={PAL.pink} radius={180} flatten={0.6} particles={8} seed="s06drop" />
          <ImpactBurst at={enterAt + 4} x={mouth.x} y={mouth.y + 140} color={PAL.yellow} radius={260} flatten={0.35} particles={12} seed="s06enter" />
          <ImpactBurst at={arrive} x={ROUTE[1].x} y={ROUTE[1].y} color={PAL.cyan} radius={200} flatten={0.7} particles={10} seed="s06st1" />
          <Motes seed="s06m" n={46} color={PAL.sky} t={t} area={{ x: -400, y: 0, w: 2700, h: 1080 }} size={2.4} opacity={0.4} />
        </FocusLayer>
      </DepthLayer>
      {/* title (screen-locked, slides up and away once the line takes over) */}
      <AbsoluteFill style={{ pointerEvents: "none", transform: `translateY(${-springAt(frame, fps, "TACTILE_WEIGHT", L(W1.from) - 4) * 360}px)` }}>
        {TITLE.map((line, li) => (
          <div key={li} style={{ position: "absolute", left: 0, right: 0, top: li === 0 ? 120 : 230, display: "flex", justifyContent: "center", gap: 26, fontFamily: FONT, fontWeight: 900, fontSize: li === 0 ? 96 : 76, letterSpacing: 2 }}>
            {line.map((w, wi) => {
              const k = (li === 0 ? 0 : 3) + wi;
              const e = threePhaseEntry({ frame, fps, delay: L(W1.toSee) - 6 + k * 4, preset: "HEAVY_SLAM", from: { x: 0, y: li === 0 ? -40 : 40 } });
              const c = TITLE_C[k];
              return (
                <span key={wi} style={{ display: "inline-block", color: c, opacity: e.opacity, transform: `translate(${e.x}px, ${e.y}px) scale(${e.scale})`, textShadow: `0 5px 0 ${shade(c === PAL.white ? PAL.violet : c, 0.45)}, 0 10px 0 ${shade(PAL.violet, 0.5)}, 0 0 40px ${rgba(c === PAL.white ? PAL.cyan : c, 0.6)}` }}>
                  {w}
                </span>
              );
            })}
          </div>
        ))}
      </AbsoluteFill>
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        <Grade shadows={PAL.plum} highlights={PAL.cyan} strength={0.28} />
      </AbsoluteFill>
    </TactileStage>
  );
};
