// Composes the original audio for Only One Part 14, entirely in code (no samples, no licensing):
//   public/only-one/audio/music-p14.wav   t = 0 at global frame 30373 (506.22 s)
//     S53–S54 Part 13's held D sus2 lifts into a low D minor pulse for "whoever has these machines"; a hit per
//         container in the X-ray gantry (AI, smartphones, then a darker one for weapons), a bell as the chips glow, a
//         riser into the match-morph
//     S55 a glassy A minor arpeggio over the night map; F maj7 + a bell for "one company", a soft choir for "Taiwan",
//         the arpeggio doubles with a timpani pulse and brass for "fleets", a riser into the whip
//     S56 a dark C minor synth-bass ostinato in Shenzhen with ticks, a rising bell figure for "build its own", stabs
//         for the report, a low boom for "secret prototype", a heartbeat for the engineers
//     S57 a sparse hum; a bright swell when the prototype makes light, a hollow open fifth for "no chips yet", two
//         bells for 2028, a deflating glide for "later"
//     S58 a quiet waiting-room tick-tock on a music box over A minor add9, held unresolved into Part 15
//   public/only-one/audio/sfx-city.wav, sfx-neon.wav, sfx-rollshutter.wav, sfx-splitflap.wav
// Deterministic: seeded PRNG, so every run writes identical files.
// Usage: node scripts/compose-only-one-audio-p14.mjs
import { SR, mulberry32, midi, biquad, run, sweep, writeWav, sfx, setOut } from "./audio-lib.mjs";

setOut("public/only-one/audio");
const T0 = 30373;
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
  // ── S53 · Part 13's chord tails, then the pulse ──
  pad(0, g2s(30420), [38, 45, 50, 52, 57, 64], 0.012, 0.05, 0.8);

  // ── S54 · the X-ray hall: a low D minor pulse ──
  const b54 = 60 / 96 / 2;
  const p0 = g2s(30400), p1 = g2s(30760);
  const bass54 = [26, 26, 38, 26, 29, 29, 41, 29];
  for (let t = p0, k = 0; t < p1; t += b54, k++) {
    pluck(t, bass54[k % 8], 0.011, 0, 10);
    tick(t + b54 / 2, 0.03, k % 2 ? 0.4 : -0.4, 2100 + k);
    if (k % 4 === 0) kick(t, 0.045);
  }
  pad(p0, p1, [38, 45, 50, 53], 0.010, 1.0, 0.4);
  const ARRIVE = [30495, 30650, 30712];
  const HITS = [[38, 45, 50, 57], [41, 48, 53, 60], [39, 46, 51, 58]];
  ARRIVE.forEach((g, i) => {
    boom(g2s(g - 6), 0.06 + i * 0.01, 61 + i, 2.4);
    stab(g2s(g - 6), HITS[i], 0.018, 6, 0.8);
    timp(g2s(g - 6), 0.04, [26, 29, 27][i]);
    bell(g2s(g + 12), [74, 77, 75][i], 0.008, -0.3 + i * 0.3);
  });
  riser(g2s(30740), g2s(30770), 0.03, 341);

  // ── S55 · the night map ──
  const ar = [57, 60, 64, 69, 72, 69, 64, 60];
  for (let t = g2s(30770), k = 0; t < g2s(31262); t += 60 / 108 / 2, k++) {
    const fleets = t > g2s(31182);
    const n = t > g2s(30971) ? [53, 57, 60, 64, 69, 64, 60, 57][k % 8] : ar[k % 8];
    box(t, n + 12, fleets ? 0.006 : 0.0045, (k % 2 ? 0.35 : -0.35));
    if (fleets) box(t + 60 / 108 / 4, n + 24, 0.0035, k % 2 ? -0.3 : 0.3);
  }
  pad(g2s(30770), g2s(30975), [45, 52, 57, 60, 64], 0.011, 0.8, 0.5);
  pad(g2s(30971), g2s(31262), [41, 53, 57, 60, 64], 0.011, 0.3, 0.4); // F maj7
  bell(g2s(30971), 81, 0.012, 0.1);
  choir(g2s(31036), g2s(31160), [64, 69, 72], 0.006);
  pluck(g2s(31117), 76, 0.012, 0.2, 5);
  for (let i = 0; i < 6; i++) timp(g2s(31182 + i * 13), 0.03, [29, 33, 29, 36, 29, 33][i]);
  brass(g2s(31182), g2s(31250), [41, 48, 53], 0.010);
  riser(g2s(31236), g2s(31264), 0.035, 343);

  // ── S56 · Shenzhen: a dark synth-bass ostinato ──
  const b56 = 60 / 100 / 2;
  const bass56 = [36, 36, 48, 36, 39, 39, 51, 39, 34, 34, 46, 34, 41, 41, 53, 41];
  for (let t = g2s(31266), k = 0; t < g2s(31900); t += b56, k++) {
    pluck(t, bass56[k % 16], 0.012, 0, 12);
    tick(t + b56 / 2, 0.022, k % 2 ? 0.5 : -0.5, 2400 + k);
  }
  pad(g2s(31266), g2s(31900), [36, 48, 51, 55], 0.010, 1.2, 0.5);
  [0, 1, 2, 3, 4].forEach((i) => bell(g2s(31368 + i * 10), [60, 63, 67, 70, 72][i], 0.007, -0.4 + i * 0.2));
  stab(g2s(31462), [36, 48, 55], 0.014, 5, 0.6);
  boom(g2s(31628), 0.07, 71, 3);
  for (let t = g2s(31705), k = 0; t < g2s(31790); t += 0.07, k++) pluck(t, [48, 49, 55][k % 3], 0.005, (k % 2) - 0.5, 14);
  for (let t = g2s(31818), k = 0; t < g2s(31902); t += 60 / 80 / 2, k++) kick(t, k % 2 ? 0.03 : 0.05);
  riser(g2s(31880), g2s(31908), 0.03, 347);

  // ── S57 · the prototype lab ──
  pad(g2s(31908), g2s(31994), [38, 45], 0.008, 0.6, 0.3);
  boom(g2s(31994), 0.08, 73, 3);
  pad(g2s(31994), g2s(32050), [50, 57, 62, 66, 69], 0.014, 0.05, 0.8);
  bell(g2s(31996), 86, 0.012, 0);
  choir(g2s(31996), g2s(32040), [69, 74, 78], 0.006);
  pad(g2s(32050), g2s(32300), [38, 45, 52], 0.011, 0.4, 0.6); // hollow open fifths
  [[32064, 69], [32086, 67], [32102, 64], [32122, 62]].forEach(([g, n], i) => pluck(g2s(g), n, 0.009, -0.2 + i * 0.12, 6));
  bell(g2s(32224), 76, 0.01, -0.2);
  bell(g2s(32252), 76, 0.008, 0.2);
  gliss(g2s(32372), 0.9, 69, 55, 0.012);
  pluck(g2s(32400), 38, 0.012, 0, 4);

  // ── S58 · the queue: waiting-room tick-tock, unresolved ──
  pad(g2s(32400), DUR - 0.3, [45, 52, 57, 59, 60, 64], 0.012, 0.6, 1.0); // A minor add9
  for (let t = g2s(32410), k = 0; t < DUR - 0.5; t += 0.5, k++) box(t, k % 2 ? 72 : 76, 0.0045, k % 2 ? 0.3 : -0.3);
  pluck(g2s(32470), 71, 0.007, 0.3, 4);
  pluck(g2s(32620), 74, 0.007, -0.3, 4);

  const master = (t) => Math.min(1, (DUR - t) / 1.4);
  for (let i = 0; i < N; i++) { const m = master(i / SR); L[i] *= m; R[i] *= m; }
  writeWav("music-p14.wav", [L, R]);
}

music();

// a night city: low traffic rumble, a distant horn now and then, electrical hum (8 s, fades at both ends)
sfx("sfx-city.wav", 8, (o, N) => {
  const r = mulberry32(601), lp = biquad("lp", 200, 0.7), bp = biquad("bp", 900, 1.2);
  for (let i = 0; i < N; i++) {
    const t = i / SR, env = Math.min(1, t / 1.2) * Math.min(1, (8 - t) / 1.2);
    const horn = (t > 2.6 && t < 3.0) || (t > 5.9 && t < 6.15) ? Math.sin(2 * Math.PI * 420 * t) * 0.05 + Math.sin(2 * Math.PI * 530 * t) * 0.04 : 0;
    o[i] = (run(lp, r() * 2 - 1) * 0.8 + run(bp, r() * 2 - 1) * 0.12 + Math.sin(2 * Math.PI * 50 * t) * 0.03 + horn) * env;
  }
});
// a neon tube's buzz with an occasional crackle (6 s)
sfx("sfx-neon.wav", 6, (o, N) => {
  const r = mulberry32(603), hp = biquad("hp", 2500, 0.7);
  for (let i = 0; i < N; i++) {
    const t = i / SR, env = Math.min(1, t / 0.5) * Math.min(1, (6 - t) / 0.8);
    const crackle = (t % 1.7) < 0.08 ? run(hp, r() * 2 - 1) * 0.5 : 0;
    o[i] = (Math.sin(2 * Math.PI * 100 * t) * 0.15 + Math.sin(2 * Math.PI * 200 * t) * 0.1 + Math.sin(2 * Math.PI * 300 * t) * 0.05 + crackle) * env;
  }
});
// a roller shutter rolling down: rattling slats, then a thud (1.7 s)
sfx("sfx-rollshutter.wav", 1.7, (o, N) => {
  const r = mulberry32(605), bp = biquad("bp", 1400, 2), lp = biquad("lp", 140, 0.7);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const slat = (t * 22) % 1 < 0.18 && t < 1.4 ? 1 : 0.15;
    const thud = t > 1.4 ? Math.exp(-(t - 1.4) * 14) : 0;
    o[i] = (run(bp, r() * 2 - 1) * slat * 0.5 * Math.min(1, t * 10) * (t < 1.4 ? 1 : 0) + run(lp, r() * 2 - 1) * thud * 1.4 + Math.sin(2 * Math.PI * 90 * t) * thud * 0.5);
  }
});
// a split-flap board changing: a fast clatter of flaps (0.5 s)
sfx("sfx-splitflap.wav", 0.5, (o, N) => {
  const r = mulberry32(607), bp = biquad("bp", 3000, 3);
  for (let i = 0; i < N; i++) o[i] = 0;
  for (let k = 0; k < 11; k++) {
    const t0 = k * 0.035 + r() * 0.01;
    for (let i = Math.floor(t0 * SR); i < Math.min(N, (t0 + 0.02) * SR); i++) {
      const t = i / SR - t0;
      o[i] += (run(bp, r() * 2 - 1) * 0.8 + Math.sin(2 * Math.PI * 1800 * t) * 0.2) * Math.exp(-t * 260) * (1 - k / 14);
    }
  }
});
