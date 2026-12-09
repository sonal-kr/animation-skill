// Composes the original audio for Warm Stars Part 4, entirely in code (no samples, no licensing):
//   public/warm-stars/audio/music-p4.wav   "Paper Sun" bed (stereo, 48 kHz), t = 0 at global 116.48 s
//   public/warm-stars/audio/sfx-{key,ding,paper,pencil,marker}.wav
// Deterministic: seeded PRNG, so every run writes identical files.
// Usage: node scripts/compose-warm-stars-audio-p4.mjs
import { SR, mulberry32, midi, biquad, run, sweep, writeWav, sfx } from "./audio-lib.mjs";

const T0 = 116.48;
const rel = (globalSec) => globalSec - T0;

function music() {
  const DUR = 42.0, N = Math.round(DUR * SR);
  const L = new Float32Array(N), R = new Float32Array(N);
  const add = (i, v, pan = 0) => { if (i >= 0 && i < N) { L[i] += v * 0.5 * (1 - pan); R[i] += v * 0.5 * (1 + pan); } };
  const BEAT = 60 / 92;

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

  const Dmaj9 = [50, 57, 62, 64, 66, 69];
  const Bm11 = [47, 54, 59, 62, 64, 69];
  const Gmaj9 = [43, 50, 57, 59, 62, 66];
  const Asus = [45, 52, 57, 59, 62, 64];
  const Em9 = [40, 50, 54, 55, 59, 66];
  const Gadd9 = [43, 55, 57, 59, 62, 69];
  const Bmadd9 = [47, 54, 59, 61, 62, 66];

  // ── S10 the 1960 study: warm keys + a clockwork pizzicato for typing and sketching ──
  pad(0, rel(118.2), Dmaj9, 0.03, 0.4);
  keys(rel(116.68), Dmaj9.slice(1), 0.03, 3.2);
  keys(rel(120.12), Bm11.slice(1), 0.028, 3.0);
  keys(rel(123.16), Gmaj9.slice(1), 0.028, 2.6);
  keys(rel(125.59), Asus.slice(1), 0.028, 2.6);
  const chordAt = (t) => (t < rel(120.12) ? Dmaj9 : t < rel(123.16) ? Bm11 : t < rel(125.59) ? Gmaj9 : Asus);
  for (let t = rel(118.2), k = 0; t < rel(128.6); t += BEAT / 2, k++) {
    const ch = chordAt(t);
    pluck(t, ch[2 + (k % 4)] + 12, 0.018 + (t > rel(126.8) ? 0.008 : 0), k % 2 ? 0.45 : -0.45, 8);
  }
  bell(rel(122.2), 81, 0.02, 0.3); // the idea spark
  pad(rel(126.56), rel(129.1), Em9, 0.03, 1.4, 0.6); // "all the energy" swells into the dive

  // ── S11 the swarm: wide bloom, a shimmer as collectors lock in, warm chord on "infrared glow" ──
  pad(rel(129.12), rel(132.3), Gmaj9, 0.036, 0.5);
  for (let i = 0; i < 18; i++) bell(rel(129.92) + i * 0.09, [74, 76, 78, 81, 83, 86][i % 6] + (i >= 12 ? 12 : 0), 0.012, (i % 3) * 0.4 - 0.4);
  pad(rel(132.3), rel(134.64), Bm11, 0.034, 0.6);
  pad(rel(134.64), rel(136.16), Asus, 0.03, 0.4, 0.8);
  pad(rel(136.16), rel(139.2), Dmaj9, 0.044, 0.25, 1.6);
  bell(rel(136.64), 74, 0.028, 0);
  bell(rel(137.44), 78, 0.026, 0.2);

  // ── S12 her home lab: the Part 3 home-lab keys, playful on "sci-fi", hush and an open question ──
  keys(rel(138.6), Gadd9.slice(1), 0.026, 3.0);
  pluck(rel(141.3), 74, 0.04, -0.3, 9);
  pluck(rel(141.7), 69, 0.04, 0.3, 9);
  keys(rel(142.5), Em9.slice(1), 0.026, 3.0);
  bell(rel(144.18), 79, 0.02, 0.2);
  keys(rel(145.9), Dmaj9.slice(1), 0.024, 3.2);
  pluck(rel(149.5), 78, 0.04, -0.4, 5);
  pluck(rel(149.96), 81, 0.04, 0.4, 5);
  keys(rel(150.4), Gmaj9.slice(1), 0.022, 2.0);
  pad(rel(151.62), rel(154.0), [38, 50, 57], 0.026, 0.8, 0.8);
  pad(rel(154.0), rel(157.0), Bmadd9, 0.034, 1.2, 1.6);
  [[154.1, 74], [155.05, 76], [155.8, 81], [156.2, 83]].forEach(([g, n], k) => bell(rel(g), n, 0.02 + 0.003 * k, -0.3 + k * 0.2));

  // sub root
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const root = t < rel(129.12) ? chordAt(t)[0] : t < rel(132.3) ? 31 : t < rel(134.64) ? 35 : t < rel(136.16) ? 33 : t < rel(151.62) ? 38 : t < rel(154.0) ? 38 : 35;
    add(i, Math.sin(2 * Math.PI * midi(root) * t) * 0.022 * Math.min(1, t / 1.5), 0);
  }
  const master = (t) => Math.min(1, t / 0.4) * Math.min(1, (DUR - t) / 1.4);
  for (let i = 0; i < N; i++) { const m = master(i / SR); L[i] *= m; R[i] *= m; }
  writeWav("music-p4.wav", [L, R]);
}

music();

// typewriter key: a woody thunk + a bright metal tick
sfx("sfx-key.wav", 0.18, (o, N) => {
  const r = mulberry32(61), hp = biquad("hp", 3000, 0.9), lp = biquad("lp", 500, 0.8);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    o[i] = run(hp, r() * 2 - 1) * Math.exp(-t * 420) * 0.9 + run(lp, r() * 2 - 1) * Math.exp(-t * 60) * 1.2 + Math.sin(2 * Math.PI * 180 * t) * Math.exp(-t * 80) * 0.4;
  }
});
// carriage bell
sfx("sfx-ding.wav", 1.6, (o, N) => {
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    o[i] = [1, 2.4, 3.9, 5.6].reduce((a, rr, j) => a + Math.sin(2 * Math.PI * 2093 * rr * t) * Math.exp(-t * (2.2 + j * 2.6)) / (j + 1.2), 0) * Math.min(1, t * 800);
  }
});
// paper sliding / sheet flick
sfx("sfx-paper.wav", 0.7, (o, N) => {
  const r = mulberry32(67);
  const bp = sweep("bp", 0.9, (t) => 1800 + 3000 * t);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const e = Math.sin(Math.PI * Math.min(1, t / 0.6)) ** 1.5;
    const grain = 0.6 + 0.4 * Math.sin(2 * Math.PI * 37 * t + 3 * Math.sin(2 * Math.PI * 7 * t));
    o[i] = bp(r() * 2 - 1, i) * e * grain;
  }
});
// pencil scratching (about a second; trimmed by cue length)
sfx("sfx-pencil.wav", 1.2, (o, N) => {
  const r = mulberry32(71), bp = biquad("bp", 4200, 1.4);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const stroke = 0.55 + 0.45 * Math.abs(Math.sin(2 * Math.PI * 4.5 * t));
    const e = Math.min(1, t * 40) * Math.min(1, (1.2 - t) * 8);
    o[i] = run(bp, r() * 2 - 1) * stroke * e * (r() > 0.97 ? 1.8 : 1);
  }
});
// marker on a whiteboard: a squeaky felt tip
sfx("sfx-marker.wav", 0.6, (o, N) => {
  const r = mulberry32(73), bp = biquad("bp", 2600, 2.2);
  let ph = 0;
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const e = Math.sin(Math.PI * Math.min(1, t / 0.55));
    ph += (2 * Math.PI * (1500 + 500 * Math.sin(2 * Math.PI * 3 * t))) / SR;
    o[i] = (run(bp, r() * 2 - 1) * 0.7 + Math.sin(ph) * 0.12) * e;
  }
});
