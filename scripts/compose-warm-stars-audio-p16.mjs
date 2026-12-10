// Composes the original audio for Warm Stars Part 16, entirely in code (no samples, no licensing):
//   public/warm-stars/audio/music-p16.wav  "Still Looking" bed (stereo, 48 kHz), t = 0 at global 640.52 s
// Deterministic: every run writes identical files.
// Usage: node scripts/compose-warm-stars-audio-p16.mjs
import { SR, midi, writeWav } from "./audio-lib.mjs";

const T0 = 640.52;
const rel = (g) => g - T0;

function music() {
  const DUR = 46.9, N = Math.round(DUR * SR);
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


  // ── S59 her line: Part 15's bare A-minor(add9) stays, very quiet, a lonely two-note fall under "scroll right past
  //    us?"; "They would." = a low, soft resignation (F over A) ──
  pad(0.0, rel(642.8), [33, 45, 52, 57, 59, 60, 64], 0.02, 0.05, 1.0);
  pluck(rel(641.4), 76, 0.008, 0.2, 4); pluck(rel(641.75), 72, 0.008, -0.2, 3.5);
  pad(rel(642.7), rel(644.0), [29, 41, 48, 57, 60], 0.018, 0.4, 0.6);

  // ── S60 the sieve: a busy, mechanical D-minor pizzicato pattern for "every search we've ever run", a cascade of
  //    sparkling falls for the pour of stars and lower softer ones for the galaxies; our star's three bounces as three
  //    falling notes; "missed us too" = a deflating slide down and a dull final note ──
  pad(rel(643.9), rel(649.4), [26, 38, 45, 50, 53, 57], 0.016, 0.5);
  for (let t = rel(644.0), k = 0; t < rel(649.3); t += 0.15, k++) pluck(t, [62, 69, 65, 69, 62, 70, 65, 69][k % 8], 0.008, k % 2 ? 0.35 : -0.35, 12);
  [644.35, 644.75, 645.45].forEach((g, j) => { pluck(rel(g), 50 - j * 2, 0.014, 0, 5); thump(rel(g), 0.025); });
  for (let j = 0; j < 22; j++) pluck(rel(646.3) + j * 0.06, 86 - (j % 7) * 2, 0.0035, Math.sin(j * 1.3) * 0.7, 14);
  for (let j = 0; j < 14; j++) pluck(rel(647.8) + j * 0.09, 74 - (j % 5) * 3, 0.004, Math.cos(j * 1.1) * 0.6, 10);
  [648.97, 649.33, 649.83].forEach((g, j) => pluck(rel(g), 72 - j * 5, 0.012, 0.1, 6));
  slide(rel(650.2), 0.55, 62, 50, 0.006, -0.1);
  pluck(rel(650.8), 38, 0.014, 0, 3);

  // ── S61 a quiet sky: a hushed, wide Am(add9) with near-silent shimmer; a soft low 'thud' as the EMPTY stamps land;
  //    on "doesn't prove" the harmony lifts to Fmaj7 and three little bells ring as the stamps flip to "?" ──
  pad(rel(650.9), rel(653.0), [33, 45, 52, 59, 64, 71], 0.016, 0.6);
  thump(rel(651.33), 0.03);
  pad(rel(652.8), rel(654.4), [29, 41, 48, 52, 57, 64, 69], 0.018, 0.4);
  [653.4, 653.55, 653.7].forEach((g, j) => bell(rel(g), 81 + j * 2, 0.006, -0.3 + j * 0.3));

  // ── S62 three maybes: a gentle walking pulse in D, each "maybe" opens on a suspended chord (Dsus2, Gsus2, Asus4) with
  //    a questioning upward pluck; the steep path rises with a run, "don't grow that way" stops it with a soft low
  //    note; "we're early" = the bed opens out into a long, sustained, airy Dadd9 as the axis stretches ──
  pad(rel(654.3), rel(658.2), [38, 50, 57, 62, 64, 69], 0.018, 0.4);
  pluck(rel(654.47), 69, 0.01, 0.2, 5); pluck(rel(654.8), 74, 0.01, -0.2, 5);
  for (let t = rel(654.9), k = 0; t < rel(657.9); t += 0.5, k++) pluck(t, [50, 57, 54, 57][k % 4], 0.008, 0, 7);
  pad(rel(658.1), rel(662.0), [31, 43, 50, 55, 57, 62], 0.018, 0.4);
  pluck(rel(658.31), 67, 0.01, 0.2, 5); pluck(rel(658.64), 74, 0.01, -0.2, 5);
  for (let j = 0; j < 9; j++) pluck(rel(658.6) + j * 0.12, 67 + j * 2, 0.005, -0.5 + j * 0.12, 9);
  pluck(rel(659.99), 43, 0.014, 0, 4);
  for (let j = 0; j < 6; j++) pluck(rel(660.4) + j * 0.2, [62, 64, 62, 64, 62, 64][j], 0.005, 0.2, 8);
  pad(rel(661.9), rel(664.5), [33, 45, 52, 57, 62, 64], 0.018, 0.3);
  pluck(rel(662.31), 69, 0.01, 0.2, 5); pluck(rel(662.6), 76, 0.01, -0.2, 5);
  pad(rel(663.3), rel(665.6), [38, 50, 57, 62, 64, 69, 76], 0.02, 0.9);
  bell(rel(663.6), 86, 0.006, 0.3);

  // ── S63 "either way": the heart of the part — a warm, hopeful progression that builds slowly: D → Bm → G → A for
  //    the crossed-off stars and lessons (marker ticks as little plucks); "learning what kind of civilization is even
  //    possible" opens to G-lydian with a rising arpeggio; "what kind we could become" blooms into a full, bright D
  //    major with a high, singing bell line, then settles ──
  const prog = [
    [664.5, 666.5, [38, 50, 57, 62, 66, 69]],
    [666.5, 668.4, [35, 47, 54, 59, 62, 66]],
    [668.4, 670.3, [31, 43, 50, 55, 59, 62, 66]],
    [670.3, 671.6, [33, 45, 52, 57, 61, 64]],
  ];
  prog.forEach(([a, b, n]) => pad(rel(a), rel(b), n, 0.02, 0.5, 0.9));
  [666.71, 666.98, 667.25, 667.52].forEach((g, j) => pluck(rel(g), 74 + j * 2, 0.007, -0.2 + j * 0.15, 9));
  for (let t = rel(664.6), k = 0; t < rel(671.5); t += 0.25, k++) pluck(t, [62, 66, 69, 74][k % 4], 0.0045, k % 2 ? 0.3 : -0.3, 8);
  pad(rel(671.5), rel(675.3), [31, 43, 50, 55, 59, 61, 66, 71], 0.022, 0.8);
  for (let j = 0; j < 12; j++) pluck(rel(671.6) + j * 0.28, [67, 71, 74, 73, 78, 79][j % 6] + (j >= 6 ? 12 : 0) * 0, 0.006, Math.sin(j) * 0.4, 6);
  pad(rel(675.2), rel(678.6), [26, 38, 45, 50, 54, 57, 62, 66, 69, 74], 0.026, 0.9, 1.2);
  thump(rel(677.5), 0.03);
  [81, 78, 83, 86].forEach((n, j) => bell(rel(675.6) + j * 0.6, n, 0.007, -0.3 + j * 0.2));

  // ── S64 the strange stars: back to mystery — a slow, glassy B-minor(add9) with a soft heartbeat pulse; "too dim" a
  //    falling pair, "too warm" a rising pair; "and we're still looking" lifts to a hopeful, unresolved Gsus2 / Dsus4
  //    with a gentle high bell, left open for Part 17's radio mystery ──
  pad(rel(678.6), rel(685.5), [35, 47, 54, 59, 61, 66], 0.018, 0.8);
  for (let t = rel(678.9); t < rel(685.4); t += 0.85) { thump(t, 0.018); thump(t + 0.22, 0.01); }
  [679.65, 680.4, 680.9].forEach((g, j) => bell(rel(g), 78 - j * 3, 0.0055, -0.3 + j * 0.3));
  pluck(rel(682.69), 71, 0.01, -0.2, 4); pluck(rel(683.0), 66, 0.01, 0.2, 4);
  pluck(rel(684.69), 66, 0.01, 0.2, 4); pluck(rel(685.0), 73, 0.01, -0.2, 4);
  pad(rel(685.4), DUR - 0.9, [31, 43, 50, 55, 57, 62, 69], 0.022, 0.6, 0.9);
  pad(rel(686.4), DUR - 0.9, [38, 50, 55, 57, 62, 67], 0.014, 0.8, 0.9);
  bell(rel(686.45), 81, 0.007, 0.2); bell(rel(686.9), 86, 0.005, -0.2);

  // sub root
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const root = t < rel(642.7) ? 21 : t < rel(644.0) ? 17 : t < rel(650.9) ? 14 : t < rel(652.8) ? 21 : t < rel(654.3) ? 17 : t < rel(658.1) ? 14 : t < rel(661.9) ? 19 : t < rel(664.5) ? 21 : t < rel(666.5) ? 14 : t < rel(668.4) ? 23 : t < rel(670.3) ? 19 : t < rel(671.5) ? 21 : t < rel(675.2) ? 19 : t < rel(678.6) ? 14 : t < rel(685.4) ? 23 : 19;
    add(i, Math.sin(2 * Math.PI * midi(root) * t) * 0.02 * Math.min(1, t / 0.6), 0);
  }
  const master = (t) => Math.min(1, t / 0.3) * Math.min(1, (DUR - t) / 0.8);
  for (let i = 0; i < N; i++) { const m = master(i / SR); L[i] *= m; R[i] *= m; }
  writeWav("music-p16.wav", [L, R]);
}

music();
