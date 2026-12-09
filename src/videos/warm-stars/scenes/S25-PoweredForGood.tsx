/**
 * S25 · Powered for Good (global 17895–18339, offset 17895)
 * labViolet · her HOME LAB (the alien engineer's) · crane down from the window to her, then back up to the star.
 * Opens out of S24's dive through her lab window: the window now shows the finished swarm (S19's dotted outlines
 * filled with gold mirrors, wider orbits too) round the red star. The camera cranes down to her at the desk.
 * "Bright": the skyline, the string lights and the desk lamp come on. "Warm": a warm wash, she leans back, eyes
 * half closed. "Powered": both fists up, a battery fills. "For good": ∞ slams onto it. "But from far away…":
 * she glances back at the window as the camera rises to the red star (matchMorph → the far, dim dot in S26).
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ExperiencerCharacter, KineticWrapper, Glow, POSES, springAt, springTrack, breathe, useCharacterDrive, rgba, type CharacterLook, type PoseKey, type PoseParams } from "../../../components/hybrid-kit";
import { LabWall, Chair, Radio, DeskStuff, Desk, Headphones, ThermalCam, leadPoints, LEAD_AT, CAM_REST, DESK_Y } from "../props/homelab";
import { BoardIdeas } from "../props/scifi";
import { AlienWindow, AWIN, RED_STAR } from "../props/alienwindow";
import { FONT } from "../props/space";
import { S19_STAR_PATH } from "./S19-MeAgain";
import { P8, W8 } from "../cues";
import { LEAD } from "../lead";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
// same window-centred framing as S19's first frame, so the red star sits where S19's did
const BG_P = 0.85;
const P0 = 0.6;
const S_BG0 = Math.exp(P0 * BG_P * 0.9);
const WIN_SCREEN = { x: 960, y: 470 };
const CAM0 = {
  x: (960 + S_BG0 * (AWIN.x + AWIN.w / 2 - 960) - WIN_SCREEN.x) / BG_P,
  y: (540 + S_BG0 * (AWIN.y + AWIN.h / 2 - 540) - WIN_SCREEN.y) / BG_P,
};
/** the red star on screen at the end (morph source) = S19's first-frame star */
export const S25_STAR_PATH = S19_STAR_PATH;

const o = P8.S25.offset;
const L = (g: number) => g - o;
const ARMS = { armL: 8, foreL: 30, armR: 8, foreR: 30 };
const GAZE: PoseParams = { ...POSES.idle, ...ARMS, lean: 2, headTurn: 0.45, headTilt: -8, brow: 0.35, eyeOpen: 1, smile: 0.3 };
const GLAD: PoseParams = { ...POSES.idle, ...ARMS, lean: 0, headTurn: 0.05, headTilt: 5, brow: 0.5, browAngle: 0.1, eyeOpen: 1.05, smile: 0.75 };
const WARM: PoseParams = { ...POSES.relieved, lean: -5, headTilt: -10, headTurn: 0.05, eyeOpen: 0.45, smile: 0.7 };
const FISTS: PoseParams = { ...POSES.triumphant, stance: 0, lean: 0, headTilt: -8, headTurn: 0, brow: 0.6, browAngle: 0.1, eyeOpen: 1, smile: 1, jaw: 0 };
const SETTLE: PoseParams = { ...POSES.relieved, lean: -4, headTilt: -6, headTurn: 0.08, eyeOpen: 0.7, smile: 0.65 };
const LOOK: PoseParams = { ...GAZE, brow: 0.55, browAngle: 0.25, eyeOpen: 1.05, smile: 0.25 };

export const S25PoweredForGood: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prog = (a: number, b: number) => interpolate(frame, [a, b], [0, 1], clamp);

  const reactions: PoseKey[] = [
    { frame: 0, pose: GAZE },
    { frame: L(W8.bright) - 8, pose: GLAD },
    { frame: L(W8.warm) - 6, pose: WARM },
    { frame: L(W8.powered) - 8, pose: FISTS },
    { frame: L(W8.good) + 8, pose: SETTLE },
    { frame: L(W8.but) - 6, pose: LOOK },
  ];
  const drive = useCharacterDrive("viewer", reactions, o);
  const pts = leadPoints(drive.pose, LEAD_AT.x, LEAD_AT.y, LEAD_AT.h);
  const lookAt = frame < L(W8.bright) - 8 ? { x: 0.7, y: -0.5 } : frame < L(W8.but) - 6 ? { x: 0, y: 0.05 } : { x: 0.75, y: -0.45 };

  const cam = springTrack(frame, fps, [
    { frame: 0, value: { x: CAM0.x, y: CAM0.y, push: P0 } },
    { frame: 26, value: { x: 130, y: 70, push: 0.48 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W8.warm) - 10, value: { x: 60, y: 60, push: 0.56 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W8.but) - 8, value: { x: CAM0.x, y: CAM0.y, push: P0 }, preset: "TACTILE_WEIGHT" },
  ]);

  const bright = prog(L(W8.bright) - 6, L(W8.bright) + 34);
  const warm = prog(L(W8.warm) - 6, L(W8.warm) + 40);
  const glints = prog(L(W8.bright) - 2, L(W8.bright) + 60);
  const fill = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W8.powered) - 2));
  const inf = springAt(frame, fps, "HEAVY_SLAM", L(W8.forGood) - 2);
  const battO = Math.min(1, springAt(frame, fps, "SNAPPY_POP", L(W8.powered) - 10)) * (1 - prog(L(W8.but) - 10, L(W8.but) + 8));

  return (
    <TactileStage mode="labViolet" camera={{ ...cam, roll: 0.25 * breathe(frame, fps, 7, "s25roll") }} baseColor="#1E1650" palette={{ shadow: "#120C34", accents: ["#FF6A4A", "#2FD5C8", "#FFC56A"] }} vignette={0.5}>
      <DepthLayer depth="background" parallax={BG_P}>
        <LabWall frame={frame} />
        <AlienWindow frame={frame} glints={glints} ghosts={0} built={1} bright={bright} />
        <BoardIdeas rings={[1, 1, 1, 1, 1, 1, 1]} bolt={1} q={1} frame={frame} />
        <Glow x={400} y={330} radius={200} color="#FF9A3A" core="#FFE9C2" intensity={0.35 + 0.25 * bright + 0.1 * Math.sin(frame / 10)} halo={2.2} />
        <Glow x={RED_STAR.x} y={RED_STAR.y + 40} radius={260} color="#E3164E" core="#FF8A5A" intensity={0.22 + 0.12 * bright} halo={2.4} />
        {/* the string lights burn brighter */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {Array.from({ length: 22 }, (_, i) => {
            const t = i / 21;
            const on = Math.max(0, Math.min(1, bright * 1.8 - t * 0.8));
            return <circle key={i} cx={-200 + t * 2320} cy={40 + Math.sin(t * Math.PI * 2.1) * 34 + 42} r={30} fill="#FFC75A" opacity={0.3 * on} />;
          })}
        </svg>
      </DepthLayer>
      <DepthLayer depth="subject">
        <Chair x={LEAD_AT.x} />
        <ExperiencerCharacter id="viewer" x={LEAD_AT.x} y={LEAD_AT.y} height={LEAD_AT.h} look={LEAD as CharacterLook} rim="#FFB45A" drive={drive} lookAt={lookAt} />
        <Headphones head={pts.head} headR={pts.headR} tilt={pts.tilt} down={1} neck={pts.neck} />
        <Desk />
        <Radio frame={frame} staticAmp={0.15} antennaTilt={70} />
        <DeskStuff frame={frame} />
        <ThermalCam x={CAM_REST.x} y={CAM_REST.y} s={0.46} rot={-12} />
        {/* desk lamp beam */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <defs>
            <linearGradient id="s25-beam" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#FFE9A6" stopOpacity="0.55" />
              <stop offset="1" stopColor="#FFC75A" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={`M 1548 560 L 1612 600 L 1780 ${DESK_Y} L 1420 ${DESK_Y} Z`} fill="url(#s25-beam)" opacity={bright} />
        </svg>
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        {warm > 0.01 ? <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 42% 55%, ${rgba("#FFB45A", 0.2 * warm)} 0%, ${rgba("#FF8A5A", 0.08 * warm)} 45%, transparent 75%)` }} /> : null}
        {battO > 0.01 ? (
          <div style={{ position: "absolute", left: 170, top: 250, opacity: battO, transform: `scale(${0.6 + 0.4 * battO})`, transformOrigin: "50% 50%" }}>
            <svg width={280} height={150} style={{ overflow: "visible" }}>
              <rect x={6} y={14} width={236} height={118} rx={28} fill="rgba(12,10,42,0.82)" stroke="#FFF3E6" strokeWidth={7} />
              <rect x={244} y={50} width={22} height={46} rx={8} fill="#FFF3E6" />
              <rect x={22} y={30} width={204 * fill} height={86} rx={16} fill="#2FD5A0" />
              <rect x={22} y={30} width={204 * fill} height={22} rx={11} fill="#AFFFE0" opacity={0.5} />
              {inf > 0.01 ? (
                <g transform={`translate(124 73) scale(${Math.min(1.12, inf)})`}>
                  <text x={0} y={30} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={96} fill="#2A0E44">
                    ∞
                  </text>
                </g>
              ) : (
                <text x={124} y={92} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={50} fill="#2A0E44">
                  ⚡
                </text>
              )}
            </svg>
          </div>
        ) : null}
        <KineticWrapper delay={L(W8.bright) - 4} exitAt={L(W8.powered) - 10} preset="SNAPPY_POP" style={{ left: 1330, top: 690 }} origin="0% 50%" from={{ x: -20, y: 0 }}>
          <div style={{ padding: "10px 28px", borderRadius: 999, background: "#FFC56A", color: "#2A0E44", fontFamily: FONT, fontWeight: 900, fontSize: 38, letterSpacing: "0.06em", textTransform: "uppercase" }}>bright · warm</div>
        </KineticWrapper>
      </DepthLayer>
    </TactileStage>
  );
};
