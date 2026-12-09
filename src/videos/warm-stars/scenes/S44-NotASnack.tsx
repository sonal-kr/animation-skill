/**
 * S44 · Not a Snack (global 30912–31296, offset 30912)
 * labViolet · her HOME LAB (night-city window; she is "you") · comic snap-zoom onto her face for her line → snap back
 * out to a medium-wide for the acronym → small push as she hides the snack.
 * The hero galaxy of S43 morphs into the hot dog she was about to bite (late dinner at the desk). "Hot dogs?": she
 * freezes, snap-zoom, she holds it up to us, brows up, worried. Narrator: "Hot. Dust-Obscured. Galaxies." slam in word
 * by word across the top with H-O-T and D, O, G in orange; then every other letter squeezes out and the kept letters
 * slide together into "HOT DOGS". "Not a snack.": a red chip, and she slowly lowers the hot dog behind the desk with a
 * guilty grin.
 * Exit: whip(up) → S45 (the buried black hole).
 */
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ExperiencerCharacter, KineticWrapper, POSES, springAt, springTrack, breathe, useCharacterDrive, skin, type CharacterLook, type PoseKey, type PoseParams } from "../../../components/hybrid-kit";
import { LabWall, Chair, Radio, DeskStuff, Desk, Headphones, ThermalCam, leadPoints, LEAD_AT, CAM_REST } from "../props/homelab";
import { BoardIdeas } from "../props/scifi";
import { LaptopSpin } from "../props/tabby";
import { Chip, FONT } from "../props/space";
import { HotDog, hotDogPath } from "../props/hotdogs";
import { P13, W13 } from "../cues";
import { LEAD } from "../lead";

const o = P13.S44.offset;
const L = (g: number) => g - o;
const BG_P = 0.85;
const C = (p: number, wx: number, wy: number) => {
  const s = Math.exp(0.9 * p);
  return { x: s * (wx - 960), y: s * (wy - 540), push: p };
};
const LAP = { x: 1170, y: 712 };
const SKIN = skin("peach");
const DOG_S = 0.95;
const DOG_OFF = { x: 70, y: -14 };
const DOG_ROT = -7;

const BITE: PoseParams = { ...POSES.idle, armL: 14, foreL: 40, armR: 32, foreR: 150, lean: 4, headTilt: 7, headTurn: 0.12, brow: 0.55, browAngle: 0.1, eyeOpen: 1, smile: 0.55, jaw: 0.35 };
const FREEZE: PoseParams = { ...BITE, armR: 34, foreR: 138, headTilt: 3, brow: 0.9, browAngle: 0.3, eyeOpen: 1.2, smile: 0.1, jaw: 0.1 };
const ASK: PoseParams = { ...FREEZE, armR: 48, foreR: 118, lean: 1, headTilt: -9, headTurn: 0, brow: 1.05, browAngle: 0.6, eyeOpen: 1.3, smile: -0.15, jaw: 0.1 };
const PUZZLE: PoseParams = { ...ASK, armR: 40, foreR: 128, headTilt: 8, headTurn: 0.2, brow: 0.85, browAngle: 0.5, eyeOpen: 1.1, smile: 0 };
const SHEEPISH: PoseParams = { ...PUZZLE, armR: 10, foreR: 18, lean: 2, headTilt: 10, headTurn: -0.25, brow: 0.7, browAngle: 0.55, eyeOpen: 0.85, smile: 0.7, shrug: 0.4 };

/** the hot dog on screen at S44's first frame (camera CAM0) — the match-morph lands here */
const CAM0 = C(0.18, 910, 640);
const dogAt = (pose: PoseParams) => {
  const p = leadPoints(pose, LEAD_AT.x, LEAD_AT.y, LEAD_AT.h);
  return { x: p.handR.x + DOG_OFF.x, y: p.handR.y + DOG_OFF.y };
};
export const S44_DOG_PATH = (() => {
  const d = dogAt(BITE);
  const s = Math.exp(0.9 * CAM0.push);
  return hotDogPath(960 - CAM0.x + s * (d.x - 960), 540 - CAM0.y + s * (d.y - 540), DOG_S * s, DOG_ROT);
})();

// ─── the acronym ──────────────────────────────────────────────────────────────
type Glyph = { ch: string; keep: boolean; word: number };
const WORDS = ["HOT", "DUST-OBSCURED", "GALAXIES"];
const KEEP: Record<number, number[]> = { 0: [0, 1, 2], 1: [0, 5], 2: [0, 7] };
const GLYPHS: Glyph[][] = WORDS.map((w, wi) => w.split("").map((ch, i) => ({ ch, keep: KEEP[wi].includes(i), word: wi })));

const Acronym: React.FC<{ frame: number; fps: number; at: number[]; squeeze: number; hot: number }> = ({ frame, fps, at, squeeze, hot }) => (
  <div style={{ position: "absolute", left: 960, top: 150, transform: "translate(-50%, -50%)", display: "flex", alignItems: "center", padding: "18px 46px", borderRadius: 999, background: "rgba(18,8,48,0.86)", boxShadow: "0 12px 0 rgba(18,8,48,0.45)", fontFamily: FONT, fontWeight: 900, fontSize: 92, letterSpacing: "0.02em", lineHeight: 1, whiteSpace: "nowrap", opacity: Math.min(1, springAt(frame, fps, "SNAPPY_POP", at[0] - 4) * 2) }}>
    {GLYPHS.map((word, wi) => {
      const pop = Math.min(1.12, springAt(frame, fps, "HEAVY_SLAM", at[wi]));
      const lastWord = wi === GLYPHS.length - 1;
      return (
        <React.Fragment key={wi}>
          <div style={{ display: "inline-flex", transform: `scale(${pop}) translateY(${(1 - Math.min(1, pop)) * -40}px)`, opacity: Math.min(1, pop * 1.5) }}>
            {word.map((g, i) => {
              const drop = !g.keep;
              const c = drop ? squeeze : 0;
              const isS = wi === 2 && i === 7;
              const col = g.keep ? (isS ? (hot > 0.5 ? "#FF9A3A" : "#F2EEFF") : "#FF9A3A") : "#F2EEFF";
              return (
                <span key={i} style={{ display: "inline-block", overflow: "hidden", maxWidth: `${(1 - c) * 1.1}em`, opacity: Math.max(0, 1 - c * 1.6), color: col, transform: g.keep && hot > 0 ? `translateY(${-8 * Math.sin(Math.min(1, hot) * Math.PI)}px)` : undefined }}>
                  {g.ch}
                </span>
              );
            })}
          </div>
          {lastWord ? null : <span style={{ display: "inline-block", overflow: "hidden", maxWidth: `${(1 - (wi === 0 ? 0 : squeeze)) * 0.45}em`, width: "0.45em" }}> </span>}
        </React.Fragment>
      );
    })}
  </div>
);

export const S44NotASnack: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const reactions: PoseKey[] = [
    { frame: 0, pose: BITE },
    { frame: 18, pose: FREEZE },
    { frame: L(W13.herHot) - 8, pose: ASK },
    { frame: L(W13.herEnd) + 8, pose: PUZZLE },
    { frame: L(W13.not) - 8, pose: SHEEPISH },
  ];
  const raw = useCharacterDrive("viewer", reactions, o);
  // her own arm + brows on her line (not the generic talking arm / lowered talking brows)
  const own = springTrack(frame, fps, reactions.map((r) => {
    const q = r.pose as PoseParams;
    return { frame: r.frame, value: { armL: q.armL, foreL: q.foreL, armR: q.armR, foreR: q.foreR, brow: q.brow, browAngle: q.browAngle, eyeOpen: q.eyeOpen, smile: q.smile }, preset: "SNAPPY_POP" as const };
  }));
  const pose: PoseParams = { ...raw.pose, ...own };
  const drive = { ...raw, pose };
  const pts = leadPoints(pose, LEAD_AT.x, LEAD_AT.y, LEAD_AT.h);
  const lookAt =
    frame < 18 ? { x: 0.35, y: 0.45 } : frame < L(W13.herHot) - 8 ? { x: 0.45, y: 0.4 } : frame < L(W13.herEnd) + 8 ? { x: 0, y: 0 } : frame < L(W13.not) - 8 ? { x: 0.45, y: 0.35 } : { x: -0.6, y: 0.15 };
  const dog = { x: pts.handR.x + DOG_OFF.x, y: pts.handR.y + DOG_OFF.y };

  const cam = springTrack(frame, fps, [
    { frame: 0, value: CAM0 },
    { frame: L(W13.herHot) - 6, value: C(0.95, 912, 620), preset: "SNAPPY_POP" as const },
    { frame: L(W13.hot2) - 10, value: C(0.02, 920, 560), preset: "SNAPPY_POP" as const },
    { frame: L(W13.not) - 8, value: C(0.16, 960, 640), preset: "TACTILE_WEIGHT" as const },
  ]);

  const at = [L(W13.hot2) - 2, L(W13.dust) - 2, L(W13.galaxies2) - 2];
  const squeeze = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W13.galaxiesEnd) - 40));
  const hot = Math.min(1, Math.max(0, (frame - (L(W13.galaxiesEnd) - 14)) / 18));

  return (
    <TactileStage mode="labViolet" camera={{ ...cam, roll: 0.25 * breathe(frame, fps, 7, "s44roll") }} baseColor="#1E1650" palette={{ shadow: "#120C34", accents: ["#FF9A3A", "#2FD5C8", "#E2368F"] }} vignette={0.5}>
      <DepthLayer depth="background" parallax={BG_P}>
        <LabWall frame={frame} />
        <BoardIdeas rings={[1, 1, 1, 1, 1, 1, 1]} bolt={1} q={1} frame={frame} />
      </DepthLayer>
      <DepthLayer depth="subject" parallax={1}>
        <Chair x={LEAD_AT.x} />
        <ExperiencerCharacter id="viewer" x={LEAD_AT.x} y={LEAD_AT.y} height={LEAD_AT.h} look={LEAD as CharacterLook} rim="#FFE9A6" drive={drive} lookAt={lookAt} />
        <Headphones head={pts.head} headR={pts.headR} tilt={pts.tilt} down={1} neck={pts.neck} />
        {/* the snack (drawn before the desk, so lowering it hides it behind the desk) */}
        <HotDog x={dog.x} y={dog.y} s={DOG_S} rot={DOG_ROT} />
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <circle cx={pts.handR.x + 8} cy={pts.handR.y} r={pts.scale * 17} fill={SKIN.base} />
          <circle cx={pts.handR.x + 4} cy={pts.handR.y - 5} r={pts.scale * 7} fill={SKIN.light} opacity={0.6} />
        </svg>
        <Desk />
        <Radio frame={frame} staticAmp={0.15} antennaTilt={70} />
        <DeskStuff frame={frame} noLaptop />
        <ThermalCam x={CAM_REST.x} y={CAM_REST.y} s={0.46} rot={-12} />
        <LaptopSpin x={LAP.x} y={LAP.y} spin={0} frame={frame} lift={0} shut={1} />
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        {frame >= at[0] - 6 ? <Acronym frame={frame} fps={fps} at={at} squeeze={squeeze} hot={hot} /> : null}
        <KineticWrapper delay={L(W13.not) - 4} preset="HEAVY_SLAM" style={{ left: 960, top: 262 }} origin="50% 50%" from={{ x: 0, y: -30 }}>
          <div style={{ transform: "translate(-50%, 0)" }}>
            <Chip text="✗ not a snack" size={48} color="#FFF3DE" bg="#E0303A" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
      </DepthLayer>
    </TactileStage>
  );
};
