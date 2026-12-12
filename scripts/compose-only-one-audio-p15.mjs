// Composes the original audio for Only One Part 15, entirely in code (no samples, no licensing):
//   public/only-one/audio/music-p15.wav   t = 0 at global frame 32654 (544.24 s)
//     S59 Part 14's A minor add9 tick-tock rings on; a two-note shrug for "Pretty much."
//     S60 a forward eighth-note pulse (A minor → F → C → G) for "isn't standing still", a timpani + low boom when
//         the module lands on "newest", a brass bloom and a bell for "High-NA", a rising music-box run while the price
//         counts to $400,000,000, a riser into the dive
//     S61 a glassy shimmer; one bright note per printed line, a bell + soft choir for "8 nanometers"
//     S62 a light pizzicato drafting figure under the pencil, a low brass swell as the outline grows, a stamp hit on
//         "2030s"
//     S63 a bell for 2025, a rising ripple (one note per magnet) up to a warm C maj9 on "48", a choir swell for "the
//         entire planet's supply", a thin, suspended close on "fewer than one a week" (held into Part 16)
// Deterministic: seeded PRNG, so every run writes identical files.
// Usage: node scripts/compose-only-one-audio-p15.mjs
import { SR, mulberry32, midi, biquad, run, sweep, writeWav, sfx, setOut } from "./audio-lib.mjs";

setOut("public/only-one/audio");
const T0 = 32654;
const g2s = (g) => (g - T0) / 60;

function music() {
  const DUR = 30.8, N = Math.round(DUR * SR);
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
  // choir: pure sines with slow vibrato, very soft attack
  const choir = (t0, t1, notes, amp) => {
    for (let v = 0; v < notes.length; v++) {
      const f0 = midi(notes[v]);
      let ph = 0;
      for (let i = Math.max(0, Math.floor(t0 * SR)); i < Math.min(N, (t1 + 1.5) * SR); i++) {
        const t = i / SR - t0;
        const env = Math.min(1, t / 0.8) * Math.min(1, Math.max(0, (t1 + 1.5 - t0 - t) / 1.5));
        ph += (2 * Math.PI * f0 * (1 + 0.004 * Math.sin(2 * Math.PI * 5 * t + v))) / SR;
        add(i, (Math.sin(ph) + 0.25 * Math.sin(2 * ph) + 0.1 * Math.sin(3 * ph)) * env * amp, ((v % 3) - 1) * 0.6);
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
  const boom = (t0, amp, seed = 5, len = 3.5) => {
    const r = mulberry32(seed), lp = biquad("lp", 180, 0.8);
    for (let i = Math.max(0, Math.floor(t0 * SR)); i < Math.min(N, (t0 + len) * SR); i++) {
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
  const brass = (t0, t1, notes, amp) => {
    for (const n of notes) {
      const lp = sweep("lp", 0.9, (t) => 200 + 1300 * Math.min(1, t / (t1 - t0)));
      let ph1 = 0, ph2 = 0;
      for (let i = Math.max(0, Math.floor(t0 * SR)); i < Math.min(N, (t1 + 1.5) * SR); i++) {
        const t = i / SR - t0, k = Math.min(1, t / (t1 - t0));
        ph1 += (2 * Math.PI * midi(n) * 1.003) / SR; ph2 += (2 * Math.PI * midi(n) * 0.997) / SR;
        const saw = (((ph1 / Math.PI) % 2) - 1 + ((ph2 / Math.PI) % 2) - 1) * 0.5;
        const e = k * Math.min(1, Math.max(0, (t1 + 1.5 - t0 - t) / 1.5));
        add(i, lp(saw, i) * e * amp, 0);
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
  const kick = (t0, amp) => {
    for (let i = Math.floor(t0 * SR); i < Math.min(N, (t0 + 0.35) * SR); i++) {
      const t = i / SR - t0;
      add(i, Math.sin(2 * Math.PI * (55 + 90 * Math.exp(-t * 30)) * t) * Math.exp(-t * 9) * Math.min(1, t * 2000) * amp, 0);
    }
  };

  // a breathy woodwind: sine + a little noise, vibrato after the attack
  const flute = (t0, dur, n, amp, pan = -0.2, seed = 3) => {
    const f0 = midi(n), r = mulberry32(seed), bp = biquad("bp", f0 * 2, 3);
    let ph = 0;
    for (let i = Math.max(0, Math.floor(t0 * SR)); i < Math.min(N, (t0 + dur + 0.3) * SR); i++) {
      const t = i / SR - t0;
      const env = Math.min(1, t / 0.08) * Math.min(1, Math.max(0, (dur + 0.3 - t) / 0.3));
      ph += (2 * Math.PI * f0 * (1 + 0.006 * Math.sin(2 * Math.PI * 5.2 * t) * Math.min(1, t / 0.3))) / SR;
      add(i, (Math.sin(ph) + 0.18 * Math.sin(2 * ph) + run(bp, r() * 2 - 1) * 0.25) * env * amp, pan);
    }
  };
  // a pure, perfectly steady tone (the "flat" line)
  const pure = (t0, t1, n, amp) => {
    const f0 = midi(n);
    for (let i = Math.max(0, Math.floor(t0 * SR)); i < Math.min(N, (t1 + 1) * SR); i++) {
      const t = i / SR - t0;
      const env = Math.min(1, t / 0.4) * Math.min(1, Math.max(0, (t1 + 1 - t0 - t) / 1));
      add(i, Math.sin(2 * Math.PI * f0 * t) * env * amp, 0);
    }
  };
  const gliss = (t0, dur, n0, n1, amp) => {
    let ph = 0;
    for (let i = Math.floor(t0 * SR); i < Math.min(N, (t0 + dur) * SR); i++) {
      const t = i / SR - t0, k = t / dur;
      ph += (2 * Math.PI * midi(n0 + (n1 - n0) * k * k)) / SR;
      add(i, (Math.sin(ph) + 0.3 * Math.sin(2 * ph)) * Math.sin(Math.PI * k) * amp, -0.6 + 1.2 * k);
    }
  };


  // a music box / celesta: bright, quick decay
  const box = (t0, n, amp, pan = 0) => {
    const f0 = midi(n);
    for (let i = Math.max(0, Math.floor(t0 * SR)); i < Math.min(N, (t0 + 1.6) * SR); i++) {
      const t = i / SR - t0;
      const s = Math.sin(2 * Math.PI * f0 * t) * Math.exp(-t * 3.2) + 0.4 * Math.sin(2 * Math.PI * f0 * 4.02 * t) * Math.exp(-t * 9);
      add(i, s * amp * Math.min(1, t * 600), pan);
    }
  };
  // soft E-piano (sine + bell partial, tremolo)
  const epiano = (t0, notes, amp, len = 2.2) => {
    for (const n of notes) {
      const f0 = midi(n);
      for (let i = Math.max(0, Math.floor(t0 * SR)); i < Math.min(N, (t0 + len) * SR); i++) {
        const t = i / SR - t0;
        const e = Math.min(1, t * 200) * Math.exp(-t * 1.3);
        add(i, (Math.sin(2 * Math.PI * f0 * t) + 0.25 * Math.sin(2 * Math.PI * f0 * 2 * t) * Math.exp(-t * 4)) * e * amp * (1 + 0.15 * Math.sin(2 * Math.PI * 4.5 * t)), (n % 5) * 0.1 - 0.2);
      }
    }
  };
  const timp = (t0, amp, n = 31) => {
    for (let i = Math.floor(t0 * SR); i < Math.min(N, (t0 + 1.2) * SR); i++) {
      const t = i / SR - t0;
      add(i, Math.sin(2 * Math.PI * midi(n) * (1 + 0.03 * Math.exp(-t * 20)) * t) * Math.exp(-t * 3) * Math.min(1, t * 900) * amp, 0);
    }
  };
  // archive crackle: sparse clicks + hiss, fading out by t1
  const crackle = (t0, t1, amp) => {
    const r = mulberry32(777), hp = biquad("hp", 2500, 0.7);
    for (let i = Math.floor(t0 * SR); i < Math.min(N, t1 * SR); i++) {
      const t = i / SR;
      const fade = Math.min(1, (t - t0) / 0.6) * Math.min(1, (t1 - t) / 1.2);
      const n = run(hp, r() * 2 - 1) * 0.08 + (r() < 0.0009 ? (r() * 2 - 1) * 1.2 : 0);
      add(i, n * amp * fade, (r() - 0.5) * 0.4);
    }
  };
  // ── S59 · Part 14's chord rings on, the tick-tock stops; a shrug ──
  pad(0, g2s(32730), [45, 52, 57, 59, 60, 64], 0.012, 0.05, 0.9);
  for (let t = 0.1, k = 0; t < g2s(32730); t += 0.5, k++) box(t, k % 2 ? 72 : 76, 0.004, k % 2 ? 0.3 : -0.3);
  pluck(g2s(32672), 69, 0.008, -0.2, 5);
  pluck(g2s(32690), 64, 0.008, 0.2, 4);

  // ── S60 · the hall: a forward pulse ──
  const b60 = 60 / 104 / 2;
  const roots = [33, 33, 29, 29, 36, 36, 31, 31];
  const chords = [[45, 52, 57, 60, 64], [41, 48, 53, 57, 60], [36, 48, 52, 55, 60], [43, 50, 55, 59, 62]];
  const s60a = g2s(32740), s60b = g2s(33236);
  for (let t = s60a, k = 0; t < s60b; t += b60, k++) {
    const bar = Math.floor(k / 8) % 4;
    const grow = Math.min(1, (t - s60a) / 3);
    pluck(t, roots[bar * 2] + (k % 2 ? 12 : 0), 0.010 + 0.004 * grow, 0, 9);
    tick(t + b60 / 2, 0.018 + 0.012 * grow, k % 2 ? 0.4 : -0.4, 3100 + k);
    if (k % 4 === 0 && t > g2s(32797)) kick(t, 0.035);
  }
  for (let bar = 0; bar < 8; bar++) {
    const t0 = s60a + bar * b60 * 8;
    if (t0 < s60b) pad(t0, Math.min(s60b, t0 + b60 * 8), chords[bar % 4], 0.009, 0.4, 0.4);
  }
  // the module lands on "newest"
  boom(g2s(32928), 0.07, 81, 2.6);
  timp(g2s(32928), 0.05, 33);
  stab(g2s(32928), [45, 52, 57, 64], 0.016, 6, 0.8);
  // "High-NA"
  brass(g2s(33015), g2s(33080), [41, 48, 53, 57], 0.010);
  bell(g2s(33019), 81, 0.012, 0.2);
  choir(g2s(33019), g2s(33090), [65, 69, 72], 0.005);
  // the price counts up
  for (let i = 0; i < 12; i++) box(g2s(33131 + i * 7), [57, 60, 64, 67, 69, 72, 76, 79, 81, 84, 88, 91][i], 0.005, -0.4 + i * 0.07);
  bell(g2s(33224), 84, 0.01, 0.3);
  riser(g2s(33208), g2s(33244), 0.03, 351);

  // ── S61 · the lines: glassy shimmer, a note per printed line ──
  pad(g2s(33240), g2s(33440), [52, 59, 64, 66, 71], 0.010, 0.4, 0.6); // E sus2 add9
  pure(g2s(33240), g2s(33430), 88, 0.0025);
  for (let i = 0; i < 13; i++) box(g2s(33274 + i * 4), [76, 78, 80, 83, 85, 88, 90, 88, 85, 83, 80, 78, 76][i], 0.0045, -0.5 + i * 0.08);
  bell(g2s(33356), 88, 0.012, 0.1);
  choir(g2s(33356), g2s(33430), [64, 71, 76], 0.006);

  // ── S62 · the blueprint: pizzicato drafting figure ──
  const b62 = 60 / 112 / 2;
  const piz = [50, 57, 62, 57, 53, 60, 65, 60];
  for (let t = g2s(33446), k = 0; t < g2s(33720); t += b62, k++) pluck(t, piz[k % 8] + 12, 0.007, k % 2 ? 0.35 : -0.35, 11);
  pad(g2s(33446), g2s(33650), [38, 50, 53, 57], 0.009, 0.6, 0.4);
  brass(g2s(33494), g2s(33640), [38, 45, 50], 0.009);
  timp(g2s(33650), 0.055, 38);
  boom(g2s(33650), 0.05, 83, 2);
  stab(g2s(33650), [41, 53, 57, 60, 65], 0.016, 6, 1.0);
  pad(g2s(33652), g2s(33740), [41, 53, 57, 60, 64], 0.010, 0.05, 0.6); // F maj7

  // ── S63 · the planner ──
  bell(g2s(33756), 79, 0.012, -0.2);
  pad(g2s(33746), g2s(33950), [36, 48, 55, 60, 62], 0.009, 0.6, 0.4);
  const ripple = [60, 62, 64, 67, 69];
  for (let j = 0; j < 48; j++) {
    const n = ripple[j % 5] + 12 * Math.floor(j / 15);
    box(g2s(33813 + j * 3), Math.min(96, n), 0.0028 + 0.002 * (j / 48), (j % 2 ? 0.35 : -0.35) * (1 - j / 60));
  }
  stab(g2s(33954), [36, 48, 55, 59, 62, 64], 0.014, 5, 1.4);
  pad(g2s(33954), g2s(34340), [36, 48, 52, 55, 59, 62], 0.012, 0.08, 0.8); // C maj9
  bell(g2s(33956), 84, 0.012, 0.15);
  choir(g2s(34114), g2s(34320), [60, 64, 67, 71], 0.007);
  timp(g2s(34114), 0.03, 36);
  // "fewer than one a week": thin and suspended
  pad(g2s(34345), DUR - 0.2, [43, 50, 55, 60, 62], 0.010, 0.5, 1.0); // G sus4 add9
  [[34351, 74], [34382, 72], [34422, 67]].forEach(([g, n], i) => pluck(g2s(g), n, 0.008, -0.2 + i * 0.2, 4));
  bell(g2s(34440), 79, 0.007, 0);

  const master = (t) => Math.min(1, (DUR - t) / 1.4);
  for (let i = 0; i < N; i++) { const m = master(i / SR); L[i] *= m; R[i] *= m; }
  writeWav("music-p15.wav", [L, R]);
}

music();
