/**
 * S60 · Not Standing Still (global 32734–33262, offset 32734) — the zDive lands inside the ASML factory: a long white
 * integration hall seen side-on. Bay 7 holds the machine we know (EUV on its band). "isn't standing still": the camera
 * tracks right along the hall (a floor cart rolls past, technicians walk) to bay 8, where the overhead crane lowers the
 * last optics module onto a bigger machine; it lands on "newest" (the hall jolts, the techs hop). "called High-NA": its
 * band lights HIGH-NA and the plain-text tag pops. "cost around 400 million dollars": the empty hook comes back down
 * carrying the price tag (AROUND, counting to $400,000,000; the S03 tag again). "and print…": push into its viewing
 * window → zDive → S61.
 */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, springAt, springTrack } from "../../../components/hybrid-kit";
import { EuvMachine, FloorReflection } from "../props/machine";
import { PriceTag } from "../props/fab";
import { commas } from "../props/camera";
import { Grade, SVG, Motes } from "../props/cine";
import { HallRoom, Crane, OpticsModule, Tech, FloorCart, ModelTag, SafetyRail, plateText, HALL_FLOOR, RUNWAY_Y } from "../props/highna";
import { P15, W15 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const sm = (k: number) => k * k * (3 - 2 * k);

/** the two machines (world) */
const STD = { x: 250, s: 0.56 };
const HNA = { x: 1700, s: 0.72 };
const HNA_TOP = HALL_FLOOR - 650 * HNA.s + 18; // the body's roof (module seat)
const HNA_MID = HNA.x + 800 * HNA.s; // body centre x
/** the viewing window of the High-NA (world) — the zDive goes through it */
export const S60_WINDOW = { x: HNA.x + 800 * HNA.s, y: HALL_FLOOR - 385 * HNA.s };

export const S60NotStandingStill: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P15.S60.offset;
  const L = (g: number) => g - o;
  const t = frame + 9000;

  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 1.04, fx: 720, fy: 610 } },
    { frame: L(W15.isnt) - 8, value: { z: 0.86, fx: 2230, fy: 560 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W15.cost) - 14, value: { z: 0.9, fx: 2380, fy: 520 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W15.dollarsEnd) - 92, value: { z: 1.32, fx: S60_WINDOW.x, fy: S60_WINDOW.y }, preset: "TACTILE_WEIGHT" },
  ]);
  // impact shake when the module lands
  const LAND = L(W15.newest) - 2;
  const shake = frame >= LAND ? 7 * Math.exp(-(frame - LAND) / 6) * Math.sin((frame - LAND) * 1.9) : 0;
  const z = cam.z * (1 + 0.002 * Math.sin(frame / 41));
  const world: React.CSSProperties = { transform: `translate(${960 - cam.fx * z}px, ${540 - cam.fy * z + shake}px) scale(${z})`, transformOrigin: "0 0" };

  // ── crane: lower the module (lands on "newest"), hook goes up, comes back with the price tag on "cost" ──
  const lowerK = sm(interpolate(frame, [L(W15.standing) - 30, LAND], [0, 1], clamp));
  const MOD_S = 0.75;
  const MOD_H = 140 * MOD_S;
  const seatHook = HNA_TOP - MOD_H - 30; // hook y when the module sits on the roof
  const upK = sm(interpolate(frame, [LAND + 30, LAND + 90], [0, 1], clamp));
  const tagK = springAt(frame, fps, "HEAVY_SLAM", L(W15.cost) - 6);
  const hookY = frame < L(W15.cost) - 6 ? interpolate(lowerK, [0, 1], [seatHook - 130, seatHook]) - upK * (seatHook + 360) : -360 + (300 + 360) * tagK;
  const craneX = frame < LAND + 90 ? HNA_MID : interpolate(frame, [LAND + 90, L(W15.cost) - 8], [HNA_MID, 2640], { ...clamp, easing: sm });
  const swing = frame < L(W15.cost) - 6 ? 0 : 9 * Math.exp(-(frame - L(W15.cost)) / 40) * Math.sin((frame - L(W15.cost)) / 9);
  const carried = frame < LAND + 8; // slings let go just after the landing
  const moduleSeated = frame >= LAND;

  // ── HIGH-NA lights up ──
  const plateOn = interpolate(frame, [L(W15.highNa) - 4, L(W15.highNa) + 10], [0, 1], clamp);
  const tagP = springAt(frame, fps, "SNAPPY_POP", L(W15.highNa) - 2);
  const value = 400_000_000 * sm(interpolate(frame, [L(W15.n400) - 6, L(W15.dollars) + 20], [0, 1], clamp));

  // ── people + cart ──
  const hop = (d: number) => (frame >= LAND + d ? 14 * Math.exp(-(frame - LAND - d) / 5) * Math.abs(Math.sin((frame - LAND - d) / 4)) : 0);
  const cartX = -200 + frame * 6.4;
  const squash = frame >= LAND ? 1 - 0.012 * Math.exp(-(frame - LAND) / 5) * Math.cos((frame - LAND) / 2.5) : 1;

  const std = <EuvMachine x={STD.x} y={HALL_FLOOR} s={STD.s} t={t} keyLight="#FFFFFF" ambient="#C8D4F0" id="s60a" logo={plateText("EUV", 1)} />;
  const hna = (
    <g transform={`translate(${HNA_MID} ${HALL_FLOOR}) scale(1 ${squash}) translate(${-HNA_MID} ${-HALL_FLOOR})`}>
      <EuvMachine x={HNA.x} y={HALL_FLOOR} s={HNA.s} t={t} keyLight="#FFFFFF" ambient="#C8D4F0" id="s60b" logo={plateText("HIGH-NA", plateOn)} />
      {moduleSeated ? <OpticsModule x={HNA_MID} y={HNA_TOP} s={MOD_S} glow={0.5 + 0.5 * plateOn} /> : null}
    </g>
  );

  return (
    <TactileStage mode="dayBloom" baseColor="#E6EAF4" palette={{ shadow: "#3A4466", accents: ["#B46BFF", "#FFC72C", "#5BE0FF"] }} vignette={0.3} grain={0.04}>
      <DepthLayer depth="subject">
        <AbsoluteFill style={world}>
          <svg width={1920} height={1080} style={SVG}>
            <HallRoom t={t} />
            <FloorReflection y={HALL_FLOOR} id="s60r" opacity={0.22}>
              {std}
              {hna}
            </FloorReflection>
            {std}
            {hna}
            {/* landing dust */}
            {frame >= LAND && frame < LAND + 40
              ? Array.from({ length: 12 }, (_, i) => {
                  const k = (frame - LAND) / 40;
                  const a = (i / 12) * Math.PI;
                  return <circle key={i} cx={HNA_MID + Math.cos(a) * (130 + 160 * k) * (i % 2 ? 1 : -1)} cy={HNA_TOP - 6 - Math.sin(a) * 30 * k} r={10 + 14 * k} fill="#FFFFFF" opacity={0.5 * (1 - k)} />;
                })
              : null}
            <Crane x={craneX} hookY={hookY} t={t} sway={swing * 2}>
              {carried ? (
                <g>
                  <line x1={0} y1={26} x2={-64} y2={30} stroke="#5A5E70" strokeWidth={4} />
                  <line x1={0} y1={26} x2={64} y2={30} stroke="#5A5E70" strokeWidth={4} />
                  <OpticsModule x={0} y={30 + MOD_H} s={MOD_S} glow={0.4} />
                </g>
              ) : null}
            </Crane>
            <Tech x={420 + frame * 0.9} y={HALL_FLOOR + 40} s={1.05} walk={frame * 0.16} hop={hop(2)} />
            <Tech x={1560} y={HALL_FLOOR + 30} s={1.05} moving={0} tablet look={frame > LAND ? -10 : 0} hop={hop(3)} facing={1} />
            <Tech x={3000 - frame * 0.8} y={HALL_FLOOR + 50} s={1.08} walk={frame * 0.15 + 1} facing={-1} hop={hop(4)} />
            <FloorCart x={cartX} y={HALL_FLOOR + 170} t={t} />
            <ModelTag x={1880} y={300} at={{ x: HNA.x + 140 * HNA.s, y: HALL_FLOOR - 470 * HNA.s }} p={tagP} name="HIGH-NA" sub="NEWEST EUV" />
          </svg>
          {/* the price tag rides the hook (HTML, like S03's) */}
          {frame >= L(W15.cost) - 6 ? (
            <PriceTag x={craneX + swing * 2} top={hookY + 22} cord={34} angle={swing} value={`$${commas(value)}`} caption="AROUND" cordColor="#4A4E60" />
          ) : null}
          <Motes seed="s60m" n={40} color="#FFFFFF" t={t} area={{ x: 0, y: 0, w: 3300, h: 900 }} size={2.5} opacity={0.4} />
        </AbsoluteFill>
      </DepthLayer>
      {/* foreground rail: nearer than the hall, so it slides faster and sits out of focus */}
      <DepthLayer depth="foreground">
        <AbsoluteFill style={{ transform: `translate(${960 - cam.fx * z * 1.25}px, ${540 - 560 * z * 1.25 + shake * 1.3}px) scale(${z * 1.25})`, transformOrigin: "0 0", filter: "blur(7px)", opacity: interpolate(cam.z, [1.0, 1.25], [1, 0], clamp) }}>
          <svg width={1920} height={1080} style={SVG}>
            <SafetyRail x0={-400} x1={3800} y={1300} />
          </svg>
        </AbsoluteFill>
        <Grade shadows="#3A4466" highlights="#FFFFFF" strength={0.18} />
      </DepthLayer>
    </TactileStage>
  );
};

export { RUNWAY_Y };
