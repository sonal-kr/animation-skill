/**
 * S09 · The Hard Limit (global 5258–5408, offset 5258) — opens Part 3 on Part 2's last frame.
 * The amber-bay two-shot from S08 (her with the carousel projector, the machine at left, the skyscraper slide on the
 * dark panel). "But there's a hard limit.": she clicks the projector to the next slide, a resolution test chart:
 * bar groups that get finer left → right. She racks focus: the coarse bars snap sharp, the finest stay a grey smear.
 * A red bracket slams down at the edge: LIMIT. The camera pushes over her shoulder into the panel, then zDives into
 * the smear (S10 lands on the same chart printed on paper).
 */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ExperiencerCharacter, ContactShadow, useCharacterDrive, springAt, springTrack, breathe } from "../../../components/hybrid-kit";
import { SUIT, CleanroomHood, Gloves, joints } from "../props/lead";
import { FocusLayer, Pill } from "../props/camera";
import { Bokeh, Grade, SVG, Motes, FONT, Flare } from "../props/cine";
import { EuvMachine, FloorReflection } from "../props/machine";
import { BayRoom, SlideProjector, PROJ_LENS_TIP, BAY_AMBER, BAY_KEY } from "../props/bay";
import { TYPE } from "../props/evidence";
import { SlideWorld } from "./S08-FancySlideProjector";
import { P2, P3, W2, W3 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
// same set as S08
const FLOOR = 900;
const VP = { x: 1180, y: 470 };
const RECT = { x: 1210, y: 232, w: 690, h: 690 * (1080 / 1920) };
const RC = { x: RECT.x + RECT.w / 2, y: RECT.y + RECT.h / 2 };
const HER = { x: 1100, y: 1010, h: 560 };
const MACH = { x: -430, s: 0.95 };
/** S08's local frame at our frame 0 */
const S8 = P3.S09.offset - P2.S08.offset;

/** the resolution chart groups (slide coords 1920×1080): bar width, x of the group, how blurred it stays */
export const CHART = [
  { w: 56, x: 230, lim: 0 },
  { w: 34, x: 600, lim: 0 },
  { w: 20, x: 900, lim: 0.4 },
  { w: 11, x: 1150, lim: 5 },
  { w: 6, x: 1370, lim: 11 },
];
export const CHART_LIMIT_X = 1110;

export const ResolutionChart: React.FC<{ defocus: number; limit: number; t: number; paper?: boolean }> = ({ defocus, limit, t, paper = false }) => {
  const ink = paper ? "#2B2466" : "#FFF4D8";
  return (
    <AbsoluteFill style={{ background: paper ? "transparent" : "#0A0812" }}>
      {CHART.map((g, i) => {
        const blur = Math.max(g.lim, defocus * 14);
        return (
          <div key={i} style={{ position: "absolute", left: g.x, top: 300, width: g.w * 5 + 40, height: 420, filter: `blur(${blur}px)` }}>
            <svg width={g.w * 5 + 40} height={420} style={SVG}>
              {[0, 1, 2].map((k) => <rect key={k} x={20 + k * g.w * 2} y={20} width={g.w} height={300} fill={ink} />)}
              {[0, 1, 2].map((k) => <rect key={`h${k}`} x={20} y={340 + k * g.w * 0.9} width={g.w * 5} height={g.w * 0.45} fill={ink} opacity={g.w > 8 ? 1 : 0} />)}
            </svg>
          </div>
        );
      })}
      {/* group labels */}
      {CHART.map((g, i) => (
        <div key={`l${i}`} style={{ position: "absolute", left: g.x + 20, top: 800, fontFamily: TYPE, fontWeight: 700, fontSize: 34, color: paper ? "#5A4A80" : "#FFD98A", opacity: 0.85 }}>{["A", "B", "C", "D", "E"][i]}</div>
      ))}
      <div style={{ position: "absolute", left: 120, top: 120, fontFamily: TYPE, fontWeight: 700, fontSize: 40, letterSpacing: 4, color: paper ? "#5A4A80" : "#FFE9A8" }}>RESOLUTION TEST</div>
      {/* LIMIT bracket */}
      {limit > 0.01 ? (
        <svg width={1920} height={1080} style={SVG}>
          <g transform={`translate(0 ${(1 - Math.min(1, limit)) * -120})`} opacity={Math.min(1, limit * 2)}>
            <line x1={CHART_LIMIT_X} y1={250} x2={CHART_LIMIT_X} y2={820} stroke="#FF3A3A" strokeWidth={8} strokeDasharray="26 16" />
            <rect x={CHART_LIMIT_X + 20} y={180} width={500} height={660} rx={20} fill="#FF3A3A" opacity={0.12 + 0.05 * Math.sin(t * 0.25)} />
            <rect x={CHART_LIMIT_X - 150} y={140} width={300} height={90} rx={14} fill="#FF3A3A" />
            <text x={CHART_LIMIT_X} y={205} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={64} fill="#FFFFFF" letterSpacing={4}>LIMIT</text>
            <text x={CHART_LIMIT_X + 270} y={900} textAnchor="middle" fontFamily={TYPE} fontWeight={700} fontSize={36} fill="#FF7A7A">too fine to print</text>
          </g>
        </svg>
      ) : null}
    </AbsoluteFill>
  );
};

export const S09HardLimit: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P3.S09.offset;
  const L = (g: number) => g - o;
  const sf = frame + S8; // S08-continuous clock for idle motion
  const t = sf;

  const CLICK = L(W3.hard) - 8;
  const PUSH = L(W3.hard) - 2;
  const z0 = 0.8;
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: z0, tx: 1490, ty: 430 } },
    { frame: PUSH, value: { z: 1.9, tx: 960, ty: 520 }, preset: "TACTILE_WEIGHT" },
  ]);
  const zoom = cam.z * (1 + 0.003 * breathe(sf, fps, 4, "s08"));
  const to = { x: cam.tx, y: cam.ty };

  // the slide: skyscraper until the click, a dark frame, then the chart; focus racks in, bracket slams on "limit"
  const swap = frame >= CLICK + 3;
  const dark = interpolate(frame, [CLICK, CLICK + 3, CLICK + 6], [0, 1, 0], clamp);
  const defocus = interpolate(frame, [CLICK + 3, L(W3.limit) - 6], [1, 0], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 3) });
  const limit = springAt(frame, fps, "HEAVY_SLAM", L(W3.limit) - 2);
  const flickerLamp = 0.92 + 0.08 * Math.sin(t * 1.7) * Math.sin(t * 0.43);

  // her: S08's final pose → turns to the panel on "But" → thumb on the advance button → brow worried on "limit"
  const KEYS = [
    { frame: 0, pose: { lean: -3, headTilt: -6, headTurn: -0.4, brow: 1, browAngle: 0.45, eyeOpen: 1.32, smile: 0.1, jaw: 0.25, armL: 12, foreL: 126, armR: 16, foreR: 120, shrug: 0.3 } },
    { frame: L(W3.but) + 2, pose: { lean: 2, headTilt: 4, headTurn: 0.4, brow: 0.6, browAngle: 0.1, eyeOpen: 1.1, smile: 0.35, jaw: 0, armL: 14, foreL: 124, armR: 18, foreR: 118, shrug: 0 } },
    { frame: CLICK - 4, pose: { lean: 3, headTilt: 6, headTurn: 0.45, brow: 0.5, browAngle: -0.1, eyeOpen: 1.05, smile: 0.3, jaw: 0, armL: 14, foreL: 124, armR: 22, foreR: 112, shrug: 0 } },
    { frame: L(W3.limit), pose: { lean: 1, headTilt: 9, headTurn: 0.4, brow: 0.7, browAngle: 0.6, eyeOpen: 1.12, smile: -0.25, jaw: 0.05, armL: 14, foreL: 124, armR: 18, foreR: 118, shrug: 0.25 } },
  ];
  const driven = useCharacterDrive("viewer", KEYS, o);
  const held = springTrack(frame, fps, KEYS.map((k) => ({ frame: k.frame, value: { armL: k.pose.armL, foreL: k.pose.foreL, armR: k.pose.armR, foreR: k.pose.foreR }, preset: "SNAPPY_POP" as const })));
  const drive = { ...driven, pose: { ...driven.pose, ...held } };
  const pts = joints(drive.pose, HER.x, HER.y, HER.h);
  const hands = { x: (pts.handL.x + pts.handR.x) / 2, y: (pts.handL.y + pts.handR.y) / 2 };
  const projS = HER.h / 900;
  const projAt = { x: hands.x + 30 * projS, y: hands.y - 30 * projS };
  const projRot = -6 - (drive.pose.armR - 18) * 0.25;
  const a = (projRot * Math.PI) / 180;
  const tip = { x: projAt.x + (PROJ_LENS_TIP.x * Math.cos(a) - PROJ_LENS_TIP.y * Math.sin(a)) * projS, y: projAt.y + (PROJ_LENS_TIP.x * Math.sin(a) + PROJ_LENS_TIP.y * Math.cos(a)) * projS };
  const trayBase = 0.35;
  const tray = trayBase + (frame > CLICK ? Math.min(1, (frame - CLICK) / 6) * 0.35 : 0);

  // the machine's blaze from S08 settles back
  const mGlow = 1 + 0.9 * interpolate(frame, [0, 50], [1, 0.15], clamp);
  const winX = MACH.x + (410 + 400) * MACH.s, winY = FLOOR - 385 * MACH.s;

  return (
    <TactileStage mode="dayBloom" baseColor="#2A1408" palette={{ shadow: "#2A0E2A", accents: [BAY_AMBER, "#B46BFF", "#5BE0FF"] }} vignette={0.5} grain={0.05}>
      <DepthLayer depth="farSky">
        <FocusLayer zoom={zoom} focus={RC} carry={1} to={to} p={1}>
          <BayRoom vp={VP} floorY={FLOOR} id="s09bay" />
          <div style={{ position: "absolute", left: RECT.x - 40, top: RECT.y - 34, width: RECT.w + 80, height: RECT.h + 68, borderRadius: 10, background: "linear-gradient(180deg, #3A2414, #241408)", boxShadow: "inset 0 0 0 4px #6A4220, 0 10px 30px rgba(40,16,4,0.5)" }} />
          <div style={{ position: "absolute", left: RECT.x, top: RECT.y, width: RECT.w, height: RECT.h, overflow: "hidden", mixBlendMode: "screen", borderRadius: 6 }}>
            <div style={{ width: 1920, height: 1080, transform: `scale(${RECT.w / 1920})`, transformOrigin: "0 0", filter: `sepia(0.25) blur(0.8px)`, opacity: (1 - dark) * flickerLamp }}>
              {swap ? <ResolutionChart defocus={defocus} limit={limit} t={t} /> : <SlideWorld frame={sf} fps={fps} L={(g) => g - P2.S08.offset} />}
            </div>
            <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 75% 75% at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)" }} />
          </div>
          <svg width={1920} height={1080} style={{ ...SVG, mixBlendMode: "screen" }} opacity={1 - dark * 0.7}>
            <defs>
              <linearGradient id="s09-beam" gradientUnits="userSpaceOnUse" x1={tip.x} y1={tip.y} x2={RC.x} y2={RC.y}>
                <stop offset="0" stopColor="#FFF4D8" stopOpacity={0.55} />
                <stop offset="1" stopColor="#FFE6A8" stopOpacity={0.08} />
              </linearGradient>
              <filter id="s09-bs"><feGaussianBlur stdDeviation={5} /></filter>
            </defs>
            <path d={`M ${tip.x} ${tip.y - 4} L ${RECT.x} ${RECT.y} L ${RECT.x + RECT.w} ${RECT.y} L ${RECT.x + RECT.w} ${RECT.y + RECT.h} L ${RECT.x} ${RECT.y + RECT.h} L ${tip.x} ${tip.y + 4} Z`} fill="url(#s09-beam)" opacity={0.5} filter="url(#s09-bs)" />
            <circle cx={tip.x} cy={tip.y} r={22} fill="#FFF4D8" opacity={0.7 * flickerLamp} />
          </svg>
          <Motes seed="s08beam" n={30} color="#FFFFFF" t={t} area={{ x: tip.x, y: RECT.y, w: RECT.x + RECT.w - tip.x, h: RECT.h + 120 }} size={2} opacity={0.55} />
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="background">
        <FocusLayer zoom={zoom} focus={RC} carry={1} to={to} p={1}>
          <svg width={1920} height={1080} style={SVG}>
            <FloorReflection y={FLOOR} id="s09m" opacity={0.28} fade={220}>
              <EuvMachine x={MACH.x} y={FLOOR} s={MACH.s} t={t} keyLight={BAY_KEY} ambient={BAY_AMBER} vpScreen={VP} glow={mGlow} id="s09m-r" />
            </FloorReflection>
            <EuvMachine x={MACH.x} y={FLOOR} s={MACH.s} t={t} keyLight={BAY_KEY} ambient={BAY_AMBER} vpScreen={VP} glow={mGlow} id="s09m" />
          </svg>
          {mGlow > 1.05 ? <Flare x={winX} y={winY} color="#B46BFF" size={0.8 * (mGlow - 1) / 0.9} streak={900} opacity={0.55 * (mGlow - 1) / 0.9} ghosts={false} /> : null}
          <Motes seed="s08m" n={60} color="#FFF1C8" t={t} area={{ x: -400, y: 60, w: 2700, h: 860 }} size={2.4} opacity={0.5} />
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="subject">
        <FocusLayer zoom={zoom} focus={RC} carry={1} to={to} p={1}>
          <ContactShadow x={HER.x} y={HER.y} width={200} color="#1A0806" />
          <ExperiencerCharacter id="viewer" x={HER.x} y={HER.y} height={HER.h} look={SUIT} rim="#B46BFF" drive={drive} lookAt={frame > L(W3.but) ? { x: 0.75, y: -0.3 } : { x: -0.8, y: -0.3 }} timelineOffset={o} />
          <svg width={1920} height={1080} style={SVG}>
            <CleanroomHood head={pts.head} headR={pts.headR} tilt={pts.tilt} neck={pts.neck} keyLight={BAY_KEY} />
            <SlideProjector x={projAt.x} y={projAt.y} s={projS} rot={projRot} lamp={flickerLamp} tray={tray} />
            <Gloves hands={[pts.handL, pts.handR]} r={pts.headR * 0.3} />
          </svg>
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="foreground">
        <Pill frame={frame + S8} fps={fps} at={P2.S08.offset > 0 ? W2.billion - P2.S08.offset - 2 : 0} out={S8 + 2} x={600} y={170} size={50} color="#E9C4FF" bg="rgba(26,10,40,0.82)">
          a few billion × more precise
        </Pill>
        <Bokeh seed="s08fg" n={6} colors={[BAY_AMBER, BAY_KEY]} rMin={50} rMax={110} area={{ x: -100, y: 880, w: 2100, h: 260 }} opacity={0.24} blur={12} />
        <Grade shadows="#3A0E4A" highlights="#FFE6A8" strength={0.4} />
      </DepthLayer>
    </TactileStage>
  );
};
