/**
 * S69 · Right Here (global 43409–43764, offset 43409; the last shot of the video)
 * labViolet · her HOME LAB, wide, framed off-centre: she sits on the left third; on the right the eye's iris has become
 * a glowing 16:9 frame — the next story's window, kept clear for the end-screen video tile.
 * "That story is right here.": she turns and points at the frame (a little extra jab on "right here"), then looks back
 * at us with a grin while the music rings out (a 3 s tail after the voiceover). The printout with its NEXT TIME note
 * still lies on her desk.
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ExperiencerCharacter, POSES, springTrack, springAt, breathe, useCharacterDrive, skin, type CharacterLook, type PoseKey, type PoseParams } from "../../../components/hybrid-kit";
import { LabWall, Chair, Radio, DeskStuff, Desk, Headphones, ThermalCam, leadPoints, LEAD_AT, CAM_REST, DESK_Y } from "../props/homelab";
import { FONT } from "../props/space";
import { SunCard } from "../props/lookback";
import { OpenLaptop } from "../props/probe";
import { BoardAfterHunt, PrintoutCopy, BigEye, END_FRAME, copyHeight, copyFoldedWidth } from "../props/wow";
import { LAP14 } from "./S48-ProbeLaunched";
import { P17, W17 } from "../cues";
import { LEAD } from "../lead";

const o = P17.S69.offset;
const L = (g: number) => g - o;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const C = (p: number, wx: number, wy: number) => {
  const s = Math.exp(0.9 * p);
  return { x: s * (wx - 960), y: s * (wy - 540), push: p };
};
const SVG: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };
const SKIN = skin("peach");
const PAPER_S = 280 / copyFoldedWidth;
const DESK_PAPER = { x: 1010, y: DESK_Y - 26 };

const SMILE: PoseParams = { ...POSES.idle, armL: 10, foreL: 22, armR: 10, foreR: 24, lean: 2, headTilt: -4, headTurn: 0.05, brow: 0.6, browAngle: 0.1, eyeOpen: 0.95, smile: 0.65 };
const POINT: PoseParams = { ...SMILE, armR: 85, foreR: 8, lean: 4, headTilt: 2, headTurn: 0.45, brow: 0.7, eyeOpen: 1.05, smile: 0.55 };
const JAB: PoseParams = { ...POINT, armR: 90, foreR: 2, lean: 6 };
const BACK: PoseParams = { ...POINT, headTurn: 0.05, headTilt: -6, smile: 0.8, eyeOpen: 0.85 };

export const S69RightHere: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const keys: PoseKey[] = [
    { frame: 0, pose: SMILE },
    { frame: L(W17.story) - 8, pose: POINT },
    { frame: L(W17.right) - 2, pose: JAB },
    { frame: L(W17.hereEnd) + 4, pose: POINT },
    { frame: L(W17.hereEnd) + 40, pose: BACK },
  ];
  const raw = useCharacterDrive("viewer", keys, o);
  const own = springTrack(frame, fps, keys.map((r) => {
    const q = r.pose as PoseParams;
    return { frame: r.frame, value: { armL: q.armL, foreL: q.foreL, armR: q.armR, foreR: q.foreR, lean: q.lean, headTilt: q.headTilt, headTurn: q.headTurn, brow: q.brow, browAngle: q.browAngle, eyeOpen: q.eyeOpen, smile: q.smile, shrug: q.shrug }, preset: "SNAPPY_POP" as const };
  }));
  const pose: PoseParams = { ...raw.pose, ...own };
  const drive = { ...raw, pose };
  const pts = leadPoints(pose, LEAD_AT.x, LEAD_AT.y, LEAD_AT.h);
  const lookAt = frame < L(W17.story) - 8 ? { x: 0, y: 0 } : frame < L(W17.hereEnd) + 40 ? { x: 1, y: -0.1 } : { x: 0.1, y: 0 };

  const cam = springTrack(frame, fps, [
    { frame: 0, value: C(0.22, 1250, 610) },
    { frame: 20, value: C(0.12, 1270, 590), preset: "TACTILE_WEIGHT" as const },
  ]);
  const drift = interpolate(frame, [20, 355], [0, -16], clamp);

  const frameGlow = 0.6 + 0.4 * Math.sin(frame / 14);
  const next = Math.min(1.06, springAt(frame, fps, "SNAPPY_POP", L(W17.right) - 6));
  const pointing = frame > L(W17.story) - 2;

  return (
    <TactileStage mode="labViolet" camera={{ ...cam, x: cam.x + drift, roll: 0.2 * breathe(frame, fps, 8, "s69roll") }} baseColor="#1E1650" palette={{ shadow: "#120C34", accents: ["#B3A4F5", "#FFE36A", "#7FF5EA"] }} vignette={0.5}>
      <DepthLayer depth="background" parallax={0.85}>
        <LabWall frame={frame} />
        <BoardAfterHunt frame={frame} />
      </DepthLayer>
      <DepthLayer depth="subject" parallax={1}>
        <Chair x={LEAD_AT.x} />
        <ExperiencerCharacter id="viewer" x={LEAD_AT.x} y={LEAD_AT.y} height={LEAD_AT.h} look={LEAD as CharacterLook} rim="#B3A4F5" drive={drive} lookAt={lookAt} />
        <Headphones head={pts.head} headR={pts.headR} tilt={pts.tilt} down={1} neck={pts.neck} />
        <Desk />
        <Radio frame={frame} staticAmp={0.12} antennaTilt={70} />
        <DeskStuff frame={frame} noLaptop />
        <ThermalCam x={CAM_REST.x} y={CAM_REST.y} s={0.46} rot={-12} />
        <OpenLaptop x={LAP14.x} y={LAP14.y} id="s69lap">
          <g transform="scale(0.72)" opacity={0.75}>
            <SunCard frame={frame} ring={1} id="s69card" title={false} />
          </g>
        </OpenLaptop>
        <svg width={1920} height={1080} style={SVG}>
          <g transform={`translate(${DESK_PAPER.x} ${DESK_PAPER.y}) matrix(1 0 -0.55 0.3 0 0)`}>
            <PrintoutCopy x={0} y={-copyHeight * PAPER_S * 0.6} s={PAPER_S} unfold={1} id="s69desk" />
          </g>
          <g transform={`translate(${DESK_PAPER.x + 140} ${DESK_PAPER.y - 6}) rotate(-6) scale(0.62)`}>
            <rect x={-70} y={-44} width={140} height={88} rx={5} fill="#120C34" opacity={0.3} transform="translate(4 6)" />
            <rect x={-70} y={-44} width={140} height={88} rx={5} fill="#FFE36A" />
            <text x={0} y={-6} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={26} fill="#2A0E44">NEXT</text>
            <text x={0} y={26} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={26} fill="#2A0E44">TIME →</text>
          </g>
          {/* her pointing finger */}
          {pointing ? (
            <g>
              <circle cx={pts.handR.x} cy={pts.handR.y} r={pts.scale * 17} fill={SKIN.base} />
              <rect x={pts.handR.x} y={pts.handR.y - 6} width={pts.scale * 44} height={12} rx={6} fill={SKIN.base} transform={`rotate(${-(pose.armR - 90) - pose.foreR * 0.3} ${pts.handR.x} ${pts.handR.y})`} />
            </g>
          ) : null}
        </svg>
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        {/* the next story's frame (end-screen area) */}
        <div style={{ position: "absolute", left: END_FRAME.x, top: END_FRAME.y, width: END_FRAME.w, height: END_FRAME.h, borderRadius: 30, overflow: "hidden", background: "linear-gradient(180deg, #5AAEF2 0%, #A8DCFF 70%, #FFF0D8 100%)", border: "6px solid #F2EEFF", boxShadow: `0 0 ${40 + 30 * frameGlow}px rgba(179,164,245,${0.55 + 0.25 * frameGlow}), 0 20px 50px rgba(0,0,0,0.45)` }}>
          <svg width={END_FRAME.w} height={END_FRAME.h} style={{ position: "absolute", left: 0, top: 0 }}>
            <BigEye x={END_FRAME.w / 2} y={END_FRAME.h * 0.58} s={0.5} gaze={{ x: 60 * Math.sin(frame / 40), y: -30 }} open={0.95} frame={frame} id="s69eye" />
          </svg>
        </div>
        {next > 0.01 ? (
          <div style={{ position: "absolute", left: END_FRAME.x + 30, top: END_FRAME.y - 46, transform: `scale(${next})`, transformOrigin: "0% 100%", fontFamily: FONT, fontWeight: 900, fontSize: 34, letterSpacing: "0.14em", color: "#1E1650", padding: "6px 22px", borderRadius: 14, background: "#FFE36A", boxShadow: "0 6px 0 rgba(0,0,0,0.3)" }}>
            NEXT ▸
          </div>
        ) : null}
      </DepthLayer>
    </TactileStage>
  );
};
