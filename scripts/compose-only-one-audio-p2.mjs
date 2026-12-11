// Composes the original audio for Only One Part 2, entirely in code (no samples, no licensing):
//   public/only-one/audio/music-p2.wav   t = 0 at global frame 2684 (44.733 s)
//     S06 spy wall: low D-minor pulse, soft clock ticks, stabs on the cards, boom + the "one machine" motif on the title
//     S07 printing with light: warm F/Bb arpeggios, shimmer when the lamp fires, a bell on the exposure, wash/etch/repeat
//     S08 skyscraper + projector: a rising pluck per layer, a playful bounce under her line, a dry stop on "Basically.",
//         then a swell and the motif up high on "a few billion times more precise"
//   public/only-one/audio/sfx-{clack,fan,plate}.wav
// Deterministic: seeded PRNG, so every run writes identical files.
// Usage: node scripts/compose-only-one-audio-p2.mjs
import { SR, mulberry32, midi, biquad, run, sweep, writeWav, sfx, setOut } from "./audio-lib.mjs";

setOut("public/only-one/audio");
const T0 = 2684;
const g2s = (g) => (g - T0) / 60; // global frame → seconds into this cue

function music() {
  const DUR = 47.5, N = Math.round(DUR * SR);
  const L = new Float32Array(N), R = new Float32Array(N);
  const add = (i, v, pan = 0) => { if (i >= 0 && i < N) { L[i] += v * 0.5 * (1 - pan); R[i] += v * 0.5 * (1 + pan); } };

  const pad = (t0, t1, notes, amp, attack = 1.4, release = 2) => {
    for (let v = 0; v < notes.length; v++) {
      const f0 = midi(notes[v]);
      const pan = ((v % 3) - 1) * 0.5;
      for (let i = Math.max(0, Math.floor(t0 * SR)); i < Math.min(N, (t1 + release) * SR); i++) {
        const t = i / SR - t0;
        const env = Math.min(1, t / attack) * Math.min(1, Math.max(0, (t1 + release - t0 - t) / release));
        let s = 0;
        for (let h = 1; h <= 4; h++) {
          const det = 1 + (h % 2 ? 0.0016 : -0.0013);
          s += (Math.sin(2 * Math.PI * f0 * h * det * t + v) + Math.sin(2 * Math.PI * (f0 * h) / det * t)) / (h * h * 1.6);
        }
        add(i, s * env * amp * (0.85 + 0.15 * Math.sin(2 * Math.PI * 0.13 * (i / SR) + v)), pan);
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
  const boom = (t0, amp, seed = 5) => {
    const r = mulberry32(seed), lp = biquad("lp", 180, 0.8);
    for (let i = Math.floor(t0 * SR); i < Math.min(N, (t0 + 3.5) * SR); i++) {
      const t = i / SR - t0;
      const f = 46 * Math.exp(-t * 0.6) + 30;
      add(i, (Math.sin(2 * Math.PI * f * t) * 0.9 + run(lp, r() * 2 - 1) * 0.5) * Math.exp(-t * 1.4) * Math.min(1, t * 200) * amp, 0);
    }
  };
  const riser = (t0, t1, amp, seed = 9) => {
    const r = mulberry32(seed), bp = sweep("bp", 2, (t) => 300 + 2600 * Math.pow(t / (t1 - t0), 2));
    for (let i = Math.floor(t0 * SR); i < Math.min(N, t1 * SR); i++) {
      const t = i / SR - t0, k = t / (t1 - t0);
      add(i, (bp(r() * 2 - 1, i) * 0.6 + Math.sin(2 * Math.PI * (220 + 440 * k) * t) * 0.08) * k * k * amp, Math.sin(t * 3) * 0.3);
    }
  };
  const stab = (t0, notes, amp, bright = 7) => {
    for (const n of notes) {
      const f0 = midi(n);
      for (let i = Math.floor(t0 * SR); i < Math.min(N, (t0 + 0.9) * SR); i++) {
        const t = i / SR - t0;
        const e = Math.min(1, t * 120) * Math.exp(-t * 4.2);
        let s = 0;
        for (let h = 1; h <= bright; h++) s += Math.sin(2 * Math.PI * f0 * h * t) / h;
        add(i, s * e * amp, 0);
      }
    }
  };
  const tick = (t0, amp, pan, seed) => {
    const r = mulberry32(seed), hp = biquad("hp", 3500, 0.8);
    for (let i = Math.floor(t0 * SR); i < Math.min(N, (t0 + 0.05) * SR); i++) {
      const t = i / SR - t0;
      add(i, run(hp, r() * 2 - 1) * Math.exp(-t * 180) * amp, pan);
    }
  };
  const motif = (t0, base, amp, step = 0.16) => [0, 7, 10, 7].forEach((d, i) => pluck(t0 + i * step, base + d, amp, 0.2 * (i - 1.5), 4));

  // ── S06 · the spy wall (0 → 12.9 s): D minor, low pulse at 72 bpm, clock ticks ──
  const Dm = [38, 50, 57, 60, 65];
  const Bb = [34, 50, 53, 58, 62];
  const Gm = [31, 50, 55, 58, 62];
  const A7 = [33, 49, 52, 57, 61];
  pad(0, 4.2, Dm, 0.034, 0.3, 1.2); // carries Part 1's strobe pad across the seam
  pad(3.6, 6.8, Bb, 0.032, 1.0);
  pad(6.6, 9.6, Gm, 0.034, 1.0);
  pad(9.0, 10.4, A7, 0.036, 0.6, 0.8);
  const PULSE = 60 / 72;
  for (let t = 0.6, k = 0; t < 9.9; t += PULSE / 2, k++) {
    const root = t < 4.2 ? 38 : t < 6.8 ? 34 : t < 9.6 ? 31 : 33;
    if (k % 2 === 0) pluck(t, root, 0.07, 0, 7);
    tick(t, k % 2 ? 0.05 : 0.08, k % 2 ? 0.5 : -0.5, 100 + k);
  }
  // card stabs (spies, sanctions, secret labs): low, dissonant, rising a step each
  stab(g2s(2842 + 10), [38, 50, 53, 56], 0.022, 5);
  stab(g2s(2874 + 10), [40, 52, 55, 58], 0.022, 5);
  stab(g2s(2926 + 14), [41, 53, 56, 60], 0.024, 5);
  // "impossible to copy?" lifts on a riser into the title
  riser(g2s(3150), g2s(3284), 0.07);
  // the title: boom + the motif broad, bells
  const TT = g2s(3286);
  boom(TT, 0.24);
  pad(TT, 13.2, [38, 50, 57, 62, 66, 69], 0.042, 0.2, 1.6);
  motif(TT + 0.1, 62, 0.07, 0.22);
  motif(TT + 0.1, 74, 0.035, 0.22);
  [0, 7, 10, 7, 12].forEach((d, i) => bell(TT + 0.1 + i * 0.22, 74 + d, 0.028, -0.4 + i * 0.2));

  // ── S07 · printing with light (12.9 → 30.8 s): warm F / Bb / C / Dm, arpeggio at 100 bpm ──
  const F = [41, 53, 57, 60, 65, 69];
  const Bbm7 = [46, 53, 57, 62, 65, 69];
  const Csus = [48, 55, 60, 62, 67, 72];
  const Dm9 = [50, 57, 60, 64, 65, 69];
  const FIRST = g2s(3467);
  bell(FIRST, 77, 0.05, 0); // light behind the letters
  bell(FIRST, 72, 0.04, -0.3);
  bell(FIRST + 0.05, 81, 0.03, 0.3);
  const chord7 = (t) => (t < 18 ? F : t < 22.5 ? Bbm7 : t < 26.4 ? Csus : t < 28.9 ? Dm9 : F);
  pad(FIRST, 18.2, F, 0.03, 1.2);
  pad(18.0, 22.7, Bbm7, 0.032);
  pad(22.5, 26.6, Csus, 0.032);
  pad(26.4, 29.1, Dm9, 0.034, 0.4);
  pad(28.9, 31.6, F, 0.032, 0.6);
  const BEAT = 60 / 100;
  for (let t = FIRST + BEAT * 2, k = 0; t < 30.6; t += BEAT / 2, k++) {
    const ch = chord7(t);
    const lift = t > g2s(3777) ? 12 : 0;
    pluck(t, ch[1 + (k % 5)] + (k % 5 === 4 ? lift : 0), 0.026 + (lift ? 0.008 : 0), k % 2 ? 0.45 : -0.45, 6);
  }
  // lamp fires: shimmer cascade
  for (let k = 0; k < 12; k++) bell(g2s(3777) + k * 0.07, 77 + [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 26][k], 0.011, -0.85 + k * 0.15);
  // the beam narrows through the lens: a descending glide of plucks
  [84, 81, 77, 74, 72].forEach((n, i) => pluck(g2s(3865) + i * 0.12, n, 0.03, 0.3 - i * 0.15, 6));
  // exposure: a bright bell + low resolve
  bell(g2s(4267), 72, 0.06, 0);
  bell(g2s(4267), 84, 0.03, 0.3);
  pluck(g2s(4267), 41, 0.07, 0, 3);
  // wash, etch, repeat: three rising plucks, then step-and-repeat ticks
  [[4420, 69], [4451, 72], [4488, 77]].forEach(([g, n], i) => { pluck(g2s(g), n, 0.05, i - 1, 5); pluck(g2s(g), n - 12, 0.04, 0, 5); });
  for (let k = 1; k <= 14; k++) pluck(g2s(3456 + 1034 + k * 2.6), 84 + (k % 3) * 2, 0.013, k % 2 ? 0.6 : -0.6, 14);

  // ── S08 · the skyscraper and the projector (30.8 → 42.9 s) ──
  // one rising pluck per layer (same accelerating schedule as the picture)
  const first = 4530 + (4554 - 4530) - 6, last = 4530 + (4699 - 4530) - 10;
  const scale = [0, 2, 4, 7, 9];
  for (let i = 1; i < 44; i++) {
    const g = first + (last - first) * Math.pow((i - 1) / 43, 0.72);
    const n = 53 + scale[i % 5] + 12 * Math.floor(i / 5) * 0.5;
    pluck(g2s(g), Math.round(n), 0.022 + i * 0.0004, (i % 2) * 0.8 - 0.4, 9);
  }
  pad(g2s(4554), g2s(4699), [41, 53, 57, 60, 65], 0.026, 0.8, 0.6);
  // "skyscraper": a full chord hit
  stab(g2s(4699), [53, 57, 60, 65, 69, 72], 0.02);
  bell(g2s(4699), 81, 0.03, 0.2);
  // her line: light bouncy staccato in F
  pad(g2s(4740), g2s(4990), [41, 57, 60, 64, 69], 0.022, 0.4, 0.4);
  for (let t = g2s(4760), k = 0; t < g2s(4990); t += 0.3, k++) pluck(t, [65, 69, 72, 69, 67, 70, 74, 70][k % 8], 0.024, k % 2 ? 0.4 : -0.4, 8);
  for (let t = g2s(4760), k = 0; t < g2s(4990); t += 0.6, k++) pluck(t, [41, 46, 48, 41][k % 4], 0.04, 0, 5);
  // "Basically.": everything stops; one dry low note
  pluck(g2s(5000), 41, 0.06, 0, 3.5);
  // "Just a few billion times more precise": swell, then the motif up high with bells
  riser(g2s(5070), g2s(5129), 0.05, 13);
  pad(g2s(5125), 46.0, [41, 53, 60, 65, 69, 72, 76], 0.036, 0.25, 2.4);
  motif(g2s(5129), 77, 0.05, 0.18);
  [0, 7, 10, 7, 12, 19].forEach((d, i) => bell(g2s(5129) + i * 0.18, 77 + d, 0.018, -0.5 + i * 0.2));
  bell(g2s(5203), 89, 0.02, 0.3); // "precise": a tiny high glint

  // sub under the S06/S07 sections
  for (let i = 0; i < 30.6 * SR; i++) {
    const t = i / SR;
    const root = t < 4.2 ? 38 : t < 6.8 ? 34 : t < 9.6 ? 31 : t < 12.9 ? 38 : chord7(t)[0];
    add(i, Math.sin(2 * Math.PI * midi(root - (root > 45 ? 12 : 0)) * t) * 0.024 * Math.min(1, t / 0.6), 0);
  }
  const master = (t) => Math.min(1, (DUR - t) / 3);
  for (let i = 0; i < N; i++) { const m = master(i / SR); L[i] *= m; R[i] *= m; }
  writeWav("music-p2.wav", [L, R]);
}

music();

// carousel projector advancing a slide: a plastic clack + the tray's ratchet
sfx("sfx-clack.wav", 0.45, (o, N) => {
  const r = mulberry32(81), bp = biquad("bp", 1800, 2.5), lp = biquad("lp", 600, 0.8);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const k1 = Math.exp(-t * 90), t2 = t - 0.11, k2 = t2 > 0 ? Math.exp(-t2 * 70) : 0;
    o[i] = run(bp, r() * 2 - 1) * (k1 + 0.7 * k2) + run(lp, r() * 2 - 1) * k1 * 0.6 + Math.sin(2 * Math.PI * 140 * t) * k1 * 0.4;
  }
});
// projector fan + lamp hum (loopable bed, 6 s)
sfx("sfx-fan.wav", 6, (o, N) => {
  const r = mulberry32(91), lp = biquad("lp", 900, 0.7), bp = biquad("bp", 240, 3);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const e = Math.min(1, t / 0.4) * Math.min(1, (6 - t) / 0.8);
    const n = r() * 2 - 1;
    o[i] = (run(lp, n) * 0.5 + run(bp, n) * 0.6 + Math.sin(2 * Math.PI * 120 * t) * 0.12) * e * (0.9 + 0.1 * Math.sin(2 * Math.PI * 23 * t));
  }
});
// a heavy steel plate lifting away: low scrape that rises
sfx("sfx-plate.wav", 0.9, (o, N) => {
  const r = mulberry32(97), bp = sweep("bp", 3, (t) => 200 + 900 * t);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    o[i] = (bp(r() * 2 - 1, i) * 0.8 + Math.sin(2 * Math.PI * (70 + 30 * t) * t) * 0.3) * Math.min(1, t * 30) * Math.exp(-t * 3.2);
  }
});
