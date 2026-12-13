// Composes the original audio for Ask AI (video 4) Part 1, entirely in code (no samples, no licensing):
//   public/ask-ai/audio/music-p1.wav   cold-open cue (stereo, 48 kHz), t = 0 at global 0 s
//   public/ask-ai/audio/sfx-{enter,matrix,plank,part,tube,glint}.wav
// The "next word" motif (a rising guess: root, fifth, sixth, ninth, left hanging) is stated here and reused later.
// Deterministic: seeded PRNG, so every run writes identical files.
// Usage: node scripts/compose-ask-ai-audio-p1.mjs
import { SR, mulberry32, midi, biquad, run, sweep, writeWav, sfx, setOut } from "./audio-lib.mjs";
import fs from "node:fs";

fs.mkdirSync("public/ask-ai/audio", { recursive: true });
setOut("public/ask-ai/audio");
const f2s = (f) => f / 60;

function music() {
  const DUR = 53, N = Math.round(DUR * SR);
  const L = new Float32Array(N), R = new Float32Array(N);
  const add = (i, v, pan = 0) => { if (i >= 0 && i < N) { L[i] += v * 0.5 * (1 - pan); R[i] += v * 0.5 * (1 + pan); } };
  const BEAT = 60 / 100;

  const pad = (t0, t1, notes, amp, attack = 1.4, release = 2) => {
    for (let v = 0; v < notes.length; v++) {
      const f0 = midi(notes[v]);
      const pan = ((v % 3) - 1) * 0.5;
      for (let i = Math.floor(t0 * SR); i < Math.min(N, (t1 + release) * SR); i++) {
        const t = i / SR - t0;
        const env = Math.min(1, t / attack) * Math.min(1, Math.max(0, (t1 + release - t0 - t) / release));
        let s = 0;
        for (let h = 1; h <= 4; h++) {
          const det = 1 + (h % 2 ? 0.0017 : -0.0012);
          s += (Math.sin(2 * Math.PI * f0 * h * det * t + v) + Math.sin(2 * Math.PI * (f0 * h) / det * t)) / (h * h * 1.6);
        }
        add(i, s * env * amp * (0.85 + 0.15 * Math.sin(2 * Math.PI * 0.17 * (i / SR) + v)), pan);
      }
    }
  };
  const pluck = (t0, n, amp, pan, decay = 5.5) => {
    const f0 = midi(n);
    for (let i = Math.floor(t0 * SR); i < Math.min(N, (t0 + 1.4) * SR); i++) {
      const t = i / SR - t0;
      const e = Math.exp(-t * decay) * Math.min(1, t * 400);
      add(i, (Math.sin(2 * Math.PI * f0 * t) + 0.35 * Math.sin(4 * Math.PI * f0 * t) + 0.12 * Math.sin(6 * Math.PI * f0 * t)) * e * amp, pan);
    }
  };
  const bell = (t0, n, amp, pan = 0.3) => {
    const f0 = midi(n);
    for (let i = Math.floor(t0 * SR); i < Math.min(N, (t0 + 3) * SR); i++) {
      const t = i / SR - t0;
      const s = [1, 2.76, 5.4].reduce((a, r, j) => a + Math.sin(2 * Math.PI * f0 * r * t) * Math.exp(-t * (2 + j * 2.2)) / (j + 1), 0);
      add(i, s * amp * Math.min(1, t * 300), pan);
    }
  };
  const boom = (t0, amp) => {
    const r = mulberry32(5), lp = biquad("lp", 180, 0.8);
    for (let i = Math.floor(t0 * SR); i < Math.min(N, (t0 + 3) * SR); i++) {
      const t = i / SR - t0;
      const f = 48 * Math.exp(-t * 0.6) + 30;
      add(i, (Math.sin(2 * Math.PI * f * t) * 0.9 + run(lp, r() * 2 - 1) * 0.5) * Math.exp(-t * 1.5) * Math.min(1, t * 200) * amp, 0);
    }
  };
  const riser = (t0, t1, amp, seed = 9) => {
    const r = mulberry32(seed), bp = sweep("bp", 2, (t) => 300 + 2800 * Math.pow(t / (t1 - t0), 2));
    for (let i = Math.floor(t0 * SR); i < Math.min(N, t1 * SR); i++) {
      const t = i / SR - t0, k = t / (t1 - t0);
      add(i, (bp(r() * 2 - 1, i) * 0.6 + Math.sin(2 * Math.PI * (260 + 520 * k) * t) * 0.08) * k * k * amp, Math.sin(t * 3) * 0.3);
    }
  };
  const motif = (t0, base, amp, step = BEAT / 2) => [0, 7, 9, 14].forEach((d, i) => pluck(t0 + i * step, base + d, amp, 0.25 * (i - 1.5), 4));

  // chords (E major world, the "guess" leans on suspended / added-note colours)
  const Emaj9 = [40, 52, 56, 59, 63, 66];
  const Cs9 = [37, 49, 52, 56, 59, 63]; // C#m9
  const Amaj7 = [33, 45, 52, 56, 61, 64];
  const Bsus = [35, 47, 52, 54, 59, 64];
  const Gs7 = [44, 51, 56, 60, 63]; // G#m-ish colour
  const Fsm9 = [42, 54, 57, 61, 64, 68];

  // S01 keyboard (0–9): soft pad + gentle keys pulse
  pad(0, 4.2, Emaj9, 0.03, 2);
  pad(4.2, 9.0, Amaj7, 0.032, 0.8);
  for (let t = 0.4, k = 0; t < 8.6; t += BEAT / 2, k++) pluck(t, [64, 66, 71, 68][k % 4] + (t > 4.2 ? 1 : 0) * 0, 0.022, k % 2 ? 0.45 : -0.45, 7);
  bell(f2s(254), 76, 0.05, 0); // Enter
  bell(f2s(254), 64, 0.04, -0.3);
  motif(f2s(438), 64, 0.045, 0.11); // words start appearing

  // S02 data hall (9–16): 16th-note digital arpeggio + riser into "The"
  pad(8.9, 15.0, Cs9, 0.034, 0.6);
  for (let t = 8.95, k = 0; t < 14.9; t += BEAT / 4, k++) {
    const ch = t < 12 ? Cs9 : Bsus;
    pluck(t, ch[1 + (k % 5)] + 12, 0.018 + 0.012 * Math.min(1, (t - 9) / 5), k % 2 ? 0.6 : -0.6, 12);
  }
  for (let t = 8.95; t < 14.9; t += BEAT) pluck(t, 25, 0.07, 0, 5);
  riser(f2s(778), f2s(898), 0.08);
  boom(f2s(898), 0.26);
  bell(f2s(898), 76, 0.06, 0);
  bell(f2s(898), 83, 0.03, 0.4);

  // S03 bridge over fog (16–27.6): airy, unresolved
  pad(15.8, 22.4, [37, 49, 56, 59, 63, 68], 0.03, 1.6);
  pad(22.4, 27.6, Amaj7, 0.03, 1.2);
  bell(f2s(1220), 71, 0.03, 0.5); // "no idea"
  bell(f2s(1307), 73, 0.025, -0.5); // "end"
  // each guess: three hesitant ticks, then the picked note
  const picks = [1479, 1531, 1576, 1619];
  picks.forEach((f, i) => {
    [0, 1, 2].forEach((k) => pluck(f2s(f - 24 + k * 5), 80 + k * 2, 0.012, k - 1, 14));
    pluck(f2s(f), [64, 66, 68, 71][i], 0.06, (i - 1.5) * 0.3, 4.5);
  });

  // S04 her (27.6–33): thin, playful; bright chord on "Incredibly well"
  pad(27.4, 30.6, [40, 52, 59, 66], 0.02, 0.4, 1);
  pluck(f2s(1657), 71, 0.04, 0.3, 6);
  pluck(f2s(1739), 73, 0.04, -0.3, 6);
  pluck(f2s(1760), 75, 0.035, 0.3, 6);
  pad(31.0, 33.2, Emaj9.map((n) => n + 12), 0.026, 0.15, 1.4);
  for (let k = 0; k < 8; k++) bell(f2s(1906) + k * 0.06, 76 + [0, 4, 7, 11, 12, 16, 19, 23][k], 0.012, -0.7 + k * 0.2);

  // S05 microscope (33–43): low drone, stabs on the part slams, shimmer on "hiding"
  pad(32.8, 38.6, [33, 45, 52, 57, 61], 0.034, 1.2);
  pad(38.6, 43.0, Fsm9, 0.032, 1.0);
  [0, 1, 2, 3, 4, 5].forEach((i) => pluck(f2s(2098 - 6 - (5 - i) * 7), 33 + i * 2, 0.06, 0, 6));
  boom(f2s(2092), 0.16);
  for (let k = 0; k < 14; k++) bell(f2s(2328) + k * 0.05, 80 + [0, 3, 7, 10, 12, 15, 19, 22, 24, 27, 31, 34, 36, 39][k], 0.009, -0.8 + k * 0.12);
  bell(f2s(2454), 68, 0.05, 0);

  // S06 title + route (43–49.2+): the motif, stated bold; launch on Enter
  pad(43.0, 48.0, Emaj9, 0.036, 0.25, 1.5);
  motif(f2s(2589), 64, 0.06, BEAT / 2);
  motif(f2s(2589) + BEAT * 2, 71, 0.045, BEAT / 2);
  for (let t = f2s(2758), k = 0; k < 7; k++) pluck(t + k * 0.083, [64, 66, 68, 71, 73, 76, 78][k], 0.035, -0.6 + k * 0.2, 6);
  riser(f2s(2831), f2s(2888), 0.06, 13);
  boom(f2s(2888), 0.16);
  pad(48.1, 51.0, Bsus, 0.032, 0.1, 2);

  // sub under everything
  const rootAt = (t) => (t < 4.2 ? 40 : t < 9 ? 33 : t < 15.8 ? 37 : t < 22.4 ? 37 : t < 27.6 ? 33 : t < 33 ? 40 : t < 38.6 ? 33 : t < 43 ? 42 : t < 48.1 ? 40 : 35);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    add(i, Math.sin(2 * Math.PI * midi(rootAt(t) - 12) * t) * 0.022 * Math.min(1, t / 2), 0);
  }
  const master = (t) => Math.min(1, (DUR - t) / 2.5);
  for (let i = 0; i < N; i++) { const m = master(i / SR); L[i] *= m; R[i] *= m; }
  writeWav("music-p1.wav", [L, R]);
}

music();

// Enter: a big mechanical clack with a sub thump
sfx("sfx-enter.wav", 0.7, (o, N) => {
  const r = mulberry32(21), hp = biquad("hp", 1800, 0.8);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const clack = run(hp, r() * 2 - 1) * Math.exp(-t * 90) + Math.sin(2 * Math.PI * 1900 * t) * Math.exp(-t * 120) * 0.4;
    const thump = Math.sin(2 * Math.PI * (110 * Math.exp(-t * 10) + 45) * t) * Math.exp(-t * 7) * Math.min(1, t * 600);
    o[i] = clack * 0.7 + thump * 0.8;
  }
});
// data chatter: fast bit-crunched ticks over a soft hum (the matrices churning)
sfx("sfx-matrix.wav", 3.0, (o, N) => {
  const r = mulberry32(22), bp = biquad("bp", 3200, 2);
  let next = 0, k = 0, f = 2000;
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    if (t >= next) { next = t + 0.018 + r() * 0.03; k = i; f = 1200 + r() * 3000; }
    const lt = (i - k) / SR;
    const e = Math.min(1, t / 0.2) * Math.min(1, (3 - t) / 0.5);
    o[i] = (Math.sign(Math.sin(2 * Math.PI * f * lt)) * Math.exp(-lt * 260) * 0.25 + run(bp, r() * 2 - 1) * 0.15 + Math.sin(2 * Math.PI * 110 * t) * 0.12) * e;
  }
});
// a word block landing on the bridge: hollow wooden knock
sfx("sfx-plank.wav", 0.45, (o, N) => {
  const r = mulberry32(23), bp = biquad("bp", 520, 3);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    o[i] = (run(bp, r() * 2 - 1) * 1.4 + Math.sin(2 * Math.PI * (240 * Math.exp(-t * 8) + 120) * t) * 0.6) * Math.exp(-t * 16) * Math.min(1, t * 1200);
  }
});
// microscope part locking in: metallic clunk with a ring
sfx("sfx-part.wav", 0.8, (o, N) => {
  const r = mulberry32(24), lp = biquad("lp", 1400, 0.9);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const ring = [612, 1388, 2210].reduce((a, f, j) => a + Math.sin(2 * Math.PI * f * t) * Math.exp(-t * (6 + j * 4)) / (j + 1.5), 0);
    o[i] = (run(lp, r() * 2 - 1) * Math.exp(-t * 40) * 0.8 + ring * 0.5 + Math.sin(2 * Math.PI * 70 * t) * Math.exp(-t * 12) * 0.6) * Math.min(1, t * 900);
  }
});
// pneumatic tube: suck + whoosh
sfx("sfx-tube.wav", 1.1, (o, N) => {
  const r = mulberry32(25), bp = sweep("bp", 1.5, (t) => 400 + 3000 * Math.exp(-Math.pow((t - 0.3) / 0.25, 2)));
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const e = Math.min(1, t / 0.08) * Math.exp(-Math.max(0, t - 0.3) * 4);
    o[i] = bp(r() * 2 - 1, i) * e;
  }
});
// a glint: bright two-note sparkle
sfx("sfx-glint.wav", 1.2, (o, N) => {
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const a = Math.sin(2 * Math.PI * 2637 * t) * Math.exp(-t * 6);
    const b = t > 0.08 ? Math.sin(2 * Math.PI * 3520 * (t - 0.08)) * Math.exp(-(t - 0.08) * 5) : 0;
    o[i] = (a + b) * 0.5 * Math.min(1, t * 2000);
  }
});
