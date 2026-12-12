/**
 * S34 · The Stencil Is a Mirror (global 20306–21245, offset 20306) — Part 9's last scene. The zDive lands on mirror 6
 * up close: the mask, a square plate on its carrier in the reticle stage, seen from a high three-quarter angle.
 * "Even the stencil is a mirror": a sheen sweeps its face. "Light can't shine through it": a beam drops onto it from
 * above and nothing comes out underneath (✕). "so the chip pattern is printed on a reflective plate": the same chip
 * pattern as Part 2's stencil appears on the mirror face as dark absorber, row by row; a second sheen. "and the light
 * bounces off it toward the wafer": a beam comes in at a slant and leaves striped with the pattern; the camera pulls
 * wide (plate · fold mirror · wafer) and the design rides the beam as a glowing slide, shrinking, over the fold mirror
 * (the last 5 mirrors) down to the wafer. "But a perfect beam is useless if it lands in the wrong place": the camera
 * cranes in over one die; the layer underneath (cyan pads) waits, the dashed outline shows where the lines belong,
 * the violet print sits half a pitch off, missing every pad: ✕. Part 10 ("And the target isn't sitting still.")
 * continues from here.
 */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, springAt, rgba } from "../../../components/hybrid-kit";
import { Pill } from "../props/camera";
import { Grade, SVG, Bokeh, Flare } from "../props/cine";
import { Nope } from "../props/absorb";
import { PATTERN, GATES } from "../props/litho";
import { MaskTop, platePt, RoadMirror, Beam, LossGlow, VIOLET, type Pt } from "../props/lightroad";
import { P9, W9 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const mixN = (a: number, b: number, k: number) => a + (b - a) * k;

/** world points (= screen at the opening camera) */
const C = platePt(500, 500);
const TOP = { x: C.x, y: -160 };
const SLANT = { x: -260, y: 20 };
const F = { x: 2300, y: 170 };
const W = { x: 3150, y: 960 };
const WAFER_R = 430;
const DIE = 160;
/** the print lands half a pitch off (pattern units) */
const OFF = { x: 62, y: 44 };

const along = (pts: Pt[], k: number): Pt => {
  const segs = pts.slice(1).map((b, i) => Math.hypot(b.x - pts[i].x, b.y - pts[i].y));
  const tot = segs.reduce((a, b) => a + b, 0);
  let d = Math.max(0, Math.min(1, k)) * tot;
  for (let i = 0; i < segs.length; i++) {
    if (d <= segs[i]) {
      const r = d / segs[i];
      return { x: pts[i].x + (pts[i + 1].x - pts[i].x) * r, y: pts[i].y + (pts[i + 1].y - pts[i].y) * r };
    }
    d -= segs[i];
  }
  return pts[pts.length - 1];
};

/** a beam striped by the chip pattern's lines (dark gaps along it) */
const StripedBeam: React.FC<{ a: Pt; b: Pt; reveal: number; w: number; id: string }> = ({ a, b, reveal, w, id }) => {
  const r = Math.max(0, Math.min(1, reveal));
  if (r <= 0) return null;
  const e = { x: a.x + (b.x - a.x) * r, y: a.y + (b.y - a.y) * r };
  const l = Math.hypot(b.x - a.x, b.y - a.y) || 1;
  const nx = -(b.y - a.y) / l, ny = (b.x - a.x) / l;
  return (
    <g>
      <Beam a={a} b={b} I={0.7} reveal={r} id={id} minW={w} />
      {GATES.map((g, i) => {
        const off = ((g - 500) / 1000) * w * 1.4;
        return <line key={i} x1={a.x + nx * off} y1={a.y + ny * off} x2={e.x + nx * off} y2={e.y + ny * off} stroke="#1A1040" strokeWidth={w * 0.07} strokeOpacity={0.55} strokeLinecap="round" />;
      })}
    </g>
  );
};

export const S34TheStencilIsAMirror: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P9.S34.offset;
  const L = (g: number) => g - o;
  const t = frame + 600;

  // ── camera: plate → wide (plate · fold · wafer) → crane in over one die ──
  const a = springAt(frame, fps, "TACTILE_WEIGHT", L(W9.toward) - 30);
  const b = springAt(frame, fps, "TACTILE_WEIGHT", L(W9.but) - 16);
  const arrive = 1 - springAt(frame, fps, "TACTILE_WEIGHT", 0);
  const zoom = (1 + 0.25 * arrive) * Math.pow(0.55, a) * Math.pow(3.0 / 0.55, b);
  const camX = mixN(mixN(960, 1880, a), W.x, b);
  const camY = mixN(mixN(560, 560, a), W.y, b);
  const world = { transform: `translate(960px, 540px) scale(${zoom}) translate(${-camX}px, ${-camY}px)`, transformOrigin: "0 0" } as const;
  const crane = b;
  const vs = mixN(0.32, 0.8, crane);
  const wp = (u: number, v: number): Pt => ({ x: W.x + u, y: W.y + v * vs });

  // ── beats ──
  const sheen1 = interpolate(frame, [L(W9.stencil) - 10, L(W9.mirror) + 10], [0, 1], clamp);
  const sheen2 = interpolate(frame, [L(W9.reflective) - 10, L(W9.plate) + 24], [0, 1], clamp);
  const sheen = sheen2 > 0 ? sheen2 : sheen1;
  const down = springAt(frame, fps, "HEAVY_SLAM", L(W9.light2) - 10);
  const downO = interpolate(frame, [L(W9.so2) - 6, L(W9.so2) + 18], [1, 0], clamp);
  const downHit = Math.max(0, down - 0.9) * 10;
  const nope = springAt(frame, fps, "SNAPPY_POP", L(W9.through) - 6) * interpolate(frame, [L(W9.so2), L(W9.so2) + 16], [1, 0], clamp);
  const print = interpolate(frame, [L(W9.chip2) - 8, L(W9.plate)], [0, 1], clamp);
  const slantIn = springAt(frame, fps, "HEAVY_SLAM", L(W9.light3) - 14);
  const outRev = springAt(frame, fps, "TACTILE_WEIGHT", L(W9.bounces) - 6);
  const foldRev = springAt(frame, fps, "TACTILE_WEIGHT", L(W9.toward) + 4);
  const ride = interpolate(frame, [L(W9.carrying) - 18, L(W9.designEnd) - 6], [0, 1], { ...clamp, easing: (x) => x * x * (3 - 2 * x) });
  const slideP = springAt(frame, fps, "SNAPPY_POP", L(W9.carrying) - 22);
  const landed = frame >= L(W9.designEnd) - 6;
  const landK = springAt(frame, fps, "HEAVY_SLAM", L(W9.designEnd) - 6);
  const target = springAt(frame, fps, "SNAPPY_POP", L(W9.perfect) + 6);
  const padsHi = springAt(frame, fps, "SNAPPY_POP", L(W9.useless) - 4);
  const xHit = L(W9.wrong) - 4;
  const xP = springAt(frame, fps, "HEAVY_SLAM", xHit);
  const shake = frame >= xHit && frame < xHit + 16 ? Math.sin((frame - xHit) * 2.6) * 9 * Math.exp(-(frame - xHit) / 5) : 0;
  const beamFade = interpolate(frame, [L(W9.but), L(W9.but) + 40], [1, 0.35], clamp);

  const slidePos = along([C, F, W], ride);
  const slideS = mixN(1, 0.35, ride) * Math.min(1.08, slideP) * (landed ? 1 - landK : 1);

  // dies on the wafer plane (u, v)
  const dies: { u: number; v: number }[] = [];
  for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) {
    const u = i * DIE, v = j * DIE;
    if (Math.hypot(Math.abs(u) + DIE / 2, Math.abs(v) + DIE / 2) < WAFER_R - 10) dies.push({ u, v });
  }
  const dieMatrix = (u: number, v: number, dx = 0, dy = 0) => {
    const s = DIE / 1000;
    const p = wp(u - DIE / 2 + dx * s, v - DIE / 2 + dy * s);
    return `matrix(${s} 0 0 ${s * vs} ${p.x} ${p.y})`;
  };
  const PADS = PATTERN.slice(0, 3).concat(PATTERN.slice(10, 17));

  return (
    <TactileStage mode="voidNight" baseColor="#100C2A" palette={{ shadow: "#05040F", accents: [VIOLET, "#5BE0FF", "#FFE36A"] }} vignette={0.42} grain={0.05}>
      {/* the reticle stage around us: dark steel, soft violet out-of-focus light */}
      <DepthLayer depth="background">
        <AbsoluteFill style={{ background: "radial-gradient(ellipse at 40% 45%, #2A2260 0%, #120E2C 55%, #07061A 100%)" }} />
        <Bokeh seed="s34bg" n={14} colors={[VIOLET, "#5BE0FF", "#FFFFFF"]} rMin={30} rMax={90} opacity={0.25} blur={14} drift={frame * 0.2} />
      </DepthLayer>
      <DepthLayer depth="subject">
        <AbsoluteFill style={{ transform: `translateY(${shake}px)` }}>
          <AbsoluteFill style={world}>
            {/* structural beams of the stage (behind) */}
            <svg width={1920} height={1080} style={SVG}>
              <rect x={-1200} y={980} width={6400} height={900} fill="#0C0A22" />
              <rect x={-1200} y={960} width={6400} height={20} fill="#3A3270" opacity={0.6} />
              {[200, 1500, 2700, 3900].map((x, i) => <rect key={i} x={x} y={-1400} width={90} height={2400} rx={30} fill="#0E0C26" opacity={0.8} />)}
            </svg>
            <MaskTop print={print} sheen={sheen} t={t} glow={downHit * downO + 0.6 * slantIn * (1 - b)} />
            <svg width={1920} height={1080} style={SVG}>
              {/* light can't shine through: from above, nothing below */}
              <g opacity={downO}>
                <Beam a={TOP} b={C} I={0.8} reveal={down} id="s34down" />
                <LossGlow x={C.x} y={C.y} rx={260} ry={110} p={downHit} id="s34dg" t={frame} />
              </g>
              {nope > 0.01 ? (
                <g opacity={Math.min(1, nope)}>
                  <line x1={C.x} y1={930} x2={C.x} y2={1060} stroke={VIOLET} strokeWidth={8} strokeDasharray="16 14" strokeLinecap="round" opacity={0.7} />
                  <Nope x={C.x} y={1000} p={nope} text="no way through" size={60} />
                </g>
              ) : null}
              {/* the slanted beam in, the patterned beam out, the fold, the wafer */}
              <g opacity={beamFade}>
                <Beam a={SLANT} b={C} I={0.75} reveal={slantIn} id="s34in" />
                <StripedBeam a={C} b={F} reveal={outRev} w={44} id="s34out" />
                <StripedBeam a={F} b={W} reveal={foldRev} w={34} id="s34fold" />
              </g>
              <RoadMirror prev={C} at={F} next={W} n={7} flash={frame > L(W9.toward) - 4 ? Math.exp(-(frame - L(W9.toward) + 4) / 10) : 0} heat={0.3} tagO={0} t={frame} id="s34f" />
              {/* the wafer on its stage */}
              <g>
                <rect x={W.x - 560} y={W.y + 30} width={1120} height={600} rx={30} fill="#1C1A3C" />
                <ellipse cx={W.x} cy={W.y + 30} rx={520} ry={520 * vs} fill="#2C2A58" />
                <ellipse cx={W.x} cy={W.y + 16} rx={WAFER_R} ry={WAFER_R * vs} fill="#4A5A98" />
                <ellipse cx={W.x} cy={W.y} rx={WAFER_R} ry={WAFER_R * vs} fill="#8FA4DC" />
                {dies.map(({ u, v }, i) => (
                  <g key={i}>
                    <polygon points={[wp(u - DIE / 2 + 6, v - DIE / 2 + 6), wp(u + DIE / 2 - 6, v - DIE / 2 + 6), wp(u + DIE / 2 - 6, v + DIE / 2 - 6), wp(u - DIE / 2 + 6, v + DIE / 2 - 6)].map((p) => `${p.x},${p.y}`).join(" ")} fill={u === 0 && v === 0 ? "#A9BCEC" : "#9CB0E4"} stroke="#6A7EC0" strokeWidth={2} />
                    {/* the layer underneath (cyan) */}
                    <g transform={dieMatrix(u, v)} opacity={u === 0 && v === 0 ? 0.75 + 0.25 * padsHi : 0.45}>
                      {PADS.map((r, k) => <rect key={k} x={r.x} y={r.y} width={r.w} height={r.h} rx={8} fill="#1FA8C8" />)}
                    </g>
                  </g>
                ))}
                <ellipse cx={W.x} cy={W.y} rx={WAFER_R} ry={WAFER_R * vs} fill="none" stroke="#FFFFFF" strokeOpacity={0.5} strokeWidth={3} />
                {/* where the lines belong (dashed) */}
                {target > 0.01 ? (
                  <g transform={dieMatrix(0, 0)} opacity={Math.min(1, target)}>
                    {PATTERN.slice(3, 10).map((r, k) => <rect key={k} x={r.x} y={r.y} width={r.w} height={r.h} rx={6} fill="none" stroke="#FFFFFF" strokeWidth={9} strokeDasharray="22 16" />)}
                  </g>
                ) : null}
                {/* the print: half a pitch off */}
                {landed ? (
                  <g transform={dieMatrix(0, 0, OFF.x, OFF.y)} opacity={Math.min(1, landK)} style={{ mixBlendMode: "screen" }}>
                    {PATTERN.slice(3, 10).map((r, k) => <rect key={k} x={r.x} y={r.y} width={r.w} height={r.h} rx={6} fill={VIOLET} />)}
                    {PATTERN.slice(3, 10).map((r, k) => <rect key={`c${k}`} x={r.x + 8} y={r.y} width={r.w - 16} height={r.h} rx={4} fill="#E9C4FF" opacity={0.6} />)}
                  </g>
                ) : null}
                {landed ? <LossGlow x={W.x} y={W.y} rx={160 * (1 - 0.5 * landK) + 60} ry={(160 * (1 - 0.5 * landK) + 60) * vs} p={1 - 0.7 * landK} id="s34land" t={frame} /> : null}
              </g>
            </svg>
            {/* the design riding the beam */}
            {slideS > 0.01 ? (
              <svg width={1920} height={1080} style={SVG}>
                <g transform={`translate(${slidePos.x} ${slidePos.y}) scale(${slideS})`}>
                  <rect x={-130} y={-130} width={260} height={260} rx={24} fill="#1A1040" opacity={0.85} />
                  <rect x={-130} y={-130} width={260} height={260} rx={24} fill="none" stroke="#E9C4FF" strokeWidth={6} />
                  <g transform="translate(-110 -110) scale(0.22)">
                    {PATTERN.map((r, k) => <rect key={k} x={r.x} y={r.y} width={r.w} height={r.h} rx={6} fill="#E9C4FF" />)}
                  </g>
                  <circle r={200} fill={VIOLET} opacity={0.25} style={{ filter: "blur(30px)", mixBlendMode: "screen" }} />
                </g>
              </svg>
            ) : null}
            {/* the big ✕ on the die */}
            {xP > 0.01 ? (
              <svg width={1920} height={1080} style={SVG}>
                <g transform={`translate(${W.x} ${W.y}) scale(${Math.min(1.08, xP) / 3})`}>
                  <circle r={150} fill={rgba("#E8303A", 0.18)} />
                  <path d="M -90 -90 L 90 90 M 90 -90 L -90 90" stroke="#E8303A" strokeWidth={34} strokeLinecap="round" />
                </g>
              </svg>
            ) : null}
          </AbsoluteFill>
        </AbsoluteFill>
        {downHit * downO > 0.05 ? <Flare x={(C.x - camX) * zoom + 960} y={(C.y - camY) * zoom + 540} color={VIOLET} size={1} streak={700} opacity={downHit * downO * 0.8} ghosts={false} /> : null}
      </DepthLayer>
      <DepthLayer depth="foreground">
        <Pill frame={frame} fps={fps} at={L(W9.mirror) - 10} out={L(W9.light2) - 6} x={960} y={110} color="#FFE36A" bg="rgba(14,8,40,0.85)" size={50}>
          mirror 6 = the stencil (mask)
        </Pill>
        <Pill frame={frame} fps={fps} at={L(W9.pattern) - 6} out={L(W9.toward) - 30} x={1560} y={560} color="#E9DEFF" bg="rgba(14,8,40,0.85)" size={44}>
          chip pattern
        </Pill>
        <Pill frame={frame} fps={fps} at={L(W9.reflective) - 6} out={L(W9.toward) - 30} x={300} y={520} color="#8FD8F0" bg="rgba(14,8,40,0.85)" size={44}>
          on a mirror
        </Pill>
        <Pill frame={frame} fps={fps} at={L(W9.toward) + 20} out={L(W9.but) - 20} x={1260} y={150} color="#C9B8FF" bg="rgba(14,8,40,0.8)" size={36}>
          + 5 more mirrors
        </Pill>
        {xP > 0.01 ? (
          <svg width={1920} height={1080} style={SVG}>
            <Nope x={1220} y={930} p={xP} text="off target" size={72} />
          </svg>
        ) : null}
        <Grade shadows="#05040F" highlights="#C9A8FF" strength={0.2} />
      </DepthLayer>
    </TactileStage>
  );
};
