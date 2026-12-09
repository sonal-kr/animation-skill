// Composes the original audio for Warm Stars Part 6, entirely in code (no samples, no licensing):
//   public/warm-stars/audio/music-p6.wav   "Scale" bed (stereo, 48 kHz), t = 0 at global 198.20 s
//   public/warm-stars/audio/sfx-{tape-zip,slide,hum}.wav
// Deterministic: seeded PRNG, so every run writes identical files.
// Usage: node scripts/compose-warm-stars-audio-p6.mjs
import { SR, mulberry32, midi, biquad, run, sweep, writeWav, sfx } from "./audio-lib.mjs";

const T0 = 198.2;
const rel = (g) => g - T0;

function music() {
  const DUR = 42.6, N = Math.round(DUR * SR);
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
  /** a comic pitch slide (start → end semitones) on a soft square-ish tone */
  const slide = (t0, n0, n1, len, amp) => {
    let ph = 0;
    for (let i = Math.floor(t0 * SR); i < Math.min(N, (t0 + len) * SR); i++) {
      const t = i / SR - t0;
      const n = n0 + (n1 - n0) * Math.pow(t / len, 0.7);
      ph += (2 * Math.PI * midi(n)) / SR;
      const e = Math.min(1, t * 40) * Math.min(1, (len - t) * 6);
      add(i, (Math.sin(ph) + 0.2 * Math.sin(3 * ph)) * e * amp, 0);
    }
  };

  const Dmaj9 = [38, 50, 57, 61, 64, 66];
  const Bm11 = [35, 47, 54, 57, 61, 64];
  const Gmaj7 = [43, 55, 59, 62, 66];
  const Asus = [45, 57, 62, 64, 69];
  const Fsm = [42, 54, 57, 61, 64];
  const Em9 = [40, 52, 55, 59, 62, 66];
  const Cmaj7s11 = [36, 48, 55, 59, 64, 66];
  const Am9 = [33, 45, 52, 55, 59, 60];

  // ── S17 her lab: soft keys under "where are we", ticks of bells climbing for the in-between scores ──
  pad(0.2, rel(204.6), Dmaj9, 0.024, 1.4);
  [[198.9, 69], [199.4, 73], [199.9, 76], [200.4, 74], [201.2, 71], [201.8, 69]].forEach(([g, n], k) => pluck(rel(g), n, 0.02, k % 2 ? 0.4 : -0.4, 5));
  for (let k = 0; k < 9; k++) bell(rel(202.63) + k * 0.08, [74, 76, 78, 79, 81, 83, 85, 86, 88][k], 0.009, (k % 3) * 0.4 - 0.4);
  pad(rel(204.6), rel(207.6), Bm11, 0.024, 0.6);
  pluck(rel(205.7), 66, 0.022, -0.3, 4); pluck(rel(206.3), 69, 0.022, 0.3, 4); pluck(rel(206.75), 71, 0.022, -0.3, 4);
  pad(rel(207.6), rel(209.5), Asus, 0.026, 0.4); // "0.73": almost there
  bell(rel(207.72), 85, 0.016, 0.2);
  pad(rel(209.5), rel(212.1), Gmaj7, 0.018, 0.4, 0.6);
  slide(rel(212.25), 79, 62, 0.9, 0.022); // "not even close"
  pluck(rel(213.05), 50, 0.04, 0, 3);

  // ── S18 one bulb → 500 → a star ──
  pad(rel(213.6), rel(216.9), Em9, 0.026, 0.8);
  pluck(rel(214.53), 64, 0.024, -0.5, 5); pluck(rel(215.56), 67, 0.024, 0, 5); pluck(rel(216.13), 71, 0.024, 0.5, 5);
  pad(rel(216.9), rel(220.8), Dmaj9.map((n) => n + 2), 0.032, 0.5); // "together": warm swell (E)
  bell(rel(217.05), 88, 0.016, 0);
  bell(rel(218.8), 83, 0.014, -0.3);
  pad(rel(220.8), rel(225.2), Cmaj7s11, 0.03, 0.4);
  for (let i = 0; i < 24; i++) bell(rel(222.55) + i * 0.045, [76, 79, 83, 84, 86, 88, 91][(i * 3) % 7] + (i > 14 ? 12 : 0), 0.0075, ((i % 5) - 2) * 0.35);
  pad(rel(225.2), rel(228.4), Am9, 0.022, 0.8);
  for (let i = 0; i < 6; i++) bell(rel(225.4) + i * 0.42, 84 - i * 3, 0.008 * (1 - i / 8), i % 2 ? 0.6 : -0.6);
  pad(rel(228.4), rel(231.5), [38, 50, 57, 62, 64, 69, 71], 0.03, 0.9); // the Type II question (Dsus)
  pad(rel(231.5), rel(234.3), [33, 45, 52, 57, 60, 64], 0.03, 0.6); // back to the alien world (A minor)
  for (let i = 0; i < 5; i++) pluck(rel(231.7) + i * 0.33, [57, 60, 64, 67, 72][i], 0.02, (i % 2) * 0.6 - 0.3, 4);

  // ── S19 "Me again?" / "You again." / mirrors glint / billions ──
  pluck(rel(234.36), 72, 0.026, 0.3, 5); pluck(rel(234.76), 76, 0.026, 0.3, 5);
  pluck(rel(235.5), 76, 0.024, -0.3, 5); pluck(rel(235.9), 71, 0.024, -0.3, 4);
  pad(rel(236.6), rel(238.6), [41, 53, 60, 64, 67, 69], 0.026, 0.6);
  for (let k = 0; k < 7; k++) bell(rel(237.2) + k * 0.125, [84, 88, 91, 86, 89, 93, 96][k], 0.008, (k % 3) * 0.4 - 0.4);
  pad(rel(238.6), rel(241.5), [33, 45, 52, 59, 62, 64, 71, 76], 0.034, 1.0, 2.5);

  // sub root
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const root = t < rel(204.6) ? 26 : t < rel(207.6) ? 23 : t < rel(209.5) ? 33 : t < rel(212.1) ? 31 : t < rel(216.9) ? 28 : t < rel(220.8) ? 28 : t < rel(225.2) ? 24 : t < rel(228.4) ? 21 : t < rel(231.5) ? 26 : t < rel(236.6) ? 21 : t < rel(238.6) ? 29 : 21;
    add(i, Math.sin(2 * Math.PI * midi(root) * t) * 0.02 * Math.min(1, t / 1.5), 0);
  }
  const master = (t) => Math.min(1, t / 0.5) * Math.min(1, (DUR - t) / 1.6);
  for (let i = 0; i < N; i++) { const m = master(i / SR); L[i] *= m; R[i] *= m; }
  writeWav("music-p6.wav", [L, R]);
}

music();

// tape measure zip: a fast ratchet of tiny clicks over a whirring band-passed noise (~0.7 s)
sfx("sfx-tape-zip.wav", 0.75, (o, N) => {
  const r = mulberry32(101), bp = sweep("bp", 1.6, (t) => 1800 + 2600 * Math.min(1, t / 0.4)), hp = biquad("hp", 2500, 0.7);
  let next = 0;
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const rate = 0.004 + 0.012 * Math.max(0, t - 0.35);
    let click = 0;
    if (t >= next) { next = t + rate; click = 1; }
    const e = Math.min(1, t * 60) * Math.min(1, (0.75 - t) * 6);
    o[i] = (bp(r() * 2 - 1, i) * 0.35 + run(hp, click * (r() * 2 - 1)) * 1.2) * e;
  }
});
// comic slide whistle down (~0.8 s)
sfx("sfx-slide.wav", 0.85, (o, N) => {
  let ph = 0;
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const f = midi(88 - 22 * Math.pow(t / 0.85, 0.8)) * (1 + 0.012 * Math.sin(t * 38));
    ph += (2 * Math.PI * f) / SR;
    o[i] = Math.sin(ph) * Math.min(1, t * 30) * Math.min(1, (0.85 - t) * 5) * 0.8;
  }
});
// warm bulb hum: 100 Hz buzz + soft harmonics, slow wobble (~4.5 s)
sfx("sfx-hum.wav", 4.5, (o, N) => {
  const r = mulberry32(103), lp = biquad("lp", 900, 0.8);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const b = Math.sin(2 * Math.PI * 100 * t) * 0.5 + Math.sin(2 * Math.PI * 200 * t) * 0.25 + Math.sin(2 * Math.PI * 300 * t) * 0.12;
    o[i] = (b + run(lp, r() * 2 - 1) * 0.15) * (0.8 + 0.2 * Math.sin(t * 5)) * Math.min(1, t / 0.3) * Math.min(1, (4.5 - t) / 1.2);
  }
});
