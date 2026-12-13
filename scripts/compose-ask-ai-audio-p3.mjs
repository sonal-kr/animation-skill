// Composes the original audio for Ask AI (video 4) Part 3, entirely in code (no samples, no licensing):
//   public/ask-ai/audio/music-p3.wav   (stereo, 48 kHz), t = 0 at global frame 5510 (91.83 s)
// Mood: a single tag under a spotlight, a ticking tape that accelerates into thousands of numbers, three plucked
// coordinates; then wonder as the meaning map opens (wide lydian pad), paired "near" notes for each pair of pins,
// and the analogy told in music: man → woman is a rising fourth, and the same fourth from king lands on queen.
// Ends suspended on "We'll see how in a moment".
// Deterministic: seeded PRNG, so every run writes identical files.
// Usage: node scripts/compose-ask-ai-audio-p3.mjs
import { SR, mulberry32, midi, biquad, run, sweep, writeWav, setOut } from "./audio-lib.mjs";
import fs from "node:fs";

fs.mkdirSync("public/ask-ai/audio", { recursive: true });
setOut("public/ask-ai/audio");
const START = 5510;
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

  const Emaj9 = [40, 52, 56, 59, 63, 66];
  const Cs9 = [37, 49, 52, 56, 59, 63];
  const Amaj7 = [33, 45, 52, 56, 61, 64];
  const Bsus = [35, 47, 52, 54, 59, 64];
  const Dlyd = [38, 50, 57, 61, 64, 68]; // D major with a raised 4th colour (G#): the map's wonder chord
  const Gsm = [44, 56, 59, 63, 66];

  // P2 ended on Emaj9; carry it over the seam, then thin to a lone spotlight note
  pad(0, 1.4, Emaj9, 0.03, 0.05, 1.5);
  pluck(f2s(5534), 71, 0.04, 0.3, 4);
  // chapter card
  boom(f2s(5600), 0.18);
  bell(f2s(5600), 78, 0.05, 0);
  bell(f2s(5624), 85, 0.035, 0.4);
  pad(f2s(5600), f2s(5750), Cs9, 0.026, 0.5);

  // the tape: ticking 16ths that accelerate with the counter, riser into 4,096
  pad(f2s(5750), f2s(5990), Amaj7, 0.028, 0.4);
  {
    let t = f2s(5772), k = 0, step = BEAT / 4;
    while (t < f2s(5966)) {
      pluck(t, Amaj7[1 + (k % 5)] + 12, 0.014 + 0.012 * Math.min(1, (t - f2s(5772)) / 3), k % 2 ? 0.5 : -0.5, 14);
      if (t > f2s(5852)) step = Math.max(0.045, step * 0.93);
      t += step;
      k++;
    }
  }
  riser(f2s(5880), f2s(5966), 0.06, 23);
  bell(f2s(5966), 81, 0.045, 0);
  boom(f2s(5966), 0.1);
  // three coordinates, then the chord where they meet
  [[6014, 64], [6030, 68], [6042, 71]].forEach(([f, n], i) => pluck(f2s(f), n, 0.055, (i - 1) * 0.5, 5));
  pad(f2s(6040), f2s(6230), Emaj9, 0.03, 0.2);
  bell(f2s(6046), 76, 0.04, 0);
  // the address: a pin rises
  bell(f2s(6116), 83, 0.04, -0.3);
  motif(f2s(6184), 64, 0.04, 0.12);

  // the map opens
  boom(f2s(6266), 0.2);
  pad(f2s(6262), f2s(6980), Dlyd, 0.034, 1.2, 2.5);
  for (let t = f2s(6300), k = 0; t < f2s(6960); t += BEAT, k++) pluck(t, [50, 57, 61, 57][k % 4] + 12, 0.018, k % 2 ? 0.4 : -0.4, 3);
  // north, east
  pluck(f2s(6406), 74, 0.05, -0.4, 4);
  pluck(f2s(6425), 78, 0.05, 0.4, 4);
  // thousands of directions: a sparkling upward spray
  for (let i = 0; i < 26; i++) bell(f2s(6488) + i * 0.035, 74 + [0, 2, 4, 6, 7, 9, 11][i % 7] + 12 * Math.floor(i / 7), 0.012, -0.7 + (i % 8) * 0.2);
  // pairs of neighbours: two notes a third apart ("near")
  [[6657, 6704, 69, 73], [6773, 6813, 71, 74], [6884, 6934, 73, 76]].forEach(([a, b, n1, n2]) => {
    pluck(f2s(a), n1, 0.05, -0.3, 4);
    pluck(f2s(b), n2, 0.05, 0.3, 4);
  });

  // directions mean something: a quieter, curious chord, then the analogy in intervals
  pad(f2s(6980), f2s(7440), Gsm, 0.026, 0.6);
  pluck(f2s(7157), 56, 0.06, 0, 3.5); // king (low)
  pluck(f2s(7276), 61, 0.05, -0.4, 4); // man
  pluck(f2s(7311), 66, 0.05, 0.4, 4); // woman: up a fourth
  pluck(f2s(7370), 56, 0.04, 0, 5); // the arrow arrives at king
  pluck(f2s(7407), 61, 0.07, 0, 3.5); // queen: the same fourth up from king
  bell(f2s(7407), 85, 0.04, 0);
  pad(f2s(7400), f2s(7470), Cs9, 0.03, 0.15);

  // nobody drew this map: sparse, low; the AI built it: a converging shimmer that resolves
  boom(f2s(7470), 0.14);
  pad(f2s(7465), f2s(7600), [33, 45, 52, 56], 0.024, 0.4);
  for (let i = 0; i < 40; i++) {
    const t = f2s(7566) + i * 0.05;
    const n = 64 + ((i * 7) % 12) + (i % 3 ? 0 : 12);
    pluck(t, n, 0.012 + 0.008 * (i / 40), ((i * 13) % 9) / 4.5 - 1, 9);
  }
  pad(f2s(7604), f2s(7716), Emaj9, 0.032, 0.25);
  bell(f2s(7606), 80, 0.04, 0);
  // we'll see how: suspended, unresolved, carries into Part 4
  pad(f2s(7712), DUR - 0.5, Bsus, 0.032, 0.4, 2);
  bell(f2s(7714), 83, 0.035, 0.3);
  pluck(f2s(7740), 66, 0.04, -0.3, 3);

  const rootAt = (t) => (t < f2s(5600) ? 40 : t < f2s(5750) ? 37 : t < f2s(6040) ? 33 : t < f2s(6262) ? 40 : t < f2s(6980) ? 38 : t < f2s(7400) ? 44 : t < f2s(7465) ? 37 : t < f2s(7604) ? 33 : t < f2s(7712) ? 40 : 35);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    add(i, Math.sin(2 * Math.PI * midi(rootAt(t) - 12) * t) * 0.022, 0);
  }
  const master = (t) => Math.min(1, (DUR - t) / 2.5);
  for (let i = 0; i < N; i++) { const m = master(i / SR); L[i] *= m; R[i] *= m; }
  writeWav("music-p3.wav", [L, R]);
}

music();
