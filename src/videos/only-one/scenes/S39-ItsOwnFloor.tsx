/**
 * S39 · Its Own Floor (global 22936–23762, offset 22936) — Part 10's last scene, one continuous camera move. The whip
 * (camera rises) lands on the machine in the white clean room (S22's set, at its real scale). "And the whole thing
 * sits on its own floor": the camera cranes back and down: the room is the top floor of the fab, cut open; under the
 * machine a separate block of floor runs down through the sub-fab on its own columns to its own foundation, a gap
 * all round it (cyan outline: ITS OWN FLOOR). "isolated from the building": the gaps glow. "because a passing truck
 * outside": the camera pulls wide to the dusk street; a box truck rolls in, ground waves ripple out through the soil,
 * the building shakes (walls, floor, the woman inside), the machine and its block do not (a SHAKE card: building
 * jagged, machine flat). "could ruin the print": a dashed "if it shook" bubble shows the die's lines doubled and
 * smeared ⚠. The camera pushes back into the clean room to her: "Okay, but if it's just lasers, tin and mirrors,
 * why can't anyone else build one?" (lasers · tin · mirrors pop one by one, then a "?"). Part 11 continues from here.
 */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ContactShadow, springAt, springTrack, rgba } from "../../../components/hybrid-kit";
import { Pill } from "../props/camera";
import { Grade, SVG, FONT, Motes, Shaft } from "../props/cine";
import { EuvMachine, FloorReflection } from "../props/machine";
import { WhiteFabRoom, FAB_VP } from "../props/fab";
import { SubFabSection, CUT_Y, SLAB_BOT, SUB_FLOOR } from "../props/subfab";
import { SuitLeadFigure } from "../sheet/SuitLeadFigure";
import { PATTERN } from "../props/litho";
import { VIOLET } from "../props/lightroad";
import { CYAN, AMBER, BoxTruck, ScopeCard } from "../props/precision";
import { MX, MY, MS, PORT } from "./S22-FiftyThousandASecond";
import { P10, W10 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const HER = { x: 1600, y: 1000, h: 330 };
const WALL_L = -300, WALL_R = 2220, ROOF = -200;
const GROUND = SUB_FLOOR; // street level outside = sub-fab floor
const FOUND = 1720;
/** the isolated block under the machine */
const PED = { x0: 152, x1: 1768, foot: 1800 };
const GAP = 12;
const PED_COLS = [420, 960, 1500];
const BLD_COLS = [-160, 2060];

const IconLaser = () => (
  <svg width={46} height={30} style={{ verticalAlign: "middle", marginRight: 12 }}>
    <rect x={2} y={8} width={16} height={14} rx={3} fill="#5A6078" />
    <line x1={18} y1={15} x2={44} y2={15} stroke="#FF4A5A" strokeWidth={5} strokeLinecap="round" />
  </svg>
);
const IconTin = () => (
  <svg width={34} height={34} style={{ verticalAlign: "middle", marginRight: 12 }}>
    <circle cx={17} cy={17} r={14} fill="#B8C0D4" />
    <circle cx={12} cy={11} r={5} fill="#FFFFFF" opacity={0.8} />
  </svg>
);
const IconMirror = () => (
  <svg width={38} height={38} style={{ verticalAlign: "middle", marginRight: 12 }}>
    <defs>
      <linearGradient id="s39-im" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#5BE0FF" />
        <stop offset="0.5" stopColor="#B98CFF" />
        <stop offset="1" stopColor="#FF9AD8" />
      </linearGradient>
    </defs>
    <circle cx={19} cy={19} r={16} fill="url(#s39-im)" />
    <circle cx={19} cy={19} r={16} fill="none" stroke="#FFFFFF" strokeWidth={2} opacity={0.7} />
  </svg>
);

/** the amber "?" exactly as S39 draws it (S40 carries on with the same element) */
export const S39_Q = { left: 1390, top: 110, size: 170 };
export const QMark: React.FC<{ p: number; extra?: string; opacity?: number }> = ({ p, extra = "", opacity }) => (
  <div style={{ position: "absolute", left: S39_Q.left, top: S39_Q.top, transform: `${extra} scale(${Math.min(1.15, p)}) rotate(${(1 - Math.min(1, p)) * -20}deg)`, transformOrigin: "50% 80%", opacity: opacity ?? Math.min(1, p * 2), fontFamily: FONT, fontWeight: 900, fontSize: S39_Q.size, lineHeight: 1, color: AMBER, textShadow: `0 0 30px ${rgba(AMBER, 0.6)}, 0 6px 0 #6A4A10` }}>
    ?
  </div>
);

/** `tail`: S40 plays this scene on past its end; from local frame `tail` the pills leave and the "?" is S40's. */
export const S39ItsOwnFloor: React.FC<{ tail?: number }> = ({ tail }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P10.S39.offset;
  const L = (g: number) => g - o;
  const t = frame + 4000; // the machine's strobe phase

  // ── camera ──
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 1.5, fx: 960, fy: 640 } },
    { frame: L(W10.whole) - 12, value: { z: 0.78, fx: 960, fy: 1090 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W10.own) - 8, value: { z: 0.9, fx: 960, fy: 1260 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W10.because) - 12, value: { z: 0.42, fx: -380, fy: 1160 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W10.could) - 6, value: { z: 0.5, fx: 300, fy: 1060 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W10.printEnd) + 6, value: { z: 1.25, fx: 1420, fy: 800 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W10.herWhy) - 10, value: { z: 1.4, fx: 1480, fy: 790 }, preset: "TACTILE_WEIGHT" },
  ]);
  const zoom = cam.z * (1 + 0.003 * Math.sin(frame / 40));
  const world = { transform: `translate(${960 - cam.fx * zoom}px, ${540 - cam.fy * zoom}px) scale(${zoom})`, transformOrigin: "0 0" } as const;

  // ── beats ──
  const strobe = frame % 2 === 0 ? 1 : 0.55;
  const glow = 1.15 * (0.85 + 0.15 * strobe);
  const fadeOut = interpolate(frame, [L(W10.printEnd), L(W10.printEnd) + 30], [1, 0], clamp);
  const pedHi = springAt(frame, fps, "SNAPPY_POP", L(W10.own) - 6) * fadeOut;
  const gapHi = interpolate(frame, [L(W10.isolated) - 6, L(W10.isolated) + 14], [0, 1], clamp);
  const truckX = interpolate(frame, [L(W10.because) - 10, L(W10.printEnd) + 30], [-2700, -720], clamp);
  const quake = interpolate(frame, [L(W10.passing) - 6, L(W10.truck) + 10, L(W10.print), L(W10.printEnd) + 30], [0, 1, 1, 0], clamp);
  const shake = { x: Math.sin(frame * 1.9) * 9 * quake + Math.sin(frame * 3.7) * 4 * quake, y: Math.sin(frame * 2.6 + 1) * 6 * quake };
  const seam = (gapHi * (0.7 + 0.3 * Math.sin(frame / 6)) + quake * (0.5 + 0.5 * Math.abs(Math.sin(frame * 1.3)))) * fadeOut;
  const vibeP = springAt(frame, fps, "SNAPPY_POP", L(W10.passing) - 4) * interpolate(frame, [L(W10.could) - 12, L(W10.could) + 6], [1, 0], clamp);
  const ifP = springAt(frame, fps, "SNAPPY_POP", L(W10.could) - 8) * interpolate(frame, [L(W10.printEnd) + 8, L(W10.printEnd) + 26], [1, 0], clamp);
  const qP = springAt(frame, fps, "ELASTIC_SQUASH", L(W10.herWhy) - 4);

  // waves from the truck's wheels
  const waves: { cx: number; r: number; a: number }[] = [];
  for (let k = 0; k < 12; k++) {
    const e = L(W10.passing) - 10 + k * 13;
    const age = frame - e;
    if (age < 0 || age > 70) continue;
    const cx = interpolate(e, [L(W10.because) - 10, L(W10.printEnd) + 30], [-2700, -720], clamp) - 200;
    waves.push({ cx, r: 40 + age * 34, a: (1 - age / 70) * quake });
  }

  // her
  const keys = [
    { frame: 0, pose: { lean: 2, headTilt: 6, headTurn: -0.2, brow: 0.6, browAngle: 0.25, eyeOpen: 1.1, smile: 0.35, armL: 10, foreL: 10, armR: 14, foreR: 12 } },
    { frame: L(W10.passing), pose: { lean: -2, headTilt: 4, brow: 0.8, browAngle: 0.5, eyeOpen: 1.2, smile: 0, armL: 16, foreL: 30, armR: 16, foreR: 30, shrug: 0.4 } },
    { frame: L(W10.herOkay) - 12, pose: "thinking" as const },
    { frame: L(W10.herWhy) - 6, pose: { lean: 3, headTilt: 8, brow: 0.7, browAngle: 0.45, eyeOpen: 1.15, smile: 0.2, armL: 20, foreL: 40, armR: 20, foreR: 40, shrug: 0.3 } },
  ];
  const lookAt = frame < L(W10.passing) - 6 ? { x: -0.7, y: -0.3 } : frame < L(W10.herOkay) - 10 ? { x: -0.9, y: 0.1 } : frame < L(W10.herWhy) - 6 ? { x: -0.3, y: -0.2 } : { x: 0.1, y: 0 };

  const hatch = (id: string, a: string, b: string) => (
    <pattern id={id} width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="18" height="18" fill={a} />
      <rect width="6" height="18" fill={b} />
    </pattern>
  );

  return (
    <TactileStage mode="dayBloom" baseColor="#141634" palette={{ shadow: "#14123A", accents: [VIOLET, CYAN, AMBER] }} vignette={0.45} grain={0.05}>
      <DepthLayer depth="subject">
        <AbsoluteFill style={world}>
          {/* outside: dusk sky, a far skyline, the soil */}
          <svg width={1920} height={1080} style={SVG}>
            <defs>
              <linearGradient id="s39-sky" x1="0" y1={-1600} x2="0" y2={GROUND} gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#141238" />
                <stop offset="0.55" stopColor="#5A3A9A" />
                <stop offset="0.85" stopColor="#E87A6A" />
                <stop offset="1" stopColor="#FFB27A" />
              </linearGradient>
              <linearGradient id="s39-soil" x1="0" y1={GROUND} x2="0" y2={2800} gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#3A2A38" />
                <stop offset="1" stopColor="#140E18" />
              </linearGradient>
            </defs>
            <rect x={-4000} y={-1800} width={8000} height={GROUND + 1800} fill="url(#s39-sky)" />
            {Array.from({ length: 16 }, (_, i) => {
              const x = -3600 + i * 200, h = 160 + ((i * 97) % 260);
              return (
                <g key={i}>
                  <rect x={x} y={GROUND - h} width={170} height={h} fill="#2A1E44" />
                  {Array.from({ length: Math.floor(h / 50) }, (_, j) => <rect key={j} x={x + 24 + (j % 2) * 70} y={GROUND - h + 24 + j * 46} width={30} height={18} fill="#FFD27A" opacity={(i + j) % 3 ? 0.55 : 0.15} />)}
                </g>
              );
            })}
            <rect x={-4000} y={GROUND} width={8000} height={1300} fill="url(#s39-soil)" />
            {Array.from({ length: 90 }, (_, i) => <circle key={i} cx={-3600 + ((i * 613) % 6400)} cy={GROUND + 80 + ((i * 211) % 900)} r={3 + (i % 4)} fill="#5A4458" opacity={0.4} />)}
            {/* ground waves */}
            <defs><clipPath id="s39-soilclip"><rect x={-4000} y={GROUND + 30} width={8000} height={1400} /></clipPath></defs>
            <g clipPath="url(#s39-soilclip)">
              {waves.map((w, i) => (
                <g key={i} opacity={w.a}>
                  <circle cx={w.cx} cy={GROUND + 30} r={w.r} fill="none" stroke={AMBER} strokeWidth={10} opacity={0.6} />
                  <circle cx={w.cx} cy={GROUND + 30} r={w.r} fill="none" stroke={AMBER} strokeWidth={34} opacity={0.15} style={{ filter: "blur(6px)" }} />
                </g>
              ))}
            </g>
          </svg>

          {/* the building: it shakes */}
          <AbsoluteFill style={{ transform: `translate(${shake.x}px, ${shake.y}px)` }}>
            <AbsoluteFill style={{ clipPath: `polygon(${WALL_L + 60}px ${ROOF + 90}px, ${WALL_R - 60}px ${ROOF + 90}px, ${WALL_R - 60}px ${CUT_Y}px, ${WALL_L + 60}px ${CUT_Y}px)` }}>
              <WhiteFabRoom lights={() => 1} />
            </AbsoluteFill>
            <Shaft id="s39g1" x1={420} y1={40} x2={380} y2={900} w1={160} w2={420} color="#FFFFFF" opacity={0.12} />
            <Shaft id="s39g2" x1={1500} y1={40} x2={1560} y2={900} w1={160} w2={420} color="#FFFFFF" opacity={0.1} />
            <SubFabSection lit={1} id="s39sf" />
            <svg width={1920} height={1080} style={SVG}>
              <defs>
                {hatch("s39-wall", "#C8CCDC", "#A4A8BE")}
                {hatch("s39-found", "#9A9EB4", "#7C8098")}
              </defs>
              {/* the sub-fab hall must not spill outside the walls */}
              <rect x={-700} y={CUT_Y - 4} width={WALL_L + 700} height={GROUND - CUT_Y + 4} fill="url(#s39-sky)" />
              <rect x={WALL_R} y={CUT_Y - 4} width={500} height={GROUND - CUT_Y + 4} fill="url(#s39-sky)" />
              <rect x={-700} y={GROUND} width={WALL_L + 700} height={260} fill="url(#s39-soil)" />
              <rect x={WALL_R} y={GROUND} width={500} height={260} fill="url(#s39-soil)" />
              {/* walls + roof (cut) */}
              <rect x={WALL_L} y={ROOF} width={60} height={FOUND - ROOF} fill="url(#s39-wall)" />
              <rect x={WALL_R - 60} y={ROOF} width={60} height={FOUND - ROOF} fill="url(#s39-wall)" />
              <rect x={WALL_L} y={ROOF} width={WALL_R - WALL_L} height={90} fill="url(#s39-wall)" />
              <rect x={WALL_L} y={ROOF - 4} width={WALL_R - WALL_L} height={4} fill="#FFFFFF" />
              {[WALL_L - 2, WALL_R - 2].map((x, k) => <rect key={k} x={x} y={ROOF} width={4} height={FOUND - ROOF} fill="#FFFFFF" opacity={0.8} />)}
              {/* building columns + foundation */}
              {BLD_COLS.map((x, k) => <rect key={k} x={x} y={SLAB_BOT} width={100} height={GROUND - SLAB_BOT} fill="url(#s39-wall)" />)}
              <rect x={WALL_L} y={FOUND} width={WALL_R - WALL_L} height={260} fill="url(#s39-soil)" />
              <rect x={WALL_L} y={GROUND} width={WALL_R - WALL_L} height={FOUND - GROUND} fill="url(#s39-found)" />
              <rect x={WALL_L} y={GROUND} width={WALL_R - WALL_L} height={4} fill="#5A5E78" />
            </svg>
          </AbsoluteFill>

          {/* the machine and its own floor: still */}
          <svg width={1920} height={1080} style={SVG}>
            <defs>
              {hatch("s39-ped", "#B6C8E4", "#8EA4C8")}
              <linearGradient id="s39-col" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#9AAAC8" />
                <stop offset="0.3" stopColor="#D2DCEE" />
                <stop offset="1" stopColor="#6E7EA0" />
              </linearGradient>
            </defs>
            {/* gaps around the block (dark) */}
            <rect x={PED.x0 - GAP} y={CUT_Y - 2} width={PED.x1 - PED.x0 + 2 * GAP} height={SLAB_BOT - CUT_Y + 4} fill="#07080F" />
            <rect x={PED.x0 - GAP} y={GROUND - 2} width={PED.x1 - PED.x0 + 2 * GAP} height={PED.foot - GROUND + GAP} fill="#07080F" />
            {/* the block: slab, columns, foundation */}
            <rect x={PED.x0} y={CUT_Y} width={PED.x1 - PED.x0} height={SLAB_BOT - CUT_Y} fill="url(#s39-ped)" />
            <rect x={PED.x0} y={CUT_Y} width={PED.x1 - PED.x0} height={18} fill="#F2F6FF" />
            {PED_COLS.map((x, k) => <rect key={k} x={x - 50} y={SLAB_BOT} width={100} height={GROUND - SLAB_BOT} fill="url(#s39-col)" />)}
            <rect x={PED.x0} y={GROUND} width={PED.x1 - PED.x0} height={PED.foot - GROUND} fill="url(#s39-ped)" />
            {/* air mounts between block and machine */}
            {[340, 760, 1160, 1580].map((x, k) => <rect key={k} x={x - 30} y={CUT_Y - 8} width={60} height={10} rx={5} fill={CYAN} opacity={0.6} />)}
            {/* the isolated patch of clean-room floor (perspective) */}
            <polygon points={`${PED.x0 + 30},880 ${PED.x1 - 30},880 ${PED.x1 + 30},${CUT_Y} ${PED.x0 - 30},${CUT_Y}`} fill={CYAN} opacity={0.06 + 0.08 * pedHi} />
            {/* seams: the gaps glow */}
            {seam > 0.01 ? (
              <g opacity={Math.min(1, seam)} style={{ mixBlendMode: "screen" }}>
                <polyline points={`${PED.x0 - 30},${CUT_Y} ${PED.x0 + 30},880 ${PED.x1 - 30},880 ${PED.x1 + 30},${CUT_Y}`} fill="none" stroke={CYAN} strokeWidth={6} />
                {[PED.x0 - GAP / 2, PED.x1 + GAP / 2].map((x, k) => <line key={k} x1={x} y1={CUT_Y} x2={x} y2={SLAB_BOT} stroke={CYAN} strokeWidth={8} />)}
                <polyline points={`${PED.x0 - GAP / 2},${GROUND} ${PED.x0 - GAP / 2},${PED.foot + GAP / 2} ${PED.x1 + GAP / 2},${PED.foot + GAP / 2} ${PED.x1 + GAP / 2},${GROUND}`} fill="none" stroke={CYAN} strokeWidth={8} />
              </g>
            ) : null}
            {pedHi > 0.01 ? (
              <g opacity={Math.min(1, pedHi)}>
                <rect x={PED.x0 - 40} y={CUT_Y - 30} width={PED.x1 - PED.x0 + 80} height={PED.foot - CUT_Y + 60} rx={30} fill="none" stroke={CYAN} strokeWidth={8} strokeDasharray="30 18" strokeDashoffset={-frame * 2} />
              </g>
            ) : null}
            <FloorReflection y={MY} id="s39" opacity={0.3} fade={200}>
              <EuvMachine x={MX} y={MY} s={MS} t={t} glow={glow} keyLight="#FFFFFF" ambient="#C8D4FF" vpScreen={FAB_VP} id="s39r" />
            </FloorReflection>
            <EuvMachine x={MX} y={MY} s={MS} t={t} glow={glow} keyLight="#FFFFFF" ambient="#C8D4FF" vpScreen={FAB_VP} id="s39" />
            <ellipse cx={PORT.x} cy={PORT.y} rx={150} ry={150} fill={VIOLET} opacity={0.22 * strobe} style={{ filter: "blur(30px)", mixBlendMode: "screen" }} />
          </svg>

          {/* her, on the building's floor (she feels it) */}
          <AbsoluteFill style={{ transform: `translate(${shake.x * 0.8}px, ${shake.y * 0.8}px)` }}>
            <ContactShadow x={HER.x} y={HER.y} width={190} color="#1A1440" opacity={0.35} />
            <SuitLeadFigure x={HER.x} y={HER.y} h={HER.h} keys={keys} lookAt={lookAt} facing={-1} rim="#B46BFF" keyLight="#FFFFFF" offset={o} />
          </AbsoluteFill>

          {/* the street + the truck */}
          <svg width={1920} height={1080} style={SVG}>
            <rect x={-4000} y={GROUND - 6} width={4000 + WALL_L} height={40} fill="#2A2A36" />
            <rect x={-4000} y={GROUND - 10} width={4000 + WALL_L} height={6} fill="#5A5A70" />
            {Array.from({ length: 30 }, (_, i) => <rect key={i} x={-3900 + i * 130} y={GROUND + 12} width={60} height={5} fill="#E8E0C0" opacity={0.6} />)}
            {[-2400, -1500, -700].map((x, k) => (
              <g key={k}>
                <rect x={x} y={GROUND - 330} width={10} height={324} fill="#3A3A4C" />
                <rect x={x - 40} y={GROUND - 336} width={60} height={10} rx={5} fill="#3A3A4C" />
                <ellipse cx={x - 30} cy={GROUND - 322} rx={22} ry={8} fill="#FFE2A8" />
                <path d={`M ${x - 52} ${GROUND - 320} L ${x - 8} ${GROUND - 320} L ${x + 60} ${GROUND} L ${x - 120} ${GROUND} Z`} fill="#FFE2A8" opacity={0.08} />
              </g>
            ))}
            {truckX > -2700 ? <BoxTruck x={truckX} y={GROUND - 4} s={1.15} spin={frame * 14} bounce={Math.sin(frame * 2.1) * 2} /> : null}
          </svg>
          <Motes seed="s39" n={40} color="#FFFFFF" t={frame} area={{ x: 0, y: 60, w: 1920, h: 860 }} size={2.2} opacity={0.4} />
        </AbsoluteFill>
      </DepthLayer>
      <DepthLayer depth="foreground">
        <Pill frame={frame} fps={fps} at={L(W10.own) - 4} out={L(W10.because) - 14} x={960} y={110} color="#BFF4FF" bg="rgba(6,20,34,0.88)" size={50}>
          its own floor
        </Pill>
        <Pill frame={frame} fps={fps} at={L(W10.isolated) - 4} out={L(W10.because) - 14} x={960} y={200} color="#E8FBFF" bg="rgba(6,20,34,0.88)" size={40}>
          a gap all round · not touching the building
        </Pill>
        <ScopeCard x={1230} y={70} w={620} title="SHAKE" labels={["building", "machine"]} colors={[AMBER, CYAN]} t={frame} p={vibeP} mode="vibe" amp={quake} />
        {/* "could ruin the print": what a shake would do */}
        {ifP > 0.01 ? (
          <svg width={1920} height={1080} style={SVG}>
            <g transform={`translate(1080 760) scale(${Math.min(1.08, ifP)})`} opacity={Math.min(1, ifP * 1.6)}>
              <circle r={190} fill="rgba(10,10,24,0.92)" stroke={AMBER} strokeWidth={6} strokeDasharray="20 14" />
              <clipPath id="s39-ifclip"><circle r={180} /></clipPath>
              <g clipPath="url(#s39-ifclip)">
                <g transform="translate(-150 -150) scale(0.3)">
                  {PATTERN.slice(0, 3).concat(PATTERN.slice(10, 17)).map((r, k) => <rect key={k} x={r.x} y={r.y} width={r.w} height={r.h} rx={8} fill="#3FE0FF" opacity={0.85} />)}
                  {[0, 1, 2].map((c) => (
                    <g key={c} transform={`translate(${Math.sin(frame * 1.7 + c * 2) * 40 + (c - 1) * 30} ${Math.cos(frame * 1.3 + c) * 20})`} opacity={0.45}>
                      {PATTERN.slice(3, 10).map((r, k) => <rect key={k} x={r.x} y={r.y} width={r.w} height={r.h} rx={6} fill={VIOLET} />)}
                    </g>
                  ))}
                </g>
              </g>
              <text x={0} y={-212} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill={AMBER}>if it shook…</text>
              <g transform="translate(0 232)">
                <path d="M -26 18 L 0 -26 L 26 18 Z" fill={AMBER} />
                <text x={0} y={12} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill="#1A1206">!</text>
                <text x={42} y={14} fontFamily={FONT} fontWeight={900} fontSize={36} fill="#FFE2A8">ruined print</text>
              </g>
            </g>
          </svg>
        ) : null}
        {/* her line */}
        <Pill frame={frame} fps={fps} at={L(W10.herLasers) - 4} out={tail !== undefined ? tail + 2 : undefined} x={620} y={190} color="#FFC8CC" bg="rgba(30,10,16,0.88)" size={44}>
          <IconLaser />lasers
        </Pill>
        <Pill frame={frame} fps={fps} at={L(W10.herTin) - 4} out={tail !== undefined ? tail + 6 : undefined} x={900} y={190} color="#E6ECF8" bg="rgba(16,18,30,0.88)" size={44}>
          <IconTin />tin
        </Pill>
        <Pill frame={frame} fps={fps} at={L(W10.herMirrors) - 4} out={tail !== undefined ? tail + 10 : undefined} x={1170} y={190} color="#D9CCFF" bg="rgba(14,8,40,0.88)" size={44}>
          <IconMirror />mirrors
        </Pill>
        {qP > 0.01 && (tail === undefined || frame < tail) ? <QMark p={qP} /> : null}
        <Grade shadows="#2A1A6A" highlights="#FFFFFF" strength={0.3} />
      </DepthLayer>
    </TactileStage>
  );
};
