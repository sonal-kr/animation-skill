// Composes the original audio for Warm Stars Part 3, entirely in code (no samples, no licensing):
//   public/warm-stars/audio/music-p3.wav   "Warm Signal" bed (stereo, 48 kHz), t = 0 at global 83.90 s
//   public/warm-stars/audio/sfx-{shutter,glass}.wav
// Deterministic: seeded PRNG, so every run writes identical files.
// Usage: node scripts/compose-warm-stars-audio-p3.mjs
import { SR, mulberry32, midi, biquad, run, sweep, writeWav, sfx } from "./audio-lib.mjs";

const T0 = 83.9;
const rel = (globalSec) => globalSec - T0;

function music() {
  const DUR = 34.2, N = Math.round(DUR * SR);
  const L = new Float32Array(N), R = new Float32Array(N);
  const add = (i, v, pan = 0) => { if (i >= 0 && i < N) { L[i] += v * 0.5 * (1 - pan); R[i] += v * 0.5 * (1 + pan); } };
  const BEAT = 60 / 92;

  // soft electric-piano voice (home lab warmth)
  const keys = (t0, notes, amp, len = 2.6) => {
    notes.forEach((n, v) => {
      const f0 = midi(n), pan = ((v % 3) - 1) * 0.35, start = t0 + v * 0.018;
      for (let i = Math.floor(start * SR); i < Math.min(N, (start + len) * SR); i++) {
        const t = i / SR - start;
        const e = Math.min(1, t * 200) * Math.exp(-t * 1.3);
        const trem = 0.85 + 0.15 * Math.sin(2 * Math.PI * 4.2 * t);
        add(i, (Math.sin(2 * Math.PI * f0 * t) + 0.28 * Math.sin(2 * Math.PI * f0 * 2 * t) * Math.exp(-t * 6) + 0.08 * Math.sin(2 * Math.PI * f0 * 3.01 * t) * Math.exp(-t * 9)) * e * trem * amp, pan);
      }
    });
  };
  const pad = (t0, t1, notes, amp, attack = 1.2, release = 1.8) => {
    notes.forEach((n, v) => {
      const f0 = midi(n), pan = ((v % 3) - 1) * 0.55;
      for (let i = Math.floor(t0 * SR); i < Math.min(N, (t1 + release) * SR); i++) {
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

  const Dmaj7 = [50, 57, 61, 66, 69];
  const Bm9 = [47, 54, 61, 62, 66];
  const Gmaj9 = [43, 50, 57, 59, 62, 66];
  const Em9 = [40, 50, 54, 55, 59, 66];
  const Dmaj9 = [50, 57, 62, 64, 66, 69];
  const Asus = [45, 52, 57, 59, 62, 64];
  const Bm11 = [47, 54, 59, 62, 64, 69];

  // ── S07 the home lab: sparse keys, wistful on "not talking?" ─────────────
  keys(0.25, Dmaj7, 0.03, 3.2);
  keys(rel(85.4), Bm9, 0.03, 3.2);
  keys(rel(87.2), Gmaj9.slice(1), 0.028, 2.4);
  // "Their heat": a warm swell into the thermal world
  pad(rel(89.2), rel(95.0), Gmaj9, 0.034, 1.0);

  // ── S08 thermal tour: pizzicato pulse, three steps for phone / laptop / you ──
  const tour0 = rel(90.98), tourEnd = rel(106.6);
  const chordAt = (t) => (t < rel(95.0) ? Gmaj9 : t < rel(99.3) ? Em9 : t < rel(101.9) ? Dmaj9 : Asus);
  for (let t = tour0, k = 0; t < tourEnd; t += BEAT / 2, k++) {
    const ch = chordAt(t);
    pluck(t, ch[2 + (k % 4)] + (k % 8 === 7 ? 12 : 0), 0.032, k % 2 ? 0.4 : -0.4, 7);
  }
  pad(rel(95.0), rel(99.3), Em9, 0.026);
  pad(rel(99.3), rel(101.9), Dmaj9, 0.028);
  pad(rel(101.9), rel(106.6), Asus, 0.026);
  [[94.66, 81], [95.46, 83], [96.18, 85]].forEach(([g, n]) => bell(rel(g), n, 0.016, 0.3));
  [[102.15, 74], [103.67, 78], [105.27, 81]].forEach(([g, n], k) => pluck(rel(g), n, 0.06, -0.3 + k * 0.3, 4.5));
  // tiny sting on the awkward wave
  bell(rel(105.95), 86, 0.024, 0.4);
  bell(rel(106.1), 90, 0.018, -0.3);

  // ── S09 the pull-out: pad opens wide, hush on "not in light you can see", warm chord on "infrared" ──
  pad(rel(106.7), rel(109.2), Gmaj9.map((n) => n + 0), 0.034, 0.8);
  pad(rel(109.2), rel(111.9), Bm11, 0.038, 0.6);
  pad(rel(111.96), rel(113.9), [45, 57, 64], 0.018, 0.3, 0.8);
  pad(rel(113.9), rel(118.2), Dmaj9, 0.042, 0.25, 1.6);
  for (let t = rel(106.8), k = 0; t < rel(111.8); t += BEAT / 2, k++) pluck(t, [66, 69, 73, 74, 76, 78][k % 6], 0.022 + 0.002 * k, k % 2 ? 0.5 : -0.5, 5);
  bell(rel(114.12), 74, 0.03, 0);
  bell(rel(115.4), 78, 0.03, 0.2);
  bell(rel(115.72), 81, 0.024, -0.2);
  // sub root
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const root = t < rel(89.2) ? 38 : t < tourEnd ? chordAt(t)[0] : t < rel(109.2) ? 31 : t < rel(111.96) ? 35 : t < rel(113.9) ? 33 : 38;
    add(i, Math.sin(2 * Math.PI * midi(root) * t) * 0.024 * Math.min(1, t / 1.5), 0);
  }
  const master = (t) => Math.min(1, t / 0.8) * Math.min(1, (DUR - t) / 1.5);
  for (let i = 0; i < N; i++) { const m = master(i / SR); L[i] *= m; R[i] *= m; }
  writeWav("music-p3.wav", [L, R]);
}

music();

// camera shutter: click + small electronic whir
sfx("sfx-shutter.wav", 0.5, (o, N) => {
  const r = mulberry32(31), hp = biquad("hp", 2200, 0.8);
  let ph = 0;
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const a = Math.exp(-t * 260), b = t > 0.06 ? Math.exp(-(t - 0.06) * 200) * 0.7 : 0;
    ph += (2 * Math.PI * (900 + 2400 * Math.min(1, t / 0.35))) / SR;
    const whir = t > 0.08 ? Math.sin(ph) * 0.12 * Math.sin(Math.PI * Math.min(1, (t - 0.08) / 0.4)) : 0;
    o[i] = run(hp, r() * 2 - 1) * (a + b) + whir;
  }
});
// glass lens sliding: airy swish with a soft glass ring
sfx("sfx-glass.wav", 0.9, (o, N) => {
  const r = mulberry32(53);
  const bp = sweep("bp", 1.4, (t) => 900 + 2600 * t);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const e = Math.sin(Math.PI * Math.min(1, t / 0.85)) ** 2;
    const ring = (Math.sin(2 * Math.PI * 2793 * t) + 0.5 * Math.sin(2 * Math.PI * 4186 * t)) * Math.exp(-Math.max(0, t - 0.5) * 6) * (t > 0.5 ? 0.08 : 0);
    o[i] = bp(r() * 2 - 1, i) * e * 0.8 + ring;
  }
});
