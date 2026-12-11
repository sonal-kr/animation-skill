/**
 * S12 · A Finer Pen (global 7215–7890, offset 7215) — Part 3's last scene. Top-down on the same drafting desk.
 * Lands on the four-pass sheet from S11 (stamp and roller lying beside it).
 * "They needed a finer pen": the sheet, stamp and roller are swept off; a slim black case slides in and opens:
 * a needle-thin pen on violet velvet, its tip glowing.
 * "So they picked light just 13.5 nanometers long": the pen lifts out and lies down at left; a tiny violet wave
 * runs from its tip; bracket "13.5 nm". The old 193 nm wave fades in above for comparison.
 * "14 times shorter": dashed guides drop from one 193 nm wave; the 14 tiny waves inside it are counted 1…14.
 * "Extreme ultraviolet.": the tip blazes, the title slams in, and the pen starts drawing hair-fine lines
 * (Part 4 continues: "With it, you can draw lines about 13 nanometers wide…").
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, springAt, springTrack, breathe, threePhaseEntry } from "../../../components/hybrid-kit";
import { FocusLayer, Pill } from "../props/camera";
import { Grade, SVG, FONT, Motes, Flare } from "../props/cine";
import { DeskTop, PaintRoller, NeedlePen, PenCase, WaveRibbon, HBracket, DUV, EUV, INK } from "../props/printshop";
import { PASS_COL, PASS_OFF, N_LINES, ERR_SHIFT, lineU, LINE_W } from "./S11-FourTimes";
import { P3, W3 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

const SHEET = { x: 560, y: 250, w: 800, h: 580 };
const CASE = { x: 520, y: 430, w: 880, h: 170 };
const PEN_LEN = 540;
const PEN_IN = { x: CASE.x + 170, y: CASE.y + CASE.h / 2 };
const ROW_D = { y: 360, x0: 300, x1: 1640, lambda: 420, amp: 70 };
const ROW_E = { y: 660, x1: 1640, lambda: 420 / 14.3, amp: 16 };
const PEN_OUT = { x: 290 - PEN_LEN, y: ROW_E.y };
const SPAN = { a: 720, b: 720 + 420 };

/** Part 4's S13 re-uses this scene past its end (frame > duration): it drives the camera, fades the waves +
 *  title, and adds its own world / screen layers. */
export type S12Ext = { cam?: { z: number; fx: number; fy: number }; fade?: number; world?: React.ReactNode; screen?: React.ReactNode };

/** S12's camera (local frames); S13 starts from its value at the last frame. */
export function s12Cam(frame: number, fps: number) {
  const L = (g: number) => g - P3.S12.offset;
  const END = P3.S12.duration;
  return springTrack(frame, fps, [
    { frame: 0, value: { z: 1.36, fx: 960, fy: 540 } },
    { frame: L(W3.needed) - 4, value: { z: 1.0, fx: 960, fy: 540 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W3.pen) - 8, value: { z: 1.22, fx: 960, fy: 500 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W3.so) + 4, value: { z: 0.98, fx: 960, fy: 520 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W3.fourteen) - 10, value: { z: 1.1, fx: 960, fy: 540 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W3.extreme) - 20, value: { z: 1.0, fx: 900, fy: 600 }, preset: "TACTILE_WEIGHT" },
    { frame: END - 60, value: { z: 1.3, fx: 620, fy: 700 }, preset: "TACTILE_WEIGHT" },
  ]);
}

export const S12FinerPen: React.FC<{ ext?: S12Ext }> = ({ ext }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P3.S12.offset;
  const L = (g: number) => g - o;
  const t = frame;
  const fade = ext?.fade ?? 0;

  // ── camera ──
  const cam = ext?.cam ?? s12Cam(frame, fps);
  const zoom = cam.z * (1 + 0.004 * breathe(frame, fps, 5, "s12"));
  const focus = { x: cam.fx, y: cam.fy };

  // ── sweep the old tools away, the case slides in and opens ──
  const sweep = springAt(frame, fps, "SNAPPY_POP", L(W3.needed) - 2);
  const caseIn = springAt(frame, fps, "TACTILE_WEIGHT", L(W3.finer) - 14);
  const open = ease(interpolate(frame, [L(W3.pen) - 4, L(W3.pen) + 14], [0, 1], clamp));
  const caseOut = springAt(frame, fps, "SNAPPY_POP", L(W3.picked) + 14);
  const penGlowIdle = open * (0.55 + 0.1 * Math.sin(t * 0.3));

  // ── the pen lifts out and lies down at left ──
  const lift = interpolate(frame, [L(W3.so) - 4, L(W3.so) + 10, L(W3.picked) + 12, L(W3.lightE) + 4], [0, 1, 1, 0], clamp);
  const move = springAt(frame, fps, "TACTILE_WEIGHT", L(W3.so) + 6);
  const mv = Math.min(1.02, move);
  const penX = PEN_IN.x + (PEN_OUT.x - PEN_IN.x) * mv;
  const penY = PEN_IN.y + (PEN_OUT.y - PEN_IN.y) * mv;
  const tipX = penX + PEN_LEN;
  const blaze = springAt(frame, fps, "HEAVY_SLAM", L(W3.extreme) - 2);
  const penGlow = Math.max(penGlowIdle, frame > L(W3.lightE) - 4 ? 0.8 : 0) + 0.9 * Math.min(1.2, blaze);

  // ── waves ──
  const euvReach = ease(interpolate(frame, [L(W3.lightE) - 2, L(W3.n13) + 10], [0, 1], clamp));
  const ePhaseFree = -0.45 * frame;
  const FREEZE = L(W3.n13) - 6;
  const ePhase = -0.45 * Math.min(frame, FREEZE);
  const duvIn = interpolate(frame, [L(W3.just) - 6, L(W3.n13) + 4], [0, 1], clamp);
  // 193 nm wave: crest at SPAN.a
  const dPhase = -Math.PI / 2 - (2 * Math.PI * (SPAN.a - ROW_D.x0)) / ROW_D.lambda;
  const b13 = springAt(frame, fps, "HEAVY_SLAM", L(W3.n13) - 2);
  const b193 = springAt(frame, fps, "SNAPPY_POP", L(W3.just) + 8);
  // EUV crests inside the 193 span
  const ex0 = tipX;
  const crests: number[] = [];
  {
    let x = ex0 + (ROW_E.lambda * (-Math.PI / 2 - ePhase)) / (2 * Math.PI);
    while (x > SPAN.a) x -= ROW_E.lambda;
    while (x < SPAN.a) x += ROW_E.lambda;
    for (; x <= SPAN.b + 0.5 && crests.length < 14; x += ROW_E.lambda) crests.push(x);
  }
  const bk = crests.find((c) => c > 560) ?? crests[0];
  const guides = springAt(frame, fps, "SNAPPY_POP", L(W3.fourteen) - 8);
  const count = Math.max(0, Math.min(14, Math.floor((frame - (L(W3.fourteen) - 2)) / 4) + 1));
  const x14 = springAt(frame, fps, "HEAVY_SLAM", L(W3.shorter) - 2);
  const dimWaves = 1 - 0.55 * Math.min(1, blaze);

  // ── after "Extreme ultraviolet": hair-fine lines drawn by the tip ──
  const FINE0 = L(W3.extreme) + 6;
  const fineRows = Array.from({ length: 10 }, (_, i) => ({ y: ROW_E.y + 90 + i * 14, s: FINE0 + i * 6 }));

  const title = threePhaseEntry({ frame, fps, delay: L(W3.extreme) - 2, preset: "HEAVY_SLAM", from: { x: 0, y: -60 } });

  return (
    <TactileStage mode="dayBloom" baseColor="#1E0E08" palette={{ shadow: "#120616", accents: ["#FFC77A", EUV, DUV] }} vignette={0.55} grain={0.05}>
      <DepthLayer depth="background">
        <FocusLayer zoom={zoom} focus={focus} carry={1} p={1}>
          <DeskTop id="s12desk" lamp={1 - 0.35 * Math.min(1, blaze)} />
          <svg width={1920} height={1080} style={SVG}>
            {/* the four-pass sheet + tools from S11/S10, swept off on "needed" */}
            {sweep < 1.2 ? (
              <g transform={`translate(${-2700 * Math.min(1.05, sweep)} ${200 * sweep}) rotate(${-10 * sweep} 960 540)`}>
                <rect x={SHEET.x + 12} y={SHEET.y + 18} width={SHEET.w} height={SHEET.h} fill="#000000" opacity={0.3} style={{ filter: "blur(10px)" }} />
                <rect x={SHEET.x} y={SHEET.y} width={SHEET.w} height={SHEET.h} fill="#F6EEDC" />
                {Array.from({ length: N_LINES }, (_, i) => {
                  const k = PASS_OFF.indexOf(i % 4);
                  const u = lineU(i) + (k === 3 ? ERR_SHIFT : 0);
                  return <rect key={i} x={SHEET.x + (u - LINE_W / 2) * SHEET.w} y={SHEET.y + 0.15 * SHEET.h} width={LINE_W * SHEET.w} height={0.7 * SHEET.h} fill={PASS_COL[k]} opacity={0.9} />;
                })}
                {[3, 7, 11, 15].map((idx, n) => (
                  <circle key={idx} cx={SHEET.x + (lineU(idx) + ERR_SHIFT + LINE_W * 0.4) * SHEET.w} cy={SHEET.y + (0.3 + n * 0.14) * SHEET.h} r={26} fill="none" stroke="#FF2A2A" strokeWidth={6} />
                ))}
                {/* rubber stamp lying on its side */}
                <g transform="translate(1530 640) rotate(20)">
                  <rect x={-120} y={-34} width={240} height={68} rx={8} fill="#C8A070" />
                  <rect x={-120} y={30} width={240} height={14} rx={4} fill="#8A1E1E" />
                  <rect x={-14} y={-130} width={28} height={100} fill="#A87848" />
                  <circle cx={0} cy={-150} r={38} fill="#8A5A30" />
                </g>
              </g>
            ) : null}
            {sweep < 1.2 ? (
              <g transform={`translate(${-1500 * Math.min(1.05, sweep)} ${-160 * sweep})`}>
                <PaintRoller x={360} y={240} s={0.8} paint="#6A2ED0" hand={false} rot={-30} />
              </g>
            ) : null}
            {/* the case */}
            {caseIn > 0.01 && caseOut < 1.2 ? (
              <g transform={`translate(${caseOut * 1600} ${(1 - Math.min(1, caseIn)) * 800})`}>
                <PenCase x={CASE.x} y={CASE.y} w={CASE.w} h={CASE.h} open={open} />
              </g>
            ) : null}
            {/* waves */}
            <g opacity={duvIn * dimWaves * (1 - fade)}>
              <WaveRibbon id="s12d" x0={ROW_D.x0} x1={ROW_D.x1} y={ROW_D.y} lambda={ROW_D.lambda} amp={ROW_D.amp} color={DUV} phase={dPhase} reach={duvIn} width={9} />
              <HBracket x0={SPAN.a} x1={SPAN.b} y={ROW_D.y - ROW_D.amp - 30} color="#3A34C8" label="193 nm" p={b193} size={48} />
              <text x={ROW_D.x0 - 20} y={ROW_D.y + 14} textAnchor="end" fontFamily={FONT} fontWeight={900} fontSize={40} fill="#8A86E8">DUV</text>
            </g>
            <g opacity={(dimWaves * 0.6 + 0.4) * (1 - fade)}>
              <WaveRibbon id="s12e" x0={ex0} x1={ROW_E.x1} y={ROW_E.y} lambda={ROW_E.lambda} amp={ROW_E.amp} color={EUV} phase={frame < FREEZE ? ePhaseFree : ePhase} reach={euvReach} width={4} />
              {bk !== undefined ? <HBracket x0={bk} x1={bk + ROW_E.lambda} y={ROW_E.y - ROW_E.amp - 26} color="#8A2AD8" label="13.5 nm" p={b13} size={46} /> : null}
            </g>
            {/* 14 tiny waves inside one 193 nm wave */}
            {guides > 0.01 ? (
              <g opacity={Math.min(1, guides) * (1 - Math.min(1, blaze))}>
                {[SPAN.a, SPAN.b].map((x) => <line key={x} x1={x} y1={ROW_D.y - ROW_D.amp} x2={x} y2={ROW_E.y + 60} stroke="#3A34C8" strokeWidth={4} strokeDasharray="14 10" />)}
                <rect x={SPAN.a} y={ROW_E.y - 40} width={(SPAN.b - SPAN.a) * Math.min(1, guides)} height={80} rx={12} fill={EUV} opacity={0.1} />
                {crests.slice(0, count).map((c, i) => (
                  <g key={i}>
                    <circle cx={c} cy={ROW_E.y - ROW_E.amp} r={i === count - 1 ? 8 : 5} fill={i === count - 1 ? "#FFFFFF" : "#E9C4FF"} />
                    <line x1={c} y1={ROW_E.y + 24} x2={c} y2={ROW_E.y + 40} stroke="#8A5AC8" strokeWidth={3} />
                  </g>
                ))}
                {count > 0 ? (
                  <text x={(SPAN.a + SPAN.b) / 2} y={ROW_E.y + 104} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={64} fill="#6A1AB8">{count}</text>
                ) : null}
              </g>
            ) : null}
            {/* hair-fine lines drawn after "Extreme ultraviolet" */}
            {fineRows.map((r, i) => {
              const p = ease(interpolate(frame, [r.s, r.s + 40], [0, 1], clamp));
              if (p <= 0) return null;
              return <line key={i} x1={tipX + 10} y1={r.y} x2={tipX + 10 + 900 * p} y2={r.y} stroke={INK} strokeWidth={2.4} strokeLinecap="round" />;
            })}
            {/* the pen */}
            {caseIn > 0.01 && open > 0.45 ? (
              <g transform={`translate(${caseOut > 0.01 && mv < 0.05 ? caseOut * 1600 : 0} ${(1 - Math.min(1, caseIn)) * 800 * (mv < 0.01 ? 1 : 0)})`}>
                <NeedlePen x={penX} y={penY} len={PEN_LEN} glow={penGlow} lift={lift} />
              </g>
            ) : null}
          </svg>
          {blaze > 0.02 ? <Flare x={tipX} y={ROW_E.y} color={EUV} size={1.1 * Math.min(1, blaze)} streak={1400} opacity={0.75 * Math.min(1, blaze) * (1 - 0.7 * fade)} /> : null}
          {ext?.world}
          <Motes seed="s12m" n={34} color="#FFE6B8" t={t} area={{ x: 0, y: 0, w: 1920, h: 1080 }} size={2.2} opacity={0.35} />
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="foreground">
        {x14 > 0.01 ? (
          <Pill frame={frame} fps={fps} at={L(W3.shorter) - 2} out={L(W3.extreme) - 10} x={1500} y={900} size={54} color="#E9C4FF" bg="rgba(30,10,50,0.88)">
            14× shorter
          </Pill>
        ) : null}
        {title.opacity * (1 - fade) > 0.01 ? (
          <div style={{ position: "absolute", left: 0, right: 0, top: 120, textAlign: "center", opacity: title.opacity * (1 - fade), transform: `translate(${title.x}px, ${title.y}px) scale(${title.scale})` }}>
            <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 112, letterSpacing: 6, color: "#FFFFFF", textShadow: `0 0 40px ${EUV}, 0 0 90px ${EUV}, 0 6px 0 #3A0E6A` }}>EXTREME ULTRAVIOLET</div>
            <div style={{ display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 46, letterSpacing: 10, color: "#F3E2FF", marginTop: 10, padding: "6px 30px", borderRadius: 999, background: "rgba(36,10,60,0.85)", boxShadow: `0 0 30px ${EUV}` }}>EUV · 13.5 nm</div>
          </div>
        ) : null}
        {ext?.screen}
        <Grade shadows="#140A20" highlights="#FFE6C8" strength={0.35} />
      </DepthLayer>
    </TactileStage>
  );
};
