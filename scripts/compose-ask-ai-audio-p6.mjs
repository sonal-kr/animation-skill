// Composes the original audio for Ask AI (video 4) Part 6, entirely in code (no samples, no licensing):
//   public/ask-ai/audio/music-p6.wav   (stereo, 48 kHz), t = 0 at global frame 12880 (214.67 s)
// Mood: the training pulse carries on; a wobbly wrong note for the guess, a clean resolve for the real answer, a
// shimmer wave for the nudge, an accelerating arpeggio into trillions; a wide flowing chord for 15 trillion tokens, an
// ancient ostinato with era pings for 80,000 years; random plucks that line up into fifths as the dials organize,
// a chime per zone; a mechanical groove for the data hall, glitter for the switches, the machine's chord for light.
// Deterministic: seeded PRNG, so every run writes identical files.
// Usage: node scripts/compose-ask-ai-audio-p6.mjs
import { SR, mulberry32, midi, biquad, run, sweep, writeWav, setOut } from "./audio-lib.mjs";
import fs from "node:fs";

fs.mkdirSync("public/ask-ai/audio", { recursive: true });
setOut("public/ask-ai/audio");
const START = 12880;
const f2s = (f) => (f - START) / 60; // global frame → seconds into this cue

function music() {
  const DUR = 50, N = Math.round(DUR * SR);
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
  const Amaj9 = [33, 45, 52, 56, 59, 64];
  const Csm9 = [37, 49, 52, 56, 59, 63];
  const Dlyd = [38, 50, 57, 61, 64, 68];
  const Bsus = [35, 47, 52, 54, 59, 64];
  const Glyd = [43, 55, 59, 62, 66, 69];
  const Fsm = [42, 54, 57, 61, 64];
  const Gsm = [44, 56, 59, 63, 66];

  // P5 ended on Emaj9 with a pulse: keep the pulse running into the loop
  pad(0, f2s(13000), Emaj9, 0.03, 0.05, 1);
  for (let t = 0, k = 0; t < f2s(13560); t += BEAT / 2, k++) { pluck(t, [52, 59, 64, 59][k % 4], 0.016, k % 2 ? 0.4 : -0.4, 6); if (k % 2 === 0) knock(t, 0.035); }
  // read-along: one note per word
  [[12896, 64], [12905, 66], [12922, 68], [12943, 69], [12960, 71]].forEach(([f, n]) => pluck(f2s(f), n, 0.03, 0, 6));
  // guess: a wrong, wobbly note (banana)
  pad(f2s(13000), f2s(13175), Csm9, 0.026, 0.2);
  pluck(f2s(13046), 70, 0.05, 0.4, 4);
  pluck(f2s(13052), 69, 0.03, 0.4, 6);
  // check: the real answer resolves
  pluck(f2s(13166), 64, 0.06, 0, 3.5);
  bell(f2s(13168), 76, 0.045, 0);
  // nudge: a shimmer wave + one tiny tick upward
  pad(f2s(13175), f2s(13560), Amaj9, 0.03, 0.3);
  for (let i = 0; i < 18; i++) bell(f2s(13195) + i * 0.04, 76 + [0, 4, 7, 11, 12, 16][i % 6], 0.01, -0.8 + i * 0.09);
  pluck(f2s(13313), 71, 0.04, 0, 6);
  pluck(f2s(13326), 73, 0.04, 0, 6);
  // more likely: rising pair
  pluck(f2s(13417), 69, 0.035, -0.3, 5);
  pluck(f2s(13465), 73, 0.04, 0.3, 5);
  // repeat trillions: accelerating arpeggio + riser
  {
    let t = f2s(13560), k = 0, stp = 0.18;
    while (t < f2s(13700)) { pluck(t, Amaj9[1 + (k % 5)] + (k % 10 > 4 ? 12 : 0), 0.02, k % 2 ? 0.5 : -0.5, 12); stp = Math.max(0.045, stp * 0.9); t += stp; k++; }
  }
  riser(f2s(13600), f2s(13705), 0.06, 61);
  boom(f2s(13705), 0.18);
  // 15 trillion: wide, flowing
  pad(f2s(13705), f2s(14030), Dlyd, 0.034, 0.3, 1.2);
  for (let i = 0; i < 40; i++) pluck(f2s(13720) + i * 0.13, Dlyd[1 + (i % 5)] + 12, 0.012, ((i * 7) % 9) / 4.5 - 1, 8);
  bell(f2s(13946), 81, 0.05, 0);
  // a person reading for 80,000 years: a steady, ancient-feeling ostinato, eras ping
  pad(f2s(14030), f2s(14390), Gsm, 0.028, 0.4);
  for (let t = f2s(14040), k = 0; t < f2s(14370); t += BEAT, k++) pluck(t, [56, 63, 59, 63][k % 4], 0.02, k % 2 ? 0.3 : -0.3, 4);
  for (let i = 0; i < 7; i++) bell(f2s(14227 + i * 14), 74 + [0, 2, 4, 7, 9, 11, 12][i], 0.025, -0.6 + i * 0.2);
  boom(f2s(14275), 0.16);
  // the dials organize: cluster → order (fifths line up), three zone chimes
  pad(f2s(14390), f2s(14700), Fsm, 0.026, 0.5);
  {
    const r = mulberry32(66);
    for (let i = 0; i < 30; i++) pluck(f2s(14420) + i * 0.08, 54 + Math.floor(r() * 18), 0.01, r() * 2 - 1, 10);
    for (let i = 0; i < 12; i++) pluck(f2s(14600) + i * 0.1, [54, 61, 66, 73][i % 4], 0.018, -0.5 + (i % 4) * 0.33, 6);
  }
  pad(f2s(14700), f2s(15110), Emaj9, 0.032, 0.3);
  [[14723, 64], [14778, 68], [14832, 71]].forEach(([f, n]) => { bell(f2s(f), n + 12, 0.04, 0); pluck(f2s(f), n, 0.04, 0, 4); });
  // nobody placed them: a hush; prediction carved: a bright sweep
  pluck(f2s(14922), 59, 0.04, 0, 3);
  riser(f2s(15000), f2s(15100), 0.05, 71);
  for (let i = 0; i < 16; i++) bell(f2s(15032) + i * 0.05, 76 + [0, 2, 4, 7][i % 4] + 12 * Math.floor(i / 8), 0.014, -0.8 + i * 0.1);
  // chips: a mechanical, purposeful groove; a month tick; billions: glitter; light: the machine's chord
  pad(f2s(15100), f2s(15410), Bsus, 0.028, 0.3);
  for (let t = f2s(15110), k = 0; t < f2s(15580); t += BEAT / 4, k++) tick(t, k % 4 === 0 ? 0.05 : 0.025, k % 2 ? 0.4 : -0.4, 200 + k);
  for (let t = f2s(15110), k = 0; t < f2s(15580); t += BEAT, k++) knock(t, 0.05);
  pad(f2s(15410), f2s(15590), Csm9, 0.028, 0.3);
  {
    const r = mulberry32(99);
    for (let i = 0; i < 40; i++) bell(f2s(15490) + i * 0.025, 80 + Math.floor(r() * 12), 0.008, r() * 2 - 1);
  }
  boom(f2s(15600), 0.16);
  pad(f2s(15590), DUR - 0.5, Glyd, 0.034, 0.5, 2);
  bell(f2s(15622), 79, 0.045, 0);
  bell(f2s(15720), 86, 0.035, 0.3);

  const rootAt = (t) => (t < f2s(13000) ? 40 : t < f2s(13175) ? 37 : t < f2s(13705) ? 33 : t < f2s(14030) ? 38 : t < f2s(14390) ? 44 : t < f2s(14700) ? 42 : t < f2s(15100) ? 40 : t < f2s(15410) ? 35 : t < f2s(15590) ? 37 : 43);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    add(i, Math.sin(2 * Math.PI * midi(rootAt(t) - 12) * t) * 0.022, 0);
  }
  const master = (t) => Math.min(1, (DUR - t) / 2.5);
  for (let i = 0; i < N; i++) { const m = master(i / SR); L[i] *= m; R[i] *= m; }
  writeWav("music-p6.wav", [L, R]);
}

music();
