// Composes the original audio for Ask AI (video 4) Part 7, the rest of the video, entirely in code:
//   public/ask-ai/audio/music-p7.wav   (stereo, 48 kHz), t = 0 at global frame 15770 (262.83 s), 204 s long
// A suite in sections that follow the picture: polite brightness for finishing school, a chapter boom and a long
// falling run to "banana", rattling dice, a stepping pulse that races into 650 trips, a sweet chord that turns sour
// for the invented book, suspense on "most people assumed", lydian wonder for the microscope with a bell for the
// rabbit and the habit, three rising stones for Dallas → Texas → Austin, two voices that meet for the two paths,
// a long swell into "understanding", and a warm outro motif under the end screen.
// Deterministic: seeded PRNG, so every run writes identical files.
// Usage: node scripts/compose-ask-ai-audio-p7.mjs
import { SR, mulberry32, midi, biquad, run, sweep, writeWav, setOut } from "./audio-lib.mjs";
import fs from "node:fs";

fs.mkdirSync("public/ask-ai/audio", { recursive: true });
setOut("public/ask-ai/audio");
const START = 15770;
const f2s = (f) => (f - START) / 60; // global frame → seconds into this cue

function music() {
  const DUR = 204, N = Math.round(DUR * SR);
  const L = new Float32Array(N), R = new Float32Array(N);
  const add = (i, v, pan = 0) => { if (i >= 0 && i < N) { L[i] += v * 0.5 * (1 - pan); R[i] += v * 0.5 * (1 + pan); } };
  const BEAT = 60 / 100;

  const pad = (t0, t1, notes, amp, attack = 1.4, release = 2) => {
    for (let v = 0; v < notes.length; v++) {
      const f0 = midi(notes[v]);
      const pan = ((v % 3) - 1) * 0.5;
      for (let i = Math.max(0, Math.floor(t0 * SR)); i < Math.min(N, (t1 + release) * SR); i++) {
        const t = i / SR - t0;
        const env = Math.min(1, t / attack) * Math.min(1, Math.max(0, (t1 + release - t0 - t) / release));
        let s = 0;
        for (let h = 1; h <= 4; h++) {
          const det = 1 + (h % 2 ? 0.0017 : -0.0012);
          s += (Math.sin(2 * Math.PI * f0 * h * det * t + v) + Math.sin(2 * Math.PI * (f0 * h) / det * t)) / (h * h * 1.6);
        }
        add(i, s * env * amp * (0.85 + 0.15 * Math.sin(2 * Math.PI * 0.17 * (i / SR) + v)), pan);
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
  const boom = (t0, amp) => {
    const r = mulberry32(5), lp = biquad("lp", 180, 0.8);
    for (let i = Math.max(0, Math.floor(t0 * SR)); i < Math.min(N, (t0 + 3) * SR); i++) {
      const t = i / SR - t0;
      const f = 48 * Math.exp(-t * 0.6) + 30;
      add(i, (Math.sin(2 * Math.PI * f * t) * 0.9 + run(lp, r() * 2 - 1) * 0.5) * Math.exp(-t * 1.5) * Math.min(1, t * 200) * amp, 0);
    }
  };
  // soft mechanical tick (closed hat / machine clack), for the factory groove
  const tick = (t0, amp, pan, seed) => {
    const r = mulberry32(seed), hp = biquad("hp", 5200, 0.9);
    for (let i = Math.max(0, Math.floor(t0 * SR)); i < Math.min(N, (t0 + 0.08) * SR); i++) {
      const t = i / SR - t0;
      add(i, run(hp, r() * 2 - 1) * Math.exp(-t * 70) * amp, pan);
    }
  };
  const knock = (t0, amp) => {
    for (let i = Math.max(0, Math.floor(t0 * SR)); i < Math.min(N, (t0 + 0.3) * SR); i++) {
      const t = i / SR - t0;
      add(i, Math.sin(2 * Math.PI * (90 * Math.exp(-t * 18) + 48) * t) * Math.exp(-t * 14) * Math.min(1, t * 800) * amp, 0);
    }
  };
  const riser = (t0, t1, amp, seed = 9) => {
    const r = mulberry32(seed), bp = sweep("bp", 2, (t) => 300 + 2800 * Math.pow(t / (t1 - t0), 2));
    for (let i = Math.max(0, Math.floor(t0 * SR)); i < Math.min(N, t1 * SR); i++) {
      const t = i / SR - t0, k = t / (t1 - t0);
      add(i, (bp(r() * 2 - 1, i) * 0.6 + Math.sin(2 * Math.PI * (260 + 520 * k) * t) * 0.08) * k * k * amp, Math.sin(t * 3) * 0.3);
    }
  };
  const motif = (t0, base, amp, step = BEAT / 2) => [0, 7, 9, 14].forEach((d, i) => pluck(t0 + i * step, base + d, amp, 0.25 * (i - 1.5), 4));

  const Amaj9 = [33, 45, 52, 56, 59, 64];
  const Csm9 = [37, 49, 52, 56, 59, 63];
  const Dlyd = [38, 50, 57, 61, 64, 68];
  const Emaj9 = [40, 52, 56, 59, 63, 66];
  const Fsm = [42, 54, 57, 61, 64];
  const Gsm = [44, 56, 59, 63, 66];
  const Glyd = [43, 55, 59, 62, 66, 69];
  const Bsus = [35, 47, 52, 54, 59, 64];
  const Ebm = [39, 51, 54, 58, 63];
  const F = (f) => f2s(f);
  const pulse = (a, b, notes, amp, step = BEAT / 2) => { for (let t = F(a), k = 0; t < F(b); t += step, k++) pluck(t, notes[k % notes.length], amp, k % 2 ? 0.4 : -0.4, 5); };
  const roots = [];
  const sec = (a, b, chord, amp = 0.03, att = 0.5, rel = 1.4) => { pad(F(a), F(b), chord, amp, att, rel); roots.push([a, chord[0]]); };

  // finishing school: bright, polite
  sec(15770, 16340, Amaj9, 0.03, 0.3);
  pulse(15800, 16330, [57, 64, 61, 64], 0.016);
  [[15916, 50], [15921, 49], [15926, 47]].forEach(([f, n]) => pluck(F(f), n, 0.04, -0.4, 5)); // low paddles
  [[15931, 73], [15936, 71], [15941, 73]].forEach(([f, n]) => pluck(F(f), n, 0.04, 0.4, 5)); // high paddles
  for (let i = 0; i < 9; i++) pluck(F(16081) + i * 0.06, 64 + [0, 2, 4, 5, 7, 9, 11, 12, 14][i], 0.02, -0.5 + i * 0.12, 7); // slider
  bell(F(16130), 81, 0.04, 0.3);
  knock(F(16245), 0.1);
  // her: fancy autocomplete?
  sec(16340, 16600, Csm9, 0.024, 0.3);
  pluck(F(16462), 64, 0.035, 0.3, 4);
  // next word: chapter, flood, the podium, the long drop to banana
  sec(16600, 17950, Dlyd, 0.032, 0.6);
  bell(F(16692), 76, 0.04, 0);
  boom(F(16762), 0.2);
  bell(F(16764), 81, 0.045, 0);
  for (let t = F(17074), k = 0; t < F(17340); t += BEAT / 4, k++) tick(t, 0.025, k % 2 ? 0.5 : -0.5, 300 + k);
  bell(F(17300), 86, 0.035, 0.3);
  pluck(F(17471), 74, 0.06, 0, 3.5); bell(F(17473), 86, 0.03, 0);
  pluck(F(17617), 71, 0.05, 0.3, 4);
  pluck(F(17712), 69, 0.045, -0.3, 4);
  for (let i = 0; i < 22; i++) pluck(F(17795) + i * 0.045, 81 - i * 1.2, 0.014, 0.6 - i * 0.05, 9); // the long drop
  pluck(F(17902), 40, 0.06, 0, 2.5); pluck(F(17908), 41, 0.04, 0, 3); // banana: a silly low wobble
  // dice: uncertain, rattling
  sec(17950, 18520, Fsm, 0.028, 0.3);
  bell(F(18157), 78, 0.035, -0.2);
  { const r = mulberry32(17); for (let i = 0; i < 18; i++) tick(F(18240) + i * 0.035 + r() * 0.02, 0.05 * (1 - i / 22), r() * 2 - 1, 500 + i); }
  knock(F(18308), 0.14);
  pluck(F(18310), 69, 0.05, 0.3, 4);
  pluck(F(18456), 64, 0.04, -0.5, 4); pluck(F(18478), 68, 0.04, 0.5, 4);
  // the loop: a step per trip, then a racing arpeggio into 650
  sec(18520, 20040, Emaj9, 0.032, 0.4);
  pulse(18530, 19620, [52, 59, 64, 59], 0.016);
  pluck(F(18650), 64, 0.05, 0.4, 4); pluck(F(19046), 66, 0.05, 0.4, 4);
  for (let i = 0; i < 14; i++) bell(F(18850) + i * 0.08, 76 + [0, 4, 7, 11][i % 4], 0.012, -0.6 + i * 0.09);
  for (let i = 0; i < 8; i++) pluck(F(19154) + i * 0.05, 76 - i * 2, 0.018, 0.6 - i * 0.15, 7); // looks back
  bell(F(19553), 83, 0.035, 0);
  { let t = F(19640), k = 0, stp = 0.2; while (t < F(19985)) { pluck(t, Emaj9[1 + (k % 5)] + (k % 10 > 4 ? 12 : 0), 0.02, k % 2 ? 0.5 : -0.5, 12); stp = Math.max(0.04, stp * 0.9); t += stp; k++; } }
  riser(F(19860), F(19996), 0.06, 41);
  boom(F(19996), 0.16); bell(F(19998), 83, 0.045, 0);
  // her: make things up?
  sec(20040, 20230, Csm9, 0.024, 0.2);
  pluck(F(20147), 61, 0.035, 0.3, 4);
  // invented: the "too sweet" chord turns sour
  sec(20230, 20620, Gsm, 0.026, 0.4);
  pluck(F(20350), 68, 0.04, -0.3, 4); pluck(F(20470), 63, 0.04, 0.3, 4);
  pluck(F(20574), 68, 0.04, 0.3, 4); bell(F(20576), 80, 0.035, 0);
  pluck(F(20652), 62, 0.05, 0.3, 3);
  sec(20620, 20990, Ebm, 0.026, 0.2);
  for (let i = 0; i < 5; i++) bell(F(20775) + i * 0.07, 82 + i, 0.02, -0.4 + i * 0.2);
  boom(F(20860), 0.18);
  // recap → "most people assumed": suspended
  sec(20990, 21300, Emaj9, 0.03, 0.3);
  for (let i = 0; i < 6; i++) pluck(F(20990) + i * 0.1, 64 + [0, 2, 4, 7, 9, 11][i], 0.03, -0.6 + i * 0.24, 5);
  knock(F(21220), 0.14);
  sec(21300, 21450, Bsus, 0.03, 0.2);
  bell(F(21383), 83, 0.04, 0.3);
  // the microscope: wonder
  boom(F(21500), 0.18);
  sec(21450, 22580, Glyd, 0.032, 0.8);
  for (let i = 0; i < 6; i++) knock(F(21584 + i * 7), 0.07);
  bell(F(21731), 79, 0.05, 0); bell(F(21745), 86, 0.035, 0.3);
  { const r = mulberry32(23); for (let i = 0; i < 24; i++) bell(F(21900) + i * 0.12, 74 + Math.floor(r() * 14), 0.012, r() * 2 - 1); }
  for (let i = 0; i < 9; i++) pluck(F(22240) + i * 0.2, [64, 66, 68, 66, 64, 66, 68, 71, 69][i], 0.025, 0, 6);
  sec(22580, 23000, Dlyd, 0.032, 0.2);
  bell(F(22589), 81, 0.06, 0); bell(F(22600), 88, 0.04, 0.3); boom(F(22589), 0.14);
  for (let i = 0; i < 6; i++) pluck(F(22870) + i * 0.13, [69, 71, 73, 74, 76, 81][i], 0.03, 0.3, 6);
  knock(F(23056), 0.16);
  sec(23000, 23300, Amaj9, 0.03, 0.2);
  bell(F(23230), 76, 0.05, -0.3); bell(F(23240), 83, 0.035, 0);
  // Dallas → Texas → Austin: three rising stepping stones
  sec(23300, 23900, Emaj9, 0.028, 0.4);
  pluck(F(23496), 64, 0.05, -0.5, 4); pluck(F(23611), 68, 0.05, 0, 4); pluck(F(23726), 71, 0.055, 0.5, 4);
  bell(F(23843), 83, 0.04, 0);
  // two paths: two voices that meet
  sec(23900, 24440, Csm9, 0.028, 0.4);
  for (let i = 0; i < 8; i++) { pluck(F(24020) + i * 0.3, [61, 64, 66, 68][i % 4], 0.018, -0.5, 4); pluck(F(24020) + i * 0.3 + 0.15, [73, 71, 69, 68][i % 4], 0.018, 0.5, 6); }
  boom(F(24400), 0.14); bell(F(24402), 80, 0.05, 0);
  sec(24440, 24900, Amaj9, 0.026, 0.3);
  for (let i = 0; i < 10; i++) tick(F(24612) + i * 0.12, 0.03, 0.4, 700 + i); // chalk
  knock(F(24840), 0.16); pluck(F(24845), 52, 0.05, 0, 3);
  // her: doesn't know
  sec(24900, 25110, Bsus, 0.024, 0.2);
  // neither do you: neurons sparkle, rule books thud
  sec(25110, 25650, Glyd, 0.03, 0.4);
  { const r = mulberry32(31); for (let i = 0; i < 40; i++) bell(F(25290) + i * 0.06, 76 + Math.floor(r() * 16), 0.01, r() * 2 - 1); }
  pluck(F(25445), 74, 0.04, 0.3, 4); pluck(F(25520), 69, 0.04, 0.3, 4);
  sec(25650, 25910, Fsm, 0.028, 0.2);
  [25742, 25792, 25841].forEach((f) => { knock(F(f), 0.12); pluck(F(f), 54, 0.04, 0, 4); });
  // understanding: the long swell, then wide and quiet
  sec(25910, 26700, Dlyd, 0.03, 0.6);
  pulse(25930, 26700, [50, 57, 62, 57], 0.016);
  riser(F(26450), F(26635), 0.07, 61);
  boom(F(26635), 0.22); bell(F(26637), 76, 0.055, 0); bell(F(26650), 83, 0.04, 0.3); bell(F(26662), 88, 0.03, -0.3);
  sec(26700, 27010, Emaj9, 0.034, 0.3, 2);
  for (let i = 0; i < 8; i++) bell(F(26800) + i * 0.25, [76, 80, 83, 88, 83, 80, 76, 71][i], 0.02, -0.6 + i * 0.17);
  // the machine, the end screen: purple chord and an outro motif to the end
  sec(27010, 27460, Gsm, 0.03, 0.3);
  boom(F(27216), 0.16); bell(F(27305), 79, 0.045, 0);
  sec(27460, (DUR + START / 60) * 60, Emaj9, 0.034, 0.4, 3);
  for (let t = F(27470), k = 0; t < DUR - 2; t += BEAT / 2, k++) pluck(t, [52, 59, 64, 66, 64, 59][k % 6] + 12, 0.02, k % 2 ? 0.4 : -0.4, 4);
  bell(F(27536), 83, 0.05, 0);

  roots.sort((a, b) => a[0] - b[0]);
  const rootAt = (t) => { let n = 40; for (const [f, r] of roots) if (t >= F(f)) n = r; return n; };
  for (let i = 0; i < N; i++) { const t = i / SR; add(i, Math.sin(2 * Math.PI * midi(rootAt(t) - 12) * t) * 0.022, 0); }
  const master = (t) => Math.min(1, (DUR - t) / 4);
  for (let i = 0; i < N; i++) { const m = master(i / SR); L[i] *= m; R[i] *= m; }
  writeWav("music-p7.wav", [L, R]);
}

music();
