// Composes the original audio for Warm Stars Part 12, entirely in code (no samples, no licensing):
//   public/warm-stars/audio/music-p12.wav  "Seven" bed (stereo, 48 kHz), t = 0 at global 463.80 s
//   public/warm-stars/audio/sfx-notify.wav a bright two-note post notification blip
//   public/warm-stars/audio/sfx-snuff.wav  a candle snuffed: a soft breathy puff with a tiny hiss tail
// Deterministic: seeded PRNG, so every run writes identical files.
// Usage: node scripts/compose-warm-stars-audio-p12.mjs
import { SR, midi, writeWav, sfx, mulberry32 } from "./audio-lib.mjs";

const T0 = 463.8;
const rel = (g) => g - T0;

function music() {
  const DUR = 43.4, N = Math.round(DUR * SR);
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


  // ── S38 tail: Part 11's suspended Bb chord + the mechanical tick carry on; a rising run under "5,000,000 went in";
  //    the suspension resolves to a wide F major on "seven", seven bright bells as the seven drop out ──
  pad(0.0, rel(466.5), [34, 46, 53, 55, 60, 65], 0.022, 0.05, 0.8);
  for (let t = 0.05, k = 0; t < rel(466.4); t += 0.25, k++) pluck(t, k % 4 === 0 ? 62 : 69, 0.007, k % 2 ? 0.25 : -0.25, 12);
  [0, 1, 2, 3, 4, 5].forEach((j) => pluck(rel(464.3) + j * 0.2, [58, 60, 62, 65, 67, 69][j], 0.011, (j - 2.5) * 0.15, 6));
  pad(rel(466.55), rel(469.2), [29, 41, 53, 57, 60, 65, 69], 0.03, 0.15, 1.0);
  thump(rel(466.6), 0.05);
  for (let j = 0; j < 7; j++) bell(rel(466.73) + j * (5 / 60) + 24 / 60, [77, 79, 81, 84, 86, 88, 89][j], 0.009, (j - 3) * 0.12);

  // ── S39 her "Seven.": a hush — a soft high suspended shimmer and one low bell ──
  pad(rel(468.3), rel(469.3), [53, 65, 67, 72], 0.012, 0.2, 0.8);
  bell(rel(468.5), 65, 0.012, 0);

  // ── S40 the map: a slow spacious D minor → Bb pulse; seven pizzicato pops for the dwarfs, a cool rising arpeggio for
  //    the ring, a warm swell for "more than it should"; flutter + a gold chord for the swarm; a bell on "one sixth" ──
  pad(rel(469.2), rel(473.8), [38, 50, 57, 62, 65], 0.022, 0.5);
  for (let j = 0; j < 7; j++) pluck(rel(469.58) + j * (4 / 60), [74, 77, 81, 74, 79, 84, 86][j], 0.012, (j - 3) * 0.2, 7);
  [0, 1, 2, 3, 4].forEach((j) => pluck(rel(471.35) + j * 0.16, [62, 65, 69, 74, 77][j], 0.009, 0, 6));
  pad(rel(473.8), rel(477.1), [34, 46, 53, 58, 62, 65], 0.022, 0.6);
  pad(rel(475.4), rel(477.1), [46, 58, 62, 65, 70], 0.014, 0.8);
  pad(rel(477.1), rel(483.2), [36, 48, 55, 60, 64, 67], 0.024, 0.6);
  for (let t = rel(478.6), k = 0; t < rel(483.0); t += 0.125, k++) pluck(t, [72, 76, 79, 84][k % 4], 0.004, Math.sin(k) * 0.6, 14);
  bell(rel(481.98), 84, 0.013, 0.2); thump(rel(481.98), 0.04);

  // ── S41 candles: a gentle 3/4 sway in F ("make sense"), three plucks for 3 in 4, a long rising line for "trillions",
  //    a sagging note when the yellow candle goes out; a warm homey resolution on "a home that lasts", a bell on "pick" ──
  pad(rel(483.2), rel(487.9), [41, 53, 57, 60, 65], 0.022, 0.5);
  for (let t = rel(483.4), k = 0; t < rel(490.2); t += 0.4, k++) pluck(t, k % 3 === 0 ? 53 : [65, 69][k % 2], k % 3 === 0 ? 0.011 : 0.006, k % 3 === 0 ? 0 : 0.3, 6);
  [488.38, 488.7, 489.1].forEach((g) => pluck(rel(g), 69, 0.013, -0.2, 5)); pluck(rel(489.42), 76, 0.013, 0.3, 5);
  pad(rel(487.9), rel(490.2), [38, 50, 57, 62, 65, 69], 0.022, 0.4);
  pad(rel(490.2), rel(493.2), [34, 46, 53, 58, 62, 65, 70], 0.026, 0.5);
  for (let j = 0; j < 10; j++) pluck(rel(490.6) + j * 0.2, 60 + [0, 2, 5, 7, 9, 12, 14, 17, 19, 21][j], 0.008, 0.1 * j - 0.4, 5);
  pluck(rel(492.8), 57, 0.012, 0.5, 3); pluck(rel(493.0), 56, 0.01, 0.5, 3);
  pad(rel(493.2), rel(497.3), [41, 53, 57, 60, 64, 69, 72], 0.026, 0.6, 0.6);
  bell(rel(494.4), 81, 0.009, -0.2); bell(rel(495.9), 84, 0.012, 0.2); bell(rel(496.0), 89, 0.008, -0.2);

  // ── S42 the team: a careful, tiptoeing staccato in C; a sour stab under "aliens", a dry pluck when it's struck out;
  //    a gentle lift for "a closer look"; then a busy, giddy ostinato as the internet piles in (ends open for Part 13) ──
  pad(rel(497.3), rel(504.5), [36, 48, 55, 60, 64], 0.018, 0.4);
  for (let t = rel(497.5), k = 0; t < rel(504.4); t += 0.33, k++) pluck(t, [60, 64, 67, 64][k % 4] + 12, 0.006, k % 2 ? 0.3 : -0.3, 10);
  pad(rel(499.9), rel(500.9), [49, 55, 61, 66], 0.014, 0.05, 0.3);
  pluck(rel(500.6), 43, 0.02, 0, 6);
  pad(rel(501.9), rel(504.4), [41, 53, 60, 65, 69, 72], 0.016, 0.5);
  bell(rel(503.4), 84, 0.01, 0.2);
  pad(rel(504.5), DUR - 1.0, [38, 50, 57, 62, 66, 69], 0.018, 0.2, 0.6);
  for (let t = rel(504.95), k = 0; t < DUR - 0.6; t += 0.125, k++) pluck(t, [74, 78, 81, 86, 81, 78][k % 6], 0.006, Math.sin(k * 1.3) * 0.7, 13);

  // sub root
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const root = t < rel(466.55) ? 22 : t < rel(469.2) ? 29 : t < rel(473.8) ? 26 : t < rel(477.1) ? 22 : t < rel(483.2) ? 24 : t < rel(487.9) ? 29 : t < rel(490.2) ? 26 : t < rel(493.2) ? 22 : t < rel(497.3) ? 29 : t < rel(504.5) ? 24 : 26;
    add(i, Math.sin(2 * Math.PI * midi(root) * t) * 0.02 * Math.min(1, t / 1.0), 0);
  }
  const master = (t) => Math.min(1, t / 0.3) * Math.min(1, (DUR - t) / 0.8);
  for (let i = 0; i < N; i++) { const m = master(i / SR); L[i] *= m; R[i] *= m; }
  writeWav("music-p12.wav", [L, R]);
}

music();

// a bright two-note notification blip
sfx("sfx-notify.wav", 0.45, (o, N) => {
  [[0, 1568], [0.08, 2093]].forEach(([t0, f0]) => {
    for (let i = Math.floor(t0 * SR); i < Math.min(N, (t0 + 0.3) * SR); i++) {
      const t = i / SR - t0;
      o[i] += (Math.sin(2 * Math.PI * f0 * t) + 0.3 * Math.sin(4 * Math.PI * f0 * t)) * Math.exp(-t * 18) * Math.min(1, t * 800) * 0.3;
    }
  });
});

// a candle snuffed: a soft breathy puff + a thin hiss tail
sfx("sfx-snuff.wav", 0.8, (o, N) => {
  const rnd = mulberry32(1201);
  let lp = 0;
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    lp += (rnd() * 2 - 1 - lp) * 0.25;
    o[i] += lp * Math.min(1, t * 200) * (Math.exp(-t * 14) * 1.6 + 0.12 * Math.exp(-t * 3));
  }
});
