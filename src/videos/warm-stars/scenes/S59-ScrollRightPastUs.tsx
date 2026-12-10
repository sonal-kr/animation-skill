/**
 * S59 · Scroll Right Past Us (global 38437–38657, offset 38437)
 * labViolet · her HOME LAB, back on Earth: the night-CITY window again (she is one of "us" now, not the alien engineer)
 * · opens tight on her laptop (the EMPTY card of S58 landed on it) → slow diagonal pull back onto her face → small push.
 * "So they'd scroll right past us?": two fingers on the trackpad, a flick: the EMPTY card slides up and away and a
 * stream of other ordinary star cards whizzes past and coasts to a stop (her line, lip-synced, worried brows).
 * "They would.": she sinks back in the chair, shoulders drop, eyes go to the city in her window.
 * Exit: whip(down) → S60.
 */
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ExperiencerCharacter, Glow, POSES, springTrack, breathe, rand, useCharacterDrive, type CharacterLook, type PoseKey, type PoseParams } from "../../../components/hybrid-kit";
import { LabWall, Chair, Radio, DeskStuff, Desk, Headphones, ThermalCam, leadPoints, LEAD_AT, CAM_REST } from "../props/homelab";
import { BoardIdeas } from "../props/scifi";
import { FONT } from "../props/space";
import { OpenLaptop, laptopScreenPath } from "../props/probe";
import { SunCard } from "../props/lookback";
import { LAP14 } from "./S48-ProbeLaunched";
import { P16, W16 } from "../cues";
import { LEAD } from "../lead";

const o = P16.S59.offset;
const L = (g: number) => g - o;
const C = (p: number, wx: number, wy: number) => {
  const s = Math.exp(0.9 * p);
  return { x: s * (wx - 960), y: s * (wy - 540), push: p };
};
const P0 = 1.33;
/** her laptop screen at S59's first frame (morph target) */
export const S59_SCREEN_PATH = laptopScreenPath(960, 540, Math.exp(0.9 * P0));

const CARD_S = 0.72;
const STEP = 300 * CARD_S; // one card + gap, lid coords
const OTHERS = Array.from({ length: 9 }, (_, i) => ({
  hue: ["#FF8A5A", "#FFB45A", "#FF6A4A", "#FFE36A", "#FF9A7A", "#F2EEFF", "#FF7A5A", "#FFC56A", "#FF8A6A"][i],
  name: `STAR ${Math.round(rand(`s59n${i}`, 1200, 9800))}`,
  r: rand(`s59r${i}`, 10, 17),
}));

/** one ordinary star card (lid coords, origin = card centre, 400 × 280 like SunCard) */
const PlainCard: React.FC<{ k: number; frame: number }> = ({ k, frame }) => {
  const c = OTHERS[k];
  return (
    <g>
      <rect x={-200} y={-140} width={400} height={280} fill="#160A30" />
      {Array.from({ length: 14 }, (_, i) => (
        <circle key={i} cx={rand(`s59c${k}x${i}`, -170, 170)} cy={rand(`s59c${k}y${i}`, -110, 110)} r={1.2} fill="#C9C2FF" opacity={0.45} />
      ))}
      <circle cx={0} cy={8} r={c.r * 2.4} fill={c.hue} opacity={0.18} />
      <circle cx={0} cy={8} r={c.r} fill={c.hue} />
      <circle cx={0} cy={8} r={42} fill="none" stroke="#F2EEFF" strokeWidth={2.5} strokeDasharray="6 6" opacity={0.5} transform={`rotate(${frame * 0.6} 0 8)`} />
      <text x={-170} y={-106} fontFamily={FONT} fontWeight={900} fontSize={15} fill="#F2EEFF" letterSpacing="0.08em">{c.name}</text>
      <text x={170} y={124} textAnchor="end" fontFamily={FONT} fontWeight={900} fontSize={16} fill="#8A80B0" letterSpacing="0.1em">NOTHING</text>
    </g>
  );
};

const SEATED = { armL: 10, foreL: 20 };
const ASK: PoseParams = { ...POSES.idle, ...SEATED, armR: 58, foreR: 22, lean: 6, headTilt: 6, headTurn: 0.35, brow: 0.75, browAngle: 0.7, eyeOpen: 1.05, smile: -0.15 };
const FLICK: PoseParams = { ...ASK, armR: 52, foreR: 46 };
const SINK: PoseParams = { ...POSES.sad, armL: 6, foreL: 24, armR: 10, foreR: 30, lean: -5, headTilt: -6, headTurn: 0.45, brow: 0.3, browAngle: 0.85, eyeOpen: 0.78, smile: -0.4, shrug: 0.4 };

export const S59ScrollRightPastUs: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const keys: PoseKey[] = [
    { frame: 0, pose: ASK },
    { frame: L(W16.scroll) - 2, pose: FLICK },
    { frame: L(W16.scroll) + 10, pose: ASK },
    { frame: L(W16.they) + 2, pose: SINK },
  ];
  const raw = useCharacterDrive("viewer", keys, o);
  // keep her own arms + brows during her line (the talking pose would lower them)
  const own = springTrack(frame, fps, keys.map((r) => {
    const q = r.pose as PoseParams;
    return { frame: r.frame, value: { armL: q.armL, foreL: q.foreL, armR: q.armR, foreR: q.foreR, lean: q.lean, brow: q.brow, browAngle: q.browAngle, eyeOpen: q.eyeOpen, smile: q.smile, shrug: q.shrug }, preset: "TACTILE_WEIGHT" as const };
  }));
  const pose: PoseParams = { ...raw.pose, ...own };
  const drive = { ...raw, pose };
  const pts = leadPoints(pose, LEAD_AT.x, LEAD_AT.y, LEAD_AT.h);
  const lookAt = frame < L(W16.they) + 2 ? { x: 0.75, y: 0.35 } : { x: 0.85, y: -0.5 };

  const cam = springTrack(frame, fps, [
    { frame: 0, value: C(P0, LAP14.x, LAP14.y) },
    { frame: L(W16.scroll) + 14, value: C(0.62, 1120, 610), preset: "TACTILE_WEIGHT" as const },
    { frame: L(W16.they) + 4, value: C(0.82, 1010, 600), preset: "TACTILE_WEIGHT" as const },
  ]);

  // the scroll: a two-finger flick, fast, then a long coast to a stop (lid coords)
  const t = Math.max(0, frame - (L(W16.scroll) + 2));
  const scroll = STEP * 6.2 * (1 - Math.exp(-t / 16));

  return (
    <TactileStage mode="labViolet" camera={{ ...cam, roll: 0.25 * breathe(frame, fps, 7, "s59roll") }} baseColor="#1E1650" palette={{ shadow: "#120C34", accents: ["#E0303A", "#2FD5C8", "#FFE36A"] }} vignette={0.5}>
      <DepthLayer depth="background" parallax={0.85}>
        <LabWall frame={frame} />
        <BoardIdeas rings={[1, 1, 1, 1, 1, 1, 1]} bolt={1} q={1} frame={frame} />
        <Glow x={400} y={330} radius={200} color="#FF9A3A" core="#FFE9C2" intensity={0.45} halo={2.2} />
      </DepthLayer>
      <DepthLayer depth="subject" parallax={1}>
        <Chair x={LEAD_AT.x} />
        <ExperiencerCharacter id="viewer" x={LEAD_AT.x} y={LEAD_AT.y} height={LEAD_AT.h} look={LEAD as CharacterLook} rim="#9AD8FF" drive={drive} lookAt={lookAt} />
        <Headphones head={pts.head} headR={pts.headR} tilt={pts.tilt} down={1} neck={pts.neck} />
        <Desk />
        <Radio frame={frame} staticAmp={0.15} antennaTilt={70} />
        <DeskStuff frame={frame} noLaptop />
        <ThermalCam x={CAM_REST.x} y={CAM_REST.y} s={0.46} rot={-12} />
        <OpenLaptop x={LAP14.x} y={LAP14.y} id="s59lap">
          <g transform={`translate(0 ${-scroll})`}>
            <g transform={`scale(${CARD_S})`}>
              <SunCard frame={frame} ring={1} id="s59card" />
              <g transform="translate(0 92) rotate(-9)">
                <rect x={-120} y={-34} width={240} height={68} rx={12} fill="none" stroke="#E0303A" strokeWidth={7} />
                <text x={0} y={18} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={46} fill="#E0303A" letterSpacing="0.12em">EMPTY</text>
              </g>
            </g>
            {OTHERS.map((_, k) => (
              <g key={k} transform={`translate(0 ${(k + 1) * STEP}) scale(${CARD_S})`}>
                <PlainCard k={k} frame={frame} />
              </g>
            ))}
          </g>
          {/* scroll bar + motion smear while it whizzes */}
          <rect x={132} y={-92 + (scroll / (STEP * 9)) * 150} width={6} height={34} rx={3} fill="#B3A4F5" opacity={0.7} />
          {t > 0 ? <rect x={-145} y={-100} width={290} height={200} fill="#B3A4F5" opacity={Math.min(0.16, ((STEP * 6.2) / 16) * Math.exp(-t / 16) / 400)} /> : null}
        </OpenLaptop>
        {/* two-finger flick on the trackpad */}
        {frame > L(W16.scroll) - 2 && frame < L(W16.scroll) + 16 ? (
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            {[-12, 12].map((dx) => {
              const u = (frame - (L(W16.scroll) - 2)) / 18;
              return <line key={dx} x1={LAP14.x - 70 + dx} y1={LAP14.y + 128} x2={LAP14.x - 70 + dx} y2={LAP14.y + 128 - 40 * u} stroke="#A8FFF8" strokeWidth={5} strokeLinecap="round" opacity={1 - u} />;
            })}
          </svg>
        ) : null}
      </DepthLayer>
    </TactileStage>
  );
};
