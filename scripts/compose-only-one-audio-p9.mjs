// Composes the original audio for Only One Part 9, entirely in code (no samples, no licensing):
//   public/only-one/audio/music-p9.wav   t = 0 at global frame 19238 (320.63 s)
//     S32 Part 8's F add9 rings on; the beam strikes the mirror: a low boom + a high bell; "loses a third": the
//         chord sinks to D minor, a bell that bends down
//     S33 the light's road: one glass pluck per bounce, falling down a D dorian scale, each 0.7× quieter than the last
//         (the sound of 2 %); a soft clock tick on "Do the math"; a lone faint high bell on "2 %"; "so bright": a
//         riser into a bright F major swell with brass; "lost before it touches silicon": a low D minor pad, a sinking
//         line, a tiny pluck on "silicon"
//     S34 the mask: glass shimmer; "can't shine through": a muted thud; the chip pattern: a 7-note plucked ostinato
//         (one note per line of the pattern) that pans left → right as the design rides the beam; "perfect beam":
//         everything thins to one held note; "wrong place": a dissonant cluster + boom, then a quiet ticking pulse
//         that leads into Part 10's precision cue
// Deterministic: seeded PRNG, so every run writes identical files.
// Usage: node scripts/compose-only-one-audio-p9.mjs
import { SR, mulberry32, midi, biquad, run, sweep, writeWav, sfx, setOut } from "./audio-lib.mjs";

setOut("public/only-one/audio");
const T0 = 19238;
const g2s = (g) => (g - T0) / 60;

function music() {
  const DUR = 35.6, N = Math.round(DUR * SR);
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


  // ── S32 · Part 8's F add9 rings on; the strike ──
  pad(0, 1.6, [29, 41, 53, 57, 60, 67, 72, 76], 0.022, 0.05, 1.2);
  choir(0, 1.4, [65, 69, 72, 79], 0.01);
  const strike = g2s(19271);
  riser(strike - 0.5, strike, 0.04, 91);
  boom(strike, 0.13, 93, 2.4);
  bell(strike + 0.01, 96, 0.024, -0.4);
  pad(strike, g2s(19380), [41, 53, 57, 60, 65, 72], 0.02, 0.2, 0.8); // F
  gliss(g2s(19330), 0.8, 84, 79, 0.012); // each bounce: up and away
  pad(g2s(19360), g2s(19500), [38, 50, 57, 62, 65, 69], 0.022, 0.6, 0.6); // "loses a third": D minor
  gliss(g2s(19411), 1.2, 88, 81, 0.014); // a bell that bends down
  bell(g2s(19446), 81, 0.012, 0.3);
  riser(g2s(19470), g2s(19516), 0.05, 95);

  // ── S33 · the road: one pluck per bounce, falling and fading (0.7 each) ──
  const bounceG = [19516, ...Array.from({ length: 10 }, (_, k) => 19504 + 16 + 26 * (k + 1))];
  const scale = [93, 91, 89, 88, 86, 84, 83, 81, 79, 77, 76];
  bounceG.forEach((g, n) => {
    const amp = Math.max(0.0035, 0.03 * Math.pow(0.7, n));
    pluck(g2s(g), scale[n], amp, -0.8 + n * 0.16, 6);
    bell(g2s(g) + 0.005, scale[n] + 12, amp * 0.4, -0.8 + n * 0.16);
  });
  pad(g2s(19504), g2s(19680), [38, 50, 57, 62, 64, 69], 0.02, 0.3, 0.6); // Dm9
  for (let k = 0; k < 12; k++) kick(g2s(19516) + k * 0.4333, 0.05 * Math.pow(0.85, k));
  pad(g2s(19680), g2s(19930), [34, 46, 53, 58, 62, 65, 69], 0.02, 0.4, 0.6); // Bbmaj9
  for (let t = g2s(19680); t < g2s(19790); t += 0.25) tick(t, 0.02, 0.3, Math.round(t * 100)); // do the math
  bell(g2s(19790), 100, 0.008, 0.6); // 2 %
  pluck(g2s(19834), 76, 0.004, 0.7, 4); // the thread lands
  // "that's why the star has to be so bright"
  riser(g2s(19930), g2s(20046), 0.06, 97);
  pad(g2s(19960), g2s(20100), [41, 53, 60, 65, 69, 72, 77], 0.022, 0.5, 0.6);
  stab(g2s(20046), [41, 53, 60, 65, 69, 72, 77], 0.022, 7, 1.4);
  brass(g2s(19990), g2s(20090), [41, 48, 53, 57, 60], 0.014);
  choir(g2s(20040), g2s(20110), [69, 72, 77, 81], 0.012);
  // "most of it is lost before it ever touches silicon"
  pad(g2s(20100), g2s(20310), [26, 38, 50, 57, 62, 65], 0.022, 0.6, 0.8); // D minor, low
  [[20110, 62], [20150, 60], [20190, 58], [20230, 57]].forEach(([g, n]) => brass(g2s(g), g2s(g) + 0.6, [n - 12], 0.01));
  bell(g2s(20246), 98, 0.01, 0.5); // silicon

  // ── S34 · the mask ──
  riser(g2s(20270), g2s(20320), 0.04, 99);
  pad(g2s(20314), g2s(20500), [45, 57, 64, 67, 71, 76], 0.02, 0.3, 0.6); // Am9 glass
  for (let k = 0; k < 7; k++) bell(g2s(20330) + k * 0.07, [88, 91, 93, 95, 96, 98, 100][k], 0.008, -0.6 + k * 0.2);
  bell(g2s(20396), 93, 0.016, 0); // a mirror
  stab(g2s(20498), [33, 45], 0.03, 3, 0.5); // can't shine through: muted thud
  boom(g2s(20498), 0.06, 101, 1.0);
  pad(g2s(20540), g2s(20740), [41, 53, 57, 60, 64, 69], 0.02, 0.4, 0.6); // Fmaj7
  // the chip pattern: a 7-note ostinato, one note per line, panning with the beam
  const motif = [69, 72, 76, 74, 72, 76, 79];
  for (let k = 0, t = g2s(20581); t < g2s(21000); t += 0.125, k++) {
    const pan = t < g2s(20750) ? -0.5 : Math.min(0.8, -0.5 + (t - g2s(20750)) * 0.33);
    pluck(t, motif[k % 7], 0.009, pan, 8);
  }
  pad(g2s(20740), g2s(21010), [36, 48, 55, 60, 64, 67], 0.02, 0.4, 0.6); // C "toward the wafer"
  bell(g2s(20932), 91, 0.012, 0.6); // design
  // "But a perfect beam…": thin to one note
  pure(g2s(21018), g2s(21175), 76, 0.016);
  pad(g2s(21018), g2s(21170), [40, 52, 59, 64], 0.012, 0.3, 0.3);
  // "wrong place": a dissonant cluster + boom
  stab(g2s(21178), [46, 47, 48, 58, 59, 60], 0.022, 6, 1.6);
  boom(g2s(21178), 0.12, 103, 2.4);
  for (let t = g2s(21200); t < DUR - 0.2; t += 0.25) tick(t, 0.012, t % 0.5 < 0.25 ? -0.3 : 0.3, Math.round(t * 100) + 7);
  pad(g2s(21195), DUR - 1.0, [24, 36, 43], 0.014, 0.4, 1.0); // low C, rings into Part 10

  const master = (t) => Math.min(1, (DUR - t) / 2.0);
  for (let i = 0; i < N; i++) { const m = master(i / SR); L[i] *= m; R[i] *= m; }
  writeWav("music-p9.wav", [L, R]);
}

music();
