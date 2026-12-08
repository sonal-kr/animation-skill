/**
 * poses.ts — numeric pose library shared by the 2D (SVG) and 3D character rigs, plus
 * useCharacterDrive(): the single place that decides what a character does each frame
 * (reaction pose while the narrator talks; gesture + lip-sync + bounce while it talks).
 */
import { random, useCurrentFrame, useVideoConfig } from "remotion";
import { multiSquash, springTrack, type SpringKey } from "../motionPhysics";
import { useSpeech } from "../voiceover/useVoiceover";
import { CLOSED_MOUTH, type MouthShape } from "./lipSync";

export interface PoseParams {
  [k: string]: number;
  /** body lean, deg (+ = toward screen right) */
  lean: number;
  headTilt: number;
  /** -1..1 head turn (fakes 3/4 view by shifting the face) */
  headTurn: number;
  /** -1..1 brow raise */
  brow: number;
  /** -1 (angry / determined) .. +1 (worried / sad) inner-brow angle */
  browAngle: number;
  /** 0..1.4 eyelid opening (1 = normal, 1.35 = shocked wide) */
  eyeOpen: number;
  pupil: number;
  /** -1 frown .. +1 smile */
  smile: number;
  /** base jaw opening independent of speech (gasp) */
  jaw: number;
  /** upper-arm angle from hanging straight down, deg, + = outward/up. L = screen-left arm */
  armL: number;
  foreL: number;
  armR: number;
  foreR: number;
  /** 0..1 knee bend / crouch */
  crouch: number;
  /** legs apart, deg */
  stance: number;
  /** 0..1 shoulders raised (tension / shrug) */
  shrug: number;
}

export type PoseName =
  | "idle"
  | "curious"
  | "shocked"
  | "overwhelmed"
  | "triumphant"
  | "talking"
  | "explaining"
  | "thinking"
  | "pointing"
  | "sad"
  | "waving"
  | "determined"
  | "relieved";

const base: PoseParams = {
  lean: 0, headTilt: 0, headTurn: 0, brow: 0, browAngle: 0, eyeOpen: 1, pupil: 1, smile: 0.15, jaw: 0,
  armL: 8, foreL: 6, armR: 8, foreR: 6, crouch: 0, stance: 4, shrug: 0,
};

/**
 * Arm convention (see rig.ts): arm* = upper-arm angle from hanging down (+ outward/up),
 * fore* = forearm bend, + inward across the body (hand to chest/chin), − outward (open palm).
 */
export const POSES: Record<PoseName, PoseParams> = {
  idle: base,
  curious: { ...base, lean: 4, headTilt: 9, headTurn: 0.25, brow: 0.55, browAngle: 0.2, eyeOpen: 1.1, pupil: 1.1, smile: 0.25, armL: 20, foreL: 150, armR: 10, foreR: 12 },
  shocked: { ...base, lean: -6, headTilt: -3, brow: 1, browAngle: 0.45, eyeOpen: 1.38, pupil: 0.7, smile: -0.2, jaw: 0.75, armL: 38, foreL: 150, armR: 38, foreR: 150, crouch: 0.15, shrug: 0.8, stance: 8 },
  overwhelmed: { ...base, lean: -3, headTilt: 7, brow: 0.6, browAngle: 0.9, eyeOpen: 0.85, pupil: 0.85, smile: -0.55, jaw: 0.2, armL: 150, foreL: 120, armR: 150, foreR: 120, crouch: 0.3, shrug: 1 },
  triumphant: { ...base, lean: 2, headTilt: -6, brow: 0.5, browAngle: -0.2, eyeOpen: 1.05, smile: 1, jaw: 0.35, armL: 155, foreL: 15, armR: 155, foreR: 15, stance: 12 },
  talking: { ...base, lean: 2, headTilt: 3, brow: 0.25, smile: 0.35, armL: 14, foreL: 70, armR: 18, foreR: 80 },
  explaining: { ...base, lean: 3, headTilt: 5, headTurn: 0.2, brow: 0.35, browAngle: -0.1, smile: 0.4, armL: 10, foreL: 15, armR: 40, foreR: -50 },
  thinking: { ...base, lean: -2, headTilt: 10, headTurn: -0.3, brow: 0.2, browAngle: -0.35, eyeOpen: 0.9, smile: 0, armL: 12, foreL: 145, armR: 20, foreR: 80 },
  pointing: { ...base, lean: 5, headTilt: -2, headTurn: 0.35, brow: 0.4, smile: 0.45, armL: 8, foreL: 6, armR: 95, foreR: 0, stance: 10 },
  sad: { ...base, lean: -2, headTilt: 12, brow: -0.2, browAngle: 1, eyeOpen: 0.75, pupil: 1.05, smile: -0.7, armL: 4, foreL: 4, armR: 4, foreR: 4, shrug: 0.35, crouch: 0.1 },
  waving: { ...base, lean: 3, headTilt: 6, brow: 0.5, smile: 0.9, armL: 10, foreL: 8, armR: 140, foreR: -40, stance: 6 },
  determined: { ...base, lean: 4, headTilt: -4, brow: -0.3, browAngle: -0.8, eyeOpen: 0.95, smile: 0.1, armL: 22, foreL: 110, armR: 22, foreR: 110, stance: 14, crouch: 0.12 },
  relieved: { ...base, lean: -3, headTilt: -8, brow: 0.3, browAngle: 0.35, eyeOpen: 0.6, smile: 0.6, armL: 6, foreL: 4, armR: 6, foreR: 4, shrug: -0.3 },
};

/** Gesture variants used while speaking (picked deterministically per segment). */
const TALK_GESTURES: Partial<PoseParams>[] = [
  { armR: 30, foreR: -50, armL: 12, foreL: 60 },
  { armL: 30, foreL: -50, armR: 12, foreR: 60 },
  { armL: 28, foreL: 95, armR: 28, foreR: 95 },
  { armR: 70, foreR: 40, armL: 10, foreL: 10, headTurn: 0.25 },
  { armL: 18, foreL: 120, armR: 26, foreR: 95 },
];

export interface PoseKey {
  frame: number;
  pose: PoseName | Partial<PoseParams>;
}

const resolve = (p: PoseName | Partial<PoseParams>): PoseParams => (typeof p === "string" ? POSES[p] : ({ ...base, ...p } as PoseParams));

export interface CharacterDrive {
  pose: PoseParams;
  mouth: MouthShape;
  squash: { scaleX: number; scaleY: number };
  blink: number;
  isSpeaking: boolean;
  amplitude: number;
}

/** Deterministic blink: 0 = open, 1 = shut. ~every 2.6–5 s, 7-frame blink, occasional double. */
export function blinkAt(frame: number, fps: number, seed: string): number {
  let t = Math.round(random(`${seed}-b0`) * fps * 2);
  let n = 0;
  while (t <= frame + 8) {
    const d = frame - t;
    if (d >= 0 && d < 7) return Math.sin((d / 6) * Math.PI);
    n++;
    const dbl = random(`${seed}-dbl-${n}`) < 0.15;
    t += dbl ? 10 : Math.round(fps * (2.6 + random(`${seed}-b-${n}`) * 2.4));
  }
  return 0;
}

/**
 * Everything a character does at this frame.
 * - `reactions`: pose keys authored in the blueprint (curious/shocked/... during narrator beats)
 * - while this speaker has a line: switches to a talking gesture (springs in at segment start),
 *   nods on every word, squash-bounces on stressed words, lip-syncs with live amplitude.
 */
export function useCharacterDrive(speakerId: string, reactions: PoseKey[] = [{ frame: 0, pose: "idle" }], offset = 0): CharacterDrive {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const speech = useSpeech(speakerId, offset);

  // reaction changes snap in with a lively overshoot (gesture springs)
  const keys: SpringKey<PoseParams>[] = (reactions.length ? reactions : [{ frame: 0, pose: "idle" as PoseName }]).map((r) => ({
    frame: r.frame,
    value: resolve(r.pose),
    preset: "SNAPPY_POP",
  }));
  let pose = springTrack(frame, fps, keys);

  if (speech.segment) {
    const segStart = frame - speech.sinceSegmentStart;
    const g = TALK_GESTURES[Math.floor(random(`${speakerId}-${speech.segment.index}`) * TALK_GESTURES.length)];
    const target: PoseParams = { ...POSES.talking, ...g, smile: Math.max(pose.smile, POSES.talking.smile * 0.6), browAngle: pose.browAngle };
    // spring from the current reaction pose into the gesture at segment start, back out after it ends
    const tr = springTrack(frame, fps, [
      { frame: 0, value: pose },
      { frame: segStart, value: target, preset: "SNAPPY_POP" },
      ...(speech.isSpeaking ? [] : [{ frame: speech.segment.endFrame - offset, value: pose, preset: "TACTILE_WEIGHT" as const }]),
    ]);
    pose = tr;
    // per-word nods: tiny head dip + brow lift on word onsets
    const nod = speech.wordFrames.reduce((acc, wf) => {
      const d = frame - wf;
      return d >= 0 && d < 14 ? acc + Math.sin((d / 14) * Math.PI) : acc;
    }, 0);
    pose = { ...pose, headTilt: pose.headTilt + nod * 2.5, brow: pose.brow + nod * 0.15 };
    // stressed words: forearms pump
    const pump = speech.stressFrames.reduce((acc, wf) => {
      const d = frame - wf;
      return d >= 0 && d < 16 ? acc + Math.sin((d / 16) * Math.PI) : acc;
    }, 0);
    pose = { ...pose, foreL: pose.foreL + pump * 22, foreR: pose.foreR + pump * 22 };
  }

  const squash = multiSquash(frame, fps, speech.stressFrames, 0.06);
  const blink = blinkAt(frame, fps, speakerId);
  const mouth = speech.isSpeaking ? speech.mouth : CLOSED_MOUTH;
  return { pose, mouth, squash, blink, isSpeaking: speech.isSpeaking, amplitude: speech.amplitude };
}
