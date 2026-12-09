// Composes the original audio for Warm Stars Part 15, entirely in code (no samples, no licensing):
//   public/warm-stars/audio/music-p15.wav  "Looking Back" bed (stereo, 48 kHz), t = 0 at global 594.90 s
// Deterministic: every run writes identical files.
// Usage: node scripts/compose-warm-stars-audio-p15.mjs
import { SR, midi, writeWav } from "./audio-lib.mjs";

const T0 = 594.90;
const rel = (g) => g - T0;

function music() {
  const DUR = 46.0, N = Math.round(DUR * SR);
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

  // ── S53 tail: Part 15's open Gsus chord carries 'But not all of them', then sinks into an unsettled E-minor(add9);
  //    three soft bells for the three '?' tags; 'probably' = a questioning rising pluck pair, the second 'Probably.' a
  //    wobbling fall-and-rise ──
  pad(0.0, rel(596.4), [31, 43, 50, 55, 60, 62, 67], 0.024, 0.05, 1.0);
  pad(rel(596.2), rel(604.9), [28, 40, 47, 54, 55, 59, 66], 0.022, 0.9);
  [597.42, 598.3, 599.5].forEach((g, j) => bell(rel(g), 83 - j * 3, 0.007, -0.3 + j * 0.3));
  pluck(rel(600.74), 64, 0.012, -0.2, 5); pluck(rel(601.1), 67, 0.012, 0.2, 5);
  for (let t = rel(601.3), k = 0; t < rel(603.6); t += 0.3, k++) pluck(t, [71, 74, 71, 78][k % 4], 0.004, k % 2 ? 0.4 : -0.4, 10);
  pluck(rel(603.94), 67, 0.013, 0, 4); pluck(rel(604.2), 65, 0.012, -0.2, 4); pluck(rel(604.45), 68, 0.011, 0.2, 3);

  // ── the flip: a swooping run that tumbles up as the telescope flies, a bright D-major landing chord on 'around',
  //    a warm rising swell for 'back to our alien engineer' ──
  pad(rel(605.1), rel(606.1), [38, 50, 57, 62], 0.014, 0.3, 0.4);
  for (let j = 0; j < 14; j++) pluck(rel(606.02) + j * 0.085, 62 + [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 26, 28, 31][j], 0.006, Math.sin(j * 0.9) * 0.7, 11);
  pad(rel(607.3), rel(609.0), [38, 50, 57, 62, 66, 69, 74], 0.024, 0.05, 0.8); thump(rel(607.3), 0.04);
  slide(rel(608.2), 1.6, 57, 69, 0.004, 0.1);

  // ── S54 her lab: settled, glowing A-major (the swarm is done) with a little 'done' chime arpeggio; 'curious' leans
  //    into A-lydian (a D#); a lonely high bell for 'is anyone else out there'; servo-like stepped plucks as the dome turns ──
  pad(rel(609.8), rel(613.0), [33, 45, 52, 57, 61, 64, 71], 0.024, 0.6);
  [69, 73, 76, 81].forEach((n, j) => pluck(rel(611.55) + j * 0.09, n, 0.008, -0.3 + j * 0.2, 8));
  pad(rel(612.9), rel(616.0), [33, 45, 52, 57, 63, 64, 68], 0.022, 0.6);
  bell(rel(614.4), 88, 0.006, 0.4); bell(rel(615.3), 85, 0.005, -0.4);
  for (let j = 0; j < 6; j++) pluck(rel(616.25) + j * 0.14, 45 + j * 2, 0.01, 0.2, 10);

  // ── S55 the slew: an accelerating-then-braking run, a ping on the lock, a soft warm C-major chord with a bell for 'ours' ──
  for (let j = 0; j < 12; j++) pluck(rel(617.1) + j * (0.06 + j * 0.012), 76 - j, 0.005, -0.6 + j * 0.1, 12);
  bell(rel(618.7), 84, 0.008, 0);
  pad(rel(618.8), rel(621.0), [36, 48, 55, 60, 64, 67], 0.02, 0.4);
  pad(rel(620.3), rel(621.2), [48, 60, 64, 67, 72], 0.02, 0.05, 0.6); bell(rel(620.32), 79, 0.009, 0.2);

  // ── S56 'Let's see what they've got': a playful bouncing pizzicato in C; 'a normal star': a plain, flat C chord ──
  for (let t = rel(621.05), k = 0; t < rel(622.6); t += 0.16, k++) pluck(t, [60, 67, 64, 67][k % 4], 0.01, k % 2 ? 0.3 : -0.3, 12);
  pad(rel(622.6), rel(624.2), [36, 48, 55, 60, 64], 0.018, 0.2);

  // ── S57 one tile: a quiet, tight pulse on a single red note; the pull-back opens into wider and wider fifths; the Sun
  //    arrives as a huge bright E-major chord; 'rounding error' = a little comic descending pluck ──
  for (let t = rel(624.4), k = 0; t < rel(628.2); t += 0.5, k++) { pluck(t, 52, 0.012, 0, 7); if (k % 2) pluck(t + 0.25, 64, 0.004, 0.3, 12); }
  pad(rel(624.4), rel(628.3), [28, 40, 47, 52, 59], 0.016, 0.8);
  pad(rel(628.0), rel(632.0), [28, 40, 47, 54, 59, 66, 71, 78], 0.02, 1.2);
  pad(rel(632.0), rel(634.6), [28, 40, 47, 52, 56, 59, 64, 68, 71], 0.026, 0.3); thump(rel(632.57), 0.05);
  bell(rel(632.9), 80, 0.008, 0.3);
  [76, 72, 69, 64].forEach((n, j) => pluck(rel(633.65) + j * 0.13, n, 0.01, 0.2 - j * 0.1, 7));

  // ── S58 her test: two dull low 'nope' notes for no swarm · no glow; a hollow open fifth under 'by our own test'; on
  //    'empty' a soft thud and a bare, unresolved A-minor(add9) left hanging for Part 16 ──
  pad(rel(634.7), rel(637.0), [33, 45, 52], 0.018, 0.3);
  pluck(rel(635.05), 45, 0.016, -0.1, 4); pluck(rel(636.17), 44, 0.016, 0.1, 4);
  pad(rel(637.0), rel(639.6), [33, 45, 52, 57, 64], 0.018, 0.6);
  thump(rel(639.71), 0.05);
  pad(rel(639.7), DUR - 0.9, [33, 45, 52, 57, 59, 60, 64], 0.022, 0.15, 0.9);
  bell(rel(640.0), 76, 0.006, -0.2);

  // sub root
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const root = t < rel(596.3) ? 19 : t < rel(605.1) ? 16 : t < rel(609.8) ? 26 : t < rel(618.8) ? 21 : t < rel(624.4) ? 24 : t < rel(634.7) ? 16 : 21;
    add(i, Math.sin(2 * Math.PI * midi(root) * t) * 0.02 * Math.min(1, t / 0.6), 0);
  }
  const master = (t) => Math.min(1, t / 0.3) * Math.min(1, (DUR - t) / 0.8);
  for (let i = 0; i < N; i++) { const m = master(i / SR); L[i] *= m; R[i] *= m; }
  writeWav("music-p15.wav", [L, R]);
}

music();
