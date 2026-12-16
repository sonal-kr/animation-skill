// Original audio for Mars Air Part 2 (global frames 2529–5197), all synthesised.  node scripts/compose-mars-air-audio-p2.mjs
//   music-p2.wav: t = 0 at global frame 2529.  Themes: LEDGER (cool walking bass, coin plucks), CINDER (one low note that never moves), HOME (open rising fourths).
import { SR, mulberry32, biquad, run, sweep, sfx, setOut } from "./audio-lib.mjs";
import { studio } from "./mars-kit.mjs";
setOut("public/mars-air/audio");
const g = (f) => (f - 2529) / 60, M = studio(47);
const { pad, pluck, box, bass, taiko, hat, snap, clock, boom, riser, choir, gliss, brass } = M;

// Juniper's chord lets go as we leave the room (Part 1's last harmony)
pad(-1, g(2556), [41, 53, 60, 64, 67], 0.013, { att: 0.1, rel: 1.2, bright: 800 }); riser(g(2533), g(2572), 0.06, 12);
// ── LEDGER: 108 bpm, A minor, dry and confident ──
const B = 60 / 108, l0 = g(2573), walk = [33, 33, 36, 38, 40, 38, 36, 31], end1 = g(3206);
taiko(l0, 0.2); brass(l0, [45, 52, 57, 60], 0.02, 0.35);
for (let k = 0; l0 + k * B < end1; k++) {
  const t = l0 + k * B, w = walk[Math.floor(k / 1) % 8]; bass(t, w, 0.085, B * 0.5); if (k % 4 === 3) bass(t + B * 0.67, w + 2, 0.05, B * 0.2);
  if (k % 2) snap(t, 0.16); else taiko(t, 0.07, 78); hat(t + B * 0.5, 0.03, 0.25); hat(t + B * 0.75, 0.014, -0.25);
  if (k % 4 === 0) [57, 60, 64, 67].forEach((n, i) => pluck(t + B * 0.5 + i * 0.012, n + (k % 8 ? 0 : -2) + 0, 0.013, 0.3 - i * 0.2, 7));
  if (k % 8 === 5) [81, 88].forEach((n, i) => box(t + i * 0.07, n, 0.018, 0.4));
}
for (let k = 0; k < 4; k++) { const t = l0 + k * 8 * B; if (t < end1) pad(t, Math.min(end1, t + 8 * B) - 0.2, [[45, 52, 55, 60], [41, 48, 55, 60], [38, 50, 53, 60], [40, 50, 56, 59]][k % 4], 0.008, { att: 0.2, rel: 0.5, bright: 900 }); }
for (let i = 0; i < 9; i++) pluck(g(2717 + i * 7), [69, 72, 76, 79, 81, 84, 86, 88, 91][i], 0.026, -0.6 + i * 0.15, 8); // staff cards
[81, 88, 93].forEach((n, i) => box(g(2856) + i * 0.06, n, 0.045, 0.2 + i * 0.2)); // the price
brass(g(2983), [45, 51, 57], 0.018, 0.3); [[3128, 0], [3149, 1], [3169, 2]].forEach(([f, i]) => { taiko(g(f), 0.2); brass(g(f), [33, 45, [52, 53, 57][i]], 0.022, 0.2); });
// diary: the clock keeps counting, one thin chord
pad(g(3214), g(3560), [33, 45, 52, 59, 60], 0.011, { att: 0.7, rel: 0.6, bright: 620 }); for (let k = 0, t = g(3222); t < g(3566); k++, t += B) { clock(t, 0.028, k % 2); if (k % 4 === 0) bass(t, 33, 0.045, 0.5); }
[[3365, 76], [3421, 72], [3446, 69], [3533, 76], [3571, 81]].forEach(([f, n], i) => box(g(f), n, 0.034, i % 2 ? 0.25 : -0.25));
// the coin falls out of his key
gliss(g(3600), g(3692), 93, 45, 0.028, 1.5); riser(g(3618), g(3692), 0.08, 31);
// ── CINDER: C sharp, immovable ──
boom(g(3695), 0.34); taiko(g(3695), 0.3, 48);
pad(g(3640), g(4290), [25, 37, 44], 0.022, { att: 1.2, rel: 0.8, bright: 420 }); pad(g(3720), g(4290), [49, 52, 56], 0.007, { att: 2, rel: 0.8, bright: 700 });
for (let t = g(3727), k = 0; t < g(4290); t += 60 / 72, k++) { taiko(t, 0.13, 46); taiko(t + 0.2, 0.07, 46); }
[3790, 3798, 3823, 3839, 3859, 3875, 3888, 3900].forEach((f, i) => { brass(g(f), [25, 37, 49 + [0, 3, 2, 0, 3, 2, 0, -1][i]], i === 7 ? 0.034 : 0.02, i === 7 ? 0.9 : 0.16); if (i === 7) { boom(g(f), 0.2); choir(g(f), g(3960), [49, 56, 61], 0.008); } });
// four good things, a major sixth each, each one broken
[[3957, 64], [3963, 68], [3969, 71], [3975, 76]].forEach(([f, n]) => box(g(f), n, 0.034, 0.1)); [[4047, 64], [4101, 68], [4141, 71], [4182, 76]].forEach(([f, n], i) => { box(g(f) - 0.14, n + 12, 0.04, -0.4 + i * 0.27); taiko(g(f), 0.16, 90); gliss(g(f), g(f) + 0.7, n + 12, n - 9, 0.02, 0.7); });
brass(g(4229), [25, 37, 44, 49], 0.04, 0.8); boom(g(4229), 0.26); riser(g(4262), g(4350), 0.16, 44);
// ── night: the countdown over three colonies, E minor ──
boom(g(4350), 0.24); choir(g(4350), g(4620), [52, 59, 64, 71], 0.011); pad(g(4350), g(4640), [40, 52, 59, 62, 67], 0.013, { att: 0.25, rel: 1.2, bright: 1200 });
for (let t = g(4362), k = 0; t < g(4404); t += 0.07, k++) clock(t, 0.03 + k * 0.003, k % 2); boom(g(4406), 0.3); taiko(g(4406), 0.34); brass(g(4406), [28, 40, 47, 52], 0.034, 0.9);
for (let t = g(4440), k = 0; t < g(4620); t += 60 / 96, k++) { clock(t, 0.04, k % 2); taiko(t, 0.06, 50); }
[[4554, 71], [4580, 74], [4604, 78], [4618, 77]].forEach(([f, n], i) => pluck(g(f), n, 0.036, -0.5 + i * 0.33, 3));
// ── the ship: HOME, D major, rising fourths ──
pad(g(4650), g(4960), [38, 50, 57, 62, 66], 0.014, { att: 1, rel: 1.4, bright: 1500 }); choir(g(4690), g(4950), [57, 62, 66, 69], 0.01);
[[4691, 62], [4716, 67], [4740, 72], [4764, 74]].forEach(([f, n], i) => { pluck(g(f), n, 0.04, -0.3 + i * 0.2, 3); pluck(g(f), n + 12, 0.02, 0.3 - i * 0.2, 3); }); boom(g(4764), 0.3); taiko(g(4764), 0.26);
[[4807, 74], [4816, 78], [4831, 81], [4874, 86], [4908, 85]].forEach(([f, n], i) => box(g(f), n, 0.042, i % 2 ? 0.3 : -0.3));
for (let k = 0, t = g(4790); t < g(4960); k++, t += 0.31) pluck(t, [50, 57, 62, 66, 69, 66, 62, 57][k % 8] + 12, 0.014, k % 2 ? 0.45 : -0.45, 5);
// choose: a voice for each, then an open question
pad(g(4966), g(5210), [43, 50, 57, 59, 64], 0.013, { att: 0.8, rel: 2.4, bright: 1000 });
[77, 81, 84].forEach((n, i) => box(g(4982) + i * 0.12, n, 0.042, -0.6)); brass(g(5019), [37, 44, 49], 0.02, 0.4); taiko(g(5019), 0.14, 46); [69, 76, 81].forEach((n, i) => pluck(g(5048) + i * 0.08, n, 0.04, 0.6, 5)); bass(g(5048), 33, 0.07, 0.4);
[[5081, 71], [5103, 74], [5134, 78], [5160, 81]].forEach(([f, n], i) => box(g(f), n, 0.036, -0.3 + i * 0.2));
M.finish("music-p2.wav", 0.28, 1.6);

// crashing sideways through bedrock
sfx("sfx-rockwall.wav", 1.3, (o, N) => { const r = mulberry32(51), lp = sweep("lp", 0.9, (t) => 300 + 2300 * Math.exp(-(((t - 0.45) / 0.22) ** 2))), hp = biquad("hp", 900, 0.8); for (let i = 0; i < N; i++) { const t = i / SR, n = r() * 2 - 1; o[i] = lp(n, i) * Math.exp(-(((t - 0.48) / 0.3) ** 2)) * 1.3 + (r() < 0.004 ? run(hp, n) * 2 : 0) * Math.exp(-(((t - 0.5) / 0.22) ** 2)) + Math.sin(2 * Math.PI * 44 * t) * Math.exp(-(((t - 0.45) / 0.2) ** 2)) * 0.8; } });
// office murmur: typing clusters over a room tone
sfx("sfx-office.wav", 6, (o, N) => { const r = mulberry32(52), bp = biquad("bp", 2700, 1.6), lp = biquad("lp", 320, 0.8); let nx = 0, t0 = -1, a = 0; for (let i = 0; i < N; i++) { const t = i / SR; if (t >= nx) { t0 = t; a = 0.4 + r() * 0.6; nx = t + (r() < 0.14 ? 0.25 : 0.045 + r() * 0.07); } const u = t - t0, n = r() * 2 - 1; o[i] = (run(bp, n) * Math.exp(-u * 160) * a + run(lp, n) * 0.18) * Math.min(1, t * 2) * Math.min(1, (6 - t) * 1.5); } });
// coin: ring of a flick, and the hiss of it burning
sfx("sfx-coinflip.wav", 0.9, (o, N) => { for (let i = 0; i < N; i++) { const t = i / SR; o[i] = [3120, 4870, 7430].reduce((s, f, j) => s + Math.sin(2 * Math.PI * f * t) * Math.exp(-t * (6 + j * 4)) / (j + 1), 0) * (0.65 + 0.35 * Math.sin(2 * Math.PI * 23 * t)) * 0.5; } });
sfx("sfx-coinburn.wav", 1.4, (o, N) => { const r = mulberry32(54), hp = biquad("hp", 3200, 0.8), lp = biquad("lp", 420, 0.9); for (let i = 0; i < N; i++) { const t = i / SR, n = r() * 2 - 1; o[i] = run(lp, n) * Math.exp(-t * 14) * 1.6 + run(hp, n) * Math.exp(-t * 3.4) * 0.5 * (r() < 0.5 ? 1 : 0.4) + Math.sin(2 * Math.PI * (60 - 14 * t) * t) * Math.exp(-t * 6) * 0.9; } });
// rubber stamp on heavy paper
sfx("sfx-kept.wav", 0.5, (o, N) => { const r = mulberry32(55), lp = biquad("lp", 1300, 0.9); for (let i = 0; i < N; i++) { const t = i / SR; o[i] = run(lp, r() * 2 - 1) * Math.exp(-t * 42) * 1.3 + Math.sin(2 * Math.PI * (84 * t + 0.6 * (1 - Math.exp(-t * 40)))) * Math.exp(-t * 18); } });
// a word of solid glass bursting
sfx("sfx-burstword.wav", 1.8, (o, N) => { const r = mulberry32(56), hp = biquad("hp", 2100, 0.7), lp = biquad("lp", 300, 0.9); const pings = Array.from({ length: 34 }, () => [r() ** 1.8 * 1.1, 1700 + r() * 5200, 0.1 + r() * 0.35]); for (let i = 0; i < N; i++) { const t = i / SR, n = r() * 2 - 1; let x = run(hp, n) * Math.exp(-t * 16) * 1.1 + run(lp, n) * Math.exp(-t * 11) * 1.4; for (const [a, f, k] of pings) if (t > a && t < a + 0.35) x += Math.sin(2 * Math.PI * f * (t - a)) * Math.exp(-(t - a) * 22) * k; o[i] = x; } });
// reactor bed
sfx("sfx-reactor.wav", 11, (o, N) => { const r = mulberry32(57), lp = biquad("lp", 170, 1.1), bp = biquad("bp", 640, 1.4); for (let i = 0; i < N; i++) { const t = i / SR, n = r() * 2 - 1, e = Math.min(1, t / 0.8) * Math.min(1, (11 - t) / 1.2); o[i] = (run(lp, n) * 1.6 + Math.sin(2 * Math.PI * 41 * t) * 0.4 * (1 + 0.4 * Math.sin(2 * Math.PI * 0.7 * t)) + run(bp, n) * 0.14 * (1 + Math.sin(2 * Math.PI * 1.3 * t))) * e; } });
// rocket: descent, then the cut-off and settling dust
sfx("sfx-landing.wav", 4.2, (o, N) => { const r = mulberry32(58), lp = sweep("lp", 0.9, (t) => (t < 2.1 ? 240 + 900 * (t / 2.1) ** 2 : 1100 * Math.exp(-(t - 2.1) * 3) + 120)), bp = biquad("bp", 2400, 0.8); for (let i = 0; i < N; i++) { const t = i / SR, n = r() * 2 - 1, e = t < 2.1 ? (t / 2.1) ** 1.6 : Math.exp(-(t - 2.1) * 2.6); o[i] = (lp(n, i) * 1.5 * (0.85 + 0.15 * Math.sin(2 * Math.PI * 27 * t)) + run(bp, n) * 0.16) * e + (t > 2.08 ? Math.sin(2 * Math.PI * 38 * (t - 2.08)) * Math.exp(-(t - 2.08) * 5) * 1.1 : 0); } });
// hatch: pressure release, ramp down
sfx("sfx-hatch.wav", 1.6, (o, N) => { const r = mulberry32(59), hp = biquad("hp", 2600, 0.7), lp = biquad("lp", 900, 0.9); for (let i = 0; i < N; i++) { const t = i / SR, n = r() * 2 - 1; o[i] = run(hp, n) * Math.exp(-t * 5) * 0.7 + Math.sin(2 * Math.PI * (110 + 60 * t) * t) * 0.2 * Math.sin(Math.PI * Math.min(1, t / 0.9)) + (t > 0.62 ? run(lp, n) * Math.exp(-(t - 0.62) * 30) * 1.2 + Math.sin(2 * Math.PI * 72 * (t - 0.62)) * Math.exp(-(t - 0.62) * 12) : 0); } });
void choir;
