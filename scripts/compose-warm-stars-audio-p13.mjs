// Composes the original audio for Warm Stars Part 13, entirely in code (no samples, no licensing):
//   public/warm-stars/audio/music-p13.wav  "Hot Dogs" bed (stereo, 48 kHz), t = 0 at global 506.80 s
// Deterministic: seeded PRNG, so every run writes identical files.
// Usage: node scripts/compose-warm-stars-audio-p13.mjs
import { SR, midi, writeWav, sfx, mulberry32 } from "./audio-lib.mjs";

const T0 = 506.8;
const rel = (g) => g - T0;

function music() {
  const DUR = 42.8, N = Math.round(DUR * SR);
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
  /** an anvil-ish ring: inharmonic partials, long-ish decay */
  const anvil = (t0, n, amp, pan = 0) => {
    const f0 = midi(n);
    for (let i = Math.max(0, Math.floor(t0 * SR)); i < Math.min(N, (t0 + 2.5) * SR); i++) {
      const t = i / SR - t0;
      const s = [1, 2.32, 4.25, 6.63].reduce((a, r, j) => a + Math.sin(2 * Math.PI * f0 * r * t + j) * Math.exp(-t * (3 + j * 2.5)) / (j + 1.2), 0);
      add(i, s * amp * Math.min(1, t * 600), pan);
    }
  };
  const thump = (t0, amp) => {
    for (let i = Math.max(0, Math.floor(t0 * SR)); i < Math.min(N, (t0 + 0.5) * SR); i++) {
      const t = i / SR - t0;
      const f = 45 + 70 * Math.exp(-t * 26);
      add(i, Math.sin(2 * Math.PI * f * t) * Math.exp(-t * 8) * amp, 0);
    }
  };

  // ── S42 tail: Part 12's giddy D-major ostinato thins out as the posts fly away; a clock-like tick for "within
  //    weeks"; then a sly, tiptoeing pizzicato walk in D minor for "a sneaky problem" ──
  pad(0.0, rel(507.6), [38, 50, 57, 62, 66, 69], 0.016, 0.05, 0.8);
  for (let t = 0.0, k = 0; t < rel(507.4); t += 0.125, k++) pluck(t, [74, 78, 81, 86, 81, 78][k % 6], 0.005 * (1 - t / rel(507.6)), Math.sin(k * 1.3) * 0.7, 13);
  for (let t = rel(507.3), k = 0; t < rel(509.2); t += 0.36, k++) pluck(t, k % 2 ? 86 : 81, 0.006, k % 2 ? 0.3 : -0.3, 18);
  pad(rel(508.2), rel(511.3), [38, 50, 57, 62, 65], 0.016, 0.6);
  [50, 53, 57, 56, 55, 53, 50, 49].forEach((n, j) => pluck(rel(509.2) + j * 0.25, n, 0.014, j % 2 ? 0.2 : -0.2, 7));
  pluck(rel(510.6), 44, 0.018, 0, 5); thump(rel(510.62), 0.035);

  // ── S43 the field: a spacious F-major wonder pad, twinkly arpeggios as we fly; on "hot dogs" a comic low
  //    two-note "boop-boop" and a cheeky grace note ──
  pad(rel(511.2), rel(515.2), [41, 53, 60, 65, 69, 72], 0.024, 0.5);
  for (let t = rel(511.4), k = 0; t < rel(513.9); t += 0.15, k++) pluck(t, [77, 81, 84, 89, 84, 81][k % 6], 0.005, Math.sin(k * 0.9) * 0.7, 10);
  bell(rel(512.9), 84, 0.008, -0.3);
  pluck(rel(513.97), 41, 0.03, 0, 6); pluck(rel(514.3), 36, 0.03, 0, 5); pluck(rel(514.6), 48, 0.012, 0.3, 9);

  // ── S44 her lab: a quizzical rising pluck under "Hot dogs?", three staccato stabs for Hot / Dust-Obscured /
  //    Galaxies, a quick descending run as the letters squeeze out, a bright "ta-da" on HOT DOGS, and a deadpan
  //    two-note "wah-wah" for "not a snack" ──
  pad(rel(515.2), rel(516.8), [46, 58, 62, 65], 0.012, 0.2, 0.5);
  [62, 64, 67, 71].forEach((n, j) => pluck(rel(515.8) + j * 0.12, n + 12, 0.01, 0.2, 8));
  [[516.85, [53, 60, 65, 69]], [517.57, [55, 62, 67, 71]], [518.69, [57, 64, 69, 72]]].forEach(([g, ch]) => {
    pad(rel(g), rel(g) + 0.18, ch, 0.02, 0.01, 0.25);
    thump(rel(g), 0.03);
  });
  for (let j = 0; j < 8; j++) pluck(rel(519.0) + j * 0.05, 88 - j * 2, 0.006, 0.4 - j * 0.1, 14);
  pad(rel(519.5), rel(520.0), [53, 60, 65, 69, 72, 77], 0.02, 0.02, 0.5); bell(rel(519.55), 89, 0.008, 0.2);
  pluck(rel(519.95), 55, 0.02, 0, 4); pluck(rel(520.4), 53, 0.02, 0, 2.5);

  // ── S45 the buried black hole: a deep C-minor drone and a slow heartbeat; a gritty low swell as the dust rolls
  //    in; a hush (thin high fifths) for "almost invisible"; a big, bright C-major burst with shimmer for "blazing
  //    in infrared" ──
  pad(rel(521.2), rel(528.9), [24, 36, 43, 48, 51, 55], 0.026, 0.6);
  for (let t = rel(521.6); t < rel(529.2); t += 0.9) thump(t, 0.035);
  pad(rel(524.8), rel(527.0), [31, 43, 50, 54], 0.018, 1.2, 1.0);
  pad(rel(527.0), rel(529.5), [67, 74, 79], 0.01, 0.4, 0.4);
  pad(rel(529.7), rel(531.7), [36, 48, 55, 60, 64, 67, 72, 76], 0.032, 0.05, 1.2);
  thump(rel(529.7), 0.06);
  for (let t = rel(529.8), k = 0; t < rel(531.6); t += 0.08, k++) pluck(t, [84, 88, 91, 96][k % 4], 0.004, Math.sin(k) * 0.8, 16);

  // ── S46 billions behind: a travelling pulse that rushes under the truck and brakes on "seven stars"; a wide
  //    suspended chord for the pull-back; a swooping rise into the swing and a clear bell when they line up ──
  pad(rel(531.6), rel(536.6), [33, 45, 52, 57, 60, 64], 0.024, 0.5);
  for (let t = rel(531.9), k = 0; t < rel(535.8); t += k < 10 ? 0.25 : 0.125, k++) pluck(t, k % 2 ? 64 : 69, 0.007, k % 2 ? 0.3 : -0.3, 11);
  bell(rel(535.75), 76, 0.009, -0.2); thump(rel(535.75), 0.03);
  pad(rel(536.4), rel(539.2), [38, 50, 57, 62, 67, 69], 0.022, 0.6);
  for (let j = 0; j < 8; j++) pluck(rel(537.5) + j * 0.12, 62 + [0, 2, 5, 7, 9, 12, 14, 17][j], 0.007, -0.4 + j * 0.1, 7);
  bell(rel(538.6), 81, 0.012, 0); bell(rel(538.62), 88, 0.006, 0.3);

  // ── S47 one dot: a cool, uncertain A-minor/F wash; bit-crushed blips as the pixels coarsen (sfx); a plain,
  //    simple C-major chord for "a perfectly ordinary red dwarf"; then a warm swelling Fmaj7(#11) that never resolves
  //    for "a mysterious warm glow" (left open for Part 14) ──
  pad(rel(538.9), rel(543.1), [45, 57, 60, 64, 69], 0.022, 0.6);
  for (let t = rel(540.6), k = 0; t < rel(542.8); t += 0.2, k++) pluck(t, [81, 76, 72][k % 3], 0.004, k % 2 ? 0.5 : -0.5, 12);
  pad(rel(543.1), rel(546.5), [36, 48, 55, 60, 64, 67], 0.022, 0.4);
  bell(rel(544.9), 79, 0.007, 0.2);
  pad(rel(546.5), DUR - 0.9, [29, 41, 53, 57, 60, 64, 71], 0.028, 1.0, 0.8);
  bell(rel(547.6), 83, 0.008, -0.3); bell(rel(548.2), 88, 0.006, 0.3);

  // sub root
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const root = t < rel(508.2) ? 26 : t < rel(511.2) ? 26 : t < rel(515.2) ? 29 : t < rel(521.2) ? 29 : t < rel(529.7) ? 24 : t < rel(531.6) ? 24 : t < rel(536.4) ? 21 : t < rel(538.9) ? 26 : t < rel(543.1) ? 21 : t < rel(546.5) ? 24 : 29;
    add(i, Math.sin(2 * Math.PI * midi(root) * t) * 0.02 * Math.min(1, t / 0.6), 0);
  }
  const master = (t) => Math.min(1, t / 0.3) * Math.min(1, (DUR - t) / 0.8);
  for (let i = 0; i < N; i++) { const m = master(i / SR); L[i] *= m; R[i] *= m; }
  writeWav("music-p13.wav", [L, R]);
}

music();
