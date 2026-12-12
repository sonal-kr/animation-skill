// Composes the original audio for Only One Part 10, entirely in code (no samples, no licensing):
//   public/only-one/audio/music-p10.wav   t = 0 at global frame 21245 (354.08 s)
//     S35 Part 9's low C and its quiet ticking carry on; "isn't sitting still": a plucked C-dorian ostinato starts,
//         panning left/right with the stages; a mirrored second voice joins on "race"; "perfect sync": an Eb maj9 locks
//         in with a bell
//     S36 each layer that lands adds one note to a growing stacked chord (Ab maj9); "a couple of nanometers": thin
//         high bells; "a handful of atoms": eight tiny glass notes, one per atom counted
//     S37 the time-lapse hour: the ostinato speeds up over a riser; "200 wafers": F major arrival with brass;
//         "hundreds of chips": a sparkling bell cascade as the dies light up
//     S38 the stage: a kick on every stroke start, a tight stab on every stop; the fighter jet: a brass swell;
//         "stop dead": one big hit; "without shaking": the percussion drops to one pure, perfectly still tone
//     S39 its own floor: a warm Db maj7; the truck: low rumble pulses and a dissonant cluster on "ruin the print";
//         her question: a suspended chord and a rising flute question that never resolves, leading into Part 11
// Deterministic: seeded PRNG, so every run writes identical files.
// Usage: node scripts/compose-only-one-audio-p10.mjs
import { SR, mulberry32, midi, biquad, run, sweep, writeWav, sfx, setOut } from "./audio-lib.mjs";

setOut("public/only-one/audio");
const T0 = 21245;
const g2s = (g) => (g - T0) / 60;

function music() {
  const DUR = 42.4, N = Math.round(DUR * SR);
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


  // ── S35 · Part 9's low C + ticking carry on; the race; the lock ──
  pad(0, g2s(21420), [24, 36, 43], 0.014, 0.05, 1.0);
  for (let t = 0; t < g2s(21600); t += 0.25) tick(t, 0.012, t % 0.5 < 0.25 ? -0.3 : 0.3, Math.round(t * 100) + 11);
  pad(g2s(21340), g2s(21600), [36, 48, 55, 58, 62, 67], 0.018, 0.8, 0.6); // Cm9
  const scanT0 = g2s(21338), per = 56 / 60;
  const ost = [60, 67, 63, 67, 62, 67, 63, 70];
  for (let k = 0, t = scanT0; t < g2s(21625); t += per / 8, k++) {
    const ph = ((t - scanT0) / per) * 2 * Math.PI;
    const pan = (2 / Math.PI) * Math.asin(0.985 * Math.sin(ph)) * 0.7;
    const amp = 0.006 + 0.006 * Math.min(1, Math.max(0, (t - g2s(21414)) / 0.6));
    pluck(t, ost[k % 8], amp, pan, 9);
    if (t > g2s(21476)) pluck(t, ost[(k + 4) % 8] - 12, amp * 0.7, -pan, 9); // the second voice, mirrored
  }
  for (let k = 0; k < 6; k++) kick(g2s(21476) + k * per, 0.035);
  // "perfect sync": both voices land on one note, Eb maj9 locks
  bell(g2s(21595), 87, 0.016, 0);
  stab(g2s(21595), [39, 51, 58, 62, 65, 70], 0.012, 5, 1.2);
  pad(g2s(21595), g2s(21700), [39, 51, 58, 62, 65, 70], 0.02, 0.15, 0.6);
  riser(g2s(21580), g2s(21614), 0.04, 111);

  // ── S36 · layers stack into a chord; nanometers; atoms ──
  const layerG = [21639, 21661, 21680, 21702, 21714];
  const stackN = [44, 51, 56, 60, 63];
  layerG.forEach((g, k) => {
    pluck(g2s(g), stackN[k] + 12, 0.014, -0.4 + k * 0.2, 4);
    kick(g2s(g), 0.03);
    pad(g2s(g), g2s(21860), [stackN[k]], 0.012, 0.05, 0.8);
  });
  pad(g2s(21660), g2s(21860), [32, 44], 0.016, 0.4, 0.8); // Ab root
  [21766, 21793, 21810].forEach((g, k) => bell(g2s(g), 96 + k * 3, 0.006, 0.5)); // a couple of nanometers
  // a handful of atoms: eight tiny glass notes
  pad(g2s(21850), g2s(21970), [37, 49, 56, 60, 65], 0.016, 0.5, 0.6); // Db maj
  riser(g2s(21835), g2s(21880), 0.03, 113);
  [92, 94, 96, 97, 99, 101, 103, 104].forEach((n, k) => bell(g2s(21883 + k * 5), n, 0.006, -0.6 + k * 0.17));
  bell(g2s(21929), 85, 0.012, 0);
  riser(g2s(21935), g2s(21970), 0.05, 115);

  // ── S37 · the time-lapse hour; 200; hundreds of chips ──
  pad(g2s(21966), g2s(22170), [29, 41, 48, 53, 57, 60], 0.016, 0.4, 0.5); // F
  {
    // ostinato accelerating with the wafers
    let t = g2s(21982), k = 0;
    while (t < g2s(22160)) {
      const kk = (t - g2s(21982)) / (g2s(22160) - g2s(21982));
      pluck(t, [65, 72, 69, 72, 67, 72, 69, 74][k % 8] + Math.floor(kk * 2) * 2, 0.006 + 0.004 * kk, Math.sin(k) * 0.5, 9);
      t += 0.22 - 0.16 * kk;
      k++;
    }
  }
  riser(g2s(22060), g2s(22160), 0.05, 117);
  stab(g2s(22161), [41, 53, 60, 65, 69, 72, 77], 0.018, 7, 1.4); // 200
  brass(g2s(22120), g2s(22200), [41, 48, 53, 57, 60], 0.012);
  pad(g2s(22180), g2s(22330), [34, 46, 53, 58, 62, 65, 69], 0.018, 0.4, 0.6); // Bb maj9
  // hundreds of chips: a bell cascade
  for (let k = 0; k < 28; k++) bell(g2s(22245) + k * 0.05, [84, 86, 88, 91, 93, 96, 98][k % 7] + (k > 13 ? 2 : 0), 0.004 + 0.002 * Math.sin(k), -0.8 + (k % 9) * 0.2);
  riser(g2s(22290), g2s(22324), 0.04, 119);

  // ── S38 · strokes, the jet, stop dead, stillness ──
  const strokesG = [[22478, 22516], [22534, 22582], [22610, 22658], [22672, 22704], [22712, 22744], [22752, 22784]];
  for (let s = 22792; s < 22960; s += 34) strokesG.push([s, s + 30]);
  pad(g2s(22320), g2s(22470), [26, 38, 45, 50, 53], 0.016, 0.5, 0.5); // D minor, waiting
  for (let t = g2s(22340); t < g2s(22470); t += 0.25) tick(t, 0.01, 0.2, Math.round(t * 100) + 23);
  strokesG.forEach(([s, e], k) => {
    if (s > 22776 + 10) return; // after "without shaking" the percussion drops away
    kick(g2s(s), 0.05);
    if (e !== 22658) stab(g2s(e), [38, 50, 57], 0.014, 5, 0.25);
  });
  pad(g2s(22478), g2s(22600), [26, 38, 45, 50, 53, 57], 0.018, 0.2, 0.3);
  brass(g2s(22520), g2s(22605), [38, 45, 50, 57], 0.014); // the jet's swell
  riser(g2s(22560), g2s(22612), 0.05, 121);
  // stop dead: silence, then one hit
  stab(g2s(22658), [26, 38, 45, 50, 57, 62], 0.03, 7, 0.9);
  boom(g2s(22658), 0.1, 123, 1.8);
  pad(g2s(22680), g2s(22780), [31, 43, 50, 55, 58], 0.016, 0.1, 0.4); // G minor drive
  // without shaking: one pure, perfectly still tone
  pure(g2s(22786), g2s(22950), 79, 0.014);
  pad(g2s(22786), g2s(22950), [36, 48, 55, 59, 64], 0.016, 0.8, 0.6); // C maj7, calm
  bell(g2s(22902), 91, 0.01, 0.3);

  // ── S39 · its own floor, the truck, her question ──
  riser(g2s(22920), g2s(22950), 0.04, 125);
  pad(g2s(22950), g2s(23240), [37, 49, 56, 60, 63, 68], 0.018, 0.6, 0.6); // Db maj7
  bell(g2s(23070), 89, 0.012, -0.3); // own floor
  bell(g2s(23144), 92, 0.01, 0.3); // isolated
  // the truck: rumbling pulses, then a cluster on "ruin the print"
  for (let k = 0; k < 9; k++) boom(g2s(23256) + k * 0.24, 0.04 + 0.015 * Math.sin(k * 1.7), 127 + k, 0.7);
  pad(g2s(23240), g2s(23400), [25, 37, 44, 49], 0.016, 0.3, 0.5);
  stab(g2s(23345), [37, 38, 44, 49, 50], 0.018, 6, 1.4);
  // her question: a suspended chord, a rising flute that does not resolve
  pad(g2s(23410), DUR - 0.6, [31, 43, 50, 55, 60, 62], 0.018, 1.0, 1.2); // Gsus4(add9)
  choir(g2s(23440), DUR - 0.8, [67, 72, 74], 0.006);
  flute(g2s(23514), 0.3, 74, 0.008, -0.2, 31); // lasers
  flute(g2s(23569), 0.25, 76, 0.008, 0, 33); // tin
  flute(g2s(23596), 0.35, 79, 0.008, 0.2, 35); // mirrors
  flute(g2s(23653), 0.5, 81, 0.009, 0, 37); // why
  flute(g2s(23729), 0.9, 83, 0.01, 0, 39); // one? (hangs on the 2nd above)
  bell(g2s(23729), 86, 0.008, 0.4);

  const master = (t) => Math.min(1, (DUR - t) / 2.0);
  for (let i = 0; i < N; i++) { const m = master(i / SR); L[i] *= m; R[i] *= m; }
  writeWav("music-p10.wav", [L, R]);
}

music();
