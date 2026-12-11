// Composes the original audio for Only One Part 7, entirely in code (no samples, no licensing):
//   public/only-one/audio/music-p7.wav   t = 0 at global frame 14416 (240.27 s)
//     S23 Part 6's unresolved G sus4 resolves to C on "The laser": a light "supplier" groove (marimba-like plucks,
//         soft kick + ticks), a bell + stab on "Trumpf" (C) and on "Cymer" (G), a typing sparkle on "San Diego"
//     S24 dusk air: a wide F lydian pad, a circling six-note arpeggio for the electron, a low thump + bright
//         chord when the pitch lands on "football field"
//     S25 C minor, messy: staccato low plucks and ticks; the spray doubles the rate; the time-lapse accelerates
//         the ticks over a sinking Cm → Ab → Fm → G° line, a dull thud + low note on "hours"
//     S26 a lift to E♭ major for the hydrogen: airy bubbling plucks, a celesta for each H that docks, a rising
//         swirl for "a gas", a swoosh to the pumps; a bright loop for "constantly cleaning"; her line lands on a
//         warm C major with a cute bell button; ends on a glassy Fmaj7 that rings into Part 8 (the mirrors)
//   public/only-one/audio/sfx-{orbit,spray,hiss,whistle}.wav
// Deterministic: seeded PRNG, so every run writes identical files.
// Usage: node scripts/compose-only-one-audio-p7.mjs
import { SR, mulberry32, midi, biquad, run, sweep, writeWav, sfx, setOut } from "./audio-lib.mjs";

setOut("public/only-one/audio");
const T0 = 14416;
const g2s = (g) => (g - T0) / 60;

function music() {
  const DUR = 46.6, N = Math.round(DUR * SR);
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

  // ── S23 · Part 6's G sus4 rings on, resolves to C on "The laser" ──
  pad(0, g2s(14441), [43, 55, 60, 62, 67, 72], 0.02, 0.05, 0.6);
  const s23 = g2s(14441);
  pad(s23, g2s(14640), [36, 48, 55, 60, 64, 67, 72], 0.022, 0.3, 0.9); // C
  pad(g2s(14640), g2s(14905), [43, 55, 59, 62, 67, 71], 0.022, 0.5, 0.9); // G
  for (let k = 0, t = s23; t < g2s(14895); t += 0.125, k++) {
    const pat = t < g2s(14640) ? [72, 76, 79, 76, 74, 79, 76, 72] : [71, 74, 79, 74, 72, 79, 74, 71];
    if (k % 2 === 0) pluck(t, pat[(k >> 1) % 8], 0.016, (k >> 1) % 2 ? 0.45 : -0.45, 7);
    if (k % 8 === 0) kick(t, 0.07);
    if (k % 4 === 2) tick(t, 0.03, k % 8 === 2 ? 0.4 : -0.4, 700 + k);
  }
  stab(g2s(14572), [48, 55, 60, 64, 67, 72], 0.02, 6, 1.0); // Trumpf
  bell(g2s(14574), 84, 0.022, -0.3);
  stab(g2s(14778), [43, 50, 55, 59, 62, 67], 0.02, 6, 1.0); // Cymer
  bell(g2s(14780), 86, 0.022, 0.3);
  for (let k = 0; k < 6; k++) bell(g2s(14838) + k * 0.11, 88 + (k % 3) * 2, 0.008, -0.4 + k * 0.16); // typing sparkle
  riser(g2s(14860), g2s(14905), 0.04, 77);

  // ── S24 · dusk aerial: F lydian air, the electron's circling arpeggio ──
  const s24 = g2s(14905);
  pad(s24, g2s(15285), [41, 53, 60, 64, 67, 71, 76], 0.026, 1.2, 1.2);
  choir(s24 + 0.5, g2s(15280), [65, 71, 72, 76], 0.008);
  for (let k = 0, t = g2s(15005); t < g2s(15290); t += 0.15, k++) {
    const ramp = Math.min(1, (t - g2s(15005)) / 2);
    pluck(t, [77, 81, 84, 88, 84, 81][k % 6], 0.011 * ramp, Math.sin(k * (Math.PI / 3)) * 0.7, 6);
  }
  bell(g2s(15104), 79, 0.016, -0.2); // particle
  bell(g2s(15124), 84, 0.016, 0.2); // accelerator
  boom(g2s(15228), 0.1, 31, 1.4); // the pitch lands
  stab(g2s(15228), [41, 53, 57, 60, 65, 69, 72], 0.018, 6, 1.2);
  bell(g2s(15244), 89, 0.018, 0.3);
  riser(g2s(15250), g2s(15300), 0.04, 83);

  // ── S25 · C minor, messy ──
  const s25 = g2s(15300);
  boom(s25, 0.06, 37, 1.5);
  pad(s25, g2s(15490), [36, 48, 51, 55, 60], 0.02, 0.4, 0.8); // Cm
  for (let k = 0, t = g2s(15330); t < g2s(15770); t += 0.25, k++) {
    const fast = t > g2s(15490);
    pluck(t, [36, 43, 39, 43][k % 4], 0.03, 0, 9);
    if (fast) pluck(t + 0.125, [48, 51][k % 2], 0.018, k % 2 ? 0.4 : -0.4, 10);
    tick(t + 0.125, fast ? 0.04 : 0.025, k % 2 ? 0.5 : -0.5, 800 + k);
    if (fast) tick(t + 0.0625, 0.02, -0.3, 900 + k);
  }
  pad(g2s(15490), g2s(15775), [36, 48, 51, 55, 60, 63], 0.022, 0.3, 0.6);
  // the time-lapse: accelerating ticks, a sinking line
  const tl0 = g2s(15775), tl1 = g2s(15995);
  [[15775, [44, 56, 60, 63]], [15840, [41, 53, 56, 60]], [15900, [43, 55, 58, 61]], [15950, [43, 49, 55, 58]]].forEach(([g, ch], k, arr) => {
    const t1 = k + 1 < arr.length ? g2s(arr[k + 1][0]) : tl1;
    pad(g2s(g), t1, ch, 0.02 - k * 0.002, 0.2, 0.5);
  });
  for (let t = tl0, k = 0; t < tl1; k++) {
    tick(t, 0.04, k % 2 ? 0.5 : -0.5, 1000 + k);
    t += Math.max(0.045, 0.22 * Math.pow(0.93, k));
  }
  boom(g2s(15984), 0.12, 41, 2.2); // "hours"
  pluck(g2s(15984), 24, 0.06, 0, 2.2);

  // ── S26 · E♭ major lift: hydrogen ──
  const s26 = g2s(16006);
  riser(g2s(15990), s26 + 0.1, 0.03, 87);
  pad(s26 + 0.1, g2s(16240), [39, 51, 58, 63, 67, 70], 0.022, 0.8, 0.8); // Eb
  for (let k = 0, t = g2s(16110); t < g2s(16575); t += 0.125, k++) {
    if (k % 2 === 0) pluck(t, [75, 79, 82, 87, 82, 79][(k >> 1) % 6], 0.011, (k >> 1) % 2 ? 0.5 : -0.5, 8);
    if (k % 3 === 1) pluck(t, 94 + (k % 5), 0.004, (k % 2 ? 0.7 : -0.7), 14); // bubbles
  }
  pad(g2s(16240), g2s(16350), [44, 56, 60, 63, 67, 72], 0.02, 0.4, 0.6); // Ab add9
  for (let k = 0; k < 4; k++) bell(g2s(16267 + 15 * (k + 1)), [82, 84, 87, 91][k], 0.02, -0.45 + k * 0.3); // each H docks
  pad(g2s(16350), g2s(16465), [36, 48, 55, 58, 63, 67], 0.02, 0.3, 0.6); // Cm7
  for (let k = 0; k < 10; k++) bell(g2s(16356) + k * 0.05, 79 + k * 2, 0.008, -0.5 + k * 0.1); // rising swirl: a gas
  pad(g2s(16465), g2s(16575), [41, 53, 57, 60, 65, 70], 0.02, 0.3, 0.6); // F7sus
  riser(g2s(16470), g2s(16540), 0.03, 93);
  // "constantly cleaning up": a bright loop
  pad(g2s(16575), g2s(16826), [39, 51, 58, 63, 67, 70, 74], 0.024, 0.6, 0.8);
  for (let k = 0, t = g2s(16575); t < g2s(16826); t += 0.125, k++) {
    if (k % 2 === 0) pluck(t, [75, 79, 82, 79][(k >> 1) % 4], 0.012, (k >> 1) % 2 ? 0.4 : -0.4, 8);
    if (k % 8 === 0) kick(t, 0.05);
    if (k % 4 === 2) tick(t, 0.025, 0.3, 1100 + k);
  }
  // her line: warm C major, a cute bell button on "crew"
  pad(g2s(16826), g2s(17020), [36, 48, 55, 60, 64, 67, 72], 0.024, 0.5, 0.8);
  bell(g2s(16904), 84, 0.016, -0.3); // star
  bell(g2s(16996), 88, 0.014, 0.3); // cleaning
  bell(g2s(17020), 91, 0.02, 0.1); // crew
  pluck(g2s(17024), 96, 0.01, 0.4, 6);
  // into Part 8: a glassy Fmaj7 that rings on
  choir(g2s(17030), DUR - 1.6, [65, 69, 72, 76], 0.012);
  pad(g2s(17030), DUR - 1.8, [41, 53, 57, 64, 69], 0.02, 0.4, 1.2);

  const master = (t) => Math.min(1, (DUR - t) / 2.5);
  for (let i = 0; i < N; i++) { const m = master(i / SR); L[i] *= m; R[i] *= m; }
  writeWav("music-p7.wav", [L, R]);
}

music();

// the electron racing round the ring: a whirring zip that pans in circles (4 s)
sfx("sfx-orbit.wav", 4, (o, N) => {
  const r = mulberry32(711), bp = sweep("bp", 4, (t) => 1400 + 900 * Math.sin(2 * Math.PI * t / 1.17));
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const lap = 0.5 + 0.5 * Math.sin(2 * Math.PI * t / 1.17);
    o[i] = (bp(r() * 2 - 1, i) * 0.5 * (0.4 + 0.6 * lap) + Math.sin(2 * Math.PI * (300 + 120 * lap) * t) * 0.08) * Math.min(1, t * 2) * Math.min(1, (4 - t) / 0.8);
  }
});
// tin spattering everywhere: dense tiny metallic ticks (4 s)
sfx("sfx-spray.wav", 4, (o, N) => {
  const r = mulberry32(721), hp = biquad("hp", 5000, 0.9);
  let ring = 0, f = 6000;
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    if (r() < 0.0022) { ring = 0.6 + r() * 0.4; f = 4500 + r() * 4000; }
    ring *= 0.9993;
    o[i] = (run(hp, r() * 2 - 1) * 0.12 + Math.sin(2 * Math.PI * f * t) * ring * 0.25) * Math.min(1, t * 3) * Math.min(1, (4 - t) / 0.8);
  }
});
// hydrogen flowing: a soft, airy hiss with a slow swirl (6 s)
sfx("sfx-hiss.wav", 6, (o, N) => {
  const r = mulberry32(731), bp = sweep("bp", 0.8, (t) => 2600 + 800 * Math.sin(t * 1.3));
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    o[i] = bp(r() * 2 - 1, i) * 0.45 * Math.min(1, t / 0.8) * Math.min(1, (6 - t) / 1.5) * (0.8 + 0.2 * Math.sin(t * 2.1));
  }
});
// a referee's whistle, two short toots (0.8 s)
sfx("sfx-whistle.wav", 0.8, (o, N) => {
  const r = mulberry32(741);
  let ph = 0;
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const on = (t < 0.16 ? 1 : 0) + (t > 0.24 && t < 0.62 ? 1 : 0);
    const trill = 1 + 0.03 * Math.sin(2 * Math.PI * 38 * t);
    ph += (2 * Math.PI * 2900 * trill) / SR;
    o[i] = (Math.sin(ph) * 0.5 + (r() * 2 - 1) * 0.08) * on * Math.min(1, t * 400);
  }
});
