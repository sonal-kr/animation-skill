/**
 * useVoiceover.tsx — runtime side of the audio-driven timeline.
 *
 *   calculateMetadata: const timeline = await loadTimeline("vo/timestamps.json", { script: "vo/script.txt" })
 *   <VoiceoverProvider timeline={timeline} audioSrc={staticFile("vo/voiceover.wav")}> … </VoiceoverProvider>
 *
 *   useNarratorBeat()   → which narrator sentence is active (drive camera / reveals from it)
 *   useSpeech("maya")   → is the character talking, current word, progress, viseme, amplitude
 */
import React, { createContext, useContext, useMemo } from "react";
import { staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { useWindowedAudioData, visualizeAudio } from "@remotion/media-utils";
import { buildTimeline, type ParseOptions, type TSegment, type TWord, type Timeline } from "./parseTimeline";
import { visemeAt, type MouthShape } from "../character/lipSync";

/** Load + parse from /public. Call inside calculateMetadata (async, runs once). */
export async function loadTimeline(
  jsonPath: string,
  opts: Omit<ParseOptions, "script"> & { script?: string; scriptPath?: string } = {},
): Promise<Timeline> {
  const json = await fetch(staticFile(jsonPath)).then((r) => r.json());
  const script = opts.scriptPath ? await fetch(staticFile(opts.scriptPath)).then((r) => r.text()) : opts.script;
  return buildTimeline(json, { ...opts, script });
}

interface VoCtx {
  timeline: Timeline | null;
  /** live speech amplitude 0..1 at the current frame (0 when no audio given) */
  amplitude: number;
}
const VoiceoverContext = createContext<VoCtx>({ timeline: null, amplitude: 0 });

const AmplitudeProbe: React.FC<{ src: string; timeline: Timeline | null; children: (amp: number) => React.ReactNode }> = ({ src, timeline, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { audioData, dataOffsetInSeconds } = useWindowedAudioData({ src, frame, fps, windowInSeconds: 20 });
  let amp = 0;
  if (audioData) {
    const bins = visualizeAudio({ audioData, frame, fps, numberOfSamples: 32, dataOffsetInSeconds, optimizeFor: "speed" });
    // speech energy lives in the low/mid bins
    const speech = bins.slice(1, 12);
    const mean = speech.reduce((a, b) => a + b, 0) / speech.length;
    amp = Math.max(0, Math.min(1, Math.sqrt(mean) * 1.7));
  }
  // silence between words → no flapping
  if (timeline && !timeline.words.some((w) => frame >= w.startFrame - 1 && frame <= w.endFrame + 1)) amp *= 0.25;
  return <>{children(amp)}</>;
};

export const VoiceoverProvider: React.FC<{ timeline: Timeline | null; audioSrc?: string; children: React.ReactNode }> = ({ timeline, audioSrc, children }) => {
  if (!audioSrc) return <VoiceoverContext.Provider value={{ timeline, amplitude: 0 }}>{children}</VoiceoverContext.Provider>;
  return (
    <AmplitudeProbe src={audioSrc} timeline={timeline}>
      {(amplitude) => <VoiceoverContext.Provider value={{ timeline, amplitude }}>{children}</VoiceoverContext.Provider>}
    </AmplitudeProbe>
  );
};

export const useTimeline = () => useContext(VoiceoverContext).timeline;
export const useVoiceAmplitude = () => useContext(VoiceoverContext).amplitude;

function activeIn<T extends { startFrame: number; endFrame: number }>(list: T[], frame: number): { cur: T | null; prev: T | null; next: T | null } {
  let prev: T | null = null;
  for (let i = 0; i < list.length; i++) {
    const s = list[i];
    if (frame < s.startFrame) return { cur: null, prev, next: s };
    if (frame <= s.endFrame) return { cur: s, prev, next: list[i + 1] ?? null };
    prev = s;
  }
  return { cur: null, prev, next: null };
}

/**
 * Narrator beat at the current frame. `index` is the sentence count so far — use it to
 * key camera moves (springTrack keys at beat.startFrame) and staggered reveals.
 * `offset` lets a <Sequence> convert global timeline frames to local ones.
 */
export function useNarratorBeat(offset = 0) {
  const frame = useCurrentFrame() + offset;
  const t = useTimeline();
  return useMemo(() => {
    const beats = t ? t.beats.filter((b) => b.role === "narrator") : [];
    const { cur, prev, next } = activeIn(beats, frame);
    const progress = cur ? (frame - cur.startFrame) / Math.max(1, cur.endFrame - cur.startFrame) : 0;
    return { beat: cur, previous: prev, next, index: cur ? beats.indexOf(cur) : prev ? beats.indexOf(prev) : -1, progress, beats };
  }, [t, frame]);
}

export interface SpeechState {
  isSpeaking: boolean;
  segment: TSegment | null;
  word: TWord | null;
  /** 0..1 inside the current word */
  wordProgress: number;
  /** frames since the current segment started (gesture springs key off this) */
  sinceSegmentStart: number;
  /** start frames of stressed words in the current segment (→ squash bounces) */
  stressFrames: number[];
  /** start frames of all words in the current segment (→ head nods) */
  wordFrames: number[];
  mouth: MouthShape;
  amplitude: number;
}

/** Speech state for an on-screen character id (lower-case label from the script). */
export function useSpeech(speaker: string, offset = 0): SpeechState {
  const frame = useCurrentFrame() + offset;
  const t = useTimeline();
  const amp = useVoiceAmplitude();
  const segs = useMemo(() => (t ? t.segments.filter((s) => s.speaker === speaker.toLowerCase()) : []), [t, speaker]);
  const { cur } = activeIn(segs, frame);
  // keep the segment "open" for 6 frames after the last word so the mouth closes on a spring
  const tail = !cur ? segs.find((s) => frame > s.endFrame && frame <= s.endFrame + 6) ?? null : null;
  const seg = cur ?? tail;
  const word = cur ? cur.words.find((w) => frame >= w.startFrame && frame <= w.endFrame) ?? null : null;
  const wordProgress = word ? (frame - word.startFrame) / Math.max(1, word.endFrame - word.startFrame) : 0;
  const mouth = visemeAt(cur ? cur.words : [], frame, cur ? amp : 0);
  return {
    isSpeaking: !!cur,
    segment: seg,
    word,
    wordProgress,
    sinceSegmentStart: seg ? frame - seg.startFrame : -1,
    stressFrames: seg ? seg.words.filter((w) => w.stress).map((w) => w.startFrame - offset) : [],
    wordFrames: seg ? seg.words.map((w) => w.startFrame - offset) : [],
    mouth,
    amplitude: cur ? amp : 0,
  };
}
