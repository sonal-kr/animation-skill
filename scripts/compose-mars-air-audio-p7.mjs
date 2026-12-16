// Original audio for Mars Air Part 7 (global frames 16640–19152).  node scripts/compose-mars-air-audio-p7.mjs
import { mulberry32, biquad, run, sfx, setOut, SR } from "./audio-lib.mjs";
import { studio } from "./mars-kit.mjs";
setOut("public/mars-air/audio");
const g = (f) => (f - 16640) / 60, M = studio(44);
const { pad, pluck, box, bass, taiko, hat, snap, clock, boom, riser, choir, gliss, brass } = M;
// ── the diary: music box, few notes, an unresolved last one ──
pad(-1, g(16700), [41, 53, 57, 60, 65], 0.014, { att: 0.1, rel: 1.2, bright: 1300 });
const J = 60 / 72, mel = [81, 79, 77, 72, 74, 77, 76], ch = [[41, 53, 57, 60, 64], [38, 50, 57, 60, 65], [46, 53, 58, 62, 65], [43, 50, 58, 62, 67]];
for (let i = 0, t = g(16700); t < g(17004); i++, t += J) { const c = ch[Math.floor(i / 2) % 4]; box(t, mel[i % 7], 0.04, i % 2 ? 0.3 : -0.3); if (i % 2 === 0) { bass(t, c[0], 0.04, J); pad(t, t + 2 * J - 0.1, c, 0.011, { att: 0.4, rel: 0.6, bright: 1000 }); } }
[65, 67, 71].forEach((n, i) => box(g(17009) + i * 0.16, n + 12, 0.045, i * 0.3 - 0.3));
// ── the question goes up, TURN 2 ──
riser(g(17020), g(17072), 0.07, 151); choir(g(17040), g(17134), [59, 65, 71], 0.016); pad(g(17040), g(17134), [35, 47, 53, 59], 0.014, { att: 0.3, rel: 0.2, bright: 900 }); clock(g(17084), 0.05, 0); clock(g(17100), 0.05, 1); clock(g(17116), 0.05, 0); riser(g(17108), g(17136), 0.08, 152); boom(g(17138), 0.3); brass(g(17138), [38, 45, 50, 57], 0.034, 0.9); taiko(g(17138), 0.3, 44); [62, 69, 74, 81].forEach((n, i) => pluck(g(17140) + i * 0.07, n + 12, 0.04, i * 0.4 - 0.6, 3)); riser(g(17174), g(17210), 0.05, 153);
// ── LEDGER: swing with a till in it, D, 116 bpm ──
const B = 60 / 116, wf = [50, 57, 62, 66], led = (a, b, amp = 1) => { const t0 = g(a); for (let i = 0; t0 + (i * B) / 2 < g(b); i++) { const t = t0 + (i * B) / 2 + (i % 2 ? B * 0.08 : 0), bar = Math.floor(i / 8) % 4, r = [38, 43, 36, 45][bar]; if (i % 2 === 0) bass(t, r + [0, 7, 12, 7][(i / 2) % 4], 0.07 * amp, B * 0.6); pluck(t, r + [24, 28, 31, 36, 33, 31, 28, 35][i % 8], 0.032 * amp, i % 2 ? 0.45 : -0.45, 7); hat(t, (i % 2 ? 0.032 : 0.02) * amp, 0.3); if (i % 4 === 2) snap(t, 0.13 * amp); if (i % 8 === 0) taiko(t, 0.07 * amp, 62); } };
led(17212, 17768); pad(g(17362), g(17464), [50, 54, 57, 64], 0.012, { att: 0.2, rel: 0.5, bright: 1600 }); gliss(g(17366), g(17406), 62, 86, 0.028, 0.8); box(g(17407), 90, 0.045, 0.4);
[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].forEach((i) => pluck(g(17600) + i * 0.115, [62, 64, 66, 69, 71, 74, 76, 78, 81, 83, 86, 90][i], 0.03, -0.6 + i * 0.1, 8)); brass(g(17626), [50, 57, 62, 66], 0.03, 0.5); boom(g(17626), 0.14);
const tense = (a, b, amp = 1) => { pad(g(a), g(b), [26, 38, 39], 0.014 * amp, { att: 0.4, rel: 0.12, bright: 480 }); for (let t = g(a), k = 0; t < g(b) - 0.05; k++) { const u = (t - g(a)) / (g(b) - g(a)); clock(t, 0.034 * amp, k % 2); if (k % 4 === 0) taiko(t, (0.05 + 0.05 * u) * amp, 100); t += 0.085 + u * u * 0.2; } };
tense(17780, 17908); brass(g(17916), [38, 50, 57, 62, 66], 0.036, 0.6); boom(g(17916), 0.2); [74, 78, 81, 86, 90].forEach((n, i) => pluck(g(17920) + i * 0.06, n, 0.045, i * 0.3 - 0.6, 4)); led(17956, 18058, 1.05);
// but: the band stops, twenty-six ticks stretch away
brass(g(18066), [38, 44, 50], 0.022, 0.5); pad(g(18070), g(18250), [26, 38, 45, 50], 0.014, { att: 0.5, rel: 0.4, bright: 500 }); for (let i = 0; i < 26; i++) box(g(18066 + i * 3.3), 86 - i * 0.9, 0.018, -0.8 + i * 0.064); boom(g(18168), 0.22); box(g(18190), 62, 0.05, 0.5); box(g(18206), 57, 0.04, 0.5);
// ── CINDER: C sharp minor machine, 132 bpm, exact ──
const X = 60 / 132, cin = (a, b, amp = 1) => { const t0 = g(a); for (let i = 0; t0 + (i * X) / 4 < g(b); i++) { const t = t0 + (i * X) / 4; if (i % 4 === 0) taiko(t, 0.14 * amp, 46); if (i % 2 === 0) bass(t, [25, 25, 28, 24][Math.floor(i / 16) % 4], 0.065 * amp, X * 0.35); pluck(t, [49, 56, 61, 64, 61, 56, 52, 56][i % 8] + (Math.floor(i / 16) % 4 === 3 ? -1 : 0), 0.02 * amp, i % 2 ? 0.5 : -0.5, 14); if (i % 4 === 2) hat(t, 0.03 * amp, -0.2); if (i % 8 === 4) snap(t, 0.12 * amp); } };
pad(g(18236), g(18740), [25, 37, 44, 49, 52], 0.015, { att: 0.5, rel: 0.4, bright: 560 }); cin(18272, 18396); for (let i = 0; i < 5; i++) { box(g(18326 + i * 8), 73 + [0, 3, 7, 10, 12][i], 0.034, -0.6 + i * 0.3); }
for (let t = g(18398), k = 0; t < g(18500); k++, t += 0.42) { taiko(t, 0.12, 40); taiko(t + 0.13, 0.07, 40); box(t, 80, 0.02, 0.2); } cin(18500, 18700); boom(g(18544), 0.2); brass(g(18544), [25, 37, 44], 0.026, 0.35); for (let i = 0; i < 9; i++) pluck(g(18600 + i * 5), 80 - i * 2, 0.026, -0.4 + i * 0.1, 9);
tense(18716, 18838); brass(g(18848), [37, 49, 56, 61, 64], 0.036, 0.7); boom(g(18848), 0.24); gliss(g(18852), g(18900), 49, 73, 0.03, 0.8); cin(18880, 18990, 1.05);
// a thousand people, breathing together: cold and beautiful
choir(g(18990), g(19170), [49, 56, 61, 64], 0.018); pad(g(18990), g(19170), [25, 37, 44, 49], 0.018, { att: 0.5, rel: 1, bright: 700 }); taiko(g(18992), 0.16, 40); boom(g(19060), 0.26); brass(g(19060), [25, 37, 44, 52], 0.034, 1); for (let t = g(19004), k = 0; t < g(19160); k++, t += 0.45) clock(t, 0.034, k % 2);
M.finish("music-p7.wav", 0.28, 2);

// thousands of small boxes rushing into place
sfx("sfx-swarm-rise.wav", 1.6, (o, N) => { const r = mulberry32(161), bp = biquad("bp", 1500, 0.8), ev = Array.from({ length: 90 }, () => [0.2 + r() * 1.1, 900 + r() * 3600, r() * 0.35]); for (let i = 0; i < N; i++) { const t = i / SR, e = Math.sin(Math.PI * Math.min(1, t / 1.5)) ** 2; let x = run(bp, r() * 2 - 1) * e * 1.2; for (const [a, f, k] of ev) if (t > a && t < a + 0.08) x += Math.sin(2 * Math.PI * f * (t - a)) * Math.exp(-(t - a) * 70) * k; o[i] = x; } });
// drill in ice
sfx("sfx-icedrill.wav", 2.4, (o, N) => { const r = mulberry32(162), hp = biquad("hp", 2600, 0.8), lp = biquad("lp", 420, 1.2); for (let i = 0; i < N; i++) { const t = i / SR, e = Math.min(1, t * 5) * Math.min(1, (2.4 - t) * 3), cr = 0.5 + 0.5 * Math.sin(2 * Math.PI * 11 * t); o[i] = ((2 * ((t * 92) % 1) - 1) * 0.25 + run(lp, r() * 2 - 1) * 1.4 + run(hp, r() * 2 - 1) * 0.3 * cr * cr) * e; } });
// 400 crates landing in a run
sfx("sfx-crates.wav", 1.8, (o, N) => { const r = mulberry32(163), ev = Array.from({ length: 70 }, (_, i) => [0.05 + (i / 70) * 1.5 + r() * 0.01, 260 + i * 9 + r() * 60, 0.4 + r() * 0.3]); for (let i = 0; i < N; i++) { const t = i / SR; let x = 0; for (const [a, f, k] of ev) if (t > a && t < a + 0.12) { const w = t - a; x += (Math.sin(2 * Math.PI * f * w) + 0.4 * Math.sin(2 * Math.PI * f * 2.7 * w)) * Math.exp(-w * 55) * k; } o[i] = x; } });
// wristband closing: latch, then a chirp
sfx("sfx-band.wav", 0.4, (o, N) => { const r = mulberry32(164), bp = biquad("bp", 3000, 1); for (let i = 0; i < N; i++) { const t = i / SR; o[i] = run(bp, r() * 2 - 1) * Math.exp(-t * 160) * 3 + Math.sin(2 * Math.PI * 190 * t) * Math.exp(-t * 60) * 0.8 + (t > 0.12 ? Math.sin(2 * Math.PI * (t > 0.17 ? 1760 : 1318) * t) * Math.exp(-(t - 0.12) * 18) * 0.4 : 0); } });
// steel gate
sfx("sfx-gate.wav", 1.5, (o, N) => { const r = mulberry32(165), lp = biquad("lp", 700, 0.9); for (let i = 0; i < N; i++) { const t = i / SR, w = t - 0.2; let x = t < 0.2 ? run(lp, r() * 2 - 1) * 0.6 + (2 * ((t * 60) % 1) - 1) * 0.15 : 0; if (w > 0) { x += run(lp, r() * 2 - 1) * Math.exp(-w * 18) * 2; for (const [f, d, k] of [[61, 7, 1], [148, 6, 0.6], [397, 7, 0.4], [911, 9, 0.22], [1490, 12, 0.15]]) x += Math.sin(2 * Math.PI * f * w) * Math.exp(-w * d) * k; } o[i] = x; } });
// a thousand breaths, in and out, in step
sfx("sfx-thousand.wav", 3.2, (o, N) => { const r = mulberry32(166), a = biquad("bp", 620, 0.7), b = biquad("bp", 1500, 0.7); for (let i = 0; i < N; i++) { const t = i / SR, u = (t % 1.55) / 1.55, n = r() * 2 - 1, inn = u < 0.42 ? Math.sin((u / 0.42) * Math.PI) : 0, out = u > 0.46 ? Math.sin(((u - 0.46) / 0.54) * Math.PI) : 0; o[i] = (run(b, n) * inn * 1.0 + run(a, n) * out * 1.6) * Math.min(1, t * 4) * Math.min(1, (3.2 - t) * 2.5); } });
// a deal closing: drawer, bell
sfx("sfx-cash.wav", 1.1, (o, N) => { const r = mulberry32(167), bp = biquad("bp", 2100, 0.9); for (let i = 0; i < N; i++) { const t = i / SR, w = t - 0.14; let x = run(bp, r() * 2 - 1) * (Math.exp(-t * 60) + (w > 0 ? Math.exp(-w * 40) * 0.8 : 0)) * 1.8; if (w > 0) for (const [f, d, k] of [[2093, 6, 0.6], [2637, 7, 0.45], [4186, 10, 0.25], [5274, 14, 0.12]]) x += Math.sin(2 * Math.PI * f * w) * Math.exp(-w * d) * k; o[i] = x; } });
