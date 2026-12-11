// Composes the original audio for Only One Part 4, entirely in code (no samples, no licensing):
//   public/only-one/audio/music-p4.wav   t = 0 at global frame 7890 (131.5 s)
//     S13 the loupe + the hair: Part 3's "Extreme ultraviolet" chord rings on; a glassy D-minor wonder for the
//         13 nm lines, a quick rising run while 6,000 lines stack, a warm F add9 resolve on "human hair"
//     S14 the beam dies: the music falls away on "one problem" (low A + Eb), a hesitant C-minor pizzicato,
//         dull stabs on "glass" and "air", a quizzical two-note rise on her "air?", a deadpan horn on "Nope."
//     S15 inside the machine: a bright shimmer for the x-ray, a sinking sub as the pump empties it, a cold thin
//         pad for the vacuum, a sour stab on "absorb", one ascending bell per mirror, then a suspended mystery
//         chord with a slow heartbeat under the empty "?" that stays unresolved into Part 5
//   public/only-one/audio/sfx-{fizzle,pump,mirror}.wav
// Deterministic: seeded PRNG, so every run writes identical files.
// Usage: node scripts/compose-only-one-audio-p4.mjs
import { SR, mulberry32, midi, biquad, run, sweep, writeWav, sfx, setOut } from "./audio-lib.mjs";

setOut("public/only-one/audio");
const T0 = 7890;
const g2s = (g) => (g - T0) / 60;

function music() {
  const DUR = 44.0, N = Math.round(DUR * SR);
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
  const stab = (t0, notes, amp, bright = 7, len = 0.9) => {
    for (const n of notes) {
      const f0 = midi(n);
      for (let i = Math.floor(t0 * SR); i < Math.min(N, (t0 + len) * SR); i++) {
        const t = i / SR - t0;
        const e = Math.min(1, t * 120) * Math.exp(-t * 4.2);
        let s = 0;
        for (let h = 1; h <= bright; h++) s += Math.sin(2 * Math.PI * f0 * h * t) / h;
        add(i, s * e * amp, 0);
      }
    }
  };
  // a soft brass-ish "wah" that slides (the comic horn under the paint roller)
  const horn = (t0, n0, n1, dur, amp, pan = 0) => {
    const lp = sweep("lp", 1.2, (t) => 400 + 1400 * Math.sin(Math.min(1, t / dur) * Math.PI));
    let ph = 0;
    for (let i = Math.floor(t0 * SR); i < Math.min(N, (t0 + dur + 0.2) * SR); i++) {
      const t = i / SR - t0, k = Math.min(1, t / dur);
      const f = midi(n0 + (n1 - n0) * k * k) * (1 + 0.012 * Math.sin(2 * Math.PI * 5.5 * t));
      ph += (2 * Math.PI * f) / SR;
      const saw = ((ph / Math.PI) % 2) - 1;
      const e = Math.min(1, t * 20) * Math.min(1, Math.max(0, (dur + 0.2 - t) / 0.25));
      add(i, lp(saw, i) * e * amp, pan);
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

  // ── S13 · the EUV chord rings on; the loupe, 13 nm (0 → 3.9 s) ──
  pad(0, 2.0, [38, 50, 57, 62, 65, 69, 74], 0.034, 0.05, 2.6);
  pad(g2s(7930), g2s(8130), [38, 50, 57, 60, 64, 65], 0.026, 1.2, 1.0); // Dm9
  for (let k = 0, t = g2s(7905); t < g2s(8118); t += 0.18, k++) pluck(t, [81, 84, 88, 89, 88, 84][k % 6], 0.011, k % 2 ? 0.6 : -0.6, 12);
  [0, 4, 7, 11].forEach((d, i) => bell(g2s(7975) + i * 0.07, 76 + d, 0.012, -0.4 + i * 0.25)); // the loupe slides in
  bell(g2s(8011), 81, 0.04, 0.2); // "13"
  bell(g2s(8011), 93, 0.015, -0.2);

  // ── S13 · the hair, 6,000 lines, "human hair" (3.8 → 10.4 s) ──
  pad(g2s(8112), g2s(8300), [34, 46, 53, 57, 60, 65], 0.028, 0.6, 0.8); // Bbmaj9
  pluck(g2s(8124), 46, 0.05, 0, 3);
  const RUN = [65, 67, 69, 72, 74, 77, 79, 81, 84, 86, 89, 91, 93, 96, 98, 101];
  RUN.forEach((n, k) => pluck(g2s(8202) + (k * 5.4) / 60, n, 0.016, -0.7 + k * 0.09, 12));
  stab(g2s(8285), [53, 57, 60, 65, 69, 72], 0.014); // 6,000 lands
  riser(g2s(8330), g2s(8418), 0.03, 41);
  pad(g2s(8416), g2s(8500), [41, 53, 60, 64, 67, 69, 72], 0.034, 0.3, 1.2); // F add9: human hair
  [0, 7, 12, 16, 19].forEach((d, i) => bell(g2s(8420) + i * 0.09, 72 + d, 0.02, -0.5 + i * 0.25));
  pluck(g2s(8420), 41, 0.06, 0, 3);

  // ── S14 · one problem (10.6 → 18.1 s) ──
  const OP = g2s(8556);
  boom(OP, 0.12, 13);
  stab(OP + 0.1, [33, 39, 45], 0.02, 5, 1.4);
  pad(OP, g2s(9190), [33, 45, 51, 55], 0.022, 0.6, 1.0); // A + Eb: something's wrong
  const PZ = [48, 51, 55, 51, 50, 51, 55, 58];
  for (let k = 0, t = g2s(8612); t < g2s(9180); t += 0.4, k++) {
    pluck(t, PZ[k % 8], 0.03, k % 2 ? 0.35 : -0.35, 8);
    if (k % 2 === 0) pluck(t, 36, 0.035, 0, 6);
  }
  stab(g2s(8905), [44, 47, 50], 0.018, 4, 0.5); // glass
  stab(g2s(8950), [43, 46, 49], 0.018, 4, 0.5); // air
  stab(g2s(9137), [42, 45, 48, 51], 0.014, 4, 0.6); // eat it

  // ── S14 · her line, "Nope." (18.4 → 25 s) ──
  pad(g2s(9196), g2s(9360), [36, 48, 55, 58, 62], 0.016, 0.6, 0.6);
  pluck(g2s(9210), 60, 0.026, -0.3, 6); // "Wait,"
  pluck(g2s(9302), 67, 0.03, 0.2, 5); // "air?"
  pluck(g2s(9318), 74, 0.03, 0.4, 5);
  horn(g2s(9366), 46, 40, 0.7, 0.03, 0); // "Nope."

  // ── S15 · x-ray, the pump, the vacuum (25 → 30 s) ──
  [0, 2, 4, 7, 9, 12, 14, 16].forEach((d, i) => bell(g2s(9412) + i * 0.08, 76 + d, 0.013, -0.7 + i * 0.2));
  pad(g2s(9400), g2s(9500), [40, 52, 59, 64, 66], 0.024, 0.6, 0.8); // Em add9
  {
    const r = mulberry32(77), lp = biquad("lp", 140, 0.8);
    const a = g2s(9490), b = g2s(9575);
    for (let i = Math.floor(a * SR); i < b * SR; i++) {
      const t = i / SR - a, k = t / (b - a);
      const f = 70 - 42 * k;
      add(i, (Math.sin(2 * Math.PI * f * t) * 0.6 + run(lp, r() * 2 - 1) * 0.4) * Math.sin(Math.PI * k) * 0.06, 0);
    }
  }
  pad(g2s(9541), g2s(9610), [64, 71, 74, 78], 0.016, 0.3, 0.8); // vacuum: cold and thin
  bell(g2s(9541), 90, 0.02, 0.4);

  // ── S15 · no lenses (30.2 → 31.9 s) ──
  pad(g2s(9600), g2s(9734), [40, 46, 52, 55], 0.022, 0.4, 0.4);
  for (let k = 0, t = g2s(9618); t < g2s(9726); t += 0.25, k++) pluck(t, [52, 53][k % 2], 0.03, 0, 7);
  stab(g2s(9713), [46, 47, 52, 53], 0.02, 6, 0.8); // absorb

  // ── S15 · only mirrors (32 → 34 s): one bell per mirror, then E maj9 ──
  const MIR = [64, 66, 68, 71, 73, 76, 78, 80, 83, 85, 88];
  MIR.forEach((n, k) => bell(g2s(9738 + k * 7), n, 0.022, -0.7 + k * 0.14));
  pad(g2s(9780), g2s(9870), [40, 52, 59, 63, 66, 68], 0.03, 0.2, 1.2);
  pluck(g2s(9786), 40, 0.05, 0, 3);

  // ── S15 · make the light itself: suspended mystery + heartbeat, unresolved into Part 5 (34.6 → 44 s) ──
  pad(g2s(9860), DUR - 0.4, [33, 45, 52, 57, 59, 64], 0.028, 1.6, 2.5); // A sus2
  for (let t = g2s(9880); t < DUR - 1; t += 0.8) { pluck(t, 33, 0.05, 0, 5); pluck(t + 0.16, 33, 0.03, 0, 6); }
  bell(g2s(9961), 76, 0.04, 0); // the "?"
  bell(g2s(9961), 83, 0.02, 0.3);
  [[10134, 71], [10157, 69], [10194, 64]].forEach(([g, n]) => pluck(g2s(g), n, 0.03, 0, 3.5)); // candidates go grey
  riser(g2s(10180), g2s(10283), 0.04, 55);
  bell(g2s(10228), 88, 0.025, -0.3);

  const master = (t) => Math.min(1, (DUR - t) / 2.5);
  for (let i = 0; i < N; i++) { const m = master(i / SR); L[i] *= m; R[i] *= m; }
  writeWav("music-p4.wav", [L, R]);
}

music();

// the beam dying in air: a bright crackle that thins out and fizzles (0.9 s)
sfx("sfx-fizzle.wav", 0.9, (o, N) => {
  const r = mulberry32(211), bp = sweep("bp", 2.5, (t) => 5200 - 4200 * Math.min(1, t / 0.9)), hp = biquad("hp", 3000, 0.7);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const e = Math.min(1, t * 300) * Math.exp(-t * 3.2);
    const crackle = r() > 0.97 - 0.2 * Math.exp(-t * 5) ? (r() * 2 - 1) * 2 : 0;
    o[i] = (bp(r() * 2 - 1, i) * 0.5 + run(hp, crackle) * 0.6) * e + Math.sin(2 * Math.PI * (1800 - 1200 * t) * t) * 0.08 * Math.exp(-t * 8);
  }
});
// turbo pump: a whine that spins up while a hiss drains away (1.6 s)
sfx("sfx-pump.wav", 1.6, (o, N) => {
  const r = mulberry32(221), lp = sweep("lp", 0.9, (t) => 3000 - 2400 * Math.min(1, t / 1.6));
  let ph = 0;
  for (let i = 0; i < N; i++) {
    const t = i / SR, k = t / 1.6;
    const f = 300 + 1500 * (1 - Math.exp(-t * 2.5));
    ph += (2 * Math.PI * f) / SR;
    const e = Math.min(1, t / 0.15) * Math.min(1, (1.6 - t) / 0.4);
    o[i] = (Math.sin(ph) * 0.18 + Math.sin(ph * 2.01) * 0.06 + lp(r() * 2 - 1, i) * 0.5 * (1 - k)) * e;
  }
});
// a mirror snapping into its mount: a bright glassy "shing" with a tiny click (0.6 s)
sfx("sfx-mirror.wav", 0.6, (o, N) => {
  const r = mulberry32(231), hp = biquad("hp", 4000, 0.8);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const click = run(hp, r() * 2 - 1) * Math.exp(-t * 400);
    const ring = [1, 2.4, 4.1].reduce((a, k, j) => a + Math.sin(2 * Math.PI * 2637 * k * t) * Math.exp(-t * (6 + j * 4)) / (j + 1.5), 0);
    o[i] = click * 0.8 + ring * 0.35 * Math.min(1, t * 800);
  }
});
