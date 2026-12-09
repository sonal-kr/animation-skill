/**
 * S49 · Small, Red and Calm (global 33337–33782, offset 33337)
 * voidNight · a perspective CHASE camera riding just behind the probe (we see its back, thruster lit), the star ahead
 * growing and sliding past on the right; near dust streaks by.
 * The toy from S48 morphs into the real probe. "You pass the star": candidate G (tag G) swells from a speck to a big
 * disc on the right. "It's small, red and calm": a probe readout pinned top-left ticks off small ✓ · red ✓ · calm ✓
 * (the star's surface just breathes, a few lazy prominences). "No mirrors, no swarm": a cyan scan fans out from the
 * probe's dish across the star, rings ripple round it — nothing reflects; the readout adds mirrors: none ✗ and
 * swarm: none ✗. The star slides off the right edge as we pass it.
 * Exit: whip(left) — the probe turns its camera to look past the star → S50.
 */
import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, KineticWrapper, springAt, breathe, rand } from "../../../components/hybrid-kit";
import { RedDwarf, FONT } from "../props/space";
import { LetterTag } from "../props/hotdogs";
import { ProbeG, probePath } from "../props/probe";
import { P14, W14 } from "../cues";

const o = P14.S49.offset;
const L = (g: number) => g - o;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const F = 1400;
const VP = { x: 960, y: 430 };
const STAR = { x: 230, y: -60, r: 110 };
const PROBE = { x: 960, y: 720, s: 1.9 };

/** the probe on screen at S49's first frame — the match-morph lands here */
export const S49_PROBE_PATH = probePath(PROBE.x, PROBE.y, PROBE.s);

const DUST = Array.from({ length: 90 }, (_, i) => ({ x: rand(`s49dx${i}`, -1800, 1800), y: rand(`s49dy${i}`, -1100, 1100), z0: rand(`s49dz${i}`, 0, 3000), r: rand(`s49dr${i}`, 1.5, 3.5) }));
const FAR = Array.from({ length: 200 }, (_, i) => ({ x: rand(`s49fx${i}`, -100, 2020), y: rand(`s49fy${i}`, -100, 1180), r: rand(`s49fr${i}`, 0.7, 2.2), tw: rand(`s49ft${i}`, 0, 6) }));

/** the star's depth from the camera over time (approach → alongside → passing) */
const depthAt = (fr: number) => {
  if (fr < L(W14.starEnd)) return interpolate(fr, [0, L(W14.starEnd)], [9000, 950], { ...clamp, easing: Easing.out(Easing.cubic) });
  if (fr < L(W14.calmEnd)) return interpolate(fr, [L(W14.starEnd), L(W14.calmEnd)], [950, 700], clamp);
  return interpolate(fr, [L(W14.calmEnd), P14.S49.duration], [700, 330], { ...clamp, easing: Easing.in(Easing.quad) });
};

const ROWS = [
  { at: L(W14.small) - 4, text: "small", ok: true },
  { at: L(W14.red) - 4, text: "red", ok: true },
  { at: L(W14.calm) - 4, text: "calm", ok: true },
  { at: L(W14.mirrors) - 4, text: "mirrors: none", ok: false },
  { at: L(W14.swarm) - 4, text: "swarm: none", ok: false },
];

export const S49SmallRedCalm: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sp = (at: number, preset: "SNAPPY_POP" | "HEAVY_SLAM" | "TACTILE_WEIGHT" | "ELASTIC_SQUASH" = "TACTILE_WEIGHT") => springAt(frame, fps, preset, at);

  const Z = depthAt(frame);
  const travel = 9000 - Z;
  const travel1 = 9000 - depthAt(Math.max(0, frame - 2));
  const star = { x: VP.x + (F * STAR.x) / Z, y: VP.y + (F * STAR.y) / Z, r: (F * STAR.r) / Z };
  // the probe banks a little toward the star as it passes
  const bank = 3 * Math.sin(frame / 40) + interpolate(frame, [L(W14.calm), L(W14.swarmEnd)], [0, 7], clamp);
  const bob = 6 * Math.sin(frame / 23);
  const thrust = 0.75 + 0.25 * Math.sin(frame / 3.1) * 0.4;

  // the scan
  const scan = interpolate(frame, [L(W14.no) - 6, L(W14.no) + 30], [0, 1], clamp);
  const scanO = interpolate(frame, [L(W14.no) - 6, L(W14.no) + 6, L(W14.swarmEnd) - 4, L(W14.swarmEnd) + 14], [0, 1, 1, 0], clamp);
  const dish = { x: PROBE.x, y: PROBE.y + bob - 82 * PROBE.s };
  const tagS = Math.min(1.08, sp(L(W14.pass) - 4, "HEAVY_SLAM")) * (1 - interpolate(frame, [L(W14.swarmEnd) - 10, L(W14.swarmEnd) + 10], [0, 1], clamp));
  const panel = Math.min(1.04, sp(L(W14.small) - 12, "HEAVY_SLAM"));

  return (
    <TactileStage mode="voidNight" camera={{ x: 0, y: 0, push: 0, roll: 0.5 * breathe(frame, fps, 6, "s49roll") - bank * 0.25 }} baseColor="#07051A" palette={{ shadow: "#05040F", accents: ["#FF6A3A", "#A8FFF8", "#FFE9A6"] }} vignette={0.55}>
      <DepthLayer depth="background" parallax={0.2}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <defs>
            <radialGradient id="s49-neb" cx="0.6" cy="0.3" r="0.7">
              <stop offset="0" stopColor="#2A1580" stopOpacity={0.55} />
              <stop offset="1" stopColor="#05040F" stopOpacity={0} />
            </radialGradient>
          </defs>
          <rect x={-200} y={-200} width={2320} height={1480} fill="url(#s49-neb)" />
          {FAR.map((s, i) => (
            <circle key={i} cx={s.x} cy={s.y} r={s.r} fill={i % 6 ? "#E9E4FF" : "#FFE9C8"} opacity={0.35 + 0.35 * Math.abs(Math.sin(frame / 50 + s.tw))} />
          ))}
        </svg>
      </DepthLayer>
      <DepthLayer depth="midground" parallax={0.6}>
        {/* candidate G */}
        <RedDwarf x={star.x} y={star.y} r={star.r} glow={0.85} id="s49g" loops={0.3} />
        {scanO > 0.01
          ? (
            <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: scanO }}>
              {[0, 1, 2].map((k) => {
                const t = ((frame - L(W14.no)) / 40 + k / 3) % 1;
                return t > 0 ? <circle key={k} cx={star.x} cy={star.y} r={star.r * (1.05 + 0.6 * t)} fill="none" stroke="#A8FFF8" strokeWidth={5} opacity={(1 - t) * 0.8} /> : null;
              })}
              <circle cx={star.x} cy={star.y} r={star.r * 1.04} fill="none" stroke="#A8FFF8" strokeWidth={3} strokeDasharray="10 14" opacity={0.7} transform={`rotate(${frame * 1.2} ${star.x} ${star.y})`} />
            </svg>
          )
          : null}
        <LetterTag x={star.x - star.r * 0.75 - 46} y={star.y + star.r * 0.75 + 30} s={tagS} text="G" />
      </DepthLayer>
      <DepthLayer depth="subject" parallax={1}>
        {/* near dust streaking past */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {DUST.map((d, i) => {
            const z = 3000 - ((((d.z0 + travel * 0.35) % 3000) + 3000) % 3000) + 60;
            const z1 = 3000 - ((((d.z0 + travel1 * 0.35) % 3000) + 3000) % 3000) + 60;
            if (z1 < z) return null; // wrapped this frame
            const p = { x: VP.x + (F * d.x) / z, y: VP.y + (F * d.y) / z };
            const q = { x: VP.x + (F * d.x) / z1, y: VP.y + (F * d.y) / z1 };
            const a = Math.min(1, (3000 - z) / 600) * 0.8;
            return <line key={i} x1={q.x} y1={q.y} x2={p.x} y2={p.y} stroke="#C9C2FF" strokeWidth={Math.max(1.5, (d.r * F) / z / 3)} strokeLinecap="round" opacity={a} />;
          })}
          {/* the scan fan from the dish to the star */}
          {scanO > 0.01 ? (
            <g opacity={scanO * 0.6}>
              <path d={`M ${dish.x} ${dish.y} L ${star.x - star.r * 0.7} ${star.y - star.r * 0.9 * scan} L ${star.x - star.r * 0.7} ${star.y + star.r * 0.9 * scan} Z`} fill="#A8FFF8" opacity={0.18} />
              <line x1={dish.x} y1={dish.y} x2={star.x - star.r * 0.7} y2={star.y + star.r * 0.9 * Math.sin(frame / 7)} stroke="#A8FFF8" strokeWidth={4} opacity={0.8} />
            </g>
          ) : null}
          <ProbeG x={PROBE.x} y={PROBE.y + bob} s={PROBE.s} rot={bank} back thrust={thrust} frame={frame} id="s49probe" />
        </svg>
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        {/* the probe readout */}
        {panel > 0.01 ? (
          <div style={{ position: "absolute", left: 90, top: 90, transform: `scale(${panel})`, transformOrigin: "0% 0%", opacity: Math.min(1, panel * 1.5), padding: "22px 30px 18px", borderRadius: 26, background: "rgba(12,8,42,0.86)", border: "4px solid #A8FFF8", fontFamily: FONT, color: "#F2EEFF", minWidth: 330 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, fontWeight: 900, fontSize: 26, letterSpacing: "0.1em", color: "#A8FFF8", marginBottom: 10 }}>
              <span style={{ width: 14, height: 14, borderRadius: 7, background: "#E0183C", opacity: frame % 40 < 22 ? 1 : 0.3 }} />
              PROBE · STAR G
            </div>
            {ROWS.map((r, i) => {
              const v = Math.min(1.06, springAt(frame, fps, "SNAPPY_POP", r.at));
              if (v <= 0.01) return null;
              return (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, fontWeight: 800, fontSize: 38, lineHeight: 1.35, transform: `translateX(${(1 - Math.min(1, v)) * -40}px)`, opacity: Math.min(1, v * 1.4) }}>
                  <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 40, height: 40, borderRadius: 20, background: r.ok ? "#3FBF6A" : "#E0303A", color: "#FFFFFF", fontSize: 28, fontWeight: 900, transform: `scale(${v})` }}>{r.ok ? "✓" : "✗"}</span>
                  {r.text}
                </div>
              );
            })}
          </div>
        ) : null}
        <KineticWrapper delay={L(W14.star) - 4} exitAt={L(W14.small) - 14} preset="HEAVY_SLAM" style={{ left: 960, top: 960 }} origin="50% 50%">
          <div style={{ transform: "translate(-50%, -50%)", fontFamily: FONT, fontWeight: 900, fontSize: 44, color: "#FFE9A6", background: "rgba(12,8,42,0.8)", padding: "10px 28px", borderRadius: 999 }}>passing candidate G</div>
        </KineticWrapper>
      </DepthLayer>
    </TactileStage>
  );
};
