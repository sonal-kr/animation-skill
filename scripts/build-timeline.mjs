#!/usr/bin/env node
/**
 * Step 1 of the tactile-hybrid-motion workflow: voiceover JSON (+ optional raw script) →
 * frame-accurate speaker timeline.
 *
 *   npm run timeline -- <timestamps.json> [script.txt] [--fps 60] [--lead 0] [--out public/<slug>/timeline.json]
 *                       [--voice <voiceId>=<speaker> ...]
 *
 * Writes timeline.json (consumed by the composition) and timeline.md (human-readable beat table).
 * Uses the same parser the Remotion bundle uses (Node ≥ 23 runs the .ts file directly).
 */
import fs from "node:fs";
import path from "node:path";
import { buildTimeline, timelineToMarkdown } from "../src/components/hybrid-kit/voiceover/parseTimeline.ts";

const args = process.argv.slice(2);
const flag = (name, def) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : def;
};
const positional = args.filter((a, i) => !a.startsWith("--") && !(i > 0 && args[i - 1].startsWith("--")));
const [jsonPath, scriptPath] = positional;
if (!jsonPath) {
  console.error("Usage: npm run timeline -- <timestamps.json> [script.txt] [--fps 60] [--out path/timeline.json]");
  process.exit(1);
}
const voiceMap = {};
args.forEach((a, i) => {
  if (a === "--voice" && args[i + 1]?.includes("=")) {
    const [k, v] = args[i + 1].split("=");
    voiceMap[k] = v;
  }
});

const json = JSON.parse(fs.readFileSync(jsonPath, "utf8"));
const script = scriptPath ? fs.readFileSync(scriptPath, "utf8") : undefined;
const timeline = buildTimeline(json, {
  fps: Number(flag("fps", 60)),
  leadInFrames: Number(flag("lead", 0)),
  script,
  voiceMap,
});
const out = flag("out", path.join(path.dirname(jsonPath), "timeline.json"));
fs.writeFileSync(out, JSON.stringify(timeline, null, 1));
fs.writeFileSync(out.replace(/\.json$/, ".md"), timelineToMarkdown(timeline));

const bySpeaker = {};
for (const s of timeline.segments) bySpeaker[s.speaker] = (bySpeaker[s.speaker] ?? 0) + (s.endFrame - s.startFrame);
console.log(`✓ ${timeline.words.length} words, ${timeline.beats.length} beats, ${timeline.segments.length} speaker runs`);
console.log(`  duration ${timeline.durationSeconds.toFixed(2)} s = ${timeline.durationInFrames} frames @ ${timeline.fps} fps`);
for (const [k, v] of Object.entries(bySpeaker)) console.log(`  ${k.padEnd(12)} ${(v / timeline.fps).toFixed(1)} s on mic`);
console.log(`  → ${out}\n  → ${out.replace(/\.json$/, ".md")}`);
