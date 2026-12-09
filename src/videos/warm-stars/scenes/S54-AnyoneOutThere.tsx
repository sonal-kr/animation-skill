/**
 * S54 · Anyone Out There (global 36564–37064, offset 36564)
 * labViolet · her HOME LAB as the alien engineer (the alien-sky window of S19/S25) · opens tight on her red star in the
 * window → pull back to a wide two-shot → small push on her → push past her into the window, onto her observatory.
 * "Your swarm is done": the window shows the finished swarm (gold mirrors on every orbit), her laptop reads SWARM 100 %
 * and she leans back, hands behind her head. "And you're curious": she sits up, hand to chin, eyes drifting to the sky.
 * "Is anyone else out there?": she leans toward the window. "You point your best telescope": she taps the laptop
 * (TELESCOPE · SLEWING); out on the skyline an observatory dome turns, its shutters part and a tube rises.
 * Exit: zDive into the telescope's mouth → S55.
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ExperiencerCharacter, KineticWrapper, Glow, POSES, springTrack, breathe, useCharacterDrive, type CharacterLook, type PoseKey, type PoseParams } from "../../../components/hybrid-kit";
import { LabWall, Chair, Radio, DeskStuff, Desk, Headphones, ThermalCam, leadPoints, LEAD_AT, CAM_REST } from "../props/homelab";
import { BoardIdeas } from "../props/scifi";
import { AlienWindow, RED_STAR } from "../props/alienwindow";
import { Chip, FONT } from "../props/space";
import { OpenLaptop } from "../props/probe";
import { ObsDome, domeMouth } from "../props/lookback";
import { LAP14 } from "./S48-ProbeLaunched";
import { P15, W15 } from "../cues";
import { LEAD } from "../lead";

const o = P15.S54.offset;
const L = (g: number) => g - o;
const BG_P = 0.85;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
/** camera that centres a SUBJECT-layer point */
const C = (p: number, wx: number, wy: number) => {
  const s = Math.exp(0.9 * p);
  return { x: s * (wx - 960), y: s * (wy - 540), push: p };
};
/** camera that centres a BACKGROUND-layer point (parallax 0.85) */
const CB = (p: number, bx: number, by: number) => {
  const s = Math.exp(0.9 * p * BG_P);
  return { x: (s * (bx - 960)) / BG_P, y: (s * (by - 540)) / BG_P, push: p };
};
const MOUTH = domeMouth(1);
/** S54 exit: the telescope mouth sits at screen centre on the last frames */
export const S54_FOCUS = { x: 0.5, y: 0.5 };

const ARMS = { armL: 8, foreL: 30, armR: 8, foreR: 30 };
const DONE: PoseParams = { ...POSES.relieved, armL: 165, foreL: 150, armR: 165, foreR: 150, lean: -6, headTilt: -8, headTurn: 0.1, eyeOpen: 0.55, smile: 0.75, brow: 0.3, browAngle: 0.1 };
const CURIOUS: PoseParams = { ...POSES.curious, lean: 3, headTilt: 8, headTurn: 0.35, brow: 0.7, browAngle: 0.25, eyeOpen: 1.1, smile: 0.2 };
const LOOK: PoseParams = { ...POSES.idle, ...ARMS, lean: 5, headTilt: -10, headTurn: 0.5, brow: 0.8, browAngle: 0.3, eyeOpen: 1.15, smile: 0.25 };
const TAP: PoseParams = { ...POSES.idle, armL: 10, foreL: 20, armR: 62, foreR: 18, lean: 6, headTilt: 2, headTurn: 0.4, brow: 0.55, browAngle: -0.15, eyeOpen: 1.0, smile: 0.55 };
const WATCH: PoseParams = { ...TAP, armR: 30, foreR: 40, headTilt: -10, headTurn: 0.5, brow: 0.8, browAngle: 0.15, eyeOpen: 1.1, smile: 0.45 };

/** the laptop screen, lid coords: SWARM 100 % → TELESCOPE · SLEWING */
const LapScreen: React.FC<{ frame: number; fill: number; tele: number }> = ({ frame, fill, tele }) => (
  <g>
    <rect x={-150} y={-105} width={300} height={210} fill="#12062A" />
    <g opacity={1 - tele}>
      <text x={-118} y={-50} fontFamily={FONT} fontWeight={900} fontSize={22} fill="#FFC56A" letterSpacing="0.1em">
        SWARM
      </text>
      <rect x={-118} y={-30} width={236} height={36} rx={10} fill="#2A1E5A" />
      <rect x={-114} y={-26} width={228 * fill} height={28} rx={8} fill="#E8B84A" />
      <text x={0} y={52} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill="#F2EEFF">
        {Math.round(fill * 100)} %{fill > 0.99 ? " ✓" : ""}
      </text>
    </g>
    <g opacity={tele}>
      <text x={0} y={-58} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={20} fill="#A8FFF8" letterSpacing="0.1em">
        TELESCOPE · SLEWING
      </text>
      <circle cx={0} cy={14} r={46} fill="none" stroke="#A8FFF8" strokeWidth={4} opacity={0.8} />
      <line x1={-62} y1={14} x2={62} y2={14} stroke="#A8FFF8" strokeWidth={3} opacity={0.6} />
      <line x1={0} y1={-48} x2={0} y2={76} stroke="#A8FFF8" strokeWidth={3} opacity={0.6} />
      {Array.from({ length: 9 }, (_, i) => {
        const x = ((i * 53 - frame * 4) % 300 + 300) % 300 - 150;
        return <circle key={i} cx={x} cy={-30 + ((i * 37) % 110)} r={2.5} fill={i % 3 ? "#FF9A7A" : "#FFE9A6"} />;
      })}
    </g>
  </g>
);

export const S54AnyoneOutThere: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prog = (a: number, b: number) => interpolate(frame, [a, b], [0, 1], clamp);

  const reactions: PoseKey[] = [
    { frame: 0, pose: DONE },
    { frame: L(W15.curious) - 10, pose: CURIOUS },
    { frame: L(W15.anyone) - 8, pose: LOOK },
    { frame: L(W15.point) - 6, pose: TAP },
    { frame: L(W15.best) + 10, pose: WATCH },
  ];
  const drive = useCharacterDrive("viewer", reactions, o);
  const pts = leadPoints(drive.pose, LEAD_AT.x, LEAD_AT.y, LEAD_AT.h);
  const lookAt =
    frame < L(W15.curious) - 10 ? { x: 0.1, y: -0.3 } : frame < L(W15.point) - 6 ? { x: 0.85, y: -0.55 } : frame < L(W15.best) + 10 ? { x: 0.7, y: 0.35 } : { x: 0.85, y: -0.45 };

  const cam = springTrack(frame, fps, [
    { frame: 0, value: CB(0.8, RED_STAR.x, RED_STAR.y) },
    { frame: 18, value: C(0.16, 1090, 590), preset: "TACTILE_WEIGHT" },
    { frame: L(W15.and) - 6, value: C(0.3, 1020, 600), preset: "TACTILE_WEIGHT" },
    { frame: L(W15.is) - 8, value: C(0.36, 1170, 520), preset: "TACTILE_WEIGHT" },
    { frame: L(W15.best) - 4, value: CB(1.35, MOUTH.x - 30, MOUTH.y + 10), preset: "TACTILE_WEIGHT" },
  ]);

  const fill = interpolate(frame, [0, L(W15.done) + 4], [0.86, 1], clamp);
  const tele = prog(L(W15.point) + 2, L(W15.point) + 12);
  const turn = prog(L(W15.point) - 6, L(W15.best) + 16);
  const open = prog(L(W15.point) + 4, L(W15.best) + 8);
  const aim = prog(L(W15.best) - 4, L(W15.telescope2) + 8);

  return (
    <TactileStage mode="labViolet" camera={{ ...cam, roll: 0.25 * breathe(frame, fps, 7, "s54roll") }} baseColor="#1E1650" palette={{ shadow: "#120C34", accents: ["#FF6A4A", "#2FD5C8", "#FFC56A"] }} vignette={0.5}>
      <DepthLayer depth="background" parallax={BG_P}>
        <LabWall frame={frame} />
        <AlienWindow frame={frame} glints={1} ghosts={0} built={1} bright={1} />
        <ObsDome frame={frame} open={open} aim={aim} turn={turn} lit={open} />
        <BoardIdeas rings={[1, 1, 1, 1, 1, 1, 1]} bolt={1} q={1} frame={frame} />
        <Glow x={400} y={330} radius={200} color="#FF9A3A" core="#FFE9C2" intensity={0.5 + 0.1 * Math.sin(frame / 10)} halo={2.2} />
        <Glow x={RED_STAR.x} y={RED_STAR.y + 40} radius={260} color="#E3164E" core="#FF8A5A" intensity={0.32} halo={2.4} />
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {Array.from({ length: 22 }, (_, i) => {
            const t = i / 21;
            return <circle key={i} cx={-200 + t * 2320} cy={40 + Math.sin(t * Math.PI * 2.1) * 34 + 42} r={30} fill="#FFC75A" opacity={0.3} />;
          })}
        </svg>
      </DepthLayer>
      <DepthLayer depth="subject" parallax={1}>
        <Chair x={LEAD_AT.x} />
        <ExperiencerCharacter id="viewer" x={LEAD_AT.x} y={LEAD_AT.y} height={LEAD_AT.h} look={LEAD as CharacterLook} rim="#FFB45A" drive={drive} lookAt={lookAt} />
        <Headphones head={pts.head} headR={pts.headR} tilt={pts.tilt} down={1} neck={pts.neck} />
        <Desk />
        <Radio frame={frame} staticAmp={0.15} antennaTilt={70} />
        <DeskStuff frame={frame} noLaptop />
        <ThermalCam x={CAM_REST.x} y={CAM_REST.y} s={0.46} rot={-12} />
        <OpenLaptop x={LAP14.x} y={LAP14.y} id="s54lap">
          <LapScreen frame={frame} fill={fill} tele={tele} />
        </OpenLaptop>
        {/* a tap flash on the keyboard */}
        {frame > L(W15.point) && frame < L(W15.point) + 12 ? (
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <circle cx={LAP14.x - 60} cy={LAP14.y + 120} r={10 + (frame - L(W15.point)) * 3} fill="none" stroke="#A8FFF8" strokeWidth={4} opacity={1 - (frame - L(W15.point)) / 12} />
          </svg>
        ) : null}
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        <KineticWrapper delay={L(W15.done) - 4} exitAt={L(W15.curious) - 6} preset="HEAVY_SLAM" style={{ left: 960, top: 150 }} origin="50% 50%" from={{ x: 0, y: -30 }}>
          <div style={{ transform: "translate(-50%, -50%)" }}>
            <Chip text="swarm · done ✓" size={50} color="#2A0E44" bg="#FFC56A" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
      </DepthLayer>
    </TactileStage>
  );
};
