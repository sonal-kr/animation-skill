/**
 * S62 · Three Maybes (global 39249–39879, offset 39249)
 * magentaPlasma · one neon growth chart floating in the plasma: energy use ↑ (the Type I / II / III rungs of S13–S14),
 * time → · slow push toward "now" → ease back as the time axis stretches.
 * "Maybe nobody nearby has grown big enough to glow": our neighbours pop in as little planets, low on the chart, each
 * with a faint glow; us at 0.73 (S17's bead); they bob upward but none reach the dashed "big enough to glow" line.
 * "Maybe real civilizations don't grow that way at all": the assumed path — a dotted rocket curve from us up past II to
 * III — draws on; on "don't grow" it greys out with a ✗ and a new teal path levels off instead: "another way?".
 * "Or maybe… we're early": the time axis squeezes: now, us, the neighbours and both paths slide into a sliver at the
 * left edge, and the axis runs off past an axis break to "100 trillion years — stars still shining".
 * Exit: matchMorph(our dot → a circled star on her whiteboard, S63).
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { TactileStage, DepthLayer, KineticWrapper, Glow, springAt, springTrack, breathe, rand, type SpringKey } from "../../../components/hybrid-kit";
import { Chip, FONT } from "../props/space";
import { circlePath } from "../props/lookback";
import { P16, W16 } from "../cues";

const o = P16.S62.offset;
const L = (g: number) => g - o;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const C = (p: number, wx: number, wy: number) => {
  const s = Math.exp(0.9 * p);
  return { x: s * (wx - 960), y: s * (wy - 540), push: p };
};
const SVG: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };

// ─── the chart (world coords) ─────────────────────────────────────────────────
const O = { x: 300, y: 900 };
const X_END = 1720;
const LV = { I: 700, II: 420, III: 170 };
const GLOW_Y = 520; // "big enough to glow" (a good part of the way to Type II)
const NOW_X = 1100;
const US = { x: NOW_X, y: O.y - 0.73 * (O.y - LV.I) };
const K_END = 0.035;
const NEIGH = [
  { dx: -260, y: 820, c: "#FF9A7A", r: 12 },
  { dx: -170, y: 770, c: "#C9B8FF", r: 10 },
  { dx: -80, y: 845, c: "#FFC56A", r: 13 },
  { dx: 90, y: 800, c: "#7FF5EA", r: 11 },
  { dx: 180, y: 735, c: "#FF7AB0", r: 12 },
  { dx: 270, y: 860, c: "#FFE9A6", r: 10 },
];

const CAM_KEYS: SpringKey<{ x: number; y: number; push: number }>[] = [
  { frame: 0, value: C(0.06, 1000, 560) },
  { frame: L(W16.nearby), value: C(0.22, 1080, 640), preset: "TACTILE_WEIGHT" },
  { frame: L(W16.maybe2) - 8, value: C(0.2, 1060, 500), preset: "TACTILE_WEIGHT" },
  { frame: L(W16.maybe3) - 6, value: C(0.0, 960, 540), preset: "TACTILE_WEIGHT" },
];
const SQUEEZE = [L(W16.maybe3) + 8, L(W16.early) + 10];
const kAt = (f: number) => 1 - (1 - K_END) * interpolate(f, SQUEEZE, [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
const MORPH_F = P16.S62.duration - P16.S62.out;
/** our dot at the morph's first frame, on screen */
export const S62_US_PATH = (() => {
  const cam = springTrack(MORPH_F, 60, CAM_KEYS);
  const s = Math.exp(0.9 * cam.push);
  const x = O.x + (US.x - O.x) * kAt(MORPH_F);
  return circlePath(960 + s * (x - 960) - cam.x, 540 + s * (US.y - 540) - cam.y, 14 * s);
})();

/** steep "that way" path from us up past II to III, and the levelling-off alternative (both as point lists, unsqueezed) */
const STEEP = Array.from({ length: 40 }, (_, i) => {
  const u = i / 39;
  return { x: US.x + u * 520, y: US.y - (US.y - LV.III + 40) * Math.pow(u, 2.2) };
});
const LEVEL = Array.from({ length: 40 }, (_, i) => {
  const u = i / 39;
  return { x: US.x + u * 520, y: US.y - 70 * (1 - Math.exp(-u * 4)) + 6 * Math.sin(u * 9) };
});

const Badge: React.FC<{ n: number; at: number; exitAt?: number; text: string }> = ({ n, at, exitAt, text }) => (
  <KineticWrapper delay={at} exitAt={exitAt} preset="HEAVY_SLAM" style={{ left: 120, top: 120 }} origin="0% 50%" from={{ x: -30, y: 0 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 16, transform: "translate(0, -50%)" }}>
      <div style={{ width: 76, height: 76, borderRadius: 38, background: "#FFC56A", color: "#2A0E44", fontFamily: FONT, fontWeight: 900, fontSize: 48, display: "flex", alignItems: "center", justifyContent: "center" }}>{n}</div>
      <Chip text={text} size={50} color="#F2EEFF" bg="rgba(42,14,68,0.92)" style={{ textTransform: "none" }} />
    </div>
  </KineticWrapper>
);

export const S62ThreeMaybes: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cam = springTrack(frame, fps, CAM_KEYS);
  const k = kAt(frame);
  const X = (x: number) => O.x + (x - O.x) * k;
  const prog = (a: number, b: number) => interpolate(frame, [a, b], [0, 1], clamp);

  const chartIn = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", 0));
  const glowLine = prog(L(W16.big) - 10, L(W16.glow) + 4);
  const steepDraw = prog(L(W16.real) - 4, L(W16.civilizations) + 34);
  const steepDead = prog(L(W16.dont) - 4, L(W16.dont) + 10);
  const levelDraw = prog(L(W16.grow) - 2, L(W16.atAll) + 4);
  const future = prog(SQUEEZE[0] + 20, SQUEEZE[1] + 10);

  const pathOf = (pts: { x: number; y: number }[], upTo: number) => {
    const n = Math.max(2, Math.round(pts.length * Math.min(1, upTo)));
    return `M ${pts.slice(0, n).map((p) => `${X(p.x).toFixed(1)} ${p.y.toFixed(1)}`).join(" L ")}`;
  };
  const tipOf = (pts: { x: number; y: number }[], upTo: number) => pts[Math.max(1, Math.min(pts.length - 1, Math.round((pts.length - 1) * upTo)))];
  const midSteep = STEEP[22];

  return (
    <TactileStage mode="magentaPlasma" camera={{ ...cam, roll: 0.25 * breathe(frame, fps, 9, "s62roll") }} baseColor="#14061E" palette={{ shadow: "#0A0310", accents: ["#FFC56A", "#2FD5C8", "#B3A4F5"] }} vignette={0.55}>
      <DepthLayer depth="background" parallax={0.4}>
        <div style={{ position: "absolute", inset: -300, background: "radial-gradient(ellipse at 50% 55%, #3A1450 0%, #1E0A30 55%, #0A0310 100%)" }} />
        <svg width={1920} height={1080} style={SVG}>
          {Array.from({ length: 70 }, (_, i) => (
            <circle key={i} cx={rand(`s62bx${i}`, -300, 2220)} cy={rand(`s62by${i}`, -200, 1280)} r={rand(`s62br${i}`, 1, 2.4)} fill="#E7B8FF" opacity={0.15 + 0.2 * Math.abs(Math.sin(frame / 50 + i))} />
          ))}
        </svg>
      </DepthLayer>
      <DepthLayer depth="subject" parallax={1}>
        <svg width={1920} height={1080} style={{ ...SVG, opacity: Math.min(1, chartIn * 1.4) }}>
          {/* the glass panel */}
          <rect x={O.x - 190} y={LV.III - 110} width={X_END - O.x + 260} height={O.y - LV.III + 210} rx={36} fill="rgba(22,8,40,0.78)" stroke="#5A3A8A" strokeWidth={4} />
          {/* rungs I / II / III */}
          {(["I", "II", "III"] as const).map((r) => (
            <g key={r}>
              <line x1={O.x} y1={LV[r]} x2={X_END} y2={LV[r]} stroke="#B3A4F5" strokeWidth={2} opacity={0.25} />
              <text x={O.x - 30} y={LV[r] + 14} textAnchor="end" fontFamily={FONT} fontWeight={900} fontSize={40} fill="#B3A4F5" opacity={0.85}>{r}</text>
            </g>
          ))}
          {/* axes */}
          <line x1={O.x} y1={O.y} x2={O.x} y2={LV.III - 70} stroke="#F2EEFF" strokeWidth={5} strokeLinecap="round" />
          <line x1={O.x} y1={O.y} x2={X_END} y2={O.y} stroke="#F2EEFF" strokeWidth={5} strokeLinecap="round" />
          <path d={`M ${X_END - 18} ${O.y - 14} L ${X_END + 6} ${O.y} L ${X_END - 18} ${O.y + 14}`} stroke="#F2EEFF" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <text x={O.x - 40} y={LV.III - 80} fontFamily={FONT} fontWeight={900} fontSize={28} fill="#F2EEFF" opacity={0.8}>energy use ↑</text>
          <text x={X_END - 10} y={O.y + 56} textAnchor="end" fontFamily={FONT} fontWeight={900} fontSize={28} fill="#F2EEFF" opacity={0.8}>time →</text>
          <text x={O.x} y={O.y + 56} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={24} fill="#B3A4F5" opacity={0.8}>Big Bang</text>
          {/* the "big enough to glow" line */}
          {glowLine > 0.01 ? (
            <g opacity={glowLine}>
              <line x1={O.x} y1={GLOW_Y} x2={O.x + (X_END - O.x) * glowLine} y2={GLOW_Y} stroke="#FFC56A" strokeWidth={5} strokeDasharray="18 12" />
              <g opacity={Math.max(0, (k - 0.4) / 0.6)}>
              <rect x={O.x + 20} y={GLOW_Y - 58} width={348} height={46} rx={14} fill="#FFC56A" opacity={0.95} />
              <text x={O.x + 194} y={GLOW_Y - 25} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={28} fill="#2A0E44">big enough to glow</text>
              </g>
            </g>
          ) : null}
          {/* now */}
          <line x1={X(NOW_X)} y1={O.y + 10} x2={X(NOW_X)} y2={O.y - 380} stroke="#7FB8FF" strokeWidth={3} strokeDasharray="6 8" opacity={0.5} />
          <text x={X(NOW_X) + 12} y={O.y - 392} fontFamily={FONT} fontWeight={900} fontSize={30} fill="#9FD8FF">now</text>
          {/* the steep "that way" path, killed on "don't grow" */}
          {steepDraw > 0.01 ? (
            <g opacity={(1 - 0.55 * steepDead) * Math.max(0.25, k)}>
              <path d={pathOf(STEEP, steepDraw)} stroke={steepDead > 0.5 ? "#8A80B0" : "#FF8A5A"} strokeWidth={7} strokeDasharray="4 14" strokeLinecap="round" fill="none" />
              {steepDraw < 0.999 || steepDead < 0.5 ? (
                (() => {
                  const t = tipOf(STEEP, steepDraw);
                  return <circle cx={X(t.x)} cy={t.y} r={12} fill={steepDead > 0.5 ? "#8A80B0" : "#FF8A5A"} />;
                })()
              ) : null}
              {steepDraw > 0.95 ? (
                <text x={X(STEEP[39].x) + 20} y={STEEP[39].y + 10} fontFamily={FONT} fontWeight={900} fontSize={30} fill={steepDead > 0.5 ? "#8A80B0" : "#FFB08A"}>that way</text>
              ) : null}
            </g>
          ) : null}
          {steepDead > 0.01 ? (
            <g transform={`translate(${X(midSteep.x)} ${midSteep.y}) scale(${Math.min(1.1, steepDead * 1.3)})`} opacity={Math.max(0, (k - 0.3) / 0.7)}>
              <circle r={34} fill="#E0303A" />
              <text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill="#FFFFFF">✗</text>
            </g>
          ) : null}
          {/* another way */}
          {levelDraw > 0.01 ? (
            <g>
              <path d={pathOf(LEVEL, levelDraw)} stroke="#2FD5C8" strokeWidth={8} strokeLinecap="round" fill="none" />
              {(() => {
                const t = tipOf(LEVEL, levelDraw);
                return <circle cx={X(t.x)} cy={t.y} r={12} fill="#2FD5C8" />;
              })()}
              {levelDraw > 0.9 ? (
                <text x={X(LEVEL[39].x) + 22} y={LEVEL[39].y + 10} fontFamily={FONT} fontWeight={900} fontSize={32} fill="#7FF5EA" opacity={k}>another way?</text>
              ) : null}
            </g>
          ) : null}
          {/* the neighbours: low on the chart, faint glows, bobbing up but never reaching the line */}
          {NEIGH.map((q, i) => {
            const pop = Math.min(1.1, springAt(frame, fps, "ELASTIC_SQUASH", L(W16.nobody) - 6 + i * 5));
            if (pop <= 0.01) return null;
            const reach = Math.sin(Math.max(0, Math.min(1, (frame - (L(W16.grown) - 4 + i * 3)) / 30)) * Math.PI) * 46;
            const x = X(US.x + q.dx), y = q.y - reach;
            return (
              <g key={i} transform={`translate(${x} ${y}) scale(${pop})`}>
                <circle r={q.r * 2.6} fill={q.c} opacity={0.18 + 0.06 * Math.sin(frame / 7 + i)} />
                <circle r={q.r} fill={q.c} />
              </g>
            );
          })}
          {/* us */}
          {(() => {
            const pop = Math.min(1.1, springAt(frame, fps, "ELASTIC_SQUASH", L(W16.nearby) - 4));
            if (pop <= 0.01) return null;
            return (
              <g transform={`translate(${X(US.x)} ${US.y}) scale(${pop})`}>
                <circle r={34} fill="#7FB8FF" opacity={0.22} />
                <circle r={14} fill="#7FB8FF" />
                <g opacity={k > 0.5 ? 1 : 0}>
                  <rect x={-160} y={-62} width={140} height={42} rx={12} fill="#7FB8FF" />
                  <text x={-90} y={-32} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={26} fill="#0E1A3A">us · 0.73</text>
                </g>
              </g>
            );
          })()}
          {/* "too faint": a bracket from the highest neighbour up to the glow line */}
          {(() => {
            const b = prog(L(W16.glow) - 2, L(W16.glow) + 12) * (1 - prog(L(W16.maybe2) - 6, L(W16.maybe2) + 4));
            if (b <= 0.01) return null;
            const x = X(US.x + 360);
            return (
              <g opacity={b}>
                <path d={`M ${x - 14} ${GLOW_Y + 8} L ${x} ${GLOW_Y + 8} L ${x} ${US.y - 40} L ${x - 14} ${US.y - 40}`} stroke="#FFC56A" strokeWidth={4} fill="none" />
                <text x={x + 18} y={(GLOW_Y + US.y) / 2 + 6} fontFamily={FONT} fontWeight={900} fontSize={30} fill="#FFC56A">too faint</text>
              </g>
            );
          })()}
          {/* the future, once time stretches: a long bright ribbon past an axis break */}
          {future > 0.01 ? (
            <g opacity={future}>
              <rect x={X(NOW_X) + 30} y={O.y - 24} width={(X_END - 60 - X(NOW_X) - 30) * future} height={14} rx={7} fill="#FFE9A6" opacity={0.85} />
              <path d={`M ${X_END - 200} ${O.y - 22} l 16 36 M ${X_END - 180} ${O.y - 22} l 16 36`} stroke="#F2EEFF" strokeWidth={5} strokeLinecap="round" />
              <text x={(X(NOW_X) + X_END) / 2} y={O.y - 60} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={36} fill="#FFE9A6">stars keep shining for 100 trillion years</text>
            </g>
          ) : null}
        </svg>
        <Glow x={X(US.x)} y={US.y} radius={30} color="#7FB8FF" core="#FFFFFF" intensity={0.3} halo={2} />
        {/* "we're early": an arrow down onto the sliver of now */}
        <KineticWrapper delay={L(W16.early) - 4} preset="HEAVY_SLAM" style={{ left: X(NOW_X) + 70, top: US.y - 100 }} origin="0% 50%" from={{ x: -30, y: 0 }}>
          <div style={{ transform: "translate(0, -50%)", display: "flex", alignItems: "center", gap: 8 }}>
            <Chip text="← us, now: 13.8 billion years in" size={46} color="#0E1A3A" bg="#7FB8FF" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        <Badge n={1} at={L(W16.maybe) - 6} exitAt={L(W16.maybe2) - 8} text="nobody nearby is big enough yet" />
        <Badge n={2} at={L(W16.maybe2) - 4} exitAt={L(W16.maybe3) - 8} text="they don't grow that way" />
        <Badge n={3} at={L(W16.maybe3) - 4} text="we're early" />
      </DepthLayer>
    </TactileStage>
  );
};
