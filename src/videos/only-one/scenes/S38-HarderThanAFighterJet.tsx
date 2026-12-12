/**
 * S38 · Harder Than a Fighter Jet (global 22320–22960, offset 22320) — the zDive opens inside the machine: the wafer
 * stage on its granite bed, a dark hall, cyan strip lights, a red interferometer beam measuring it, a ruler along the
 * bed. "parts of the machine": the stage is outlined (carries the wafer). "accelerate": it launches, a hard stroke,
 * and stops; its g-meter slams up. "harder than a fighter jet": the frame splits; above, a fighter jet pulls up hard
 * through a dusk sky (vapour cone, its needle at ≈ 9 g); below, the stage strokes again and its needle swings past
 * the jet's mark. "then stop dead": the split closes; the stage halts on its mark in a single frame (STOP). "again
 * and again": stroke, stop, stroke, stop. "without shaking anything by more than a few atoms": a coin is stood on its
 * edge on the wafer and the camera rides with the stage: the hall streaks past, the coin never wobbles; a vibration
 * card: a normal machine's trace jagged, this stage's flat (< a few atoms). Whip (camera rises) to S39.
 */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, springAt, springTrack } from "../../../components/hybrid-kit";
import { Pill } from "../props/camera";
import { Grade, SVG, FONT } from "../props/cine";
import { CYAN, AMBER, GMeter, FighterJet, StageBlock, ScopeCard, strokePos, strokeSpeed } from "../props/precision";
import { P10, W10 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const GY = 760; // granite top (stage world)
const X0 = 360, X1 = 1560;
const A = 0.2, B = 0.035;

type Stroke = { s: number; e: number; dir: 1 | -1 };
function strokes(L: (g: number) => number): Stroke[] {
  const list: Stroke[] = [
    { s: L(W10.accelerate), e: L(W10.accelerate) + 38, dir: 1 },
    { s: L(W10.harder) + 16, e: L(W10.harder) + 64, dir: -1 },
    { s: L(W10.dead) - 48, e: L(W10.dead), dir: 1 },
    { s: L(W10.again) - 22, e: L(W10.again) + 10, dir: -1 },
    { s: L(W10.again) + 18, e: L(W10.again) + 50, dir: 1 },
    { s: L(W10.again) + 58, e: L(W10.again) + 90, dir: -1 },
  ];
  let s = L(W10.again) + 98, dir: 1 | -1 = 1;
  while (s < 700) {
    list.push({ s, e: s + 30, dir });
    s += 34;
    dir = dir === 1 ? -1 : 1;
  }
  return list;
}
/** stage x, speed (signed, 0..1 of cruise) and g at a frame */
function stageAt(f: number, list: Stroke[]) {
  let x = X0;
  for (const st of list) {
    const from = st.dir === 1 ? X0 : X1, to = st.dir === 1 ? X1 : X0;
    if (f < st.s) break;
    if (f <= st.e) {
      const u = (f - st.s) / (st.e - st.s);
      const sp = strokeSpeed(u, A, B);
      const g = u < A ? 15 : u > 1 - B ? 15 : 0.6;
      return { x: from + (to - from) * strokePos(u, A, B), v: sp * st.dir, g, moving: true };
    }
    x = to;
  }
  return { x, v: 0, g: 0, moving: false };
}

/** stage world: the hall + granite bed + ruler + interferometer box (the camera moves over it) */
const StageHall: React.FC<{ t: number }> = ({ t }) => (
  <svg width={1920} height={1080} style={SVG}>
    <defs>
      <linearGradient id="s38-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#0C0E16" />
        <stop offset="1" stopColor="#1C2030" />
      </linearGradient>
      <linearGradient id="s38-gran" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3A3E4C" />
        <stop offset="0.05" stopColor="#24262F" />
        <stop offset="1" stopColor="#101116" />
      </linearGradient>
    </defs>
    <rect x={-1400} y={-600} width={4700} height={GY + 600} fill="url(#s38-wall)" />
    {Array.from({ length: 30 }, (_, i) => <rect key={i} x={-1400 + i * 160} y={180} width={150} height={420} rx={8} fill="#141724" stroke="#20253A" strokeWidth={3} />)}
    {[230, 520].map((y, k) => <rect key={k} x={-1400} y={y} width={4700} height={5} rx={2} fill={CYAN} opacity={0.3} />)}
    {/* granite bed */}
    <rect x={-1400} y={GY} width={4700} height={500} fill="url(#s38-gran)" />
    {Array.from({ length: 160 }, (_, i) => <circle key={i} cx={-1400 + ((i * 337) % 4700)} cy={GY + 30 + ((i * 131) % 260)} r={1.5 + (i % 3)} fill="#5A5E70" opacity={0.35} />)}
    <rect x={-1400} y={GY} width={4700} height={4} fill="#8A90A8" opacity={0.7} />
    {/* magnet track */}
    <rect x={X0 - 260} y={GY - 10} width={X1 - X0 + 520} height={10} rx={4} fill="#1A1C28" />
    {Array.from({ length: 40 }, (_, i) => <rect key={i} x={X0 - 250 + i * 44} y={GY - 8} width={30} height={6} rx={2} fill={CYAN} opacity={0.18 + 0.12 * Math.sin(t / 5 + i)} />)}
    {/* ruler on the bed's front edge */}
    <rect x={-1400} y={GY + 20} width={4700} height={46} fill="#0E1018" opacity={0.8} />
    {Array.from({ length: 118 }, (_, i) => {
      const x = -1400 + i * 40;
      return <rect key={i} x={x} y={GY + 20} width={3} height={i % 5 === 0 ? 30 : 16} fill={i % 5 === 0 ? CYAN : "#5A7090"} opacity={0.8} />;
    })}
    {/* start + stop marks */}
    {[X0, X1].map((x, k) => (
      <g key={k}>
        <rect x={x - 3} y={GY - 4} width={6} height={90} fill={AMBER} opacity={0.85} />
        <polygon points={`${x - 14},${GY + 86} ${x + 14},${GY + 86} ${x},${GY + 66}`} fill={AMBER} />
      </g>
    ))}
    {/* the interferometer at the end wall */}
    <rect x={1880} y={GY - 160} width={90} height={150} rx={10} fill="#2A2E40" />
    <circle cx={1880} cy={GY - 80} r={10} fill="#FF4A5A" />
  </svg>
);

/** jet world: a dusk sky with low hills */
const JetSky: React.FC<{ t: number }> = ({ t }) => (
  <svg width={1920} height={1080} style={SVG}>
    <defs>
      <linearGradient id="s38-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#1A1440" />
        <stop offset="0.45" stopColor="#6A3AA8" />
        <stop offset="0.8" stopColor="#FF8A5A" />
        <stop offset="1" stopColor="#FFC27A" />
      </linearGradient>
    </defs>
    <rect x={-200} y={0} width={2400} height={1080} fill="url(#s38-sky)" />
    <circle cx={1500} cy={640} r={90} fill="#FFE2A8" opacity={0.9} />
    <circle cx={1500} cy={640} r={200} fill="#FFB27A" opacity={0.25} style={{ filter: "blur(20px)" }} />
    {[[200, 360, 520], [900, 300, 380], [1400, 440, 600], [300, 520, 300]].map(([x, y, w], i) => (
      <ellipse key={i} cx={(x + t * (0.6 + i * 0.2)) % 2300 - 200} cy={y} rx={w} ry={26} fill="#FFD0B0" opacity={0.18} />
    ))}
    <path d="M -200 700 L 100 640 L 380 680 L 700 610 L 1000 670 L 1300 620 L 1650 680 L 2000 630 L 2200 660 L 2200 1080 L -200 1080 Z" fill="#3A2250" />
    <path d="M -200 740 L 300 700 L 800 730 L 1200 700 L 1700 735 L 2200 710 L 2200 1080 L -200 1080 Z" fill="#24163A" />
  </svg>
);

export const S38HarderThanAFighterJet: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P10.S38.offset;
  const L = (g: number) => g - o;
  const list = strokes(L);
  const st = stageAt(frame, list);
  let g3 = 0;
  let peak = 0;
  for (let k = 0; k < 90; k++) {
    const gk = stageAt(frame - k, list).g;
    if (k < 30) g3 = Math.max(g3, gk * Math.exp(-k / 14));
    peak = Math.max(peak, gk);
  }

  // ── split screen: the jet above, the stage below ──
  const split = springAt(frame, fps, "TACTILE_WEIGHT", L(W10.harder) - 22) - springAt(frame, fps, "TACTILE_WEIGHT", L(W10.jetEnd) + 8);
  const sp = Math.max(0, Math.min(1, split));

  // ── camera over the stage world ──
  const track = springAt(frame, fps, "TACTILE_WEIGHT", L(W10.without) - 10);
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 1.45, fy: 640 } },
    { frame: L(W10.accelerate) - 8, value: { z: 1.0, fy: 560 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W10.without) - 10, value: { z: 1.75, fy: 620 }, preset: "TACTILE_WEIGHT" },
  ]);
  const fxFree = cam.z > 1.2 && frame < L(W10.accelerate) ? X0 + 160 : 960;
  const fx = fxFree + (st.x - fxFree) * track;
  const fxPre = frame < L(W10.accelerate) + 30 ? interpolate(frame, [L(W10.accelerate) - 8, L(W10.accelerate) + 30], [X0 + 160, 960], clamp) : 960;
  const focusX = track > 0.001 ? fx : fxPre;
  const z = cam.z;
  const kick = st.moving ? 0 : (() => {
    const last = list.filter((s) => s.e <= frame).pop();
    if (!last) return 0;
    const d = frame - last.e;
    return d < 12 ? Math.sin(d * 2.4) * 5 * Math.exp(-d / 4) * (last.e === L(W10.dead) ? 2 : 1) : 0;
  })();
  const stageWorld = { transform: `translate(${960 - focusX * z}px, ${560 - cam.fy * z + 20 * sp + kick * (1 - track)}px) scale(${z})`, transformOrigin: "0 0" } as const;

  // ── beats ──
  const hi = springAt(frame, fps, "SNAPPY_POP", L(W10.parts) - 6) * interpolate(frame, [L(W10.accelerate) - 4, L(W10.accelerate) + 10], [1, 0], clamp);
  const dialP = springAt(frame, fps, "SNAPPY_POP", L(W10.accelerate) - 10);
  const jetU = interpolate(frame, [L(W10.harder) - 4, L(W10.jetEnd) + 30], [0, 1], clamp);
  const jx = -300 + 2600 * jetU, jy = 640 - 520 * jetU * jetU;
  const jrot = (Math.atan2(-1040 * jetU, 2600) * 180) / Math.PI;
  const jetG = 9 * interpolate(jetU, [0, 0.3], [0, 1], clamp);
  const vapor = interpolate(jetU, [0.2, 0.35, 0.75, 0.9], [0, 0.85, 0.85, 0], clamp);
  const stopP = springAt(frame, fps, "HEAVY_SLAM", L(W10.dead) - 2) * interpolate(frame, [L(W10.deadEnd) + 10, L(W10.again) + 10], [1, 0], clamp);
  const coin = springAt(frame, fps, "SNAPPY_POP", L(W10.without) - 24);
  const vibeP = springAt(frame, fps, "SNAPPY_POP", L(W10.shaking) - 6);
  const badgeP = springAt(frame, fps, "SNAPPY_POP", L(W10.few) - 6);
  const beamY = GY - 80;

  return (
    <TactileStage mode="voidNight" baseColor="#0E1018" palette={{ shadow: "#05060A", accents: [CYAN, AMBER, "#FF4A5A"] }} vignette={0.42} grain={0.05}>
      <DepthLayer depth="subject">
        {/* the stage lane (bottom when split) */}
        <AbsoluteFill style={{ clipPath: `inset(${540 * sp}px 0 0 0)` }}>
          <AbsoluteFill style={stageWorld}>
            <StageHall t={frame} />
            <svg width={1920} height={1080} style={SVG}>
              {/* the interferometer beam: always on the stage's mirror */}
              <line x1={st.x + 176} y1={beamY} x2={1880} y2={beamY} stroke="#FF4A5A" strokeWidth={3} opacity={0.8} />
              <line x1={st.x + 176} y1={beamY} x2={1880} y2={beamY} stroke="#FF4A5A" strokeWidth={12} opacity={0.18} style={{ filter: "blur(3px)" }} />
              <StageBlock x={st.x} y={GY - 10} t={frame} hi={hi} coin={coin} streak={st.v} id="s38" />
              {/* the stop flash on every halt */}
              {list.map((s, k) => {
                const d = frame - s.e;
                if (d < 0 || d > 12) return null;
                const x = s.dir === 1 ? X1 + 180 : X0 - 180;
                return <rect key={k} x={x - 8} y={GY - 150} width={16} height={150} rx={8} fill={CYAN} opacity={0.8 * (1 - d / 12)} style={{ filter: "blur(2px)" }} />;
              })}
            </svg>
          </AbsoluteFill>
        </AbsoluteFill>
        {/* the jet lane (top, slides in from above) */}
        {sp > 0.02 ? (
          <AbsoluteFill style={{ clipPath: `inset(0 0 ${1080 - 540 * sp}px 0)` }}>
            <AbsoluteFill style={{ transform: `translateY(${-160 - 540 * (1 - sp)}px)` }}>
              <JetSky t={frame} />
              <svg width={1920} height={1080} style={SVG}>
                {jetU > 0 && jetU < 1 ? <FighterJet x={jx} y={jy} s={0.9} rot={jrot} burn={1} vapor={vapor} t={frame} id="s38j" /> : null}
                {jetU > 0.05 ? (
                  <path d={`M ${-300} 640 Q ${(-300 + jx) / 2} ${640 - 120 * jetU} ${jx - 200} ${jy + 40}`} fill="none" stroke="#FFFFFF" strokeOpacity={0.25} strokeWidth={6} />
                ) : null}
              </svg>
            </AbsoluteFill>
            <GMeter x={250} y={420} r={120} g={jetG} label="FIGHTER JET" color={AMBER} p={sp} mark={false} readout="≈ 9 g" />
          </AbsoluteFill>
        ) : null}
        {sp > 0.02 ? <div style={{ position: "absolute", left: 0, top: 540 * sp - 3, width: 1920, height: 6, background: CYAN, boxShadow: `0 0 18px ${CYAN}`, opacity: sp }} /> : null}
      </DepthLayer>
      <DepthLayer depth="foreground">
        <GMeter x={1690} y={sp > 0.5 ? 960 : 960} r={120} g={g3} peak={peak} label="STAGE" color={CYAN} p={dialP * (1 - 0.8 * track)} />
        <Pill frame={frame} fps={fps} at={L(W10.parts) - 4} out={L(W10.accelerate) - 4} x={760} y={430} color="#BFF4FF" bg="rgba(6,20,34,0.88)" size={46}>
          the stage · it carries the wafer
        </Pill>
        {stopP > 0.01 ? (
          <svg width={1920} height={1080} style={SVG}>
            <g transform={`translate(1560 300) rotate(-6) scale(${Math.min(1.1, stopP)})`} opacity={Math.min(1, stopP * 2)}>
              <rect x={-170} y={-62} width={340} height={124} rx={20} fill="rgba(30,18,6,0.9)" stroke={AMBER} strokeWidth={8} />
              <text x={0} y={30} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={84} letterSpacing={6} fill={AMBER}>STOP</text>
            </g>
          </svg>
        ) : null}
        <ScopeCard x={70} y={70} w={620} title="SHAKE" labels={["a normal machine", "this stage"]} colors={["#FF8A6A", CYAN]} t={frame} p={vibeP} mode="vibe" amp={1} badge="< a few atoms" badgeP={badgeP} />
        <Grade shadows="#05060A" highlights="#D9E6FF" strength={0.18} />
      </DepthLayer>
    </TactileStage>
  );
};
