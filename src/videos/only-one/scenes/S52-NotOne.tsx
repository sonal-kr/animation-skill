/**
 * S52 · Not One (global 29830–30373, offset 29830) — the whip lands at a port's export gate on a rainy night (cranes
 * and containers behind a barbed fence, EXPORT CONTROL sign, red stop lamp). "has never let ASML sell one of these
 * machines to China": a box truck with a crate placard TO: CHINA rolls up and stops at the closed gate; a chain wraps
 * the latch post. "not one": the camera pushes onto the padlock, which snaps shut (sold to China: 0); the truck backs
 * away. She stands in the foreground with an empty paper shopping bag. Her line, "Wait, a whole country just can't
 * buy one?": she turns from the gate to us and lifts the empty bag. Part 14 ("Because whoever has these machines…")
 * opens on the last frame.
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig, AbsoluteFill } from "remotion";
import { TactileStage, DepthLayer, ExperiencerCharacter, useCharacterDrive, springAt, springTrack, ImpactBurst } from "../../../components/hybrid-kit";
import { LEAD } from "../props/lead";
import { Grade, SVG } from "../props/cine";
import { Pill } from "../props/camera";
import { BoxTruck } from "../props/precision";
import { withHands } from "../props/ik";
import { PortNight, PortLight, FenceGate, ChainLock, Rain, ShoppingBag, ROAD_Y, LOCK } from "../props/gate";
import { FONT } from "../props/cine";
import { P13, W13 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const TRUCK = { stop: 820, y: ROAD_Y + 60, s: 1.5 };
export const S52_HER = { x: 1745, y: 1500, h: 1120 };
/** the camera at the end of Part 13 (Part 14 continues from it) */
export const S52_CAM_END = { z: 1.18, fx: 1380, fy: 590 };

export const S52NotOne: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P13.S52.offset;
  const L = (g: number) => g - o;
  const t = frame + 2000;

  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 1.0, fx: 960, fy: 560 } },
    { frame: L(W13.sell) - 12, value: { z: 1.32, fx: 760, fy: 560 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W13.not) - 18, value: { z: 2.4, fx: LOCK.x, fy: LOCK.y }, preset: "TACTILE_WEIGHT" },
    { frame: L(W13.herWait) - 24, value: S52_CAM_END, preset: "TACTILE_WEIGHT" },
  ]);
  const z = cam.z * (1 + 0.003 * Math.sin(frame / 41));
  const world: React.CSSProperties = { transform: `translate(${960 - cam.fx * z}px, ${540 - cam.fy * z}px) scale(${z})`, transformOrigin: "0 0" };
  const toScreen = (p: { x: number; y: number }) => ({ x: 960 + (p.x - cam.fx) * z, y: 540 + (p.y - cam.fy) * z });

  // ── the truck ──
  const arrive = interpolate(frame, [0, 96], [0, 1], { ...clamp, easing: (k) => 1 - Math.pow(1 - k, 3) });
  const BACK0 = L(W13.one2End) + 10;
  const back = interpolate(frame, [BACK0, BACK0 + 150], [0, 1], { ...clamp, easing: (k) => k * k });
  const tx = -760 + (TRUCK.stop + 760) * arrive - 1700 * back;
  const spin = tx * 1.6;
  const bounce = frame > 80 && frame < 130 ? -5 * Math.exp(-(frame - 100) * (frame - 100) / 120) : 0;
  const placard = { x: tx - 150 * TRUCK.s, y: TRUCK.y - 168 * TRUCK.s };
  const placHi = interpolate(frame, [L(W13.china) - 10, L(W13.china) + 4, L(W13.china) + 50], [0, 1, 0.3], clamp);

  // ── the chain + lock ──
  const wrap = interpolate(frame, [L(W13.sell) - 6, L(W13.china) + 4], [0, 1], { ...clamp, easing: (k) => 1 - (1 - k) * (1 - k) });
  const SNAP = L(W13.not) + 4;
  const shut = springAt(frame, fps, "HEAVY_SLAM", SNAP - 6);
  const glint = interpolate(frame, [L(W13.one2), L(W13.one2) + 8, L(W13.one2) + 30], [0, 1, 0], clamp);
  const jolt = frame >= SNAP ? Math.exp(-(frame - SNAP) / 5) * Math.sin((frame - SNAP) * 2.4) : 0;

  // ── her ──
  const keys = [
    { frame: 0, pose: { lean: -3, headTilt: 4, headTurn: -0.55, brow: 0.5, browAngle: 0.2, eyeOpen: 1.0, smile: 0.05 } },
    { frame: SNAP + 2, pose: { lean: 2, headTilt: -6, headTurn: -0.5, brow: 1, browAngle: 0.3, eyeOpen: 1.38, smile: -0.1, shrug: 0.4 } },
    { frame: L(W13.herWait) - 8, pose: { lean: -4, headTilt: -2, headTurn: -0.16, brow: 1, browAngle: 0.6, eyeOpen: 1.4, smile: -0.05, jaw: 0.2, shrug: 0.5 } },
    { frame: L(W13.herCant) - 4, pose: { lean: -6, headTilt: 8, headTurn: -0.1, brow: 1, browAngle: 0.7, eyeOpen: 1.3, smile: -0.15, shrug: 0.7 } },
  ];
  const driven = useCharacterDrive("viewer", keys, o);
  const lift = springAt(frame, fps, "SNAPPY_POP", L(W13.herCant) - 10);
  // both arms placed: hands hang relaxed at her sides; on her line the bag lifts a little (a slow waggle, no fast
  // shaking) and the free hand opens out toward the gate
  const sm = (k: number) => k * k * (3 - 2 * k);
  const track = (pts: [number, { x: number; y: number }][]) => {
    const xs = pts.map((q) => q[0]);
    return { x: interpolate(frame, xs, pts.map((q) => q[1].x), { ...clamp, easing: sm }), y: interpolate(frame, xs, pts.map((q) => q[1].y), { ...clamp, easing: sm }) };
  };
  const wagK = interpolate(frame, [L(W13.herBuy) - 8, L(W13.herBuy) + 4, L(W13.herEnd2), L(W13.herEnd2) + 12], [0, 1, 1, 0], clamp);
  const bagShake = wagK * Math.sin((frame - L(W13.herBuy)) * 0.22) * 8;
  const idle = Math.sin(frame / 40) * 3;
  // arms hang almost straight (shoulders ≈ ±90 px, arm ≈ 375 px); on her line she holds the empty bag up to show it
  const bagHand = track([
    [0, { x: S52_HER.x - 112, y: 1012 }],
    [L(W13.herWait) - 12, { x: S52_HER.x - 112, y: 1010 }],
    [L(W13.herWait) + 10, { x: S52_HER.x - 150, y: 905 }],
  ]);
  const handL = { x: bagHand.x + bagShake, y: bagHand.y + idle };
  const handR = track([
    [0, { x: S52_HER.x + 108, y: 1014 }],
    [SNAP - 2, { x: S52_HER.x + 108, y: 1014 }],
    [SNAP + 8, { x: S52_HER.x + 122, y: 996 }],
    [L(W13.herWait) - 10, { x: S52_HER.x + 110, y: 1012 }],
    [L(W13.herWhole) - 4, { x: S52_HER.x + 215, y: 905 }],
    [L(W13.herCant) + 4, { x: S52_HER.x + 210, y: 912 }],
    [L(W13.herEnd2) + 14, { x: S52_HER.x + 112, y: 1010 }],
  ]);
  const pose = withHands(driven.pose, S52_HER, { x: handR.x, y: handR.y - idle }, handL);
  const drive = { ...driven, pose };
  const lookAt = frame < L(W13.herWait) - 8 ? { x: -0.9, y: 0.05 } : { x: -0.15, y: 0 };
  const sway = 3 * Math.sin(frame / 30) - 8 * lift + bagShake * 0.6;

  return (
    <TactileStage mode="voidNight" baseColor="#06121A" palette={{ shadow: "#03080C", accents: ["#CFF2FF", "#FF2A3A", "#E8B830"] }} vignette={0.55} grain={0.06}>
      <DepthLayer depth="subject">
        <AbsoluteFill style={{ transform: `translate(${jolt * 5}px, ${jolt * 3}px)` }}>
        <AbsoluteFill style={world}>
          <svg width={1920} height={1080} style={SVG}>
            <PortNight t={t} />
            <PortLight x={420} t={t} />
            <Rain t={t} seed="s52f" n={120} area={{ x: -600, y: -200, w: 3200, h: 1200 }} />
            <FenceGate lamp={1} t={t} />
            <BoxTruck x={tx} y={TRUCK.y} s={TRUCK.s} spin={spin} lights={1} bounce={bounce} />
            {back > 0.01 ? <rect x={tx - 336 * TRUCK.s} y={TRUCK.y - 92 * TRUCK.s} width={10 * TRUCK.s} height={16 * TRUCK.s} rx={3} fill="#FFFFFF" opacity={0.9} /> : null}
            {/* the crate placard on the box side */}
            <g transform={`translate(${placard.x} ${placard.y}) scale(${TRUCK.s})`}>
              <rect x={-96} y={-38} width={192} height={76} rx={6} fill="#F4F0E6" />
              <rect x={-96} y={-38} width={192} height={76} rx={6} fill="none" stroke={placHi > 0.05 ? "#FF4A5A" : "#9A8A6A"} strokeWidth={3 + 3 * placHi} />
              <text x={-80} y={-12} fontFamily={FONT} fontWeight={800} fontSize={13} fill="#6A5A3A">SHIP TO</text>
              <text x={-80} y={24} fontFamily={FONT} fontWeight={900} fontSize={32} fill="#1A1A1A">CHINA</text>
              <rect x={52} y={-26} width={32} height={52} fill="#1A1A1A" opacity={0.75} />
              {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={55 + i * 5} y={-24} width={2} height={48} fill="#F4F0E6" />)}
            </g>
            <ChainLock shut={shut} wrap={wrap} glint={glint} />
          </svg>
          <ImpactBurst at={SNAP} x={LOCK.x} y={LOCK.y + 20} color="#FFD27A" radius={180} flatten={0.9} particles={8} seed="s52lock" />
          <ImpactBurst at={L(W13.china) - 6} x={placard.x} y={placard.y} color="#FF6A7A" radius={260} flatten={0.6} particles={0} seed="s52pl" />
          {/* her, foreground right */}
          <ExperiencerCharacter id="viewer" x={S52_HER.x} y={S52_HER.y} height={S52_HER.h} look={LEAD} rim="#CFF2FF" drive={drive} lookAt={lookAt} timelineOffset={o} />
          <svg width={1920} height={1080} style={SVG}>
            <ShoppingBag x={handL.x} y={handL.y - 10} sway={sway} s={1.15} />
          </svg>
        </AbsoluteFill>
        </AbsoluteFill>
      </DepthLayer>
      <DepthLayer depth="foreground">
        <svg width={1920} height={1080} style={SVG}>
          <Rain t={t} seed="s52n" n={60} near area={{ x: 0, y: -100, w: 1920, h: 1200 }} />
        </svg>
        <Pill frame={frame} fps={fps} at={L(W13.one2) + 2} out={L(W13.herWait) - 22} x={toScreen({ x: LOCK.x + 190, y: LOCK.y - 90 }).x} y={toScreen({ x: LOCK.x + 190, y: LOCK.y - 90 }).y} color="#FFD27A" bg="rgba(30,18,4,0.92)" size={40} mono>
          sold to China: 0
        </Pill>
        <Grade shadows="#03141C" highlights="#E6FAFF" strength={0.22} />
      </DepthLayer>
    </TactileStage>
  );
};
