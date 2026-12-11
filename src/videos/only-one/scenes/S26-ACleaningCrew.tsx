/**
 * S26 · A Cleaning Crew (global 16006–17060, offset 16006) — Part 7's last scene, one continuous camera move.
 * The whip (rewind) lands on a clean source chamber again (cutaway, 1.9×): the star still throws tin.
 * "So the chamber is flushed with hydrogen gas": inlets in the chamber roof and the collector's centre hole open and
 * pale-cyan H₂ streams sweep past the collector and the star down to a turbo pump; the camera eases back to the
 * whole chamber. "The hydrogen grabs the stray tin, turns it into a gas and carries it out to the pumps": a
 * magnifier on the collector: a tin atom on the mirror, four H dock on it ("grabs"), it lifts off as SnH₄ ("a gas"),
 * and drifts away ("to the pumps"); in the chamber the specks are caught mid-flight and ride the streams into the
 * pump. "The machine is constantly cleaning up after its own stars": the camera pulls all the way back; the cutaway
 * is the machine itself, x-rayed, standing in the white clean room (S22/S23's set), spraying and flushing nonstop.
 * Her line: "So it's a star factory with a cleaning crew." (she points at it, grins); two labels pop: STAR FACTORY,
 * + CLEANING CREW. Part 8 ("Now you have the light…") continues from here.
 */
import React, { useMemo } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ContactShadow, springAt, springTrack, rgba } from "../../../components/hybrid-kit";
import { FocusLayer, Pill } from "../props/camera";
import { Grade, Motes, SVG, Shaft, Bokeh } from "../props/cine";
import { LightPath, CutShell, PLASMA } from "../props/cutaway";
import { PumpPort } from "../props/absorb";
import { WhiteFabRoom } from "../props/fab";
import { TinSpray, H2Flow, TinBubble, bursts, PUMP_IN } from "../props/tinclean";
import { SuitLeadFigure } from "../sheet/SuitLeadFigure";
import { WallClock, CLOCK } from "./S22-FiftyThousandASecond";
import { P7, W7 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** the cutaway placed in the clean room as the x-rayed machine: fab = T(cutaway) */
const K = 0.72;
const T = (p: { x: number; y: number }) => ({ x: 210 + (p.x - 80) * K, y: 880 - (1030 - p.y) * K });
const HER = { x: 1640, y: 1000, h: 330 };
const FLOOR = 900;

/** camera key in cutaway terms: world point F (cutaway) lands on screen point S at cutaway zoom zc */
const ck = (F: { x: number; y: number }, S: { x: number; y: number }, zc: number) => {
  const f = T(F);
  return { z: zc / K, fx: f.x, fy: f.y, tx: S.x, ty: S.y };
};

export const S26ACleaningCrew: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P7.S26.offset;
  const L = (g: number) => g - o;
  const t = frame;

  const cam = springTrack(frame, fps, [
    { frame: 0, value: ck(PLASMA, { x: 860, y: 560 }, 1.9) },
    { frame: L(W7.chamber) - 10, value: ck({ x: 349, y: 575 }, { x: 700, y: 540 }, 1.22), preset: "TACTILE_WEIGHT" },
    { frame: L(W7.machine2) - 12, value: ck({ x: 960, y: 575 }, { x: 960, y: 540 }, 1.0), preset: "TACTILE_WEIGHT" },
    { frame: L(W7.constantly) - 4, value: { z: 1.0, fx: 960, fy: 540, tx: 960, ty: 540 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W7.herSo) - 10, value: { z: 1.06, fx: 1100, fy: 700, tx: 1100, ty: 700 }, preset: "TACTILE_WEIGHT" },
  ]);
  const zoom = cam.z;
  const focus = { x: cam.fx, y: cam.fy };
  const to = { x: cam.tx, y: cam.ty };
  /** how much of the clean room is around the cutaway (0 = cutaway fills the frame) */
  const room = interpolate(zoom, [1.12, 1 / K], [1, 0], clamp);

  // tin: a few specks stick before the hydrogen arrives (then lift away); after that every speck is flushed
  const stickList = useMemo(() => bursts(0, L(W7.flushed), 4, 3), []);
  const flushList = useMemo(() => bursts(L(W7.flushed), P7.S26.duration, 4, 3), []);
  const flow = interpolate(frame, [L(W7.flushed) - 6, L(W7.hydrogen) + 10], [0, 1], clamp);
  const stickFade = interpolate(frame, [L(W7.hydrogen), L(W7.gasEnd) + 30], [1, 0], clamp);
  const pumpGlow = interpolate(frame, [L(W7.pumps) - 10, L(W7.pumps) + 6], [0.3, 1], clamp) * flow;
  const spin = (frame * (0.02 + 0.16 * flow)) % 1;
  const lastF = Math.floor(frame / 4) * 4;
  const flash = Math.exp(-(frame - lastF) / 2.2);

  // the magnifier
  const bubP = springAt(frame, fps, "SNAPPY_POP", L(W7.hydrogen2) - 6) * interpolate(frame, [L(W7.pumpsEnd) + 6, L(W7.machine2) - 4], [1, 0], clamp);
  const dock = interpolate(frame, [L(W7.grabs) - 4, L(W7.stray) + 14], [0, 4], clamp);
  const lift = interpolate(frame, [L(W7.turns), L(W7.gas2) + 6], [0, 1], { ...clamp, easing: (x) => x * x * (3 - 2 * x) });
  const carry = interpolate(frame, [L(W7.carries), L(W7.pumpsEnd)], [0, 1], { ...clamp, easing: (x) => x * x });
  const label = frame < L(W7.grabs) - 4 ? "tin on the mirror" : frame < L(W7.turns) ? "Sn + H" : frame < L(W7.carries) ? "SnH₄ · a gas" : "→ out to the pumps";
  const anchorW = T({ x: 300, y: 470 });
  const anchor = { x: to.x + (anchorW.x - focus.x) * zoom, y: to.y + (anchorW.y - focus.y) * zoom };

  // her
  const keys = [
    { frame: 0, pose: "curious" as const },
    { frame: L(W7.herSo) - 8, pose: "pointing" as const },
    { frame: L(W7.herCleaning) - 6, pose: { lean: 2, headTilt: 4, brow: 0.55, browAngle: -0.1, eyeOpen: 1.0, smile: 0.95, armL: 30, foreL: 120, armR: 30, foreR: 120, stance: 10 } },
  ];
  const lookAt = frame < L(W7.herSo) - 8 ? { x: -0.85, y: -0.1 } : frame < L(W7.herFactory) + 10 ? { x: -0.5, y: -0.1 } : { x: 0.05, y: 0 };

  const cutStyle: React.CSSProperties = { position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transformOrigin: "0 0", transform: `translate(${210 - 80 * K}px, ${880 - 1030 * K}px) scale(${K})`, clipPath: "inset(112px 72px 42px 72px round 44px)" };

  return (
    <TactileStage mode="dayBloom" baseColor="#141634" palette={{ shadow: "#14123A", accents: ["#B46BFF", "#7FE6FF", "#FFFFFF"] }} vignette={0.45} grain={0.05}>
      <DepthLayer depth="subject">
        <FocusLayer zoom={zoom} focus={focus} carry={1} to={to} p={1}>
          <WhiteFabRoom lights={() => 1} />
          <Shaft id="s26g1" x1={420} y1={40} x2={380} y2={900} w1={160} w2={420} color="#FFFFFF" opacity={0.12} />
          <Shaft id="s26g2" x1={1500} y1={40} x2={1560} y2={900} w1={160} w2={420} color="#FFFFFF" opacity={0.1} />
          <svg width={1920} height={1080} style={SVG}>
            <WallClock x={CLOCK.x} y={CLOCK.y} r={CLOCK.r} hours={10.1 + 37} />
            {/* plinth + glowing feet under the x-rayed machine, and its soft reflection */}
            <ellipse cx={T({ x: 960, y: 0 }).x} cy={FLOOR + 6} rx={700} ry={26} fill="#1A1440" opacity={0.25} style={{ filter: "blur(10px)" }} />
            <rect x={T({ x: 80, y: 0 }).x - 16} y={880} width={1760 * K + 32} height={20} rx={6} fill="#24202E" />
            {Array.from({ length: 9 }, (_, i) => <rect key={i} x={T({ x: 80, y: 0 }).x + 20 + i * 150} y={892} width={40} height={6} rx={3} fill="#FFC75A" opacity={0.7} />)}
            <rect x={T({ x: 80, y: 0 }).x} y={902} width={1760 * K} height={120} fill="url(#s26-refl)" opacity={0.25} />
            <defs>
              <linearGradient id="s26-refl" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#6A5AD8" stopOpacity={0.6} />
                <stop offset="1" stopColor="#6A5AD8" stopOpacity={0} />
              </linearGradient>
            </defs>
          </svg>
          {/* the room stays dark while we are inside the chamber; its lights come up as the camera pulls out */}
          <div style={{ position: "absolute", left: -1500, top: -1500, width: 5000, height: 4000, background: "#07061A", opacity: 0.92 * (1 - room) }} />
          <div style={cutStyle}>
            <AbsoluteFill style={{ background: "transparent" }} />
            <CutShell />
            <LightPath t={t} />
            <svg width={1920} height={1080} style={SVG}>
              <circle cx={PLASMA.x} cy={PLASMA.y} r={60 + 50 * flash} fill="#E9C4FF" opacity={0.3 * flash} style={{ filter: "blur(14px)", mixBlendMode: "screen" }} />
            </svg>
            <H2Flow t={t} on={flow} />
            <PumpPort spin={spin} glow={pumpGlow} at={PUMP_IN} />
            <TinSpray frame={frame} list={stickList} mode="stick" seed="s26a" o={stickFade} />
            <TinSpray frame={frame} list={flushList} mode="flush" seed="s26b" />
            {/* x-ray edge: the cutaway reads as the machine seen through its skin */}
            <svg width={1920} height={1080} style={SVG} opacity={room}>
              <rect x={80} y={120} width={1760} height={910} rx={40} fill="none" stroke="#7FE6FF" strokeWidth={8} opacity={0.5} />
              <rect x={80} y={120} width={1760} height={910} rx={40} fill="none" stroke="#7FE6FF" strokeWidth={30} opacity={0.12} style={{ filter: "blur(8px)" }} />
            </svg>
          </div>
          <ContactShadow x={HER.x} y={HER.y} width={190} color="#1A1440" opacity={0.35} />
          <SuitLeadFigure x={HER.x} y={HER.y} h={HER.h} keys={keys} lookAt={lookAt} facing={-1} rim="#B46BFF" keyLight="#FFFFFF" offset={o} />
          <Motes seed="s26" n={46} color="#FFFFFF" t={t} area={{ x: 0, y: 60, w: 1920, h: 860 }} size={2.2} opacity={0.45 * room} />
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="foreground">
        <svg width={1920} height={1080} style={SVG}>
          <TinBubble x={1450} y={470} r={220} p={bubP} dock={dock} lift={lift} carry={carry} t={t} anchor={anchor} label={label} />
        </svg>
        <Pill frame={frame} fps={fps} at={L(W7.hydrogen) - 4} out={L(W7.grabs) - 16} x={1180} y={120} color="#7FE6FF" bg="rgba(6,20,34,0.85)" size={44}>
          H₂ · hydrogen
        </Pill>
        <Pill frame={frame} fps={fps} at={L(W7.herStar) - 4} x={560} y={128} color="#E9C4FF" size={46}>
          STAR FACTORY
        </Pill>
        <Pill frame={frame} fps={fps} at={L(W7.herCleaning) - 4} x={600} y={210} color="#7FE6FF" bg="rgba(6,20,34,0.85)" size={40}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 14 }}>
            + CLEANING CREW
            <svg width={44} height={26} viewBox="-22 -13 44 26">
              <circle cx={-8} cy={0} r={10} fill="#9FE8FF" />
              <circle cx={8} cy={0} r={10} fill="#7FD8F2" />
            </svg>
          </span>
        </Pill>
        <Bokeh seed="s26fg" n={5} colors={["#FFFFFF", "#C9B8FF"]} rMin={40} rMax={90} area={{ x: 1500, y: 0, w: 420, h: 1080 }} opacity={0.16 * room} blur={10} />
        <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 50%, rgba(0,0,0,0) 55%, ${rgba("#0A0820", 0.35 * (1 - room))} 100%)`, pointerEvents: "none" }} />
        <Grade shadows="#1A1450" highlights="#FFFFFF" strength={0.3} />
      </DepthLayer>
    </TactileStage>
  );
};
