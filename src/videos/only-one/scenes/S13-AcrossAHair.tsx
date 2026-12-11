/**
 * S13 · Six Thousand Across a Hair (global 7890–8516, offset 7890) — Part 4 opens on S12's last frame.
 * S12 keeps running underneath (same desk, pen, fine lines); this scene drives its camera and adds layers.
 * "With it, you can draw lines": the title and the waves fade, the camera settles on the hair-fine lines.
 * "about 13 nanometers wide": a brass reading loupe slides over them; inside, one line is bracketed "13 nm".
 * "6,000 of them…": a single human hair drifts down onto the paper; the loupe glides onto it (the hair is a
 * thick brown band under the lens). "…side by side": the camera dives through the lens; violet lines stack
 * across the hair's width while a counter runs to 6,000. "would fit across a single human hair": the band is
 * full edge to edge, bracket "1 human hair". Whip (left) → S14.
 */
import React from "react";
import { Sequence, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { springAt, springTrack } from "../../../components/hybrid-kit";
import { Pill, commas } from "../props/camera";
import { Loupe, HairStrand, HairBand, HAIR_W } from "../props/absorb";
import { VBracket, INK, EUV, PAPER } from "../props/printshop";
import { S12FinerPen, s12Cam } from "./S12-FinerPen";
import { P3, P4, W3, W4 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

/** S12's hair-fine lines (world): rows y = 750 + 14 i, from x 300 to 1200, stroke 2.4 */
const ROWS = Array.from({ length: 10 }, (_, i) => ({ y: 750 + i * 14, s: W3.extreme + 6 + i * 6 }));
const LINE_X0 = 300;
const LOUPE_R = 170;
const M = 10; // loupe magnification
const C1 = { x: 820, y: 813 }; // over the lines (between rows 4 and 5)
const C2 = { x: 1250, y: 478 }; // clean paper where the hair lands
const HAIR_AT = { x: 1250, y: 478 };
const N_FILL = 64;

export const S13AcrossAHair: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P4.S13.offset;
  const L = (g: number) => g - o;
  const g = frame + o; // global frame

  // ── camera (starts exactly where S12 ended) ──
  const start = s12Cam(P3.S12.duration, fps);
  const cam = springTrack(frame, fps, [
    { frame: 0, value: start },
    { frame: L(W4.draw) - 14, value: { z: 1.6, fx: 760, fy: 805 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W4.about) - 8, value: { z: 2.0, fx: C1.x, fy: C1.y }, preset: "TACTILE_WEIGHT" },
    { frame: L(W4.six) + 6, value: { z: 2.1, fx: C2.x, fy: C2.y }, preset: "TACTILE_WEIGHT" },
    { frame: L(W4.of) - 18, value: { z: 7.2, fx: C2.x, fy: C2.y }, preset: "TACTILE_WEIGHT" },
    { frame: L(W4.human) - 10, value: { z: 7.6, fx: C2.x, fy: C2.y + 4 }, preset: "TACTILE_WEIGHT" },
  ]);
  const fade = ease(interpolate(frame, [L(W4.with) - 4, L(W4.lines) + 10], [0, 1], clamp));

  // ── loupe: slides in, then glides to the hair ──
  const inP = springAt(frame, fps, "TACTILE_WEIGHT", L(W4.lines) - 10);
  const moveP = springAt(frame, fps, "TACTILE_WEIGHT", L(W4.six) + 10);
  const lx = 1650 + (C1.x - 1650) * Math.min(1.02, inP) + (C2.x - C1.x) * Math.min(1.02, moveP);
  const ly = 1180 + (C1.y - 1180) * Math.min(1.02, inP) + (C2.y - C1.y) * Math.min(1.02, moveP);
  const lift = Math.max(0, 1 - inP) * 0.6 + Math.sin(Math.PI * Math.min(1, moveP)) * 0.35;

  // ── the hair drifts down ──
  const fall = springAt(frame, fps, "HEAVY_SLAM", L(W4.six) - 6);
  const hairDrop = (1 - Math.min(1, fall)) * -900;
  const hairLift = Math.max(0, 1 - fall);

  // ── lines filling the hair ──
  const fill = interpolate(frame, [L(W4.of) - 4, L(W4.would) - 6], [0, 1], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 2.2) });
  const count = Math.round(6000 * fill);
  const bracket = springAt(frame, fps, "SNAPPY_POP", L(W4.human) - 6);
  const glowAll = springAt(frame, fps, "SNAPPY_POP", L(W4.hair) - 4);
  const b13 = springAt(frame, fps, "HEAVY_SLAM", L(W4.n13) - 2);
  const b13out = interpolate(frame, [L(W4.six) - 10, L(W4.six) + 6], [1, 0], clamp);

  // lens content: world point → lens-local
  const toLens = (p: { x: number; y: number }) => ({ x: (p.x - lx) * M, y: (p.y - ly) * M });
  const bandY = (HAIR_AT.y + hairDrop - ly) * M; // hair centre line in lens px
  const bandH = HAIR_W * M;
  const R = LOUPE_R;

  const lens = (
    <g>
      <rect x={-R} y={-R} width={2 * R} height={2 * R} fill={PAPER} />
      {/* magnified grid paper */}
      {Array.from({ length: 9 }, (_, i) => {
        const wx = Math.floor((lx - R / M) / 40) * 40 + i * 40;
        const wy = Math.floor((ly - R / M) / 40) * 40 + i * 40;
        return (
          <g key={i}>
            <line x1={(wx - lx) * M} y1={-R} x2={(wx - lx) * M} y2={R} stroke="#9EB8D8" strokeWidth={8} opacity={0.4} />
            <line x1={-R} y1={(wy - ly) * M} x2={R} y2={(wy - ly) * M} stroke="#9EB8D8" strokeWidth={8} opacity={0.4} />
          </g>
        );
      })}
      {/* paper fibres */}
      {Array.from({ length: 14 }, (_, i) => {
        const a = toLens({ x: 700 + ((i * 97) % 700), y: 380 + ((i * 53) % 520) });
        return <path key={i} d={`M ${a.x} ${a.y} q 30 ${10 + (i % 3) * 8} 70 ${-6}`} stroke="#D8C8A8" strokeWidth={3} fill="none" opacity={0.6} />;
      })}
      {/* the EUV lines, magnified ×10 */}
      {ROWS.map((r, i) => {
        const p = ease(interpolate(g, [r.s, r.s + 40], [0, 1], clamp));
        if (p <= 0) return null;
        const a = toLens({ x: LINE_X0, y: r.y });
        const w = 900 * p * M;
        return (
          <g key={i}>
            <rect x={a.x} y={a.y - 12} width={w} height={24} rx={8} fill={INK} opacity={0.92} />
            <rect x={a.x} y={a.y - 12} width={w} height={6} rx={3} fill="#FFFFFF" opacity={0.1} />
          </g>
        );
      })}
      {b13 * b13out > 0.01 ? (() => {
        const a = toLens({ x: 0, y: ROWS[4].y });
        return <VBracket x={58} y0={a.y - 12} y1={a.y + 12} color="#D8303A" label="13 nm" p={b13 * b13out} size={34} />;
      })() : null}
      {/* the hair, magnified */}
      {fall > 0.01 ? (
        <g opacity={Math.min(1, fall * 3)}>
          <HairBand id="s13hb" y0={bandY - bandH / 2} h={bandH} x0={-R - 40} x1={R + 40} />
        </g>
      ) : null}
      {/* 6,000 lines stacking across its width */}
      {fill > 0
        ? Array.from({ length: N_FILL }, (_, i) => {
            const u = (i + 0.5) / N_FILL;
            const k = Math.max(0, Math.min(1, fill * (N_FILL + 6) - i));
            if (k <= 0) return null;
            const y = bandY - bandH / 2 + u * bandH;
            return (
              <g key={i}>
                <rect x={-R - 40} y={y - 0.13} width={(2 * R + 80) * k} height={0.26} fill={glowAll > 0.01 ? "#F2DCFF" : "#C98BFF"} opacity={0.82} />
              </g>
            );
          })
        : null}
      {glowAll > 0.01 ? <rect x={-R - 40} y={bandY - bandH / 2} width={2 * R + 80} height={bandH} fill={EUV} opacity={0.08 * Math.min(1, glowAll)} style={{ mixBlendMode: "screen" }} /> : null}
      {bracket > 0.01 ? (
        <g opacity={Math.min(1, bracket * 2)}>
          <path d={`M ${-R * 0.34 - 3} ${bandY - bandH / 2} L ${-R * 0.34} ${bandY - bandH / 2} L ${-R * 0.34} ${bandY + bandH / 2} L ${-R * 0.34 - 3} ${bandY + bandH / 2}`} fill="none" stroke="#FFE36A" strokeWidth={0.9} strokeLinejoin="round" />
        </g>
      ) : null}
    </g>
  );

  const world = (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      {fall > 0.01 ? (
        <g transform={`translate(${-hairDrop * 0.12} ${hairDrop}) rotate(${hairLift * -14} ${HAIR_AT.x} ${HAIR_AT.y})`}>
          <HairStrand at={HAIR_AT} lift={hairLift} />
        </g>
      ) : null}
      {inP > 0.005 ? (
        <Loupe id="s13lp" x={lx} y={ly} R={R} lift={lift}>
          {lens}
        </Loupe>
      ) : null}
    </svg>
  );

  // screen-space: counter + hair label
  const screen = (
    <>
      {fill > 0.001 ? (
        <Pill frame={frame} fps={fps} at={L(W4.of) - 6} x={960} y={130} size={64} color="#F2DCFF" bg="rgba(26,10,46,0.88)" mono>
          {commas(count)} lines
        </Pill>
      ) : null}
      {bracket > 0.01 ? (
        <Pill frame={frame} fps={fps} at={L(W4.human) - 4} x={960} y={960} size={52} color="#FFE9A8" bg="rgba(40,20,8,0.85)">
          1 human hair
        </Pill>
      ) : null}
    </>
  );

  return (
    <Sequence from={-P3.S12.duration} name="S12-continues">
      <S12FinerPen ext={{ cam, fade, world, screen }} />
    </Sequence>
  );
};
