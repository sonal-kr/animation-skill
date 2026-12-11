// Composes the original audio for Only One Part 6, entirely in code (no samples, no licensing):
//   public/only-one/audio/music-p6.wav   t = 0 at global frame 12191 (203.18 s)
//     S19 Part 5's unresolved A/Bb brass + timpani roll ring on, then a tape slow-down as time freezes
//     S20 a driving low pulse (the amplifier line); each amplifier is a stab one step higher and brighter
//         (A minor → Bb → C → D), a riser on "on the way in"
//     S21 the hit: a huge boom and a bright D major add9 with a falling-up bell cascade; a shimmering lydian
//         star pad; a fast counting arpeggio for the 40 segments; a soft celesta question under "I'm… a star?";
//         a warm resolve on "yes" with a ticking clock while the ring drains; a bright burst on "explode";
//         a pure choir chord for the light, a high bell on "exactly", three plucks on "13.5 nm";
//         bittersweet A minor add9 on "gone"; the pulse motif restarts quietly for the next drop
//     S22 back in the clean room: a bright 16th-note strobe pulse with an F → G → Am → F → G sus4 build,
//         clock ticks on "hour after hour", a wider swell on "day after day", left unresolved into Part 7
//   public/only-one/audio/sfx-{slowmo,seed,amp,blast,sizzle,burst,shimmer,strobe,clockspin}.wav
// Deterministic: seeded PRNG, so every run writes identical files.
// Usage: node scripts/compose-only-one-audio-p6.mjs
import { SR, mulberry32, midi, biquad, run, sweep, writeWav, sfx, setOut } from "./audio-lib.mjs";

setOut("public/only-one/audio");
const T0 = 12191;
const g2s = (g) => (g - T0) / 60;

function music() {
  const DUR = 39.5, N = Math.round(DUR * SR);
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

  // ── S19 · Part 5's tension rings on, then a tape slow-down as time freezes ──
  brass(0, 0.25, [33, 40, 45, 46], 0.016);
  pad(0, g2s(12230), [33, 45, 46, 52], 0.02, 0.05, 1.0);
  {
    // a held A/Bb cluster whose pitch sags like a tape slowing (12205 → 12270)
    const a = g2s(12205), b = g2s(12275);
    for (const n of [57, 58, 64]) {
      let ph = 0;
      for (let i = Math.floor(a * SR); i < b * SR; i++) {
        const t = i / SR - a, k = t / (b - a);
        ph += (2 * Math.PI * midi(n) * (1 - 0.35 * k * k)) / SR;
        add(i, (Math.sin(ph) + 0.3 * Math.sin(2 * ph)) * Math.sin(Math.PI * k) * 0.02, 0);
      }
    }
  }

  // ── S20 · the amplifier line: a driving low pulse + a stab per amplifier ──
  const s20a = g2s(12262), s20b = g2s(12560);
  for (let k = 0, t = s20a; t < s20b; t += 0.1, k++) {
    const rise = (t - s20a) / (s20b - s20a);
    pluck(t, 33 + (k % 2 ? 12 : 0), 0.04 + 0.02 * rise, 0, 9);
    if (k % 4 === 0) kick(t, 0.08 + 0.06 * rise);
    if (k % 2 === 1) tick(t, 0.03 + 0.03 * rise, k % 4 === 1 ? 0.5 : -0.5, 100 + k);
  }
  const AMPS = [12366, 12395, 12428, 12480];
  const CH = [[45, 52, 57, 60, 64], [46, 53, 58, 62, 65], [48, 55, 60, 64, 67], [50, 57, 62, 66, 69]];
  AMPS.forEach((g, k) => { stab(g2s(g), CH[k], 0.012 + k * 0.004, 5 + k, 0.8); boom(g2s(g), 0.05 + k * 0.02, 40 + k, 1.2); });
  riser(g2s(12490), g2s(12578), 0.06, 61);

  // ── S21 · the hit ──
  const HIT = g2s(12578);
  boom(HIT, 0.24, 17);
  stab(HIT, [38, 50, 57, 62, 66, 69, 76], 0.024, 8, 1.6);
  for (let k = 0; k < 14; k++) bell(HIT + 0.05 + k * 0.045, 74 + k * 2, 0.014, -0.7 + k * 0.1);
  // the star: lydian shimmer pad (D lydian add9)
  pad(HIT + 0.3, g2s(13040), [38, 50, 57, 62, 64, 68, 73], 0.028, 0.8, 1.2);
  for (let k = 0, t = HIT + 0.6; t < g2s(12840); t += 0.24, k++) pluck(t, [74, 78, 81, 85, 81, 78][k % 6], 0.014, k % 2 ? 0.5 : -0.5, 6);
  // the temperature counting up: a rising run
  for (let k = 0; k < 16; k++) pluck(g2s(12697) + k * 0.09, 62 + k, 0.012, (k % 2 ? 0.3 : -0.3), 8);
  // the 40 segments: a fast sparkle arpeggio, then a hit on ×40
  for (let k = 0; k < 20; k++) bell(g2s(12856) + k * 0.034, 81 + (k % 5) * 2 + Math.floor(k / 5) * 2, 0.009, -0.5 + (k % 5) * 0.25);
  stab(g2s(12911), [50, 57, 62, 66, 69], 0.02, 6, 1.0);
  bell(g2s(12958), 69, 0.018, 0.4); // "surface"
  bell(g2s(13000), 74, 0.018, 0.4); // "sun"

  // "I'm… a star?": thin out, a soft celesta question
  pad(g2s(13040), g2s(13140), [50, 57, 62, 64], 0.016, 0.4, 0.8);
  bell(g2s(13050), 81, 0.022, -0.2);
  bell(g2s(13074), 83, 0.018, 0);
  bell(g2s(13104), 88, 0.024, 0.2);
  // "For a moment, yes.": a warm resolve + ticking while the ring drains
  pad(g2s(13140), g2s(13330), [36, 48, 55, 60, 62, 64, 67], 0.028, 0.6, 0.6); // C add9
  bell(g2s(13240), 84, 0.02, 0.3); // "yes"
  for (let t = g2s(13200), k = 0; t < g2s(13336); t += 0.25 - k * 0.012, k++) tick(t, 0.05, k % 2 ? 0.4 : -0.4, 200 + k);

  // explode: a bright burst
  const EXP = g2s(13336);
  boom(EXP, 0.14, 23, 2.5);
  stab(EXP, [43, 55, 62, 67, 71, 74], 0.022, 7, 1.2);
  for (let k = 0; k < 12; k++) bell(EXP + k * 0.04, 98 - k * 2, 0.011, 0.6 - k * 0.1);
  // the light: a pure choir chord (G lydian), a high bell on "exactly", three plucks on 13.5 nm
  choir(g2s(13395), g2s(13700), [55, 62, 67, 69, 73, 74], 0.02);
  bell(g2s(13439), 91, 0.026, 0.3);
  pad(g2s(13493), g2s(13700), [31, 43], 0.02, 0.6, 0.8);
  [[13573, 79], [13616, 83], [13630, 86]].forEach(([g, n]) => pluck(g2s(g), n, 0.026, 0.3, 5));

  // gone: bittersweet A minor add9, one bell
  pad(g2s(13712), g2s(13930), [33, 45, 52, 57, 59, 60], 0.024, 0.8, 1.0);
  bell(g2s(13760), 76, 0.024, -0.3);
  // the next drop: the pulse motif restarts, quietly
  for (let k = 0, t = g2s(13822); t < g2s(13958); t += 0.2, k++) pluck(t, [45, 52, 57, 52][k % 4], 0.022, 0, 7);
  pluck(g2s(13884), 69, 0.02, 0.4, 6); // "already" (eyes open)
  pluck(g2s(13940), 68, 0.02, -0.4, 6); // nervous glance

  // ── S22 · back in the clean room: bright strobe pulse + a building progression ──
  const s22 = g2s(13965);
  riser(g2s(13930), s22 + 0.2, 0.05, 71);
  boom(s22 + 0.1, 0.1, 29, 2);
  const PROG = [
    [g2s(13990), [41, 53, 60, 65, 69, 72]], // F add9-ish
    [g2s(14134), [43, 55, 62, 67, 71, 74]], // G
    [g2s(14222), [45, 57, 64, 69, 72, 76]], // Am
    [g2s(14328), [41, 53, 60, 65, 69, 72, 77]], // F
    [g2s(14369), [43, 55, 60, 62, 67, 72, 74]], // G sus4, unresolved
  ];
  PROG.forEach(([t, ch], k) => {
    const t1 = k + 1 < PROG.length ? PROG[k + 1][0] : DUR - 2.5;
    pad(t, t1, ch, 0.022 + k * 0.002, 0.25, 0.8);
  });
  for (let k = 0, t = s22 + 0.4; t < DUR - 2.4; t += 0.0625, k++) {
    const rise = Math.min(1, (t - s22) / (DUR - 2.4 - s22));
    tick(t, (k % 4 === 0 ? 0.05 : 0.022) * (0.6 + 0.6 * rise), k % 2 ? 0.35 : -0.35, 300 + k);
    if (k % 8 === 0) kick(t, 0.07 + 0.05 * rise);
    if (k % 4 === 2) pluck(t, [65, 69, 72, 77][(k >> 2) % 4], 0.01 + 0.006 * rise, (k >> 2) % 2 ? 0.5 : -0.5, 9);
  }
  // hour after hour: clock ticks; day after day: a wide swell
  for (let k = 0; k < 6; k++) tick(g2s(14222) + k * 0.25, 0.06, k % 2 ? 0.6 : -0.6, 400 + k);
  riser(g2s(14300), g2s(14416), 0.05, 91);
  bell(g2s(14328), 84, 0.02, -0.3);
  bell(g2s(14369), 86, 0.02, 0.3);

  const master = (t) => Math.min(1, (DUR - t) / 2.5);
  for (let i = 0; i < N; i++) { const m = master(i / SR); L[i] *= m; R[i] *= m; }
  writeWav("music-p6.wav", [L, R]);
}

music();

// time slowing: a deep tape-stop whomp (1.2 s)
sfx("sfx-slowmo.wav", 1.2, (o, N) => {
  const r = mulberry32(611), lp = sweep("lp", 1.2, (t) => 1600 * Math.exp(-t * 2.4) + 80);
  let ph = 0;
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    ph += (2 * Math.PI * (180 * Math.exp(-t * 1.8) + 30)) / SR;
    o[i] = (Math.sin(ph) * 0.6 + lp(r() * 2 - 1, i) * 0.5) * Math.min(1, t * 60) * Math.min(1, (1.2 - t) / 0.3);
  }
});
// the seed laser sparking: a tiny electric "tsk" + a thin hum (0.8 s)
sfx("sfx-seed.wav", 0.8, (o, N) => {
  const r = mulberry32(621), hp = biquad("hp", 2500, 0.7);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    o[i] = run(hp, r() * 2 - 1) * Math.exp(-t * 30) * 0.8 + Math.sin(2 * Math.PI * 440 * t) * 0.15 * Math.min(1, t * 10) * Math.exp(-t * 3);
  }
});
// an amplifier stage: a charged "vrmm" into a thunk (0.7 s)
sfx("sfx-amp.wav", 0.7, (o, N) => {
  const r = mulberry32(631), bp = sweep("bp", 3, (t) => 300 + 2200 * Math.min(1, t / 0.15));
  let ph = 0;
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    ph += (2 * Math.PI * (70 + 60 * Math.min(1, t / 0.1))) / SR;
    const buzz = (((ph / Math.PI) % 2) - 1) * 0.35 * Math.exp(-t * 5);
    o[i] = (buzz + bp(r() * 2 - 1, i) * 0.4 * Math.exp(-t * 8) + Math.sin(2 * Math.PI * 60 * t) * 0.5 * Math.exp(-t * 7)) * Math.min(1, t * 800);
  }
});
// the main pulse hitting: crack + boom + sizzle tail (2.2 s)
sfx("sfx-blast.wav", 2.2, (o, N) => {
  const r = mulberry32(641), lp = biquad("lp", 140, 0.8), hp = biquad("hp", 4000, 0.7);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const crack = run(hp, r() * 2 - 1) * Math.exp(-t * 20);
    const bm = (Math.sin(2 * Math.PI * (40 + 80 * Math.exp(-t * 10)) * t) + run(lp, r() * 2 - 1) * 0.8) * Math.exp(-t * 2);
    const siz = (r() * 2 - 1) * 0.12 * Math.exp(-t * 1.5) * (0.5 + 0.5 * Math.sin(t * 90));
    o[i] = (crack * 0.7 + bm + siz) * Math.min(1, t * 3000);
  }
});
// plasma crackle under the star (2.5 s)
sfx("sfx-sizzle.wav", 2.5, (o, N) => {
  const r = mulberry32(651), bp = biquad("bp", 5000, 1.2);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const pop = r() < 0.0016 ? 1 : 0;
    o[i] = (run(bp, r() * 2 - 1) * 0.3 + pop * (r() * 2 - 1)) * Math.min(1, t * 4) * Math.min(1, (2.5 - t) / 0.5);
  }
});
// the star bursting: a bright "pfoom" with sparkle (1.5 s)
sfx("sfx-burst.wav", 1.5, (o, N) => {
  const r = mulberry32(661), lp = sweep("lp", 1, (t) => 6000 * Math.exp(-t * 3) + 200);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const sparkle = Math.sin(2 * Math.PI * (2400 + 800 * Math.sin(t * 40)) * t) * 0.08 * Math.exp(-t * 3);
    o[i] = (lp(r() * 2 - 1, i) * Math.exp(-t * 4) + Math.sin(2 * Math.PI * 70 * t) * 0.5 * Math.exp(-t * 6) + sparkle) * Math.min(1, t * 1500);
  }
});
// glassy shimmer for the light being gathered (1.8 s)
sfx("sfx-shimmer.wav", 1.8, (o, N) => {
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    let s = 0;
    for (let k = 0; k < 6; k++) s += Math.sin(2 * Math.PI * (1800 + k * 523) * t + k) * Math.exp(-t * (1.5 + k * 0.3)) * (0.5 + 0.5 * Math.sin(t * (13 + k * 3)));
    o[i] = s * 0.18 * Math.min(1, t * 20);
  }
});
// the machine's strobe: a fast, soft electric buzz (3 s)
sfx("sfx-strobe.wav", 3, (o, N) => {
  const r = mulberry32(671), bp = biquad("bp", 1200, 2);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const gate = 0.5 + 0.5 * Math.sign(Math.sin(2 * Math.PI * 30 * t));
    o[i] = (run(bp, r() * 2 - 1) * gate * 0.5 + Math.sin(2 * Math.PI * 100 * t) * 0.15) * Math.min(1, t * 4) * Math.min(1, (3 - t) / 0.6);
  }
});
// clock hands spinning fast: a ratcheting whirr (1.6 s)
sfx("sfx-clockspin.wav", 1.6, (o, N) => {
  const r = mulberry32(681), hp = biquad("hp", 3000, 0.8);
  let next = 0;
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const rate = 8 + 30 * Math.min(1, t / 0.8);
    if (t >= next) next = t + 1 / rate;
    const since = t - (next - 1 / rate);
    o[i] = run(hp, r() * 2 - 1) * Math.exp(-since * 300) * 0.8 * Math.min(1, (1.6 - t) / 0.4);
  }
});
