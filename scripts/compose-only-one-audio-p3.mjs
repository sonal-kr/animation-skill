// Composes the original audio for Only One Part 3, entirely in code (no samples, no licensing):
//   public/only-one/audio/music-p3.wav   t = 0 at global frame 5258 (87.633 s)
//     S09 hard limit: Part 2's F major warmth stops dead on "hard limit": boom + a dark cluster, low A-minor pad
//     S10 the desk: curious D-minor pizzicato for the light nib; a comic sliding horn under the paint roller;
//         a cool steady E-minor pulse for deep ultraviolet with a bell on "193"; one rising pluck per trick, a
//         small lift on "amazingly far"
//     S11 the print shop: a grumpy G-minor ostinato that gains a layer per pass, a drag on "slow", brass stab on
//         "expensive", a sour cluster on "error-prone"; sparse and sympathetic under her line
//     S12 the finer pen: glassy bells as the case opens, a delicate high arpeggio for 13.5 nm, 14 tiny plucks in
//         step with the count, and a swell + the "one machine" motif on "Extreme ultraviolet" that rings on into Part 4
//   public/only-one/audio/sfx-{splat,paint,register,lid}.wav
// Deterministic: seeded PRNG, so every run writes identical files.
// Usage: node scripts/compose-only-one-audio-p3.mjs
import { SR, mulberry32, midi, biquad, run, sweep, writeWav, sfx, setOut } from "./audio-lib.mjs";

setOut("public/only-one/audio");
const T0 = 5258;
const g2s = (g) => (g - T0) / 60;

function music() {
  const DUR = 47.0, N = Math.round(DUR * SR);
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

  // ── S09 · the hard limit (0 → 1.83 s) ──
  pad(0, 0.6, [41, 53, 60, 65, 69, 72, 76], 0.034, 0.05, 0.5); // Part 2's F-major tail, cut short
  const HL = g2s(5306);
  boom(HL, 0.22);
  stab(HL, [33, 45, 46, 52, 57], 0.02, 5, 1.6); // A + Bb cluster: a wall
  pad(HL + 0.1, g2s(5392), [33, 45, 52, 57, 60], 0.03, 0.4, 1.2);
  bell(g2s(5326), 69, 0.03, 0.3);

  // ── S10 a · the light nib (1.9 → 5.6 s): D-minor pizzicato ──
  const PIZ = [62, 65, 69, 65, 64, 65, 69, 72];
  pad(g2s(5380), g2s(5590), [38, 50, 57, 62, 65], 0.026, 0.8, 0.8);
  for (let k = 0, t = g2s(5384); t < g2s(5588); t += 0.3, k++) pluck(t, PIZ[k % 8], 0.03, k % 2 ? 0.4 : -0.4, 9);
  [69, 72, 74, 77].forEach((n, i) => pluck(g2s(5427) + i * 0.18, n, 0.03, 0.2, 7)); // the first line drawn
  [77, 74, 72, 69].forEach((n, i) => pluck(g2s(5494) + i * 0.18, n, 0.03, -0.2, 7)); // the second try, same fat line
  stab(g2s(5546), [50, 53, 56], 0.016, 4); // the red ✕

  // ── S10 b · the paint roller (5.6 → 8.8 s): comic horn, a splat ──
  pad(g2s(5594), g2s(5780), [43, 55, 59, 62, 65], 0.022, 0.5, 0.6);
  for (let k = 0, t = g2s(5600); t < g2s(5700); t += 0.3, k++) pluck(t, [67, 71, 74, 71][k % 4], 0.026, k % 2 ? 0.3 : -0.3, 9);
  horn(g2s(5672), 55, 50, 0.9, 0.035, -0.2); // roller dips in
  horn(g2s(5730), 53, 41, 1.1, 0.04, 0.2); // …and smears: a sliding "wahhh"

  // ── S10 c · deep ultraviolet, 193 nm (8.9 → 15.4 s): cool E-minor pulse ──
  const Em = [40, 52, 55, 59, 64], Cmaj7 = [36, 52, 55, 59, 64], Am9 = [45, 52, 57, 59, 64];
  pad(g2s(5795), g2s(5960), Em, 0.03, 1.0);
  pad(g2s(5940), g2s(6120), Cmaj7, 0.03, 0.9);
  pad(g2s(6100), g2s(6200), Am9, 0.03, 0.9);
  for (let k = 0, t = g2s(5800); t < g2s(6196); t += 60 / 96 / 2, k++) {
    const root = t < g2s(5960) ? 40 : t < g2s(6120) ? 36 : 45;
    if (k % 2 === 0) pluck(t, root + 12, 0.04, 0, 6);
    pluck(t, [64, 67, 71, 74, 71, 67][k % 6] + (t > g2s(5927) ? 12 : 0), 0.016, k % 2 ? 0.5 : -0.5, 10);
  }
  for (let k = 0; k < 8; k++) bell(g2s(5927) + k * 0.06, 76 + [0, 3, 7, 10, 12, 15, 19, 22][k], 0.01, -0.7 + k * 0.2); // the wave appears
  bell(g2s(6029), 71, 0.06, 0); // "193"
  bell(g2s(6029), 83, 0.03, 0.3);
  pluck(g2s(6029), 40, 0.07, 0, 3);

  // ── S10 d · clever tricks, pushed amazingly far (15.5 → 18.9 s) ──
  pad(g2s(6200), g2s(6405), [45, 57, 60, 64, 67, 71], 0.03, 0.6, 0.8);
  [[6204, 64], [6241, 67], [6288, 71], [6325, 74]].forEach(([g, n], i) => { pluck(g2s(g), n, 0.05, i % 2 ? 0.4 : -0.4, 5); bell(g2s(g), n + 12, 0.02, 0); });
  riser(g2s(6290), g2s(6356), 0.05, 21);
  stab(g2s(6356), [57, 60, 64, 67, 71, 76], 0.018); // "far"
  bell(g2s(6356), 83, 0.035, 0.2);

  // ── S11 · the print shop (18.8 → 33.0 s): grumpy G-minor ostinato, a layer per pass ──
  const BPM = 100, B = 60 / BPM;
  const ost = [43, 43, 50, 46, 43, 43, 50, 48];
  const PASSES = [6484, 6563, 6597, 6641].map(g2s);
  const s11a = g2s(6410), s11b = g2s(6905);
  pad(s11a, g2s(6730), [31, 43, 50, 55, 58], 0.026, 0.6, 0.6);
  for (let k = 0, t = s11a + 0.2; t < g2s(6735); t += B / 2, k++) {
    const layers = PASSES.filter((p) => t >= p - 0.05).length;
    pluck(t, ost[k % 8], 0.05, 0, 7); // bassoon-ish bass
    if (layers >= 1 && k % 2 === 0) tick(t, 0.05, -0.4, 300 + k);
    if (layers >= 2) pluck(t, ost[k % 8] + 19, 0.014, 0.5, 11);
    if (layers >= 3 && k % 2 === 1) pluck(t, ost[k % 8] + 24, 0.016, -0.5, 12);
    if (layers >= 4) tick(t + B / 4, 0.035, 0.4, 600 + k);
  }
  PASSES.forEach((p, i) => stab(p, [43 + i, 50 + i, 55 + i], 0.014, 4, 0.5));
  // "slow": the groove drags and sags
  for (let k = 0; k < 5; k++) pluck(g2s(6739) + k * (0.28 + k * 0.08), 55 - k * 2, 0.045, 0, 4.5);
  // "expensive": brass stab
  stab(g2s(6796), [46, 53, 58, 62, 65], 0.02, 8, 0.8);
  bell(g2s(6800), 82, 0.03, 0.5);
  // "error-prone": a sour cluster
  stab(g2s(6864), [49, 50, 56, 57], 0.022, 6, 1.0);
  // her line: sparse, sympathetic; a gentle descending sigh after "painful"
  pad(g2s(6930), s11b + 5.2, [39, 51, 55, 58, 62], 0.02, 0.8, 0.8);
  [[6948, 63], [7000, 62], [7062, 58], [7120, 60], [7160, 55]].forEach(([g, n], i) => pluck(g2s(g), n, 0.028, i % 2 ? 0.3 : -0.3, 6));
  horn(g2s(7190), 51, 46, 0.8, 0.022, 0); // "painful" sigh

  // ── S12 · the finer pen (32.6 → 43.9 s, tail to 47 s) ──
  const S12 = g2s(7215);
  pad(S12, g2s(7380), [41, 53, 60, 64, 69], 0.026, 0.8, 0.8);
  // case opens: glassy bells
  [0, 4, 7, 11, 14, 16, 19].forEach((d, i) => bell(g2s(7300) + i * 0.07, 76 + d, 0.016, -0.6 + i * 0.2));
  // 13.5 nm: a delicate high arpeggio on a bright Fmaj9 → Dm9
  pad(g2s(7370), g2s(7620), [41, 53, 57, 60, 64, 67], 0.028, 1.0);
  pad(g2s(7600), g2s(7780), [38, 50, 57, 60, 64, 65], 0.028, 0.8);
  for (let k = 0, t = g2s(7418); t < g2s(7628); t += 0.15, k++) pluck(t, [84, 88, 91, 93, 91, 88][k % 6], 0.012, k % 2 ? 0.6 : -0.6, 12);
  bell(g2s(7465), 88, 0.04, 0.2); // "13.5"
  // 14 tiny plucks in step with the count (one every 4 frames from "fourteen")
  for (let k = 0; k < 14; k++) pluck(g2s(7633 - 2) + (k * 4) / 60, 84 + [0, 2, 4, 7, 9, 12, 14][k % 7], 0.018, -0.7 + k * 0.1, 14);
  stab(g2s(7690), [53, 57, 60, 65, 69, 72], 0.016); // "shorter"
  // "Extreme ultraviolet": swell, boom, the motif high and broad, rings on into Part 4
  riser(g2s(7730), g2s(7802), 0.06, 33);
  const EX = g2s(7800);
  boom(EX, 0.2, 7);
  pad(EX, DUR - 1.2, [38, 50, 57, 62, 65, 69, 74], 0.04, 0.15, 2.5);
  motif(EX + 0.05, 62, 0.06, 0.2);
  motif(EX + 0.05, 74, 0.03, 0.2);
  [0, 7, 10, 7, 12, 19].forEach((d, i) => bell(EX + 0.05 + i * 0.2, 74 + d, 0.024, -0.5 + i * 0.2));

  // sub under S10c / S11
  for (let i = Math.floor(g2s(5800) * SR); i < g2s(6735) * SR; i++) {
    const t = i / SR;
    const root = t < g2s(5960) ? 40 : t < g2s(6120) ? 36 : t < g2s(6405) ? 45 : 31;
    add(i, Math.sin(2 * Math.PI * midi(root) * t) * 0.02, 0);
  }
  const master = (t) => Math.min(1, (DUR - t) / 2.5);
  for (let i = 0; i < N; i++) { const m = master(i / SR); L[i] *= m; R[i] *= m; }
  writeWav("music-p3.wav", [L, R]);
}

music();

// wet paint splat: a low thump with a sticky, filtered burst
sfx("sfx-splat.wav", 0.7, (o, N) => {
  const r = mulberry32(111), bp = biquad("bp", 700, 1.2), lp = biquad("lp", 300, 0.8);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const k = Math.exp(-t * 14), wob = 1 + 0.5 * Math.sin(2 * Math.PI * 30 * t) * Math.exp(-t * 8);
    o[i] = (run(bp, r() * 2 - 1) * 0.8 * wob + run(lp, r() * 2 - 1) * 1.2) * k * Math.min(1, t * 400) + Math.sin(2 * Math.PI * (90 - 40 * t) * t) * Math.exp(-t * 18) * 0.6;
  }
});
// paint roller rolling: sticky crackle under a soft hiss (1.6 s)
sfx("sfx-paint.wav", 1.6, (o, N) => {
  const r = mulberry32(121), bp = biquad("bp", 2200, 0.9), hp = biquad("hp", 5000, 0.7);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const e = Math.min(1, t / 0.08) * Math.min(1, (1.6 - t) / 0.3);
    const crackle = r() > 0.993 ? (r() * 2 - 1) * 3 : 0;
    o[i] = (run(bp, r() * 2 - 1) * 0.35 + run(hp, crackle) * 0.8) * e * (0.8 + 0.2 * Math.sin(2 * Math.PI * 7 * t));
  }
});
// cash register: drawer clunk + bell
sfx("sfx-register.wav", 1.4, (o, N) => {
  const r = mulberry32(131), lp = biquad("lp", 500, 0.8);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const clunk = run(lp, r() * 2 - 1) * Math.exp(-t * 30) * 1.2;
    const t2 = t - 0.12;
    const b = t2 > 0 ? [1, 2.76, 5.4].reduce((a, k, j) => a + Math.sin(2 * Math.PI * 1568 * k * t2) * Math.exp(-t2 * (3 + j * 3)) / (j + 1), 0) : 0;
    o[i] = clunk + b * 0.5;
  }
});
// instrument case lid: two soft latches + a hinge creak
sfx("sfx-lid.wav", 0.8, (o, N) => {
  const r = mulberry32(141), bp = biquad("bp", 2600, 3), bp2 = sweep("bp", 6, (t) => 600 + 500 * t);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const c1 = Math.exp(-t * 200), t2 = t - 0.09, c2 = t2 > 0 ? Math.exp(-t2 * 200) : 0;
    const creak = t > 0.2 && t < 0.7 ? bp2((r() * 2 - 1) * (0.5 + 0.5 * Math.sin(2 * Math.PI * 40 * t)), i) * 0.25 * Math.sin(((t - 0.2) / 0.5) * Math.PI) : 0;
    o[i] = run(bp, r() * 2 - 1) * (c1 + c2) + creak;
  }
});
