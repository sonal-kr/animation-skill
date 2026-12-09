/**
 * S12 · From Sci-Fi (global 8274–9415, offset 8274)
 * labViolet · insert on a book cover → pull-back to medium → pan along the desk → rising push onto
 * the whiteboard. The lead's HOME LAB (same set as Part 3; headphones still round her neck,
 * thermal camera back on the desk).
 * Opens on the painted star of a worn 1937 science-fiction hardback she is reading (morphed from
 * S11's infrared swarm). "Not a lab": a LAB tag is struck out. "A science fiction novel from 1937":
 * SCI-FI NOVEL + 1937 slam in; pull back to her. Her line, with a soft laugh. "It happens more than
 * you'd think": two retro idea cards land on her real phone and laptop. "A bigger question": she
 * lowers the book and looks up at her whiteboard; "Who would ever need that much power?": warm swarm
 * rings bloom round the seven circled stars, a bolt and a question mark are drawn. Hold → Part 5.
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  TactileStage, DepthLayer, ExperiencerCharacter, KineticWrapper, Glow, ImpactBurst, POSES, springAt, springTrack, breathe, useCharacterDrive,
  type CharacterLook, type PoseKey, type PoseParams,
} from "../../../components/hybrid-kit";
import { LabWall, Chair, Radio, DeskStuff, Desk, Headphones, ThermalCam, leadPoints, LEAD_AT, CAM_REST } from "../props/homelab";
import { PulpBook, Thumbs, LabTag, PulpCard, BoardIdeas, BOOK, BOARD_FOCUS } from "../props/scifi";
import { Chip } from "../props/space";
import { P4, W4 } from "../cues";
import { LEAD } from "../lead";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const READ: PoseParams = { ...POSES.idle, lean: 2, headTilt: 5, headTurn: 0, brow: 0.45, browAngle: 0.05, eyeOpen: 0.95, smile: 0.3, armL: 26, foreL: 142, armR: 26, foreR: 142 };
const ARMS_READ = { armL: 26, foreL: 142, armR: 26, foreR: 142 };
const ARMS_LOW = { armL: 22, foreL: 122, armR: 22, foreR: 122 };
const ARMS_DOWN = { armL: 8, foreL: 30, armR: 8, foreR: 30 };
/** the book rests on the desk edge, held up by her hands at its sides (her face stays clear) */
const bookAt = (mid: { x: number; y: number }) => ({ x: mid.x, y: mid.y + 42 });
const P0 = leadPoints(READ, LEAD_AT.x, LEAD_AT.y, LEAD_AT.h);
const MID0 = { x: (P0.handL.x + P0.handR.x) / 2, y: (P0.handL.y + P0.handR.y) / 2 };
const ART0 = { x: bookAt(MID0).x + BOOK.art.dx, y: bookAt(MID0).y + BOOK.art.dy };
const S0 = 2.6;
const PUSH0 = Math.log(S0) / 0.9;
const ART_R = BOOK.art.r * S0;
const circle = (x: number, y: number, r: number) => `M ${x - r} ${y} A ${r} ${r} 0 1 0 ${x + r} ${y} A ${r} ${r} 0 1 0 ${x - r} ${y} Z`;
/** the cover art circle when the scene opens (morph target) */
export const S12_ART_PATH = circle(960, 540, ART_R);

// whiteboard framing (background layer, parallax 0.85)
const BG_P = 0.85;
const WB_PUSH = 0.7;
const WB_S = Math.exp(WB_PUSH * BG_P * 0.9);
const WB_CAM = { x: (960 + (BOARD_FOCUS.x - 960) * WB_S - 820) / BG_P, y: (540 + (BOARD_FOCUS.y - 540) * WB_S - 470) / BG_P };

export const S12FromSciFi: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P4.S12.offset;
  const L = (g: number) => g - o;
  const prog = (a: number, b: number) => interpolate(frame, [a, b], [0, 1], clamp);

  // ── performance ──────────────────────────────────────────────────────────────
  const reactions: PoseKey[] = [
    { frame: 0, pose: READ },
    { frame: L(W4.not) - 4, pose: { ...READ, brow: 0.75, browAngle: 0.2, eyeOpen: 1.1, headTilt: 2 } },
    { frame: L(W4.novel), pose: { ...READ, brow: 0.6, smile: 0.55, headTilt: -2, eyeOpen: 1.05 } },
    { frame: L(W4.vSo) - 10, pose: { ...READ, smile: 0.85, headTilt: -4, brow: 0.55, eyeOpen: 0.9 } },
    { frame: L(W4.it) + 6, pose: { ...READ, smile: 0.6, headTurn: 0.35, headTilt: 3, brow: 0.6 } },
    { frame: L(W4.but), pose: { ...READ, ...POSES.curious, headTurn: 0, armL: 22, foreL: 122, armR: 22, foreR: 122 } },
    { frame: L(W4.bigger) - 10, pose: { ...POSES.curious, lean: -3, headTurn: -0.55, headTilt: -6, brow: 0.8, browAngle: 0.35, eyeOpen: 1.1, smile: 0.15, ...ARMS_DOWN } },
    { frame: L(W4.who), pose: { ...POSES.thinking, lean: -3, headTurn: -0.5, headTilt: -8, brow: 0.9, browAngle: 0.35, eyeOpen: 1.12, smile: 0.2, ...ARMS_DOWN } },
  ];
  const raw = useCharacterDrive("viewer", reactions, o);
  const arms = springTrack(frame, fps, [
    { frame: 0, value: ARMS_READ },
    { frame: L(W4.vSo) - 10, value: ARMS_LOW, preset: "TACTILE_WEIGHT" },
    { frame: L(W4.bigger) - 10, value: ARMS_DOWN, preset: "TACTILE_WEIGHT" },
  ]);
  // "[laughs softly]": three small shoulder bounces at the start of her line
  const lt = frame - (L(W4.vSo) - 8);
  const laugh = lt > 0 && lt < 54 ? 0.22 * Math.abs(Math.sin(lt / 5.5)) * (1 - lt / 54) : 0;
  const pose = { ...raw.pose, ...arms, shrug: raw.pose.shrug + laugh, headTilt: raw.pose.headTilt + laugh * 6 };
  const drive = { ...raw, pose };
  const pts = leadPoints(pose, LEAD_AT.x, LEAD_AT.y, LEAD_AT.h);
  const mid = { x: (pts.handL.x + pts.handR.x) / 2, y: (pts.handL.y + pts.handR.y) / 2 };
  const book = bookAt(mid);
  const bookTilt = lerp(-3, 6, prog(L(W4.vSo) - 10, L(W4.vSo) + 20)) + 1.2 * breathe(frame, fps, 5, "s12book");
  const lookAt =
    frame < L(W4.vSo) - 10 ? { x: 0, y: 0.75 } : frame < L(W4.it) + 6 ? { x: 0.05, y: 0 } : frame < L(W4.but) ? { x: 0.8, y: 0.45 } : frame < L(W4.bigger) - 10 ? { x: 0, y: 0 } : { x: -0.9, y: -0.75 };

  // ── camera: cover insert → medium → along the desk → up to the whiteboard ─────
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { x: (ART0.x - 960) * S0, y: (ART0.y - 540) * S0, push: PUSH0 } },
    { frame: L(W4.not) - 20, value: { x: (ART0.x - 960) * S0 * 1.04, y: (ART0.y - 540) * S0 * 1.04, push: PUSH0 + 0.04 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W4.novel) - 4, value: { x: -20, y: 30, push: 0.12 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W4.it), value: { x: 120, y: 20, push: 0.1 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W4.bigger) - 6, value: { x: WB_CAM.x, y: WB_CAM.y, push: WB_PUSH }, preset: "TACTILE_WEIGHT" },
    { frame: L(W4.power), value: { x: WB_CAM.x * 1.02, y: WB_CAM.y * 1.02, push: WB_PUSH + 0.04 }, preset: "TACTILE_WEIGHT" },
  ]);
  const dof = 1 - prog(L(W4.novel) - 4, L(W4.novel) + 36);

  // ── chips + cards + board ────────────────────────────────────────────────────
  const strike = prog(L(W4.lab) + 4, L(W4.lab) + 16);
  const phoneLit = prog(L(W4.it) + 10, L(W4.it) + 20) * (1 - prog(L(W4.but) + 10, L(W4.but) + 30));
  const laptopLit = prog(L(W4.more) + 4, L(W4.more) + 14) * (1 - prog(L(W4.but) + 10, L(W4.but) + 30));
  const rings = Array.from({ length: 7 }, (_, i) => springAt(frame, fps, "SNAPPY_POP", L(W4.who) + i * 4));
  const bolt = prog(L(W4.need2) - 2, L(W4.need2) + 16);
  const q = prog(L(W4.much) - 2, L(W4.power) + 14);
  const boardWarm = Math.min(1, rings[6]) * (0.35 + 0.1 * Math.sin(frame / 10));

  return (
    <TactileStage mode="labViolet" camera={{ ...cam, roll: 0.25 * breathe(frame, fps, 7, "s12roll") }} baseColor="#1E1650" palette={{ shadow: "#120C34", accents: ["#FFB45A", "#2FD5C8", "#E2368F"] }} vignette={0.5}>
      <DepthLayer depth="background" parallax={BG_P} style={{ filter: dof > 0.01 ? `blur(${(dof * 7).toFixed(2)}px)` : undefined }}>
        <LabWall frame={frame} />
        <BoardIdeas rings={rings} bolt={bolt} q={q} frame={frame} />
        {boardWarm > 0.01 ? <Glow x={400} y={330} radius={200} color="#FF9A3A" core="#FFE9C2" intensity={boardWarm} halo={2.2} /> : null}
        <Glow x={1600} y={600} radius={150} color="#FFB45A" core="#FFE9C2" intensity={0.45} halo={3} />
      </DepthLayer>
      <DepthLayer depth="subject">
        <Chair x={LEAD_AT.x} />
        <ExperiencerCharacter id="viewer" x={LEAD_AT.x} y={LEAD_AT.y} height={LEAD_AT.h} look={LEAD as CharacterLook} rim="#FFB45A" drive={drive} lookAt={lookAt} />
        <Headphones head={pts.head} headR={pts.headR} tilt={pts.tilt} down={1} neck={pts.neck} />
        <Glow x={1215} y={700} radius={90} color="#2FD5C8" core="#DFFFFB" intensity={0.18 + 0.4 * laptopLit} halo={2.4} />
        <PulpBook x={book.x} y={book.y} tilt={bookTilt} frame={frame} />
        <Thumbs a={{ x: book.x - BOOK.w / 2 + 6, y: mid.y - 4 }} b={{ x: book.x + BOOK.w / 2 - 6, y: mid.y - 4 }} />
        <Desk />
        <Radio frame={frame} staticAmp={0.3} antennaTilt={62} />
        <DeskStuff frame={frame} />
        <ThermalCam x={CAM_REST.x} y={CAM_REST.y} s={0.46} rot={-12} />
        {phoneLit > 0.01 ? <Glow x={1563} y={818} radius={50} color="#2FD5C8" core="#E8FFFB" intensity={0.7 * phoneLit} halo={2.5} /> : null}
        <KineticWrapper delay={L(W4.it) + 4} exitAt={L(W4.but) + 2} preset="SNAPPY_POP" style={{ left: 1452, top: 548 }} origin="50% 100%" from={{ x: 0, y: 60 }}>
          <PulpCard kind={0} frame={frame} />
          <svg width={230} height={70} style={{ display: "block" }}>
            <path d="M 111 4 V 60" stroke="#F6E7C4" strokeWidth={5} strokeDasharray="4 9" strokeLinecap="round" />
          </svg>
        </KineticWrapper>
        <KineticWrapper delay={L(W4.more) + 2} exitAt={L(W4.but) + 6} preset="SNAPPY_POP" style={{ left: 1100, top: 372 }} origin="50% 100%" from={{ x: 0, y: 60 }}>
          <PulpCard kind={1} frame={frame} />
          <svg width={230} height={70} style={{ display: "block" }}>
            <path d="M 111 4 V 60" stroke="#F6E7C4" strokeWidth={5} strokeDasharray="4 9" strokeLinecap="round" />
          </svg>
        </KineticWrapper>
      </DepthLayer>
      <DepthLayer depth="foreground" parallax={1.25}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {[0, 1, 2].map((k) => (
            <ellipse key={k} cx={1860 - k * 70} cy={1040 - k * 40} rx={70} ry={150} fill={k === 1 ? "#1A1248" : "#120C34"} transform={`rotate(${40 - k * 30 + 2 * Math.sin(frame / 50 + k)} ${1860 - k * 70} ${1080})`} />
          ))}
        </svg>
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        <KineticWrapper delay={L(W4.not) - 2} exitAt={L(W4.science) - 8} preset="SNAPPY_POP" style={{ left: 150, top: 470 }} origin="50% 50%" impacts={[L(W4.lab) + 14]}>
          <LabTag strike={strike} />
        </KineticWrapper>
        <KineticWrapper delay={L(W4.science)} exitAt={L(W4.vSo) - 12} preset="HEAVY_SLAM" style={{ left: 1370, top: 380 }} origin="0% 100%">
          <Chip text="Sci-fi novel" color="#FFC94A" bg="rgba(11,46,58,0.92)" size={38} />
        </KineticWrapper>
        <KineticWrapper delay={L(W4.y1937)} exitAt={L(W4.vSo) - 8} preset="HEAVY_SLAM" style={{ left: 1420, top: 480 }} origin="50% 100%" impacts={[L(W4.y1937) + 8]}>
          <Chip text="1937" color="#FFF3E6" bg="#C9501A" size={60} />
        </KineticWrapper>
        <ImpactBurst at={L(W4.y1937) + 8} x={1540} y={570} color="#FFC94A" radius={170} particles={12} flatten={0.6} seed="s12-1937" />
      </DepthLayer>
    </TactileStage>
  );
};
