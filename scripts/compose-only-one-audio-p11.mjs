// Composes the original audio for Only One Part 11, entirely in code (no samples, no licensing):
//   public/only-one/audio/music-p11.wav   t = 0 at global frame 23762 (396.03 s)
//     S40 Part 10's Gsus4 rings on; "Plenty tried": the chapter stinger on the brass disc (G major hit, boom, bell)
//     S41 the long-road theme up the mountain, under a soft archive crackle that stops at 2013: a music-box motif for
//         Japan, warm strings + a bell cascade for the money, low horn calls for the giants, the motif alone on a thin
//         flute for the smaller player, an accelerating ostinato + riser for the climb, a little falling blip for
//         each lantern that goes out, and a full G major swell with brass and choir at the summit in 2013
//     S42 modern colour: a soft E-piano at her desk; a sparkle for the phone; one rising pluck per calendar flip
//         (1997 → 2019, 22 notes); a bell on "one"; a held, unresolved chord into Part 12
//   public/only-one/audio/sfx-projector.wav, sfx-ignite.wav, sfx-coins.wav
// Deterministic: seeded PRNG, so every run writes identical files.
// Usage: node scripts/compose-only-one-audio-p11.mjs
import { SR, mulberry32, midi, biquad, run, sweep, writeWav, sfx, setOut } from "./audio-lib.mjs";

setOut("public/only-one/audio");
const T0 = 23762;
const g2s = (g) => (g - T0) / 60;

function music() {
  const DUR = 34.4, N = Math.round(DUR * SR);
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

  const MOTIF = [74, 79, 81, 78]; // D G A F#: the "one machine" motif, warm

  // ── S40 · Part 10's Gsus4 rings on; the stinger on the disc ──
  pad(0, g2s(23812), [31, 43, 50, 55, 60, 62], 0.016, 0.05, 1.2);
  choir(0, g2s(23800), [67, 72, 74], 0.004);
  riser(g2s(23770), g2s(23808), 0.05, 201);
  const hit = g2s(23809);
  stab(hit, [31, 43, 50, 55, 59, 62, 67], 0.03, 7, 1.4);
  brass(hit - 0.05, hit + 0.6, [43, 50, 55, 59], 0.016);
  boom(hit, 0.12, 203, 2.4);
  bell(hit + 0.02, 79, 0.016, 0);
  pad(hit, g2s(23930), [31, 43, 50, 55, 59, 62], 0.018, 0.08, 1.0);
  bell(g2s(23862), 86, 0.008, 0.3);

  // ── S41 · the long-road theme ──
  crackle(g2s(23884), g2s(25150), 0.05);
  const beat = 0.714;
  // Japan: music box motif over G add9
  pad(g2s(23900), g2s(24080), [43, 50, 55, 57, 62], 0.016, 1.0, 0.8);
  [0, 1, 2, 3].forEach((k) => box(g2s(23928) + k * beat * 0.5, MOTIF[k], 0.012, -0.2 + k * 0.12));
  [0, 1, 2, 3].forEach((k) => box(g2s(23977) + 0.4 + k * beat * 0.5, MOTIF[k] + (k === 3 ? 2 : 0), 0.01, 0.2 - k * 0.12));
  // walking bass all the way up
  const walk = [43, 47, 50, 52, 40, 43, 47, 48, 36, 40, 43, 45, 38, 42, 45, 50];
  for (let k = 0, t = g2s(23930); t < g2s(24980); t += beat, k++) pluck(t, walk[k % 16] - 12, 0.012, 0, 4);
  // the 90s: Em7 → Cmaj7 strings; money: a bell cascade
  pad(g2s(24080), g2s(24280), [40, 52, 55, 59, 62], 0.017, 0.8, 0.8);
  pad(g2s(24280), g2s(24380), [36, 48, 52, 55, 59], 0.017, 0.4, 0.8);
  for (let k = 0; k < 26; k++) bell(g2s(24260) + k * 0.06, [84, 86, 88, 91, 93, 96][k % 6] + (k > 13 ? -2 : 0), 0.004, -0.7 + (k % 8) * 0.2);
  [0, 1, 2, 3].forEach((k) => box(g2s(24132) + k * beat * 0.5, MOTIF[k] - 2, 0.009, 0.1));
  // the giants: low horn calls (D major), heavier
  pad(g2s(24370), g2s(24630), [38, 50, 54, 57, 62], 0.02, 0.3, 0.8);
  brass(g2s(24370), g2s(24400), [38, 45, 50], 0.016);
  brass(g2s(24401), g2s(24440), [40, 47, 52], 0.016);
  timp(g2s(24378), 0.06, 26); timp(g2s(24409), 0.06, 28);
  brass(g2s(24570), g2s(24625), [42, 49, 54, 57], 0.012); // chased it too
  for (let k = 0; k < 6; k++) kick(g2s(24578) + k * beat * 0.5, 0.025);
  // the smaller player: the motif alone on a thin flute, sparse pad
  pad(g2s(24640), g2s(24990), [43, 55, 62], 0.012, 1.0, 0.8);
  [0, 1, 2, 3].forEach((k) => flute(g2s(24700) + k * 0.36, 0.3, MOTIF[k] + 12, 0.007, 0.1, 51 + k));
  [0, 1, 2, 3].forEach((k) => flute(g2s(24800) + k * 0.36, k === 3 ? 0.8 : 0.3, MOTIF[k] + 12 + (k === 3 ? 3 : 0), 0.006, -0.1, 61 + k));
  bell(g2s(24949), 91, 0.006, 0.4);
  // the climb: an accelerating ostinato over a riser; little falling blips for each lantern that goes out
  pad(g2s(24980), g2s(25160), [43, 50, 55, 59, 62, 67], 0.016, 0.6, 0.4);
  {
    let t = g2s(24982), k = 0;
    while (t < g2s(25150)) {
      const kk = (t - g2s(24982)) / (g2s(25150) - g2s(24982));
      pluck(t, [67, 74, 71, 74, 69, 74, 72, 76][k % 8] + Math.floor(kk * 3) * 2, 0.006 + 0.004 * kk, Math.sin(k) * 0.4, 9);
      t += 0.2 - 0.12 * kk;
      k++;
    }
  }
  for (let t = g2s(25060); t < g2s(25150); t += 0.09) timp(t, 0.012 + 0.03 * ((t - g2s(25060)) / 1.5), 31);
  riser(g2s(25080), g2s(25152), 0.06, 205);
  [25011, 25031, 25067, 25085].forEach((g, k) => gliss(g2s(g), 0.35, 79 - k, 72 - k, 0.004));
  // the summit, 2013: a full G major swell with brass, choir, bells
  const top = g2s(25154);
  stab(top, [31, 43, 50, 55, 59, 62, 67, 71], 0.028, 7, 1.6);
  boom(top, 0.08, 207, 2.2);
  brass(top - 0.1, top + 1.2, [43, 50, 55, 59, 62], 0.014);
  pad(top, g2s(25240), [31, 43, 50, 55, 59, 62, 66], 0.022, 0.1, 0.8);
  choir(top, g2s(25234), [67, 71, 74, 79], 0.006);
  [0, 1, 2, 3].forEach((k) => bell(top + 0.25 + k * 0.18, MOTIF[k] + 12, 0.01, -0.3 + k * 0.2));
  riser(g2s(25200), g2s(25234), 0.04, 209); // into the porthole

  // ── S42 · 2019, her desk ──
  const s42 = g2s(25234);
  pad(s42, g2s(25560), [36, 48, 55, 59, 62, 64], 0.014, 0.6, 0.8); // Cmaj9
  epiano(g2s(25264), [60, 64, 67, 71], 0.006);
  epiano(g2s(25330), [64, 67, 71, 74], 0.006);
  for (let k = 0; k < 12; k++) bell(g2s(25360) + k * 0.05, [88, 91, 93, 96, 98][k % 5], 0.004, -0.5 + (k % 6) * 0.2); // the chip glows
  epiano(g2s(25459), [55, 59, 62, 67], 0.007); // 2019
  bell(g2s(25461), 86, 0.008, 0.2);
  pad(g2s(25450), g2s(25570), [40, 52, 55, 59, 62], 0.014, 0.4, 0.6); // Em9
  // her line: one rising pluck per year, 1997 → 2019 (as the calendar flips)
  const scale = [62, 64, 66, 67, 69, 71, 72, 74, 76, 78, 79, 81, 83, 84, 86, 88, 90, 91, 93, 95, 96, 98];
  const f0 = 25564, f1 = 25656;
  let prev = 1997;
  for (let g = f0, k = 0; g <= f1; g++) {
    const y = Math.floor(1997 + 22 * Math.pow((g - f0) / (f1 - f0), 0.85));
    if (y !== prev) { pluck(g2s(g), scale[Math.min(21, k)] - 12, 0.008, -0.5 + k * 0.045, 7); k++; prev = y; }
  }
  pad(g2s(25560), DUR - 0.4, [33, 45, 52, 57, 59, 64], 0.016, 0.8, 1.2); // A sus2/E: held, unresolved
  bell(g2s(25656), 93, 0.009, 0.3); // 22 years
  bell(g2s(25691), 81, 0.012, 0); // one
  choir(g2s(25690), DUR - 0.6, [69, 71, 76], 0.005);

  const master = (t) => Math.min(1, (DUR - t) / 1.6);
  for (let i = 0; i < N; i++) { const m = master(i / SR); L[i] *= m; R[i] *= m; }
  writeWav("music-p11.wav", [L, R]);
}

music();

// archive projector purr: a 24 fps shutter rattle + motor hum, fades in and out (21.6 s)
sfx("sfx-projector.wav", 21.6, (o, N) => {
  const r = mulberry32(301), bp = biquad("bp", 1800, 2);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const ph = (t * 24) % 1;
    const click = ph < 0.06 ? Math.exp(-ph * 90) : 0;
    const env = Math.min(1, t / 0.8) * Math.min(1, (21.6 - t) / 2);
    o[i] = (run(bp, r() * 2 - 1) * click * 0.9 + Math.sin(2 * Math.PI * 100 * t) * 0.05 + (r() * 2 - 1) * 0.02) * env;
  }
});
// a lantern lighting: a match strike, then a soft whoomph
sfx("sfx-ignite.wav", 1.0, (o, N) => {
  const r = mulberry32(303), hp = biquad("hp", 2000, 0.8), lp = biquad("lp", 400, 0.7);
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const strike = t < 0.12 ? run(hp, r() * 2 - 1) * Math.exp(-t * 30) : 0;
    const whoomph = t > 0.08 ? run(lp, r() * 2 - 1) * Math.exp(-(t - 0.08) * 5) * Math.min(1, (t - 0.08) * 40) * 1.4 : 0;
    o[i] = (strike * 0.7 + whoomph) * 0.8;
  }
});
// coins pouring onto a heap: 60 small metallic clinks, denser then thinning (2.6 s)
sfx("sfx-coins.wav", 2.6, (o, N) => {
  const r = mulberry32(305);
  for (let k = 0; k < 60; k++) {
    const t0 = Math.pow(r(), 1.4) * 2.2, f = 2600 + r() * 2600, amp = 0.25 + r() * 0.3;
    for (let i = Math.floor(t0 * SR); i < Math.min(N, (t0 + 0.25) * SR); i++) {
      const t = i / SR - t0;
      o[i] += (Math.sin(2 * Math.PI * f * t) + 0.5 * Math.sin(2 * Math.PI * f * 2.37 * t)) * Math.exp(-t * 28) * amp * 0.5;
    }
  }
});
