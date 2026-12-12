/**
 * S66 · Born From A Drop (global 34875–35470, offset 34875) — the zDive comes out of S65's meeting point into the
 * cutaway (the film's whole light path, look-sheet frame 3), recapped in one take. One drop of tin falls from the
 * nozzle in the dark; "born": the laser strikes it and the star lights (shake, flare); "a drop of tin": the camera
 * eases out, the collector gathers the light to the intermediate focus. "bounced off the flattest mirrors ever made":
 * the beam runs down the mirror chain, each mirror glints as it passes, dashed rings flash on them (Part 8's mirrors).
 * "landed": the beam hits the wafer and the camera follows it down. "within a few atoms": a lens opens over the landing
 * point: the atom lattice, a dashed target band, the violet print settling inside it, a bracket across the spare atoms;
 * "where it was meant to go": ✓ ON TARGET. matchMorph(the lens → the machine's porthole) → S67.
 */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, springAt, springTrack } from "../../../components/hybrid-kit";
import { Grade, Motes, SVG, Flare, FONT } from "../props/cine";
import { LightPath, CutShell, PLASMA, BOUNCES } from "../props/cutaway";
import { MirrorGlints, MirrorRings, FocusStar, ZEISS_MIRRORS } from "../props/mirrors";
import { TinDroplet } from "../props/droplet";
import { Burst } from "../props/plasma";
import { circlePath } from "../props/closing";
import { P16, W16 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const WAFER = BOUNCES[BOUNCES.length - 1];
const NOZZLE_TIP = { x: PLASMA.x, y: 342 };
/** the lens over the landing point (screen) — the matchMorph leaves from it */
export const LENS = { x: 960, y: 392, R: 290 };
export const S66_LENS_PATH = circlePath(LENS.x, LENS.y, LENS.R);

/** the lens contents: atom lattice, a tolerance band (dashed), the printed line settling into it */
const AtomLens: React.FC<{ open: number; print: number; bracket: number; check: number }> = ({ open, print, bracket, check }) => {
  if (open <= 0.01) return null;
  const R = LENS.R * Math.min(1.04, open);
  const S = 34; // atom spacing (px)
  const atoms: { x: number; y: number }[] = [];
  for (let r = -10; r <= 10; r++) for (let c = -10; c <= 10; c++) atoms.push({ x: c * S + (r % 2 ? S / 2 : 0), y: r * S * 0.866 });
  const band = { x0: -4.5 * S, x1: 4.5 * S };
  const line = { x0: -2.5 * S, x1: 2.5 * S };
  const drop = (1 - print) * -420;
  return (
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <clipPath id="s66-lens"><circle cx={LENS.x} cy={LENS.y} r={R} /></clipPath>
        <radialGradient id="s66-lens-bg" cx="0.45" cy="0.4" r="0.8">
          <stop offset="0" stopColor="#24305A" />
          <stop offset="1" stopColor="#0C1030" />
        </radialGradient>
      </defs>
      {/* leader from the lens down to the landing point */}
      <line x1={LENS.x} y1={LENS.y + R} x2={960} y2={790} stroke="#E9C4FF" strokeWidth={3} strokeDasharray="8 7" opacity={0.7 * open} />
      <circle cx={LENS.x} cy={LENS.y} r={R + 10} fill="#05040F" opacity={0.35 * open} />
      <g clipPath="url(#s66-lens)">
        <rect x={LENS.x - R} y={LENS.y - R} width={R * 2} height={R * 2} fill="url(#s66-lens-bg)" />
        <g transform={`translate(${LENS.x} ${LENS.y + 20})`}>
          {atoms.map((a, i) => (
            <g key={i}>
              <circle cx={a.x} cy={a.y} r={11} fill="#5A6A9A" />
              <circle cx={a.x - 3.5} cy={a.y - 3.5} r={4} fill="#A8B8E8" opacity={0.7} />
            </g>
          ))}
          {/* the target: a dashed tolerance band */}
          <rect x={band.x0} y={-150} width={band.x1 - band.x0} height={300} fill="#5BE0FF" opacity={0.08} />
          <line x1={band.x0} y1={-150} x2={band.x0} y2={150} stroke="#5BE0FF" strokeWidth={4} strokeDasharray="14 10" />
          <line x1={band.x1} y1={-150} x2={band.x1} y2={150} stroke="#5BE0FF" strokeWidth={4} strokeDasharray="14 10" />
          {/* the printed line: comes down as a violet stripe and settles */}
          {print > 0.01 ? (
            <g transform={`translate(0 ${drop})`} opacity={Math.min(1, print * 2)}>
              <rect x={line.x0 - 14} y={-170} width={line.x1 - line.x0 + 28} height={340} fill="#B46BFF" opacity={0.25} style={{ filter: "blur(10px)" }} />
              <rect x={line.x0} y={-160} width={line.x1 - line.x0} height={320} rx={8} fill="#B46BFF" opacity={0.72} />
              <rect x={line.x0} y={-160} width={10} height={320} fill="#F0DCFF" opacity={0.8} />
              <rect x={line.x1 - 10} y={-160} width={10} height={320} fill="#F0DCFF" opacity={0.8} />
            </g>
          ) : null}
          {/* bracket across the spare atoms on the right */}
          {bracket > 0.01 ? (
            <g opacity={Math.min(1, bracket * 1.5)}>
              <path d={`M ${line.x1} 186 V 202 H ${band.x1} V 186`} stroke="#FFE36A" strokeWidth={4} fill="none" />
              {[0, 1].map((k) => <circle key={k} cx={line.x1 + S * (0.5 + k)} cy={0} r={15 * Math.min(1, bracket)} fill="none" stroke="#FFE36A" strokeWidth={3} />)}
            </g>
          ) : null}
        </g>
        <circle cx={LENS.x - R * 0.35} cy={LENS.y - R * 0.45} r={R * 0.5} fill="#FFFFFF" opacity={0.05} />
      </g>
      <circle cx={LENS.x} cy={LENS.y} r={R} fill="none" stroke="#F0E6FF" strokeWidth={8} opacity={open} />
      <circle cx={LENS.x} cy={LENS.y} r={R - 8} fill="none" stroke="#B46BFF" strokeWidth={3} opacity={0.6 * open} />
      {bracket > 0.01 ? (
        <g transform={`translate(${LENS.x + 2.5 * 34 + 34} ${LENS.y + 20 + 246}) scale(${Math.min(1.06, bracket)})`} opacity={Math.min(1, bracket * 1.5)}>
          <rect x={-104} y={-24} width={208} height={48} rx={24} fill="rgba(16,10,34,0.92)" stroke="#FFE36A" strokeWidth={3} />
          <text x={0} y={10} fontFamily={FONT} fontWeight={900} fontSize={26} letterSpacing={1.5} fill="#FFE36A" textAnchor="middle">a few atoms</text>
        </g>
      ) : null}
      {check > 0.01 ? (
        <g transform={`translate(${LENS.x} ${LENS.y - R - 6}) scale(${Math.min(1.08, check)})`} opacity={Math.min(1, check * 1.5)}>
          <rect x={-150} y={-32} width={300} height={64} rx={32} fill="rgba(10,30,26,0.94)" stroke="#7FF5A0" strokeWidth={3} />
          <path d="M -120 0 l 14 14 l 26 -28" stroke="#7FF5A0" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <text x={20} y={12} fontFamily={FONT} fontWeight={900} fontSize={32} letterSpacing={3} fill="#FFFFFF" textAnchor="middle">ON TARGET</text>
        </g>
      ) : null}
    </svg>
  );
};

export const S66BornFromADrop: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P16.S66.offset;
  const L = (g: number) => g - o;
  const t = frame + 500;
  const BORN = L(W16.born);

  // ── camera ──
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 2.3, fx: 440, fy: 450 } },
    { frame: L(W16.beam) - 24, value: { z: 2.2, fx: 450, fy: 560 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W16.drop) - 12, value: { z: 1.45, fx: 560, fy: 620 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W16.bounced) - 14, value: { z: 1.02, fx: 900, fy: 560 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W16.mirrors) - 4, value: { z: 1.08, fx: 1080, fy: 540 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W16.landed) - 16, value: { z: 2.3, fx: WAFER.x, fy: WAFER.y - 110 }, preset: "TACTILE_WEIGHT" },
  ]);
  const kick = frame >= BORN ? Math.exp(-(frame - BORN) / 7) * Math.sin((frame - BORN) * 1.9) * 9 : 0;
  const z = cam.z * (1 + 0.003 * Math.sin(frame / 37));
  const world: React.CSSProperties = { transform: `translate(${960 - cam.fx * z + kick}px, ${540 - cam.fy * z - kick * 0.6}px) scale(${z})`, transformOrigin: "0 0" };
  const toScreen = (p: { x: number; y: number }) => ({ x: 960 + (p.x - cam.fx) * z + kick, y: 540 + (p.y - cam.fy) * z });

  // ── the drop ──
  const fallU = interpolate(frame, [6, BORN], [0, 1], clamp);
  const dropY = NOZZLE_TIP.y + 12 + (PLASMA.y - NOZZLE_TIP.y - 12) * Math.pow(fallU, 1.7);
  const dropOn = frame < BORN + 2 ? interpolate(frame, [4, 12], [0, 1], clamp) : 0;
  const source = interpolate(frame, [BORN, BORN + 12], [0, 1], clamp);
  const laser = frame >= BORN - 3 && frame < BORN + 10 ? Math.max(0, 1 - Math.abs(frame - BORN) / 8) : 0;
  const burst = interpolate(frame, [BORN, BORN + 40], [0, 1], clamp);
  const flash = frame >= BORN ? Math.exp(-(frame - BORN) / 10) : 0;

  // ── collect, shape ──
  const cone = interpolate(frame, [L(W16.drop) - 6, L(W16.tin) + 6], [0, 1], clamp);
  const focusP = springAt(frame, fps, "SNAPPY_POP", L(W16.tin) - 4) * interpolate(frame, [L(W16.mirrors), L(W16.landed)], [1, 0.35], clamp);

  // ── bounce down the chain, land on the wafer ──
  const R0 = L(W16.bounced), R1 = L(W16.made) + 14, R2 = L(W16.landed);
  const reveal = interpolate(frame, [R0, R1, R2], [0, 10 / 11, 1], clamp);
  const passAt = (k: number) => R0 + ((k + 1) / 10) * (R1 - R0);
  const glint = (k: number) => Math.max(0, 1 - Math.abs(frame - passAt(k) - 4) / 10);
  const ring = (k: number) => {
    const i = ZEISS_MIRRORS.findIndex((m) => m.k === k);
    return springAt(frame, fps, "SNAPPY_POP", L(W16.flattest) - 4 + i * 3) * interpolate(frame, [L(W16.landed) - 20, L(W16.landed)], [1, 0], clamp);
  };
  const land = frame >= R2 ? Math.exp(-(frame - R2) / 12) : 0;
  const waferPop = (k: number) => (k === 10 ? 1 + 0.12 * land : 1);

  // ── the lens ──
  const lensOpen = springAt(frame, fps, "TACTILE_WEIGHT", L(W16.within) - 8);
  const print = interpolate(frame, [L(W16.few) - 10, L(W16.atoms) + 6], [0, 1], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 3) });
  const bracket = springAt(frame, fps, "SNAPPY_POP", L(W16.atoms) + 6);
  const check = springAt(frame, fps, "HEAVY_SLAM", L(W16.meant) - 6);

  const plasmaS = toScreen(PLASMA);
  const waferS = toScreen(WAFER);

  return (
    <TactileStage mode="labViolet" baseColor="#07061A" palette={{ shadow: "#05040F", accents: ["#B46BFF", "#5BE0FF", "#FFFFFF"] }} vignette={0.45} grain={0.05}>
      <DepthLayer depth="subject">
        <AbsoluteFill style={world}>
          <AbsoluteFill style={{ background: "#07061A", left: -2000, top: -2000, width: 6000, height: 6000 }} />
          <CutShell />
          <LightPath t={t} reveal={reveal} cone={cone} source={source} collector={1} beam={1} pop={waferPop} />
          <svg width={1920} height={1080} style={SVG}>
            {/* the nozzle and catcher, there before the star lights */}
            <g opacity={1 - source}>
              <rect x={PLASMA.x - 26} y={250} width={52} height={70} rx={14} fill="#3A3D58" />
              <rect x={PLASMA.x - 10} y={314} width={20} height={28} rx={6} fill="#7C82A8" />
              <circle cx={PLASMA.x} cy={340} r={16} fill="#FF7A3A" opacity={0.18} style={{ filter: "blur(5px)" }} />
              <rect x={PLASMA.x - 34} y={910} width={68} height={56} rx={14} fill="#2C2850" />
            </g>
            {dropOn > 0.01 ? (
              <g opacity={dropOn}>
                <line x1={PLASMA.x} y1={dropY - 40} x2={PLASMA.x} y2={dropY - 8} stroke="#C9CCE0" strokeWidth={3} opacity={0.3} strokeLinecap="round" />
                <TinDroplet id="s66d" x={PLASMA.x} y={dropY} r={11} face={{ eyeOpen: 0 }} rim="#B46BFF" env={{ sky: "#2A2C50", ground: "#05040E" }} />
              </g>
            ) : null}
            {/* the drive laser pulse */}
            {laser > 0.01 ? (
              <g style={{ mixBlendMode: "screen" }} opacity={laser}>
                <line x1={60} y1={PLASMA.y} x2={PLASMA.x - 12} y2={PLASMA.y} stroke="#FF2A3A" strokeWidth={40} strokeOpacity={0.3} style={{ filter: "blur(8px)" }} />
                <line x1={60} y1={PLASMA.y} x2={PLASMA.x - 12} y2={PLASMA.y} stroke="#FFB0A8" strokeWidth={8} strokeLinecap="round" />
              </g>
            ) : null}
            <Burst x={PLASMA.x} y={PLASMA.y} b={burst} r={30} seed="s66b" />
            {flash > 0.01 ? <circle cx={PLASMA.x} cy={PLASMA.y} r={60 + 200 * (1 - flash)} fill="#F0DCFF" opacity={0.6 * flash} style={{ filter: "blur(18px)", mixBlendMode: "screen" }} /> : null}
            {/* the landing hit */}
            {land > 0.01 ? (
              <g style={{ mixBlendMode: "screen" }}>
                <circle cx={WAFER.x} cy={WAFER.y} r={24 + 120 * (1 - land)} fill="none" stroke="#F0DCFF" strokeWidth={6 * land} opacity={land} />
                <circle cx={WAFER.x} cy={WAFER.y} r={40} fill="#E9C4FF" opacity={0.5 * land} style={{ filter: "blur(10px)" }} />
              </g>
            ) : null}
          </svg>
          <FocusStar p={focusP} t={t} />
          <MirrorGlints g={glint} />
          <MirrorRings p={ring} t={t} color="#FFE36A" />
          <Motes seed="s66" n={30} color="#C9B8FF" t={t} area={{ x: 120, y: 150, w: 1700, h: 850 }} size={2} opacity={0.3} />
        </AbsoluteFill>
      </DepthLayer>
      <DepthLayer depth="foreground">
        {flash > 0.01 ? <Flare x={plasmaS.x} y={plasmaS.y} color="#C77BFF" size={1.1 * flash} streak={1100} opacity={flash} /> : null}
        {land > 0.01 ? <Flare x={waferS.x} y={waferS.y} color="#C77BFF" size={0.6 * land} streak={700} opacity={land} ghosts={false} /> : null}
        <AtomLens open={lensOpen} print={print} bracket={bracket} check={check} />
        <Grade shadows="#14103A" highlights="#F0E6FF" strength={0.3} />
      </DepthLayer>
    </TactileStage>
  );
};
