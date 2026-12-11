// Composes the original audio for Only One Part 8, entirely in code (no samples, no licensing):
//   public/only-one/audio/music-p8.wav   t = 0 at global frame 17060 (284.33 s)
//     S27 Part 7's glassy Fmaj7 rings on; the chapter-three plate: a low boom + a bright glass cluster, a choir
//         swell on "the light"; "explodes": a burst + scattered high plucks flying out in every direction (wide pans);
//         "catch / shape / aim": the scatter folds into one bell, then a rising line; "with mirrors": nine glass pings
//         panned left → right like the beam; "Zeiss": a B♭ stab + bell
//     S28 morning in Oberkochen: an F major pastoral (soft pad, a breathy woodwind line, birds in the SFX)
//     S29 the optics hall: D minor 9 glass shimmer; the layer counter = a rapid ascending run; Mo / Si = low / high
//         alternating plucks; "flat": one pure, perfectly steady tone while everything else falls away; "Absurdly
//         flat!": a glass ping; the crane: a rising swell into the morph
//     S30 a broad F major swell for "the size of Germany", a tiny high tick for "its tallest bump"
//     S31 a hush: pizzicato ant steps, a "tink" for 1 mm; her line: a bright stab on "One millimeter!", a sweeping
//         glissando + warm F add9 on "Across a whole country!", left ringing into Part 9
//   public/only-one/audio/sfx-birds.wav
// Deterministic: seeded PRNG, so every run writes identical files.
// Usage: node scripts/compose-only-one-audio-p8.mjs
import { SR, mulberry32, midi, biquad, run, sweep, writeWav, sfx, setOut } from "./audio-lib.mjs";

setOut("public/only-one/audio");
const T0 = 17060;
const g2s = (g) => (g - T0) / 60;

function music() {
  const DUR = 38.6, N = Math.round(DUR * SR);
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

  // ── S27 · Part 7's Fmaj7 rings on; the plate ──
  pad(0, 1.0, [41, 53, 57, 64, 69], 0.018, 0.05, 0.8);
  choir(0, 1.2, [65, 69, 72, 76], 0.01);
  boom(0.05, 0.12, 51, 2.2);
  const plate = 0.55;
  [77, 81, 84, 88, 91].forEach((n, k) => bell(plate + k * 0.035, n, 0.016, -0.5 + k * 0.25));
  pad(plate, g2s(17200), [38, 50, 57, 62, 65, 69, 76], 0.02, 0.6, 0.5); // Dm9
  choir(g2s(17140), g2s(17205), [69, 72, 76, 81], 0.012); // "the light"
  // "explodes": a burst, then high plucks thrown in every direction
  boom(g2s(17205), 0.16, 53, 2.5);
  riser(g2s(17170), g2s(17207), 0.05, 55);
  stab(g2s(17207), [38, 50, 57, 62, 65, 69], 0.02, 7, 1.2);
  const r1 = mulberry32(801);
  for (let t = g2s(17210); t < g2s(17395); t += 0.06) {
    pluck(t, [81, 84, 86, 88, 89, 91, 93, 96][Math.floor(r1() * 8)], 0.006 + 0.004 * r1(), r1() * 2 - 1, 9);
  }
  pad(g2s(17205), g2s(17400), [38, 50, 57, 62, 65, 69], 0.018, 0.3, 0.6);
  // catch → shape → aim
  pad(g2s(17395), g2s(17490), [46, 58, 62, 65, 69, 74], 0.02, 0.3, 0.6); // Bbmaj7 "catch"
  for (let k = 0; k < 6; k++) pluck(g2s(17400) + k * 0.06, [93, 89, 86, 84, 81, 77][k], 0.012, 0.6 - k * 0.24, 7); // folding in
  bell(g2s(17447), 77, 0.026, 0); // "shape": one point
  pad(g2s(17490), g2s(17640), [41, 53, 60, 65, 69, 72], 0.022, 0.3, 0.7); // F "aim"
  for (let k = 0; k < 8; k++) pluck(g2s(17494) + k * 0.07, 65 + [0, 4, 7, 12, 16, 19, 24, 28][k], 0.012, -0.6 + k * 0.17, 6);
  for (let k = 0; k < 9; k++) bell(g2s(17552) + k * 0.1, [84, 86, 88, 89, 91, 93, 96, 98, 100][k], 0.012, -0.8 + k * 0.2); // with mirrors
  pad(g2s(17640), g2s(17760), [46, 58, 62, 65, 70, 74], 0.02, 0.4, 0.6); // Bb
  stab(g2s(17712), [46, 58, 65, 70, 74], 0.02, 6, 1.0); // Zeiss
  bell(g2s(17714), 86, 0.02, 0.3);
  for (let k = 0; k < 6; k++) bell(g2s(17728) + k * 0.1, 91 + (k % 3) * 2, 0.007, -0.4 + k * 0.16); // typing sparkle

  // ── S28 · morning in Oberkochen ──
  const s28 = g2s(17752);
  riser(g2s(17725), s28, 0.03, 61);
  pad(s28, g2s(17925), [41, 53, 57, 60, 65, 69], 0.022, 0.5, 0.8);
  choir(s28 + 0.2, g2s(17920), [69, 72, 77], 0.007);
  [[17770, 77, 0.35], [17795, 81, 0.35], [17820, 84, 0.5], [17852, 81, 0.3], [17868, 79, 0.3], [17885, 77, 0.6]].forEach(([g, n, d], k) => flute(g2s(g), d, n, 0.02, -0.25, 30 + k));
  bell(g2s(17862), 89, 0.014, 0.4); // the sign
  riser(g2s(17880), g2s(17930), 0.04, 63);

  // ── S29 · the optics hall: glass ──
  const s29 = g2s(17930);
  boom(s29, 0.06, 65, 1.6);
  pad(s29, g2s(18100), [38, 50, 57, 62, 64, 69, 76], 0.022, 0.5, 0.6); // Dm9
  for (let k = 0, t = s29 + 0.2; t < g2s(18000); t += 0.25, k++) pluck(t, [74, 76, 81, 76][k % 4], 0.008, k % 2 ? 0.4 : -0.4, 7);
  // the layer counter: an ascending run
  for (let k = 0; k < 36; k++) {
    const t = g2s(18004) + k * (1.33 / 36);
    pluck(t, 62 + Math.floor(k * 0.8), 0.007, k % 2 ? 0.35 : -0.35, 12);
    tick(t, 0.012, k % 2 ? 0.4 : -0.4, 1200 + k);
  }
  bell(g2s(18084), 93, 0.016, 0);
  pad(g2s(18100), g2s(18390), [34, 46, 53, 58, 62, 65, 69], 0.02, 0.4, 0.6); // Bbmaj9 for the stack
  // Mo / Si: low / high alternating
  for (let k = 0, t = g2s(18130); t < g2s(18380); t += 0.25, k++) pluck(t, k % 2 ? 81 : 57, k % 2 ? 0.008 : 0.016, k % 2 ? 0.45 : -0.45, 8);
  bell(g2s(18280), 88, 0.014, 0.3); // a few nm
  for (let k = 0; k < 7; k++) bell(g2s(18300) + k * 0.08, 96 - k * 2, 0.007, 0.5 - k * 0.12); // little reflections
  // "flat": one steady tone, the rest falls away
  pad(g2s(18390), g2s(18580), [41, 53, 60, 65, 69], 0.014, 0.6, 0.6);
  pure(g2s(18420), g2s(18640), 81, 0.03);
  bell(g2s(18541), 93, 0.02, 0.2); // absurdly flat!
  // the crane + morph
  riser(g2s(18600), g2s(18700), 0.05, 67);
  // ── S30 · the size of Germany ──
  pad(g2s(18690), g2s(18850), [29, 41, 53, 57, 60, 65, 69, 72], 0.026, 0.4, 0.7);
  brass(g2s(18700), g2s(18790), [41, 48, 53, 57], 0.012);
  choir(g2s(18705), g2s(18845), [65, 69, 72, 77], 0.012);
  boom(g2s(18732), 0.08, 71, 1.8);
  bell(g2s(18792), 100, 0.012, 0.2); // tallest bump
  bell(g2s(18820), 103, 0.008, -0.2);
  riser(g2s(18815), g2s(18856), 0.04, 73);

  // ── S31 · ant's-eye hush; her line ──
  pad(g2s(18856), g2s(19000), [41, 53, 60, 64, 69], 0.012, 0.4, 0.6);
  for (let k = 0; k < 10; k++) pluck(g2s(18856) + k * 0.115, [84, 86][k % 2], 0.006, -0.5 + k * 0.08, 18); // ant steps
  bell(g2s(18906), 96, 0.02, 0.3); // 1 mm
  stab(g2s(19006), [41, 53, 60, 65, 69, 72], 0.02, 6, 0.9); // One millimeter!
  bell(g2s(19050), 89, 0.018, -0.3);
  pad(g2s(19006), g2s(19110), [41, 53, 57, 60, 65], 0.02, 0.2, 0.5);
  gliss(g2s(19108), 0.7, 72, 96, 0.02); // across…
  pad(g2s(19112), DUR - 1.5, [29, 41, 53, 57, 60, 67, 72, 76], 0.026, 0.5, 1.4); // F add9, rings into Part 9
  choir(g2s(19120), DUR - 1.2, [65, 69, 72, 79], 0.012);
  bell(g2s(19176), 91, 0.016, 0.3);

  const master = (t) => Math.min(1, (DUR - t) / 2.5);
  for (let i = 0; i < N; i++) { const m = master(i / SR); L[i] *= m; R[i] *= m; }
  writeWav("music-p8.wav", [L, R]);
}

music();

// morning birds in the valley: a few chirps and a trill (4 s)
sfx("sfx-birds.wav", 4, (o, N) => {
  const r = mulberry32(811);
  const calls = Array.from({ length: 9 }, (_, k) => ({ t: 0.2 + k * 0.42 + r() * 0.2, f: 2600 + r() * 1800, n: 2 + Math.floor(r() * 4), up: r() > 0.5 }));
  for (const c of calls) {
    for (let j = 0; j < c.n; j++) {
      const t0 = c.t + j * 0.075, d = 0.055;
      let ph = 0;
      for (let i = Math.floor(t0 * SR); i < Math.min(N, (t0 + d) * SR); i++) {
        const t = i / SR - t0, k = t / d;
        ph += (2 * Math.PI * c.f * (c.up ? 1 + 0.35 * k : 1.35 - 0.35 * k)) / SR;
        o[i] += Math.sin(ph) * Math.sin(Math.PI * k) * 0.35;
      }
    }
  }
});
