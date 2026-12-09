// Composes the original audio for Warm Stars Part 9, entirely in code (no samples, no licensing):
//   public/warm-stars/audio/music-p9.wav   "Fever" bed (stereo, 48 kHz), t = 0 at global 329.90 s
//   public/warm-stars/audio/sfx-beep.wav    a thermal camera's soft fever alarm (three two-tone beeps)
// Deterministic: seeded PRNG, so every run writes identical files.
// Usage: node scripts/compose-warm-stars-audio-p9.mjs
import { SR, midi, writeWav, sfx } from "./audio-lib.mjs";

const T0 = 329.9;
const rel = (g) => g - T0;

function music() {
  const DUR = 41.0, N = Math.round(DUR * SR);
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
  /** soft low thump (the fever's pulse) */
  const thump = (t0, amp) => {
    for (let i = Math.max(0, Math.floor(t0 * SR)); i < Math.min(N, (t0 + 0.4) * SR); i++) {
      const t = i / SR - t0;
      const f = 50 + 60 * Math.exp(-t * 28);
      add(i, Math.sin(2 * Math.PI * f * t) * Math.exp(-t * 9) * amp, 0);
    }
  };
  /** a retro square-ish synth blip (odd harmonics) for the 1980s */
  const blip = (t0, n, amp, pan, len = 0.16) => {
    const f0 = midi(n);
    for (let i = Math.max(0, Math.floor(t0 * SR)); i < Math.min(N, (t0 + len + 0.05) * SR); i++) {
      const t = i / SR - t0;
      const e = Math.min(1, t * 600) * Math.exp(-t * 9) * Math.min(1, Math.max(0, (len + 0.05 - t) / 0.05));
      const s = [1, 3, 5, 7].reduce((a, h) => a + Math.sin(2 * Math.PI * f0 * h * t) / h, 0);
      add(i, s * e * amp, pan);
    }
  };

  const Cmaj9 = [36, 48, 55, 59, 62, 64, 67];
  const Fmaj9 = [41, 53, 57, 60, 64, 67];
  const Cmaj7 = [36, 48, 55, 59, 64];
  const Fmaj7 = [41, 53, 57, 60, 64];
  const Aadd9 = [45, 57, 61, 64, 71];
  const Dm9 = [38, 50, 53, 57, 60, 64];
  const Gm9 = [43, 55, 58, 62, 65, 69];
  const A7sus = [45, 57, 62, 64, 67];
  const Am9 = [33, 45, 52, 55, 59, 60];

  // ── S27 tail: Part 8's bloom chord, a little hop for "the fun part", lavender bells for "you", a near-unison
  //    pair for "almost exactly" ──
  pad(0.0, rel(331.95), Cmaj9, 0.03, 0.3);
  [330.5, 330.82, 331.0, 331.32].forEach((g, k) => pluck(rel(g), [72, 76, 79, 84][k], 0.014, (k - 1.5) * 0.3, 7));
  pad(rel(331.95), rel(335.6), Fmaj9, 0.028, 0.6);
  bell(rel(332.05), 84, 0.016, -0.3);
  bell(rel(333.0), 88, 0.013, -0.4); bell(rel(333.05), 88.25, 0.013, 0.4);
  bell(rel(334.92), 91, 0.012, 0);

  // ── S28 her laugh line: light C, a bouncy pluck pattern, a rising question on "like me?";
  //    then a warm pluck each for you · dog · coffee ──
  pad(rel(335.6), rel(340.0), Cmaj7, 0.024, 0.4);
  for (let t = rel(335.9), k = 0; t < rel(338.9); t += 0.25, k++) pluck(t, [72, 76, 79, 76][k % 4], 0.007, k % 2 ? 0.4 : -0.4, 9);
  [339.1, 339.3, 339.55].forEach((g, k) => pluck(rel(g), [76, 79, 83][k], 0.014, 0.2, 5));
  pad(rel(340.0), rel(343.75), Fmaj7, 0.026, 0.4, 0.8);
  pluck(rel(340.5), 72, 0.018, -0.3, 4); pluck(rel(341.46), 76, 0.018, 0.3, 4); pluck(rel(343.46), 79, 0.018, 0, 4);
  bell(rel(343.5), 84, 0.012, 0);

  // ── S29 the glittering machine: a shimmering high arpeggio that thins out on "wouldn't"; a low warm pad for the
  //    infrared view; the fever's pulse; falling plucks for "too dim", a rising run for "warm glow" ──
  pad(rel(344.2), rel(347.6), Aadd9, 0.02, 0.5, 1.0);
  for (let t = rel(344.45), k = 0; t < rel(348.7); t += 0.083, k++) {
    const fade = t < rel(347.56) ? 1 : Math.max(0, 1 - (t - rel(347.56)) / 1.1);
    pluck(t, [88, 92, 95, 100, 95, 92][k % 6], 0.0055 * fade, Math.sin(k * 1.7) * 0.8, 13);
  }
  pad(rel(347.6), rel(350.1), Dm9, 0.024, 0.9);
  pad(rel(350.1), rel(353.1), [38, 50, 57, 62, 65], 0.024, 0.4);
  [350.6, 351.16, 351.7, 352.12, 352.6].forEach((g) => thump(rel(g), 0.06));
  bell(rel(352.14), 81, 0.012, 0.4); bell(rel(352.18), 75, 0.012, -0.4);
  pad(rel(353.1), rel(355.7), Gm9, 0.022, 0.5);
  [355.08, 355.26, 355.44].forEach((g, k) => pluck(rel(g), [79, 76, 72][k], 0.013, 0, 5));
  pad(rel(355.7), rel(358.5), A7sus, 0.026, 0.4);
  for (let k = 0; k < 6; k++) pluck(rel(356.2) + k * 0.17, [64, 67, 69, 72, 76, 79][k], 0.011, (k - 2.5) * 0.2, 6);

  // ── S30 the fingerprint and the hunt: a walking low pluck line under A minor, a bell on "fingerprint";
  //    then 1980s: a retro square arpeggio that climbs, blooming on "mapped the infrared sky" ──
  pad(rel(358.5), rel(363.2), Am9, 0.022, 0.6);
  bell(rel(359.35), 81, 0.014, 0.3);
  for (let t = rel(360.4), k = 0; t < rel(363.1); t += 0.32, k++) pluck(t, [45, 48, 50, 52, 50, 48, 47, 45, 43][k % 9], 0.02, 0, 5);
  const prog = [
    { t0: 363.3, t1: 364.85, root: 57, ch: [45, 57, 60, 64] },
    { t0: 364.85, t1: 366.45, root: 53, ch: [41, 53, 57, 60] },
    { t0: 366.45, t1: 367.5, root: 55, ch: [43, 55, 59, 62] },
  ];
  prog.forEach((p) => {
    pad(rel(p.t0), rel(p.t1), p.ch, 0.02, 0.2, 0.6);
    const arp = [0, 3, 7, 12, 7, 3].map((d) => p.root + 12 + d);
    for (let t = rel(p.t0), k = 0; t < rel(p.t1); t += 0.125, k++) blip(t, arp[k % arp.length] + (p.root === 57 ? 0 : 0), 0.006, k % 2 ? 0.35 : -0.35, 0.1);
  });
  pad(rel(367.5), rel(369.7), [36, 48, 55, 59, 62, 64, 67, 72], 0.034, 0.15, 1.4);
  for (let t = rel(367.5), k = 0; t < rel(369.6); t += 0.125, k++) blip(t, [72, 76, 79, 84, 79, 76][k % 6], 0.0055, k % 2 ? 0.4 : -0.4, 0.1);
  bell(rel(367.55), 88, 0.018, 0.2); bell(rel(368.8), 91, 0.012, -0.3);

  // sub root
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const root = t < rel(331.95) ? 24 : t < rel(335.6) ? 29 : t < rel(340.0) ? 24 : t < rel(343.75) ? 29 : t < rel(347.6) ? 33 : t < rel(353.1) ? 26 : t < rel(355.7) ? 31 : t < rel(358.5) ? 33 : t < rel(364.85) ? 33 : t < rel(366.45) ? 29 : t < rel(367.5) ? 31 : 24;
    add(i, Math.sin(2 * Math.PI * midi(root) * t) * 0.02 * Math.min(1, t / 1.5), 0);
  }
  const master = (t) => Math.min(1, t / 0.4) * Math.min(1, (DUR - t) / 1.2);
  for (let i = 0; i < N; i++) { const m = master(i / SR); L[i] *= m; R[i] *= m; }
  writeWav("music-p9.wav", [L, R]);
}

music();

// three soft two-tone beeps (a thermal camera's fever alarm), ~0.75 s
sfx("sfx-beep.wav", 0.8, (o, N) => {
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const k = Math.floor(t / 0.24);
    const u = t - k * 0.24;
    if (k > 2 || u > 0.13) continue;
    const f = k % 2 ? 1760 : 2350;
    const e = Math.min(1, u / 0.006) * Math.min(1, (0.13 - u) / 0.02);
    o[i] = (Math.sin(2 * Math.PI * f * t) + 0.18 * Math.sin(6 * Math.PI * f * t)) * e * 0.5;
  }
});
