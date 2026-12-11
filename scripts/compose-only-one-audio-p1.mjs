// Composes the original audio for Only One Part 1, entirely in code (no samples, no licensing):
//   public/only-one/audio/music-p1.wav   cold-open cue (stereo, 48 kHz), t = 0 at global 0 s
//   public/only-one/audio/sfx-{zap,thunk,spin,lights,roll,hum}.wav
// The "one machine" motif (D–A–C–A, a lone rising fifth that comes back) is stated here and reused later.
// Deterministic: seeded PRNG, so every run writes identical files.
// Usage: node scripts/compose-only-one-audio-p1.mjs
import { SR, mulberry32, midi, biquad, run, sweep, writeWav, sfx, setOut } from "./audio-lib.mjs";

setOut("public/only-one/audio");
const f2s = (f) => f / 60;

function music() {
  const DUR = 48, N = Math.round(DUR * SR);
  const L = new Float32Array(N), R = new Float32Array(N);
  const add = (i, v, pan = 0) => { if (i >= 0 && i < N) { L[i] += v * 0.5 * (1 - pan); R[i] += v * 0.5 * (1 + pan); } };
  const BEAT = 60 / 96;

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
    for (let i = Math.floor(t0 * SR); i < Math.min(N, (t0 + 3.5) * SR); i++) {
      const t = i / SR - t0;
      const f = 46 * Math.exp(-t * 0.6) + 30;
      add(i, (Math.sin(2 * Math.PI * f * t) * 0.9 + run(lp, r() * 2 - 1) * 0.5) * Math.exp(-t * 1.4) * Math.min(1, t * 200) * amp, 0);
    }
  };
  const riser = (t0, t1, amp) => {
    const r = mulberry32(9), bp = sweep("bp", 2, (t) => 300 + 2600 * Math.pow(t / (t1 - t0), 2));
    for (let i = Math.floor(t0 * SR); i < Math.min(N, t1 * SR); i++) {
      const t = i / SR - t0, k = t / (t1 - t0);
      add(i, (bp(r() * 2 - 1, i) * 0.6 + Math.sin(2 * Math.PI * (220 + 440 * k) * t) * 0.08) * k * k * amp, Math.sin(t * 3) * 0.3);
    }
  };

  // chords
  const Dm9 = [50, 57, 60, 64, 65, 69];
  const Bbmaj7 = [46, 53, 57, 62, 65, 69];
  const Fadd9 = [41, 53, 57, 60, 67, 69];
  const Csus = [48, 55, 60, 62, 67, 72];
  const Gm9 = [43, 50, 57, 58, 62, 65];
  const Asus = [45, 52, 57, 62, 64, 69];
  const Dmaj = [50, 57, 62, 66, 69, 74];

  // phone + chip (0–18.4): soft pad + 8th-note pulse
  pad(0.0, 8.0, Dm9, 0.032, 2.2);
  pad(8.0, 13.0, Bbmaj7, 0.034);
  pad(13.0, 18.4, Fadd9, 0.032);
  const chordAt = (t) => (t < 8 ? Dm9 : t < 13 ? Bbmaj7 : t < 18.4 ? Fadd9 : t < 22 ? Gm9 : t < 26 ? Bbmaj7 : t < 29.5 ? Csus : Dm9);
  for (let t = 0.6, k = 0; t < 18.0; t += BEAT / 2, k++) {
    const ch = chordAt(t);
    const lift = t > 4.5 ? 12 : 0; // brighter once we are inside the chip
    pluck(t, ch[2 + (k % 3)] + (k % 4 === 3 ? lift : 0), 0.03 + (t > 4.5 ? 0.012 : 0), k % 2 ? 0.45 : -0.45, 6);
  }
  // the motif on "chip" and on "printed with light"
  const motif = (t0, base, amp, step = BEAT / 2) => [0, 7, 10, 7].forEach((d, i) => pluck(t0 + i * step, base + d, amp, 0.2 * (i - 1.5), 4));
  motif(f2s(119), 62, 0.06);
  motif(f2s(552), 74, 0.05);
  // print-light shimmer
  for (let k = 0; k < 10; k++) bell(f2s(552) + k * 0.09, 81 + [0, 2, 5, 7, 9, 12, 14, 17, 19, 21][k], 0.012, -0.8 + k * 0.17);
  // blood cell: low bell on "tiny", ticking count, warm bell on "red blood cell"
  bell(f2s(802), 50, 0.05, -0.2);
  for (let k = 0; k < 20; k++) pluck(f2s(929) + k * 0.05, 86, 0.012, k % 2 ? 0.5 : -0.5, 12);
  bell(f2s(1009), 69, 0.04, 0.2);

  // the machine (18.4–29.5): low swell, boom on "machine", bigger chords
  pad(18.4, 22.0, Gm9, 0.034, 2.4);
  riser(f2s(1126), f2s(1296), 0.05);
  boom(f2s(1296), 0.22);
  pad(21.7, 26.0, Bbmaj7.map((n) => n - 12).concat([69, 74]), 0.04, 0.3);
  pad(26.0, 29.5, Csus, 0.036, 0.6);
  for (let t = f2s(1302), k = 0; t < 29.3; t += BEAT, k++) pluck(t, chordAt(t)[0] - 12, 0.06, 0, 4); // heavy pulse
  // bus stab, price stab (rising)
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
  stab(f2s(1404), [58, 62, 65, 70], 0.022);
  stab(f2s(1498), [60, 64, 67, 72], 0.02);
  stab(f2s(1532), [62, 65, 69, 74], 0.024);
  // "only one company": the motif alone, high
  motif(f2s(1628), 74, 0.05, 0.16);

  // "One?" (29.5–35.5): sparse curious plucks over a thin Dm
  pad(29.5, 36.0, [50, 57, 64, 69], 0.022, 0.6);
  [[f2s(1769), 74], [f2s(1785), 77], [f2s(1832), 76], [f2s(1856), 79], [f2s(1880), 81]].forEach(([t, n], k) => pluck(t, n, 0.04, k % 2 ? 0.4 : -0.4, 5));
  bell(f2s(1955), 62, 0.06, 0); // "One."
  bell(f2s(1955), 74, 0.03, 0.3);
  // "A Dutch company called ASML": warm resolve
  pad(33.4, 36.1, Dmaj, 0.03, 0.4, 1.2);
  motif(f2s(2080), 62, 0.05);
  // "something absurd": tension
  pad(36.1, 39.8, Asus, 0.03, 0.8, 1);
  riser(f2s(2200), f2s(2388), 0.08);

  // the star (39.8–44.7+): pulse locked to the strobe (same accelerating gaps as the picture)
  const first = 2350 + 82; // S05 local (W1.star − 4) → global
  let f = first, gap = 44;
  while (f < 2684 + 150) {
    const t = f2s(f);
    pluck(t, 38, 0.06, 0, 9);
    pluck(t, 74 + (Math.round(f) % 3) * 3, 0.02, (Math.round(f) % 2) * 0.6 - 0.3, 14);
    f += Math.max(2, Math.round(gap));
    gap *= 0.74;
  }
  pad(39.8, 46.0, [38, 50, 57, 62, 64, 69], 0.035, 0.8, 2);

  // sub under everything
  for (let i = 0; i < 39.8 * SR; i++) {
    const t = i / SR;
    add(i, Math.sin(2 * Math.PI * midi(chordAt(t)[0] - 12) * t) * 0.026 * Math.min(1, t / 2), 0);
  }
  const master = (t) => Math.min(1, (DUR - t) / 2.5);
  for (let i = 0; i < N; i++) { const m = master(i / SR); L[i] *= m; R[i] *= m; }
  writeWav("music-p1.wav", [L, R]);
}

music();

// laser hit + plasma pop: short red click, then a violet whoomph
sfx("sfx-zap.wav", 0.6, (o, N) => {
  const r = mulberry32(31), bp = sweep("bp", 1.4, (t) => 4000 * Math.exp(-t * 9) + 400);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const click = Math.sin(2 * Math.PI * 2400 * t) * Math.exp(-t * 160);
    const whoomph = bp(r() * 2 - 1, i) * Math.exp(-t * 7) * Math.min(1, t * 300);
    const sub = Math.sin(2 * Math.PI * (90 * Math.exp(-t * 4) + 40) * t) * Math.exp(-t * 6);
    o[i] = click * 0.5 + whoomph * 0.8 + sub * 0.6;
  }
});
// pin slamming into the globe
sfx("sfx-thunk.wav", 0.5, (o, N) => {
  const r = mulberry32(41), lp = biquad("lp", 900, 0.9);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    o[i] = (Math.sin(2 * Math.PI * (160 * Math.exp(-t * 12) + 70) * t) * 0.9 + run(lp, r() * 2 - 1) * 0.4) * Math.exp(-t * 14) * Math.min(1, t * 900);
  }
});
// a globe spinning on its axis: soft rotating whirr that slows
sfx("sfx-spin.wav", 2.2, (o, N) => {
  const r = mulberry32(51), bp = biquad("bp", 700, 1.2);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const rate = 14 * Math.exp(-t * 1.3) + 2;
    const am = 0.6 + 0.4 * Math.sin(2 * Math.PI * rate * t);
    o[i] = run(bp, r() * 2 - 1) * am * Math.min(1, t / 0.05) * Math.exp(-t * 1.4);
  }
});
// a row of ceiling panels switching on
sfx("sfx-lights.wav", 0.35, (o, N) => {
  const r = mulberry32(61), hp = biquad("hp", 900, 0.7);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    o[i] = run(hp, r() * 2 - 1) * Math.exp(-t * 60) * 0.8 + Math.sin(2 * Math.PI * 120 * t) * Math.exp(-t * 9) * 0.25 * Math.min(1, t * 400);
  }
});
// odometer digits rolling (fast ticks that slow down)
sfx("sfx-roll.wav", 1.3, (o, N) => {
  const r = mulberry32(71), hp = biquad("hp", 2500, 0.8);
  let next = 0, k = 0;
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    if (t >= next) { next = t + 0.025 + 0.12 * Math.pow(t / 1.3, 2.2); k = i; }
    const lt = (i - k) / SR;
    o[i] = run(hp, r() * 2 - 1) * Math.exp(-lt * 400) * 0.9;
  }
});
// phone glass hum (soft, airy)
sfx("sfx-hum.wav", 4.0, (o, N) => {
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const e = Math.min(1, t / 0.8) * Math.min(1, (4 - t) / 1.2);
    o[i] = (Math.sin(2 * Math.PI * 880 * t) * 0.3 + Math.sin(2 * Math.PI * 1320.6 * t) * 0.2 + Math.sin(2 * Math.PI * 220 * t) * 0.2) * e * (0.8 + 0.2 * Math.sin(2 * Math.PI * 3 * t));
  }
});
