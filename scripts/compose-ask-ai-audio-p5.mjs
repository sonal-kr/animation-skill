// Composes the original audio for Ask AI (video 4) Part 5, entirely in code (no samples, no licensing):
//   public/ask-ai/audio/music-p5.wav   (stereo, 48 kHz), t = 0 at global frame 10471 (174.52 s)
// Mood: a warm reading room (paper, eight author blips, the title note by note), a rising run for C-h-a-t-G-P-T with
// the T ringing; her question sparse and open; NOBODY drops the floor; counting figure for the numbers, a ratchet for
// the dials, a riser into hundreds of billions; a whirling cluster for the random start, a deliberately wrong chord
// for the gibberish; TRAINING resolves into a purposeful pulse that carries into Part 6.
// Deterministic: seeded PRNG, so every run writes identical files.
// Usage: node scripts/compose-ask-ai-audio-p5.mjs
import { SR, mulberry32, midi, biquad, run, sweep, writeWav, setOut } from "./audio-lib.mjs";
import fs from "node:fs";

fs.mkdirSync("public/ask-ai/audio", { recursive: true });
setOut("public/ask-ai/audio");
const START = 10471;
const f2s = (f) => (f - START) / 60; // global frame → seconds into this cue

function music() {
  const DUR = 42, N = Math.round(DUR * SR);
  const L = new Float32Array(N), R = new Float32Array(N);
  const add = (i, v, pan = 0) => { if (i >= 0 && i < N) { L[i] += v * 0.5 * (1 - pan); R[i] += v * 0.5 * (1 + pan); } };
  const BEAT = 60 / 100;

  const pad = (t0, t1, notes, amp, attack = 1.4, release = 2) => {
    for (let v = 0; v < notes.length; v++) {
      const f0 = midi(notes[v]);
      const pan = ((v % 3) - 1) * 0.5;
      for (let i = Math.max(0, Math.floor(t0 * SR)); i < Math.min(N, (t1 + release) * SR); i++) {
        const t = i / SR - t0;
        const env = Math.min(1, t / attack) * Math.min(1, Math.max(0, (t1 + release - t0 - t) / release));
        let s = 0;
        for (let h = 1; h <= 4; h++) {
          const det = 1 + (h % 2 ? 0.0017 : -0.0012);
          s += (Math.sin(2 * Math.PI * f0 * h * det * t + v) + Math.sin(2 * Math.PI * (f0 * h) / det * t)) / (h * h * 1.6);
        }
        add(i, s * env * amp * (0.85 + 0.15 * Math.sin(2 * Math.PI * 0.17 * (i / SR) + v)), pan);
      }
    }
  };
  const pluck = (t0, n, amp, pan, decay = 5.5) => {
    const f0 = midi(n);
    for (let i = Math.max(0, Math.floor(t0 * SR)); i < Math.min(N, (t0 + 1.4) * SR); i++) {
      const t = i / SR - t0;
      const e = Math.exp(-t * decay) * Math.min(1, t * 400);
      add(i, (Math.sin(2 * Math.PI * f0 * t) + 0.35 * Math.sin(4 * Math.PI * f0 * t) + 0.12 * Math.sin(6 * Math.PI * f0 * t)) * e * amp, pan);
    }
  };
  const bell = (t0, n, amp, pan = 0.3) => {
    const f0 = midi(n);
    for (let i = Math.max(0, Math.floor(t0 * SR)); i < Math.min(N, (t0 + 3) * SR); i++) {
      const t = i / SR - t0;
      const s = [1, 2.76, 5.4].reduce((a, r, j) => a + Math.sin(2 * Math.PI * f0 * r * t) * Math.exp(-t * (2 + j * 2.2)) / (j + 1), 0);
      add(i, s * amp * Math.min(1, t * 300), pan);
    }
  };
  const boom = (t0, amp) => {
    const r = mulberry32(5), lp = biquad("lp", 180, 0.8);
    for (let i = Math.max(0, Math.floor(t0 * SR)); i < Math.min(N, (t0 + 3) * SR); i++) {
      const t = i / SR - t0;
      const f = 48 * Math.exp(-t * 0.6) + 30;
      add(i, (Math.sin(2 * Math.PI * f * t) * 0.9 + run(lp, r() * 2 - 1) * 0.5) * Math.exp(-t * 1.5) * Math.min(1, t * 200) * amp, 0);
    }
  };
  // soft mechanical tick (closed hat / machine clack), for the factory groove
  const tick = (t0, amp, pan, seed) => {
    const r = mulberry32(seed), hp = biquad("hp", 5200, 0.9);
    for (let i = Math.max(0, Math.floor(t0 * SR)); i < Math.min(N, (t0 + 0.08) * SR); i++) {
      const t = i / SR - t0;
      add(i, run(hp, r() * 2 - 1) * Math.exp(-t * 70) * amp, pan);
    }
  };
  const knock = (t0, amp) => {
    for (let i = Math.max(0, Math.floor(t0 * SR)); i < Math.min(N, (t0 + 0.3) * SR); i++) {
      const t = i / SR - t0;
      add(i, Math.sin(2 * Math.PI * (90 * Math.exp(-t * 18) + 48) * t) * Math.exp(-t * 14) * Math.min(1, t * 800) * amp, 0);
    }
  };
  const riser = (t0, t1, amp, seed = 9) => {
    const r = mulberry32(seed), bp = sweep("bp", 2, (t) => 300 + 2800 * Math.pow(t / (t1 - t0), 2));
    for (let i = Math.max(0, Math.floor(t0 * SR)); i < Math.min(N, t1 * SR); i++) {
      const t = i / SR - t0, k = t / (t1 - t0);
      add(i, (bp(r() * 2 - 1, i) * 0.6 + Math.sin(2 * Math.PI * (260 + 520 * k) * t) * 0.08) * k * k * amp, Math.sin(t * 3) * 0.3);
    }
  };
  const motif = (t0, base, amp, step = BEAT / 2) => [0, 7, 9, 14].forEach((d, i) => pluck(t0 + i * step, base + d, amp, 0.25 * (i - 1.5), 4));

  const Dlyd = [38, 50, 57, 61, 64, 68];
  const Amaj9 = [33, 45, 52, 56, 59, 64];
  const Emaj9 = [40, 52, 56, 59, 63, 66];
  const Csm9 = [37, 49, 52, 56, 59, 63];
  const Bsus = [35, 47, 52, 54, 59, 64];
  const Fsm = [42, 54, 57, 61, 64];
  const Glyd = [43, 55, 59, 62, 66, 69];
  const Ebm = [39, 51, 54, 58, 63]; // the "gibberish" chord: a semitone off, deliberately wrong

  // P4 ended on Dlyd: carry over the seam
  pad(0, f2s(10520), Dlyd, 0.03, 0.05, 1.2);
  // the reading room: warm, curious
  pad(f2s(10511), f2s(10900), Amaj9, 0.03, 0.8);
  for (let t = f2s(10530), k = 0; t < f2s(10890); t += BEAT, k++) pluck(t, [57, 64, 61, 64][k % 4], 0.016, k % 2 ? 0.4 : -0.4, 4);
  bell(f2s(10565), 76, 0.045, 0.4); // 2017 stamp
  for (let i = 0; i < 8; i++) bell(f2s(10651 + i * 3), 81 + [0, 2, 4, 7][i % 4], 0.012, -0.6 + i * 0.16); // eight authors
  [[10795, 64], [10803, 66], [10825, 68], [10841, 69], [10856, 73]].forEach(([f, n]) => pluck(f2s(f), n, 0.04, 0, 5)); // the title
  // the T in GPT: letters rise in a run, the T rings
  pad(f2s(10900), f2s(11140), Emaj9, 0.03, 0.2);
  for (let i = 0; i < 7; i++) pluck(f2s(10908 + i * 3), 64 + [0, 2, 4, 7, 9, 11, 12][i], 0.03, -0.6 + i * 0.2, 6);
  bell(f2s(10926), 88, 0.05, 0.4);
  boom(f2s(11062), 0.16);
  bell(f2s(11066), 76, 0.05, 0);
  bell(f2s(11078), 83, 0.035, 0.3);
  // her question: sparse, open, a little tense
  pad(f2s(11140), f2s(11420), Csm9, 0.024, 0.4);
  pluck(f2s(11190), 61, 0.035, 0.3, 4);
  pluck(f2s(11307), 64, 0.035, -0.3, 4);
  pluck(f2s(11347), 68, 0.04, 0.4, 4);
  // NOBODY: the floor drops out
  boom(f2s(11424), 0.22);
  pad(f2s(11424), f2s(11650), Bsus, 0.028, 0.15, 1);
  bell(f2s(11428), 71, 0.04, 0);
  // everything it knows → numbers: a busy little counting figure
  pad(f2s(11650), f2s(12040), Fsm, 0.028, 0.5);
  {
    let t = f2s(11745), k = 0;
    while (t < f2s(11880)) { pluck(t, Fsm[1 + (k % 4)] + 12, 0.016, k % 2 ? 0.5 : -0.5, 12); t += BEAT / 4; k++; }
  }
  bell(f2s(11846), 78, 0.045, 0);
  // dials: clicky ratchet up
  for (let i = 0; i < 16; i++) { tick(f2s(11966 + i * 3), 0.04, -0.6 + (i % 8) * 0.17, 90 + i); }
  pluck(f2s(11976), 66, 0.04, 0, 5);
  // hundreds of billions: big wide chord + riser
  riser(f2s(12040), f2s(12150), 0.06, 51);
  boom(f2s(12150), 0.2);
  pad(f2s(12146), f2s(12400), Glyd, 0.034, 0.3, 1);
  bell(f2s(12152), 79, 0.05, 0);
  // random spin: a whirling cluster that lands on a dull thud
  {
    const r = mulberry32(77);
    for (let i = 0; i < 34; i++) pluck(f2s(12270) + i * 0.045, 60 + Math.floor(r() * 24), 0.012, r() * 2 - 1, 10);
  }
  knock(f2s(12355), 0.16);
  // gibberish: wrong chord, wonky notes
  pad(f2s(12400), f2s(12600), Ebm, 0.024, 0.2, 0.6);
  {
    const r = mulberry32(88);
    for (let i = 0; i < 12; i++) pluck(f2s(12486 + i * 4), 58 + Math.floor(r() * 13), 0.022, r() * 2 - 1, 7);
  }
  // TRAINING: resolve, purposeful pulse begins
  boom(f2s(12613), 0.22);
  bell(f2s(12615), 76, 0.05, 0);
  bell(f2s(12630), 83, 0.035, 0.4);
  pad(f2s(12600), DUR - 0.5, Emaj9, 0.032, 0.2, 2);
  for (let t = f2s(12690), k = 0; t < DUR - 1; t += BEAT / 2, k++) { pluck(t, [52, 59, 64, 59][k % 4], 0.018, k % 2 ? 0.4 : -0.4, 6); if (k % 2 === 0) knock(t, 0.04); }
  // hidden word: the shutter, a suspended question
  pluck(f2s(12838), 71, 0.05, 0.4, 3);
  bell(f2s(12845), 83, 0.04, 0.4);

  const rootAt = (t) => (t < f2s(10511) ? 38 : t < f2s(10900) ? 33 : t < f2s(11140) ? 40 : t < f2s(11424) ? 37 : t < f2s(11650) ? 35 : t < f2s(12146) ? 42 : t < f2s(12400) ? 43 : t < f2s(12600) ? 39 : 40);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    add(i, Math.sin(2 * Math.PI * midi(rootAt(t) - 12) * t) * 0.022, 0);
  }
  const master = (t) => Math.min(1, (DUR - t) / 2.5);
  for (let i = 0; i < N; i++) { const m = master(i / SR); L[i] *= m; R[i] *= m; }
  writeWav("music-p5.wav", [L, R]);
}

music();
