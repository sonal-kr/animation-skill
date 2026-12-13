// Composes the original audio for Ask AI (video 4) Part 2, entirely in code (no samples, no licensing):
//   public/ask-ai/audio/music-p2.wav   (stereo, 48 kHz), t = 0 at global frame 2952 (49.20 s)
//   public/ask-ai/audio/sfx-{press,drawer,slice}.wav
// Mood: a mechanical factory groove for the token press, a light playful turn for the strawberry, a riffling
// arpeggio for the drawer wall, resolving on the "row of numbers" with the series' next-word motif.
// Deterministic: seeded PRNG, so every run writes identical files.
// Usage: node scripts/compose-ask-ai-audio-p2.mjs
import { SR, mulberry32, midi, biquad, run, sweep, writeWav, sfx, setOut } from "./audio-lib.mjs";
import fs from "node:fs";

fs.mkdirSync("public/ask-ai/audio", { recursive: true });
setOut("public/ask-ai/audio");
const START = 2952;
const f2s = (f) => (f - START) / 60; // global frame → seconds into this cue

function music() {
  const DUR = 45, N = Math.round(DUR * SR);
  const L = new Float32Array(N), R = new Float32Array(N);
  const add = (i, v, pan = 0) => { if (i >= 0 && i < N) { L[i] += v * 0.5 * (1 - pan); R[i] += v * 0.5 * (1 + pan); } };
  const BEAT = 60 / 100;

  const pad = (t0, t1, notes, amp, attack = 1.4, release = 2) => {
    for (let v = 0; v < notes.length; v++) {
      const f0 = midi(notes[v]);
      const pan = ((v % 3) - 1) * 0.5;
      for (let i = Math.max(0, Math.floor(t0 * SR)); i < Math.min(N, (t1 + release) * SR); i++) {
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
    for (let i = Math.max(0, Math.floor(t0 * SR)); i < Math.min(N, (t0 + 1.4) * SR); i++) {
      const t = i / SR - t0;
      const e = Math.exp(-t * decay) * Math.min(1, t * 400);
      add(i, (Math.sin(2 * Math.PI * f0 * t) + 0.35 * Math.sin(4 * Math.PI * f0 * t) + 0.12 * Math.sin(6 * Math.PI * f0 * t)) * e * amp, pan);
    }
  };
  const bell = (t0, n, amp, pan = 0.3) => {
    const f0 = midi(n);
    for (let i = Math.max(0, Math.floor(t0 * SR)); i < Math.min(N, (t0 + 3) * SR); i++) {
      const t = i / SR - t0;
      const s = [1, 2.76, 5.4].reduce((a, r, j) => a + Math.sin(2 * Math.PI * f0 * r * t) * Math.exp(-t * (2 + j * 2.2)) / (j + 1), 0);
      add(i, s * amp * Math.min(1, t * 300), pan);
    }
  };
  const boom = (t0, amp) => {
    const r = mulberry32(5), lp = biquad("lp", 180, 0.8);
    for (let i = Math.max(0, Math.floor(t0 * SR)); i < Math.min(N, (t0 + 3) * SR); i++) {
      const t = i / SR - t0;
      const f = 48 * Math.exp(-t * 0.6) + 30;
      add(i, (Math.sin(2 * Math.PI * f * t) * 0.9 + run(lp, r() * 2 - 1) * 0.5) * Math.exp(-t * 1.5) * Math.min(1, t * 200) * amp, 0);
    }
  };
  // soft mechanical tick (closed hat / machine clack), for the factory groove
  const tick = (t0, amp, pan, seed) => {
    const r = mulberry32(seed), hp = biquad("hp", 5200, 0.9);
    for (let i = Math.max(0, Math.floor(t0 * SR)); i < Math.min(N, (t0 + 0.08) * SR); i++) {
      const t = i / SR - t0;
      add(i, run(hp, r() * 2 - 1) * Math.exp(-t * 70) * amp, pan);
    }
  };
  const knock = (t0, amp) => {
    for (let i = Math.max(0, Math.floor(t0 * SR)); i < Math.min(N, (t0 + 0.3) * SR); i++) {
      const t = i / SR - t0;
      add(i, Math.sin(2 * Math.PI * (90 * Math.exp(-t * 18) + 48) * t) * Math.exp(-t * 14) * Math.min(1, t * 800) * amp, 0);
    }
  };
  const riser = (t0, t1, amp, seed = 9) => {
    const r = mulberry32(seed), bp = sweep("bp", 2, (t) => 300 + 2800 * Math.pow(t / (t1 - t0), 2));
    for (let i = Math.max(0, Math.floor(t0 * SR)); i < Math.min(N, t1 * SR); i++) {
      const t = i / SR - t0, k = t / (t1 - t0);
      add(i, (bp(r() * 2 - 1, i) * 0.6 + Math.sin(2 * Math.PI * (260 + 520 * k) * t) * 0.08) * k * k * amp, Math.sin(t * 3) * 0.3);
    }
  };
  const motif = (t0, base, amp, step = BEAT / 2) => [0, 7, 9, 14].forEach((d, i) => pluck(t0 + i * step, base + d, amp, 0.25 * (i - 1.5), 4));

  const Emaj9 = [40, 52, 56, 59, 63, 66];
  const Cs9 = [37, 49, 52, 56, 59, 63];
  const Amaj7 = [33, 45, 52, 56, 61, 64];
  const Bsus = [35, 47, 52, 54, 59, 64];
  const Fsm9 = [42, 54, 57, 61, 64, 68];

  // P1 ended on a Bsus pad; carry it over the seam
  pad(0, 1.0, Bsus, 0.03, 0.05, 1.5);
  // chapter card ("First surprise")
  boom(f2s(2975), 0.18);
  bell(f2s(2975), 76, 0.05, 0);
  bell(f2s(2990), 83, 0.035, 0.4);

  // S07 factory groove (1.3 s → 16.3 s): kick-ish knocks on the beat, ticks on 8ths, a pumping C#m pad
  const g0 = f2s(3040), g1 = f2s(3920);
  pad(g0, f2s(3420), Cs9, 0.03, 0.6);
  pad(f2s(3420), f2s(3700), Amaj7, 0.03, 0.5);
  pad(f2s(3700), g1, Fsm9, 0.03, 0.5);
  for (let t = g0, k = 0; t < g1; t += BEAT / 2, k++) {
    tick(t, 0.05 + (k % 2 ? 0 : 0.02), k % 2 ? 0.5 : -0.5, 100 + k);
    if (k % 2 === 0) knock(t, k % 4 === 0 ? 0.11 : 0.06);
    const ch = t < f2s(3420) ? Cs9 : t < f2s(3700) ? Amaj7 : Fsm9;
    if (k % 2 === 1) pluck(t, ch[1 + ((k >> 1) % 5)] + 12, 0.016, k % 4 === 1 ? 0.5 : -0.5, 9);
  }
  boom(f2s(3267), 0.24); // the press slams
  bell(f2s(3267), 80, 0.04, 0);
  motif(f2s(3359), 61, 0.04, 0.1); // "called tokens"
  [3482, 3537, 3636].forEach((f, i) => bell(f2s(f), [73, 76, 80][i], 0.04, (i - 1) * 0.5)); // the three bays
  [0, 1, 2].forEach((k) => pluck(f2s(3749 + k * 16), 73 + k * 2, 0.04, 0, 6)); // common words pass ✓
  pluck(f2s(3840), 49, 0.05, 0, 3); // rare word jams
  bell(f2s(3877), 85, 0.03, 0.3); // laser
  [0, 1, 2].forEach((k) => pluck(f2s(3905 + k * 7), 76 + k * 3, 0.035, (k - 1) * 0.4, 6));

  // S08 strawberry (16.3 s → 32 s): light, playful, E major; plucks on each spelled letter
  pad(f2s(3911), f2s(4390), Emaj9.map((n) => n + 12), 0.022, 0.4);
  for (let t = f2s(3930), k = 0; t < f2s(4390); t += BEAT, k++) pluck(t, [52, 56, 59, 56][k % 4], 0.03, 0, 4);
  bell(f2s(4070), 71, 0.03, -0.4); // three chunks
  [[4178, 64], [4202, 66], [4214, 68], [4246, 71], [4264, 73], [4314, 76]].forEach(([f, n]) => pluck(f2s(f), n, 0.06, 0, 5));
  [76, 80, 83].forEach((n, i) => bell(f2s(4318) + i * 0.05, n, 0.03, (i - 1) * 0.5));
  // the famous mistake: a wry descending figure, then a stamp
  pad(f2s(4400), f2s(4700), [33, 45, 52, 57, 60], 0.024, 0.5);
  [71, 69, 68, 64].forEach((n, i) => pluck(f2s(4540) + i * 0.16, n, 0.04, 0.3 - i * 0.2, 5));
  knock(f2s(4614), 0.2);
  // "it never saw the letters" → three bright r's, "only the chunks" → a low chord lock
  [0, 1, 2].forEach((k) => bell(f2s(4756) + k * 0.09, 83 + k * 2, 0.03, (k - 1) * 0.5));
  pad(f2s(4710), f2s(4880), Bsus, 0.028, 0.3);
  boom(f2s(4817), 0.12);

  // S09 drawer wall (32 s → 42.6 s): riffling 16ths, a pluck per drawer, riser into 100,000+, resolve on the row
  pad(f2s(4840), f2s(5120), Cs9, 0.03, 0.6);
  pad(f2s(5120), f2s(5330), Amaj7, 0.032, 0.4);
  for (let t = f2s(4850), k = 0; t < f2s(5330); t += BEAT / 4, k++) {
    const ch = t < f2s(5120) ? Cs9 : Amaj7;
    pluck(t, ch[1 + (k % 5)] + 12, 0.012 + 0.01 * Math.min(1, (t - f2s(4850)) / 6), k % 2 ? 0.6 : -0.6, 13);
  }
  [4898, 4950, 4983, 5004, 5036, 5068].forEach((f, i) => pluck(f2s(f + 26), [64, 66, 68, 71, 73, 76][i], 0.05, (i - 2.5) * 0.2, 5));
  riser(f2s(5160), f2s(5250), 0.06, 17);
  boom(f2s(5250), 0.14);
  bell(f2s(5250), 80, 0.04, 0);
  pad(f2s(5330), 44, Emaj9, 0.034, 0.25, 2);
  motif(f2s(5440), 64, 0.055, BEAT / 2);
  [0, 1, 2, 3, 4, 5].forEach((i) => bell(f2s(5465 + i * 4), 76 + [0, 2, 4, 7, 9, 11][i], 0.018, -0.6 + i * 0.24));

  const rootAt = (t) => (t < f2s(3040) ? 35 : t < f2s(3420) ? 37 : t < f2s(3700) ? 33 : t < f2s(3911) ? 42 : t < f2s(4400) ? 40 : t < f2s(4710) ? 33 : t < f2s(4880) ? 35 : t < f2s(5120) ? 37 : t < f2s(5330) ? 33 : 40);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    add(i, Math.sin(2 * Math.PI * midi(rootAt(t) - 12) * t) * 0.022, 0);
  }
  const master = (t) => Math.min(1, (DUR - t) / 2.5);
  for (let i = 0; i < N; i++) { const m = master(i / SR); L[i] *= m; R[i] *= m; }
  writeWav("music-p2.wav", [L, R]);
}

music();

// hydraulic press: hiss down, a heavy metal slam with ring, sub thump
sfx("sfx-press.wav", 1.4, (o, N) => {
  const r = mulberry32(31), hp = biquad("hp", 2500, 0.7), lp = biquad("lp", 900, 0.8);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const hiss = run(hp, r() * 2 - 1) * Math.min(1, t / 0.05) * Math.exp(-t * 9) * 0.3;
    const ts = t - 0.12;
    const slam = ts > 0 ? (run(lp, r() * 2 - 1) * Math.exp(-ts * 30) * 1.2 + [180, 433, 911].reduce((a, f, j) => a + Math.sin(2 * Math.PI * f * ts) * Math.exp(-ts * (5 + j * 5)) / (j + 1.4), 0) * 0.5 + Math.sin(2 * Math.PI * (70 * Math.exp(-ts * 8) + 38) * ts) * Math.exp(-ts * 6)) * Math.min(1, ts * 1500) : 0;
    o[i] = hiss + slam * 0.8;
  }
});
// drawer: a short wooden slide out, then a soft clunk
sfx("sfx-drawer.wav", 0.6, (o, N) => {
  const r = mulberry32(32), bp = sweep("bp", 2.5, (t) => 700 + 900 * t);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const slide = bp(r() * 2 - 1, i) * Math.min(1, t / 0.03) * Math.exp(-Math.max(0, t - 0.1) * 30) * 0.7;
    const tc = t - 0.16;
    const clunk = tc > 0 ? Math.sin(2 * Math.PI * (300 * Math.exp(-tc * 20) + 140) * tc) * Math.exp(-tc * 22) * Math.min(1, tc * 1200) : 0;
    o[i] = slide + clunk * 0.7;
  }
});
// slice: a fast bright swish with a juicy tail (fruit cut into a block)
sfx("sfx-slice.wav", 0.5, (o, N) => {
  const r = mulberry32(33), bp = sweep("bp", 3, (t) => 5500 - 4000 * Math.min(1, t / 0.12));
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const sw = bp(r() * 2 - 1, i) * Math.min(1, t / 0.015) * Math.exp(-t * 18);
    const pop = Math.sin(2 * Math.PI * (520 * Math.exp(-t * 14) + 180) * t) * Math.exp(-t * 20) * 0.4;
    o[i] = sw * 0.9 + pop;
  }
});
