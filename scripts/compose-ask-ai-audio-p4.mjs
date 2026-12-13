// Composes the original audio for Ask AI (video 4) Part 4, entirely in code (no samples, no licensing):
//   public/ask-ai/audio/music-p4.wav   (stereo, 48 kHz), t = 0 at global frame 7806 (130.10 s)
// Mood: a minor drop on "There's a problem"; river ripples left, a coin-bell right, two equal notes lock into one
// (same token, same address). The attention hall: a warm lydian pulse, a rising sparkle as the 15 arcs draw, bank's
// question rising word by word and resolving on "mean?". The pull: a falling line toward water, a rising one toward
// money. The tower: a step up per "again", an accelerating arpeggio into a hundred layers, crisp ticks for grammar,
// a wide chord for bigger ideas, a playful wobble for the joke.
// Deterministic: seeded PRNG, so every run writes identical files.
// Usage: node scripts/compose-ask-ai-audio-p4.mjs
import { SR, mulberry32, midi, biquad, run, sweep, writeWav, setOut } from "./audio-lib.mjs";
import fs from "node:fs";

fs.mkdirSync("public/ask-ai/audio", { recursive: true });
setOut("public/ask-ai/audio");
const START = 7806;
const f2s = (f) => (f - START) / 60; // global frame → seconds into this cue

function music() {
  const DUR = 46, N = Math.round(DUR * SR);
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

  const Bsus = [35, 47, 52, 54, 59, 64];
  const Csm9 = [37, 49, 52, 56, 59, 63];
  const Amaj9 = [33, 45, 52, 56, 59, 64];
  const Dlyd = [38, 50, 57, 61, 64, 68];
  const Fsm = [42, 54, 57, 61, 64];
  const Emaj9 = [40, 52, 56, 59, 63, 66];
  const Glyd = [43, 55, 59, 62, 66, 69];

  // P3 ended suspended on Bsus: carry it over the seam
  pad(0, f2s(7840), Bsus, 0.03, 0.05, 1.2);
  // "There's a problem though": the floor drops to a minor colour
  boom(f2s(7840), 0.16);
  pad(f2s(7838), f2s(8150), Csm9, 0.028, 0.5);
  pluck(f2s(7845), 61, 0.05, 0, 3);
  pluck(f2s(7860), 64, 0.04, 0.3, 3);
  // the bank pin lands
  pluck(f2s(7950), 52, 0.07, 0, 3);
  bell(f2s(7952), 76, 0.035, 0);
  // river: a low rippling figure on the left
  [0, 3, 7, 10, 12, 10, 7, 3].forEach((d, i) => pluck(f2s(8012) + i * 0.07, 57 + d, 0.022, -0.6, 7));
  // money: a bright coin-bell on the right
  bell(f2s(8140), 83, 0.04, 0.6);
  bell(f2s(8148), 88, 0.025, 0.6);
  // same token: two identical notes; same address: they lock into one
  pluck(f2s(8200), 64, 0.05, -0.4, 4);
  pluck(f2s(8210), 64, 0.05, 0.4, 4);
  pad(f2s(8250), f2s(8345), Bsus, 0.03, 0.15, 0.6);
  pluck(f2s(8262), 59, 0.06, 0, 3.5);
  bell(f2s(8296), 71, 0.04, 0);

  // the attention hall: warm lydian pad, a soft pulse
  pad(f2s(8340), f2s(8740), Dlyd, 0.032, 0.6, 1.5);
  for (let t = f2s(8360), k = 0; t < f2s(8740); t += BEAT / 2, k++) pluck(t, [50, 57, 62, 57][k % 4], 0.016, k % 2 ? 0.4 : -0.4, 5);
  // blocks land
  for (let i = 0; i < 6; i++) knock(f2s(8340 - 2 + i * 5), 0.1);
  // eyes open: six tiny blips
  for (let i = 0; i < 6; i++) bell(f2s(8455 + i * 3), 86 + (i % 3) * 2, 0.012, -0.6 + i * 0.24);
  // 15 arcs draw: a quick rising sparkle
  for (let i = 0; i < 15; i++) pluck(f2s(8476 + i * 3), 62 + [0, 4, 7, 9, 11, 14, 16][i % 7] + (i > 6 ? 12 : 0), 0.016, -0.7 + (i % 8) * 0.2, 8);
  // the question, word by word (bank's voice), rising
  [[8596, 62], [8605, 64], [8618, 66], [8634, 69], [8664, 71], [8681, 73]].forEach(([f, n], i) => pluck(f2s(f), n, 0.035, 0.5, 5));
  // "mean?": river answers: the chord resolves, a bell
  pad(f2s(8690), f2s(8830), Amaj9, 0.03, 0.15);
  bell(f2s(8693), 81, 0.045, -0.3);
  pluck(f2s(8693), 57, 0.06, -0.3, 3);
  // ATTENTION title
  boom(f2s(8812), 0.2);
  bell(f2s(8814), 76, 0.05, 0);
  bell(f2s(8830), 83, 0.035, 0.4);
  pad(f2s(8812), f2s(8900), Emaj9, 0.032, 0.1, 1.2);

  // the pull: river reels bank left (falling line), loan drifts it right (rising line)
  pad(f2s(8880), f2s(9300), Fsm, 0.028, 0.5);
  pluck(f2s(8891), 54, 0.045, -0.5, 4);
  for (let i = 0; i < 7; i++) pluck(f2s(9020) + i * 0.09, 69 - [0, 2, 3, 5, 7, 9, 10][i], 0.03, -0.2 - i * 0.08, 6);
  bell(f2s(9062), 74, 0.04, -0.6);
  pluck(f2s(9127), 61, 0.045, 0.5, 4);
  for (let i = 0; i < 7; i++) pluck(f2s(9215) + i * 0.09, 61 + [0, 2, 4, 5, 7, 9, 12][i], 0.03, 0.2 + i * 0.08, 6);
  bell(f2s(9259), 85, 0.045, 0.6);
  // every word nudges every other: a field of soft, shifting plucks
  pad(f2s(9300), f2s(9500), Amaj9, 0.03, 0.4);
  {
    const r = mulberry32(44);
    for (let i = 0; i < 36; i++) pluck(f2s(9320) + i * 0.072, Amaj9[1 + Math.floor(r() * 5)] + 12, 0.012 + 0.01 * r(), r() * 2 - 1, 9);
  }

  // the tower: each "again" a step up; the climb accelerates into a hundred
  pad(f2s(9490), f2s(9700), Emaj9, 0.03, 0.3);
  [[9500, 64], [9537, 66], [9599, 68]].forEach(([f, n]) => { pluck(f2s(f), n, 0.055, 0, 4); knock(f2s(f), 0.06); });
  pad(f2s(9660), f2s(10030), Glyd, 0.032, 0.8, 1.2);
  {
    let t = f2s(9715), k = 0, stp = 0.2;
    while (t < f2s(10005)) {
      pluck(t, Glyd[1 + (k % 5)] + (k % 10 > 4 ? 12 : 0), 0.014 + 0.016 * Math.min(1, (t - f2s(9715)) / 4), k % 2 ? 0.5 : -0.5, 12);
      stp = Math.max(0.05, stp * 0.95);
      t += stp;
      k++;
    }
  }
  riser(f2s(9770), f2s(9880), 0.06, 31);
  boom(f2s(9878), 0.2);
  bell(f2s(9880), 79, 0.05, 0);
  bell(f2s(9890), 86, 0.035, 0.4);

  // early layers: grammar, crisp staccato ticks; later layers: a big warm chord + bell
  pad(f2s(10030), f2s(10160), Amaj9, 0.026, 0.4);
  for (let i = 0; i < 6; i++) { tick(f2s(10066 + i * 4), 0.05, -0.5 + i * 0.2, 70 + i); pluck(f2s(10066 + i * 4), 69 + (i % 3) * 2, 0.02, -0.5 + i * 0.2, 12); }
  pluck(f2s(10100), 64, 0.04, 0, 6);
  pad(f2s(10150), DUR - 0.5, Dlyd, 0.034, 0.5, 2);
  bell(f2s(10225), 81, 0.05, 0);
  bell(f2s(10236), 88, 0.03, 0.3);
  // who · did what · to whom
  [[10288, 62], [10296, 66], [10322, 69]].forEach(([f, n], i) => pluck(f2s(f), n, 0.045, (i - 1) * 0.5, 4));
  // joke? a wobbling, playful little figure that settles
  [[10384, 74], [10392, 73], [10400, 74], [10408, 72], [10440, 69]].forEach(([f, n]) => pluck(f2s(f), n, 0.03, 0.6, 7));

  const rootAt = (t) => (t < f2s(7838) ? 35 : t < f2s(8250) ? 37 : t < f2s(8340) ? 35 : t < f2s(8690) ? 38 : t < f2s(8812) ? 33 : t < f2s(8880) ? 40 : t < f2s(9300) ? 42 : t < f2s(9490) ? 33 : t < f2s(9660) ? 40 : t < f2s(10030) ? 43 : t < f2s(10150) ? 33 : 38);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    add(i, Math.sin(2 * Math.PI * midi(rootAt(t) - 12) * t) * 0.022, 0);
  }
  const master = (t) => Math.min(1, (DUR - t) / 2.5);
  for (let i = 0; i < N; i++) { const m = master(i / SR); L[i] *= m; R[i] *= m; }
  writeWav("music-p4.wav", [L, R]);
}

music();
