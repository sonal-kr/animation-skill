// Composes the original audio for Warm Stars Part 7, entirely in code (no samples, no licensing):
//   public/warm-stars/audio/music-p7.wav   "Forge" bed (stereo, 48 kHz), t = 0 at global 240.52 s
//   public/warm-stars/audio/sfx-{clang,buzzer,tink,shatter,rail}.wav
// Deterministic: seeded PRNG, so every run writes identical files.
// Usage: node scripts/compose-warm-stars-audio-p7.mjs
import { SR, mulberry32, midi, biquad, run, sweep, writeWav, sfx } from "./audio-lib.mjs";

const T0 = 240.52;
const rel = (g) => g - T0;

function music() {
  const DUR = 43.6, N = Math.round(DUR * SR);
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
  const Fmaj7 = [41, 53, 57, 60, 64];
  const Dm9 = [38, 50, 53, 57, 60, 64];
  const Esus = [40, 52, 57, 59, 64];
  const Cmaj9 = [36, 48, 55, 59, 62, 64];
  const Bdim = [35, 47, 53, 56, 62];
  const Ebm = [39, 51, 54, 58, 61];

  // ── S20 survey: wide A minor pad, scanning bells on each hop, a gold lock chord, a "crack" for the plan ──
  pad(0.0, rel(244.8), Am9, 0.028, 0.6);
  [242.2, 243.65].forEach((g, k) => { bell(rel(g), [76, 74][k], 0.012, k ? -0.4 : 0.4); });
  pad(rel(244.8), rel(249.0), Fmaj7, 0.028, 0.5);
  bell(rel(245.1), 84, 0.018, 0);
  [245.67, 246.15, 247.26].forEach((g, k) => pluck(rel(g), [72, 76, 79][k], 0.024, (k - 1) * 0.5, 5));
  pad(rel(249.0), rel(250.7), Dm9, 0.026, 0.3);
  pluck(rel(249.75), 45, 0.05, 0, 3);
  for (let k = 0; k < 6; k++) pluck(rel(249.8) + k * 0.05, 81 - k * 2, 0.014, k % 2 ? 0.6 : -0.6, 7);

  // ── S21 "The whole planet?" — a hanging question, then a deadpan answer ──
  pad(rel(250.7), rel(252.4), Esus, 0.024, 0.3);
  pluck(rel(250.8), 76, 0.022, 0.3, 4); pluck(rel(251.45), 81, 0.022, 0.3, 4);
  pluck(rel(252.5), 69, 0.024, -0.3, 4); pluck(rel(253.35), 64, 0.026, -0.3, 3);

  // ── S22 the factory groove: thumps + ostinato, doubling in density, riser to the trillion ──
  pad(rel(254.3), rel(260.4), Am9, 0.022, 0.8);
  const beat = 0.5;
  for (let t = rel(254.6); t < rel(265.0); t += beat) thump(t, 0.05);
  const ost = [57, 64, 60, 64, 57, 64, 62, 64];
  let j = 0;
  for (let t = rel(254.6); t < rel(260.4); t += beat / 2, j++) pluck(t, ost[j % 8] + 12, 0.012, j % 2 ? 0.45 : -0.45, 9);
  bell(rel(256.4), 88, 0.012, 0.4); bell(rel(259.1), 91, 0.012, -0.4);
  pad(rel(260.4), rel(263.3), Cmaj9, 0.026, 0.4);
  for (let t = rel(260.4); t < rel(263.3); t += beat / 4, j++) pluck(t, ost[j % 8] + 12, 0.011, j % 2 ? 0.5 : -0.5, 10);
  pad(rel(263.3), rel(265.0), Fmaj7, 0.024, 0.3);
  bell(rel(264.2), 84, 0.016, 0);
  // the 40 doublings: notes rising faster and faster
  const k0 = rel(265.1), k1 = rel(266.99);
  for (let k = 0; k < 40; k++) {
    const t = k0 + (k1 - k0) * Math.pow(k / 40, 1 / 1.7);
    pluck(t, 57 + Math.min(36, Math.floor(k * 0.9)), 0.012, ((k % 5) - 2) * 0.3, 12);
  }
  pad(rel(265.0), rel(267.4), [45, 52, 57, 59, 64, 71], 0.03, 1.4);
  pad(rel(267.4), rel(269.0), [41, 53, 60, 64, 67, 72, 76], 0.036, 0.25, 1.4); // "over a trillion"
  bell(rel(268.0), 88, 0.02, 0.2); bell(rel(268.05), 93, 0.014, -0.3);

  // ── S23 the solid shell: ominous low pad, a buzzer-dip on "bad idea", ticking tension during the drift ──
  pad(rel(269.0), rel(273.9), Dm9.map((n) => n - 2), 0.024, 1.0);
  pad(rel(273.9), rel(275.2), Bdim, 0.026, 0.2, 0.6);
  pad(rel(275.2), rel(278.2), Ebm, 0.022, 0.6);
  bell(rel(278.95), 96, 0.016, 0.5);
  pad(rel(278.4), rel(281.9), [34, 46, 53, 58, 61], 0.026, 1.0);
  for (let t = rel(279.6), k = 0; t < rel(281.95); k++) {
    pluck(t, k % 2 ? 70 : 69, 0.012, 0, 10);
    t += Math.max(0.12, 0.42 - k * 0.03);
  }
  pad(rel(282.4), rel(283.6), [33, 45, 52, 57, 60], 0.03, 0.05, 1.4);
  for (let k = 0; k < 8; k++) bell(rel(282.55) + k * 0.07, 96 - k * 3, 0.01, k % 2 ? 0.6 : -0.6);

  // sub root
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const root = t < rel(244.8) ? 21 : t < rel(249.0) ? 29 : t < rel(250.7) ? 26 : t < rel(252.4) ? 28 : t < rel(260.4) ? 21 : t < rel(263.3) ? 24 : t < rel(265.0) ? 29 : t < rel(267.4) ? 21 : t < rel(269.0) ? 29 : t < rel(273.9) ? 24 : t < rel(275.2) ? 23 : t < rel(278.4) ? 27 : t < rel(282.4) ? 22 : 21;
    add(i, Math.sin(2 * Math.PI * midi(root) * t) * 0.022 * Math.min(1, t / 1.5), 0);
  }
  const master = (t) => Math.min(1, t / 0.4) * Math.min(1, (DUR - t) / 1.2);
  for (let i = 0; i < N; i++) { const m = master(i / SR); L[i] *= m; R[i] *= m; }
  writeWav("music-p7.wav", [L, R]);
}

music();

// metal clang: inharmonic partials, slow decay (~2 s)
sfx("sfx-clang.wav", 2.0, (o, N) => {
  const parts = [[180, 1], [412, 0.7], [693, 0.5], [1011, 0.35], [1530, 0.22]];
  const r = mulberry32(201), hp = biquad("hp", 1500, 0.7);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    let s = 0;
    parts.forEach(([f, a], k) => { s += Math.sin(2 * Math.PI * f * t) * a * Math.exp(-t * (2.2 + k * 0.8)); });
    o[i] = (s + run(hp, r() * 2 - 1) * Math.exp(-t * 40) * 0.8) * Math.min(1, t * 2000);
  }
});
// buzzer: two detuned square-ish tones, short (~0.55 s)
sfx("sfx-buzzer.wav", 0.55, (o, N) => {
  const lp = biquad("lp", 1800, 0.7);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const sq = (f) => Math.tanh(4 * Math.sin(2 * Math.PI * f * t));
    o[i] = run(lp, (sq(110) + sq(116.5)) * 0.5) * Math.min(1, t * 80) * Math.min(1, (0.55 - t) * 12);
  }
});
// tiny tink of a pebble on metal (~0.6 s)
sfx("sfx-tink.wav", 0.6, (o, N) => {
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    o[i] = (Math.sin(2 * Math.PI * 3150 * t) + 0.6 * Math.sin(2 * Math.PI * 4920 * t) + 0.3 * Math.sin(2 * Math.PI * 7310 * t)) * Math.exp(-t * 14) * Math.min(1, t * 4000);
  }
});
// shatter: noise burst through a falling band-pass + scattered glassy pings (~1.8 s)
sfx("sfx-shatter.wav", 1.8, (o, N) => {
  const r = mulberry32(203), bp = sweep("bp", 1.2, (t) => 5200 - 3400 * Math.min(1, t / 0.8));
  const pings = Array.from({ length: 18 }, () => ({ t: r() * 1.1, f: 2400 + r() * 5000 }));
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    let s = bp(r() * 2 - 1, i) * Math.exp(-t * 5) * 1.4;
    for (const p of pings) if (t > p.t) s += Math.sin(2 * Math.PI * p.f * (t - p.t)) * Math.exp(-(t - p.t) * 18) * 0.25;
    o[i] = s * Math.min(1, t * 3000);
  }
});
// launch rail zap: a rising electric whine + click (~0.5 s)
sfx("sfx-rail.wav", 0.5, (o, N) => {
  const r = mulberry32(205);
  let ph = 0;
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    ph += (2 * Math.PI * (300 + 2600 * Math.pow(t / 0.5, 1.5))) / SR;
    o[i] = (Math.sin(ph) * 0.5 + (r() * 2 - 1) * 0.12) * Math.min(1, t * 200) * Math.exp(-Math.max(0, t - 0.3) * 18);
  }
});
