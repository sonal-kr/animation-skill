/**
 * S10 · Sign With a Paint Roller (global 5368–6432, offset 5368). Top-down on a walnut drafting desk in the print
 * shop, under an amber lamp (paper, steel ruler, pencils, coffee).
 *  · lands on the resolution chart printed on paper (match from S09's smear); the sheet slides away
 *  · "You can't draw a line thinner than the light you draw it with": a glowing light nib, exactly one wave wide,
 *    draws a line; a thin dashed target "thinner?" appears; the nib tries it and leaves the same fat line; red ✕;
 *    a bracket shows the line is as wide as the light
 *  · "like trying to sign your name with a paint roller": an agreement slides in, the intended signature is dotted
 *    on the line, her hand brings a violet paint roller and signs: a fat smear, splats
 *  · "For years, chip makers used deep ultraviolet light, 193 nanometers long": a DUV laser box slides in, a deep
 *    ultraviolet wave flows over a steel ruler; bracket "193 nm" over one wavelength
 *  · "With clever tricks, they pushed it amazingly far": four rows of lines, each thinner, each with its trick icon
 *    (water drop, lens, split mask, sparkle); "far below 193 nm" → whip
 */
import React, { useMemo } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, springAt, springTrack, breathe, rand } from "../../../components/hybrid-kit";
import { FocusLayer, Pill } from "../props/camera";
import { Grade, SVG, FONT, Motes } from "../props/cine";
import { DeskTop, LooseSheet, SteelRuler, LightNib, NibStroke, VBracket, HBracket, WaveRibbon, PaintRoller, SIGNATURE, INK, DUV, HAND } from "../props/printshop";
import { ResolutionChart } from "./S09-HardLimit";
import { TYPE } from "../props/evidence";
import { P3, W3 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

/** sample an "M … C …" path into points (for the roller to follow) */
function samplePath(d: string, per = 24) {
  const n = d.match(/-?\d+(\.\d+)?/g)!.map(Number);
  const pts: { x: number; y: number }[] = [{ x: n[0], y: n[1] }];
  for (let i = 2; i + 5 < n.length; i += 6) {
    const p0 = pts[pts.length - 1];
    const [x1, y1, x2, y2, x3, y3] = n.slice(i, i + 6);
    for (let k = 1; k <= per; k++) {
      const t = k / per, u = 1 - t;
      pts.push({ x: u * u * u * p0.x + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3, y: u * u * u * p0.y + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3 });
    }
  }
  const len = [0];
  for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
  return { pts, len, total: len[len.length - 1] };
}
const at = (s: ReturnType<typeof samplePath>, p: number) => {
  const target = s.total * Math.max(0, Math.min(1, p));
  let i = 1;
  while (i < s.len.length - 1 && s.len[i] < target) i++;
  const f = (target - s.len[i - 1]) / Math.max(1e-6, s.len[i] - s.len[i - 1]);
  return { x: s.pts[i - 1].x + (s.pts[i].x - s.pts[i - 1].x) * f, y: s.pts[i - 1].y + (s.pts[i].y - s.pts[i - 1].y) * f };
};

// layout (world = desk, 1920×1080 at zoom 1)
const CHART_SHEET = { x: 410, y: 230, w: 1100, h: 620 };
const CS = CHART_SHEET.w / 1920;
/** the chart's smear (group E) on the paper = where S09's dive lands */
export const S10_LAND = { x: CHART_SHEET.x + 1405 * CS, y: CHART_SHEET.y + 460 * CS };
const NIB_R = 46;
const ROW1 = 380, ROW2 = 640, X0 = 440, X1 = 1160;
const CARD = { x: 500, y: 250, w: 920, h: 560 };
const SIG = { x: CARD.x + 120, y: CARD.y + 250, s: 0.95 };
const WAVE = { x0: 470, x1: 1540, y: 460, lambda: 260, amp: 58 };
const RULER = { x: 440, y: 560, w: 1140 };
const ROWS = [
  { y: 712, w: 88, icon: "drop" },
  { y: 800, w: 60, icon: "lens" },
  { y: 868, w: 40, icon: "mask" },
  { y: 925, w: 24, icon: "spark" },
] as const;

export const S10PaintRoller: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P3.S10.offset;
  const L = (g: number) => g - o;
  const t = frame;
  const sig = useMemo(() => samplePath(SIGNATURE), []);

  // ── camera ──
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 1.55, fx: S10_LAND.x, fy: S10_LAND.y } },
    { frame: L(W3.you) + 2, value: { z: 1.04, fx: 820, fy: 520 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W3.its) - 6, value: { z: 1.0, fx: 960, fy: 530 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W3.name) + 10, value: { z: 1.12, fx: 960, fy: 520 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W3.forYears) + 4, value: { z: 0.96, fx: 990, fy: 560 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W3.with2) - 6, value: { z: 0.98, fx: 990, fy: 640 }, preset: "TACTILE_WEIGHT" },
  ]);
  const zoom = cam.z * (1 + 0.004 * breathe(frame, fps, 5, "s10"));
  const focus = { x: cam.fx, y: cam.fy };

  // ── chart sheet slides away ──
  const chartOut = springAt(frame, fps, "SNAPPY_POP", L(W3.you) + 4);

  // ── beat a: the light nib ──
  const nibIn = springAt(frame, fps, "SNAPPY_POP", L(W3.draw) - 10);
  const d1 = ease(interpolate(frame, [L(W3.line) - 2, L(W3.line) + 48], [0, 1], clamp));
  const hop = ease(interpolate(frame, [L(W3.light) - 16, L(W3.light) - 2], [0, 1], clamp));
  const d2 = ease(interpolate(frame, [L(W3.light), L(W3.with) - 8], [0, 1], clamp));
  const nibOut = interpolate(frame, [L(W3.its) - 16, L(W3.its) + 4], [0, 1], clamp);
  const nibX = hop < 1 ? (hop > 0 ? X1 + (X0 - X1) * hop : X0 + (X1 - X0) * d1) : X0 + (X1 - X0) * d2;
  const nibY = hop > 0 ? ROW1 + (ROW2 - ROW1) * hop : ROW1;
  const ghost = springAt(frame, fps, "SNAPPY_POP", L(W3.thinner) - 2);
  const cross = springAt(frame, fps, "HEAVY_SLAM", L(W3.with) - 4);
  const brk = springAt(frame, fps, "SNAPPY_POP", L(W3.drawIt) - 4);
  const beatA = 1 - interpolate(frame, [L(W3.its) - 4, L(W3.its) + 16], [0, 1], clamp);

  // ── beat b: agreement + paint roller ──
  const cardIn = springAt(frame, fps, "SNAPPY_POP", L(W3.its) - 2);
  const cardOut = springAt(frame, fps, "SNAPPY_POP", L(W3.forYears) - 2);
  const guide = interpolate(frame, [L(W3.sign) - 6, L(W3.sign) + 22], [0, 1], clamp);
  const rollIn = springAt(frame, fps, "TACTILE_WEIGHT", L(W3.sign) - 4);
  const rollP = ease(interpolate(frame, [L(W3.name) - 4, L(W3.roller) + 34], [0, 1], clamp));
  const rollOut = springAt(frame, fps, "SNAPPY_POP", L(W3.rollerEnd) + 4);
  const sp = at(sig, rollP);
  const start = at(sig, 0);
  const rollX = SIG.x + (rollP > 0 ? sp.x : start.x) * SIG.s + (1 - Math.min(1, rollIn)) * 900 + Math.min(1, rollOut) * 900;
  const rollY = SIG.y + (rollP > 0 ? sp.y : start.y) * SIG.s - (1 - Math.min(1, rollIn)) * 700 - Math.min(1, rollOut) * 500;
  const rollLift = Math.max(rollP <= 0 ? 1 - Math.min(1, rollIn) : 0, rollOut > 0 ? Math.min(1, rollOut) : 0);
  const splat = springAt(frame, fps, "HEAVY_SLAM", L(W3.roller) + 6);

  // ── beat c: deep UV, 193 nm ──
  const rulerIn = springAt(frame, fps, "SNAPPY_POP", L(W3.forYears) + 8);
  const boxIn = springAt(frame, fps, "TACTILE_WEIGHT", L(W3.chip) - 8);
  const reach = ease(interpolate(frame, [L(W3.deep) - 4, L(W3.lightD) + 24], [0, 1], clamp));
  const T193 = L(W3.n193) - 12;
  const phase = -0.11 * Math.min(frame, T193);
  // a crest (sin = −1 → top) near x = 760 for the bracket
  const kx = (WAVE.lambda * (-Math.PI / 2 - phase)) / (Math.PI * 2);
  let crest = WAVE.x0 + kx;
  while (crest < 700) crest += WAVE.lambda;
  while (crest > 700 + WAVE.lambda) crest -= WAVE.lambda;
  const b193 = springAt(frame, fps, "HEAVY_SLAM", L(W3.n193) - 4);
  const pulse = 1 + 0.06 * Math.max(0, Math.sin((frame - L(W3.long)) * 0.3)) * (frame > L(W3.long) && frame < L(W3.long) + 30 ? 1 : 0);

  // ── beat d: tricks, thinner rows ──
  const rowAt = [L(W3.with2) + 2, L(W3.tricks) + 4, L(W3.pushed) - 2, L(W3.amazingly) + 6];
  const far = springAt(frame, fps, "HEAVY_SLAM", L(W3.far) - 2);

  return (
    <TactileStage mode="dayBloom" baseColor="#2A1408" palette={{ shadow: "#1A0A04", accents: ["#FFC77A", DUV, "#B46BFF"] }} vignette={0.55} grain={0.05}>
      <DepthLayer depth="background">
        <FocusLayer zoom={zoom} focus={focus} carry={1} p={1}>
          <DeskTop id="s10desk" />
          {/* the chart print the dive lands on */}
          {chartOut < 1.2 ? (
            <div style={{ position: "absolute", left: CHART_SHEET.x, top: CHART_SHEET.y, width: CHART_SHEET.w, height: CHART_SHEET.h, transform: `translate(${-1500 * Math.min(1.05, chartOut)}px, ${-120 * chartOut}px) rotate(${-8 * chartOut}deg)`, background: "#F7F0E0", boxShadow: "12px 18px 30px rgba(0,0,0,0.35)", overflow: "hidden" }}>
              <div style={{ width: 1920, height: 1080, transform: `scale(${CS})`, transformOrigin: "0 0" }}>
                <ResolutionChart defocus={0} limit={1} t={t} paper />
              </div>
            </div>
          ) : null}
          <svg width={1920} height={1080} style={SVG}>
            {/* beat a */}
            <g opacity={beatA}>
              <NibStroke x0={X0} x1={hop > 0 ? X1 : nibX} y={ROW1} w={NIB_R * 2} fresh={hop > 0 ? 0 : 1} />
              {ghost > 0.01 ? (
                <g opacity={Math.min(1, ghost)}>
                  <line x1={X0} y1={ROW2} x2={X1} y2={ROW2} stroke="#5A4A80" strokeWidth={8} strokeDasharray="22 14" strokeLinecap="round" />
                  <text x={X1 + 60} y={ROW2 + 14} fontFamily={HAND} fontWeight={700} fontSize={46} fill="#5A4A80">thinner?</text>
                </g>
              ) : null}
              {hop >= 1 ? <NibStroke x0={X0} x1={nibX} y={ROW2} w={NIB_R * 2} fresh={1 - d2 * 0.6} /> : null}
              {cross > 0.01 ? (
                <g transform={`translate(${X1 + 175} ${ROW2 - 4}) scale(${Math.min(1.15, cross)})`}>
                  <path d="M -40 -40 L 40 40 M 40 -40 L -40 40" stroke="#D8303A" strokeWidth={14} strokeLinecap="round" />
                </g>
              ) : null}
              <VBracket x={X1 + 90} y0={ROW1 - NIB_R} y1={ROW1 + NIB_R} p={brk} label="as wide as the light" size={40} />
              {nibIn > 0.01 && nibOut < 1 ? <LightNib id="s10nib" x={nibX} y={nibY} r={NIB_R} color="#FFB04A" phase={t * 0.25} lift={Math.max(1 - Math.min(1, nibIn), nibOut)} /> : null}
            </g>
          </svg>
          {/* beat b: agreement card + roller */}
          {cardIn > 0.01 && cardOut < 1.2 ? (
            <svg width={1920} height={1080} style={SVG}>
              <g transform={`translate(${(1 - Math.min(1, cardIn)) * 1400 - cardOut * 1700} ${cardOut * -80}) rotate(${-cardOut * 6} ${CARD.x + CARD.w / 2} ${CARD.y + CARD.h / 2})`}>
                <LooseSheet x={CARD.x} y={CARD.y} w={CARD.w} h={CARD.h} color="#FBF6EA">
                  <text x={CARD.w / 2} y={74} textAnchor="middle" fontFamily={TYPE} fontWeight={700} fontSize={44} letterSpacing={8} fill="#3A2A1A">AGREEMENT</text>
                  {[0, 1, 2, 3].map((k) => <rect key={k} x={80} y={120 + k * 34} width={k === 3 ? 420 : 760} height={12} rx={6} fill="#CFC4AE" />)}
                  <text x={86} y={CARD.h - 120} fontFamily={HAND} fontWeight={700} fontSize={64} fill="#3A2A1A">✕</text>
                  <line x1={150} y1={CARD.h - 112} x2={CARD.w - 90} y2={CARD.h - 112} stroke="#3A2A1A" strokeWidth={4} />
                  <text x={150} y={CARD.h - 70} fontFamily={TYPE} fontWeight={700} fontSize={28} fill="#7A6A50">sign here</text>
                </LooseSheet>
                {/* intended signature (dotted guide) */}
                <g transform={`translate(${SIG.x} ${SIG.y}) scale(${SIG.s})`}>
                  <path d={SIGNATURE} fill="none" stroke="#2B2466" strokeWidth={5} strokeDasharray="4 12" strokeLinecap="round" opacity={0.75 * guide} pathLength={1000} />
                  {/* the roller's smear */}
                  {rollP > 0 ? (
                    <g>
                      <path d={SIGNATURE} fill="none" stroke="#5A20B8" strokeWidth={150} strokeLinecap="round" strokeLinejoin="round" pathLength={1000} strokeDasharray="1000 1000" strokeDashoffset={1000 * (1 - rollP)} opacity={0.95} />
                      <path d={SIGNATURE} fill="none" stroke="#8A52F0" strokeWidth={110} strokeLinecap="round" strokeLinejoin="round" pathLength={1000} strokeDasharray="1000 1000" strokeDashoffset={1000 * (1 - rollP)} opacity={0.6} />
                    </g>
                  ) : null}
                  {splat > 0.01
                    ? Array.from({ length: 14 }, (_, i) => {
                        const p = at(sig, rand(`spl${i}`));
                        const a = rand(`spa${i}`, 0, Math.PI * 2), r = rand(`spr${i}`, 90, 170) * Math.min(1, splat);
                        return <circle key={i} cx={p.x + Math.cos(a) * r} cy={p.y + Math.sin(a) * r} r={rand(`sps${i}`, 6, 18) * Math.min(1, splat)} fill="#5A20B8" opacity={0.9} />;
                      })
                    : null}
                </g>
              </g>
            </svg>
          ) : null}
          {rollIn > 0.01 && rollOut < 1.1 ? (
            <svg width={1920} height={1080} style={SVG}>
              <PaintRoller x={rollX} y={rollY} s={0.95} paint="#6A2ED0" turn={rollP * 900} lift={rollLift} />
            </svg>
          ) : null}
          {/* beat c: ruler, DUV laser box, the wave */}
          <svg width={1920} height={1080} style={SVG}>
            {rulerIn > 0.01 ? <g transform={`translate(0 ${(1 - Math.min(1, rulerIn)) * 600})`}><SteelRuler x={RULER.x} y={RULER.y} w={RULER.w} /></g> : null}
            {boxIn > 0.01 ? (
              <g transform={`translate(${(1 - Math.min(1, boxIn)) * -500} 0)`}>
                <rect x={170} y={WAVE.y - 110} width={300} height={220} rx={18} fill="#000000" opacity={0.35} style={{ filter: "blur(10px)" }} />
                <rect x={150} y={WAVE.y - 120} width={300} height={220} rx={18} fill="#2A2A3A" />
                <rect x={150} y={WAVE.y - 120} width={300} height={40} rx={18} fill="#3A3A50" />
                <text x={290} y={WAVE.y + 10} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={54} fill="#C8C4FF">DUV</text>
                <text x={290} y={WAVE.y + 58} textAnchor="middle" fontFamily={TYPE} fontWeight={700} fontSize={24} fill="#8A86C8">laser</text>
                <rect x={440} y={WAVE.y - 34} width={40} height={68} rx={8} fill="#1A1A28" />
                <circle cx={470} cy={WAVE.y} r={20} fill={DUV} opacity={0.6 + 0.4 * reach} />
              </g>
            ) : null}
            <WaveRibbon id="s10w" x0={WAVE.x0} x1={WAVE.x1} y={WAVE.y} lambda={WAVE.lambda} amp={WAVE.amp} color={DUV} phase={phase} reach={reach} width={9} />
            <g transform={`translate(${crest + WAVE.lambda / 2} ${WAVE.y - WAVE.amp - 34}) scale(${pulse}) translate(${-(crest + WAVE.lambda / 2)} ${-(WAVE.y - WAVE.amp - 34)})`}>
              <HBracket x0={crest} x1={crest + WAVE.lambda} y={WAVE.y - WAVE.amp - 34} color="#3A34C8" label="193 nm" p={b193} size={52} />
            </g>
            {/* beat d: thinner rows with their tricks */}
            {ROWS.map((r, i) => {
              const s0 = rowAt[i];
              const pop = springAt(frame, fps, "SNAPPY_POP", s0);
              if (pop <= 0.01) return null;
              const dd = ease(interpolate(frame, [s0 + 4, s0 + 30], [0, 1], clamp));
              const x0 = 640, x1 = 1380;
              return (
                <g key={i}>
                  <g transform={`translate(560 ${r.y}) scale(${Math.min(1.1, pop)})`}>
                    <TrickIcon kind={r.icon} />
                  </g>
                  <NibStroke x0={x0} x1={x0 + (x1 - x0) * dd} y={r.y} w={r.w} color={INK} fresh={1 - dd} />
                  {dd > 0 && dd < 1 ? <circle cx={x0 + (x1 - x0) * dd} cy={r.y} r={r.w * 0.62} fill="#FFFFFF" opacity={0.9} style={{ filter: "blur(3px)" }} /> : null}
                </g>
              );
            })}
            {rowAt.length && springAt(frame, fps, "SNAPPY_POP", rowAt[1]) > 0.01 ? (
              <g opacity={Math.min(1, springAt(frame, fps, "SNAPPY_POP", rowAt[1]))}>
                <line x1={1470} y1={690} x2={1470} y2={930} stroke="#2A6A3A" strokeWidth={8} strokeLinecap="round" />
                <path d="M 1450 905 L 1470 940 L 1490 905" fill="none" stroke="#2A6A3A" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
                <text x={1500} y={826} fontFamily={HAND} fontWeight={700} fontSize={40} fill="#2A6A3A">thinner</text>
              </g>
            ) : null}
          </svg>
          <Motes seed="s10m" n={34} color="#FFE6B8" t={t} area={{ x: 0, y: 0, w: 1920, h: 1080 }} size={2.2} opacity={0.35} />
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="foreground">
        <Pill frame={frame} fps={fps} at={L(W3.deep) - 4} out={L(W3.with2) - 8} x={960} y={78} size={50} color="#C8C4FF" bg="rgba(20,16,60,0.86)">
          deep ultraviolet
        </Pill>
        {far > 0.01 ? (
          <Pill frame={frame} fps={fps} at={L(W3.far) - 2} x={1500} y={1000} size={44} color="#9AF0A8" bg="rgba(10,40,20,0.86)">
            far below 193 nm
          </Pill>
        ) : null}
        <Grade shadows="#1A0A20" highlights="#FFE6A8" strength={0.35} />
      </DepthLayer>
    </TactileStage>
  );
};

/** small icons for the DUV tricks */
const TrickIcon: React.FC<{ kind: "drop" | "lens" | "mask" | "spark" }> = ({ kind }) => {
  switch (kind) {
    case "drop":
      return (
        <g>
          <path d="M 0 -40 C 18 -14, 28 2, 28 16 C 28 32, 15 42, 0 42 C -15 42, -28 32, -28 16 C -28 2, -18 -14, 0 -40 Z" fill="#5AB8F0" />
          <ellipse cx={-9} cy={12} rx={6} ry={10} fill="#FFFFFF" opacity={0.8} />
        </g>
      );
    case "lens":
      return (
        <g>
          <ellipse cx={0} cy={0} rx={16} ry={38} fill="#BEE8FF" stroke="#4A6A8A" strokeWidth={5} />
          <ellipse cx={-5} cy={-12} rx={4} ry={12} fill="#FFFFFF" opacity={0.8} />
        </g>
      );
    case "mask":
      return (
        <g>
          <rect x={-34} y={-30} width={30} height={60} rx={4} fill="#2A2A3A" />
          <rect x={4} y={-30} width={30} height={60} rx={4} fill="#2A2A3A" />
          {[0, 1, 2].map((k) => <rect key={k} x={-30 + k * 9} y={-24} width={4} height={48} fill="#D8D4FF" />)}
          {[0, 1, 2].map((k) => <rect key={`b${k}`} x={13 + k * 9} y={-24} width={4} height={48} fill="#D8D4FF" />)}
        </g>
      );
    default:
      return <path d="M 0 -38 L 9 -9 L 38 0 L 9 9 L 0 38 L -9 9 L -38 0 L -9 -9 Z" fill="#FFC24A" stroke="#C88A1A" strokeWidth={3} />;
  }
};

