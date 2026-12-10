/**
 * S67 · What Word? (global 42323–43003, offset 42323)
 * labViolet · her HOME LAB on Earth, exactly as Part 16 left it (crossed-off board + sticky-note lessons, laptop with
 * our star card, the radio with its dark SIGNAL pill) · the 1977 printout lands in her hands as a fan-fold copy.
 * "What word?" (her whisper, lip-synced): she leans in to us, the paper held up, its margin folded over.
 * The narrator's "Wow" was never recorded, so the page says it: she flips the fold open — a red "Wow!" beside the
 * circled column — her eyes go wide.
 * "And nobody has heard it since.": she lays the paper on the desk and turns her radio's dial; static, SIGNAL stays dark.
 * "That's next time.": a sticky note slaps onto the printout — NEXT TIME — and she grins at us.
 * "Until then, a fair warning.": one finger up; a hazard-striped A FAIR WARNING tag.
 * "Before you trust what you see in the sky,": she turns to her window and looks up at the stars; the camera pushes
 * into her eye. Exit: zDive(her eye) → S68.
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { TactileStage, DepthLayer, ExperiencerCharacter, POSES, springTrack, springAt, breathe, useCharacterDrive, skin, type CharacterLook, type PoseKey, type PoseParams } from "../../../components/hybrid-kit";
import { LabWall, Chair, Radio, DeskStuff, Desk, Headphones, ThermalCam, leadPoints, LEAD_AT, CAM_REST, DESK_Y } from "../props/homelab";
import { FONT } from "../props/space";
import { SunCard } from "../props/lookback";
import { OpenLaptop } from "../props/probe";
import { BoardAfterHunt, PrintoutCopy, copyHeight, copyFoldedWidth, rectPath } from "../props/wow";
import { LAP14 } from "./S48-ProbeLaunched";
import { P17, W17 } from "../cues";
import { LEAD } from "../lead";

const o = P17.S67.offset;
const L = (g: number) => g - o;
const BG_P = 0.85;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const C = (p: number, wx: number, wy: number) => {
  const s = Math.exp(0.9 * p);
  return { x: s * (wx - 960), y: s * (wy - 540), push: p };
};
const SVG: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };
const SKIN = skin("peach");

const HOLD_ARMS = { armL: 110, foreL: 120, armR: 110, foreR: 120 };
const WHISPER: PoseParams = { ...POSES.idle, ...HOLD_ARMS, lean: 4, headTilt: 8, headTurn: 0.05, brow: 0.55, browAngle: 0.25, eyeOpen: 0.82, smile: 0.2, shrug: 0.35 };
const WOW: PoseParams = { ...WHISPER, lean: -3, headTilt: -3, brow: 1.0, browAngle: 0.1, eyeOpen: 1.32, smile: 0.35, jaw: 0.3, shrug: 0.1 };
const TUNE: PoseParams = { ...POSES.idle, armL: 95, foreL: 2, armR: 10, foreR: 24, lean: -4, headTilt: 4, headTurn: -0.4, brow: 0.6, browAngle: 0.7, eyeOpen: 1.0, smile: -0.1 };
const GRIN: PoseParams = { ...POSES.idle, armL: 10, foreL: 22, armR: 10, foreR: 24, lean: 2, headTilt: -5, headTurn: 0.1, brow: 0.7, browAngle: 0.1, eyeOpen: 0.9, smile: 0.7 };
const WARN: PoseParams = { ...GRIN, armR: 140, foreR: 110, lean: 3, headTilt: 4, brow: 0.5, browAngle: -0.25, eyeOpen: 1.0, smile: 0.3 };
const SKY: PoseParams = { ...POSES.idle, armL: 10, foreL: 22, armR: 10, foreR: 24, lean: 5, headTilt: -10, headTurn: 0.5, brow: 0.6, browAngle: 0.3, eyeOpen: 1.12, smile: 0.25 };

/** the printout copy in her hands (world): spans hand to hand */
const PAPER_W = 280;
const PAPER_S = PAPER_W / copyFoldedWidth;
const HELD = { x: 760, y: 652 };
const PAPER_H = copyHeight * PAPER_S;
/** the copy lying on the desk once she lays it down */
const DESK_PAPER = { x: 1010, y: DESK_Y - 26 };

const CAM0 = C(0.95, 900, 735);
/** the paper on screen at the first frame (morph target from S66) */
export const S67_PAPER_PATH = (() => {
  const s = Math.exp(0.9 * CAM0.push);
  const X = (wx: number) => 960 - CAM0.x + s * (wx - 960);
  const Y = (wy: number) => 540 - CAM0.y + s * (wy - 540);
  return rectPath(X(HELD.x), Y(HELD.y), X(HELD.x + PAPER_W), Y(HELD.y + PAPER_H), 6);
})();
const EYE_CAM_P = 1.7;
/** her (screen-right) eye once the push has settled: the zDive opens there */
export const S67_FOCUS = { x: 0.54, y: 0.52 };

export const S67WhatWord: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prog = (a: number, b: number, ease = Easing.inOut(Easing.quad)) => interpolate(frame, [a, b], [0, 1], { ...clamp, easing: ease });

  const tLay = L(W17.and) + 6; // she lays the paper down
  const keys: PoseKey[] = [
    { frame: 0, pose: WHISPER },
    { frame: L(W17.whatWordEnd) - 2, pose: WOW },
    { frame: tLay, pose: TUNE },
    { frame: L(W17.thats) - 6, pose: GRIN },
    { frame: L(W17.fair) - 14, pose: WARN },
    { frame: L(W17.before) - 2, pose: SKY },
  ];
  const raw = useCharacterDrive("viewer", keys, o);
  const own = springTrack(frame, fps, keys.map((r) => {
    const q = r.pose as PoseParams;
    return { frame: r.frame, value: { armL: q.armL, foreL: q.foreL, armR: q.armR, foreR: q.foreR, lean: q.lean, headTilt: q.headTilt, headTurn: q.headTurn, brow: q.brow, browAngle: q.browAngle, eyeOpen: q.eyeOpen, smile: q.smile, shrug: q.shrug }, preset: "TACTILE_WEIGHT" as const };
  }));
  const jawWow = interpolate(frame, [L(W17.whatWordEnd) + 2, L(W17.whatWordEnd) + 8, L(W17.and) + 4], [0, 0.35, 0], clamp);
  const pose: PoseParams = { ...raw.pose, ...own, ...(frame > L(W17.whatWordEnd) ? { jaw: jawWow } : {}) };
  const drive = { ...raw, pose };
  const pts = leadPoints(pose, LEAD_AT.x, LEAD_AT.y, LEAD_AT.h);

  const lookAt =
    frame < L(W17.whatWordEnd) - 2 ? { x: 0, y: 0.05 }
    : frame < tLay ? { x: -0.2, y: 0.55 }
    : frame < L(W17.thats) - 6 ? { x: -0.9, y: 0.35 }
    : frame < L(W17.before) - 2 ? { x: 0, y: 0 }
    : { x: 0.9, y: -0.85 };

  // camera: paper → her face + paper → the reveal push → wide with the radio → small push → the turn → into her eye
  const head = pts.head;
  const cam = springTrack(frame, fps, [
    { frame: 0, value: CAM0 },
    { frame: 10, value: C(0.58, 900, 690), preset: "TACTILE_WEIGHT" as const },
    { frame: L(W17.whatWordEnd) - 6, value: C(1.05, 860, 690), preset: "SNAPPY_POP" as const },
    { frame: tLay - 2, value: C(0.12, 800, 600), preset: "TACTILE_WEIGHT" as const },
    { frame: L(W17.thats) - 8, value: C(0.32, 980, 640), preset: "TACTILE_WEIGHT" as const },
    { frame: L(W17.until) - 4, value: C(0.4, 960, 600), preset: "TACTILE_WEIGHT" as const },
    { frame: L(W17.trust) - 10, value: C(0.85, 1000, 520), preset: "TACTILE_WEIGHT" as const },
    { frame: L(W17.sky) - 6, value: C(EYE_CAM_P, 930, 572), preset: "TACTILE_WEIGHT" as const },
  ]);

  // the folded margin swings open on the unspoken "Wow"
  const unfold = prog(L(W17.whatWordEnd) - 4, L(W17.whatWordEnd) + 8, Easing.out(Easing.back(1.4)));
  const lay = prog(tLay - 4, tLay + 12, Easing.inOut(Easing.cubic));
  const held = { x: HELD.x + ((pts.handL.x - 745) + (pts.handR.x - 1055)) / 2, y: HELD.y + ((pts.handL.y + pts.handR.y) / 2 - 742) };
  const note = Math.min(1.08, springAt(frame, fps, "HEAVY_SLAM", L(W17.next) - 6));
  const warnTag = Math.min(1.06, springAt(frame, fps, "SNAPPY_POP", L(W17.fair) - 6)) * (1 - prog(L(W17.before) - 6, L(W17.before) + 8));
  const staticAmp = 0.15 + 0.75 * prog(tLay + 6, tLay + 20) * (1 - prog(L(W17.sinceEnd) + 10, L(W17.thats)));
  const skyTw = prog(L(W17.see) - 10, L(W17.sky));

  return (
    <TactileStage mode="labViolet" camera={{ ...cam, roll: 0.25 * breathe(frame, fps, 7, "s67roll") }} baseColor="#1E1650" palette={{ shadow: "#120C34", accents: ["#D8202A", "#FFE36A", "#7FF5EA"] }} vignette={0.5}>
      <DepthLayer depth="background" parallax={BG_P}>
        <LabWall frame={frame} />
        <BoardAfterHunt frame={frame} />
        {/* the window stars catch her eye */}
        {skyTw > 0.01 ? (
          <svg width={1920} height={1080} style={SVG}>
            {[{ x: 1236, y: 214 }, { x: 1318, y: 300 }, { x: 1462, y: 246 }].map((p, i) => (
              <g key={i} opacity={skyTw * (0.6 + 0.4 * Math.sin(frame / 7 + i * 2))}>
                <circle cx={p.x} cy={p.y} r={16} fill="#FFFDF6" opacity={0.2} />
                <path d={`M ${p.x - 12} ${p.y} L ${p.x + 12} ${p.y} M ${p.x} ${p.y - 12} L ${p.x} ${p.y + 12}`} stroke="#FFFDF6" strokeWidth={3} strokeLinecap="round" />
              </g>
            ))}
          </svg>
        ) : null}
      </DepthLayer>
      <DepthLayer depth="subject" parallax={1}>
        <Chair x={LEAD_AT.x} />
        <ExperiencerCharacter id="viewer" x={LEAD_AT.x} y={LEAD_AT.y} height={LEAD_AT.h} look={LEAD as CharacterLook} rim="#FFB45A" drive={drive} lookAt={lookAt} />
        <Headphones head={pts.head} headR={pts.headR} tilt={pts.tilt} down={1} neck={pts.neck} />
        <Desk />
        <Radio frame={frame} staticAmp={staticAmp} antennaTilt={70} />
        <DeskStuff frame={frame} noLaptop />
        <ThermalCam x={CAM_REST.x} y={CAM_REST.y} s={0.46} rot={-12} />
        <OpenLaptop x={LAP14.x} y={LAP14.y} id="s67lap">
          <g transform="scale(0.72)" opacity={0.75}>
            <SunCard frame={frame} ring={1} id="s67card" title={false} />
          </g>
        </OpenLaptop>
        <svg width={1920} height={1080} style={SVG}>
          {/* the copy on the desk (after she lays it down), flat in perspective */}
          {lay > 0.01 ? (
            <g opacity={Math.min(1, lay * 1.6)} transform={`translate(${DESK_PAPER.x} ${DESK_PAPER.y}) matrix(1 0 -0.55 0.3 0 0)`}>
              <PrintoutCopy x={0} y={-PAPER_H * 0.6} s={PAPER_S} unfold={1} id="s67desk" />
            </g>
          ) : null}
          {/* NEXT TIME sticky note on the printout */}
          {note > 0.01 ? (
            <g transform={`translate(${DESK_PAPER.x + 140} ${DESK_PAPER.y - 6}) rotate(-6) scale(${(2 - Math.min(1, note)) * 0.62})`} opacity={Math.min(1, note * 2)}>
              <rect x={-70} y={-44} width={140} height={88} rx={5} fill="#120C34" opacity={0.3} transform="translate(4 6)" />
              <rect x={-70} y={-44} width={140} height={88} rx={5} fill="#FFE36A" />
              <text x={0} y={-6} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={26} fill="#2A0E44">NEXT</text>
              <text x={0} y={26} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={26} fill="#2A0E44">TIME →</text>
            </g>
          ) : null}
          {/* once the margin swings out, her left hand holds it from behind */}
          {lay < 0.6 && unfold > 0.3 ? (
            <g>
              <circle cx={pts.handL.x} cy={pts.handL.y} r={pts.scale * 17} fill={SKIN.base} />
              <circle cx={pts.handL.x - 4} cy={pts.handL.y - 5} r={pts.scale * 7} fill={SKIN.light} opacity={0.6} />
            </g>
          ) : null}
          {/* the copy in her hands */}
          {lay < 0.99 ? (
            <g opacity={Math.max(0, 1 - lay * 2.4)} transform={`translate(0 ${lay * 50})`}>
              <PrintoutCopy x={held.x} y={held.y} s={PAPER_S} unfold={unfold} id="s67held" rot={-1.5} />
            </g>
          ) : null}
          {/* her hands over the paper's edges / the raised finger */}
          {lay < 0.6 ? (
            (unfold > 0.3 ? [pts.handR] : [pts.handL, pts.handR]).map((h, i) => (
              <g key={i}>
                <circle cx={h.x} cy={h.y} r={pts.scale * 17} fill={SKIN.base} />
                <circle cx={h.x - 4} cy={h.y - 5} r={pts.scale * 7} fill={SKIN.light} opacity={0.6} />
              </g>
            ))
          ) : null}
          {frame > L(W17.fair) - 14 && frame < L(W17.before) + 4 ? (
            <rect x={pts.handR.x - 6} y={pts.handR.y - pts.scale * 50} width={12} height={pts.scale * 40} rx={6} fill={SKIN.base} />
          ) : null}
          {/* A FAIR WARNING tag beside her raised finger */}
          {warnTag > 0.01 ? (
            <g transform={`translate(${head.x + 170} ${head.y - 150}) scale(${warnTag}) rotate(-4)`} opacity={Math.min(1, warnTag * 1.5)}>
              <defs>
                <pattern id="s67-haz" width={28} height={28} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <rect width={14} height={28} fill="#1A1020" />
                  <rect x={14} width={14} height={28} fill="#FFD23A" />
                </pattern>
              </defs>
              <rect x={-12} y={-12} width={424} height={104} rx={16} fill="url(#s67-haz)" />
              <rect x={0} y={0} width={400} height={80} rx={10} fill="#FFD23A" />
              <text x={200} y={54} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={36} fill="#1A1020" letterSpacing="0.04em">⚠ A FAIR WARNING</text>
            </g>
          ) : null}
        </svg>
      </DepthLayer>
    </TactileStage>
  );
};
