// Original audio for Mars Air Part 4 (global frames 7728–10758), all synthesised.  node scripts/compose-mars-air-audio-p4.mjs
import { mulberry32, biquad, run, sweep, sfx, setOut, SR } from "./audio-lib.mjs";
import { studio } from "./mars-kit.mjs";
setOut("public/mars-air/audio");
const g = (f) => (f - 7728) / 60, M = studio(53);
const { pad, pluck, box, bass, taiko, hat, snap, clock, boom, riser, choir, gliss, brass } = M;

// ── one roll for everyone: D minor, coiled ──
pad(-1, g(7740), [38, 50, 57], 0.01, { att: 0.1, rel: 0.8, bright: 800 }); pad(g(7736), g(7900), [38, 45, 53, 56], 0.013, { att: 0.3, rel: 0.2, bright: 700 });
brass(g(7749), [38, 45], 0.024, 0.3); brass(g(7782), [39, 46], 0.024, 0.3); for (let k = 0, t = g(7800); t < g(7902); k++, t += 0.16 - k * 0.0035) { clock(t, 0.03 + k * 0.002, k % 2); taiko(t, 0.03 + k * 0.004, 100); } riser(g(7830), g(7906), 0.07, 91);
boom(g(7906), 0.19); taiko(g(7906), 0.2, 44); brass(g(7906), [26, 38, 45, 50, 53], 0.022, 1.2); pad(g(7910), g(8050), [26, 38, 45, 53], 0.015, { att: 0.2, rel: 0.8, bright: 600 });
// ── people: the HUMAN theme, warm upright pulse in G, a little unsure ──
pad(g(8060), g(8410), [43, 50, 55, 59, 62], 0.011, { att: 0.6, rel: 0.8, bright: 1200 }); box(g(8082), 74, 0.04, 0.3); box(g(8092), 79, 0.04, 0.5); gliss(g(8172), g(8204), 76, 52, 0.03, 0.8);
{ const B = 60 / 100, t0 = g(8226); for (let k = 0; t0 + k * B < g(8440); k++) { const t = t0 + k * B; bass(t, [43, 43, 40, 38][Math.floor(k / 2) % 4], 0.07, B * 0.5); pluck(t + B / 2, [59, 62, 64, 62][k % 4], 0.026, 0.4, 6); pluck(t, [67, 71, 69, 66][k % 4], 0.03, -0.3, 5); if (k % 2) snap(t, 0.09); } }
for (let i = 0; i < 7; i++) pluck(g(8222 + i * 5), [55, 59, 62, 67, 71, 74, 79][i], 0.026, -0.6 + i * 0.2, 7); [67, 71, 74].forEach((n, i) => box(g(8306) + i * 0.08, n + 12, 0.04, i * 0.3));
// ── into the planet ──
riser(g(8440), g(8568), 0.08, 93); gliss(g(8500), g(8620), 88, 40, 0.02, 1.6); boom(g(8574), 0.15);
// ── the real thing: open, curious, a documentary hush (A lydian) ──
pad(g(8580), g(8970), [45, 52, 57, 61, 63], 0.013, { att: 0.8, rel: 1, bright: 1200 }); [[8600, 76], [8636, 73], [8672, 69], [8714, 81]].forEach(([f, n], i) => box(g(f), n, 0.036, i % 2 ? 0.3 : -0.3));
for (let k = 0, t = g(8640); t < g(8960); k++, t += 0.3) pluck(t, [57, 64, 69, 64, 61, 68, 73, 68][k % 8], 0.018, k % 2 ? 0.4 : -0.4, 6); [69, 73, 76, 81].forEach((n, i) => box(g(8826) + i * 0.07, n, 0.044, -0.3 + i * 0.2)); brass(g(8904), [45, 52], 0.014, 0.2);
for (let i = 0; i < 16; i++) box(g(8971 + i * 4.6), [69, 71, 73, 76, 78, 81, 83, 85][i % 8] + (i > 7 ? 12 : 0), 0.026, -0.5 + i * 0.065); taiko(g(9053), 0.16); [81, 85, 88].forEach((n, i) => box(g(9055) + i * 0.05, n, 0.05, 0.2)); pad(g(8970), g(9220), [45, 52, 57, 61], 0.01, { att: 0.5, rel: 0.6, bright: 900 });
// ── small dog: pizzicato, trotting ──
{ const B = 60 / 132, t0 = g(9228), mel = [69, 73, 76, 73, 78, 76, 73, 71]; for (let k = 0; t0 + (k * B) / 2 < g(9366); k++) { const t = t0 + (k * B) / 2; pluck(t, mel[k % 8], 0.045, k % 2 ? 0.3 : -0.3, 9); if (k % 4 === 0) pluck(t, 45, 0.06, 0, 7); if (k % 4 === 2) pluck(t, 52, 0.045, 0, 7); } }
// ── 2,900: the pattern multiplies ──
riser(g(9396), g(9512), 0.07, 95); { const B = 60 / 126; let k = 0; for (let t = g(9400); t < g(9700); t += B / 4, k++) { const u = Math.min(1, (t - g(9400)) / 2.2); pluck(t, [57, 64, 69, 73, 76, 81, 76, 73][k % 8] + (k % 16 > 7 ? 12 : 0), 0.01 + 0.018 * u, k % 2 ? 0.6 : -0.6, 10); if (k % 4 === 0) { taiko(t, 0.05 + 0.07 * u, 70); bass(t, [33, 33, 38, 40][Math.floor(k / 16) % 4], 0.05 * u + 0.02, B * 0.5); } if (k % 4 === 2) hat(t, 0.02 + 0.02 * u, 0.2); } }
boom(g(9514), 0.18); brass(g(9514), [33, 45, 52, 57, 61], 0.022, 1.1); choir(g(9514), g(9700), [57, 61, 64, 69], 0.012);
// ── the sky show: three tests in E ──
riser(g(9706), g(9852), 0.1, 97); pad(g(9716), g(9950), [40, 52, 56, 59, 64, 68], 0.013, { att: 1.2, rel: 0.8, bright: 1600 }); choir(g(9760), g(9950), [64, 68, 71, 76], 0.011); [76, 80, 83].forEach((n, i) => { box(g(9851) + i * 0.16, n, 0.055, -0.5 + i * 0.5); taiko(g(9851) + i * 0.16, 0.14, 90); });
const test = (f, chord, notes) => { boom(g(f), 0.2); taiko(g(f), 0.2); brass(g(f), [chord[0], chord[1], chord[2]], 0.02, 0.5); notes.forEach((n, i) => box(g(f) + i * 0.09, n, 0.042, -0.5 + i * 0.3)); };
test(9944, [40, 47, 52], [76, 80, 83, 88]); pad(g(9944), g(10236), [40, 52, 59, 64, 68], 0.012, { att: 0.3, rel: 0.5, bright: 1400 }); test(10238, [37, 44, 49], [73, 76, 80, 85]); pad(g(10238), g(10474), [37, 49, 56, 61, 64], 0.012, { att: 0.3, rel: 0.5, bright: 1300 }); test(10478, [33, 45, 52], [69, 73, 76, 81]); pad(g(10478), g(10640), [33, 45, 52, 57, 61], 0.012, { att: 0.3, rel: 0.4, bright: 1500 });
{ const B = 60 / 92; let k = 0; for (let t = g(9950); t < g(10640); t += B / 2, k++) { pluck(t, [64, 71, 76, 71, 68, 75, 80, 75][k % 8], 0.016, k % 2 ? 0.5 : -0.5, 5); if (k % 2 === 0) taiko(t, 0.04, 64); } } for (let t = g(10238), k = 0; t < g(10440); t += 60 / 66, k++) { taiko(t, 0.12, 46); taiko(t + 0.22, 0.08, 46); } // a heartbeat under LIVES
pad(g(10636), g(10758), [35, 47, 54, 57, 61], 0.013, { att: 0.3, rel: 2.2, bright: 1000 }); [[10640, 78], [10678, 81], [10716, 85]].forEach(([f, n], i) => box(g(f), n, 0.05, -0.3 + i * 0.3));
M.finish("music-p4.wav", 0.3, 2.2);

// one strike, three planets
sfx("sfx-strike.wav", 2.4, (o, N) => { const r = mulberry32(101), hp = biquad("hp", 1600, 0.7), lp = biquad("lp", 260, 0.9); for (let i = 0; i < N; i++) { const t = i / SR, n = r() * 2 - 1; o[i] = run(hp, n) * Math.exp(-t * 9) * (0.6 + 0.4 * Math.sign(Math.sin(2 * Math.PI * 47 * t + 3 * Math.sin(90 * t)))) * 0.9 + run(lp, n) * Math.exp(-t * 1.9) * 2 + Math.sin(2 * Math.PI * (33 * t + 2.8 * (1 - Math.exp(-t * 10)))) * Math.exp(-t * 2) * 1.2; } });
// hologram flickering out
sfx("sfx-glitch.wav", 0.9, (o, N) => { const r = mulberry32(102); let v = 0, f = 900; for (let i = 0; i < N; i++) { const t = i / SR; if (i % 900 === 0) { v = r() > 0.35 ? 1 : 0; f = 300 + r() * 2200; } o[i] = v * (Math.sign(Math.sin(2 * Math.PI * f * t)) * 0.25 + (r() * 2 - 1) * 0.2) * (1 - t / 0.9); } });
// a puff of oxygen
sfx("sfx-puffo2.wav", 0.28, (o, N) => { const r = mulberry32(103), bp = biquad("bp", 1500, 1.6); for (let i = 0; i < N; i++) { const t = i / SR; o[i] = run(bp, r() * 2 - 1) * Math.exp(-t * 22) * Math.min(1, t * 200) * 1.3 + Math.sin(2 * Math.PI * (520 + 900 * t) * t) * Math.exp(-t * 26) * 0.4; } });
// rover servo + wheels settling
sfx("sfx-rover.wav", 2.2, (o, N) => { const r = mulberry32(104), bp = biquad("bp", 700, 2); let ph = 0; for (let i = 0; i < N; i++) { const t = i / SR, a = t < 1.1 ? Math.sin(Math.PI * t / 1.1) : t > 1.3 && t < 1.9 ? Math.sin(Math.PI * (t - 1.3) / 0.6) : 0; ph += (2 * Math.PI * (230 + 120 * a)) / SR; o[i] = (Math.sin(ph) * 0.3 + Math.sin(3 * ph) * 0.12 + run(bp, r() * 2 - 1) * 0.4) * a; } });
// two small, synthetic dog yips
sfx("sfx-yip.wav", 0.6, (o, N) => { let ph = 0; for (let i = 0; i < N; i++) { const t = i / SR, u = t < 0.14 ? t / 0.14 : t > 0.24 && t < 0.4 ? (t - 0.24) / 0.16 : -1; if (u < 0) continue; const f = 520 + 520 * Math.sin(Math.PI * Math.min(1, u * 1.25)); ph += (2 * Math.PI * f) / SR; let x = 0; for (let h = 1; h <= 7; h++) x += Math.sin(ph * h) * [1, 0.8, 0.55, 0.4, 0.2, 0.12, 0.08][h - 1]; o[i] = x * Math.sin(Math.PI * u) ** 0.7 * 0.4; } });
// soft panting
sfx("sfx-pant.wav", 1.9, (o, N) => { const r = mulberry32(106), a = biquad("bp", 1900, 1.2), b = biquad("bp", 1150, 1.2); for (let i = 0; i < N; i++) { const t = i / SR, p = (t * 3.1) % 1, n = r() * 2 - 1, e = Math.min(1, t * 4) * Math.min(1, (1.9 - t) * 3); o[i] = ((p < 0.45 ? run(a, n) * Math.sin((Math.PI * p) / 0.45) : 0) + (p > 0.5 ? run(b, n) * Math.sin((Math.PI * (p - 0.5)) / 0.5) * 0.8 : 0)) * e; } });
// thousands of small boxes landing, sweeping outward
sfx("sfx-field.wav", 3.6, (o, N) => { const r = mulberry32(107), hp = biquad("hp", 900, 0.8), hits = Array.from({ length: 420 }, () => [0.15 + 2.9 * r() ** 0.75, 260 + r() * 900, r()]); const ev = hits.sort((x, y) => x[0] - y[0]); let j = 0; const act = []; for (let i = 0; i < N; i++) { const t = i / SR; while (j < ev.length && ev[j][0] <= t) act.push(ev[j++]); while (act.length && t - act[0][0] > 0.12) act.shift(); let x = 0; for (const [a, f, k] of act) x += Math.sin(2 * Math.PI * f * (t - a)) * Math.exp(-(t - a) * 60) * (0.3 + k * 0.5); o[i] = x * 0.6 + run(hp, r() * 2 - 1) * 0.05 * Math.sin(Math.PI * Math.min(1, t / 3.4)); } });
// the swarm taking off / re-forming: a flock of tiny rotors
const flock = (name, dur) => sfx(name, dur, (o, N) => { const r = mulberry32(108), bp = sweep("bp", 1.1, (t) => 500 + 1700 * Math.sin((Math.PI * Math.min(t, dur)) / dur)), fs = Array.from({ length: 9 }, () => 150 + r() * 210); for (let i = 0; i < N; i++) { const t = i / SR, e = Math.sin((Math.PI * t) / dur) ** 1.2; let x = 0; fs.forEach((f, j) => (x += Math.sin(2 * Math.PI * f * (1 + 0.25 * Math.sin((Math.PI * t) / dur)) * t + j) * 0.09)); o[i] = (bp(r() * 2 - 1, i) * 0.9 + x) * e; } }); flock("sfx-flock.wav", 2.4); flock("sfx-flockshort.wav", 1.15);
