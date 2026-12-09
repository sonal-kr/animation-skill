// Composes the original audio for Warm Stars Part 10, entirely in code (no samples, no licensing):
//   public/warm-stars/audio/music-p10.wav   "Archive" bed (stereo, 48 kHz), t = 0 at global 369.60 s
//   public/warm-stars/audio/sfx-riffle.wav  a fast riffle of catalogue cards (~2.4 s, thinning out)
// Deterministic: seeded PRNG, so every run writes identical files.
// Usage: node scripts/compose-warm-stars-audio-p10.mjs
import { SR, midi, writeWav, sfx, mulberry32 } from "./audio-lib.mjs";

const T0 = 369.6;
const rel = (g) => g - T0;

function music() {
  const DUR = 48.2, N = Math.round(DUR * SR);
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
  /** a slow low swell that rises in pitch (the huge shape) */
  const swell = (t0, t1, n0, n1, amp) => {
    let ph = 0;
    for (let i = Math.max(0, Math.floor(t0 * SR)); i < Math.min(N, (t1 + 0.6) * SR); i++) {
      const t = i / SR - t0, u = Math.min(1, t / (t1 - t0));
      const f = midi(n0 + (n1 - n0) * u);
      ph += (2 * Math.PI * f) / SR;
      const e = Math.min(1, u * 1.4) * Math.min(1, Math.max(0, (t1 + 0.6 - t0 - t) / 0.6));
      add(i, (Math.sin(ph) + 0.3 * Math.sin(2 * ph)) * e * amp, 0);
    }
  };

  // ── S30 tail: Part 9's C bloom fading to a hushed A minor for "years later" ──
  pad(0.0, rel(371.6), [36, 48, 55, 59, 64, 67], 0.026, 0.2, 1.2);
  bell(rel(369.85), 84, 0.012, -0.2);
  bell(rel(370.9), 81, 0.011, 0.3);

  // ── S31 the archive: a ticking, searching pluck line that runs with the card flicks, a lift on "a quarter of a
  //    million", a hanging "?" figure for the handful, three falling plucks for "none" ──
  pad(rel(371.6), rel(377.0), [33, 45, 52, 57, 60, 64], 0.022, 0.6);
  for (let t = rel(371.8), k = 0; t < rel(376.6); t += 0.125, k++) {
    const thin = t < rel(375.0) ? 1 : Math.max(0.3, 1 - (t - rel(375.0)) / 1.6);
    pluck(t, [69, 72, 76, 72, 74, 77, 76, 72][k % 8], 0.0075 * thin, k % 2 ? 0.35 : -0.35, 10);
  }
  [373.46, 373.62, 373.78].forEach((g, k) => pluck(rel(g), [76, 81, 84][k], 0.016, 0.1, 5));
  bell(rel(373.8), 88, 0.012, 0.3);
  pad(rel(377.0), rel(378.9), [41, 53, 57, 60, 64, 71], 0.022, 0.3);
  [377.1, 377.3, 377.5, 377.7, 377.9].forEach((g, k) => pluck(rel(g), [79, 83, 81, 84, 83][k], 0.011, (k - 2) * 0.3, 7));
  pad(rel(378.9), rel(380.6), [40, 52, 55, 59, 62], 0.022, 0.3, 1.0);
  [379.0, 379.55, 380.0].forEach((g, k) => pluck(rel(g), [76, 72, 69][k], 0.016, 0, 4));

  // ── S32 WISE: a cool shimmering sweep for the telescope, a wide open pad for 100,000 galaxies with a gentle
  //    ticking tally; a heat-coloured chord for Type III; a hollow drop on "Nothing"; a wry two-note answer ──
  pad(rel(380.6), rel(384.6), [38, 50, 57, 62, 64, 69], 0.022, 0.5);
  for (let t = rel(381.1), k = 0; t < rel(384.3); t += 0.07, k++) pluck(t, [86, 88, 93, 95, 98][k % 5] - Math.floor(k / 12), 0.0045, Math.sin(k * 1.3) * 0.8, 14);
  pad(rel(384.6), rel(389.1), [31, 43, 50, 55, 59, 62, 69], 0.024, 0.8);
  for (let t = rel(386.0), k = 0; t < rel(389.0); t += 0.19, k++) pluck(t, [74, 79, 81, 86][k % 4], 0.006, k % 2 ? 0.5 : -0.5, 9);
  bell(rel(386.8), 86, 0.012, 0);
  pad(rel(389.1), rel(391.8), [36, 48, 51, 55, 58, 62], 0.024, 0.4);
  bell(rel(390.15), 79, 0.011, -0.3); bell(rel(390.45), 82, 0.011, 0.3);
  thump(rel(392.02), 0.07);
  pad(rel(392.1), rel(395.3), [33, 45, 52, 55], 0.018, 0.2, 0.8);
  pluck(rel(393.1), 64, 0.014, 0, 3);
  pad(rel(395.3), rel(397.4), [38, 50, 53, 57, 60], 0.018, 0.4, 0.8);
  pluck(rel(396.37), 72, 0.014, -0.3, 5); pluck(rel(396.6), 67, 0.014, 0.3, 5);
  bell(rel(396.9), 91, 0.008, 0);

  // ── S33 Tabby's star: a pulse that starts on 2015 and quickens on "exciting"; a mysterious tritone pad with a
  //    falling pluck on every dip; a deep swell under "something huge" ──
  pad(rel(397.4), rel(401.2), [33, 45, 52, 57, 59, 64], 0.022, 0.4);
  for (let t = rel(398.3), k = 0; t < rel(406.2); k++) {
    pluck(t, k % 4 === 0 ? 57 : 64, 0.012, 0, 8);
    t += t < rel(400.3) ? 0.5 : 0.25;
  }
  bell(rel(398.3), 81, 0.012, 0.2);
  pad(rel(401.2), rel(406.4), [34, 46, 52, 58, 61], 0.022, 0.6);
  bell(rel(402.5), 82, 0.011, -0.3);
  [404.4, 404.6, 404.8].forEach((g, k) => pluck(rel(g), [76, 73, 70][k], 0.012, 0.3, 5));
  pad(rel(406.4), rel(410.8), [33, 45, 51, 57, 60, 63], 0.022, 0.4);
  [407.0, 407.95, 410.1].forEach((g, k) => { pluck(rel(g), [72, 69, 64][k], 0.016, 0, 4); pluck(rel(g) + 0.12, [69, 65, 60][k], 0.014, 0, 4); });
  bell(rel(409.6), 75, 0.012, 0.3); bell(rel(409.64), 81, 0.012, -0.3);
  pad(rel(410.8), rel(414.0), [29, 41, 48, 53, 56, 59], 0.024, 0.8, 0.5);
  swell(rel(411.1), rel(414.0), 28, 40, 0.04);
  [412.39, 413.27].forEach((g) => thump(rel(g), 0.05));

  // ── S34 her line: a bright major hit on "Okay", a climbing run, a big chord + bells on "that's the one!" ──
  pad(rel(414.05), rel(415.5), [41, 53, 57, 60, 65], 0.026, 0.05, 0.6);
  for (let k = 0; k < 6; k++) pluck(rel(414.75) + k * 0.12, [65, 69, 72, 77, 81, 84][k], 0.012, (k - 2.5) * 0.25, 6);
  pad(rel(415.5), rel(416.9), [36, 48, 55, 60, 64, 67, 72], 0.034, 0.05, 1.2);
  thump(rel(415.52), 0.06);
  bell(rel(416.07), 84, 0.016, -0.3); bell(rel(416.1), 91, 0.012, 0.3);

  // sub root
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const root = t < rel(371.6) ? 24 : t < rel(377.0) ? 33 : t < rel(378.9) ? 29 : t < rel(380.6) ? 28 : t < rel(384.6) ? 26 : t < rel(389.1) ? 31 : t < rel(391.8) ? 24 : t < rel(395.3) ? 33 : t < rel(397.4) ? 26 : t < rel(401.2) ? 33 : t < rel(406.4) ? 34 : t < rel(410.8) ? 33 : t < rel(414.05) ? 29 : t < rel(415.5) ? 29 : 24;
    add(i, Math.sin(2 * Math.PI * midi(root) * t) * 0.02 * Math.min(1, t / 1.5), 0);
  }
  const master = (t) => Math.min(1, t / 0.4) * Math.min(1, (DUR - t) / 1.2);
  for (let i = 0; i < N; i++) { const m = master(i / SR); L[i] *= m; R[i] *= m; }
  writeWav("music-p10.wav", [L, R]);
}

music();

// a riffle of catalogue cards: fast papery flicks (filtered noise bursts), thinning out over ~2.4 s
sfx("sfx-riffle.wav", 2.6, (o, N) => {
  const rnd = mulberry32(1010);
  let t = 0.02;
  while (t < 2.4) {
    const i0 = Math.floor(t * SR);
    const len = Math.floor(0.035 * SR);
    let lp = 0;
    const amp = 0.45 * (1 - t / 2.8);
    for (let k = 0; k < len && i0 + k < N; k++) {
      const n = rnd() * 2 - 1;
      lp += (n - lp) * 0.45;
      const e = Math.min(1, k / 30) * Math.exp(-k / (0.009 * SR));
      o[i0 + k] += (n - lp) * e * amp;
    }
    t += 0.055 + t * 0.03 + rnd() * 0.01;
  }
});
