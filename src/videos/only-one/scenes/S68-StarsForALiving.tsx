/**
 * S68 · Stars For A Living (global 36390–37242, offset 36390) — the last scene. The matchMorph turns S67's group photo
 * into her phone's screen: she took it. The camera pulls back: she stands in the yard outside ASML's hall at dusk, the
 * big door open behind her with the team inside, and holds the phone up to show us the photo. Her line: "A team that
 * makes stars for a living." (a violet sparkle in the photo's porthole on "stars"). Then the end line: she lowers the
 * phone, night falls over the flat horizon, stars come out; she looks up; "by the heat they can't hide": one star turns
 * warm, a heat halo pulsing; "that story": the warm star opens into the end card's 16:9 frame (same layout as video 2:
 * her on the left, the frame on the right, NEXT ▸); "right here": she points at it and grins at us. Holds 5 s.
 */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ExperiencerCharacter, useCharacterDrive, springAt, springTrack, skin } from "../../../components/hybrid-kit";
import { LEAD } from "../props/lead";
import { withHands } from "../props/ik";
import { Sky, DuskClouds, FarLand, HallExterior, Yard, StarField, WarmStar, EndFrame, PhoneFront, SCREEN, HALL, END_FRAME } from "../props/closing";
import { Grade, Motes, SVG } from "../props/cine";
import { TeamPhoto, PHOTO_WORLD } from "./S67-ReallyATeam";
import { P16, W16 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const sm = (k: number) => k * k * (3 - 2 * k);
const HER = { x: 600, y: 1104, h: 860 };
const PH_S = 0.9;
const PH = { x: HER.x + 6, y: HER.y - 0.47 * HER.h };
/** where her screen-left hand rests once the phone is lowered */
const DOWN_L = { x: HER.x - 105, y: HER.y - 0.44 * HER.h };
const Z0 = 3.2;
/** the phone's screen at S68's first frame (camera on the phone) — the matchMorph lands on it */
export const S68_SCREEN_PATH = (() => {
  const w = SCREEN.w * PH_S * Z0, h = SCREEN.h * PH_S * Z0;
  const x0 = 960 - w / 2, y0 = 540 - h / 2, x1 = x0 + w, y1 = y0 + h;
  return `M ${x0} ${y0} L ${x1} ${y0} L ${x1} ${y1} L ${x0} ${y1} Z`;
})();
/** the porthole inside the photo (screen-local units of the phone) */
const PORT_IN_PHOTO = (() => {
  const k = Math.max(SCREEN.w / PHOTO_WORLD.w, SCREEN.h / PHOTO_WORLD.h);
  const ox = (SCREEN.w - PHOTO_WORLD.w * k) / 2, oy = (SCREEN.h - PHOTO_WORLD.h * k) / 2;
  return { x: SCREEN.x + ox + (488 - PHOTO_WORLD.x) * k, y: SCREEN.y + oy + (648 - PHOTO_WORLD.y) * k };
})();
const STAR_AT = { x: END_FRAME.x + END_FRAME.w / 2, y: END_FRAME.y + END_FRAME.h / 2 };

export const S68StarsForALiving: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P16.S68.offset;
  const L = (g: number) => g - o;
  const t = frame + 7000;

  // ── camera: off the phone, back to the whole yard; then still for the end card ──
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: Z0, fx: PH.x, fy: PH.y } },
    { frame: 26, value: { z: 1.0, fx: 960, fy: 540 }, preset: "TACTILE_WEIGHT" },
  ]);
  const z = cam.z;
  const world: React.CSSProperties = { transform: `translate(${960 - cam.fx * z}px, ${540 - cam.fy * z}px) scale(${z})`, transformOrigin: "0 0" };

  // ── night falls ──
  const night = interpolate(frame, [L(W16.and) - 10, L(W16.heat)], [0, 0.88], { ...clamp, easing: sm });
  const stars = interpolate(frame, [L(W16.and) + 20, L(W16.message)], [0, 1], clamp);
  const warmP = springAt(frame, fps, "SNAPPY_POP", L(W16.heat) - 16);
  const heat = interpolate(frame, [L(W16.heat) - 6, L(W16.hide)], [0, 1], { ...clamp, easing: sm });
  const frameK = springAt(frame, fps, "TACTILE_WEIGHT", L(W16.that) - 4);
  const chip = springAt(frame, fps, "SNAPPY_POP", L(W16.right) + 4);

  // ── her ──
  const LOWER = L(W16.herEnd) + 14;
  const UP = L(W16.aliens) - 10;
  const POINT = L(W16.right) - 8;
  const keys = [
    { frame: 0, pose: { lean: 1, headTilt: 4, headTurn: 0.05, brow: 0.6, browAngle: 0.2, eyeOpen: 1.05, smile: 0.7 } },
    { frame: LOWER, pose: { lean: 0, headTilt: 0, headTurn: 0.1, brow: 0.5, browAngle: 0.1, eyeOpen: 1.0, smile: 0.6 } },
    { frame: UP, pose: { lean: -2, headTilt: -14, headTurn: 0.3, brow: 0.8, browAngle: 0.3, eyeOpen: 1.2, smile: 0.4 } },
    { frame: L(W16.that) - 6, pose: { lean: -1, headTilt: -8, headTurn: 0.45, brow: 0.9, browAngle: 0.4, eyeOpen: 1.25, smile: 0.6 } },
    { frame: POINT + 10, pose: { lean: 2, headTilt: 3, headTurn: 0.12, brow: 0.8, browAngle: 0.3, eyeOpen: 1.1, smile: 1 } },
  ];
  const driven = useCharacterDrive("viewer", keys, o);
  const idle = Math.sin(frame / 36) * 2.5;
  const lw = sm(interpolate(frame, [LOWER, LOWER + 30], [0, 1], clamp));
  const pt = springAt(frame, fps, "SNAPPY_POP", POINT);
  // the phone: up at her chest (screen to us), then down into her left hand
  const handLUp = { x: PH.x - 100, y: PH.y + 6 + idle };
  const handL = { x: handLUp.x + (DOWN_L.x - handLUp.x) * lw, y: handLUp.y + (DOWN_L.y + idle * 0.5 - handLUp.y) * lw };
  const phone = {
    x: PH.x + (handL.x + 4 - PH.x) * lw,
    y: PH.y + idle + (handL.y + 46 - PH.y - idle) * lw,
    s: PH_S * (1 - 0.2 * lw),
    rot: -76 * lw,
  };
  const restR = { x: PH.x + 100, y: PH.y + 6 + idle };
  const sideR = { x: HER.x + 120, y: HER.y - 0.4 * HER.h + idle };
  const pointR = { x: HER.x + 330, y: HER.y - 0.8 * HER.h };
  const handR0 = { x: restR.x + (sideR.x - restR.x) * lw, y: restR.y + (sideR.y - restR.y) * lw };
  const handR = { x: handR0.x + (pointR.x - handR0.x) * Math.min(1, pt), y: handR0.y + (pointR.y - handR0.y) * Math.min(1, pt) };
  const pose = withHands(driven.pose, HER, handR, handL);
  const drive = { ...driven, pose };
  const lookAt = frame < UP ? { x: 0, y: 0 } : frame < POINT ? { x: 0.55, y: -0.75 } : { x: 0.08, y: 0 };

  // the sparkle in the photo's porthole on "stars"
  const spark = interpolate(frame, [L(W16.herStars) - 4, L(W16.herStars) + 6, L(W16.herStars) + 40], [0, 1, 0], clamp);

  return (
    <TactileStage mode="voidNight" baseColor="#2A1E5E" palette={{ shadow: "#120A24", accents: ["#B46BFF", "#FFB27A", "#FFD39A"] }} vignette={0.4} grain={0.05}>
      <DepthLayer depth="subject">
        <AbsoluteFill style={world}>
          <Sky night={night} id="s68" y1={HALL.base} />
          <svg width={1920} height={1080} style={SVG}>
            <StarField o={stars} t={t} seed="s68s" yMax={720} />
            <DuskClouds t={t} night={night} seed="s68c" />
            <FarLand night={night} />
            <HallExterior night={night} door={1} t={t} inside={<TeamPhoto x={HALL.door.x0 - 60} y={HALL.door.y0 - 6} w={HALL.door.x1 - HALL.door.x0 + 120} h={HALL.base - HALL.door.y0 + 20} id="s68door" />} />
            <Yard night={night} />
            <ellipse cx={HER.x + 20} cy={HER.y - 6} rx={150} ry={24} fill="#120A24" opacity={0.4} />
          </svg>
          <ExperiencerCharacter id="viewer" x={HER.x} y={HER.y} height={HER.h} look={LEAD} rim="#FFD9A0" drive={drive} lookAt={lookAt} timelineOffset={o} />
          {/* the phone screen lights her face while she holds it up */}
          <div style={{ position: "absolute", left: PH.x - 300, top: PH.y - 520, width: 600, height: 640, borderRadius: "50%", background: "radial-gradient(ellipse at 50% 60%, rgba(220,190,255,0.3), rgba(180,107,255,0.08) 45%, rgba(180,107,255,0) 70%)", mixBlendMode: "screen", opacity: 1 - lw }} />
          <svg width={1920} height={1080} style={SVG}>
            <PhoneFront x={phone.x} y={phone.y} s={phone.s} rot={phone.rot} id="s68ph" glow={1 - lw}>
              <TeamPhoto x={SCREEN.x} y={SCREEN.y} w={SCREEN.w} h={SCREEN.h} id="s68scr" />
              {spark > 0.01 ? (
                <g transform={`translate(${PORT_IN_PHOTO.x} ${PORT_IN_PHOTO.y}) scale(${0.5 + spark})`} opacity={spark} style={{ mixBlendMode: "screen" }}>
                  <circle r={12} fill="#B46BFF" opacity={0.6} style={{ filter: "blur(4px)" }} />
                  <path d="M -16 0 L 0 -2.5 L 16 0 L 0 2.5 Z M 0 -16 L 2.5 0 L 0 16 L -2.5 0 Z" fill="#FFFFFF" />
                </g>
              ) : null}
            </PhoneFront>
            {/* her fingers over the phone's edges while it is up */}
            {lw < 0.5
              ? [-1, 1].map((sd) => [-22, 18].map((dy, k) => (
                  <ellipse key={`${sd}-${k}`} cx={phone.x + sd * 124 * phone.s} cy={phone.y + dy} rx={12} ry={16} fill={skin("peach").base} opacity={1 - lw * 2} />
                )))
              : null}
          </svg>
        </AbsoluteFill>
      </DepthLayer>
      <DepthLayer depth="foreground">
        <svg width={1920} height={1080} style={SVG}>
          <WarmStar x={STAR_AT.x} y={STAR_AT.y} p={warmP * (1 - Math.min(1, frameK * 1.4))} heat={heat} t={t} />
        </svg>
        <EndFrame k={frameK} chip={chip} t={t} />
        <Motes seed="s68m" n={22} color="#FFE2C0" t={t} size={2} opacity={0.22 * (1 - night * 0.5)} />
        <Grade shadows="#1A0E30" highlights="#FFE2C0" strength={0.24} />
      </DepthLayer>
    </TactileStage>
  );
};
