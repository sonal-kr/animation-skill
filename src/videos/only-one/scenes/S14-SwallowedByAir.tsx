/**
 * S14 · Swallowed by Air (global 8490–9410, offset 8490). Back in the night print shop (S11's room), quiet now.
 * She has clamped the EUV pen in a brass optics holder on the desk, aimed at a paper target; a steel ruler lies
 * under the beam path.
 * "There was just one problem": she clicks the pen on; the violet beam shoots out… and dies a few centimetres
 * from the tip. "swallowed by almost everything": push in to the dying beam; a callout bubble shows photons
 * vanishing as air molecules swallow them. "Glass": she slides her water glass into the beam: it stops dead at
 * the glass wall (✕ glass). "air": the glass slides away, the beam fizzles out in open air (✕ air).
 * "even a few centimetres of ordinary air": a bracket on the ruler. She: "Wait, it can't even get through air?"
 * waving her hand through the empty air past the beam. "Nope.": the pen sputters off; she slumps. Whip → S15.
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ExperiencerCharacter, useCharacterDrive, springAt, springTrack, breathe, BODY, FIGURE_HEIGHT, type PoseParams } from "../../../components/hybrid-kit";
import { LEAD } from "../props/lead";
import { FocusLayer, camPoint } from "../props/camera";
import { Bokeh, Grade, SVG, Motes, Shaft } from "../props/cine";
import { ShopWall, NeedlePen, Forearm, armPts, HBracket, SHOP, LAMP_AMBER, EUV } from "../props/printshop";
import { PenClamp, DeskRuler, WaterGlass, TargetCard, DyingBeam, MoleculeBubble, Nope } from "../props/absorb";
import { P4, W4 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const HER = { x: 690, y: 1600, h: 1350 };
const PEN_S = 0.45;
const PEN_LEN = 540;
const PEN_X = 700; // pen tail (world)
const TIP = { x: PEN_X + PEN_LEN * PEN_S, y: 884 };
const CLAMP = { x: PEN_X + 120, y: 946 };
const CM = 34; // px per cm on the ruler
const BEAM_LEN = 3.2 * CM;
const GLASS_REST = 1150, GLASS_IN = 1052, GLASS_Y = 968;

type P = { x: number; y: number };

/** 2-bone IK for the rig's arm: returns { upper, fore } angles that put the hand on `target` (screen px). */
function reach(target: P, side: 1 | -1, pose: PoseParams): { upper: number; fore: number } {
  const d = BODY.female;
  const s = HER.h / FIGURE_HEIGHT;
  const hipY = -(d.thigh + d.shin - Math.max(0, Math.min(1, pose.crouch)) * 46);
  // screen → local, undo the lean (rotation about the hip)
  const lx = (target.x - HER.x) / s, ly = (target.y - HER.y) / s;
  const a = (-pose.lean * Math.PI) / 180;
  const dx0 = lx, dy0 = ly - hipY;
  const qx = dx0 * Math.cos(a) - dy0 * Math.sin(a), qy = hipY + dx0 * Math.sin(a) + dy0 * Math.cos(a);
  const sh = { x: side * d.shoulderHalf, y: hipY - d.torsoLen - pose.shrug * 12 };
  const Dx = side * (qx - sh.x), Dy = qy - sh.y;
  const U = d.upperArm, F = d.foreArm;
  const dist = Math.max(Math.abs(U - F) + 1, Math.min(U + F - 0.5, Math.hypot(Dx, Dy)));
  const phi = Math.atan2(Dx, Dy);
  const alpha = Math.acos(Math.max(-1, Math.min(1, (U * U + dist * dist - F * F) / (2 * U * dist))));
  const up = phi - alpha;
  const ex = Math.sin(up) * U, ey = Math.cos(up) * U;
  const k = dist / Math.hypot(Dx, Dy);
  const b = Math.atan2(Dx * k - ex, Dy * k - ey);
  return { upper: (up * 180) / Math.PI, fore: ((up - b) * 180) / Math.PI };
}

export const S14SwallowedByAir: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P4.S14.offset;
  const L = (g: number) => g - o;
  const t = frame;

  // ── the pen + beam ──
  const CLICK = L(W4.problem) - 6;
  const OFF = L(W4.nope) + 2;
  const on = frame < CLICK ? 0 : frame < OFF ? Math.min(1, (frame - CLICK) / 5) : Math.max(0, 1 - (frame - OFF) / 10) * (0.6 + 0.4 * Math.sin((frame - OFF) * 2.2));
  const glassIn = springAt(frame, fps, "TACTILE_WEIGHT", L(W4.glass) - 16);
  const glassOut = springAt(frame, fps, "TACTILE_WEIGHT", L(W4.air) - 10);
  const gk = Math.min(1.02, glassIn) - Math.min(1.02, glassOut);
  const glassX = GLASS_REST + (GLASS_IN - GLASS_REST) * gk;
  const glassWall = glassX - 46 * 0.92;
  const stopAt = glassWall < TIP.x + BEAM_LEN ? glassWall : undefined;
  const heat = stopAt !== undefined ? Math.min(1, (stopAt < TIP.x + BEAM_LEN * 0.6 ? 1 : 0.4)) * on : 0;
  const nGlass = springAt(frame, fps, "SNAPPY_POP", L(W4.glass) + 2);
  const nGlassOut = interpolate(frame, [L(W4.air) - 8, L(W4.air) + 2], [1, 0], clamp);
  const nAir = springAt(frame, fps, "SNAPPY_POP", L(W4.air) + 6);
  const nAirOut = interpolate(frame, [L(W4.herWait) - 10, L(W4.herWait)], [1, 0], clamp);
  const few = springAt(frame, fps, "SNAPPY_POP", L(W4.few) - 4);
  const fewOut = interpolate(frame, [L(W4.herWait) - 10, L(W4.herWait)], [1, 0], clamp);
  const bubble = springAt(frame, fps, "SNAPPY_POP", L(W4.swallowed) - 4) * interpolate(frame, [L(W4.eatEnd), L(W4.eatEnd) + 14], [1, 0], clamp);

  // ── her ──
  const KEYS = [
    { frame: 0, pose: { lean: 3, headTilt: 10, headTurn: 0.35, brow: 0.3, browAngle: 0, eyeOpen: 1.0, smile: 0.4, shrug: 0.05, crouch: 0 } },
    { frame: CLICK + 10, pose: { lean: 4, headTilt: 12, headTurn: 0.4, brow: 0.45, browAngle: 0, eyeOpen: 1.05, smile: 0.35, shrug: 0.1 } },
    { frame: L(W4.swallowed) - 4, pose: { lean: 5, headTilt: 14, headTurn: 0.45, brow: 0.65, browAngle: 0.45, eyeOpen: 1.12, smile: -0.1, shrug: 0.2 } },
    { frame: L(W4.glass) - 20, pose: { lean: 7, headTilt: 14, headTurn: 0.45, brow: 0.5, browAngle: 0.3, eyeOpen: 1.05, smile: 0.05, shrug: 0.1 } },
    { frame: L(W4.air) + 6, pose: { lean: 5, headTilt: 12, headTurn: 0.45, brow: 0.8, browAngle: 0.55, eyeOpen: 1.2, smile: -0.25, shrug: 0.25 } },
    { frame: L(W4.herWait) - 6, pose: { lean: 4, headTilt: -4, headTurn: 0.1, brow: 1, browAngle: 0.5, eyeOpen: 1.3, smile: -0.2, shrug: 0.5 } },
    { frame: L(W4.nope) + 4, pose: { lean: 0, headTilt: 12, headTurn: 0.15, brow: -0.1, browAngle: 0.85, eyeOpen: 0.72, smile: -0.45, shrug: 0.45 } },
  ];
  const driven = useCharacterDrive("viewer", KEYS, o);
  const base = driven.pose;
  const lean = springTrack(frame, fps, KEYS.map((k) => ({ frame: k.frame, value: { lean: k.pose.lean }, preset: "TACTILE_WEIGHT" as const }))).lean;
  const poseB = { ...base, lean };

  // right hand (screen right): pen button → desk → glass → desk → wave through the air → desk
  const penBtn = { x: PEN_X + 20, y: TIP.y - 4 };
  const press = frame > CLICK - 3 && frame < CLICK + 5 ? 7 * Math.sin(((frame - CLICK + 3) / 8) * Math.PI) : 0;
  const rest = { x: 1000, y: 958 };
  const glassHand = { x: glassX + 6, y: GLASS_Y - 158 }; // fingers on the rim, arm clear of the beam
  const waveA = L(W4.herIt) - 8, waveB = L(W4.herEnd) + 6;
  const wave = { x: 1060 + 44 * Math.sin((frame - waveA) * 0.42), y: 772 + 14 * Math.cos((frame - waveA) * 0.84) };
  const handKeys: { frame: number; value: P; preset?: "SNAPPY_POP" | "TACTILE_WEIGHT" }[] = [
    { frame: 0, value: penBtn },
    { frame: CLICK + 16, value: rest, preset: "TACTILE_WEIGHT" },
    { frame: L(W4.glass) - 36, value: { x: GLASS_REST + 6, y: GLASS_Y - 158 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W4.air) + 22, value: rest, preset: "TACTILE_WEIGHT" },
    { frame: L(W4.herWait) - 4, value: { x: 1030, y: 780 }, preset: "SNAPPY_POP" },
    { frame: waveB, value: { x: 1070, y: 850 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W4.nope) + 2, value: { x: 960, y: 960 }, preset: "TACTILE_WEIGHT" },
  ];
  let handR = springTrack(frame, fps, handKeys);
  const holdingGlass = frame >= L(W4.glass) - 22 && frame < L(W4.air) + 6;
  if (holdingGlass) handR = glassHand;
  if (frame >= waveA && frame < waveB) {
    const k = Math.min(1, (frame - waveA) / 8) * Math.min(1, (waveB - frame) / 8);
    handR = { x: handR.x + (wave.x - handR.x) * k, y: handR.y + (wave.y - handR.y) * k };
  }
  if (frame < CLICK + 6) handR = { x: handR.x, y: handR.y + press };
  const handL = { x: 540 + 4 * Math.sin(t * 0.03), y: 950 };
  const ikR = reach(handR, 1, poseB);
  const ikL = reach(handL, -1, poseB);
  const pose = { ...poseB, armR: ikR.upper, foreR: ikR.fore, armL: ikL.upper, foreL: ikL.fore };
  const drive = { ...driven, pose };
  const ap = armPts(pose, HER.x, HER.y, HER.h);

  // ── camera ──
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 1.0, fx: 960, fy: 560 } },
    { frame: CLICK - 18, value: { z: 1.22, fx: 880, fy: 700 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W4.swallowed) - 14, value: { z: 1.8, fx: 1060, fy: 860 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W4.few) - 12, value: { z: 1.95, fx: 1050, fy: 900 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W4.herWait) - 16, value: { z: 1.2, fx: 860, fy: 640 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W4.nope) - 4, value: { z: 1.28, fx: 820, fy: 600 }, preset: "TACTILE_WEIGHT" },
  ]);
  const zoom = cam.z * (1 + 0.003 * breathe(frame, fps, 4, "s14"));
  const focus = { x: cam.fx, y: cam.fy };
  const beamEnd = { x: stopAt ?? TIP.x + BEAM_LEN * 0.7, y: TIP.y };
  const anchor = camPoint(beamEnd, zoom, focus, 1);

  return (
    <TactileStage mode="dayBloom" baseColor="#2A140C" palette={{ shadow: "#1A0A08", accents: [LAMP_AMBER, EUV, "#5BE0FF"] }} vignette={0.58} grain={0.05}>
      <DepthLayer depth="farSky">
        <FocusLayer zoom={Math.pow(zoom, 0.85)} focus={focus} carry={1} p={1}>
          <ShopWall t={t} clock={11.4 + frame / 3600} ticks={[]} />
          <Shaft id="s14-lamp" x1={960} y1={150} x2={1000} y2={1000} w1={200} w2={900} color={LAMP_AMBER} opacity={0.2} />
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="subject">
        <FocusLayer zoom={zoom} focus={focus} carry={1} p={1}>
          <ExperiencerCharacter
            id="viewer"
            x={HER.x}
            y={HER.y}
            height={HER.h}
            look={LEAD}
            rim="#FFC77A"
            drive={drive}
            lookAt={frame > L(W4.herWait) - 6 && frame < L(W4.nope) ? { x: 0.15, y: 0.05 } : { x: 0.85, y: 0.7 }}
            timelineOffset={o}
          />
          <svg width={1920} height={1080} style={SVG}>
            <defs>
              <linearGradient id="s14-desk" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#7A4A22" />
                <stop offset="0.4" stopColor="#5A3216" />
                <stop offset="1" stopColor="#2A1408" />
              </linearGradient>
              <radialGradient id="s14-pool" cx="0.5" cy="0.2" r="0.6">
                <stop offset="0" stopColor={LAMP_AMBER} stopOpacity={0.45} />
                <stop offset="1" stopColor={LAMP_AMBER} stopOpacity={0} />
              </radialGradient>
            </defs>
            <path d={`M -300 ${SHOP.deskY} L 2220 ${SHOP.deskY} L 2600 1500 L -700 1500 Z`} fill="url(#s14-desk)" />
            <rect x={-300} y={SHOP.deskY - 6} width={2520} height={10} fill="#9A6A3A" />
            {Array.from({ length: 14 }, (_, i) => <line key={i} x1={-300 + i * 190} y1={SHOP.deskY} x2={-700 + i * 260} y2={1500} stroke="#2A1408" strokeWidth={2} opacity={0.35} />)}
            <path d={`M -300 ${SHOP.deskY} L 2220 ${SHOP.deskY} L 2600 1500 L -700 1500 Z`} fill="url(#s14-pool)" />
            {/* the four-pass sheet from S11, pushed aside */}
            <path d="M 200 900 L 500 900 L 480 1010 L 160 1010 Z" fill="#F6EEDC" opacity={0.9} />
            {Array.from({ length: 8 }, (_, i) => <line key={i} x1={230 + i * 32} y1={915} x2={220 + i * 32} y2={995} stroke={["#24307A", "#1F6E7A", "#7A2A6A", "#2A6A3A"][i % 4]} strokeWidth={5} />)}
            <TargetCard x={1640} y={952} />
            <DeskRuler x0={TIP.x} x1={TIP.x + 15 * CM} y={986} cm={CM} />
            <PenClamp x={CLAMP.x} y={CLAMP.y} span={160} h={44} />
            <g transform={`translate(${PEN_X} ${TIP.y}) scale(${PEN_S})`}>
              <NeedlePen x={0} y={0} len={PEN_LEN} glow={0.5 + 0.7 * on} />
            </g>
            <WaterGlass x={glassX} y={GLASS_Y} heat={heat} />
            <DyingBeam id="s14b" x0={TIP.x + 2} y={TIP.y} len={BEAM_LEN} on={on} stopAt={stopAt} t={t} />
            <Nope x={GLASS_IN + 80} y={TIP.y - 40} p={nGlass * nGlassOut} text="glass" size={46} />
            <Nope x={TIP.x + BEAM_LEN + 40} y={TIP.y - 40} p={nAir * nAirOut} text="air" size={46} />
            <g opacity={fewOut}>
              <HBracket x0={TIP.x} x1={TIP.x + BEAM_LEN} y={TIP.y + 58} color="#B8303A" label="a few cm" p={few} size={30} />
            </g>
            {/* her forearms over the desk */}
            <Forearm a={ap.elbowL} b={ap.handL} w={ap.armW} handR={ap.handRad} />
            <Forearm a={ap.elbowR} b={ap.handR} w={ap.armW} handR={ap.handRad} />
          </svg>
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="foreground">
        <FocusLayer zoom={Math.pow(zoom, 1.2)} focus={focus} carry={1} p={1}>
          <Bokeh seed="s14fg" n={7} colors={[LAMP_AMBER, "#FFE6B8"]} rMin={60} rMax={130} area={{ x: -100, y: 960, w: 2100, h: 200 }} opacity={0.2} blur={14} />
          <Motes seed="s14m" n={36} color="#FFE6B8" t={t} area={{ x: 300, y: 100, w: 1300, h: 900 }} size={2.2} opacity={0.35} />
        </FocusLayer>
        <svg width={1920} height={1080} style={SVG}>
          <MoleculeBubble id="s14mb" x={1500} y={330} r={180} p={bubble} t={t} anchor={anchor} label="air molecules" />
        </svg>
        <Grade shadows="#1A0A14" highlights="#FFE0A8" strength={0.38} />
      </DepthLayer>
    </TactileStage>
  );
};
