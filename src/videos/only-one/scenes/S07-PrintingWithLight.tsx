/**
 * S07 · Printing With Light (global 3456–4570, offset 3456) — chapter one, amber lithography light.
 * "First,": the chapter card is itself a stencil, a steel plate with the words cut through it; light switches on
 * behind the letters. "You use a stencil": the plate lifts away, a circuit stencil slides into its holder on a
 * projection bench (lamp → stencil → tapered lens barrel → wafer on its chuck).
 * "Shine light through a pattern": the lamp fires, the pattern glows, a striped beam drops into the lens.
 * "Shrink the image with optics": the beam narrows element by element. "Project it onto a silicon disc coated in a
 * light-sensitive film": the cone reaches the wafer; orange film spins on. "Where the light lands, the film
 * changes": a hard flash prints the pattern on one die. "Wash, etch, repeat": a rinse sweeps across, the lines etch
 * to gold, film recoats and the stage steps the pattern die after die. Push into the centre die → zDive.
 */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ImpactBurst, springAt, springTrack, breathe, rand } from "../../../components/hybrid-kit";
import { FocusLayer } from "../props/camera";
import { Bokeh, Grade, Shaft, SVG, Motes, FONT, Defocus } from "../props/cine";
import { Lamp, Stencil, StencilHolder, LensBarrel, Wafer, AmberBayBackdrop, DIES, DIE, WAFER, LENS, MASK, LAMP, GATES, maskPt, type DieState } from "../props/litho";
import { P2, W2 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const STEPS = 14;

export const S07PrintingWithLight: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P2.S07.offset;
  const L = (g: number) => g - o;
  const t = frame;

  // chapter card
  const lightOn = L(W2.first);
  const flick = frame < lightOn ? 0 : frame < lightOn + 14 ? (Math.floor((frame - lightOn) / 2) % 3 === 1 ? 0.25 : 1) : 1;
  const lift = springAt(frame, fps, "HEAVY_SLAM", L(W2.use) - 26);

  // bench events
  const slideAt = L(W2.stencil) - 14;
  const slide = springAt(frame, fps, "HEAVY_SLAM", slideAt);
  const ON = L(W2.shine) - 4;
  const on = interpolate(frame, [ON, ON + 6], [0, 1], clamp);
  const beamA = interpolate(frame, [ON + 2, ON + 26], [0, 1], clamp);
  const beamB = interpolate(frame, [L(W2.shrink) - 6, L(W2.optics) + 10], [0, 1], clamp);
  const beamC = interpolate(frame, [L(W2.project) - 6, L(W2.onto) + 6], [0, 1], clamp);
  const coat = interpolate(frame, [L(W2.coated) - 6, L(W2.film)], [0, 1], clamp);
  const discPulse = interpolate(frame, [L(W2.silicon), L(W2.silicon) + 12, L(W2.disc) + 30], [0, 1, 0], clamp);
  const EXPO = L(W2.lands) - 4;
  const expoFlash = frame >= EXPO ? Math.max(0, 1 - (frame - EXPO) / 26) : 0;
  const washX = interpolate(frame, [L(W2.wash) - 4, L(W2.wash) + 34], [-1.4, 1.4], clamp);
  const wash0 = interpolate(frame, [L(W2.wash) + 12, L(W2.wash) + 22], [0, 1], clamp);
  const etch = interpolate(frame, [L(W2.etch), L(W2.etch) + 18], [0, 1], clamp);
  const recoat = interpolate(frame, [L(W2.repeat) - 8, L(W2.repeat) + 4], [0, 1], clamp);
  const film = 1 - 0.85 * etch + 0.85 * recoat;
  const REP0 = L(W2.repeat) + 2;
  const stepAt = (k: number) => REP0 + k * 2.6;

  // per-die states
  const dies: (DieState | null)[] = DIES.map((_, k) => {
    if (k === 0) return { exp: interpolate(frame, [EXPO, EXPO + 40], [0, 1], clamp), wash: wash0, etch };
    if (k > STEPS) return null;
    const a = stepAt(k);
    return frame >= a ? { exp: interpolate(frame, [a, a + 14], [0, 1], clamp), wash: 0, etch: 0 } : null;
  });

  // the stage steps die after die under the fixed beam
  const kNow = Math.max(0, Math.min(STEPS, Math.floor((frame - REP0) / 2.6)));
  const stepFrac = frame < REP0 ? 0 : Math.min(1, ((frame - REP0) % 2.6) / 1.6);
  const dPrev = DIES[Math.max(0, kNow)], dNext = DIES[Math.min(STEPS, kNow + 1)];
  const goingTo = frame < REP0 ? DIES[0] : dNext;
  const from = frame < REP0 ? DIES[0] : dPrev;
  const ease = stepFrac * stepFrac * (3 - 2 * stepFrac);
  const atEnd = frame >= stepAt(STEPS);
  const si = atEnd ? DIES[STEPS].i : from.i + (goingTo.i - from.i) * ease;
  const sj = atEnd ? DIES[STEPS].j : from.j + (goingTo.j - from.j) * ease;
  const stageX = -si * DIE * WAFER.rx, stageY = -sj * DIE * WAFER.ry;
  const stepFlash = frame >= REP0 && frame < stepAt(STEPS) + 6 ? Math.max(0, 1 - ((frame - REP0) % 2.6) / 2.2) : 0;

  // camera
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 1.0, fy: 540 } },
    { frame: L(W2.use) - 10, value: { z: 1.0, fy: 520 }, preset: "TACTILE_WEIGHT" },
    { frame: ON - 14, value: { z: 1.32, fy: 330 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W2.shrink) - 8, value: { z: 1.18, fy: 470 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W2.project) - 6, value: { z: 1.12, fy: 700 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W2.where) - 10, value: { z: 2.0, fy: 860 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W2.wash) - 14, value: { z: 1.5, fy: 840 }, preset: "TACTILE_WEIGHT" },
    { frame: REP0 + 20, value: { z: 2.75, fy: 860 }, preset: "TACTILE_WEIGHT" },
  ]);
  const zoom = cam.z * (1 + 0.003 * breathe(frame, fps, 4, "s07"));
  const focus = { x: 960, y: cam.fy };
  const kick = frame >= EXPO && frame < EXPO + 10 ? (1 - (frame - EXPO) / 10) * 5 * Math.sin(frame * 2.3) : 0;

  const beamColor = "#E9C4FF";
  const dose = 0.45 + 0.55 * Math.max(expoFlash, stepFlash);
  const lensTopY = LENS.top, lensBotY = LENS.bot;
  const target = { x: 960, y: WAFER.cy };
  const fieldW = (DIE * WAFER.rx) / 2, fieldH = (DIE * WAFER.ry) / 2;

  return (
    <TactileStage mode="dayBloom" baseColor="#2A1408" palette={{ shadow: "#2A0E2A", accents: ["#FFC24A", "#B46BFF", "#5BE0FF"] }} vignette={0.55} grain={0.05}>
      <DepthLayer depth="farSky">
        <FocusLayer zoom={zoom} focus={focus} carry={1} p={0.4}>
          <Defocus px={9}>
            <AmberBayBackdrop t={t} />
          </Defocus>
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="subject">
        <FocusLayer zoom={zoom} focus={focus} carry={1} p={1} style={{ translate: `${kick}px ${kick * 0.5}px` }}>
          {/* wafer on its stepping stage */}
          <AbsoluteFill style={{ transform: `translate(${stageX}px, ${stageY}px)` }}>
            <Wafer coat={coat} film={film} dies={dies} t={t} washX={washX} />
            <svg width={1920} height={1080} style={{ ...SVG, mixBlendMode: "screen" }}>
              <ellipse cx={WAFER.cx} cy={WAFER.cy} rx={WAFER.rx} ry={WAFER.ry} fill="#FFFFFF" opacity={discPulse * 0.25} />
            </svg>
          </AbsoluteFill>
          <StencilHolder front={false} />
          <Lamp on={on} />
          <svg width={1920} height={1080} style={SVG}>
            <Stencil lit={on} dx={frame < slideAt ? -2200 : -1100 * (1 - slide)} />
          </svg>
          <StencilHolder front />
          <LensBarrel glow={beamB} />
          {/* beams */}
          <svg width={1920} height={1080} style={{ ...SVG, mixBlendMode: "screen" }}>
            <defs>
              <filter id="s07-soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={6} /></filter>
              <linearGradient id="s07-cone" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor={beamColor} stopOpacity={0.55} />
                <stop offset="1" stopColor="#FFFFFF" stopOpacity={0.9} />
              </linearGradient>
            </defs>
            {/* lamp → stencil */}
            {on > 0 ? (
              <path d={`M ${960 - LAMP.ap / 2} ${LAMP.y1} L ${960 + LAMP.ap / 2} ${LAMP.y1} L ${MASK.x + MASK.w + 10} ${MASK.y} L ${MASK.x - 10} ${MASK.y} Z`} fill={beamColor} opacity={0.32 * on} filter="url(#s07-soft)" />
            ) : null}
            {/* stencil → lens top: one stripe per gate line, drawing downward */}
            {beamA > 0
              ? GATES.map((g, i) => {
                  const a = maskPt(g, 1000);
                  const bx = 960 + ((g - 500) / 500) * (LENS.rTop - 50);
                  const y2 = MASK.y + MASK.h + (lensTopY - MASK.y - MASK.h) * beamA;
                  const x2 = a.x + (bx - a.x) * beamA;
                  return <path key={i} d={`M ${a.x - 12} ${a.y} L ${a.x + 12} ${a.y} L ${x2 + 9} ${y2} L ${x2 - 9} ${y2} Z`} fill={beamColor} opacity={0.7} />;
                })
              : null}
            {beamA > 0 ? <path d={`M ${maskPt(60, 1000).x} ${MASK.y + MASK.h} L ${maskPt(940, 1000).x} ${MASK.y + MASK.h} L ${960 + LENS.rTop - 30} ${lensTopY} L ${960 - LENS.rTop + 30} ${lensTopY} Z`} fill={beamColor} opacity={0.12 * beamA} /> : null}
            {/* inside the barrel: the striped beam squeezes */}
            {beamB > 0
              ? GATES.map((g, i) => {
                  const k = (g - 500) / 500;
                  const yB = lensTopY + (lensBotY - lensTopY) * beamB;
                  const rB = LENS.rTop - 50 + (LENS.rBot - 40 - (LENS.rTop - 50)) * beamB;
                  return <path key={i} d={`M ${960 + k * (LENS.rTop - 50) - 8} ${lensTopY} L ${960 + k * (LENS.rTop - 50) + 8} ${lensTopY} L ${960 + k * rB + 5} ${yB} L ${960 + k * rB - 5} ${yB} Z`} fill={beamColor} opacity={0.8} />;
                })
              : null}
            {/* lens → wafer: the cone narrows to one die */}
            {beamC > 0 ? (
              <g opacity={dose}>
                <path d={`M ${960 - LENS.rBot + 30} ${lensBotY} L ${960 + LENS.rBot - 30} ${lensBotY} L ${960 + (LENS.rBot - 30 + (fieldW - LENS.rBot + 30) * beamC)} ${lensBotY + (target.y - lensBotY) * beamC} L ${960 - (LENS.rBot - 30 + (fieldW - LENS.rBot + 30) * beamC)} ${lensBotY + (target.y - lensBotY) * beamC} Z`} fill="url(#s07-cone)" opacity={0.55} filter="url(#s07-soft)" />
                {GATES.map((g, i) => {
                  const k = (g - 500) / 500;
                  const yC = lensBotY + (target.y - lensBotY) * beamC;
                  const xT = 960 + k * (LENS.rBot - 40 + (fieldW * 0.86 - LENS.rBot + 40) * beamC);
                  return <line key={i} x1={960 + k * (LENS.rBot - 40)} y1={lensBotY} x2={xT} y2={yC} stroke="#FFFFFF" strokeWidth={4} opacity={0.6} />;
                })}
                {beamC >= 1 ? <ellipse cx={target.x} cy={target.y} rx={fieldW * 1.1} ry={fieldH * 1.2} fill="#FFFFFF" opacity={0.25 + 0.6 * Math.max(expoFlash, stepFlash)} filter="url(#s07-soft)" /> : null}
              </g>
            ) : null}
          </svg>
          <ImpactBurst at={slideAt + 12} x={MASK.x + MASK.w / 2} y={MASK.y + MASK.h} color="#FFC24A" radius={140} flatten={0.35} particles={6} seed="s07sl" />
          <ImpactBurst at={EXPO} x={target.x} y={target.y} color="#E9C4FF" radius={220} flatten={0.4} particles={10} seed="s07ex" />
          {/* dust drifting through the beam */}
          {on > 0 ? <Motes seed="s07beam" n={40} color="#FFF1FF" t={t} area={{ x: 760, y: 140, w: 400, h: 720 }} size={2.2} opacity={0.6 * on} /> : null}
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="foreground">
        <Bokeh seed="s07fg" n={7} colors={["#FFC24A", "#FFE6A8", "#B46BFF"]} rMin={50} rMax={110} area={{ x: -100, y: 0, w: 2100, h: 1080 }} opacity={0.16} blur={14} drift={t * 0.2} />
        <Grade shadows="#3A0E4A" highlights="#FFE6A8" strength={0.42} />
        {lift < 1.05 || frame < L(W2.use) ? <ChapterCard light={flick} lift={Math.min(1, lift)} t={t} /> : null}
      </DepthLayer>
    </TactileStage>
  );
};

/** chapter card: a steel plate with PRINTING WITH LIGHT cut through it, light behind the letters */
const ChapterCard: React.FC<{ light: number; lift: number; t: number }> = ({ light, lift, t }) => {
  if (lift >= 0.999) return null;
  const y = -1200 * lift;
  return (
    <AbsoluteFill style={{ transform: `translateY(${y}px)` }}>
      <svg width={1920} height={1200} style={SVG}>
        <defs>
          <linearGradient id="cc-plate" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#4A4652" />
            <stop offset="0.5" stopColor="#2A2630" />
            <stop offset="1" stopColor="#1A161E" />
          </linearGradient>
          <linearGradient id="cc-light" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset="0.55" stopColor="#FFE6A8" />
            <stop offset="1" stopColor="#FFB84A" />
          </linearGradient>
          <filter id="cc-glow" x="-10%" y="-40%" width="120%" height="180%"><feGaussianBlur stdDeviation={18} /></filter>
        </defs>
        <rect x={-20} y={-20} width={1960} height={1240} fill="url(#cc-plate)" />
        {Array.from({ length: 60 }, (_, i) => <rect key={i} x={-20} y={i * 20 + rand(`cc${i}`, 0, 8)} width={1960} height={1.5} fill="#FFFFFF" opacity={0.035} />)}
        {[[90, 90], [1830, 90], [90, 1110], [1830, 1110]].map(([x, yy], i) => (
          <g key={i}>
            <circle cx={x} cy={yy} r={20} fill="#5A5664" />
            <circle cx={x} cy={yy} r={20} fill="none" stroke="#141018" strokeWidth={3} />
            <line x1={x - 12} y1={yy - 4} x2={x + 12} y2={yy + 4} stroke="#141018" strokeWidth={4} />
          </g>
        ))}
        <rect x={0} y={1190} width={1920} height={10} fill="#0A080C" />
        {/* light spilling out of the cut letters */}
        <g opacity={light} style={{ mixBlendMode: "screen" }}>
          <text x={960} y={560} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={230} letterSpacing={14} fill="#FFC24A" filter="url(#cc-glow)">PRINTING</text>
          <text x={960} y={760} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={150} letterSpacing={18} fill="#B46BFF" filter="url(#cc-glow)">WITH LIGHT</text>
        </g>
        {/* the cut-outs: dark holes, filled with light once it is on */}
        <text x={960} y={560} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={230} letterSpacing={14} fill="#0C0A10" stroke="#6A6672" strokeWidth={3}>PRINTING</text>
        <text x={960} y={760} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={150} letterSpacing={18} fill="#0C0A10" stroke="#6A6672" strokeWidth={3}>WITH LIGHT</text>
        <g opacity={light}>
          <text x={960} y={560} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={230} letterSpacing={14} fill="url(#cc-light)">PRINTING</text>
          <text x={960} y={760} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={150} letterSpacing={18} fill="url(#cc-light)" opacity={0.95}>WITH LIGHT</text>
        </g>
        <text x={960} y={300} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} letterSpacing={12} fill="#B8B2C4" opacity={0.85}>CHAPTER ONE</text>
        <rect x={760} y={330} width={400} height={3} fill="#B8B2C4" opacity={0.5} />
      </svg>
      {light > 0 ? <Shaft id="cc-sh" x1={960} y1={620} x2={960} y2={1300} w1={1200} w2={1900} color="#FFE6A8" opacity={0.12 * light * (0.9 + 0.1 * Math.sin(t * 0.3))} /> : null}
    </AbsoluteFill>
  );
};
