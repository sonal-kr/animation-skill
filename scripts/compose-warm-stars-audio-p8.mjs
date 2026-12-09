// Composes the original audio for Warm Stars Part 8, entirely in code (no samples, no licensing):
//   public/warm-stars/audio/music-p8.wav   "Moths" bed (stereo, 48 kHz), t = 0 at global 283.88 s
//   public/warm-stars/audio/sfx-flutter.wav
// Deterministic: seeded PRNG, so every run writes identical files.
// Usage: node scripts/compose-warm-stars-audio-p8.mjs
import { SR, mulberry32, midi, biquad, run, writeWav, sfx } from "./audio-lib.mjs";

const T0 = 283.88;
const rel = (g) => g - T0;

function music() {
  const DUR = 46.2, N = Math.round(DUR * SR);
  const L = new Float32Array(N), R = new Float32Array(N);
  const add = (i, v, pan = 0) => { if (i >= 0 && i < N) { L[i] += v * 0.5 * (1 - pan); R[i] += v * 0.5 * (1 + pan); } };
  const pad = (t0, t1, notes, amp, attack = 1.2, release = 1.8) => {
    notes.forEach((n, v) => {
      const f0 = midi(n), pan = ((v % 3) - 1) * 0.55;
      for (let i = Math.max(0, Math.floor(t0 * SR)); i < Math.min(N, (t1 + release) * SR); i++) {
        const t = i / SR - t0;
        const env = Math.min(1, t / attack) * Math.min(1, Math.max(0, (t1 + release - t0 - t) / release));
        let s = 0;
        for (let h = 1; h <= 4; h++) s += (Math.sin(2 * Math.PI * f0 * h * 1.0015 * t + v) + Math.sin(2 * Math.PI * f0 * h * 0.9985 * t)) / (h * h * 1.6);
        add(i, s * env * amp, pan);
      }
    });
  };
  const pluck = (t0, n, amp, pan, decay = 6) => {
    const f0 = midi(n);
    for (let i = Math.max(0, Math.floor(t0 * SR)); i < Math.min(N, (t0 + 1.2) * SR); i++) {
      const t = i / SR - t0;
      const e = Math.exp(-t * decay) * Math.min(1, t * 400);
      add(i, (Math.sin(2 * Math.PI * f0 * t) + 0.35 * Math.sin(4 * Math.PI * f0 * t) + 0.1 * Math.sin(6 * Math.PI * f0 * t)) * e * amp, pan);
    }
  };
  const bell = (t0, n, amp, pan = 0.2) => {
    const f0 = midi(n);
    for (let i = Math.max(0, Math.floor(t0 * SR)); i < Math.min(N, (t0 + 3) * SR); i++) {
      const t = i / SR - t0;
      const s = [1, 2.76, 5.4].reduce((a, r, j) => a + Math.sin(2 * Math.PI * f0 * r * t) * Math.exp(-t * (2 + j * 2.2)) / (j + 1), 0);
      add(i, s * amp * Math.min(1, t * 300), pan);
    }
  };
  /** soft mallet/kick thump for the factory groove */
  const thump = (t0, amp) => {
    for (let i = Math.max(0, Math.floor(t0 * SR)); i < Math.min(N, (t0 + 0.35) * SR); i++) {
      const t = i / SR - t0;
      const f = 55 + 70 * Math.exp(-t * 30);
      add(i, Math.sin(2 * Math.PI * f * t) * Math.exp(-t * 11) * amp, 0);
    }
  };

  const Am9 = [33, 45, 52, 55, 59, 60];
  const Fmaj9 = [41, 53, 57, 60, 64, 67];
  const Cmaj9 = [36, 48, 55, 59, 62, 64];
  const Gadd9 = [43, 55, 57, 59, 62];
  const Esus = [40, 52, 57, 59, 64];
  const Dm9 = [38, 50, 53, 57, 60, 64];
  const AmHi = [45, 57, 64, 71, 72];

  // ── S24 the swarm: from the shell's A minor into open F; fluttering plucks for the moths; a warm candle chord;
  //    a speeding arpeggio for the thousands of years; a wide swell as the swarm fills the sky ──
  pad(0.0, rel(286.3), Am9, 0.024, 0.4);
  [284.3, 284.55, 284.8, 285.05, 285.3].forEach((g, k) => pluck(rel(g), [69, 72, 76, 79, 81][k], 0.016, (k - 2) * 0.3, 6));
  pad(rel(286.3), rel(290.1), Fmaj9, 0.026, 0.8);
  for (let t = rel(286.5), k = 0; t < rel(290.0); t += 0.25, k++) pluck(t, [77, 81, 84, 81][k % 4], 0.008, k % 2 ? 0.5 : -0.5, 9);
  pad(rel(290.1), rel(292.9), Cmaj9, 0.028, 0.5);
  for (let t = rel(290.2), k = 0; t < rel(292.8); t += 0.125, k++) pluck(t, [84, 88, 91, 88][k % 4], 0.006, Math.sin(k) * 0.7, 12); // wings
  bell(rel(292.0), 84, 0.014, 0);
  pad(rel(292.9), rel(294.8), Gadd9, 0.024, 0.3);
  for (let k = 0; k < 24; k++) {
    const t = rel(292.95) + 1.75 * Math.pow(k / 24, 1 / 1.6);
    pluck(t, 67 + ((k * 5) % 19), 0.009, ((k % 5) - 2) * 0.3, 11);
  }
  pad(rel(294.8), rel(298.6), [41, 53, 57, 60, 64, 67, 72], 0.032, 1.2);
  bell(rel(295.55), 88, 0.012, 0.4); bell(rel(297.1), 91, 0.012, -0.4); bell(rel(298.0), 96, 0.01, 0);

  // ── S25 powered for good: warm C, a bright lift on "powered", then a thin suspension for "but from far away" ──
  pad(rel(298.6), rel(300.6), Cmaj9, 0.03, 0.3);
  bell(rel(299.8), 84, 0.016, 0.3); bell(rel(299.95), 88, 0.012, -0.3);
  pad(rel(300.6), rel(301.6), [41, 53, 57, 60, 64, 69], 0.03, 0.3);
  pad(rel(301.6), rel(303.5), [36, 48, 55, 60, 64, 67, 72], 0.034, 0.2);
  [301.65, 301.8, 301.95, 302.1].forEach((g, k) => pluck(rel(g), [72, 76, 79, 84][k], 0.018, (k - 1.5) * 0.3, 5));
  bell(rel(302.4), 96, 0.014, 0);
  pad(rel(303.5), rel(305.4), Esus, 0.02, 0.4, 1.0);
  [303.7, 304.25, 304.6].forEach((g, k) => pluck(rel(g), [76, 71, 64][k], 0.014, 0.4 - k * 0.4, 4));

  // ── S26 too dim: cold, sparse, high; a strange tritone bell; falling plucks as it dims ──
  pad(rel(305.4), rel(309.0), AmHi, 0.016, 0.8);
  bell(rel(307.5), 81, 0.012, 0.4); bell(rel(307.55), 75, 0.012, -0.4);
  pad(rel(309.0), rel(311.4), [38, 50, 57, 64, 69], 0.018, 0.6);
  for (let k = 0; k < 6; k++) pluck(rel(309.5) + k * 0.28, [88, 86, 84, 81, 79, 76][k], 0.008, k % 2 ? 0.5 : -0.5, 8);
  pad(rel(311.4), rel(314.6), [33, 45, 52, 57, 60], 0.018, 0.6);
  [312.2, 312.8, 313.4, 313.98].forEach((g, k) => pluck(rel(g), [72, 69, 67, 64][k], 0.014, 0, 5));

  // ── S27 heat: a low warm pad, a rising run to "scorching" and a let-down, a settled chord for room
  //    temperature, then a slow climb that blooms on "10 micrometers" (holds into Part 9) ──
  pad(rel(314.6), rel(319.2), Dm9, 0.024, 0.8);
  for (let k = 0; k < 4; k++) pluck(rel(315.65) + k * 0.2, [62, 65, 69, 72][k], 0.012, -0.3, 6);
  for (let k = 0; k < 10; k++) pluck(rel(319.4) + k * 0.06, 60 + k * 3, 0.01, 0.3, 10);
  pad(rel(319.2), rel(320.5), [40, 52, 58, 62, 65], 0.022, 0.2, 0.6);
  for (let k = 0; k < 6; k++) pluck(rel(320.5) + k * 0.08, 86 - k * 4, 0.01, -0.3, 9);
  pad(rel(320.5), rel(323.9), [41, 53, 57, 60, 64], 0.026, 0.4);
  bell(rel(321.4), 81, 0.012, 0.3);
  pad(rel(323.9), rel(326.5), [38, 50, 57, 60, 65, 69], 0.026, 0.8);
  pad(rel(326.5), rel(328.6), [43, 55, 59, 62, 67, 71], 0.028, 0.6);
  pad(rel(328.6), rel(330.0), [36, 48, 55, 59, 64, 67, 72], 0.036, 0.15, 1.6);
  bell(rel(328.7), 88, 0.02, 0.2); bell(rel(328.76), 93, 0.014, -0.3); bell(rel(329.0), 96, 0.01, 0);

  // sub root
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const root = t < rel(286.3) ? 21 : t < rel(290.1) ? 29 : t < rel(292.9) ? 24 : t < rel(294.8) ? 31 : t < rel(298.6) ? 29 : t < rel(300.6) ? 24 : t < rel(301.6) ? 29 : t < rel(303.5) ? 24 : t < rel(305.4) ? 28 : t < rel(309.0) ? 21 : t < rel(311.4) ? 26 : t < rel(314.6) ? 21 : t < rel(319.2) ? 26 : t < rel(320.5) ? 28 : t < rel(323.9) ? 29 : t < rel(326.5) ? 26 : t < rel(328.6) ? 31 : 24;
    add(i, Math.sin(2 * Math.PI * midi(root) * t) * 0.02 * Math.min(1, t / 1.5), 0);
  }
  const master = (t) => Math.min(1, t / 0.4) * Math.min(1, (DUR - t) / 1.2);
  for (let i = 0; i < N; i++) { const m = master(i / SR); L[i] *= m; R[i] *= m; }
  writeWav("music-p8.wav", [L, R]);
}

music();

// moth wings: soft band-passed noise flaps at ~14 Hz, fading in and out (~1.4 s)
sfx("sfx-flutter.wav", 1.4, (o, N) => {
  const r = mulberry32(301), bp = biquad("bp", 900, 0.9), lp = biquad("lp", 2400, 0.7);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const beat = Math.pow(Math.max(0, Math.sin(2 * Math.PI * 14 * t)), 3);
    const env = Math.sin(Math.min(1, t / 1.4) * Math.PI);
    o[i] = run(lp, run(bp, r() * 2 - 1)) * beat * env * 1.6;
  }
});
