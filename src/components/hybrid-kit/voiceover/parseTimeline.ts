/**
 * parseTimeline.ts — voiceover JSON → frame-accurate speaker timeline.
 *
 * SELF-CONTAINED ON PURPOSE (no imports, erasable TypeScript only) so the same file runs
 * inside the Remotion bundle AND directly under Node (`npm run timeline`).
 *
 * Accepted input shapes (auto-detected, may also be an ARRAY of clips played back-to-back):
 *   A. character alignment   { alignment | normalized_alignment: { characters[], character_start_times_seconds[],
 *                              character_end_times_seconds[] }, voice_segments?: [{ voice_id, character_start_index,
 *                              character_end_index }] }   — or the alignment object on its own
 *   B. word list             { words: [{ text|word, start, end, speaker?|speaker_id?, type? }] }
 *   C. segment list          { segments: [{ speaker, text, start, end, words? }] }  or a bare array of those
 *
 * Speaker resolution priority:  raw script labels  >  explicit speaker fields  >  voiceMap  >  "narrator".
 * Text inside [square brackets] (inline audio / emotion tags) is ignored for timing.
 */

export type Role = "narrator" | "character";

export interface TWord {
  text: string;
  start: number;
  end: number;
  startFrame: number;
  endFrame: number;
  speaker: string;
  /** ALL-CAPS, "!" or "?" words — drive gesture accents / squash bounces */
  stress: boolean;
}

export interface TSegment {
  id: string;
  index: number;
  speaker: string;
  role: Role;
  text: string;
  start: number;
  end: number;
  startFrame: number;
  endFrame: number;
  words: TWord[];
}

export interface Timeline {
  fps: number;
  durationSeconds: number;
  durationInFrames: number;
  speakers: string[];
  /** contiguous same-speaker runs (split on long pauses) */
  segments: TSegment[];
  /** sentence-level beats — the narrator's beats drive camera moves & reveals */
  beats: TSegment[];
  words: TWord[];
}

export interface ParseOptions {
  fps?: number;
  /** raw dialogue script with speaker labels, e.g. "[NARRATOR] ..." / "Maya: ..." */
  script?: string;
  /** map raw voice ids / speaker ids → speaker names */
  voiceMap?: Record<string, string>;
  /** labels treated as the off-screen narrator (case-insensitive) */
  narratorLabels?: string[];
  /** frames of silence before the voiceover starts */
  leadInFrames?: number;
  /** split a same-speaker run into a new segment after a pause this long (s) */
  pauseSplitSeconds?: number;
  /** extra frames appended after the last word */
  tailFrames?: number;
}

interface RawWord {
  text: string;
  start: number;
  end: number;
  speaker?: string;
}

const DEFAULT_NARRATOR = ["narrator", "narration", "vo", "voiceover", "voice over"];

const norm = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}']+/gu, "");

function isObj(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

// ── A. character alignment → words ─────────────────────────────────────────────
function wordsFromAlignment(al: Record<string, unknown>, segs: unknown[], offset: number): RawWord[] {
  const chars = al.characters as string[];
  const st = al.character_start_times_seconds as number[];
  const en = al.character_end_times_seconds as number[];
  const voiceAt = (i: number): string | undefined => {
    for (const s of segs) {
      if (!isObj(s)) continue;
      const a = s.character_start_index as number;
      const b = s.character_end_index as number;
      if (i >= a && i < b) return String(s.voice_id ?? s.speaker ?? "");
    }
    return undefined;
  };
  const out: RawWord[] = [];
  let cur: RawWord | null = null;
  let depth = 0;
  for (let i = 0; i < chars.length; i++) {
    const c = chars[i];
    if (c === "[") depth++;
    if (depth > 0) {
      if (c === "]") depth--;
      if (cur) {
        out.push(cur);
        cur = null;
      }
      continue;
    }
    if (/\s/.test(c)) {
      if (cur) out.push(cur);
      cur = null;
      continue;
    }
    if (!cur) cur = { text: c, start: st[i] + offset, end: en[i] + offset, speaker: voiceAt(i) };
    else {
      cur.text += c;
      cur.end = en[i] + offset;
    }
  }
  if (cur) out.push(cur);
  return out.filter((w) => norm(w.text).length > 0 || /[.!?]/.test(w.text));
}

function rawWordsFrom(input: unknown, offset: number): RawWord[] {
  if (Array.isArray(input)) {
    // bare array of segments, or an array of clips
    if (input.length && isObj(input[0]) && "text" in input[0] && "start" in input[0]) {
      return rawWordsFrom({ segments: input }, offset);
    }
    const all: RawWord[] = [];
    let t = offset;
    for (const clip of input) {
      const w = rawWordsFrom(clip, t);
      all.push(...w);
      if (w.length) t = w[w.length - 1].end;
    }
    return all;
  }
  if (!isObj(input)) throw new Error("Voiceover JSON: unsupported shape");
  const al = (input.alignment ?? input.normalized_alignment ?? (Array.isArray(input.characters) ? input : null)) as Record<string, unknown> | null;
  if (al && Array.isArray(al.characters)) {
    return wordsFromAlignment(al, (input.voice_segments as unknown[]) ?? [], offset);
  }
  if (Array.isArray(input.words)) {
    return (input.words as Record<string, unknown>[])
      .filter((w) => !w.type || w.type === "word")
      .map((w) => ({
        text: String(w.text ?? w.word ?? "").trim(),
        start: Number(w.start ?? w.start_time ?? 0) + offset,
        end: Number(w.end ?? w.end_time ?? 0) + offset,
        speaker: w.speaker !== undefined ? String(w.speaker) : w.speaker_id !== undefined ? String(w.speaker_id) : undefined,
      }))
      .filter((w) => w.text.length > 0 && !/^\[.*\]$/.test(w.text));
  }
  if (Array.isArray(input.segments)) {
    const out: RawWord[] = [];
    for (const s of input.segments as Record<string, unknown>[]) {
      const speaker = s.speaker !== undefined ? String(s.speaker) : undefined;
      if (Array.isArray(s.words) && s.words.length) {
        out.push(...rawWordsFrom({ words: s.words }, offset).map((w) => ({ ...w, speaker: w.speaker ?? speaker })));
        continue;
      }
      // no word timing: spread words across the segment, weighted by length
      const text = String(s.text ?? "").replace(/\[[^\]]*\]/g, " ");
      const parts = text.split(/\s+/).filter(Boolean);
      const a = Number(s.start) + offset;
      const b = Number(s.end) + offset;
      const total = parts.reduce((n, p) => n + p.length + 1, 0) || 1;
      let t = a;
      for (const p of parts) {
        const d = ((p.length + 1) / total) * (b - a);
        out.push({ text: p, start: t, end: t + d * 0.92, speaker });
        t += d;
      }
    }
    return out;
  }
  throw new Error("Voiceover JSON: no alignment / words / segments found");
}

// ── Script labels ──────────────────────────────────────────────────────────────
export interface ScriptLine {
  speaker: string;
  text: string;
}

/**
 * Parses "[NARRATOR] text", "NARRATOR: text", "**Maya:** text", "Maya (whispering): text".
 * A bracketed label counts as a speaker only if it is UPPERCASE (lowercase [tags] are audio tags).
 * Unlabelled lines continue the previous speaker.
 */
export function parseScript(script: string): ScriptLine[] {
  const lines: ScriptLine[] = [];
  let speaker = "narrator";
  for (const rawLine of script.split(/\r?\n/)) {
    let line = rawLine.replace(/\*\*/g, "").trim();
    if (!line || line.startsWith("#")) continue;
    const br = line.match(/^\[([A-Z][A-Z0-9 _-]{0,30})\]\s*:?\s*(.*)$/);
    const co = line.match(/^([A-Za-z][A-Za-z0-9 _-]{0,30}?)\s*(\([^)]*\))?\s*:\s+(.*)$/);
    if (br) {
      speaker = br[1].trim().toLowerCase();
      line = br[2];
    } else if (co) {
      speaker = co[1].trim().toLowerCase();
      line = co[3];
    }
    const text = line.replace(/\[[^\]]*\]/g, " ").replace(/\s+/g, " ").trim();
    if (text) lines.push({ speaker, text });
  }
  return lines;
}

function assignFromScript(words: RawWord[], script: string): void {
  const sw: { n: string; speaker: string }[] = [];
  for (const l of parseScript(script)) for (const w of l.text.split(/\s+/)) if (norm(w)) sw.push({ n: norm(w), speaker: l.speaker });
  let j = 0;
  for (const w of words) {
    const n = norm(w.text);
    let hit = -1;
    for (let k = j; k < Math.min(sw.length, j + 8); k++) {
      if (sw[k].n === n || (n.length > 3 && (sw[k].n.startsWith(n) || n.startsWith(sw[k].n)))) {
        hit = k;
        break;
      }
    }
    if (hit >= 0) {
      w.speaker = sw[hit].speaker;
      j = hit + 1;
    } else if (j < sw.length) {
      w.speaker = sw[j].speaker;
    }
  }
}

// ── Build ────────────────────────────────────────────────────────────────────
export function buildTimeline(input: unknown, opts: ParseOptions = {}): Timeline {
  const fps = opts.fps ?? 60;
  const lead = opts.leadInFrames ?? 0;
  const pause = opts.pauseSplitSeconds ?? 1.1;
  const narr = (opts.narratorLabels ?? DEFAULT_NARRATOR).map((s) => s.toLowerCase());
  const raw = rawWordsFrom(input, 0).sort((a, b) => a.start - b.start);
  if (opts.script) assignFromScript(raw, opts.script);
  const vm = opts.voiceMap ?? {};
  const speakerOf = (w: RawWord) => {
    const s = w.speaker && vm[w.speaker] ? vm[w.speaker] : w.speaker;
    const l = (s ?? "narrator").toLowerCase();
    return narr.includes(l) ? "narrator" : l;
  };
  const f = (t: number) => Math.round(t * fps) + lead;
  const words: TWord[] = raw.map((w) => ({
    text: w.text,
    start: w.start,
    end: w.end,
    startFrame: f(w.start),
    endFrame: Math.max(f(w.start) + 1, f(w.end)),
    speaker: speakerOf(w),
    stress: /[!?]/.test(w.text) || (w.text.replace(/[^A-Za-z]/g, "").length > 1 && w.text === w.text.toUpperCase() && /[A-Z]/.test(w.text)),
  }));

  const group = (splitOnSentence: boolean): TSegment[] => {
    const out: TSegment[] = [];
    let cur: TWord[] = [];
    const flush = () => {
      if (!cur.length) return;
      const sp = cur[0].speaker;
      out.push({
        id: `${splitOnSentence ? "b" : "s"}${out.length}-${sp}`,
        index: out.length,
        speaker: sp,
        role: sp === "narrator" ? "narrator" : "character",
        text: cur.map((w) => w.text).join(" "),
        start: cur[0].start,
        end: cur[cur.length - 1].end,
        startFrame: cur[0].startFrame,
        endFrame: cur[cur.length - 1].endFrame,
        words: cur,
      });
      cur = [];
    };
    words.forEach((w, i) => {
      const prev = words[i - 1];
      if (prev && (prev.speaker !== w.speaker || w.start - prev.end > pause)) flush();
      cur.push(w);
      if (splitOnSentence && /[.!?…]["')\]]*$/.test(w.text)) flush();
    });
    flush();
    return out;
  };

  const last = words[words.length - 1];
  const durationSeconds = last ? last.end : 0;
  return {
    fps,
    durationSeconds,
    durationInFrames: Math.max(1, f(durationSeconds) + (opts.tailFrames ?? fps)),
    speakers: [...new Set(words.map((w) => w.speaker))],
    segments: group(false),
    beats: group(true),
    words,
  };
}

/** Markdown table for the Step-1 report / blueprint. */
export function timelineToMarkdown(t: Timeline): string {
  const rows = t.beats.map(
    (b) => `| ${b.index} | ${b.speaker} | ${b.startFrame}–${b.endFrame} | ${(b.start).toFixed(2)}–${b.end.toFixed(2)}s | ${b.text.replace(/\|/g, "/")} |`,
  );
  return [
    `# Voiceover timeline (${t.fps} fps, ${t.durationInFrames} frames, speakers: ${t.speakers.join(", ")})`,
    "",
    "| # | speaker | frames | seconds | text |",
    "|---|---|---|---|---|",
    ...rows,
    "",
  ].join("\n");
}
