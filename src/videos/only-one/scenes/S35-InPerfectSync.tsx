/**
 * S35 · In Perfect Sync (global 21245–21640, offset 21245) — Part 10 opens on S34's last frame: the camera craned in
 * at 4.2× over the centre die, the violet print half a pitch off, ✕ "off target". "And the target isn't sitting
 * still": the ✕ and the bad print wash away, the camera cranes back up and out to S34's wide view (mask plate ·
 * fold mirror · wafer) and the wafer stage gives a first lurch. "The stencil and the wafer race back and forth in
 * perfect sync": the mask plate and the wafer stage shuttle in opposite directions under the fixed slit of light
 * (the striped beam never moves; everything else does), speed streaks on their edges; a SCAN SYNC scope draws their
 * two traces, which snap into one on "perfect sync" (LOCKED ✓). zDive into the wafer to S36.
 */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, springAt } from "../../../components/hybrid-kit";
import { Pill } from "../props/camera";
import { Grade, SVG, Bokeh } from "../props/cine";
import { Nope } from "../props/absorb";
import { PATTERN } from "../props/litho";
import { MaskTop, platePt, RoadMirror, Beam, LossGlow, VIOLET, type Pt } from "../props/lightroad";
import { StripedBeam, ScopeCard, scanWave, CYAN } from "../props/precision";
import { P9, P10, W10 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const mixN = (a: number, b: number, k: number) => a + (b - a) * k;

/** S34's world points */
const C = platePt(500, 500);
const SLANT = { x: -260, y: 20 };
const F = { x: 2300, y: 170 };
const W = { x: 3150, y: 960 };
const WAFER_R = 430;
const DIE = 160;
const OFF = { x: 62, y: 44 };
/** the wide framing: where the wafer centre sits on screen, and the zoom */
const WIDE = { z: 0.52, sx: 1558, sy: 706 };
const PERIOD = 56;

export const S35InPerfectSync: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P10.S35.offset;
  const L = (g: number) => g - o;
  const sf = frame + P9.S34.duration; // S34's clock carries on
  const t = sf + 600;

  // ── camera: S34's crane (4.2× over the die) → back out to the wide view ──
  const pb = springAt(frame, fps, "TACTILE_WEIGHT", L(W10.target) - 14);
  const zoom = 4.2 * Math.pow(WIDE.z / 4.2, pb);
  const vs = mixN(0.8, 0.32, pb);
  const sx = mixN(960, WIDE.sx, pb), sy = mixN(540, WIDE.sy, pb);
  const camX = W.x - (sx - 960) / zoom;
  const camY = W.y - (sy - 540) / zoom;
  const world = { transform: `translate(960px, 540px) scale(${zoom}) translate(${-camX}px, ${-camY}px)`, transformOrigin: "0 0" } as const;

  // ── S34's last beat winds down ──
  const xO = interpolate(frame, [6, 30], [1, 0], clamp);
  const printO = interpolate(frame, [24, 64], [0.92, 0], clamp);
  const targetO = interpolate(frame, [40, 84], [1, 0], clamp);
  const landO = interpolate(frame, [0, 40], [0.3, 0], clamp);
  const centreHi = interpolate(frame, [30, 84], [1, 0.45], clamp);
  const beamO = interpolate(frame, [20, 90], [0.35, 1], clamp);

  // ── the race: both stages shuttle, in opposite directions, under the fixed slit ──
  const amp = 0.25 * springAt(frame, fps, "TACTILE_WEIGHT", L(W10.still) - 8) + 0.75 * springAt(frame, fps, "TACTILE_WEIGHT", L(W10.stencil) - 12);
  const t0 = L(W10.still) - 8;
  const sw = frame > t0 ? scanWave(frame - t0, PERIOD) : 0;
  const swPrev = frame - 1 > t0 ? scanWave(frame - 1 - t0, PERIOD) : 0;
  const vel = (sw - swPrev) * amp; // −1..1-ish per frame scale
  const mdx = 220 * amp * sw;
  const wdx = -140 * amp * sw;
  const stencilHi = springAt(frame, fps, "SNAPPY_POP", L(W10.stencil) - 8) * interpolate(frame, [L(W10.wafer), L(W10.wafer) + 20], [1, 0.4], clamp);
  const waferHi = springAt(frame, fps, "SNAPPY_POP", L(W10.wafer) - 8);
  const scopeP = springAt(frame, fps, "SNAPPY_POP", L(W10.race) - 6);
  const lock = interpolate(frame, [L(W10.perfect) - 6, L(W10.sync) + 6], [0, 1], { ...clamp, easing: (x) => x * x * (3 - 2 * x) });
  const lockP = springAt(frame, fps, "SNAPPY_POP", L(W10.sync) - 2);
  const slitO = interpolate(frame, [60, 100], [0, 1], clamp);

  const wp = (u: number, v: number): Pt => ({ x: W.x + wdx + u, y: W.y + v * vs });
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
  const streak = Math.min(1, Math.abs(vel) * 18) * amp;
  const dir = Math.sign(vel) || 1;

  return (
    <TactileStage mode="voidNight" baseColor="#100C2A" palette={{ shadow: "#05040F", accents: [VIOLET, CYAN, "#FFE36A"] }} vignette={0.42} grain={0.05}>
      <DepthLayer depth="background">
        <AbsoluteFill style={{ background: "radial-gradient(ellipse at 40% 45%, #2A2260 0%, #120E2C 55%, #07061A 100%)" }} />
        <Bokeh seed="s34bg" n={14} colors={[VIOLET, CYAN, "#FFFFFF"]} rMin={30} rMax={90} opacity={0.25} blur={14} drift={sf * 0.2} />
      </DepthLayer>
      <DepthLayer depth="subject">
        <AbsoluteFill style={world}>
          <svg width={1920} height={1080} style={SVG}>
            <rect x={-1200} y={980} width={6400} height={900} fill="#0C0A22" />
            <rect x={-1200} y={960} width={6400} height={20} fill="#3A3270" opacity={0.6} />
            {[200, 1500, 2700, 3900].map((x, i) => <rect key={i} x={x} y={-1400} width={90} height={2400} rx={30} fill="#0E0C26" opacity={0.8} />)}
            {/* the mask stage's rails (fixed) */}
            <rect x={140} y={platePt(0, 1090).y + 70} width={1500} height={14} rx={7} fill="#2A2458" opacity={0.9 * pb} />
            <rect x={140} y={platePt(0, 1090).y + 70} width={1500} height={3} fill={CYAN} opacity={0.35 * pb} />
          </svg>
          {/* the mask plate rides its stage */}
          <AbsoluteFill style={{ transform: `translateX(${mdx}px)` }}>
            <MaskTop print={1} sheen={1} t={t} glow={0} />
            <svg width={1920} height={1080} style={SVG}>
              {streak > 0.03 ? Array.from({ length: 5 }, (_, i) => {
                const edge = dir > 0 ? platePt(-90, 200 + i * 160) : platePt(1090, 200 + i * 160);
                const len = 260 * streak * (0.6 + 0.1 * i);
                return <rect key={i} x={dir > 0 ? edge.x - len - 20 : edge.x + 20} y={edge.y - 3} width={len} height={6} rx={3} fill="#E9DEFF" opacity={0.4 * streak} />;
              }) : null}
              {stencilHi > 0.01 ? (
                <polygon points={[platePt(-110, -110), platePt(1110, -110), platePt(1110, 1110), platePt(-110, 1110)].map((p) => `${p.x},${p.y}`).join(" ")} fill="none" stroke="#FFE36A" strokeWidth={8} strokeDasharray="26 16" opacity={Math.min(1, stencilHi)} strokeDashoffset={-frame * 2} />
              ) : null}
            </svg>
          </AbsoluteFill>
          <svg width={1920} height={1080} style={SVG}>
            {/* the beams: fixed in space while the stages race under them */}
            <g opacity={beamO}>
              <Beam a={SLANT} b={C} I={0.75} reveal={1} id="s35in" />
              <StripedBeam a={C} b={F} reveal={1} w={44} id="s35out" />
              <StripedBeam a={F} b={W} reveal={1} w={34} id="s35fold" />
            </g>
            <RoadMirror prev={C} at={F} next={W} n={7} flash={0} heat={0.3} tagO={0} t={sf} id="s35f" />
            {/* the wafer on its stage */}
            <g>
              <rect x={W.x + wdx - 560} y={W.y + 30} width={1120} height={600} rx={30} fill="#1C1A3C" />
              {waferHi > 0.01 ? <rect x={W.x + wdx - 580} y={W.y + 10} width={1160} height={60} rx={20} fill="none" stroke={CYAN} strokeWidth={8} strokeDasharray="26 16" opacity={Math.min(1, waferHi) * pb} strokeDashoffset={frame * 2} /> : null}
              <ellipse cx={W.x + wdx} cy={W.y + 30} rx={520} ry={520 * vs} fill="#2C2A58" />
              <ellipse cx={W.x + wdx} cy={W.y + 16} rx={WAFER_R} ry={WAFER_R * vs} fill="#4A5A98" />
              <ellipse cx={W.x + wdx} cy={W.y} rx={WAFER_R} ry={WAFER_R * vs} fill="#3E4A86" />
              {dies.map(({ u, v }, i) => (
                <g key={i}>
                  <polygon points={[wp(u - DIE / 2 + 6, v - DIE / 2 + 6), wp(u + DIE / 2 - 6, v - DIE / 2 + 6), wp(u + DIE / 2 - 6, v + DIE / 2 - 6), wp(u - DIE / 2 + 6, v + DIE / 2 - 6)].map((p) => `${p.x},${p.y}`).join(" ")} fill={u === 0 && v === 0 ? "#4E5CA0" : "#46549A"} stroke="#8A9EDC" strokeWidth={2} />
                  <g transform={dieMatrix(u, v)} opacity={u === 0 && v === 0 ? centreHi : 0.45}>
                    {PADS.map((r, k) => <rect key={k} x={r.x} y={r.y} width={r.w} height={r.h} rx={8} fill="#3FE0FF" />)}
                  </g>
                </g>
              ))}
              <ellipse cx={W.x + wdx} cy={W.y} rx={WAFER_R} ry={WAFER_R * vs} fill="none" stroke="#FFFFFF" strokeOpacity={0.5} strokeWidth={3} />
              {targetO > 0.01 ? (
                <g transform={dieMatrix(0, 0)} opacity={targetO}>
                  {PATTERN.slice(3, 10).map((r, k) => <rect key={k} x={r.x} y={r.y} width={r.w} height={r.h} rx={6} fill="none" stroke="#FFFFFF" strokeWidth={9} strokeDasharray="22 16" />)}
                </g>
              ) : null}
              {printO > 0.01 ? (
                <g transform={dieMatrix(0, 0, OFF.x, OFF.y)} opacity={printO}>
                  {PATTERN.slice(3, 10).map((r, k) => <rect key={k} x={r.x} y={r.y} width={r.w} height={r.h} rx={6} fill={VIOLET} />)}
                  {PATTERN.slice(3, 10).map((r, k) => <rect key={`c${k}`} x={r.x + 8} y={r.y} width={r.w - 16} height={r.h} rx={4} fill="#E9C4FF" opacity={0.6} />)}
                </g>
              ) : null}
              {landO > 0.01 ? <LossGlow x={W.x} y={W.y} rx={140} ry={140 * vs} p={landO / 0.3 * 0.3} id="s35land" t={sf} /> : null}
              {/* the slit: where the light lands; the wafer slides under it */}
              {slitO > 0.01 ? (
                <g style={{ mixBlendMode: "screen" }} opacity={slitO}>
                  <ellipse cx={W.x} cy={W.y} rx={46} ry={330 * vs} fill={VIOLET} opacity={0.55} style={{ filter: "blur(10px)" }} />
                  <ellipse cx={W.x} cy={W.y} rx={14} ry={300 * vs} fill="#F2E4FF" opacity={0.8} />
                </g>
              ) : null}
              {streak > 0.03 ? Array.from({ length: 4 }, (_, i) => {
                const ex = W.x + wdx + (dir < 0 ? -WAFER_R - 30 : WAFER_R + 30);
                const len = 220 * streak * (0.6 + 0.12 * i);
                return <rect key={i} x={dir < 0 ? ex - len : ex} y={W.y - 90 * vs + i * 60 * vs} width={len} height={8} rx={4} fill={CYAN} opacity={0.35 * streak} />;
              }) : null}
            </g>
          </svg>
          {/* S34's ✕ on the die, fading */}
          {xO > 0.01 ? (
            <svg width={1920} height={1080} style={SVG}>
              <g transform={`translate(${W.x} ${W.y}) scale(${1 / 4.2})`} opacity={xO}>
                <circle r={150} fill="rgba(232,48,58,0.18)" />
                <path d="M -90 -90 L 90 90 M 90 -90 L -90 90" stroke="#E8303A" strokeWidth={34} strokeLinecap="round" />
              </g>
            </svg>
          ) : null}
        </AbsoluteFill>
      </DepthLayer>
      <DepthLayer depth="foreground">
        {xO > 0.01 ? (
          <svg width={1920} height={1080} style={SVG} opacity={xO}>
            <Nope x={1220} y={930} p={1} text="off target" size={72} />
          </svg>
        ) : null}
        <Pill frame={frame} fps={fps} at={L(W10.stencil) - 6} out={L(W10.every) - 34} x={390} y={330} color="#FFE36A" bg="rgba(14,8,40,0.85)" size={46}>
          stencil ⇄
        </Pill>
        <Pill frame={frame} fps={fps} at={L(W10.wafer) - 6} out={L(W10.every) - 34} x={1560} y={250} color="#BFF4FF" bg="rgba(6,20,34,0.85)" size={46}>
          ⇄ wafer
        </Pill>
        <ScopeCard x={70} y={790} w={600} title="SCAN SYNC" labels={["stencil", "wafer"]} colors={[VIOLET, CYAN]} t={frame} p={scopeP} mode="sync" lock={lock} badge="LOCKED ✓" badgeP={lockP} />
        <Grade shadows="#05040F" highlights="#C9A8FF" strength={0.2} />
      </DepthLayer>
    </TactileStage>
  );
};
