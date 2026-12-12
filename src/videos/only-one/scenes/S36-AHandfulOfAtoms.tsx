/**
 * S36 · A Handful of Atoms (global 21610–21990, offset 21610) — the zDive lands straight down on one die, flat,
 * graphite around it, a cyan measurement HUD. The layer below (S34's cyan pads) waits with the dashed outline of
 * where the lines belong. "every layer landing on the last": S34's violet gate lines slide in along the scan and
 * snap exactly into the outline (✓ on target, the callback to S34's ✕), then layer after layer lands from alternate
 * sides (amber wires, mint vias, rose top metal, a pale cap), each a snap and a counter tick. "within a couple of
 * nanometers": the camera pushes onto one corner where a violet line sits over a cyan pad; a caliper marks the edge
 * gap: ≈ 2 nm. "That's just a handful of atoms": push on until the edges dissolve into atoms: the violet line's last
 * column against the pad's, and across the gap 8 atoms light up one by one: 2 nm ≈ 8 atoms. Whip left to S37.
 */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, springAt, springTrack, rgba } from "../../../components/hybrid-kit";
import { Pill } from "../props/camera";
import { Grade, SVG, Bokeh, FONT } from "../props/cine";
import { PATTERN } from "../props/litho";
import { VIOLET } from "../props/lightroad";
import { CYAN, AMBER } from "../props/precision";
import { P10, W10 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
type R = { x: number; y: number; w: number; h: number };

/** die square: unit 1000 → screen */
const D = { x: 580, y: 160, s: 0.76 };
const PADS = PATTERN.slice(0, 3).concat(PATTERN.slice(10, 17));
const GATES_R = PATTERN.slice(3, 10);
/** the later layers (unit space) */
const WIRES: R[] = [150, 360, 580, 790].map((y) => ({ x: 90, y, w: 820, h: 22 }));
const VIAS: R[] = Array.from({ length: 14 }, (_, i) => ({ x: 128 + (i % 7) * 120 + 4, y: i < 7 ? 156 : 785, w: 26, h: 26 }));
const TOP: R[] = [{ x: 100, y: 230, w: 800, h: 70 }, { x: 100, y: 700, w: 800, h: 70 }, { x: 440, y: 100, w: 120, h: 800 }];
const CAP: R[] = [{ x: 40, y: 40, w: 920, h: 920 }];
const LAYERS: { rs: R[]; fill: string; edge: string; from: number; name: string; o: number }[] = [
  { rs: GATES_R, fill: VIOLET, edge: "#E9C4FF", from: 1, name: "lines", o: 0.95 },
  { rs: WIRES, fill: AMBER, edge: "#FFE6A8", from: -1, name: "wires", o: 0.85 },
  { rs: VIAS, fill: "#7FF5C8", edge: "#D8FFF0", from: 1, name: "vias", o: 0.95 },
  { rs: TOP, fill: "#FF8AC8", edge: "#FFD8EE", from: -1, name: "top metal", o: 0.7 },
  { rs: CAP, fill: "#BFD4FF", edge: "#FFFFFF", from: 1, name: "cap", o: 0.12 },
];
/** the measured corner (unit space): gate line 3's right edge over pad 3 (clear of the later layers) */
const E = { u: 128 + 2 * 120 + 34, v: 640 + 25 };
const EP = { x: D.x + E.u * D.s, y: D.y + E.v * D.s };
const N_ATOMS = 8;

const Atom: React.FC<{ x: number; y: number; r: number; c: string; grad: string; hi?: number }> = ({ x, y, r, c, grad, hi = 0 }) => (
  <g>
    {hi > 0.01 ? <circle cx={x} cy={y} r={r * 1.5} fill={c} opacity={0.35 * hi} style={{ filter: "blur(10px)" }} /> : null}
    <circle cx={x} cy={y} r={r} fill={`url(#${grad})`} />
  </g>
);
const AtomGrad: React.FC<{ id: string; c: string }> = ({ id, c }) => (
  <radialGradient id={id} cx="0.35" cy="0.3" r="0.75">
    <stop offset="0" stopColor="#FFFFFF" />
    <stop offset="0.3" stopColor={c} />
    <stop offset="1" stopColor="#0A0E1C" />
  </radialGradient>
);

export const S36AHandfulOfAtoms: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P10.S36.offset;
  const L = (g: number) => g - o;

  // ── layer landings ──
  const lands = [L(W10.every) + 2, L(W10.layer) + 2, L(W10.landing) + 4, L(W10.landing) + 26, L(W10.last) - 4];
  const landK = lands.map((at) => springAt(frame, fps, "HEAVY_SLAM", at - 10));
  const count = 1 + lands.filter((at) => frame >= at).length;
  const outlineO = interpolate(frame, [lands[0] - 4, lands[0] + 10], [1, 0], clamp);
  const okP = springAt(frame, fps, "SNAPPY_POP", lands[0]) * interpolate(frame, [L(W10.within) - 10, L(W10.within) + 6], [1, 0], clamp);

  // ── camera: the whole die → the corner (caliper) → the atoms ──
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 1.0 } },
    { frame: L(W10.within) - 8, value: { z: 4.2 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W10.thats) - 6, value: { z: 14 }, preset: "TACTILE_WEIGHT" },
  ]);
  const zoom = cam.z * (1 + 0.006 * Math.sin(frame / 30));
  const carry = interpolate(zoom, [1, 2.4], [0, 1], clamp);
  const focus = { x: 960 + (EP.x - 960) * carry, y: 540 + (EP.y - 540) * carry };
  const world = { transform: `translate(960px, 540px) scale(${zoom}) translate(${-focus.x}px, ${-focus.y}px)`, transformOrigin: "0 0" } as const;
  const calP = springAt(frame, fps, "SNAPPY_POP", L(W10.couple) - 6) * interpolate(frame, [L(W10.thats) - 14, L(W10.thats) + 4], [1, 0], clamp);
  const atomsO = interpolate(zoom, [7, 12], [0, 1], clamp);
  const worldO = 1 - interpolate(zoom, [9, 13], [0, 1], clamp);
  const atomS = 0.55 + 0.45 * atomsO;
  const lit = (k: number) => springAt(frame, fps, "SNAPPY_POP", L(W10.handful) - 10 + k * 5);
  const bracketP = springAt(frame, fps, "SNAPPY_POP", L(W10.handful) + 30);

  // the atom view (screen space): violet line ends at e1, the pad's edge at e2 = e1 + 8 atoms
  const d = 64, r = 27;
  const e1 = 960 - (N_ATOMS * d) / 2, e2 = e1 + N_ATOMS * d;
  const colsV = Array.from({ length: 12 }, (_, i) => e1 - d / 2 - i * d);
  const colsC = Array.from({ length: 22 }, (_, i) => e2 - d / 2 - i * d);

  const drawRs = (rs: R[], fill: string, edge: string, dx: number, op: number, key: string) => (
    <g key={key} transform={`translate(${dx} 0)`} opacity={op}>
      {rs.map((q, i) => <rect key={`s${i}`} x={q.x + 8} y={q.y + 10} width={q.w} height={q.h} rx={6} fill="#04060C" opacity={0.35} />)}
      {rs.map((q, i) => <rect key={i} x={q.x} y={q.y} width={q.w} height={q.h} rx={6} fill={fill} />)}
      {rs.map((q, i) => <rect key={`e${i}`} x={q.x + 3} y={q.y + 3} width={Math.max(0, q.w - 6)} height={Math.min(8, q.h * 0.3)} rx={3} fill={edge} opacity={0.55} />)}
    </g>
  );

  return (
    <TactileStage mode="voidNight" baseColor="#0E1018" palette={{ shadow: "#05060A", accents: [CYAN, VIOLET, AMBER] }} vignette={0.45} grain={0.05}>
      <DepthLayer depth="background">
        <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, #232838 0%, #12141C 60%, #07080C 100%)" }} />
        <Bokeh seed="s36bg" n={10} colors={[CYAN, "#FFFFFF", VIOLET]} rMin={30} rMax={80} opacity={0.18} blur={14} drift={frame * 0.15} />
      </DepthLayer>
      <DepthLayer depth="subject">
        <AbsoluteFill style={{ ...world, opacity: worldO, filter: zoom > 8 ? `blur(${(zoom - 8) * 0.8}px)` : undefined }}>
          <svg width={1920} height={1080} style={SVG}>
            {/* neighbouring dies + scribe lanes */}
            {[-1, 0, 1].map((i) => [-1, 0, 1].map((j) => (
              <rect key={`${i}${j}`} x={D.x + i * 820 - 20} y={D.y + j * 820 - 20} width={800} height={800} rx={10} fill={i === 0 && j === 0 ? "#2A3352" : "#20273E"} stroke="#3A4668" strokeWidth={3} />
            )))}
            {/* faint die texture */}
            <g transform={`translate(${D.x} ${D.y}) scale(${D.s})`}>
              {Array.from({ length: 25 }, (_, i) => <rect key={i} x={0} y={i * 40} width={1000} height={1} fill="#6A7AA8" opacity={0.18} />)}
              {Array.from({ length: 25 }, (_, i) => <rect key={`v${i}`} x={i * 40} y={0} width={1} height={1000} fill="#6A7AA8" opacity={0.18} />)}
              {/* layer 1: the cyan pads */}
              {drawRs(PADS, "#3FE0FF", "#D8FBFF", 0, 0.95, "pads")}
              {/* where the lines belong */}
              {outlineO > 0.01 ? (
                <g opacity={outlineO}>
                  {GATES_R.map((q, k) => <rect key={k} x={q.x} y={q.y} width={q.w} height={q.h} rx={6} fill="none" stroke="#FFFFFF" strokeWidth={8} strokeDasharray="22 16" />)}
                </g>
              ) : null}
              {LAYERS.map((ly, k) => {
                const p = landK[k];
                if (frame < lands[k] - 10) return null;
                const dx = (1 - Math.min(1, p)) * 1100 * ly.from + (p > 1 ? (p - 1) * -40 * ly.from : 0);
                return drawRs(ly.rs, ly.fill, ly.edge, dx, ly.o * Math.min(1, p * 2), `ly${k}`);
              })}
              {/* the snap flash on each landing */}
              {lands.map((at, k) => (frame >= at && frame < at + 14 ? <rect key={k} x={0} y={0} width={1000} height={1000} fill="#FFFFFF" opacity={0.18 * (1 - (frame - at) / 14)} /> : null))}
            </g>
            {/* caliper on the corner */}
            {calP > 0.01 ? (
              <g opacity={Math.min(1, calP)} transform={`translate(${EP.x} ${EP.y})`}>
                <line x1={0} y1={-34} x2={0} y2={34} stroke="#FFFFFF" strokeWidth={1.4} />
                <line x1={3} y1={-34} x2={3} y2={34} stroke={CYAN} strokeWidth={1.4} />
                <path d="M -6 -26 L 0 -26 M 9 -26 L 3 -26" stroke={CYAN} strokeWidth={0.7} />
                <path d="M -3 -28 L 0 -26 L -3 -24 M 6 -28 L 3 -26 L 6 -24" fill="none" stroke={CYAN} strokeWidth={0.6} />
                <rect x={8} y={-40} width={30} height={12} rx={6} fill="rgba(6,20,34,0.9)" stroke={CYAN} strokeWidth={0.6} />
                <text x={23} y={-31.2} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={8} fill="#E8FBFF">≈ 2 nm</text>
              </g>
            ) : null}
          </svg>
        </AbsoluteFill>
        {/* the atoms */}
        {atomsO > 0.01 ? (
          <AbsoluteFill style={{ opacity: atomsO, transform: `scale(${atomS})`, transformOrigin: "960px 540px" }}>
            <svg width={1920} height={1080} style={SVG}>
              <defs><AtomGrad id="s36-ac" c="#3FE0FF" /><AtomGrad id="s36-av" c={VIOLET} /></defs>
              {/* the pad (cyan) below, the line (violet) above, both ending in a clean edge */}
              {[0, 1, 2, 3, 4].map((row) => colsC.map((x, i) => (
                <Atom key={`c${row}-${i}`} x={x + (row % 2 ? d / 2 : 0)} y={640 + row * d * 0.86} r={r} c="#3FE0FF" grad="s36-ac" hi={row === 0 && x > e1 && x < e2 ? lit(Math.round((x - e1) / d - 0.5)) : 0} />
              )))}
              {[0, 1, 2, 3, 4].map((row) => colsV.map((x, i) => (
                <Atom key={`v${row}-${i}`} x={x - (row % 2 ? d / 2 : 0)} y={560 - row * d * 0.86} r={r} c={VIOLET} grad="s36-av" />
              )))}
              {/* the two edges */}
              <line x1={e1} y1={120} x2={e1} y2={1000} stroke="#E9C4FF" strokeWidth={4} strokeDasharray="14 10" opacity={0.8} />
              <line x1={e2} y1={120} x2={e2} y2={1000} stroke={CYAN} strokeWidth={4} strokeDasharray="14 10" opacity={0.8} />
              <text x={e1 - 16} y={1040} textAnchor="end" fontFamily={FONT} fontWeight={900} fontSize={30} fill="#E9C4FF">the line's edge</text>
              <text x={e2 + 16} y={1040} fontFamily={FONT} fontWeight={900} fontSize={30} fill="#BFF4FF">the layer below</text>
              {/* count the gap */}
              {Array.from({ length: N_ATOMS }, (_, k) => {
                const p = lit(k);
                if (p <= 0.01) return null;
                const x = e1 + d / 2 + k * d;
                return (
                  <g key={k} transform={`translate(${x} 600) scale(${Math.min(1.1, p)})`} opacity={Math.min(1, p * 2)}>
                    <circle r={18} fill="rgba(6,20,34,0.9)" stroke={CYAN} strokeWidth={3} />
                    <text y={8} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={22} fill="#E8FBFF">{k + 1}</text>
                  </g>
                );
              })}
              {bracketP > 0.01 ? (
                <g opacity={Math.min(1, bracketP)}>
                  <path d={`M ${e1} 160 L ${e1} 140 L ${e2} 140 L ${e2} 160`} fill="none" stroke={CYAN} strokeWidth={5} />
                  <rect x={960 - 90} y={100} width={180} height={64} rx={32} fill="rgba(6,20,34,0.92)" stroke={CYAN} strokeWidth={3} />
                  <text x={960} y={145} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill="#E8FBFF">2 nm</text>
                </g>
              ) : null}
            </svg>
          </AbsoluteFill>
        ) : null}
      </DepthLayer>
      <DepthLayer depth="foreground">
        {frame >= lands[0] - 10 && frame < L(W10.within) + 10 ? (
          <div style={{ position: "absolute", left: 90, top: 90, fontFamily: FONT, fontWeight: 900, color: "#BFEFFF", opacity: interpolate(frame, [lands[0] - 10, lands[0], L(W10.within), L(W10.within) + 10], [0, 1, 1, 0], clamp) }}>
            <div style={{ fontSize: 26, letterSpacing: 3 }}>LAYER</div>
            <div style={{ fontSize: 110, lineHeight: 1, color: "#FFFFFF", fontVariantNumeric: "tabular-nums", textShadow: `0 0 24px ${rgba(CYAN, 0.6)}` }}>{count}</div>
            <div style={{ fontSize: 28, color: CYAN }}>{LAYERS[Math.max(0, Math.min(4, count - 2))].name}</div>
          </div>
        ) : null}
        {okP > 0.01 ? (
          <div style={{ position: "absolute", left: 1500, top: 120, transform: `scale(${Math.min(1.1, okP)})`, opacity: Math.min(1, okP * 2), padding: "10px 26px", borderRadius: 999, background: "rgba(6,20,34,0.88)", border: "3px solid #7FF5C8", color: "#D8FFF0", fontFamily: FONT, fontWeight: 900, fontSize: 44 }}>
            ✓ on target
          </div>
        ) : null}
        <Pill frame={frame} fps={fps} at={L(W10.atoms) - 6} x={960} y={960} color="#E8FBFF" bg="rgba(6,20,34,0.9)" size={50}>
          2 nm ≈ 8 atoms
        </Pill>
        <Grade shadows="#05060A" highlights="#BFEFFF" strength={0.18} />
      </DepthLayer>
    </TactileStage>
  );
};
