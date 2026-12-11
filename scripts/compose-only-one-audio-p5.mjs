// Composes the original audio for Only One Part 5, entirely in code (no samples, no licensing):
//   public/only-one/audio/music-p5.wav   t = 0 at global frame 10283 (171.38 s)
//     S16 Part 4's suspended A sus2 + heartbeat rings on; a riser pulls into the "?"
//     S17 chapter stinger: a low boom and a bright D minor add9 on the plate's three light strobes; a glass-bell
//         "imagination" arpeggio (F lydian) on "Imagine"; a wondering Fmaj7#11 pad in the vessel; a liquid falling
//         bell glissando as she turns to silver; a plink when she latches onto the nozzle; a warm low pad for the hair;
//         a pressure riser and a thump on "fired"
//     S18 a fast rising ostinato during the fall; everything drops out on "total darkness" (a low drone, a far tick);
//         quizzical plucks on her line; a tremolo rising to the pre-pulse, a sharp red stab on "hits"; a comic
//         sliding horn on "pancake"; indignant pizzicato on "Hey, I was round"; then low brass + a timpani roll
//         swelling as the real pulse arrives, unresolved into Part 6
//   public/only-one/audio/sfx-{melt,plink,launch,prepulse,squish,rumble}.wav
// Deterministic: seeded PRNG, so every run writes identical files.
// Usage: node scripts/compose-only-one-audio-p5.mjs
import { SR, mulberry32, midi, biquad, run, sweep, writeWav, sfx, setOut } from "./audio-lib.mjs";

setOut("public/only-one/audio");
const T0 = 10283;
const g2s = (g) => (g - T0) / 60;

function music() {
  const DUR = 35.0, N = Math.round(DUR * SR);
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
  // low brass swell: detuned saws through a slowly opening low-pass
  const brass = (t0, t1, notes, amp) => {
    for (const n of notes) {
      const lp = sweep("lp", 0.9, (t) => 200 + 1300 * Math.min(1, t / (t1 - t0)));
      let ph1 = 0, ph2 = 0;
      for (let i = Math.floor(t0 * SR); i < Math.min(N, (t1 + 1.5) * SR); i++) {
        const t = i / SR - t0, k = Math.min(1, t / (t1 - t0));
        ph1 += (2 * Math.PI * midi(n) * 1.003) / SR; ph2 += (2 * Math.PI * midi(n) * 0.997) / SR;
        const saw = (((ph1 / Math.PI) % 2) - 1 + ((ph2 / Math.PI) % 2) - 1) * 0.5;
        const e = k * k * Math.min(1, Math.max(0, (t1 + 1.5 - t0 - t) / 1.5));
        add(i, lp(saw, i) * e * amp, 0);
      }
    }
  };
  const timpRoll = (t0, t1, amp, seed = 31) => {
    const r = mulberry32(seed);
    for (let t = t0; t < t1; t += 0.055 + r() * 0.01) {
      const k = (t - t0) / (t1 - t0);
      const f0 = midi(33);
      for (let i = Math.floor(t * SR); i < Math.min(N, (t + 0.5) * SR); i++) {
        const u = i / SR - t;
        add(i, Math.sin(2 * Math.PI * f0 * (1 + 0.1 * Math.exp(-u * 30)) * u) * Math.exp(-u * 6) * Math.min(1, u * 500) * amp * (0.2 + 0.8 * k * k), (r() - 0.5) * 0.3);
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

  // ── S16 · Part 4's A sus2 + heartbeat ring on, a riser into the "?" (0 → 1.9 s) ──
  pad(0, g2s(10380), [33, 45, 52, 57, 59, 64], 0.026, 0.05, 1.0);
  for (let t = 0.3; t < g2s(10372); t += 0.8) { pluck(t, 33, 0.05, 0, 5); pluck(t + 0.16, 33, 0.03, 0, 6); }
  riser(g2s(10300), g2s(10380), 0.05, 61);

  // ── S17 · chapter stinger: boom + D minor add9 on the three strobes ──
  boom(g2s(10380), 0.16, 17);
  [10380, 10393, 10405].forEach((g, k) => stab(g2s(g), [50, 57, 62, 64, 65, 69], 0.012 + k * 0.003, 6, 0.7));
  pad(g2s(10405), g2s(10470), [38, 50, 57, 62, 64, 65, 69], 0.03, 0.1, 1.2);
  [86, 93, 98].forEach((n, k) => bell(g2s(10380 + k * 13), n, 0.016, -0.4 + k * 0.4));

  // "Imagine": the glass-bell imagination arpeggio (F lydian, up and back)
  const IMG = [65, 69, 72, 76, 79, 83, 84, 88, 84, 83, 79];
  IMG.forEach((n, k) => bell(g2s(10425) + k * 0.075, n, 0.017, -0.7 + k * 0.13));

  // the vessel: Fmaj7#11 wonder pad + a soft pluck ostinato
  pad(g2s(10470), g2s(10700), [41, 53, 57, 60, 64, 71], 0.03, 1.0, 1.2);
  for (let k = 0, t = g2s(10480); t < g2s(10545); t += 0.32, k++) pluck(t, [72, 76, 79, 76][k % 4], 0.018, k % 2 ? 0.4 : -0.4, 6);
  // turning to silver: a liquid falling bell glissando
  for (let k = 0; k < 14; k++) bell(g2s(10552) + k * 0.05, 96 - k * 2, 0.012, 0.6 - k * 0.09);
  stab(g2s(10600), [41, 48, 53, 57], 0.014, 5, 1.0); // she's a drop
  // the hop + latch
  [72, 76, 79, 84].forEach((n, k) => pluck(g2s(10641) + k * 0.06, n, 0.02, 0.2, 7));
  bell(g2s(10665), 91, 0.02, 0.3);

  // the hair: a warm low pad, a cello-ish low line
  pad(g2s(10690), g2s(10860), [38, 45, 50, 53, 57, 62], 0.03, 0.8, 0.6); // Dm add9
  [38, 41, 45].forEach((n, k) => pluck(g2s(10700) + k * 0.55, n, 0.05, 0, 2.5));
  bell(g2s(10721), 81, 0.02, -0.3); // "a third"
  bell(g2s(10802), 86, 0.022, 0.3); // "hair"

  // fired: pressure riser + thump
  riser(g2s(10860), g2s(10898), 0.05, 71);
  boom(g2s(10898), 0.14, 23);
  stab(g2s(10898), [38, 50, 57], 0.016, 5, 0.5);

  // ── S18 · the fall: fast rising ostinato (10900 → 11150) ──
  for (let k = 0, t = g2s(10905); t < g2s(11150); t += 0.12, k++) {
    const rise = Math.min(1, (t - g2s(10905)) / (g2s(11150) - g2s(10905)));
    pluck(t, [62, 65, 69, 72][k % 4] + Math.round(rise * 7), 0.014, k % 2 ? 0.5 : -0.5, 10);
    if (k % 4 === 0) pluck(t, 38 + Math.round(rise * 7), 0.04, 0, 5);
  }
  pad(g2s(10905), g2s(11140), [38, 50, 57, 62, 69], 0.018, 0.3, 0.4);
  // total darkness: a low drone + a far tick
  pad(g2s(11170), g2s(11540), [26, 38], 0.03, 1.2, 0.6);
  tick(g2s(11230), 0.04, 0.6, 81);
  tick(g2s(11330), 0.03, -0.6, 82);
  // her line: quizzical plucks
  pluck(g2s(11272), 67, 0.022, -0.3, 6); // "Okay."
  pluck(g2s(11396), 70, 0.024, 0.2, 5); // "dark"
  pluck(g2s(11434), 74, 0.026, 0.4, 5); // "here?"

  // the pre-pulse: tremolo rising, a sharp stab on "hits"
  {
    const a = g2s(11460), b = g2s(11550);
    for (let i = Math.floor(a * SR); i < b * SR; i++) {
      const t = i / SR - a, k = t / (b - a);
      const f = midi(57 + 7 * k);
      add(i, Math.sin(2 * Math.PI * f * t) * (0.5 + 0.5 * Math.sin(2 * Math.PI * 14 * t)) * k * 0.03, -0.2);
    }
  }
  stab(g2s(11550), [45, 52, 56, 63], 0.022, 7, 0.9); // hit (sharp, red)
  pad(g2s(11560), g2s(11890), [33, 45, 52, 55], 0.02, 0.5, 0.6);
  pluck(g2s(11628), 45, 0.04, 0, 6); // "weak"
  pluck(g2s(11640), 44, 0.03, 0, 6);
  horn(g2s(11736), 50, 38, 0.9, 0.032, 0); // flatten → pancake
  pluck(g2s(11838), 57, 0.02, 0.2, 7); // "pancake"

  // "Hey, I was round a second ago": indignant pizzicato
  [[11903, 62], [11958, 65], [11990, 64], [12002, 60]].forEach(([g, n]) => pluck(g2s(g), n, 0.026, 0.3, 7));

  // the real one arrives: low brass + timpani roll, unresolved
  brass(g2s(12060), g2s(12200), [33, 40, 45, 46], 0.02);
  timpRoll(g2s(12062), g2s(12205), 0.05);
  pad(g2s(12060), DUR - 0.5, [33, 45, 46, 52], 0.02, 1.2, 1.5);
  riser(g2s(12100), g2s(12200), 0.04, 91);

  const master = (t) => Math.min(1, (DUR - t) / 2.5);
  for (let i = 0; i < N; i++) { const m = master(i / SR); L[i] *= m; R[i] *= m; }
  writeWav("music-p5.wav", [L, R]);
}

music();

// liquid metal running down: a gurgling filtered pour that sinks in pitch (1.2 s)
sfx("sfx-melt.wav", 1.2, (o, N) => {
  const r = mulberry32(311), bp = sweep("bp", 4, (t) => 2400 - 1700 * Math.min(1, t / 1.2));
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const e = Math.min(1, t * 12) * Math.min(1, (1.2 - t) / 0.3);
    const blob = Math.sin(2 * Math.PI * (500 + 300 * Math.sin(t * 37)) * t) * 0.15 * (0.5 + 0.5 * Math.sin(t * 23));
    o[i] = (bp(r() * 2 - 1, i) * 0.7 + blob) * e;
  }
});
// a drop latching onto the tip: a bright wet "plink" (0.4 s)
sfx("sfx-plink.wav", 0.4, (o, N) => {
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const f = 900 + 1400 * Math.exp(-t * 30);
    o[i] = Math.sin(2 * Math.PI * f * t) * Math.exp(-t * 14) * Math.min(1, t * 2000);
  }
});
// fired out of the nozzle: a pressure thump into a short downward whoosh (0.9 s)
sfx("sfx-launch.wav", 0.9, (o, N) => {
  const r = mulberry32(321), lp = biquad("lp", 160, 0.9), bp = sweep("bp", 1.5, (t) => 3000 - 2400 * Math.min(1, t / 0.9));
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const thump = (Math.sin(2 * Math.PI * (90 * Math.exp(-t * 8) + 40) * t) + run(lp, r() * 2 - 1) * 0.6) * Math.exp(-t * 9);
    const wh = bp(r() * 2 - 1, i) * Math.sin(Math.PI * Math.min(1, t / 0.9)) * 0.6;
    o[i] = (thump * 0.9 + wh) * Math.min(1, t * 600);
  }
});
// the weak pre-pulse: a thin, fast laser "tsew" (0.5 s)
sfx("sfx-prepulse.wav", 0.5, (o, N) => {
  let ph = 0;
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const f = 3200 * Math.exp(-t * 7) + 400;
    ph += (2 * Math.PI * f) / SR;
    o[i] = (Math.sin(ph) * 0.6 + Math.sin(ph * 1.5) * 0.2) * Math.exp(-t * 7) * Math.min(1, t * 1500);
  }
});
// flattened into a pancake: a soft wet squish with a wobble (0.7 s)
sfx("sfx-squish.wav", 0.7, (o, N) => {
  const r = mulberry32(331), lp = sweep("lp", 3, (t) => 1800 - 1400 * Math.min(1, t / 0.4));
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const wob = Math.sin(2 * Math.PI * (180 + 60 * Math.sin(t * 50)) * t) * 0.35 * Math.exp(-t * 6);
    o[i] = (lp(r() * 2 - 1, i) * 0.6 * Math.exp(-t * 9) + wob) * Math.min(1, t * 400);
  }
});
// the real one arriving: a deep rumble swelling (2.6 s)
sfx("sfx-rumble.wav", 2.6, (o, N) => {
  const r = mulberry32(341), lp = sweep("lp", 0.8, (t) => 90 + 220 * Math.min(1, t / 2.6));
  for (let i = 0; i < N; i++) {
    const t = i / SR, k = t / 2.6;
    o[i] = (lp(r() * 2 - 1, i) * 1.2 + Math.sin(2 * Math.PI * 38 * t) * 0.4) * k * k * Math.min(1, (2.6 - t) / 0.2 + 0.0001);
  }
});
