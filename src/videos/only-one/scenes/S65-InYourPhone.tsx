/**
 * S65 · In Your Phone (global 34530–34905, offset 34530) — the matchMorph turns S64's machine magnet into her phone.
 * The S01 street again, but at dusk after the rain: a warm sky, the wet road holding gold reflections. "The chip in
 * your phone": the phone x-rays, the chip lights violet (the film's first image, answered). The camera pulls back to
 * her; "the servers running every AI you've ever talked to": a data centre on the skyline, a signal arc from her phone
 * with chat-dot bubbles riding it, the building x-rays and its racks light violet in a wave. "They all": violet threads
 * rise from her chip, the racks and lit windows to one point in the sky, a star forms → zDive(the point) → S66.
 */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ExperiencerCharacter, useCharacterDrive, springAt, springTrack, breathe, skin, POSES } from "../../../components/hybrid-kit";
import { LEAD, joints } from "../props/lead";
import { StreetFacades, WetStreet, Phone, chipWorld, PHONE } from "../props/street";
import { Sky, DuskClouds, DuskSkyline, DataCentre, SignalArc, RiseThreads, DC, rotRectPath, type Pt } from "../props/closing";
import { Bokeh, Grade, Shaft, SVG, Motes } from "../props/cine";
import { P16, W16 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const X = 1360, Y = 1660, H = 1420;
const PHONE_ROT = -8;
const HOLD = { lean: 2, headTilt: 14, headTurn: -0.1, brow: 0.35, browAngle: 0.1, eyeOpen: 0.8, smile: 0.25, armL: 24, foreL: 124, armR: 24, foreR: 124, shrug: 0.15 };
const phoneOf = (pts: ReturnType<typeof joints>) => ({ x: (pts.handL.x + pts.handR.x) / 2, y: (pts.handL.y + pts.handR.y) / 2 - 70 });
const PH0 = phoneOf(joints({ ...POSES.idle, ...HOLD }, X, Y, H));
const Z0 = 2.6;
/** her phone at S65's first frame (camera on the phone, phone at frame centre) */
export const S65_PHONE_PATH = rotRectPath(960, 540, (PHONE.w + 8) * Z0, (PHONE.h + 8) * Z0, PHONE_ROT);
/** where the threads meet (world) and the camera that holds while they do */
const MEET: Pt = { x: 1000, y: 200 };
const CAM_HOLD = { z: 1.0, fx: 980, fy: 540 };
export const S65_FOCUS = { x: 960 + (MEET.x - CAM_HOLD.fx) * CAM_HOLD.z, y: 540 + (MEET.y - CAM_HOLD.fy) * CAM_HOLD.z };

/** facade windows that spark violet on "They all" (world centres) */
const WINDOWS: { x: number; y: number; w: number; h: number }[] = [
  { x: 130 + 45, y: 90 + 110 + 35, w: 90, h: 70 },
  { x: 280 + 45, y: 90 + 35, w: 90, h: 70 },
  { x: 430 + 45, y: 90 + 220 + 35, w: 90, h: 70 },
  { x: -20 + 45, y: 90 + 330 + 35, w: 90, h: 70 },
  { x: 1670 + 48, y: 60 + 100 + 32, w: 96, h: 64 },
  { x: 1820 + 48, y: 60 + 300 + 32, w: 96, h: 64 },
];

export const S65InYourPhone: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P16.S65.offset;
  const L = (g: number) => g - o;
  const t = frame + 3000;

  const drive = useCharacterDrive("viewer", [
    { frame: 0, pose: HOLD },
    { frame: L(W16.chip) + 4, pose: { ...HOLD, brow: 0.6, eyeOpen: 0.95, smile: 0.4, headTilt: 12 } },
    // she glances up toward the skyline as the arc goes out
    { frame: L(W16.servers) + 10, pose: { ...HOLD, headTilt: 2, headTurn: -0.35, brow: 0.7, eyeOpen: 1.05, smile: 0.45 } },
    { frame: L(W16.they) - 6, pose: { ...HOLD, headTilt: -8, headTurn: -0.2, brow: 0.9, eyeOpen: 1.15, smile: 0.5 } },
  ], o);
  const pts = joints(drive.pose, X, Y, H);
  const phone = phoneOf(pts);
  const chip = chipWorld(phone.x, phone.y, PHONE_ROT);

  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: Z0, fx: PH0.x, fy: PH0.y } },
    { frame: L(W16.phone) - 4, value: { z: 1.12, fx: 1230, fy: 640 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W16.servers) - 12, value: CAM_HOLD, preset: "TACTILE_WEIGHT" },
  ]);
  const z = cam.z * (1 + 0.003 * breathe(frame, fps, 4, "s65z"));
  const world: React.CSSProperties = { transform: `translate(${960 - cam.fx * z}px, ${540 - cam.fy * z}px) scale(${z})`, transformOrigin: "0 0" };
  // the sky drifts less (parallax)
  const zs = 1 + (z - 1) * 0.25;
  const sfx = 960 + (cam.fx - 960) * 0.25, sfy = 540 + (cam.fy - 540) * 0.25;
  const skyStyle: React.CSSProperties = { transform: `translate(${960 - sfx * zs}px, ${540 - sfy * zs}px) scale(${zs})`, transformOrigin: "0 0" };

  // the chip
  const xray = springAt(frame, fps, "TACTILE_WEIGHT", L(W16.chip) - 10);
  const chipGlow = Math.min(1, springAt(frame, fps, "SNAPPY_POP", L(W16.chip) + 2)) * (0.9 + 0.1 * Math.sin(frame / 6));

  // the servers
  const arcP = interpolate(frame, [L(W16.servers) + 4, L(W16.running) + 16], [0, 1], { ...clamp, easing: (x) => x * (2 - x) });
  const dcX = springAt(frame, fps, "TACTILE_WEIGHT", L(W16.running) - 4);
  const lit = (u: number) => Math.max(0, Math.min(1, (frame - L(W16.every) + 6) / 26 - u * 1.2));
  const dots = [0, 1, 2, 3, 4, 5].map((k) => {
    const s = L(W16.every) + k * 18;
    const u = (frame - s) / 46;
    return k % 2 ? 1 - u : u; // bubbles go both ways: questions out, answers back
  });

  // They all → one point
  const rise = interpolate(frame, [L(W16.they) - 4, L(W16.passed) + 4], [0, 1], { ...clamp, easing: (x) => x * x * (3 - 2 * x) });
  const star = springAt(frame, fps, "HEAVY_SLAM", L(W16.passed) - 6);
  const spark = (i: number) => interpolate(frame, [L(W16.they) - 10 + i * 2, L(W16.they) + 2 + i * 2], [0, 1], clamp);
  const from: Pt[] = [
    chip,
    { x: DC.x0 + 80, y: DC.top }, { x: (DC.x0 + DC.x1) / 2, y: DC.top - 10 }, { x: DC.x1 - 80, y: DC.top },
    ...WINDOWS.map((w) => ({ x: w.x, y: w.y })),
  ];
  const phoneA: Pt = { x: chip.x - 10, y: chip.y - 40 };
  const dcA: Pt = { x: (DC.x0 + DC.x1) / 2 + 40, y: DC.top - 30 };

  const glowFace = 0.75 + 0.25 * Math.sin(frame / 23);

  return (
    <TactileStage mode="voidNight" baseColor="#2A1E5E" palette={{ shadow: "#1A0E2E", accents: ["#B46BFF", "#FFB27A", "#FFD39A"] }} vignette={0.42} grain={0.05}>
      <DepthLayer depth="farSky">
        <AbsoluteFill style={skyStyle}>
          <Sky night={0} id="s65" y1={760} />
          <svg width={1920} height={1080} style={SVG}>
            <DuskClouds t={t} seed="s65c" />
          </svg>
        </AbsoluteFill>
      </DepthLayer>
      <DepthLayer depth="subject">
        <AbsoluteFill style={world}>
          <svg width={1920} height={1080} style={SVG}>
            <DuskSkyline t={t} spark={() => 0} />
            <DataCentre xray={dcX} lit={lit} t={t} />
          </svg>
          <StreetFacades t={t} />
          {/* dusk: warm the blue-hour facades */}
          <AbsoluteFill style={{ left: -400, width: 2800, background: "linear-gradient(180deg, rgba(255,150,100,0.32) 0%, rgba(200,90,140,0.22) 55%, rgba(60,30,90,0.3) 100%)", mixBlendMode: "overlay" }} />
          <svg width={1920} height={1080} style={SVG}>
            {WINDOWS.map((w, i) => {
              const k = spark(i);
              return k > 0.01 ? <rect key={i} x={w.x - w.w / 2} y={w.y - w.h / 2} width={w.w} height={w.h} rx={6} fill="#E2B4FF" opacity={0.85 * k} style={{ filter: "drop-shadow(0 0 14px #B46BFF)" }} /> : null;
            })}
          </svg>
          <WetStreet t={t} />
          <AbsoluteFill style={{ left: -400, width: 2800, top: 900, height: 300, background: "linear-gradient(180deg, rgba(255,170,110,0.0), rgba(255,170,110,0.18))", mixBlendMode: "screen" }} />
          <Shaft id="s65lamp" x1={1080} y1={430} x2={1020} y2={1080} w1={30} w2={360} color="#FFD08A" opacity={0.18} />
          <ExperiencerCharacter id="viewer" x={X} y={Y} height={H} look={LEAD} rim="#FFB27A" drive={drive} lookAt={frame > L(W16.servers) + 10 ? { x: -0.5, y: -0.3 } : { x: -0.05, y: 0.8 }} timelineOffset={o} />
          <div style={{ position: "absolute", left: phone.x - 330, top: phone.y - 640, width: 660, height: 760, borderRadius: "50%", background: "radial-gradient(ellipse at 50% 60%, rgba(200,160,255,0.34), rgba(150,120,255,0.1) 45%, rgba(150,120,255,0) 70%)", mixBlendMode: "screen", opacity: glowFace }} />
          <svg width={1920} height={1080} style={SVG}>
            <Phone x={phone.x} y={phone.y} rot={PHONE_ROT} xray={xray} chipGlow={chipGlow} t={t} />
            {[-1, 1].map((sd) => [28, 62].map((dy, k) => (
              <g key={`${sd}-${k}`}>
                <ellipse cx={phone.x + sd * 64} cy={phone.y + dy} rx={13} ry={17} fill={skin("peach").base} />
                <ellipse cx={phone.x + sd * 61} cy={phone.y + dy - 5} rx={5} ry={8} fill={skin("peach").light} opacity={0.7} />
              </g>
            )))}
            <SignalArc a={phoneA} b={dcA} bulge={220} p={arcP} t={t} dots={dots} o={1 - rise * 0.8} />
            <RiseThreads from={from} to={MEET} p={rise} star={star} t={t} />
          </svg>
        </AbsoluteFill>
      </DepthLayer>
      <DepthLayer depth="foreground">
        <Bokeh seed="s65fg" n={8} colors={["#FFC77A", "#C77BFF", "#FF8A6A"]} rMin={50} rMax={120} area={{ x: -100, y: 760, w: 2100, h: 420 }} opacity={0.28} blur={12} />
        <Motes seed="s65m" n={30} color="#FFE2C0" t={t} size={2} opacity={0.3} />
        <Grade shadows="#2A1040" highlights="#FFE2C0" strength={0.28} />
      </DepthLayer>
    </TactileStage>
  );
};
