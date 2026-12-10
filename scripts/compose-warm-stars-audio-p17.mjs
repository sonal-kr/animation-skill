// Composes the original audio for Warm Stars Part 17, entirely in code (no samples, no licensing):
//   public/warm-stars/audio/music-p17.wav  "Wow" bed (stereo, 48 kHz), t = 0 at global 687.29 s
//   public/warm-stars/audio/sfx-printer.wav  one line-printer row (a fast clatter of hammers + a paper-feed thunk)
// Deterministic: every run writes identical files.
// Usage: node scripts/compose-warm-stars-audio-p17.mjs
import { SR, midi, writeWav, sfx, mulberry32 } from "./audio-lib.mjs";

const T0 = 687.29;
const rel = (g) => g - T0;

function music() {
  const DUR = 42.11, N = Math.round(DUR * SR);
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
  const thump = (t0, amp) => {
    for (let i = Math.max(0, Math.floor(t0 * SR)); i < Math.min(N, (t0 + 0.5) * SR); i++) {
      const t = i / SR - t0;
      const f = 45 + 70 * Math.exp(-t * 26);
      add(i, Math.sin(2 * Math.PI * f * t) * Math.exp(-t * 8) * amp, 0);
    }
  };
  /** a sliding "wah" (pitch glide n0 → n1) */
  const slide = (t0, dur, n0, n1, amp, pan = 0) => {
    let ph = 0;
    for (let i = Math.max(0, Math.floor(t0 * SR)); i < Math.min(N, (t0 + dur + 0.3) * SR); i++) {
      const t = i / SR - t0;
      const u = Math.min(1, t / dur);
      const f = midi(n0 + (n1 - n0) * u * u);
      ph += (2 * Math.PI * f) / SR;
      const e = Math.min(1, t * 60) * Math.min(1, Math.max(0, (dur + 0.3 - t) / 0.3));
      add(i, (Math.sin(ph) + 0.3 * Math.sin(2 * ph)) * e * amp, pan);
    }
  };
  /** a soft square-ish analog-synth note (1977) */
  const synth = (t0, dur, n, amp, pan = 0) => {
    const f0 = midi(n);
    for (let i = Math.max(0, Math.floor(t0 * SR)); i < Math.min(N, (t0 + dur + 0.25) * SR); i++) {
      const t = i / SR - t0;
      const e = Math.min(1, t * 80) * Math.min(1, Math.max(0, (dur + 0.25 - t) / 0.25)) * Math.exp(-t * 1.2);
      let s = 0;
      for (let h = 1; h <= 7; h += 2) s += Math.sin(2 * Math.PI * f0 * h * t) / (h * 1.4);
      add(i, s * e * amp, pan);
    }
  };
  /** a sustained sine swell that rises and falls like the signal's bump */
  const swell = (t0, dur, n, amp, pan = 0) => {
    const f0 = midi(n);
    for (let i = Math.max(0, Math.floor(t0 * SR)); i < Math.min(N, (t0 + dur) * SR); i++) {
      const t = (i / SR - t0) / dur;
      const e = Math.exp(-((t - 0.5) ** 2) / (2 * 0.17 ** 2));
      const v = Math.sin(2 * Math.PI * f0 * (i / SR - t0) + 0.3 * Math.sin(2 * Math.PI * 5 * (i / SR - t0)));
      add(i, v * e * amp, pan);
    }
  };

  // ── S64 tail: Part 16's open Gsus2 rings on; "only one way" lifts to a mysterious E-minor(add9) and a thin radio
  //    glide answers on "find someone" ──
  pad(0.0, rel(689.0), [31, 43, 50, 55, 57, 62, 69], 0.018, 0.05, 1.0);
  pad(rel(688.5), rel(690.8), [28, 40, 47, 54, 55, 59, 66], 0.018, 0.6, 0.8);
  slide(rel(689.4), 0.9, 76, 83, 0.005, 0.3);
  bell(rel(690.1), 83, 0.005, -0.2);

  // ── S65 1977, Ohio: a slow analog-synth arpeggio in E minor (period colour), a rising glide as the signal travels
  //    its path, and one long swell that rises and falls with the 72-second bump ──
  pad(rel(690.6), rel(699.0), [28, 40, 47, 52, 55, 59], 0.014, 0.8);
  for (let t = rel(690.7), k = 0; t < rel(698.9); t += 0.25, k++) synth(t, 0.2, [52, 55, 59, 64, 59, 55][k % 6] + (k % 12 >= 6 ? 2 : 0), 0.0045, k % 2 ? 0.4 : -0.4);
  synth(rel(690.85), 1.2, 40, 0.012, 0); thump(rel(690.85), 0.035);
  slide(rel(694.4), 1.6, 64, 76, 0.005, -0.2);
  swell(rel(696.4), 2.7, 71, 0.02, 0.1);
  swell(rel(696.4), 2.7, 64, 0.012, -0.1);

  // ── S66 the printout: a ticking pedal on B under the printer's clatter; a stab on "so strong" (U), three rising
  //    notes for the red ring, then a held, hushed suspension while the word is written — and near-silence after ──
  pad(rel(699.0), rel(705.4), [35, 47, 54, 59, 61], 0.013, 0.3, 0.6);
  for (let t = rel(699.1), k = 0; t < rel(704.0); t += 0.3, k++) pluck(t, k % 2 ? 71 : 66, 0.004, k % 2 ? 0.3 : -0.3, 14);
  pad(rel(699.9), rel(700.6), [40, 52, 59, 64, 67, 71], 0.02, 0.04, 0.5); thump(rel(699.92), 0.035);
  [702.2, 702.4, 702.6].forEach((g, j) => pluck(rel(g), 71 + j * 3, 0.01, -0.2 + j * 0.2, 6));
  pad(rel(703.8), rel(705.6), [40, 52, 59, 66, 71, 78], 0.014, 0.6, 0.5);

  // ── S67 her lab: the whisper nearly bare; the unspoken "Wow!" = a bright sparkle (Cmaj7 → E), bells; "nobody has
  //    heard it since" falls away in A minor; "That's next time" a playful G → C; "a fair warning" a little low
  //    "uh-oh"; "before you trust what you see in the sky" an airy rising arpeggio into her eye ──
  pad(rel(705.9), rel(707.0), [40, 52, 59, 64], 0.008, 0.3, 0.4);
  pad(rel(707.05), rel(707.9), [36, 48, 55, 59, 64, 71], 0.02, 0.03, 0.6);
  [84, 88, 91, 95].forEach((n, j) => bell(rel(707.05) + j * 0.07, n, 0.007, -0.3 + j * 0.2));
  pad(rel(707.6), rel(709.4), [33, 45, 52, 57, 60, 64], 0.014, 0.5, 0.7);
  [76, 74, 72, 69].forEach((n, j) => pluck(rel(707.8) + j * 0.35, n, 0.007, 0.1, 4));
  pluck(rel(709.7), 67, 0.012, -0.2, 6); pluck(rel(710.05), 72, 0.014, 0.2, 5);
  pad(rel(709.6), rel(711.2), [36, 48, 55, 60, 64, 67], 0.016, 0.2, 0.5);
  pluck(rel(712.6), 50, 0.012, 0, 5); pluck(rel(712.95), 47, 0.012, 0, 5);
  pad(rel(711.2), rel(713.7), [38, 50, 57, 60, 65], 0.012, 0.4, 0.5);
  pad(rel(713.7), rel(716.4), [38, 50, 57, 62, 64, 69], 0.016, 0.6, 0.5);
  for (let j = 0; j < 12; j++) pluck(rel(714.2) + j * 0.17, [62, 66, 69, 74, 78, 81][j % 6] + (j >= 6 ? 12 : 0), 0.004, Math.sin(j) * 0.5, 8);

  // ── S68 the eye: a bright, bouncy D-major staccato for the day sky; the music DROPS OUT with every dark dart
  //    (a gate below), little clock ticks for the forty minutes, a sun-run arpeggio for "every single day", and
  //    "never notice" = a dart with no drop and a questioning rise ──
  pad(rel(716.3), rel(723.4), [38, 50, 57, 62, 66, 69], 0.014, 0.3, 0.5);
  for (let t = rel(716.4), k = 0; t < rel(723.3); t += 0.2, k++) pluck(t, [74, 69, 78, 69, 76, 69, 81, 69][k % 8], 0.0045, k % 2 ? 0.35 : -0.35, 13);
  for (let t = rel(719.3), k = 0; t < rel(720.2); t += 0.11, k++) pluck(t, 96, 0.0025, k % 2 ? 0.5 : -0.5, 40);
  for (let j = 0; j < 8; j++) pluck(rel(720.2) + j * 0.13, [62, 66, 69, 74, 78, 81, 86, 90][j], 0.005, -0.6 + j * 0.17, 9);
  pluck(rel(722.5), 74, 0.01, 0.1, 5); pluck(rel(722.85), 79, 0.01, -0.1, 5);

  // ── S69 right here: home — a warm D → G → D cadence, a gentle bell line, and a long final ring-out ──
  pad(rel(723.4), rel(725.0), [38, 50, 57, 62, 66, 69], 0.02, 0.4, 0.8);
  pad(rel(724.9), rel(726.4), [31, 43, 50, 55, 59, 62, 67], 0.02, 0.5, 0.8);
  pad(rel(726.3), DUR - 0.4, [26, 38, 45, 50, 54, 57, 62, 66, 74], 0.024, 0.6, 1.6);
  [78, 81, 86, 90].forEach((n, j) => bell(rel(724.75) + j * 0.32, n, 0.0065, -0.3 + j * 0.2));
  bell(rel(726.4), 86, 0.006, 0);
  thump(rel(726.4), 0.025);

  // sub root
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const root = t < rel(688.5) ? 19 : t < rel(699.0) ? 16 : t < rel(705.9) ? 23 : t < rel(707.05) ? 16 : t < rel(707.6) ? 12 : t < rel(709.6) ? 21 : t < rel(711.2) ? 12 : t < rel(716.3) ? 14 : t < rel(724.9) ? 14 : t < rel(726.3) ? 19 : 14;
    add(i, Math.sin(2 * Math.PI * midi(root) * t) * 0.02 * Math.min(1, t / 0.6), 0);
  }
  // S68: the music goes blind with the eye (the dark darts: own, blind, about, every)
  const darts = [717.47 - 4 / 60, 718.35 - 4 / 60, 718.99 + 2 / 60, 720.19 - 2 / 60].map(rel);
  const gate = (t) => darts.reduce((g, d) => { const u = t - d; return u < 0 || u > 0.2 ? g : Math.min(g, u < 0.03 ? 1 - u / 0.03 : u < 0.12 ? 0 : (u - 0.12) / 0.08); }, 1);
  const master = (t) => Math.min(1, t / 0.3) * Math.min(1, (DUR - t) / 2.2) * (0.08 + 0.92 * gate(t));
  for (let i = 0; i < N; i++) { const m = master(i / SR); L[i] *= m; R[i] *= m; }
  writeWav("music-p17.wav", [L, R]);
}

music();

// one line-printer row: a fast clatter of hammers, then a paper-feed thunk
sfx("sfx-printer.wav", 0.32, (out, N) => {
  const rnd = mulberry32(1977);
  for (let h = 0; h < 22; h++) {
    const i0 = Math.floor((0.004 + h * 0.0085 + rnd() * 0.002) * SR);
    let lp = 0;
    for (let k = 0; k < 0.006 * SR && i0 + k < N; k++) {
      const n = rnd() * 2 - 1;
      lp += (n - lp) * 0.6;
      out[i0 + k] += (n - lp) * Math.exp(-k / (0.0012 * SR)) * 0.55 + Math.sin(2 * Math.PI * 2400 * k / SR) * Math.exp(-k / (0.0008 * SR)) * 0.2;
    }
  }
  const t0 = Math.floor(0.22 * SR);
  for (let k = 0; k < 0.09 * SR && t0 + k < N; k++) {
    const t = k / SR;
    out[t0 + k] += Math.sin(2 * Math.PI * (90 + 160 * Math.exp(-t * 60)) * t) * Math.exp(-t * 40) * 0.5;
  }
});
