// Composes the original audio for Warm Stars Part 2, entirely in code (no samples, no licensing):
//   public/warm-stars/audio/music-p2.wav   "Survey" bed (stereo, 48 kHz), t = 0 at global 39.07 s
//   public/warm-stars/audio/sfx-{scan,ping,servo,static,switch}.wav
// Deterministic: seeded PRNG, so every run writes identical files.
// Usage: node scripts/compose-warm-stars-audio-p2.mjs
import { SR, mulberry32, midi, biquad, run, sweep, writeWav, sfx } from "./audio-lib.mjs";

const T0 = 39.07;
const rel = (globalSec) => globalSec - T0;

function music() {
  const DUR = 46.5, N = Math.round(DUR * SR);
  const L = new Float32Array(N), R = new Float32Array(N);
  const add = (i, v, pan = 0) => { if (i >= 0 && i < N) { L[i] += v * 0.5 * (1 - pan); R[i] += v * 0.5 * (1 + pan); } };
  const BEAT = 60 / 84;

  // ── pad: chord per section ────────────────────────────────────────────────
  const pad = (t0, t1, notes, amp, attack = 1.4, release = 2) => {
    for (let v = 0; v < notes.length; v++) {
      const f0 = midi(notes[v]);
      const pan = ((v % 3) - 1) * 0.5;
      for (let i = Math.floor(t0 * SR); i < Math.min(N, (t1 + release) * SR); i++) {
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
  const Bm9 = [47, 54, 61, 62, 66, 73];
  const Gmaj = [43, 54, 59, 62, 66, 73];
  const Dmaj9 = [50, 57, 62, 66, 69, 76];
  const Aadd9 = [45, 52, 59, 61, 64, 71];
  const Gm = [43, 50, 58, 62, 66, 70]; // mystery turn: G minor(maj7)
  const Dsus = [50, 57, 62, 67, 69, 74];
  // survey (S04) → lead (S05) → mystery → radio valley (S06) → thin out
  pad(0.2, 3.6, Bm9, 0.035, 2.4);
  pad(3.4, 6.8, Gmaj, 0.04);
  pad(6.6, 10.6, Dmaj9, 0.045, 0.6);
  pad(10.6, 13.4, Aadd9, 0.04, 0.4);
  pad(13.4, 18.0, Bm9, 0.035);
  pad(18.0, 23.1, Gmaj, 0.035);
  pad(23.1, 25.9, Gm, 0.04, 0.8, 1.4);
  pad(25.9, 32.0, Dsus, 0.03, 1.2);
  pad(32.0, 38.9, Dmaj9, 0.03, 1.6, 2.6);

  // the held A from Part 1, fading out
  for (let i = 0; i < 2.6 * SR; i++) {
    const t = i / SR;
    add(i, Math.sin(2 * Math.PI * midi(69) * (t + 2.2)) * Math.max(0, 1 - t / 2.6) * 0.05, 0);
  }

  // ── plucks ───────────────────────────────────────────────────────────────
  const pluck = (t0, n, amp, pan, decay = 5.5) => {
    const f0 = midi(n);
    for (let i = Math.floor(t0 * SR); i < Math.min(N, (t0 + 1.4) * SR); i++) {
      const t = i / SR - t0;
      const e = Math.exp(-t * decay) * Math.min(1, t * 400);
      add(i, (Math.sin(2 * Math.PI * f0 * t) + 0.35 * Math.sin(4 * Math.PI * f0 * t) + 0.12 * Math.sin(6 * Math.PI * f0 * t)) * e * amp, pan);
    }
  };
  const chordAt = (t) => (t < 3.4 ? Bm9 : t < 6.6 ? Gmaj : t < 10.6 ? Dmaj9 : t < 13.4 ? Aadd9 : t < 18 ? Bm9 : t < 23.1 ? Gmaj : Gm);
  // curious arpeggio under the scan; brighter after "found seven"
  const seven = rel(45.86);
  for (let t = 0.3, k = 0; t < 10.4; t += BEAT / 2, k++) {
    const ch = chordAt(t);
    const lift = t >= seven ? 12 : 0;
    pluck(t, ch[2 + (k % 4 === 3 ? 1 : k % 3)] + lift * (k % 2), 0.045 + (lift ? 0.015 : 0), k % 2 ? 0.45 : -0.45);
  }
  // seven bright bells on "found seven"
  const bell = (t0, n, amp, pan = 0.3) => {
    const f0 = midi(n);
    for (let i = Math.floor(t0 * SR); i < Math.min(N, (t0 + 3) * SR); i++) {
      const t = i / SR - t0;
      const s = [1, 2.76, 5.4].reduce((a, r, j) => a + Math.sin(2 * Math.PI * f0 * r * t) * Math.exp(-t * (2 + j * 2.2)) / (j + 1), 0);
      add(i, s * amp * Math.min(1, t * 300), pan);
    }
  };
  [74, 76, 78, 81, 83, 85, 86].forEach((n, k) => bell(seven - 0.13 + k * 0.067, n, 0.028, -0.6 + k * 0.2));

  // playful stab under "Actual aliens?" (bright, short, brassy)
  const stab = (t0, notes, amp) => {
    for (const n of notes) {
      const f0 = midi(n);
      for (let i = Math.floor(t0 * SR); i < Math.min(N, (t0 + 0.9) * SR); i++) {
        const t = i / SR - t0;
        const e = Math.min(1, t * 120) * Math.exp(-t * 4.2);
        let s = 0;
        for (let h = 1; h <= 7; h++) s += Math.sin(2 * Math.PI * f0 * h * t) / h;
        add(i, s * e * amp, 0);
      }
    }
  };
  stab(rel(51.6), [57, 61, 64, 69], 0.03);
  stab(rel(51.6) + BEAT / 2, [59, 62, 66, 71], 0.022);
  // gentle descending figure: "maybe not… probably not"
  [[52.55, 78], [52.85, 76], [53.15, 73], [54.05, 71], [54.35, 69], [54.65, 66], [55.0, 62]].forEach(([g, n], k) => pluck(rel(g), n, 0.04, k % 2 ? 0.3 : -0.3, 4));
  // three card pops: rising plucks
  [[55.55, 74], [57.25, 78], [58.9, 81]].forEach(([g, n]) => pluck(rel(g), n, 0.05, 0.4, 6));
  // mystery: low bell + high shimmer on "a much stranger story"
  bell(rel(62.25), 58, 0.05, -0.2);
  bell(rel(63.45), 82, 0.03, 0.4);

  // ── radio valley: sparse pulse on D, a soft lift on "radio" ────────────────
  const pulseEnd = rel(77.94);
  for (let t = rel(65.0), k = 0; t < pulseEnd; t += BEAT, k++) pluck(t, k % 4 === 2 ? 57 : 50, 0.05, 0, 7);
  bell(rel(70.21), 81, 0.03, 0.2);
  bell(rel(70.45), 86, 0.022, -0.2);
  // listening: slow high plucks after "listen"
  for (let t = rel(73.3), k = 0; t < pulseEnd; t += BEAT, k++) pluck(t + BEAT / 2, [69, 74, 76, 74][k % 4], 0.03, k % 2 ? 0.5 : -0.5);
  // the catch: one low note left, then near-silence on "right now"
  for (let i = Math.floor(pulseEnd * SR); i < N; i++) {
    const t = i / SR - pulseEnd;
    const e = Math.min(1, t / 0.3) * Math.max(0, 1 - t / 7.2) * (i / SR < rel(82.74) ? 1 : Math.max(0.15, 1 - (i / SR - rel(82.74)) / 1.2));
    add(i, Math.sin(2 * Math.PI * midi(38) * t) * e * 0.05 + Math.sin(2 * Math.PI * midi(45) * t) * e * 0.02, 0);
  }
  // sub root under the pads
  for (let i = 0; i < rel(77.94) * SR; i++) {
    const t = i / SR;
    add(i, Math.sin(2 * Math.PI * midi(chordAt(t)[0] - 12) * t) * 0.03 * Math.min(1, t / 2), 0);
  }
  // master: duck the pads a touch through the dense S05 dialogue, fade the tail
  const master = (t) => (t < rel(77.94) ? 1 : Math.max(0.2, 1 - (t - rel(77.94)) / 3)) * Math.min(1, (DUR - t) / 1.2);
  for (let i = 0; i < N; i++) { const m = master(i / SR); L[i] *= m; R[i] *= m; }
  writeWav("music-p2.wav", [L, R]);
}

music();

sfx("sfx-scan.wav", 1.0, (o, N) => {
  const r = mulberry32(61);
  const bp = sweep("bp", 3, (t) => 600 + t * 3800);
  let ph = 0;
  for (let i = 0; i < N; i++) {
    const t = i / SR, e = Math.sin(Math.PI * Math.min(1, t / 0.95)) ** 2;
    ph += (2 * Math.PI * (520 + 620 * t)) / SR;
    o[i] = (bp(r() * 2 - 1, i) * 0.7 + Math.sin(ph) * 0.18) * e;
  }
});
sfx("sfx-ping.wav", 0.9, (o, N) => {
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    o[i] = (Math.sin(2 * Math.PI * 1760 * t) + 0.3 * Math.sin(2 * Math.PI * 2640 * t)) * Math.exp(-t * 7) * Math.min(1, t * 600);
  }
});
sfx("sfx-servo.wav", 1.6, (o, N) => {
  const lp = biquad("lp", 900, 0.9);
  let ph = 0;
  for (let i = 0; i < N; i++) {
    const t = i / SR, f = 90 + 50 * Math.sin(Math.PI * Math.min(1, t / 1.4));
    ph += (2 * Math.PI * f) / SR;
    const saw = ((ph / (2 * Math.PI)) % 1) * 2 - 1;
    const e = Math.min(1, t / 0.12) * Math.min(1, Math.max(0, (1.6 - t) / 0.3));
    o[i] = run(lp, saw) * e * (0.8 + 0.2 * Math.sin(2 * Math.PI * 23 * t));
  }
});
sfx("sfx-static.wav", 5.2, (o, N) => {
  const r = mulberry32(77), bp = biquad("bp", 2600, 0.6), hp = biquad("hp", 400, 0.7);
  let flutter = 0;
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    if (i % 480 === 0) flutter = 0.55 + 0.45 * r();
    const crackle = r() > 0.997 ? (r() * 2 - 1) * 3 : 0;
    const e = Math.min(1, t / 0.6) * Math.min(1, (5.2 - t) / 0.6);
    o[i] = (run(bp, run(hp, r() * 2 - 1)) * flutter + crackle * 0.4) * e;
  }
});
sfx("sfx-switch.wav", 0.2, (o, N) => {
  const r = mulberry32(88), hp = biquad("hp", 1800, 0.8);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const a = Math.exp(-t * 180), b = t > 0.045 ? Math.exp(-(t - 0.045) * 220) * 0.6 : 0;
    o[i] = run(hp, r() * 2 - 1) * (a + b) + Math.sin(2 * Math.PI * 2100 * t) * a * 0.5;
  }
});
