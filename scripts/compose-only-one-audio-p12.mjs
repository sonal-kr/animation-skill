// Composes the original audio for Only One Part 12, entirely in code (no samples, no licensing):
//   public/only-one/audio/music-p12.wav   t = 0 at global frame 25769 (429.48 s)
//     S43 Part 11's A sus2/E rings on; the calendar riffles back (falling plucks) and lands on 2012: a serious D minor
//     S44 the dinner: low strings Dm → Bb → F → C, a two-note till chime for the bill, a pizzicato + bell for each
//         guest who chips in (rising D, F, A), a bell cascade for "billions", the "one machine" motif + choir in F as
//         the machine rises over the tray
//     S45 "the real secret": a hush (soft heartbeat pulse, a high shimmer); a stab + boom when the machine comes
//         apart; an accelerating sparkle of plucks for 5,000 suppliers
//     S46 a wide, slow Am9 over the globe; it drains to one low drone for "the hardest parts"; one low bell per red
//         ONLY ONE flare, a choir note for "in the world"
//     S47 an office-machine ostinato for the copier (staccato bass + ticks), brass stabs for Zeiss and Trumpf, double
//         time for "hundreds of tiny specialist companies", a dead stop on "40 years", a falling gliss for "nobody
//         wrote down" and an unresolved chord held into Part 13
//   public/only-one/audio/sfx-copier.wav, sfx-chink.wav, sfx-holo.wav
// Deterministic: seeded PRNG, so every run writes identical files.
// Usage: node scripts/compose-only-one-audio-p12.mjs
import { SR, mulberry32, midi, biquad, run, sweep, writeWav, sfx, setOut } from "./audio-lib.mjs";

setOut("public/only-one/audio");
const T0 = 25769;
const g2s = (g) => (g - T0) / 60;

function music() {
  const DUR = 40.4, N = Math.round(DUR * SR);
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

  // ── S43 · Part 11's A sus2/E rings on; the riffle back to 2012 ──
  pad(0, g2s(25880), [33, 45, 52, 57, 59, 64], 0.016, 0.05, 1.2);
  choir(0, g2s(25860), [69, 71, 76], 0.004);
  [0, 1, 2, 3, 4, 5, 6].forEach((k) => pluck(g2s(25867 + k * 5), [86, 84, 83, 81, 79, 77, 76][k], 0.007, 0.4 - k * 0.1, 7));
  const y12 = g2s(25903);
  stab(y12, [26, 38, 45, 50, 53, 57], 0.022, 6, 1.2);
  timp(y12, 0.06, 26);
  pad(y12, g2s(26100), [26, 38, 45, 50, 53, 57], 0.017, 0.15, 1.0); // Dm

  // ── S44 · the dinner, the bill ──
  bell(g2s(25985), 84, 0.008, -0.2); bell(g2s(25993), 91, 0.01, 0.2); // the till chime
  pad(g2s(26100), g2s(26240), [34, 46, 50, 53, 58, 62], 0.017, 0.5, 0.8); // Bb
  pad(g2s(26240), g2s(26400), [29, 41, 48, 53, 57, 60], 0.017, 0.5, 0.8); // F
  pad(g2s(26400), g2s(26560), [36, 48, 52, 55, 60, 64], 0.017, 0.5, 0.9); // C
  for (let t = g2s(25990), k = 0; t < g2s(26400); t += 0.476, k++) pluck(t, [38, 45, 46, 41][Math.floor(k / 2) % 4] - (k % 2 ? 0 : 12), 0.011, 0, 6);
  [[26136, 74], [26210, 77], [26263, 81]].forEach(([g, n], k) => {
    pluck(g2s(g + 9), n - 24, 0.016, -0.3 + k * 0.3, 8);
    bell(g2s(g + 10), n + 12, 0.011, -0.3 + k * 0.3);
  });
  for (let k = 0; k < 22; k++) bell(g2s(26339) + k * 0.05, [84, 86, 88, 91, 93, 96][k % 6] - (k > 11 ? 2 : 0), 0.004, -0.7 + (k % 8) * 0.2);
  // the machine rises: the motif in F on celesta, choir, a swell resolving on "exist"
  [0, 1, 2, 3].forEach((k) => box(g2s(26406) + k * 0.33, MOTIF[k] - 2, 0.012, -0.2 + k * 0.12));
  riser(g2s(26440), g2s(26533), 0.035, 221);
  const ex = g2s(26533);
  stab(ex, [29, 41, 48, 53, 57, 60, 65], 0.022, 6, 1.4);
  choir(ex, g2s(26600), [65, 69, 72, 77], 0.006);
  pad(ex, g2s(26600), [29, 41, 48, 53, 57, 60, 64], 0.018, 0.1, 0.6); // Fmaj7
  bell(ex + 0.05, 89, 0.01, 0.3);

  // ── S45 · the real secret; the machine comes apart; 5,000 suppliers ──
  for (let t = g2s(26600); t < g2s(26845); t += 0.9) { kick(t, 0.02); kick(t + 0.22, 0.012); }
  pure(g2s(26600), g2s(26840), 93, 0.0025);
  pad(g2s(26600), g2s(26850), [33, 45, 52, 57], 0.012, 0.6, 0.5); // A5, quiet
  bell(g2s(26737), 81, 0.008, 0); // the ASML band
  const burst = g2s(26852);
  stab(burst, [33, 45, 52, 57, 60, 64, 69], 0.026, 7, 1.2);
  boom(burst, 0.1, 223, 2.4);
  brass(burst - 0.05, burst + 0.5, [45, 52, 57, 60], 0.012);
  pad(burst, g2s(27000), [33, 45, 52, 57, 60, 64], 0.017, 0.1, 0.8); // Am
  pad(g2s(27000), g2s(27110), [29, 41, 48, 53, 57, 64], 0.017, 0.4, 0.7); // Fmaj7
  {
    let t = g2s(26910), k = 0;
    while (t < g2s(27095)) {
      const kk = (t - g2s(26910)) / (g2s(27095) - g2s(26910));
      pluck(t, [69, 72, 76, 79, 81, 84, 88, 91][(k * 3) % 8], 0.004 + 0.003 * kk, Math.sin(k * 1.7) * 0.7, 10);
      t += 0.14 - 0.1 * kk;
      k++;
    }
  }
  riser(g2s(27040), g2s(27098), 0.03, 225);

  // ── S46 · the globe; the hardest parts; only one ──
  pad(g2s(27098), g2s(27170), [33, 45, 52, 55, 59, 64], 0.017, 0.3, 0.9); // Am9
  choir(g2s(27098), g2s(27165), [67, 71, 76], 0.004);
  pad(g2s(27165), g2s(27420), [21, 33, 40], 0.016, 0.6, 0.8); // a low drone
  [27234, 27260, 27287].forEach((g, k) => { bell(g2s(g), [57, 60, 64][k], 0.016, -0.3 + k * 0.3); timp(g2s(g), 0.035, 21); });
  [27330, 27334, 27338].forEach((g, k) => bell(g2s(g), 88 + k * 3, 0.005, -0.4 + k * 0.4));
  choir(g2s(27334), g2s(27405), [64, 69, 72], 0.006);

  // ── S47 · the copier ──
  const bt = 0.476 / 2; // eighth notes at 126 bpm
  const off0 = g2s(27460), fast0 = g2s(27794), stop = g2s(27972);
  const bass = [33, 33, 45, 33, 36, 36, 48, 36, 29, 29, 41, 29, 31, 31, 43, 31];
  for (let t = off0, k = 0; t < stop; k++) {
    const fast = t >= fast0;
    pluck(t, bass[k % 16], fast ? 0.014 : 0.011, 0, 12);
    tick(t + bt / 2, fast ? 0.05 : 0.035, (k % 2 ? 0.4 : -0.4), 300 + k);
    if (k % 4 === 2) tick(t, 0.06, 0, 900 + k);
    if (fast && k % 2) pluck(t + bt / 2, [69, 72, 76, 72][k % 4], 0.006, 0.3, 10);
    t += fast ? bt / 2 : bt;
  }
  pad(off0, fast0, [33, 45, 52, 57, 60], 0.011, 0.3, 0.4);
  stab(g2s(27674), [41, 53, 57, 60, 65], 0.02, 6, 0.6); brass(g2s(27672), g2s(27700), [41, 48, 53], 0.012); // Zeiss
  stab(g2s(27743), [43, 55, 59, 62, 67], 0.02, 6, 0.6); brass(g2s(27741), g2s(27770), [43, 50, 55], 0.012); // Trumpf
  pad(fast0, stop, [33, 45, 52, 57, 60, 64], 0.014, 0.2, 0.1);
  riser(g2s(27860), stop, 0.04, 227);
  // the dead stop on "40 years": one low held note under the scan
  pure(stop + 0.05, g2s(28050), 45, 0.008);
  pad(stop + 0.05, g2s(28050), [21, 33], 0.012, 0.05, 0.6);
  // "nobody wrote down": a falling gliss, then an unresolved chord held into Part 13
  gliss(g2s(28054), 1.0, 84, 60, 0.008);
  pad(g2s(28060), DUR - 0.4, [34, 46, 53, 57, 60, 64], 0.015, 0.4, 1.2); // Bb add #11, unresolved
  bell(g2s(28112), 76, 0.009, 0.2);

  const master = (t) => Math.min(1, (DUR - t) / 1.6);
  for (let i = 0; i < N; i++) { const m = master(i / SR); L[i] *= m; R[i] *= m; }
  writeWav("music-p12.wav", [L, R]);
}

music();

// the copier running: a motor hum, a roller chunk twice a beat, a paper rush (2.4 s, loops cleanly enough)
sfx("sfx-copier.wav", 2.4, (o, N) => {
  const r = mulberry32(401), bp = biquad("bp", 900, 1.5), hp = biquad("hp", 3000, 0.7);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const ph = (t * 4.2) % 1;
    const chunk = ph < 0.08 ? Math.exp(-ph * 60) : 0;
    const env = Math.min(1, t / 0.1) * Math.min(1, (2.4 - t) / 0.2);
    o[i] = (Math.sin(2 * Math.PI * 120 * t) * 0.12 + Math.sin(2 * Math.PI * 240 * t) * 0.05 + run(bp, r() * 2 - 1) * chunk * 0.9 + run(hp, r() * 2 - 1) * 0.06) * env;
  }
});
// a stack of coins landing: a dull thud + a few bright chinks (0.6 s)
sfx("sfx-chink.wav", 0.6, (o, N) => {
  const r = mulberry32(403), lp = biquad("lp", 300, 0.7);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    o[i] = run(lp, r() * 2 - 1) * Math.exp(-t * 25) * 0.9;
  }
  for (let k = 0; k < 7; k++) {
    const t0 = 0.005 + k * 0.025 + r() * 0.02, f = 2800 + r() * 2200;
    for (let i = Math.floor(t0 * SR); i < Math.min(N, (t0 + 0.2) * SR); i++) {
      const t = i / SR - t0;
      o[i] += (Math.sin(2 * Math.PI * f * t) + 0.5 * Math.sin(2 * Math.PI * f * 2.37 * t)) * Math.exp(-t * 30) * 0.22;
    }
  }
});
// the hologram rising: a soft upward shimmer with a scan buzz (1.6 s)
sfx("sfx-holo.wav", 1.6, (o, N) => {
  const r = mulberry32(405), bp = sweep("bp", 4, (t) => 600 + 3000 * (t / 1.6));
  let ph = 0;
  for (let i = 0; i < N; i++) {
    const t = i / SR, k = t / 1.6;
    ph += (2 * Math.PI * (300 + 900 * k)) / SR;
    const env = Math.min(1, t / 0.2) * Math.min(1, (1.6 - t) / 0.4);
    o[i] = (bp(r() * 2 - 1, i) * 0.4 + Math.sin(ph) * 0.12 * (0.6 + 0.4 * Math.sin(2 * Math.PI * 30 * t))) * env;
  }
});
