// Composes the original audio for Only One Part 16 (the close), entirely in code (no samples, no licensing):
//   public/only-one/audio/music-p16.wav   t = 0 at global frame 34466 (574.43 s)
//     S64 Part 15's thin G sus4 add9 resolves warmly: G → C add9 on "So think about it"
//     S65 a gentle walking pulse (C maj9 → A m7 → F maj7 → G), the film's opening music-box figure (E G A C) returns on
//         the chip, a soft chime per chat bubble, a rising shimmer as the threads climb into the dive
//     S66 a low pulse in the dark, a boom + bright stab when the star is born, one bell per mirror up the chain, a soft
//         landing chord, tiny high plucks for "a few atoms", a warm resolve on "meant to go"
//     S67 one low note alone for "No single country", then a voice joins on every country (C, G, E, A, D), a quickening
//         clock-like arpeggio through the decades, a long swell (strings + brass + choir) to a full C add9 on "team"
//     S68 a tender E-piano under her line, the music box figure again, darker pads as night falls, a warm low swell for the
//         heat, a playful lift G → C on "right here" and a long ring-out under the end card
// Deterministic: seeded PRNG, so every run writes identical files.
// Usage: node scripts/compose-only-one-audio-p16.mjs
import { SR, mulberry32, midi, biquad, run, sweep, writeWav, sfx, setOut } from "./audio-lib.mjs";

setOut("public/only-one/audio");
const T0 = 34466;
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

  // ── S64 · Part 15's chord resolves ──
  pad(0, g2s(34505), [43, 50, 55, 60, 62], 0.010, 0.05, 1.0); // G sus4 add9 rings on
  epiano(g2s(34480), [43, 55, 59, 62], 0.011, 2.2); // "So": G
  epiano(g2s(34526), [36, 48, 52, 55, 62], 0.013, 3.0); // "about it": C add9
  bell(g2s(34528), 76, 0.007, 0.2);

  // ── S65 · the street at dusk: a gentle walking pulse ──
  const b65 = 60 / 84 / 2;
  const prog65 = [
    { g0: 34528, g1: 34700, root: 36, ch: [48, 52, 55, 59, 62] }, // C maj9
    { g0: 34700, g1: 34860, root: 33, ch: [45, 52, 55, 60, 64] }, // A m7
    { g0: 34860, g1: 34920, root: 29, ch: [41, 48, 52, 57, 60] }, // F maj7
  ];
  for (const c of prog65) {
    pad(g2s(c.g0), g2s(c.g1), c.ch, 0.009, 0.5, 0.5);
    for (let t = g2s(c.g0), k = 0; t < g2s(c.g1); t += b65, k++) pluck(t, c.root + (k % 2 ? 12 : 0), 0.008, 0, 8);
  }
  // the opening figure returns on "chip"
  [76, 79, 81, 84].forEach((n, i) => box(g2s(34574) + i * 0.18, n, 0.007, -0.3 + i * 0.2));
  // a chime per chat bubble
  for (let k = 0; k < 6; k++) box(g2s(34712 + k * 18), [84, 88, 86, 91, 88, 93][k], 0.0045, k % 2 ? 0.4 : -0.4);
  // the threads climb into the dive
  gliss(g2s(34858), 0.8, 72, 96, 0.006);
  riser(g2s(34850), g2s(34905), 0.03, 461);

  // ── S66 · drop → star → mirrors → wafer ──
  pad(g2s(34880), g2s(34985), [33, 45, 52, 57], 0.008, 0.3, 0.3); // dark A minor
  for (let t = g2s(34885); t < g2s(34982); t += 0.7) kick(t, 0.02);
  pluck(g2s(34883), 88, 0.004, -0.2, 9); // the drop leaves the nozzle
  // "born": the star lights
  boom(g2s(34985), 0.075, 91, 2.6);
  timp(g2s(34985), 0.05, 36);
  stab(g2s(34985), [36, 48, 55, 60, 64, 67], 0.017, 7, 1.0);
  choir(g2s(34990), g2s(35100), [72, 76, 79], 0.006);
  pad(g2s(34990), g2s(35110), [36, 48, 52, 55, 62], 0.010, 0.15, 0.6); // C add9
  // "bounced off the flattest mirrors": one bell per bounce, up the chain
  pad(g2s(35110), g2s(35270), [41, 53, 57, 60, 64], 0.009, 0.4, 0.5); // F maj7
  const R0 = 35110, R1 = 35258;
  [72, 74, 76, 79, 81, 84, 86, 88, 91, 93].forEach((n, k) => bell(g2s(R0 + ((k + 1) / 10) * (R1 - R0)), n, k === 4 ? 0.004 : 0.007, -0.45 + k * 0.1));
  // "landed"
  stab(g2s(35269), [43, 55, 59, 62], 0.012, 5, 0.9);
  pad(g2s(35269), g2s(35411), [43, 50, 55, 59, 62], 0.009, 0.2, 0.5); // G
  pluck(g2s(35323), 91, 0.005, 0.3, 7);
  pluck(g2s(35340), 93, 0.005, -0.3, 7);
  // "where it was meant to go": warm resolve
  pad(g2s(35411), g2s(35480), [36, 48, 52, 55, 62, 64], 0.011, 0.2, 0.9); // C add9
  bell(g2s(35411), 79, 0.01, 0.1);
  choir(g2s(35411), g2s(35470), [67, 72, 76], 0.006);

  // ── S67 · the team ──
  // "No single country": one low note, alone
  pad(g2s(35480), g2s(35946), [36], 0.012, 1.0, 0.6);
  pure(g2s(35500), g2s(35660), 84, 0.0018);
  // a voice joins on every country word
  const joins = [[35682, 43, 79], [35740, 52, 76], [35791, 57, 81], [35836, 62, 86], [35862, 67, 84]];
  joins.forEach(([g, n, hi], i) => {
    pad(g2s(g), g2s(35950), [n], 0.009, 0.25, 0.5);
    bell(g2s(g), hi, 0.007, -0.4 + i * 0.2);
  });
  // "decades of people refusing to quit": a quickening, clock-like arpeggio
  pad(g2s(35946), g2s(36118), [36, 43, 52, 57, 62, 67], 0.010, 0.2, 0.4);
  {
    const arp = [60, 64, 67, 69, 72, 74, 76, 79];
    let t = g2s(35946), k = 0;
    while (t < g2s(36100)) {
      const u = (t - g2s(35946)) / (g2s(36100) - g2s(35946));
      box(t, arp[k % arp.length] + (k % 16 >= 8 ? 12 : 0), 0.0035 + 0.002 * u, k % 2 ? 0.35 : -0.35);
      tick(t, 0.012, k % 2 ? 0.3 : -0.3, 5100 + k);
      t += 0.24 - 0.15 * u;
      k++;
    }
  }
  // "The most advanced machine humans have ever built… is really a team.": the swell
  const swell = [
    { g0: 36118, g1: 36200, ch: [45, 52, 57, 60, 64] }, // A m7
    { g0: 36200, g1: 36262, ch: [41, 53, 57, 60, 64] }, // F maj7
    { g0: 36262, g1: 36315, ch: [43, 50, 55, 60, 62] }, // G sus4
    { g0: 36315, g1: 36368, ch: [43, 50, 55, 59, 62] }, // G
  ];
  swell.forEach((c) => pad(g2s(c.g0), g2s(c.g1), c.ch, 0.011, 0.3, 0.3));
  brass(g2s(36140), g2s(36366), [43, 50, 55], 0.010);
  choir(g2s(36200), g2s(36366), [67, 71, 74], 0.006);
  riser(g2s(36300), g2s(36366), 0.025, 571);
  // "team": the full chord
  boom(g2s(36368), 0.08, 97, 3);
  timp(g2s(36368), 0.06, 36);
  stab(g2s(36368), [36, 48, 55, 60, 62, 64, 67], 0.019, 7, 1.4);
  choir(g2s(36368), g2s(36520), [64, 67, 72, 76], 0.008);
  [84, 88, 91].forEach((n, i) => bell(g2s(36368) + i * 0.09, n, 0.009, -0.3 + i * 0.3));
  pad(g2s(36368), g2s(36600), [36, 48, 52, 55, 62, 64], 0.012, 0.05, 1.0); // C add9

  // ── S68 · her line, night, the end card ──
  epiano(g2s(36432), [36, 48, 52, 55, 62], 0.010, 2.6); // C add9
  epiano(g2s(36500), [41, 53, 57, 60, 64], 0.010, 2.6); // F maj7
  box(g2s(36487), 88, 0.006, 0.3); // "stars"
  [76, 79, 81, 84].forEach((n, i) => box(g2s(36576) + i * 0.2, n, 0.0055, -0.3 + i * 0.2)); // the figure, once more
  // night falls
  pad(g2s(36600), g2s(36790), [33, 45, 52, 59, 60, 64], 0.010, 0.8, 0.6); // A m add9
  for (let i = 0; i < 9; i++) box(g2s(36650 + i * 16), [93, 88, 96, 91, 98, 93, 100, 95, 91][i], 0.0025, (i % 3 - 1) * 0.5); // stars
  // the heat: a warm low swell
  pad(g2s(36787), g2s(36862), [29, 41, 48, 55, 57, 64], 0.011, 0.4, 0.5); // F maj9
  brass(g2s(36787), g2s(36860), [41, 48], 0.007);
  // "that story is right here": G sus4 → G → C, and a long ring-out
  pad(g2s(36862), g2s(36908), [43, 50, 55, 60, 62], 0.010, 0.2, 0.3);
  pluck(g2s(36862), 74, 0.007, -0.2, 4);
  pad(g2s(36900), g2s(36925), [43, 50, 55, 59, 62], 0.010, 0.1, 0.3);
  pluck(g2s(36908), 79, 0.007, 0.2, 4);
  stab(g2s(36926), [36, 48, 55, 60, 64], 0.013, 5, 1.2);
  bell(g2s(36926), 84, 0.011, 0);
  choir(g2s(36926), g2s(37180), [64, 67, 72], 0.006);
  pad(g2s(36926), g2s(37200), [36, 48, 52, 55, 62, 64, 67], 0.012, 0.1, 1.4); // C add9, ring-out
  [76, 79, 81, 84].forEach((n, i) => box(g2s(36990) + i * 0.32, n, 0.004, -0.3 + i * 0.2)); // the figure, slow, to close

  const master = (t) => Math.min(1, (DUR - t) / 1.6);
  for (let i = 0; i < N; i++) { const m = master(i / SR); L[i] *= m; R[i] *= m; }
  writeWav("music-p16.wav", [L, R]);
}

music();
