// Composes the original audio for Warm Stars Part 14, entirely in code (no samples, no licensing):
//   public/warm-stars/audio/music-p14.wav  "Probe Launched" bed (stereo, 48 kHz), t = 0 at global 548.95 s
// Deterministic: every run writes identical files.
// Usage: node scripts/compose-warm-stars-audio-p14.mjs
import { SR, midi, writeWav } from "./audio-lib.mjs";

const T0 = 548.95;
const rel = (g) => g - T0;

function music() {
  const DUR = 46.2, N = Math.round(DUR * SR);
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

  // ── S47 tail → S48: Part 13's open Fmaj7(#11) glow carries "Imagine you could fly out there"; a sly two-note on
  //    "check"; "Okay": a breath; "probe launched": a fast rising run and a bright stab; then a bouncy F-major
  //    adventure ostinato for "coming up on candidate G" that leans forward ──
  pad(0.0, rel(551.2), [29, 41, 53, 57, 60, 64, 71], 0.026, 0.05, 0.9);
  bell(rel(549.3), 83, 0.006, -0.3);
  pluck(rel(551.14), 72, 0.012, -0.2, 7); pluck(rel(551.45), 77, 0.012, 0.2, 7);
  for (let j = 0; j < 10; j++) pluck(rel(552.62) + j * 0.045, 65 + [0, 2, 4, 5, 7, 9, 11, 12, 14, 16][j], 0.008, -0.5 + j * 0.1, 10);
  pad(rel(553.05), rel(553.3), [41, 53, 60, 65, 69, 72], 0.026, 0.01, 0.4); thump(rel(553.05), 0.05);
  pad(rel(553.5), rel(555.6), [41, 53, 60, 65, 67], 0.018, 0.3);
  for (let t = rel(553.6), k = 0; t < rel(555.5); t += 0.125, k++) pluck(t, [65, 72, 69, 72, 67, 72, 69, 74][k % 8], 0.006 + 0.002 * (t / rel(555.5)), k % 2 ? 0.35 : -0.35, 12);

  // ── S49 the fly-by: a driving D-major flight pulse; a wide chord as the star swells past; three gentle bells for
  //    small · red · calm; two falling "nope" notes for no mirrors · no swarm ──
  pad(rel(555.6), rel(562.6), [38, 50, 57, 62, 66, 69], 0.022, 0.4);
  for (let t = rel(555.7), k = 0; t < rel(562.5); t += 0.25, k++) { pluck(t, k % 2 ? 50 : 45, 0.012, 0, 9); if (k % 2 === 0) pluck(t + 0.125, 62, 0.004, k % 4 ? 0.4 : -0.4, 14); }
  bell(rel(556.4), 74, 0.008, -0.2);
  bell(rel(557.75), 81, 0.007, -0.3); bell(rel(558.38), 78, 0.007, 0); bell(rel(559.18), 74, 0.007, 0.3);
  pluck(rel(560.63), 69, 0.016, -0.2, 4); pluck(rel(560.9), 68, 0.016, -0.2, 3);
  pluck(rel(561.67), 66, 0.016, 0.2, 4); pluck(rel(561.95), 65, 0.016, 0.2, 3);

  // ── S50 look past it: the pulse drops out to a held, curious B-minor-ish suspension; a ping on "there"; an
  //    accelerating rise under the crash zoom; a big chord on "galaxy"; a bright, shimmering C-major blaze for
  //    "blazing away in infrared" ──
  pad(rel(562.9), rel(567.5), [35, 47, 54, 59, 61, 66], 0.02, 0.5);
  bell(rel(565.12), 85, 0.009, 0.3);
  for (let j = 0; j < 16; j++) pluck(rel(566.0) + j * (0.11 - j * 0.004), 59 + j, 0.005 + j * 0.0004, -0.6 + j * 0.08, 12);
  pad(rel(567.6), rel(568.5), [43, 55, 62, 67, 71], 0.024, 0.04, 0.6); thump(rel(567.62), 0.045);
  pad(rel(568.5), rel(571.0), [36, 48, 55, 60, 64, 67, 72, 76], 0.03, 0.08, 1.0);
  thump(rel(569.9), 0.05);
  for (let t = rel(569.95), k = 0; t < rel(571.0); t += 0.08, k++) pluck(t, [84, 88, 91, 96][k % 4], 0.004, Math.sin(k) * 0.8, 16);

  // ── S51 not aliens: a deflating slide on "Not aliens", a lazy swung two-step bass for "just a really, really far
  //    away galaxy", and a tiny "chomp" button on the bite ──
  slide(rel(571.15), 0.7, 72, 60, 0.008, -0.1);
  pad(rel(571.3), rel(576.0), [41, 53, 57, 60, 64], 0.014, 0.4, 0.6);
  for (let t = rel(573.2), k = 0; t < rel(576.0); t += k % 2 ? 0.22 : 0.34, k++) pluck(t, [41, 48, 46, 48][k % 4], 0.012, 0, 8);
  pluck(rel(576.2), 60, 0.012, 0.2, 14); thump(rel(576.2), 0.04); pluck(rel(576.4), 67, 0.008, -0.2, 12);

  // ── S52 radio telescopes: open daylight — a bright Bb-major add9 pad, a rippling run as the dishes turn one by one,
  //    and a gentle rising line for "did that trip for us" ──
  pad(rel(576.4), rel(580.4), [34, 46, 53, 58, 62, 65, 72], 0.022, 0.5);
  for (let j = 0; j < 7; j++) pluck(rel(577.35) + j * 0.083, 70 + [0, 2, 5, 7, 9, 12, 14][j], 0.008, -0.6 + j * 0.2, 9);
  [65, 67, 70, 72, 74].forEach((n, j) => pluck(rel(578.75) + j * 0.26, n, 0.008, 0.3, 6));

  // ── S53 the radio picture: a cool, mysterious D-minor(9) wash with sonar pings for the contours; a sparkling burst
  //    when the jets fire; a wide sweeping chord for the pull-back; two page stabs for 2025 / 2026; three bells as the
  //    background galaxies pop in; and an unresolved suspended chord left open for Part 15 ("But not all of them") ──
  pad(rel(580.5), rel(587.8), [26, 38, 45, 50, 53, 57, 64], 0.024, 0.8);
  [582.1, 582.9, 583.7].forEach((g, j) => bell(rel(g), 86 - j * 2, 0.006, j % 2 ? 0.4 : -0.4));
  thump(rel(586.17), 0.04);
  for (let t = rel(586.2), k = 0; t < rel(587.4); t += 0.07, k++) pluck(t, [81, 86, 89, 93][k % 4], 0.004, Math.sin(k * 1.4) * 0.8, 15);
  pad(rel(587.8), rel(591.0), [34, 46, 53, 58, 62, 65], 0.024, 0.9);
  [[588.65, [58, 62, 65]], [589.93, [60, 65, 69]]].forEach(([g, ch]) => { pad(rel(g), rel(g) + 0.15, ch, 0.016, 0.01, 0.3); pluck(rel(g), ch[2] + 12, 0.008, 0.3, 10); });
  pad(rel(591.0), DUR - 0.9, [31, 43, 50, 55, 60, 62, 67], 0.024, 0.8, 0.8);
  [591.56, 592.33, 593.09].forEach((g, j) => bell(rel(g), 79 + [0, 3, 7][j], 0.008, -0.3 + j * 0.3));

  // sub root
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const root = t < rel(553.5) ? 29 : t < rel(555.6) ? 29 : t < rel(562.9) ? 26 : t < rel(568.5) ? 23 : t < rel(571.3) ? 24 : t < rel(576.4) ? 29 : t < rel(580.5) ? 22 : t < rel(587.8) ? 26 : t < rel(591.0) ? 22 : 19;
    add(i, Math.sin(2 * Math.PI * midi(root) * t) * 0.02 * Math.min(1, t / 0.6), 0);
  }
  const master = (t) => Math.min(1, t / 0.3) * Math.min(1, (DUR - t) / 0.8);
  for (let i = 0; i < N; i++) { const m = master(i / SR); L[i] *= m; R[i] *= m; }
  writeWav("music-p14.wav", [L, R]);
}

music();
