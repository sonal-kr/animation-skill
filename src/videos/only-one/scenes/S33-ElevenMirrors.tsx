/**
 * S33 · Eleven Mirrors (global 19504–20336, offset 19504). The light's road, unrolled: the machine's whole light path
 * laid out straight in one long vacuum tunnel. The star blazes inside its collector (reflection 1), the cone folds to a
 * point, and the beam zigzags on through mirrors 2–11, ceiling, floor, ceiling…, the camera tracking beside it.
 * Every bounce flashes, throws a few sparks of lost light and leaves a warm glow in that mirror; the beam comes out
 * thinner and dimmer each time (0.7ⁿ). An instrument card counts it: LIGHT LEFT 100 → 70 → 49 → … → 2 %, BOUNCE n/11.
 * "Do the math": 0.7¹¹ ≈ 0.02. The thread that is left reaches the wafer on "chip". "That's why the star has to be so
 * bright": pull back to the whole road, a blazing star at one end, a thread at the other, and the star flares hotter.
 * "Most of it is lost before it ever touches silicon": every mirror's glow comes up in a cascade, ≈ 98 % lost; the
 * wafer's 2 % pulses on "silicon". Mirror 6 always looked different (a patterned face): on "Even the stencil…" it
 * gets a ring, the camera pushes onto it, zDive → S34.
 */
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, springAt, rand } from "../../../components/hybrid-kit";
import { Pill } from "../props/camera";
import { Grade, SVG, Flare, FONT } from "../props/cine";
import { ROAD, ROAD_PTS, I_AFTER, RoadMirror, RoadCollector, RoadTunnel, RoadFar, RoadWafer, LightMeter, Beam, LossGlow, VIOLET, HEAT, type Pt } from "../props/lightroad";
import { P9, W9 } from "../cues";

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const mixN = (a: number, b: number, k: number) => a + (b - a) * k;

/** beam timing (local frames): reflection 1 (collector) at C1; segment i runs S(i) → E(i) */
const C1 = 12;
const SEG0 = 16, SEG = 26, LAST_END = 330;
const segStart = (i: number) => SEG0 + SEG * i;
const segEnd = (i: number) => (i < 10 ? SEG0 + SEG * (i + 1) : LAST_END);
/** arrival frame at ROAD_PTS[k] (k = 1..10 mirrors 2–11, 11 = wafer) */
const arrive = (k: number) => segEnd(k - 1);

function head(L: number): Pt {
  if (L <= SEG0) return ROAD.IF;
  for (let i = 0; i <= 10; i++) {
    if (L < segEnd(i)) {
      const k = (L - segStart(i)) / (segEnd(i) - segStart(i));
      const a = ROAD_PTS[i], b = ROAD_PTS[i + 1];
      return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k };
    }
  }
  return ROAD.wafer;
}
/** reflections so far (collector = 1, mirror n = n) */
const bounces = (L: number) => {
  if (L < C1) return 0;
  let n = 1;
  for (let k = 1; k <= 10; k++) if (L >= arrive(k)) n = k + 1;
  return n;
};

export const S33ElevenMirrors: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P9.S33.offset;
  const L = (g: number) => g - o;
  const t = frame;

  // ── camera ──
  const track = Math.max(1100, Math.min(6250, head(frame - 6).x + 150));
  const pull = springAt(frame, fps, "TACTILE_WEIGHT", L(W9.chip) + 8);
  const push = springAt(frame, fps, "TACTILE_WEIGHT", L(W9.siliconEnd) - 34);
  const WIDE = 0.272;
  let zoom = mixN(0.8, WIDE, pull);
  let camX = mixN(track, 3330, pull);
  let camY = 545;
  zoom = mixN(zoom, 0.95, push);
  camX = mixN(camX, ROAD.mirrors[ROAD.maskIdx].x, push);
  camY = mixN(camY, ROAD.mirrors[ROAD.maskIdx].y, push);
  const scr = (p: Pt): Pt => ({ x: (p.x - camX) * zoom + 960, y: (p.y - camY) * zoom + 540 });
  const world = `translate(960 540) scale(${zoom}) translate(${-camX} ${-camY})`;

  // ── light ──
  const n = bounces(frame);
  const strobe = 0.85 + 0.15 * Math.sin(t * 1.3);
  const cone = springAt(frame, fps, "SNAPPY_POP", 2);
  const boost = springAt(frame, fps, "HEAVY_SLAM", L(W9.star) - 6) * 0.6 + springAt(frame, fps, "HEAVY_SLAM", L(W9.bright) - 6) * 0.6;
  const lostAt = L(W9.most) - 4;
  const heatOf = (k: number, arrivedAt: number) => (frame < arrivedAt ? 0 : 0.35 + 0.65 * clamp01((frame - lostAt - k * 5) / 12));
  const flashOf = (arrivedAt: number) => (frame >= arrivedAt ? Math.exp(-(frame - arrivedAt) / 8) : 0);
  const maskHi = springAt(frame, fps, "SNAPPY_POP", L(W9.even2) - 26);
  const waferHit = frame >= LAST_END ? 1 : 0;
  const siliconPulse = frame >= L(W9.silicon) - 4 ? Math.exp(-(frame - L(W9.silicon) + 4) / 14) : 0;

  // sparks of lost light at each bounce
  const sparks = (at: Pt, arrivedAt: number, key: string) => {
    const s = frame - arrivedAt;
    if (s < 0 || s > 34) return null;
    return Array.from({ length: 9 }, (_, i) => {
      const a = rand(`${key}a${i}`, 0, Math.PI * 2);
      const v = rand(`${key}v${i}`, 6, 14);
      const d = v * s * (1 - s / 80);
      return <circle key={`${key}${i}`} cx={at.x + Math.cos(a) * d} cy={at.y + Math.sin(a) * d} r={rand(`${key}r${i}`, 4, 9) * (1 - s / 34)} fill={i % 3 ? VIOLET : HEAT} opacity={1 - s / 34} />;
    });
  };

  const hd = head(frame);
  const meterP = springAt(frame, fps, "SNAPPY_POP", 10);
  const lastPulse = frame >= arrive(10) ? Math.exp(-(frame - arrive(10)) / 12) : 0;
  const waferS = scr(ROAD.wafer);
  const colS = scr({ x: ROAD.collector.x + 60, y: ROAD.ceil });
  const m11S = scr({ x: ROAD.mirrors[9].x + 60, y: ROAD.ceil });
  const lostP = springAt(frame, fps, "SNAPPY_POP", L(W9.lost) - 8) * (1 - push);
  const twoP = springAt(frame, fps, "SNAPPY_POP", L(W9.makes) - 6) * (1 - push);
  const starS = scr(ROAD.star);

  return (
    <TactileStage mode="voidNight" baseColor="#0A0820" palette={{ shadow: "#05040F", accents: [VIOLET, HEAT, "#FFFFFF"] }} vignette={0.45} grain={0.05}>
      {/* far frames: half parallax */}
      <DepthLayer depth="background">
        <svg width={1920} height={1080} style={SVG}>
          <g transform={`translate(960 540) scale(${zoom * 0.9}) translate(${-camX * 0.55 - 400} ${-camY})`}>
            <RoadFar x0={-2000} x1={9000} />
          </g>
        </svg>
      </DepthLayer>
      <DepthLayer depth="subject">
        <svg width={1920} height={1080} style={SVG}>
          <g transform={world}>
            <RoadTunnel x0={-2600} x1={9800} t={t} />
            {/* the star in its collector */}
            <circle cx={ROAD.star.x} cy={ROAD.star.y} r={(220 + 160 * boost) * strobe} fill={VIOLET} opacity={0.22 + 0.15 * boost} style={{ filter: "blur(30px)", mixBlendMode: "screen" }} />
            <path d={`M ${ROAD.collector.x + 150} ${ROAD.star.y - 300} L ${ROAD.IF.x} ${ROAD.IF.y} L ${ROAD.collector.x + 150} ${ROAD.star.y + 300} Z`} fill={VIOLET} opacity={0.3 * cone * strobe} style={{ mixBlendMode: "screen", filter: "blur(6px)" }} />
            <RoadCollector flash={flashOf(C1)} heat={heatOf(0, C1)} t={t} tagO={clamp01((frame - 4) / 12)} />
            <circle cx={ROAD.star.x} cy={ROAD.star.y} r={60 + 20 * boost} fill="#D9A8FF" style={{ filter: "blur(10px)" }} />
            <circle cx={ROAD.star.x} cy={ROAD.star.y} r={30 + 10 * boost} fill="#FFFFFF" />
            {/* the beam, segment by segment, thinner after each bounce */}
            {ROAD_PTS.slice(0, -1).map((a, i) => {
              const b = ROAD_PTS[i + 1];
              const rev = (frame - segStart(i)) / (segEnd(i) - segStart(i));
              return <Beam key={i} a={a} b={b} I={I_AFTER(i + 1)} reveal={rev} id={`s33b${i}`} minW={9} o={0.4 + 0.6 * Math.max(0.35, Math.pow(I_AFTER(i + 1), 0.5))} />;
            })}
            {/* mirrors 2–11 */}
            {ROAD.mirrors.map((m, k) => {
              const prev = ROAD_PTS[k], next = ROAD_PTS[k + 2];
              const at = arrive(k + 1);
              return (
                <RoadMirror
                  key={k}
                  prev={prev}
                  at={m}
                  next={next}
                  n={k + 2}
                  flash={flashOf(at)}
                  heat={heatOf(k + 1, at)}
                  tagO={clamp01((frame - at + 34) / 12)}
                  mask={k === ROAD.maskIdx}
                  hi={k === ROAD.maskIdx ? maskHi : 0}
                  t={t}
                  id={`s33m${k}`}
                />
              );
            })}
            {/* the lost light, big enough to read in the wide shot */}
            {[ROAD.collector, ...ROAD.mirrors].map((m, k) => (
              <LossGlow key={k} x={k === 0 ? m.x + 40 : m.x} y={m.y} rx={260} ry={200} p={clamp01((frame - lostAt - k * 5) / 14) * 0.9 * (1 - push)} id={`s33h${k}`} t={t + k * 9} normal />
            ))}
            <RoadWafer at={ROAD.wafer} hit={waferHit * (1 + 2 * siliconPulse)} t={t} />
            {/* lost light: sparks at each bounce */}
            {ROAD.mirrors.map((m, k) => <g key={k} style={{ mixBlendMode: "screen" }}>{sparks(m, arrive(k + 1), `sp${k}`)}</g>)}
            {/* the beam's head */}
            {frame > SEG0 && frame < LAST_END + 6 ? <circle cx={hd.x} cy={hd.y} r={24} fill="#FFFFFF" opacity={0.85} style={{ filter: "blur(6px)" }} /> : null}
          </g>
        </svg>
        {boost > 0.05 ? <Flare x={starS.x} y={starS.y} color={VIOLET} size={0.8 + 1.4 * boost} streak={500 + 400 * boost} opacity={Math.min(1, boost)} ghosts={false} line={false} /> : null}
      </DepthLayer>
      {/* foreground struts rushing past (1.5× parallax) */}
      <DepthLayer depth="foreground">
        <svg width={1920} height={1080} style={SVG}>
          <g transform={`translate(960 540) scale(${zoom * 1.25}) translate(${-camX * 1.5} ${-camY})`} opacity={0.6 * (1 - pull)}>
            {Array.from({ length: 9 }, (_, i) => {
              const x = 2400 + i * 1500;
              return <rect key={i} x={x} y={-1400} width={120} height={3400} rx={50} fill="#05040E" style={{ filter: "blur(10px)" }} />;
            })}
          </g>
        </svg>
        {/* the instrument card */}
        <div style={{ position: "absolute", left: 0, top: 0, transform: "scale(0.82)", transformOrigin: "0 0" }}>
          <LightMeter x={60} y={50} value={I_AFTER(n)} bounce={n} p={meterP * (1 + 0.1 * lastPulse)} alarm={clamp01((n - 8) / 3)} />
        </div>
        <Pill frame={frame} fps={fps} at={L(W9.math) - 10} out={L(W9.most) - 10} x={60} y={292} anchor="left" color="#E9DEFF" bg="rgba(12,8,36,0.86)" size={40} mono>
          0.7 × 0.7 × … 11 times ≈ 0.02
        </Pill>
        {/* ≈ 98 % lost, over the mirrors */}
        {lostP > 0.01 ? (
          <svg width={1920} height={1080} style={SVG} opacity={Math.min(1, lostP)}>
            <path d={`M ${colS.x} ${colS.y - 40} V ${colS.y - 70} H ${m11S.x} V ${colS.y - 40}`} fill="none" stroke="#FFB27A" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
            <text x={(colS.x + m11S.x) / 2} y={colS.y - 96} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={64 * Math.min(1.08, lostP)} fill="#FFB27A">≈ 98 % lost along the way</text>
          </svg>
        ) : null}
        {twoP > 0.01 ? (
          <div style={{ position: "absolute", left: Math.min(1590, waferS.x), top: waferS.y + 90 * Math.max(zoom, 0.6), transform: `translate(-50%, 0) scale(${Math.min(1.08, twoP)})`, opacity: Math.min(1, twoP), fontFamily: FONT, fontWeight: 900, fontSize: 46, color: "#E9C4FF", background: "rgba(40,16,90,0.85)", border: "3px solid rgba(233,196,255,0.5)", borderRadius: 999, padding: "8px 26px", whiteSpace: "nowrap" }}>
            ≈ 2 % reaches the chip
          </div>
        ) : null}
        <Grade shadows="#05040F" highlights="#C9A8FF" strength={0.22} />
      </DepthLayer>
    </TactileStage>
  );
};
