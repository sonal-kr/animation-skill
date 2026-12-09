// Composes the original audio for Warm Stars Part 11, entirely in code (no samples, no licensing):
//   public/warm-stars/audio/music-p11.wav   "Forge" bed (stereo, 48 kHz), t = 0 at global 416.75 s
//   public/warm-stars/audio/sfx-deflate.wav a sagging, falling "wah" (her hopes going down)
//   public/warm-stars/audio/sfx-puff.wav    a soft papery puff of dust
//   public/warm-stars/audio/sfx-pour.wav    a molten pour: low bubbling hiss (~1.4 s)
//   public/warm-stars/audio/sfx-sieve.wav   a brass dish tipping: a metallic rattle with a scrape
// Deterministic: seeded PRNG, so every run writes identical files.
// Usage: node scripts/compose-warm-stars-audio-p11.mjs
import { SR, midi, writeWav, sfx, mulberry32 } from "./audio-lib.mjs";

const T0 = 416.75;
const rel = (g) => g - T0;

function music() {
  const DUR = 47.6, N = Math.round(DUR * SR);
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
  /** an anvil-ish ring: inharmonic partials, long-ish decay */
  const anvil = (t0, n, amp, pan = 0) => {
    const f0 = midi(n);
    for (let i = Math.max(0, Math.floor(t0 * SR)); i < Math.min(N, (t0 + 2.5) * SR); i++) {
      const t = i / SR - t0;
      const s = [1, 2.32, 4.25, 6.63].reduce((a, r, j) => a + Math.sin(2 * Math.PI * f0 * r * t + j) * Math.exp(-t * (3 + j * 2.5)) / (j + 1.2), 0);
      add(i, s * amp * Math.min(1, t * 600), pan);
    }
  };
  const thump = (t0, amp) => {
    for (let i = Math.max(0, Math.floor(t0 * SR)); i < Math.min(N, (t0 + 0.5) * SR); i++) {
      const t = i / SR - t0;
      const f = 45 + 70 * Math.exp(-t * 26);
      add(i, Math.sin(2 * Math.PI * f * t) * Math.exp(-t * 8) * amp, 0);
    }
  };

  // ── S34 tail: Part 10's C major fades and sags — a falling minor line for "It wasn't." ──
  pad(0.0, rel(417.4), [36, 48, 55, 60, 64], 0.024, 0.1, 0.8);
  [417.7, 417.95, 418.25].forEach((g, k) => pluck(rel(g), [67, 63, 60][k], 0.016, 0, 4));
  pad(rel(417.6), rel(418.9), [36, 48, 51, 55], 0.02, 0.3, 0.8);

  // ── S35 the bench: a curious pizzicato walk in D minor; a high bell for blue, a low one for red; two flat equal
  //    notes on "the same way", a scattering twinkle for the dust, a resolving cadence on "It was dust." ──
  pad(rel(418.9), rel(422.3), [38, 50, 57, 62, 65], 0.02, 0.5);
  for (let t = rel(419.0), k = 0; t < rel(425.6); t += 0.25, k++) pluck(t, [62, 65, 69, 65, 62, 64, 65, 67][k % 8] - 12, 0.008, k % 2 ? 0.3 : -0.3, 9);
  bell(rel(420.39), 86, 0.012, 0.3);
  bell(rel(421.51), 74, 0.013, -0.3);
  pad(rel(422.3), rel(425.6), [34, 46, 53, 58, 62], 0.02, 0.4);
  pluck(rel(424.71), 69, 0.016, -0.2, 5); pluck(rel(424.95), 69, 0.016, 0.2, 5);
  thump(rel(425.15), 0.04);
  pad(rel(425.6), rel(427.9), [33, 45, 52, 57, 61, 64], 0.02, 0.3);
  for (let k = 0; k < 14; k++) pluck(rel(425.9) + k * 0.09, [88, 91, 93, 86, 95, 90][k % 6], 0.005, Math.sin(k * 1.9) * 0.8, 12);
  pad(rel(427.9), rel(429.2), [38, 50, 57, 62, 66], 0.024, 0.2, 0.9);
  pluck(rel(427.93), 69, 0.014, 0, 4); pluck(rel(428.33), 74, 0.016, 0, 3);
  bell(rel(428.4), 86, 0.01, 0.2);

  // ── S36 her deadpan line: almost nothing — a low "bonk" pluck on "dust" ──
  pad(rel(429.2), rel(431.6), [38, 50, 53, 57], 0.016, 0.4, 0.8);
  pluck(rel(430.89), 50, 0.024, 0, 5); pluck(rel(431.1), 45, 0.02, 0, 5);

  // ── S37 the forge: anvil rings on every hammer strike, a slow heavy pulse, a warm brass pad D minor → F → Bb;
  //    three rising bells for the three crucibles; a big open chord on 5,000,000 ──
  const strikes = [432.89 + 8 / 60, 434.25 - 14 / 60, 437.69 + 2 / 60, 438.17 + 22 / 60, 441.21 + 2 / 60];
  strikes.forEach((g, k) => { anvil(rel(g), k === 4 ? 79 : 81, 0.022, 0.1); thump(rel(g), 0.05); });
  pad(rel(431.7), rel(436.0), [38, 50, 57, 62, 65, 69], 0.024, 0.6);
  for (let t = rel(433.0); t < rel(442.2); t += 0.5) pluck(t, 38, 0.012, 0, 7);
  pad(rel(436.0), rel(440.3), [41, 53, 60, 65, 69, 72], 0.024, 0.5);
  bell(rel(438.2), 84, 0.01, -0.2);
  pad(rel(440.3), rel(442.4), [34, 46, 53, 58, 62, 65, 70], 0.028, 0.2);
  pad(rel(442.4), rel(447.7), [36, 48, 55, 60, 64, 67], 0.022, 0.6);
  for (let t = rel(442.5), k = 0; t < rel(447.6); t += 0.25, k++) pluck(t, [60, 64, 67, 72][k % 4], 0.006, k % 2 ? 0.4 : -0.4, 10);
  [445.13, 445.86, 446.74].forEach((g, k) => bell(rel(g), [79, 83, 86][k], 0.012, (k - 1) * 0.4));
  pad(rel(447.7), rel(450.6), [29, 41, 48, 53, 57, 60, 65, 69], 0.03, 0.4, 1.0);
  thump(rel(448.2), 0.06);
  bell(rel(448.25), 89, 0.012, 0.3); bell(rel(448.3), 84, 0.012, -0.3);

  // ── S38 the filter: a steady mechanical tick (eighths) over a tense pad; a falling three-note "out" figure on each
  //    "out with"; ends hanging on a suspended chord (Part 12 resolves it) ──
  pad(rel(450.6), rel(456.9), [38, 50, 55, 57, 62], 0.02, 0.4);
  for (let t = rel(451.4), k = 0; t < rel(463.6); t += 0.25, k++) pluck(t, k % 4 === 0 ? 62 : 69, 0.007, k % 2 ? 0.25 : -0.25, 12);
  [452.57, 457.21, 460.41].forEach((g) => [0, 1, 2].forEach((j) => pluck(rel(g) + j * 0.12, [74, 72, 69][j], 0.012, 0, 6)));
  pad(rel(456.9), rel(460.4), [36, 48, 55, 57, 62], 0.02, 0.4);
  pad(rel(460.4), rel(463.6), [34, 46, 53, 55, 60, 65], 0.022, 0.4, 1.2);
  thump(rel(461.93), 0.035);
  bell(rel(462.5), 79, 0.008, 0);

  // sub root
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const root = t < rel(417.6) ? 24 : t < rel(418.9) ? 24 : t < rel(422.3) ? 26 : t < rel(425.6) ? 22 : t < rel(427.9) ? 21 : t < rel(429.2) ? 26 : t < rel(431.7) ? 26 : t < rel(436.0) ? 26 : t < rel(440.3) ? 29 : t < rel(442.4) ? 22 : t < rel(447.7) ? 24 : t < rel(450.6) ? 29 : t < rel(456.9) ? 26 : t < rel(460.4) ? 24 : 22;
    add(i, Math.sin(2 * Math.PI * midi(root) * t) * 0.02 * Math.min(1, t / 1.5), 0);
  }
  const master = (t) => Math.min(1, t / 0.4) * Math.min(1, (DUR - t) / 1.2);
  for (let i = 0; i < N; i++) { const m = master(i / SR); L[i] *= m; R[i] *= m; }
  writeWav("music-p11.wav", [L, R]);
}

music();

// her hopes sagging: a muted brassy tone sliding down a fourth, wobbling
sfx("sfx-deflate.wav", 1.0, (o, N) => {
  let ph = 0;
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const f = 330 * Math.pow(2, -(5 / 12) * Math.min(1, t / 0.8)) * (1 + 0.02 * Math.sin(t * 34));
    ph += (2 * Math.PI * f) / SR;
    const e = Math.min(1, t * 30) * Math.exp(-t * 2.2);
    o[i] += (Math.sin(ph) + 0.45 * Math.sin(2 * ph) + 0.2 * Math.sin(3 * ph)) * e * 0.35;
  }
});

// a soft papery puff of dust
sfx("sfx-puff.wav", 0.6, (o, N) => {
  const rnd = mulberry32(1111);
  let lp = 0, lp2 = 0;
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    lp += (rnd() * 2 - 1 - lp) * 0.12;
    lp2 += (lp - lp2) * 0.2;
    o[i] += lp2 * Math.min(1, t * 120) * Math.exp(-t * 7) * 2.2;
  }
});

// molten pour: low bubbling hiss
sfx("sfx-pour.wav", 1.5, (o, N) => {
  const rnd = mulberry32(1112);
  let lp = 0;
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    lp += (rnd() * 2 - 1 - lp) * 0.08;
    const bub = 0.5 + 0.5 * Math.sin(2 * Math.PI * (9 + 4 * Math.sin(t * 3)) * t);
    const e = Math.min(1, t * 6) * Math.min(1, (1.5 - t) * 2.5);
    o[i] += lp * (0.6 + 0.6 * bub) * e * 1.6;
  }
});

// a brass dish tipping: a few metallic rattles + a short scrape
sfx("sfx-sieve.wav", 1.0, (o, N) => {
  const rnd = mulberry32(1113);
  [0.0, 0.09, 0.16, 0.3].forEach((t0, k) => {
    const f0 = [920, 1310, 1170, 1540][k];
    for (let i = Math.floor(t0 * SR); i < Math.min(N, (t0 + 0.4) * SR); i++) {
      const t = i / SR - t0;
      const s = [1, 2.4, 3.9].reduce((a, r, j) => a + Math.sin(2 * Math.PI * f0 * r * t) * Math.exp(-t * (14 + j * 8)) / (j + 1), 0);
      o[i] += s * 0.22 * Math.min(1, t * 900);
    }
  });
  let hp = 0, prev = 0;
  for (let i = Math.floor(0.2 * SR); i < Math.min(N, 0.85 * SR); i++) {
    const t = i / SR - 0.2;
    const n = rnd() * 2 - 1;
    hp = 0.92 * (hp + n - prev);
    prev = n;
    o[i] += hp * 0.12 * Math.sin(Math.PI * Math.min(1, t / 0.65));
  }
});
