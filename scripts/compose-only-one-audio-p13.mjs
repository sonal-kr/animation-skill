// Composes the original audio for Only One Part 13, entirely in code (no samples, no licensing):
//   public/only-one/audio/music-p13.wav   t = 0 at global frame 28159 (469.31 s)
//     S48–S49 Part 12's unresolved B♭ add♯11 resolves into D minor on "Even delivering it"; a logistics march
//         (bass ostinato + ticks) for the operation; a brass swell and a heavy hit as the scale reads 150 t; a rising
//         celesta note per crate column; the "one machine" motif as a brass fanfare for the jumbo jets, a riser to the
//         whip
//     S50 a fast time-lapse ostinato in D major, a soft timpani per module locking in, a bell per month chip, a warm
//         chord + choir on "back together"; it thins to a playful pizzicato question under her line
//     S51 CHAPTER FIVE: a low boom + brass stinger on the plate, a heavy hit when the machine lands, a low tom per
//         flag piece, a tense low cluster for "world politics", a heartbeat pulse + tritone brass for "under
//         pressure", a stab when the Netherlands blocks the path
//     S52 sparse low electric piano in the rain, a dead stop on "not one" (boom + bell), then a held, unresolved
//         D sus2 under her line, into Part 14
//   public/only-one/audio/sfx-jet.wav, sfx-crate.wav, sfx-belt.wav, sfx-bubblewrap.wav, sfx-chess.wav,
//     sfx-rain.wav, sfx-brake.wav, sfx-chain.wav, sfx-padlock.wav
// Deterministic: seeded PRNG, so every run writes identical files.
// Usage: node scripts/compose-only-one-audio-p13.mjs
import { SR, mulberry32, midi, biquad, run, sweep, writeWav, sfx, setOut } from "./audio-lib.mjs";

setOut("public/only-one/audio");
const T0 = 28159;
const g2s = (g) => (g - T0) / 60;

function music() {
  const DUR = 37.5, N = Math.round(DUR * SR);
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

  const MOTIF = [74, 79, 81, 78]; // D G A F#: the "one machine" motif
  // ── S48 · Part 12's chord resolves ──
  pad(0, g2s(28180), [34, 46, 53, 57, 60, 64], 0.012, 0.05, 0.6);
  pad(g2s(28170), g2s(28330), [38, 50, 57, 62, 65], 0.014, 0.6, 0.8); // D minor

  // ── S49 · the operation: a logistics march ──
  const b49 = 60 / 112 / 2; // eighths at 112 bpm
  const m0 = g2s(28262), m1 = g2s(28838);
  const bass49 = [38, 38, 50, 38, 41, 41, 53, 41, 36, 36, 48, 36, 45, 45, 57, 45];
  for (let t = m0, k = 0; t < m1; t += b49, k++) {
    pluck(t, bass49[k % 16], 0.012, 0, 11);
    tick(t + b49 / 2, 0.035, k % 2 ? 0.4 : -0.4, 1300 + k);
    if (k % 4 === 0) kick(t, 0.05);
  }
  pad(m0, g2s(28420), [38, 50, 57, 62], 0.010, 0.4, 0.4);
  // 150 t: a brass swell into a heavy hit when the display lands
  brass(g2s(28420), g2s(28485), [38, 45, 50, 57], 0.014);
  boom(g2s(28485), 0.09, 31);
  stab(g2s(28485), [38, 50, 57, 62, 69], 0.022, 6, 0.8);
  timp(g2s(28485), 0.06, 26);
  pad(g2s(28490), g2s(28700), [41, 53, 57, 60, 65], 0.011, 0.3, 0.5); // F
  // the crates: a rising celesta note per column
  const PENTA = [62, 64, 66, 69, 71, 74, 76, 78, 81, 83, 86];
  for (let c = 0; c < 25; c++) box(g2s(28567 + c * 3), PENTA[Math.min(PENTA.length - 1, Math.floor(c / 2.3))], 0.007, -0.5 + c / 25);
  // the jumbo jets: the motif as a fanfare
  pad(g2s(28700), g2s(28840), [38, 50, 57, 62, 66], 0.013, 0.3, 0.4); // D major
  MOTIF.forEach((n, i) => { brass(g2s(28741 + i * 16), g2s(28741 + i * 16 + 14), [n - 12, n - 5], 0.009); bell(g2s(28741 + i * 16), n + 12, 0.006, -0.2 + i * 0.15); });
  riser(g2s(28790), g2s(28842), 0.035, 331);

  // ── S50 · six months of time-lapse ──
  const tl0 = g2s(28848), tl1 = g2s(29130);
  for (let t = tl0, k = 0; t < tl1; t += 60 / 132 / 4, k++) {
    tick(t, k % 4 === 0 ? 0.05 : 0.025, (k % 2 ? 0.5 : -0.5), 1700 + k);
    if (k % 2 === 0) box(t, [74, 78, 81, 86, 81, 78][(k / 2) % 6], 0.0035, k % 4 ? 0.3 : -0.3);
    if (k % 8 === 0) pluck(t, [38, 38, 43, 45][(k / 8) % 4], 0.012, 0, 8);
  }
  pad(tl0, tl1, [50, 57, 62, 66, 69], 0.010, 0.5, 0.3);
  for (let i = 0; i < 8; i++) timp(g2s(28860 + i * 32), 0.03, [26, 28, 30, 31, 33, 35, 36, 38][i]);
  [1, 30.4, 60.8, 91.2, 121.6, 152].forEach((d, k) => bell(g2s(28848 + ((d - 1) / 181) * (29130 - 28848)), [62, 64, 66, 69, 71, 74][k], 0.01, -0.5 + k * 0.2));
  // back together: warm chord + choir
  pad(g2s(29130), g2s(29190), [38, 50, 57, 62, 66, 69], 0.016, 0.1, 1.0);
  choir(g2s(29130), g2s(29185), [66, 69, 74], 0.008);
  bell(g2s(29130), 86, 0.008, 0.2);
  // her line: a playful pizzicato question
  [[29190, 62], [29222, 66], [29254, 69], [29300, 71], [29330, 74]].forEach(([g, n], i) => pluck(g2s(g), n, 0.012, -0.3 + i * 0.15, 9));
  pad(g2s(29186), g2s(29340), [50, 57, 62], 0.006, 0.4, 0.3);

  // ── S51 · CHAPTER FIVE ──
  boom(g2s(29380), 0.08, 41, 3);
  brass(g2s(29372), g2s(29392), [26, 38, 45, 50], 0.016);
  [29382, 29390, 29398, 29406].forEach((g, i) => bell(g2s(g), [50, 53, 57, 62][i], 0.006, -0.3 + i * 0.2));
  pad(g2s(29380), g2s(29560), [26, 38, 45, 50, 53], 0.013, 0.8, 0.6); // D minor, low
  boom(g2s(29414), 0.08, 43);
  stab(g2s(29414), [26, 38, 50, 57], 0.02, 5, 0.9);
  for (let i = 0; i < 12; i++) timp(g2s(29468 + i * 4), 0.035, [33, 31, 29, 28, 26, 31, 29, 33, 28, 26, 31, 29][i]);
  // world politics: a tense low cluster with tremolo
  for (let t = g2s(29558), k = 0; t < g2s(29672); t += 0.06, k++) pluck(t, [38, 39, 45][k % 3], 0.006, (k % 2) - 0.5, 14);
  pad(g2s(29558), g2s(29680), [26, 38, 39, 45], 0.012, 0.3, 0.5);
  // under pressure: heartbeat + tritone brass
  for (let t = g2s(29672), k = 0; t < g2s(29832); t += 60 / 76 / 2, k++) kick(t, k % 2 ? 0.035 : 0.055);
  brass(g2s(29680), g2s(29800), [32, 38, 44], 0.012);
  stab(g2s(29810), [26, 38, 44, 50], 0.022, 6, 0.7);
  timp(g2s(29810), 0.05, 26);
  riser(g2s(29812), g2s(29832), 0.02, 337);

  // ── S52 · the gate in the rain ──
  epiano(g2s(29860), [50, 53, 57], 0.01, 2.6);
  epiano(g2s(29940), [48, 52, 55], 0.01, 2.6);
  epiano(g2s(30010), [46, 50, 53], 0.01, 2.2);
  pad(g2s(29840), g2s(30080), [26, 38, 45], 0.009, 1.0, 0.1);
  // "not one": the dead stop
  boom(g2s(30086), 0.1, 47, 3);
  stab(g2s(30086), [26, 38, 45], 0.02, 5, 0.6);
  bell(g2s(30101), 74, 0.012, 0);
  // her line: an unresolved D sus2, held into Part 14
  pad(g2s(30150), DUR - 0.3, [38, 45, 50, 52, 57, 64], 0.014, 0.5, 1.0);
  pluck(g2s(30160), 76, 0.008, 0.3, 4);
  pluck(g2s(30330), 81, 0.007, -0.3, 4);

  const master = (t) => Math.min(1, (DUR - t) / 1.4);
  for (let i = 0; i < N; i++) { const m = master(i / SR); L[i] *= m; R[i] *= m; }
  writeWav("music-p13.wav", [L, R]);
}

music();

// a jumbo jet taxiing / spooling up: low rumble + whine rising (4 s)
sfx("sfx-jet.wav", 4, (o, N) => {
  const r = mulberry32(501), lp = biquad("lp", 240, 0.7), bp = sweep("bp", 6, (t) => 1800 + 1400 * Math.min(1, t / 3));
  let ph = 0;
  for (let i = 0; i < N; i++) {
    const t = i / SR, env = Math.min(1, t / 1.2) * Math.min(1, (4 - t) / 1.0);
    ph += (2 * Math.PI * (2200 + 900 * Math.min(1, t / 3))) / SR;
    o[i] = (run(lp, r() * 2 - 1) * 0.9 + bp(r() * 2 - 1, i) * 0.25 + Math.sin(ph) * 0.03) * env;
  }
});
// a wooden crate set down: a woody knock + low thump (0.35 s)
sfx("sfx-crate.wav", 0.35, (o, N) => {
  const r = mulberry32(503), bp = biquad("bp", 420, 3), lp = biquad("lp", 160, 0.7);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    o[i] = (run(bp, r() * 2 - 1) * Math.exp(-t * 40) * 1.2 + run(lp, r() * 2 - 1) * Math.exp(-t * 18) * 0.9 + Math.sin(2 * Math.PI * 180 * t) * Math.exp(-t * 30) * 0.4);
  }
});
// the belt loader running: a motor hum + roller clatter (2.5 s)
sfx("sfx-belt.wav", 2.5, (o, N) => {
  const r = mulberry32(505), hp = biquad("hp", 1800, 0.7);
  for (let i = 0; i < N; i++) {
    const t = i / SR, env = Math.min(1, t / 0.2) * Math.min(1, (2.5 - t) / 0.3);
    const ph = (t * 14) % 1;
    o[i] = (Math.sin(2 * Math.PI * 95 * t) * 0.15 + run(hp, r() * 2 - 1) * (ph < 0.1 ? 0.5 : 0.08)) * env;
  }
});
// bubble wrap: a crackle of small pops (1.2 s)
sfx("sfx-bubblewrap.wav", 1.2, (o, N) => {
  const r = mulberry32(507), hp = biquad("hp", 1200, 0.8);
  for (let i = 0; i < N; i++) o[i] = 0;
  for (let k = 0; k < 18; k++) {
    const t0 = r() * 1.1;
    for (let i = Math.floor(t0 * SR); i < Math.min(N, (t0 + 0.03) * SR); i++) {
      const t = i / SR - t0;
      o[i] += run(hp, r() * 2 - 1) * Math.exp(-t * 200) * (0.5 + r() * 0.5);
    }
  }
});
// a heavy chess piece set down on wood: a hollow clack (0.4 s)
sfx("sfx-chess.wav", 0.4, (o, N) => {
  const r = mulberry32(509), bp = biquad("bp", 900, 4), bp2 = biquad("bp", 2400, 6);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    o[i] = run(bp, r() * 2 - 1) * Math.exp(-t * 35) * 1.1 + run(bp2, r() * 2 - 1) * Math.exp(-t * 60) * 0.6 + Math.sin(2 * Math.PI * 320 * t) * Math.exp(-t * 25) * 0.3;
  }
});
// steady rain on tarmac and steel (6 s, fades at both ends so copies can overlap)
sfx("sfx-rain.wav", 6, (o, N) => {
  const r = mulberry32(511), bp = biquad("bp", 2600, 0.6), lp = biquad("lp", 900, 0.7);
  for (let i = 0; i < N; i++) {
    const t = i / SR, env = Math.min(1, t / 1.0) * Math.min(1, (6 - t) / 1.0);
    const drip = r() < 0.0006 ? (r() * 2 - 1) * 1.4 : 0;
    o[i] = (run(bp, r() * 2 - 1) * 0.35 + run(lp, r() * 2 - 1) * 0.25 + drip) * env;
  }
});
// truck air brakes: a sharp hiss (0.9 s)
sfx("sfx-brake.wav", 0.9, (o, N) => {
  const r = mulberry32(513), hp = biquad("hp", 3000, 0.7);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    o[i] = run(hp, r() * 2 - 1) * Math.min(1, t * 80) * Math.exp(-t * 3.5) * 0.8;
  }
});
// a chain being pulled round a post: metallic rattles (1.3 s)
sfx("sfx-chain.wav", 1.3, (o, N) => {
  const r = mulberry32(515);
  for (let i = 0; i < N; i++) o[i] = 0;
  for (let k = 0; k < 16; k++) {
    const t0 = 0.05 + k * 0.075 + r() * 0.03, f = 2200 + r() * 2600;
    for (let i = Math.floor(t0 * SR); i < Math.min(N, (t0 + 0.12) * SR); i++) {
      const t = i / SR - t0;
      o[i] += (Math.sin(2 * Math.PI * f * t) + 0.6 * Math.sin(2 * Math.PI * f * 1.73 * t)) * Math.exp(-t * 45) * 0.18;
    }
  }
});
// the padlock snapping shut: a hard metal click + ring (0.7 s)
sfx("sfx-padlock.wav", 0.7, (o, N) => {
  const r = mulberry32(517), hp = biquad("hp", 2000, 0.8);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    o[i] = run(hp, r() * 2 - 1) * Math.exp(-t * 120) * 1.2 + (Math.sin(2 * Math.PI * 3100 * t) + 0.5 * Math.sin(2 * Math.PI * 4870 * t)) * Math.exp(-t * 12) * 0.12 + Math.sin(2 * Math.PI * 140 * t) * Math.exp(-t * 30) * 0.4;
  }
});
