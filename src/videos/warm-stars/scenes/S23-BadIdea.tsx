/**
 * S23 · Bad Idea (global 16124–17033, offset 16124; Part 8 continues from the shards)
 * magentaPlasma · front view on the star → cutaway section, slow dolly toward the closing gap.
 * The trillion-mirror star lands centre. "Now you might picture…": a dashed ghost sphere; "a giant solid
 * ball wrapped around the star": two hemispheres slam shut round it. "Bad idea.": red flash + ✗ chip.
 * "A solid shell can't hold its place": the front half lifts away (cutaway) — the shell's cross-section ring,
 * centre markers (star + / shell ○), "nothing holds it centred". "One tiny nudge": a pebble taps the ring.
 * "And it drifts": the ring slides left, accelerating, the gap meter shrinks. "Until it crashes into the
 * star": contact — flash, cracks race round the ring, it shatters; "it's wrapped around": shards drift out.
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, KineticWrapper, Glow, springAt, springTrack, breathe, rgba } from "../../../components/hybrid-kit";
import { Starfield, Chip, RedDwarf } from "../props/space";
import { STAR23, RS, TH, Hemisphere, ShellRing, Shards, Markers, GapMeter } from "../props/shell";
import { P7, W7 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const o = P7.S23.offset;
const L = (g: number) => g - o;
const K = (z: number, cx: number, cy: number) => ({ lz: Math.log(z), cx, cy });
const T_HIT = L(W7.nudge) + 12;
const T_CRASH = L(W7.into) - 2;
const T_BREAK = T_CRASH + 22;
const CAM_KEYS = [
  { frame: 0, value: K(1, 960, 540) },
  { frame: L(W7.ball) - 20, value: K(0.92, 960, 540), preset: "TACTILE_WEIGHT" as const },
  { frame: L(W7.shell) - 6, value: K(1.05, 960, 540), preset: "TACTILE_WEIGHT" as const },
  { frame: T_HIT + 10, value: K(1.32, 880, 540), preset: "TACTILE_WEIGHT" as const },
  { frame: T_BREAK, value: K(0.86, 930, 540), preset: "TACTILE_WEIGHT" as const },
];

export const S23BadIdea: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prog = (a: number, b: number) => interpolate(frame, [a, b], [0, 1], clamp);

  const c = springTrack(frame, fps, CAM_KEYS);
  const z = Math.exp(c.lz);
  const shake = frame >= T_CRASH && frame < T_CRASH + 30 ? (1 - (frame - T_CRASH) / 30) * 10 : 0;
  const cx = c.cx + Math.sin(frame * 2.3) * shake / z;
  const cy = c.cy + Math.cos(frame * 1.9) * shake / z;
  const S = (p: { x: number; y: number }) => ({ x: 960 + z * (p.x - cx), y: 540 + z * (p.y - cy) });

  // ── the solid ball ────────────────────────────────────────────────────────
  const ghost = prog(L(W7.picture) - 8, L(W7.picture) + 12) * (1 - prog(L(W7.wrapped) - 10, L(W7.wrapped)));
  const inL = springAt(frame, fps, "HEAVY_SLAM", L(W7.ball) - 16);
  const inR = springAt(frame, fps, "HEAVY_SLAM", L(W7.ball) - 10);
  const closed = Math.min(1, inL) * Math.min(1, inR);
  const red = Math.max(0, Math.sin(prog(L(W7.bad) - 4, L(W7.ideaEnd)) * Math.PI));
  const lift = prog(L(W7.shell) - 6, L(W7.shell) + 30);
  const sphereO = 1 - lift;

  // ── the cutaway: hold, nudge, drift, crash ───────────────────────────────
  const ringO = prog(L(W7.shell) - 2, L(W7.shell) + 20) * (frame < T_BREAK ? 1 : 0);
  const wobble = prog(L(W7.cant), L(W7.cant) + 10) * (1 - prog(T_HIT - 10, T_HIT)) * 3 * Math.sin(frame / 4);
  const gapMax = RS - STAR23.r;
  const driftT = interpolate(frame, [T_HIT, T_CRASH], [0, 1], clamp);
  const dx = -gapMax * driftT * driftT + wobble;
  const shellC = { x: STAR23.x + dx, y: STAR23.y };
  const crack = prog(T_CRASH, T_BREAK);
  const flash = frame >= T_CRASH ? Math.exp(-(frame - T_CRASH) / 10) : 0;
  const markersO = prog(L(W7.cant) - 6, L(W7.cant) + 10) * (1 - prog(T_CRASH - 4, T_CRASH + 4));
  const gapO = prog(T_HIT + 4, T_HIT + 16) * (1 - prog(T_CRASH - 6, T_CRASH));

  // pebble: from upper right to the ring's right edge
  const pebT = interpolate(frame, [L(W7.oneTiny) + 10, T_HIT], [0, 1], clamp);
  const pebStart = { x: 1900, y: 250 };
  const pebHit = { x: STAR23.x + RS + TH, y: STAR23.y - 20 };
  const peb = frame < T_HIT ? { x: pebStart.x + (pebHit.x - pebStart.x) * pebT, y: pebStart.y + (pebHit.y - pebStart.y) * pebT } : { x: pebHit.x + (frame - T_HIT) * 2.4, y: pebHit.y - (frame - T_HIT) * 1.6 };
  const pebO = prog(L(W7.oneTiny) + 8, L(W7.oneTiny) + 14) * (1 - prog(T_HIT + 30, T_HIT + 50));
  const tink = frame >= T_HIT ? Math.exp(-(frame - T_HIT) / 8) : 0;

  const starPulse = 1 + 0.12 * flash;
  const contact = { x: STAR23.x - STAR23.r, y: STAR23.y };
  const hit = S(pebHit);
  const ss = S(STAR23);

  return (
    <TactileStage mode="magentaPlasma" camera={{ x: 0, y: 0, push: 0, roll: 0.2 * breathe(frame, fps, 9, "s23roll") }} baseColor="#12041E" palette={{ shadow: "#0A0212", accents: ["#FF2A5A", "#7FF5EA", "#FFE36A"] }} vignette={0.55}>
      <DepthLayer depth="farSky" parallax={0}>
        <Starfield count={180} seed="s23" opacity={0.8} colors={["#FFE9F2", "#F5B3E8", "#C9A8FF"]} />
        <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at ${(ss.x / 1920) * 100}% ${(ss.y / 1080) * 100}%, ${rgba("#6A1E9E", 0.5)} 0%, ${rgba("#3A0A3E", 0.3)} 30%, transparent 65%)` }} />
        {red > 0.01 ? <div style={{ position: "absolute", inset: 0, background: rgba("#FF1A4A", 0.16 * red) }} /> : null}
      </DepthLayer>
      <DepthLayer depth="subject" parallax={0}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transformOrigin: "0 0", transform: `translate(${960 - z * cx}px, ${540 - z * cy}px) scale(${z})` }}>
          <div style={{ position: "absolute", inset: 0, transformOrigin: `${STAR23.x}px ${STAR23.y}px`, transform: `scale(${starPulse})` }}>
            <RedDwarf x={STAR23.x} y={STAR23.y} r={STAR23.r} id="s23rd" heat={0.2 + 0.6 * flash} />
          </div>
          {flash > 0.01 ? <Glow x={contact.x} y={contact.y} radius={160 + 200 * (1 - flash)} color="#FF2A8A" core="#FFFFFF" intensity={flash} halo={2.6} /> : null}
          <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            {/* the imagined ball: a dashed ghost first */}
            {ghost > 0.01 ? <circle cx={STAR23.x} cy={STAR23.y} r={RS + TH} fill={rgba("#C9A8FF", 0.08 * ghost)} stroke="#D8CCFF" strokeWidth={4} strokeDasharray="16 12" opacity={ghost} strokeDashoffset={-frame * 0.8} /> : null}
            {sphereO > 0.01 ? (
              <g opacity={sphereO} transform={`translate(${STAR23.x} ${STAR23.y}) scale(${1 + lift * 0.45}) translate(${-STAR23.x} ${-STAR23.y})`}>
                <g transform={`translate(${(1 - Math.min(1.05, inL)) * -1250} 0)`}>
                  <Hemisphere cx={STAR23.x} cy={STAR23.y} side={-1} flash={red} id="s23hl" />
                </g>
                <g transform={`translate(${(1 - Math.min(1.05, inR)) * 1250} 0)`}>
                  <Hemisphere cx={STAR23.x} cy={STAR23.y} side={1} flash={red} id="s23hr" />
                </g>
                {closed > 0.95 ? <line x1={STAR23.x} y1={STAR23.y - RS - TH} x2={STAR23.x} y2={STAR23.y + RS + TH} stroke="#FFB27A" strokeWidth={3 + 6 * Math.exp(-Math.max(0, frame - L(W7.wrapped)) / 12)} opacity={0.7} /> : null}
              </g>
            ) : null}
            <ShellRing cx={shellC.x} cy={shellC.y} o={ringO} crack={crack} crackAt={Math.PI} glow={flash} />
            <Shards cx={shellC.x} cy={shellC.y} t={frame - T_BREAK} />
            <Markers star={STAR23} shell={shellC} o={markersO} />
            <GapMeter x0={shellC.x - RS} x1={STAR23.x - STAR23.r} y={STAR23.y + 4} o={gapO} />
            {/* the pebble */}
            {pebO > 0.01 ? (
              <g opacity={pebO}>
                <line x1={peb.x} y1={peb.y} x2={peb.x + 60} y2={peb.y - 40} stroke={rgba("#FFE9D6", 0.35)} strokeWidth={4} strokeLinecap="round" />
                <circle cx={peb.x} cy={peb.y} r={7} fill="#C8A88A" />
              </g>
            ) : null}
            {tink > 0.02 ? <circle cx={pebHit.x} cy={pebHit.y} r={10 + 40 * (1 - tink)} fill="none" stroke="#FFF3B0" strokeWidth={4} opacity={tink} /> : null}
          </svg>
        </div>
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        <KineticWrapper delay={L(W7.solid) - 2} exitAt={L(W7.bad) - 6} preset="SNAPPY_POP" style={{ left: 1330, top: 250 }} origin="0% 50%" from={{ x: -30, y: 0 }}>
          <Chip text="solid shell?" size={40} color="#2A0E44" bg="#D8CCFF" />
        </KineticWrapper>
        <KineticWrapper delay={L(W7.bad) - 2} exitAt={L(W7.shell) - 8} preset="HEAVY_SLAM" style={{ left: 0, width: 1920, top: 860, display: "flex", justifyContent: "center" }} origin="50% 50%" from={{ x: 0, y: 40 }}>
          <Chip text="✗ bad idea" size={64} color="#FFF3F8" bg="#FF2A5A" />
        </KineticWrapper>
        <KineticWrapper delay={L(W7.cant) - 2} exitAt={L(W7.oneTiny) - 4} preset="SNAPPY_POP" style={{ left: 0, width: 1920, top: 900, display: "flex", justifyContent: "center" }} origin="50% 50%" from={{ x: 0, y: 30 }}>
          <Chip text="nothing holds it centred" size={42} color="#2A0E44" bg="#7FF5EA" />
        </KineticWrapper>
        <KineticWrapper delay={T_HIT - 2} exitAt={L(W7.until)} preset="SNAPPY_POP" style={{ left: Math.min(1560, hit.x + 40), top: hit.y - 120 }} origin="0% 100%" from={{ x: -20, y: 20 }}>
          <Chip text="tiny nudge" size={34} color="#2A0E44" bg="#FFE36A" />
        </KineticWrapper>
        <KineticWrapper delay={L(W7.drifts) - 2} exitAt={T_CRASH - 4} preset="SNAPPY_POP" style={{ left: 0, width: 1920, top: 900, display: "flex", justifyContent: "center" }} origin="50% 50%" from={{ x: 0, y: 30 }}>
          <Chip text="← drifts…" size={42} color="#2A0E44" bg="#7FF5EA" />
        </KineticWrapper>
      </DepthLayer>
    </TactileStage>
  );
};
