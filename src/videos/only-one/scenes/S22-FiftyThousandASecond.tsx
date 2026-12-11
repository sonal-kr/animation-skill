/**
 * S22 · Fifty Thousand a Second (global 13958–14416, offset 13958) — back to reality.
 * The new drop has morphed into the porthole of the real machine (S03's opening framing, the same porthole at
 * 3.4×). "That happens…": the IMAGINATION tag peels off (part-level overlay), the porthole strobes, and a crane
 * pull-back reveals the machine in the white clean room again (S03's set, Part 1 callback). She is there in her suit,
 * herself again, a hand on her chest, relieved; she turns to watch the porthole.
 * "50,000 times every second": a counter card. "hour after hour": a wall clock's hands spin, the counter rolls to
 * 180,000,000 an hour. "day after day": the clock spins faster, a day board flips DAY 1 → 2 → 3…, the counter rolls
 * to 4,320,000,000 a day. Part 7 opens here ("The laser comes from a German company called Trumpf").
 */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ContactShadow, springAt, springTrack, breathe, rgba } from "../../../components/hybrid-kit";
import { EuvMachine, FloorReflection } from "../props/machine";
import { WhiteFabRoom, FAB_VP, FAB_FLOOR } from "../props/fab";
import { FocusLayer, commas } from "../props/camera";
import { Shaft, Motes, Bokeh, Grade, Flare, SVG, FONT } from "../props/cine";
import { SuitLeadFigure } from "../sheet/SuitLeadFigure";
import { P6, W6 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const MX = 210, MY = FAB_FLOOR, MS = 1;
export const PORT = { x: MX + 160 * MS, y: MY - 290 * MS, r: 86 * MS };
const Z0 = 3.4;
export const HER = { x: 1560, y: 1000, h: 330 };
export const CLOCK = { x: 1790, y: 470, r: 56 };

/** S22's camera (local frame; Part 7's S23 continues it past the end) */
export function s22Cam(frame: number, fps: number) {
  const o = P6.S22.offset;
  const L = (g: number) => g - o;
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: Z0, c: 1 } },
    { frame: L(W6.that) - 4, value: { z: 1.9, c: 0.6 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W6.n50000) + 6, value: { z: 1.0, c: 0.0 }, preset: "TACTILE_WEIGHT" },
  ]);
  const zoom = cam.z * (1 + 0.004 * breathe(frame, fps, 5, "s22z")) + interpolate(frame, [L(W6.hour), P6.S22.duration], [0, 0.015], clamp);
  return { zoom, c: cam.c };
}

/** the clock's hour value at S22 local frame f (spins on "hour", faster on "day") */
export function s22Hours(frame: number) {
  const o = P6.S22.offset;
  const L = (g: number) => g - o;
  const spinH = interpolate(frame, [L(W6.hour) - 4, L(W6.day) - 4], [0, 3], clamp) + interpolate(frame, [L(W6.day) - 4, P6.S22.duration], [0, 30], clamp);
  return { hours: 10.1 + spinH, spinH };
}

export const Counter: React.FC<{ value: number; unit: string; p: number; roll: number }> = ({ value, unit, p, roll }) =>
  p > 0.01 ? (
    <div style={{ position: "absolute", left: 960, top: 92, transform: `translate(-50%, 0) scale(${Math.min(1.05, p) * (1 + 0.06 * roll)})`, transformOrigin: "50% 0", opacity: Math.min(1, p * 1.6), padding: "14px 40px 16px", borderRadius: 30, background: "rgba(20,14,52,0.82)", border: "3px solid rgba(180,107,255,0.7)", fontFamily: FONT, textAlign: "center", boxShadow: "0 10px 40px rgba(20,10,60,0.35)" }}>
      <div style={{ fontWeight: 900, fontSize: 84, lineHeight: 1.05, color: "#FFFFFF", textShadow: "0 0 22px rgba(180,107,255,0.9)" }}>{commas(value)}</div>
      <div style={{ fontWeight: 800, fontSize: 32, letterSpacing: 3, color: "#D9C2FF" }}>tiny stars {unit}</div>
    </div>
  ) : null;

export const WallClock: React.FC<{ x: number; y: number; r: number; hours: number }> = ({ x, y, r, hours }) => {
  const ha = (hours / 12) * Math.PI * 2 - Math.PI / 2;
  const ma = hours * Math.PI * 2 - Math.PI / 2;
  return (
    <g>
      <circle cx={x + 6} cy={y + 8} r={r + 6} fill="#2A2E50" opacity={0.25} />
      <circle cx={x} cy={y} r={r + 6} fill="#C9CEDF" />
      <circle cx={x} cy={y} r={r} fill="#FBFCFF" />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <line key={i} x1={x + Math.cos(a) * r * 0.8} y1={y + Math.sin(a) * r * 0.8} x2={x + Math.cos(a) * r * 0.92} y2={y + Math.sin(a) * r * 0.92} stroke="#3A3E66" strokeWidth={i % 3 ? 2 : 4} />;
      })}
      <line x1={x} y1={y} x2={x + Math.cos(ha) * r * 0.5} y2={y + Math.sin(ha) * r * 0.5} stroke="#1A1C36" strokeWidth={6} strokeLinecap="round" />
      <line x1={x} y1={y} x2={x + Math.cos(ma) * r * 0.78} y2={y + Math.sin(ma) * r * 0.78} stroke="#1A1C36" strokeWidth={4} strokeLinecap="round" />
      <circle cx={x} cy={y} r={5} fill="#B46BFF" />
    </g>
  );
};

export const DayBoard: React.FC<{ x: number; y: number; day: number; flip: number; o: number }> = ({ x, y, day, flip, o }) =>
  o > 0.01 ? (
    <g opacity={o}>
      <rect x={x - 70} y={y} width={140} height={96} rx={12} fill="#1A1C36" />
      <text x={x} y={y + 30} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={22} letterSpacing={4} fill="#9AA2D8">DAY</text>
      <g transform={`translate(${x} ${y + 76}) scale(1 ${1 - 0.8 * flip})`}>
        <text x={0} y={0} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={46} fill="#FFFFFF">{day}</text>
      </g>
    </g>
  ) : null;

export const S22FiftyThousandASecond: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P6.S22.offset;
  const L = (g: number) => g - o;
  const t = frame;

  // camera: porthole close-up (as S03's first frame) → crane pull-back → slow push
  const cam = s22Cam(frame, fps);
  const zoom = cam.zoom;
  const focus = { x: PORT.x, y: PORT.y };

  // the strobe: a 2-frame flicker on top of a bright sustain
  const strobe = frame % 2 === 0 ? 1 : 0.55;
  const glow = 1.15 * (0.85 + 0.15 * strobe);
  const portFlash = interpolate(zoom, [1.2, 3.2], [0.12, 0.7], clamp) * (0.7 + 0.3 * strobe);

  // counters
  const cP = springAt(frame, fps, "SNAPPY_POP", L(W6.n50000) - 8);
  const k1 = interpolate(frame, [L(W6.n50000) - 4, L(W6.n50000) + 40], [0, 1], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 3) });
  const k2 = interpolate(frame, [L(W6.hour) - 2, L(W6.hour2) + 20], [0, 1], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 3) });
  const k3 = interpolate(frame, [L(W6.day) - 2, L(W6.day2) + 16], [0, 1], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 3) });
  const value = k3 > 0 ? 180e6 + (4.32e9 - 180e6) * k3 : k2 > 0 ? 50000 + (180e6 - 50000) * k2 : 50000 * k1;
  const unit = k3 > 0.02 ? "a day" : k2 > 0.02 ? "an hour" : "every second";
  const roll = (k2 > 0 && k2 < 1 ? Math.sin(k2 * Math.PI) : 0) + (k3 > 0 && k3 < 1 ? Math.sin(k3 * Math.PI) : 0);

  // clock + day board
  const { hours, spinH } = s22Hours(frame);
  const dayO = interpolate(frame, [L(W6.day) - 10, L(W6.day)], [0, 1], clamp);
  const dayF = Math.max(0, spinH - 3) / 12; // a flip every 12 clock hours (fast-forward)
  const day = 1 + Math.floor(dayF);
  const flip = dayO > 0 ? Math.max(0, 1 - (dayF - Math.floor(dayF)) * 6) * (day > 1 ? 1 : 0) : 0;

  // her: relieved, hand on chest → turns to watch the porthole
  const keys = [
    { frame: 0, pose: "relieved" as const },
    { frame: L(W6.that) + 10, pose: { lean: -3, headTilt: -8, brow: 0.35, browAngle: 0.35, eyeOpen: 0.7, smile: 0.7, armL: 6, foreL: 4, armR: 40, foreR: 150, shrug: -0.2 } },
    { frame: L(W6.second) - 10, pose: "curious" as const },
    { frame: L(W6.day) - 6, pose: { lean: 2, headTilt: 6, headTurn: -0.2, brow: 0.7, browAngle: 0.3, eyeOpen: 1.15, smile: 0.35, armL: 10, foreL: 10, armR: 14, foreR: 12 } },
  ];
  const lookAt = frame < L(W6.second) - 10 ? { x: 0.1, y: -0.1 } : frame < L(W6.hour) + 10 ? { x: -0.9, y: -0.15 } : { x: 0.6, y: -0.6 };

  const lights = () => 1;

  return (
    <TactileStage mode="dayBloom" baseColor="#141634" palette={{ shadow: "#14123A", accents: ["#B46BFF", "#5BE0FF", "#FFC72C"] }} vignette={0.45} grain={0.05}>
      <DepthLayer depth="farSky">
        <FocusLayer zoom={zoom} focus={focus} carry={cam.c} p={0.6}>
          <WhiteFabRoom lights={lights} />
          <Shaft id="g1" x1={420} y1={40} x2={380} y2={900} w1={160} w2={420} color="#FFFFFF" opacity={0.14} />
          <Shaft id="g2" x1={1500} y1={40} x2={1560} y2={900} w1={160} w2={420} color="#FFFFFF" opacity={0.12} />
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="subject">
        <FocusLayer zoom={zoom} focus={focus} carry={cam.c} p={1}>
          <svg width={1920} height={1080} style={SVG}>
            <WallClock x={CLOCK.x} y={CLOCK.y} r={CLOCK.r} hours={hours} />
            <DayBoard x={CLOCK.x} y={CLOCK.y + 76} day={day} flip={flip} o={dayO} />
            <FloorReflection y={MY} id="s22" opacity={0.3} fade={220}>
              <EuvMachine x={MX} y={MY} s={MS} t={t} glow={glow} keyLight="#FFFFFF" ambient="#C8D4FF" vpScreen={FAB_VP} id="s22r" />
            </FloorReflection>
            <EuvMachine x={MX} y={MY} s={MS} t={t} glow={glow} keyLight="#FFFFFF" ambient="#C8D4FF" vpScreen={FAB_VP} id="s22" />
            {/* strobe light spilling on the floor and the machine's flank */}
            <ellipse cx={PORT.x} cy={PORT.y} rx={150} ry={150} fill="#B46BFF" opacity={0.22 * strobe} style={{ filter: "blur(30px)", mixBlendMode: "screen" }} />
            <ellipse cx={PORT.x + 40} cy={MY + 40} rx={420} ry={50} fill="#B46BFF" opacity={0.16 * strobe} style={{ filter: "blur(24px)" }} />
          </svg>
          <ContactShadow x={MX + 750 * MS} y={MY + 4} width={820} color="#1A1440" opacity={0.3} />
          <ContactShadow x={HER.x} y={HER.y} width={190} color="#1A1440" opacity={0.35} />
          <SuitLeadFigure x={HER.x} y={HER.y} h={HER.h} keys={keys} lookAt={lookAt} facing={-1} rim="#B46BFF" keyLight="#FFFFFF" offset={o} />
          <Motes seed="s22" n={60} color="#FFFFFF" t={t} area={{ x: 0, y: 60, w: 1920, h: 860 }} size={2.4} opacity={0.55} />
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="foreground">
        <Flare x={960} y={540} color="#B46BFF" size={1.6} streak={1600} opacity={portFlash * (cam.c > 0.3 ? 1 : 0)} ghosts={false} />
        <Bokeh seed="s22fg" n={6} colors={["#FFFFFF", "#C9B8FF"]} rMin={40} rMax={90} area={{ x: 1500, y: 0, w: 420, h: 1080 }} opacity={0.22} blur={10} />
        <Counter value={value} unit={unit} p={cP} roll={roll} />
        <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 50%, ${rgba("#B46BFF", 0.25 * portFlash * strobe)} 0%, rgba(0,0,0,0) 40%)`, mixBlendMode: "screen", pointerEvents: "none" }} />
        <Grade shadows="#2A1A6A" highlights="#FFFFFF" strength={0.35} />
      </DepthLayer>
    </TactileStage>
  );
};
