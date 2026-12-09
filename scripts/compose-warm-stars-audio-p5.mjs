// Composes the original audio for Warm Stars Part 5, entirely in code (no samples, no licensing):
//   public/warm-stars/audio/music-p5.wav   "Ranked" bed (stereo, 48 kHz), t = 0 at global 156.92 s
//   public/warm-stars/audio/sfx-{wind,flap,stamp,lever,riser}.wav
// Deterministic: seeded PRNG, so every run writes identical files.
// Usage: node scripts/compose-warm-stars-audio-p5.mjs
import { SR, mulberry32, midi, biquad, run, sweep, writeWav, sfx } from "./audio-lib.mjs";

const T0 = 156.92;
const rel = (globalSec) => globalSec - T0;

function music() {
  const DUR = 43.0, N = Math.round(DUR * SR);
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
    for (let i = Math.floor(t0 * SR); i < Math.min(N, (t0 + 1.2) * SR); i++) {
      const t = i / SR - t0;
      const e = Math.exp(-t * decay) * Math.min(1, t * 400);
      add(i, (Math.sin(2 * Math.PI * f0 * t) + 0.35 * Math.sin(4 * Math.PI * f0 * t) + 0.1 * Math.sin(6 * Math.PI * f0 * t)) * e * amp, pan);
    }
  };
  const bell = (t0, n, amp, pan = 0.2) => {
    const f0 = midi(n);
    for (let i = Math.floor(t0 * SR); i < Math.min(N, (t0 + 3) * SR); i++) {
      const t = i / SR - t0;
      const s = [1, 2.76, 5.4].reduce((a, r, j) => a + Math.sin(2 * Math.PI * f0 * r * t) * Math.exp(-t * (2 + j * 2.2)) / (j + 1), 0);
      add(i, s * amp * Math.min(1, t * 300), pan);
    }
  };
  /** brassy chord stab: detuned saws through a closing low-pass */
  const stab = (t0, notes, amp, len = 1.4) => {
    notes.forEach((n, v) => {
      const f0 = midi(n), pan = ((v % 3) - 1) * 0.4;
      const lp = sweep("lp", 0.9, (t) => 400 + 3200 * Math.exp(-t * 3));
      for (let i = Math.floor(t0 * SR); i < Math.min(N, (t0 + len) * SR); i++) {
        const t = i / SR - t0;
        const saw = ((f0 * t) % 1) * 2 - 1 + (((f0 * 1.004 * t) % 1) * 2 - 1);
        const e = Math.min(1, t * 60) * Math.exp(-t * 1.6) * Math.min(1, (len - t) * 4);
        add(i, lp(saw, i - Math.floor(t0 * SR)) * e * amp, pan);
      }
    });
  };
  const timp = (t0, n, amp) => {
    const f0 = midi(n);
    for (let i = Math.floor(t0 * SR); i < Math.min(N, (t0 + 2.2) * SR); i++) {
      const t = i / SR - t0;
      add(i, Math.sin(2 * Math.PI * f0 * (1 + 0.15 * Math.exp(-t * 10)) * t) * Math.exp(-t * 2.2) * Math.min(1, t * 500) * amp, 0);
    }
  };

  const Am9 = [45, 52, 59, 60, 64, 67];
  const Fmaj9 = [41, 52, 55, 57, 60, 64];
  const Dm9 = [38, 50, 53, 57, 60, 64];
  const E7sus = [40, 52, 57, 59, 62, 64];
  const Cadd9 = [36, 48, 55, 62, 64, 67];
  const Ebadd9 = [39, 51, 58, 65, 67, 70];
  const Abmaj9 = [44, 56, 60, 63, 67, 70];
  const Dadd9 = [38, 50, 57, 62, 64, 66, 69];
  const Bm9 = [35, 47, 54, 61, 62, 66];
  const Gmaj9 = [43, 50, 57, 59, 62, 66];

  // ── S13 snowy 1964: cold pad + a music-box line; ticking under the board flips; bright stab on "energy" ──
  pad(0, rel(162.8), Am9, 0.03, 0.6);
  [[157.44, 76], [157.9, 79], [158.4, 84], [159.11, 83], [159.6, 79], [160.47, 76], [161.11, 77], [161.6, 76], [161.83, 72]].forEach(([g, n], k) => bell(rel(g), n, 0.018, (k % 2) * 0.6 - 0.3));
  pad(rel(162.8), rel(164.7), Fmaj9, 0.03, 0.4);
  pad(rel(164.7), rel(168.2), Dm9, 0.026, 0.3, 0.4);
  for (let t = rel(164.72), k = 0; t < rel(168.1); t += 0.19, k++) pluck(t, [64, 69, 72, 69][k % 4] + (t > rel(167.0) ? 2 : 0), 0.022, k % 2 ? 0.4 : -0.4, 12);
  pad(rel(168.2), rel(169.8), E7sus, 0.026, 0.15, 0.3);
  stab(rel(168.72), [57, 61, 64, 69], 0.03, 1.4);
  bell(rel(168.78), 81, 0.025, 0);
  bell(rel(168.92), 88, 0.018, 0.3);

  // ── S14 the podium: one chord per type, each a step up and bigger; a riser to the galaxy; big hit on "enormous" ──
  stab(rel(170.08), Cadd9.slice(1), 0.026, 1.8);
  timp(rel(170.1), 36, 0.05);
  pad(rel(170.1), rel(173.8), Cadd9, 0.026, 0.3);
  stab(rel(173.84), Ebadd9.slice(1), 0.032, 1.8);
  timp(rel(173.86), 39, 0.06);
  pad(rel(173.86), rel(177.28), Ebadd9, 0.03, 0.3);
  stab(rel(177.28), Abmaj9.slice(1), 0.038, 2.2);
  timp(rel(177.3), 44, 0.07);
  pad(rel(177.3), rel(181.6), Abmaj9, 0.034, 0.3);
  for (let i = 0; i < 16; i++) bell(rel(178.3) + i * 0.12, [72, 75, 79, 82, 84, 87][i % 6] + (i >= 10 ? 12 : 0), 0.011, (i % 3) * 0.4 - 0.4);
  pad(rel(181.6), rel(183.5), [32, 44, 51, 56, 60, 63, 67], 0.04, 0.2, 0.8);
  timp(rel(182.56), 32, 0.09);

  // ── S15 the Sun: a wide warm swell, a pouring shimmer; Earth's catch = one small pluck; open into space ──
  pad(rel(183.88), rel(188.3), Dadd9, 0.04, 0.9);
  for (let t = rel(184.5), k = 0; t < rel(188.2); t += 0.11, k++) bell(t, [74, 76, 78, 81, 83, 86][(k * 5) % 6] + (k % 7 === 0 ? 12 : 0), 0.008, ((k % 5) - 2) * 0.3);
  pad(rel(188.3), rel(191.7), [47, 59, 66], 0.022, 0.6);
  pluck(rel(188.83), 86, 0.03, 0.4, 5);
  pluck(rel(190.62), 83, 0.026, 0.4, 5);
  pad(rel(191.7), rel(194.0), Gmaj9, 0.032, 0.8);
  pad(rel(194.0), rel(196.6), Bm9, 0.03, 0.5, 1.4);
  for (let i = 0; i < 10; i++) bell(rel(194.83) + i * 0.16, 90 - (i % 3) * 5, 0.009 * (1 - i / 12), i % 2 ? 0.7 : -0.7);

  // ── S16 "Wasteful.": two deflating notes, a hush ──
  pluck(rel(197.97), 67, 0.034, -0.1, 3.5);
  pluck(rel(198.25), 62, 0.03, 0.1, 2.5);
  pad(rel(197.4), rel(198.6), [43, 55, 62], 0.016, 0.4, 1.2);

  // sub root
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const root = t < rel(162.8) ? 33 : t < rel(164.7) ? 29 : t < rel(168.2) ? 26 : t < rel(170.08) ? 28 : t < rel(173.84) ? 24 : t < rel(177.28) ? 27 : t < rel(181.6) ? 32 : t < rel(183.88) ? 32 : t < rel(188.3) ? 26 : t < rel(191.7) ? 35 : t < rel(194.0) ? 31 : 35;
    add(i, Math.sin(2 * Math.PI * midi(root) * t) * 0.022 * Math.min(1, t / 1.5), 0);
  }
  const master = (t) => Math.min(1, t / 0.4) * Math.min(1, (DUR - t) / 1.4);
  for (let i = 0; i < N; i++) { const m = master(i / SR); L[i] *= m; R[i] *= m; }
  writeWav("music-p5.wav", [L, R]);
}

music();

// snowy wind: slow band-passed noise gusts (~5 s)
sfx("sfx-wind.wav", 5.2, (o, N) => {
  const r = mulberry32(81);
  const bp = sweep("bp", 0.7, (t) => 500 + 380 * Math.sin(t * 1.3) + 200 * Math.sin(t * 3.1));
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const gust = 0.55 + 0.45 * Math.sin(t * 1.7 + 0.6) * Math.sin(t * 0.9);
    o[i] = bp(r() * 2 - 1, i) * gust * Math.min(1, t / 0.8) * Math.min(1, (5.2 - t) / 1.2);
  }
});
// split-flap clatter: a burst of tiny plastic clicks, thinning out (~0.5 s)
sfx("sfx-flap.wav", 0.6, (o, N) => {
  const r = mulberry32(83), hp = biquad("hp", 2200, 0.8), bp = biquad("bp", 1400, 1.5);
  const clicks = [];
  for (let k = 0, t = 0; k < 26; k++) { t += 0.006 + r() * 0.02 * (1 + k / 10); clicks.push(t); }
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    let v = 0;
    for (const c of clicks) if (t >= c && t < c + 0.012) v += Math.exp(-(t - c) * 600) * (r() * 2 - 1);
    o[i] = run(hp, v) * 0.8 + run(bp, v) * 0.6;
  }
});
// rubber stamp: a dull thud + slap
sfx("sfx-stamp.wav", 0.4, (o, N) => {
  const r = mulberry32(87), lp = biquad("lp", 380, 0.9), bp = biquad("bp", 1800, 1.1);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    o[i] = run(lp, r() * 2 - 1) * Math.exp(-t * 26) * 1.4 + run(bp, r() * 2 - 1) * Math.exp(-t * 90) * 0.7 + Math.sin(2 * Math.PI * 95 * t) * Math.exp(-t * 18) * 0.6;
  }
});
// big lever: ratchet clicks then a heavy metal clunk
sfx("sfx-lever.wav", 0.8, (o, N) => {
  const r = mulberry32(89), bp = biquad("bp", 3000, 2.5), lp = biquad("lp", 600, 0.9);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    let v = 0;
    for (let k = 0; k < 5; k++) { const c = 0.02 + k * 0.03; if (t >= c && t < c + 0.01) v += Math.exp(-(t - c) * 500) * (r() * 2 - 1); }
    const clunkT = t - 0.18;
    const clunk = clunkT > 0 ? (run(lp, r() * 2 - 1) * 1.2 + Math.sin(2 * Math.PI * 140 * clunkT) * 0.8 + Math.sin(2 * Math.PI * 377 * clunkT) * 0.25) * Math.exp(-clunkT * 14) : 0;
    o[i] = run(bp, v) * 0.7 + clunk;
  }
});
// riser: filtered noise + a rising tone (~1.6 s)
sfx("sfx-riser.wav", 1.7, (o, N) => {
  const r = mulberry32(91);
  const bp = sweep("bp", 1.2, (t) => 300 * Math.pow(14, t / 1.6));
  let ph = 0;
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    ph += (2 * Math.PI * (110 * Math.pow(6, t / 1.6))) / SR;
    const e = Math.pow(Math.min(1, t / 1.5), 2) * Math.min(1, (1.7 - t) * 10);
    o[i] = (bp(r() * 2 - 1, i) * 0.8 + Math.sin(ph) * 0.18) * e;
  }
});
