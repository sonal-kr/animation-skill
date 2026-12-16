// Composes the original audio for Mars Air (video 5) Part 1, entirely in code (no samples, no licensing):
//   public/mars-air/audio/music-p1.wav  (stereo 48 kHz, t = 0 at global 0 s) and the sfx-*.wav below.
// Themes stated here and reused later: AIR (a slow breathing fifth), COUNTDOWN (clock + falling line), JUNIPER (gentle rising music-box line).
// Deterministic. Usage: node scripts/compose-mars-air-audio-p1.mjs
import fs from "node:fs";
import { SR, mulberry32, midi, biquad, run, sweep, writeWav, sfx, setOut } from "./audio-lib.mjs";
fs.mkdirSync("public/mars-air/audio", { recursive: true });
setOut("public/mars-air/audio");
const s = (f) => f / 60;

function music() {
  const DUR = 46, N = Math.round(DUR * SR), L = new Float32Array(N), R = new Float32Array(N);
  const add = (i, v, pan = 0) => { if (i >= 0 && i < N) { L[i] += v * 0.5 * (1 - pan); R[i] += v * 0.5 * (1 + pan); } };
  const each = (t0, t1, fn) => { for (let i = Math.max(0, Math.floor(t0 * SR)); i < Math.min(N, t1 * SR); i++) fn(i, i / SR - t0); };
  // warm detuned saw-ish pad through a moving low-pass
  const pad = (t0, t1, notes, amp, { att = 1.2, rel = 1.8, bright = 900 } = {}) => notes.forEach((n, v) => {
    const f0 = midi(n), pan = ((v % 3) - 1) * 0.55, lp = sweep("lp", 0.8, (t) => bright * (0.75 + 0.25 * Math.sin(t * 0.5 + v))), k0 = Math.floor(t0 * SR);
    each(t0, t1 + rel, (i, t) => {
      const e = Math.min(1, t / att) * Math.min(1, Math.max(0, (t1 + rel - t0 - t) / rel)); let x = 0;
      for (const d of [0.9965, 1.0, 1.0038]) { const ph = (f0 * d * t + v * 0.21) % 1; x += 2 * ph - 1; }
      add(i, lp(x, i - k0) * e * amp, pan);
    });
  });
  const pluck = (t0, n, amp, pan = 0, dec = 6) => { const f0 = midi(n); each(t0, t0 + 1.4, (i, t) => add(i, (Math.sin(2 * Math.PI * f0 * t) + 0.4 * Math.sin(4 * Math.PI * f0 * t) * Math.exp(-t * 6) + 0.16 * Math.sin(6 * Math.PI * f0 * t) * Math.exp(-t * 12)) * Math.exp(-t * dec) * Math.min(1, t * 500) * amp, pan)); };
  const box = (t0, n, amp, pan = 0) => { const f0 = midi(n); each(t0, t0 + 2.2, (i, t) => add(i, (Math.sin(2 * Math.PI * f0 * t) * Math.exp(-t * 2.6) + 0.4 * Math.sin(2 * Math.PI * f0 * 4.02 * t) * Math.exp(-t * 9)) * amp * Math.min(1, t * 600), pan)); };
  const bass = (t0, n, amp, len = 0.28) => { const f0 = midi(n), lp = biquad("lp", 420, 1.1); each(t0, t0 + len + 0.12, (i, t) => { const ph = (f0 * t) % 1; add(i, run(lp, (2 * ph - 1) + Math.sin(2 * Math.PI * f0 * t)) * Math.min(1, t * 300) * Math.min(1, Math.max(0, (len + 0.12 - t) / 0.12)) * amp, 0); }); };
  const taiko = (t0, amp, f = 62) => { const r = mulberry32(Math.round(t0 * 977) + 3), lp = biquad("lp", 900, 0.8); each(t0, t0 + 1.4, (i, t) => add(i, (Math.sin(2 * Math.PI * (f * t + 1.6 * (1 - Math.exp(-t * 26)))) * Math.exp(-t * 4.2) + run(lp, r() * 2 - 1) * Math.exp(-t * 34) * 0.7) * amp, 0)); };
  const hat = (t0, amp, pan) => { const r = mulberry32(Math.round(t0 * 3331) + 7), hp = biquad("hp", 7000, 0.8); each(t0, t0 + 0.07, (i, t) => add(i, run(hp, r() * 2 - 1) * Math.exp(-t * 70) * amp, pan)); };
  const clock = (t0, amp, hi) => { each(t0, t0 + 0.12, (i, t) => add(i, (Math.sin(2 * Math.PI * (hi ? 2300 : 1750) * t) + 0.5 * Math.sin(2 * Math.PI * (hi ? 4100 : 3300) * t)) * Math.exp(-t * 60) * amp, hi ? 0.35 : -0.35)); };
  const boom = (t0, amp) => { const r = mulberry32(5), lp = biquad("lp", 160, 0.8); each(t0, t0 + 3.2, (i, t) => add(i, (Math.sin(2 * Math.PI * (34 * t + 3.2 * (1 - Math.exp(-t * 7)))) * 0.95 + run(lp, r() * 2 - 1) * 0.5) * Math.exp(-t * 1.4) * Math.min(1, t * 240) * amp, 0)); };
  const riser = (t0, t1, amp, seed = 9) => { const r = mulberry32(seed), bp = sweep("bp", 2, (t) => 260 + 3600 * (t / (t1 - t0)) ** 2), k0 = Math.floor(t0 * SR); let ph = 0; each(t0, t1, (i, t) => { const k = t / (t1 - t0); ph += (2 * Math.PI * (110 + 440 * k * k)) / SR; add(i, (bp(r() * 2 - 1, i - k0) * 0.7 + Math.sin(ph) * 0.12) * k * k * amp, Math.sin(t * 4) * 0.4); }); };
  const choir = (t0, t1, notes, amp) => notes.forEach((n, v) => { const f0 = midi(n), pan = ((v % 4) - 1.5) * 0.4; each(t0, t1 + 1.6, (i, t) => { const e = Math.min(1, t / 0.7) * Math.min(1, Math.max(0, (t1 + 1.6 - t0 - t) / 1.6)), vb = 1 + 0.0035 * Math.sin(2 * Math.PI * 5 * t + v); let x = 0; for (let h = 1; h <= 6; h++) x += Math.sin(2 * Math.PI * f0 * h * vb * t + h * v) * [1, 0.7, 0.28, 0.35, 0.12, 0.08][h - 1]; add(i, x * e * amp, pan); }); });

  // ── ridge (0–5.6): three faces, a planet ── D minor, wide and proud
  pad(0, 5.4, [38, 50, 57, 62, 65], 0.02, { att: 0.5, bright: 1100 });
  boom(0.02, 0.2);
  [[14, 62], [32, 65], [50, 57]].forEach(([f, n], k) => { pluck(s(f - 4), n + 12, 0.05, (k - 1) * 0.5, 3); taiko(s(f - 4), 0.14); });
  choir(s(100), 5.2, [50, 57, 62, 69], 0.011);
  taiko(s(104), 0.24); boom(s(104), 0.12);
  for (let k = 0; k < 9; k++) pluck(s(152) + k * 0.06, [62, 65, 69, 74, 77, 81, 86, 89, 93][k], 0.018, -0.7 + k * 0.17, 5);
  [[262, 69], [280, 65], [295, 62]].forEach(([f, n]) => pluck(s(f), n, 0.04, 0, 3)); // "not enough air" falls
  riser(s(318), s(372), 0.07);

  // ── valley and numbers (6.2–18.0): clockwork at 112 bpm ──
  const B = 60 / 112, t1 = 6.15, prog = [[38, 50, 53, 57], [34, 46, 50, 53], [41, 48, 53, 57], [36, 48, 52, 55]];
  for (let k = 0, t = t1; t < 18.05; k++, t = t1 + (k * B) / 4) {
    const c = prog[Math.floor(k / 16) % 4], g = k % 16;
    if (g % 4 === 0) bass(t, c[0], 0.07, B * 0.42); if (g % 8 === 6) bass(t, c[0] + 12, 0.04, B * 0.2);
    pluck(t, c[1 + [0, 1, 2, 1][g % 4]] + 12, g % 4 ? 0.013 : 0.022, g % 2 ? 0.55 : -0.55, 10);
    if (g % 4 === 2) hat(t, 0.03, 0.2); if (g % 2) hat(t, 0.012, -0.3);
    if (g === 0) taiko(t, 0.1); if (g === 10) taiko(t, 0.06, 80);
  }
  for (let b = 0; b < 6; b++) { const t = t1 + b * 4 * B; if (t < 17.6) pad(t, Math.min(18.0, t + 4 * B) - 0.2, prog[b % 4].map((n) => n + 12), 0.011, { att: 0.25, rel: 0.5, bright: 1400 }); }
  for (let k = 0, t = 16.36; t < 18.75; k++, t += B / 2) clock(t, 0.05 + k * 0.004, k % 2);
  // counting down to zero, then silence and a heart
  for (let k = 0; k < 14; k++) pluck(18.0 + k * 0.09, 81 - k * 2, 0.026, 0.4 - k * 0.05, 8);
  boom(19.3, 0.26); pad(19.2, 20.9, [26, 38, 45, 46], 0.016, { att: 0.3, rel: 0.6, bright: 420 });
  [[19.5, 0.22], [19.72, 0.14], [20.35, 0.17], [20.6, 0.1]].forEach(([t, a]) => taiko(t, a, 46));
  riser(s(1236), s(1318), 0.13, 21);

  // ── the hall (22–28.4): AIR theme, breathing fifths in D major ──
  boom(s(1348), 0.16); choir(s(1340), s(1560), [50, 57, 62, 66, 69], 0.012); pad(s(1340), s(1560), [38, 50, 57, 61, 66], 0.014, { att: 0.5, bright: 1500 });
  [0, 1, 2, 3].forEach((i) => box(s(1486 + i * 11), [74, 78, 81, 86][i], 0.06, -0.5 + i * 0.33));
  [[1578, 38, 62], [1598, 41, 65], [1622, 34, 58]].forEach(([f, b, n], k) => { taiko(s(f), 0.22); bass(s(f), b, 0.09, 0.45); [0, 7, 12, 15].forEach((d) => pluck(s(f), n + d, 0.022, (k - 1) * 0.6, 3)); });
  riser(s(1660), s(1722), 0.05, 33);

  // ── JUNIPER (28.7–42.2): gentle, polite, F major music box ──
  const J = 60 / 84, j0 = s(1723), mel = [77, 81, 84, 82, 81, 77, 79, 76], ch = [[41, 53, 57, 60, 64], [38, 50, 57, 60, 65], [46, 53, 58, 62, 65], [36, 52, 55, 58, 64]];
  boom(j0, 0.12);
  for (let k = 0; j0 + k * J < s(2146); k++) { const t = j0 + k * J; box(t, mel[k % 8], 0.04, k % 2 ? 0.3 : -0.3); if (k % 2 === 0) bass(t, ch[Math.floor(k / 2) % 4][0], 0.045, J * 0.8); pluck(t + J / 2, ch[Math.floor(k / 2) % 4][2 + (k % 2)] + 12, 0.016, 0.4, 5); }
  [0, 1, 2, 3, 4].forEach((b) => { const t = j0 + b * 2 * J; if (t < s(2110)) pad(t, t + 2 * J - 0.15, ch[b % 4], 0.012, { att: 0.3, rel: 0.5, bright: 1200 }); });
  pad(j0 + 10 * J, s(2140), ch[2], 0.011, { att: 0.3, rel: 0.2, bright: 1000 });
  [0, 1, 2, 3, 4, 5, 6].forEach((i) => pluck(s(1898 + i * 11), [65, 67, 69, 72, 74, 77, 81][i], 0.05, -0.6 + i * 0.2, 4)); // seven votes
  [65, 69, 72, 77, 81].forEach((n, i) => pluck(s(2050) + i * 0.035, n + 12, 0.03, -0.4 + i * 0.2, 3)); // approved
  // OFF: the tune sags and dies; ON: it comes back a little lower
  { let ph = 0; each(s(2150), s(2178), (i, t) => { const k = t / s(28); ph += (2 * Math.PI * midi(77 - 30 * k * k)) / SR; add(i, Math.sin(ph) * (1 - k) * 0.07, 0); }); }
  [53, 60, 65, 69].forEach((n, i) => box(s(2198) + i * 0.07, n + 12, 0.045, -0.3 + i * 0.2));
  // diary
  pad(s(2222), s(2520), [41, 53, 60, 64, 67], 0.013, { att: 0.8, rel: 2.6, bright: 800 });
  [[2262, 72], [2300, 76], [2340, 79]].forEach(([f, n]) => box(s(f), n, 0.034, 0.2));
  [[2382, 77], [2410, 81], [2430, 84], [2452, 82], [2486, 79]].forEach(([f, n], i) => box(s(f), n, 0.036, -0.2 + i * 0.1));
  box(s(2512), 72, 0.04, 0); choir(s(2440), s(2530), [53, 60, 65], 0.006);

  // gentle hall reverb (4 combs per side) and master fade
  const wet = (x, ds) => { const o = new Float32Array(N); for (const [d, g] of ds) { const D = Math.round(d * SR), b = new Float32Array(D); let j = 0, lp = 0; for (let i = 0; i < N; i++) { const y = b[j]; lp += (y - lp) * 0.35; b[j] = x[i] + lp * g; j = (j + 1) % D; o[i] += y * 0.25; } } return o; };
  const wl = wet(L, [[0.0297, 0.8], [0.0371, 0.79], [0.0411, 0.78], [0.0437, 0.77]]), wr = wet(R, [[0.0313, 0.8], [0.0359, 0.79], [0.0423, 0.78], [0.0453, 0.77]]);
  for (let i = 0; i < N; i++) { const m = Math.min(1, (DUR - i / SR) / 3); L[i] = (L[i] + wl[i] * 0.3) * m; R[i] = (R[i] + wr[i] * 0.3) * m; }
  writeWav("music-p1.wav", [L, R]);
}
music();

// a visor waking: relay click, rising hum, bright settle
const visor = (name, base) => sfx(name, 0.9, (o, N) => { const r = mulberry32(31), hp = biquad("hp", 2500, 0.8); let ph = 0; for (let i = 0; i < N; i++) { const t = i / SR, f = base * (0.5 + 0.5 * Math.min(1, t * 5)); ph += (2 * Math.PI * f) / SR; const buzz = t < 0.2 ? (Math.sin(2 * Math.PI * 31 * t) > 0 ? 1 : 0.15) : 1; o[i] = run(hp, r() * 2 - 1) * Math.exp(-t * 120) * 0.8 + (Math.sin(ph) + 0.4 * Math.sin(2 * ph) + 0.25 * Math.sin(3.01 * ph)) * buzz * Math.min(1, t * 30) * Math.exp(-t * 4.2) * 0.5; } });
visor("sfx-visor-a.wav", 587); visor("sfx-visor-b.wav", 392); visor("sfx-visor-c.wav", 196);
// giant letters landing on the ground
sfx("sfx-slam.wav", 1.6, (o, N) => { const r = mulberry32(32), lp = sweep("lp", 0.9, (t) => 2600 * Math.exp(-t * 9) + 120); for (let i = 0; i < N; i++) { const t = i / SR; const ring = [143, 311, 468, 702].reduce((a, f, j) => a + Math.sin(2 * Math.PI * f * t) * Math.exp(-t * (5 + j * 3)) / (j + 1.4), 0); o[i] = (lp(r() * 2 - 1, i) * Math.exp(-t * 11) * 1.3 + Math.sin(2 * Math.PI * (42 * t + 1.6 * (1 - Math.exp(-t * 18)))) * Math.exp(-t * 4) + ring * 0.28) * Math.min(1, t * 1500); } });
// flyover: air rushing past
sfx("sfx-fly.wav", 3.2, (o, N) => { const r = mulberry32(33), bp = sweep("bp", 1.1, (t) => 240 + 1500 * Math.exp(-(((t - 1.1) / 0.7) ** 2))); for (let i = 0; i < N; i++) { const t = i / SR; o[i] = bp(r() * 2 - 1, i) * Math.exp(-(((t - 1.2) / 0.85) ** 2)); } });
// oxygen machine pumping (one 60-frame cycle, four times)
sfx("sfx-machines.wav", 4.0, (o, N) => { const r = mulberry32(34), bp = biquad("bp", 900, 1.4), lp = biquad("lp", 240, 0.9); for (let i = 0; i < N; i++) { const t = i / SR, p = t % 1, e = Math.min(1, t / 0.3) * Math.min(1, (4 - t) / 0.8); const n = r() * 2 - 1; o[i] = (run(lp, n) * (0.5 + Math.exp(-p * 7)) * 1.2 + run(bp, n) * Math.exp(-(((p - 0.42) / 0.14) ** 2)) * 0.8 + Math.sin(2 * Math.PI * 58 * t) * 0.25 + Math.sin(2 * Math.PI * 70 * p) * Math.exp(-p * 12) * 0.8) * e; } });
// a thousand people breathing in and out
sfx("sfx-breath.wav", 3.2, (o, N) => { const r = mulberry32(35), bi = biquad("bp", 1500, 0.9), bo = biquad("bp", 700, 0.8); for (let i = 0; i < N; i++) { const t = i / SR, n = r() * 2 - 1; const a = Math.sin(Math.PI * Math.min(1, Math.max(0, t / 1.3))) ** 1.5, b = Math.sin(Math.PI * Math.min(1, Math.max(0, (t - 1.45) / 1.7))) ** 1.2; o[i] = run(bi, n) * a * 0.8 + run(bo, n) * b; } });
// the tank emptying: gurgle sliding down
sfx("sfx-drain.wav", 2.0, (o, N) => { const r = mulberry32(36), lp = sweep("lp", 3, (t) => 900 - 360 * t); let next = 0, t0 = 0, f = 300; for (let i = 0; i < N; i++) { const t = i / SR; if (t >= next) { t0 = t; next = t + 0.035 + r() * 0.06 + t * 0.03; f = 420 - 150 * t + r() * 160; } const u = t - t0; o[i] = (lp(r() * 2 - 1, i) * 0.6 + Math.sin(2 * Math.PI * (f + 900 * u) * u) * Math.exp(-u * 45) * 0.8) * Math.min(1, t * 8) * Math.min(1, (2 - t) / 0.6); } });
// down the drain: ring after ring whipping past, opening out
sfx("sfx-tunnel.wav", 2.2, (o, N) => { const r = mulberry32(37), bp = sweep("bp", 1.2, (t) => 300 + 1500 * Math.sin(Math.min(1, t / 1.6) * Math.PI) ); for (let i = 0; i < N; i++) { const t = i / SR, rate = 6 + 34 * Math.sin(Math.min(1, t / 1.5) * Math.PI), am = 0.55 + 0.45 * Math.sin(2 * Math.PI * rate * t); o[i] = (bp(r() * 2 - 1, i) * am + Math.sin(2 * Math.PI * (70 + 60 * t) * t) * 0.3) * Math.sin(Math.PI * Math.min(1, t / 2.2)); } });
// the orb of air blooming
sfx("sfx-orb.wav", 2.4, (o, N) => { const r = mulberry32(38), bp = biquad("bp", 2200, 1.2); for (let i = 0; i < N; i++) { const t = i / SR; const gl = [440, 660, 880, 1320, 1760].reduce((a, f, j) => a + Math.sin(2 * Math.PI * f * (1 + 0.002 * j) * t) * Math.exp(-t * (1.2 + j * 0.5)) / (j + 1.5), 0); o[i] = (gl * 0.7 + run(bp, r() * 2 - 1) * Math.exp(-t * 3) * 0.4) * Math.min(1, t * 14); } });
// stage spot thunking on
sfx("sfx-spot.wav", 0.9, (o, N) => { const r = mulberry32(39), lp = biquad("lp", 1700, 0.9); for (let i = 0; i < N; i++) { const t = i / SR; o[i] = run(lp, r() * 2 - 1) * Math.exp(-t * 55) + Math.sin(2 * Math.PI * (60 * t + 0.8 * (1 - Math.exp(-t * 30)))) * Math.exp(-t * 11) + Math.sin(2 * Math.PI * 100 * t) * Math.exp(-t * 3) * 0.12; } });
// lift motor: smooth hum down, soft dock
sfx("sfx-lift.wav", 2.2, (o, N) => { const r = mulberry32(40), lp = biquad("lp", 500, 0.8); let ph = 0; for (let i = 0; i < N; i++) { const t = i / SR, sp = Math.sin(Math.PI * Math.min(1, t / 1.7)); ph += (2 * Math.PI * (70 + 90 * sp)) / SR; o[i] = (Math.sin(ph) + 0.4 * Math.sin(2 * ph) + 0.2 * Math.sin(5 * ph)) * sp * 0.4 + run(lp, r() * 2 - 1) * sp * 0.25 + (t > 1.66 ? Math.sin(2 * Math.PI * 62 * (t - 1.66)) * Math.exp(-(t - 1.66) * 12) * 0.9 : 0); } });
// big button + robot power down / up
sfx("sfx-off.wav", 1.5, (o, N) => { const r = mulberry32(41), lp = biquad("lp", 2200, 0.9); let ph = 0; for (let i = 0; i < N; i++) { const t = i / SR; ph += (2 * Math.PI * (420 * Math.exp(-t * 3.2) + 28)) / SR; o[i] = run(lp, r() * 2 - 1) * Math.exp(-t * 60) * 1.1 + (Math.sin(ph) + 0.5 * Math.sin(2 * ph) + 0.3 * Math.sin(3 * ph)) * Math.exp(-t * 2.2) * 0.45 * Math.min(1, t * 60); } });
sfx("sfx-on.wav", 1.1, (o, N) => { const r = mulberry32(42), lp = biquad("lp", 2200, 0.9); let ph = 0; for (let i = 0; i < N; i++) { const t = i / SR; ph += (2 * Math.PI * (90 + 500 * Math.min(1, t * 2.4) ** 1.6)) / SR; o[i] = run(lp, r() * 2 - 1) * Math.exp(-t * 60) + (Math.sin(ph) + 0.4 * Math.sin(2 * ph)) * Math.min(1, t * 10) * Math.exp(-Math.max(0, t - 0.4) * 6) * 0.45; } });
