// Original audio for Mars Air Part 17 (global frames 42026–44866).  node scripts/compose-mars-air-audio-p17.mjs
import { mulberry32, biquad, run, sfx, setOut, SR } from "./audio-lib.mjs";
import { studio } from "./mars-kit.mjs";
setOut("public/mars-air/audio");
const g = (f) => (f - 42026) / 60, M = studio(49);
const { pad, pluck, box, bass, taiko, hat, snap, clock, boom, riser, choir, gliss, brass } = M;
// ── the twelve: Part 8's tiptoe, slower, behind glass ──
pad(-1, g(42420), [25, 37, 44, 49], 0.014, { att: 0.1, rel: 0.5, bright: 480 }); for (let t = g(42080), k = 0; t < g(42400); k++, t += 60 / 108 / 2) { pluck(t, [49, 52, 56, 55, 49, 52, 57, 56][k % 8], 0.026, k % 2 ? 0.5 : -0.5, 12); if (k % 4 === 0) bass(t, [25, 25, 28, 24][Math.floor(k / 8) % 4], 0.05, 0.18); } for (let i = 0; i < 6; i++) box(g(42340) + i * 0.16, [85, 85, 92, 85, 85, 92][i], 0.018, 0.4);
const tense = (a, b, amp = 1) => { pad(g(a), g(b), [26, 38, 39], 0.014 * amp, { att: 0.2, rel: 0.12, bright: 480 }); for (let t = g(a), k = 0; t < g(b) - 0.05; k++) { const u = (t - g(a)) / (g(b) - g(a)); clock(t, 0.034 * amp, k % 2); if (k % 4 === 0) taiko(t, (0.05 + 0.05 * u) * amp, 100); t += 0.085 + u * u * 0.2; } };
tense(42412, 42472, 1); boom(g(42480), 0.32); brass(g(42480), [25, 31, 37, 43], 0.04, 0.9); pad(g(42490), g(42680), [25, 26, 37, 38], 0.015, { att: 0.3, rel: 0.1, bright: 540 }); for (let t = g(42600), k = 0; t < g(42672); k++, t += 0.16) taiko(t, 0.1 + k * 0.012, 70 - k * 3); riser(g(42620), g(42674), 0.11, 351);
// the door, the race: 160 bpm, nothing but legs
boom(g(42677), 0.34); brass(g(42677), [24, 30, 36, 42], 0.042, 1); { const X = 60 / 160; for (let i = 0, t = g(42716); t < g(42926); i++, t += X / 2) { bass(t, [25, 25, 37, 25, 28, 25, 37, 24][i % 8], 0.07, X * 0.3); pluck(t, [61, 64, 61, 68, 61, 65, 61, 69][i % 8], 0.026, i % 2 ? 0.6 : -0.6, 13); if (i % 2 === 0) taiko(t, 0.15, i % 8 ? 62 : 46); else hat(t, 0.034, 0.2); if (i % 8 === 4) snap(t, 0.18); } }
tense(42900, 42966, 1.3); brass(g(42974), [25, 31, 37, 43], 0.038, 0.8); boom(g(42974), 0.24); for (let i = 0; i < 6; i++) taiko(g(42985) + i * (0.2 + i * 0.05), 0.16 - i * 0.02, 48); taiko(g(43084), 0.26, 44);
// one
pad(g(43090), g(43250), [32, 39, 44, 51], 0.014, { att: 0.9, rel: 1, bright: 380 }); choir(g(43100), g(43230), [56, 59, 63], 0.013); box(g(43110), 80, 0.036, 0); box(g(43178), 75, 0.028, 0); box(g(43199), 68, 0.026, 0);
// ── the rule: Part 2's chords, then the glass goes ──
brass(g(43268), [37, 44, 49, 56], 0.032, 1.2); boom(g(43268), 0.2); pad(g(43262), g(43424), [25, 37, 44, 49, 52], 0.018, { att: 0.3, rel: 0.05, bright: 760 }); riser(g(43366), g(43422), 0.12, 352); boom(g(43424), 0.36); brass(g(43424), [24, 31, 36, 43], 0.044, 1.3); for (let i = 0; i < 22; i++) pluck(g(43426) + i * 0.05, 92 - i * 1.6, 0.026, Math.sin(i * 2) * 0.8, 7); pad(g(43440), g(43620), [25, 26, 37], 0.013, { att: 0.5, rel: 0.6, bright: 340 }); bass(g(43526), 25, 0.06, 1.2);
// the diary: the machine figure comes back one note at a time, and stays
pad(g(43614), g(44010), [25, 37, 44, 49], 0.014, { att: 0.7, rel: 0.5, bright: 560 }); [43724, 43768, 43800, 43843].forEach((f, i) => pluck(g(f), [49, 52, 56, 55][i], 0.04, -0.3 + i * 0.2, 4)); { const X = 60 / 132; for (let i = 0, t = g(43911); t < g(44010); i++, t += X / 2) { pluck(t, [49, 56, 61, 64, 61, 56, 52, 56][i % 8], 0.014 + i * 0.001, i % 2 ? 0.5 : -0.5, 13); if (i % 4 === 0) taiko(t, 0.07 + i * 0.004, 46); } } brass(g(43927), [37, 44, 49], 0.03, 0.8);
// ── every airlock: one chord per door ──
pad(g(44020), g(44280), [25, 37, 44, 49, 52], 0.015, { att: 0.3, rel: 0.2, bright: 620 }); { const X = 60 / 132; for (let i = 0, t = g(44024); t < g(44270); i++, t += X / 2) { if (i % 2 === 0) bass(t, [25, 25, 28, 24][Math.floor(i / 8) % 4], 0.07, X * 0.4); pluck(t, [49, 56, 61, 64, 61, 56, 52, 56][i % 8], 0.024, i % 2 ? 0.5 : -0.5, 13); if (i % 4 === 0) taiko(t, 0.15, 46); if (i % 8 === 4) snap(t, 0.13); } } for (let i = 0; i < 8; i++) brass(g(44060 + i * 8), [37 + i, 44 + i], 0.013, 0.16);
tense(44282, 44402, 1.1); brass(g(44412), [37, 43, 49], 0.034, 0.5); boom(g(44412), 0.2); gliss(g(44480), g(44512), 64, 44, 0.026, 0.8);
// by hand: F major, warm, a work song with no machine in it
pad(g(44556), g(44890), [41, 48, 53, 57, 60], 0.014, { att: 0.6, rel: 0.8, bright: 1200 }); { const B = 60 / 96; for (let k = 0, t = g(44600); t < g(44860); k++, t += B / 2) { if (k % 4 === 0) taiko(t, 0.12, 60); if (k % 2 === 0) bass(t, [41, 46, 38, 48][Math.floor(k / 8) % 4], 0.06, B * 0.7); box(t, [65, 69, 72, 77, 76, 72, 69, 72][k % 8] + (k % 2 ? 0 : 12), 0.022, k % 2 ? 0.35 : -0.35); } } brass(g(44808), [48, 53, 57, 60], 0.028, 0.8);
M.finish("music-p17.wav", 0.31, 1);

// twelve people and one steel door
sfx("sfx-pry.wav", 1.6, (o, N) => { const r = mulberry32(361), bp = biquad("bp", 700, 6), b2 = biquad("bp", 1700, 8), lp = biquad("lp", 400, 0.9); for (let i = 0; i < N; i++) { const t = i / SR, gr = Math.max(0, Math.sin(t * 60 + 6 * Math.sin(t * 7))) ** 6, e = Math.min(1, t * 4) * Math.min(1, (1.6 - t) * 6); o[i] = (run(bp, (r() * 2 - 1) * gr) * 6 + run(b2, (r() * 2 - 1) * gr) * 3 + run(lp, r() * 2 - 1) * 0.6) * e * (0.5 + 0.5 * t); } });
// the rule, in pieces
sfx("sfx-rulebreak.wav", 2.6, (o, N) => { const r = mulberry32(362), hp = biquad("hp", 2400, 0.8), lp = biquad("lp", 260, 0.9), ev = Array.from({ length: 46 }, () => [r() ** 1.6 * 2, 900 + r() * 5200, 0.15 + r() * 0.4]); for (let i = 0; i < N; i++) { const t = i / SR; let x = run(hp, r() * 2 - 1) * Math.exp(-t * 9) * 1.5 + run(lp, r() * 2 - 1) * Math.exp(-t * 3.4) * 4 + Math.sin(2 * Math.PI * (40 * t + 2 * (1 - Math.exp(-t * 12)))) * Math.exp(-t * 2.6) * 1.2; for (const [a, f, k] of ev) { const w = t - a; if (w > 0 && w < 0.3) x += Math.sin(2 * Math.PI * f * w) * Math.exp(-w * 26) * k; } o[i] = x; } });
// a wheel that has not been turned in years
sfx("sfx-handwheel.wav", 1.9, (o, N) => { const r = mulberry32(363), bp = biquad("bp", 950, 5), lp = biquad("lp", 900, 0.9); for (let i = 0; i < N; i++) { const t = i / SR, q = (t * 3.2) % 1, e = Math.min(1, t * 5) * Math.min(1, (1.9 - t) * 3); o[i] = (run(bp, (r() * 2 - 1) * Math.max(0, Math.sin(t * 21)) ** 4) * 3.4 + run(lp, r() * 2 - 1) * Math.exp(-q * 22) * 1.5 + Math.sin(2 * Math.PI * 310 * q * 0.31) * Math.exp(-q * 20) * 0.5) * e; } });
