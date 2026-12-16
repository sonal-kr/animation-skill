// Original audio for Mars Air Part 11 (global frames 27560–30212).  node scripts/compose-mars-air-audio-p11.mjs
import { mulberry32, biquad, run, sfx, setOut, SR } from "./audio-lib.mjs";
import { studio } from "./mars-kit.mjs";
setOut("public/mars-air/audio");
const g = (f) => (f - 27560) / 60, M = studio(46);
const { pad, pluck, box, bass, taiko, hat, snap, clock, boom, riser, choir, gliss, brass } = M;
// ── the tank: Ledger's bass line alone, losing notes ──
pad(-1, g(27830), [26, 38, 41, 45], 0.015, { att: 0.1, rel: 0.4, bright: 420 }); for (let t = g(27592), k = 0; t < g(27640); k++, t += 0.06) clock(t, 0.028, k % 2); [38, 45, 50, 45, 43, 41].forEach((n, i) => bass(g(27650) + i * 0.36, n, 0.06 - i * 0.006, 0.26)); gliss(g(27700), g(27790), 62, 38, 0.02, 0.8); boom(g(27780), 0.3); brass(g(27780), [26, 32, 38], 0.034, 0.8);
// ── five times: the till, one notch higher each flip ──
const B = 60 / 116; for (let i = 0, t = g(27846); t < g(28000); i++, t += B / 2) { bass(t, [38, 43, 36, 45][Math.floor(i / 8) % 4], 0.06, B * 0.4); hat(t, i % 2 ? 0.03 : 0.018, 0.3); if (i % 4 === 2) snap(t, 0.12); } [27836, 27899, 27913, 27927, 27954].forEach((f, i) => { brass(g(f), [50 + i * 2, 57 + i * 2, 62 + i * 2], 0.02 + i * 0.004, 0.22); taiko(g(f), 0.12 + i * 0.03, 60); });
// holding their breath
pad(g(28010), g(28146), [50, 51, 57], 0.011, { att: 0.5, rel: 0.1, bright: 700 }); for (let t = g(28020), k = 0; t < g(28140); k++, t += 0.62) { taiko(t, 0.12, 38); taiko(t + 0.16, 0.07, 38); }
const tense = (a, b, amp = 1) => { pad(g(a), g(b), [26, 38, 39], 0.014 * amp, { att: 0.4, rel: 0.12, bright: 480 }); for (let t = g(a), k = 0; t < g(b) - 0.05; k++) { const u = (t - g(a)) / (g(b) - g(a)); clock(t, 0.034 * amp, k % 2); if (k % 4 === 0) taiko(t, (0.05 + 0.05 * u) * amp, 100); t += 0.085 + u * u * 0.2; } };
tense(28160, 28250, 0.9); brass(g(28256), [40, 46, 52], 0.03, 0.5); boom(g(28256), 0.18);
// ── forty bottles: forty small notes, then nothing ──
pad(g(28330), g(28610), [38, 45, 50, 53], 0.013, { att: 0.4, rel: 0.1, bright: 720 }); for (let i = 0; i < 40; i++) pluck(g(28384 + i * 2.6 + 50), 62 + [0, 3, 7, 10, 12, 15, 19, 22][i % 8], 0.022, -0.6 + (i % 7) * 0.2, 9); gliss(g(28590), g(28625), 57, 38, 0.022, 0.8); boom(g(28622), 0.22);
// ── seventeen days: no pulse, only air ──
pad(g(28660), g(29040), [26, 33, 38, 45], 0.016, { att: 1.2, rel: 1.2, bright: 380 }); choir(g(28690), g(29030), [50, 53, 57], 0.011); boom(g(28690), 0.16); [69, 65, 62, 57].forEach((n, i) => box(g(28735) + i * 0.62, n, 0.026, -0.3 + i * 0.2));
[74, 72, 69, 65, 62, 60, 57].forEach((n, i) => box(g(28912) + i * 0.42, n, 0.034 - i * 0.002, -0.5 + i * 0.16)); choir(g(28905), g(29040), [57, 62, 65, 69], 0.012);
// ── the diary: Ledger's chord with the one wrong note it can't settle ──
pad(g(29060), g(29500), [38, 45, 50, 54], 0.011, { att: 1, rel: 1, bright: 640 }); box(g(29116), 62, 0.045, 0); [[29186, 66], [29240, 69], [29305, 64], [29327, 62], [29339, 61]].forEach(([f, n], i) => box(g(f), n + 12, 0.03, -0.4 + i * 0.2)); pad(g(29300), g(29500), [49, 56], 0.008, { att: 1, rel: 1, bright: 900 }); box(g(29428), 73, 0.03, -0.2); box(g(29441), 74, 0.036, 0.2); bass(g(29441), 38, 0.05, 1.2);
// ── no AI: a plain human march, and the same silence at the end ──
riser(g(29500), g(29560), 0.04, 231); { const H = 60 / 92, t0 = g(29560); for (let k = 0; t0 + k * H < g(29780); k++) { const t = t0 + k * H; taiko(t, k % 2 ? 0.09 : 0.15, 56); if (k % 2) snap(t, 0.08); bass(t, [41, 41, 39, 36][Math.floor(k / 2) % 4], 0.055, H * 0.6); pluck(t + H / 2, [65, 68, 72, 68][k % 4], 0.024, 0.3, 6); } pad(g(29560), g(29790), [41, 48, 53, 56], 0.013, { att: 0.3, rel: 0.2, bright: 900 }); }
tense(29796, 29902); brass(g(29910), [41, 47, 53], 0.032, 0.6); boom(g(29910), 0.22); pad(g(29950), g(30080), [29, 41, 47], 0.013, { att: 0.3, rel: 0.4, bright: 460 }); for (let i = 0; i < 12; i++) clock(g(29980) + i * 0.066, 0.036, i % 2);
pad(g(30060), g(30240), [29, 36, 41, 48], 0.017, { att: 0.8, rel: 1, bright: 400 }); choir(g(30080), g(30240), [53, 56, 60, 65], 0.016); [77, 75, 72, 68, 65].forEach((n, i) => box(g(30088) + i * 0.36, n, 0.036 - i * 0.002, -0.4 + i * 0.2));
M.finish("music-p11.wav", 0.34, 1.2);

// a big tag slapped to a new price
sfx("sfx-price.wav", 0.6, (o, N) => { const r = mulberry32(241), lp = biquad("lp", 1600, 0.9); for (let i = 0; i < N; i++) { const t = i / SR; o[i] = run(lp, r() * 2 - 1) * Math.exp(-t * 42) * 2 + Math.sin(2 * Math.PI * 230 * t) * Math.exp(-t * 26) * 0.8 + (Math.sin(2 * Math.PI * 1860 * t) + 0.6 * Math.sin(2 * Math.PI * 2790 * t)) * Math.exp(-t * 14) * 0.25; } });
// people who cannot breathe less
sfx("sfx-gasp.wav", 1.8, (o, N) => { const r = mulberry32(242), v = [[0, 900, 1], [0.12, 1250, 0.8], [0.3, 760, 0.8], [0.72, 1000, 0.9], [0.86, 1350, 0.7], [1.14, 820, 0.7]].map(([a, f, k]) => ({ a, k, b: biquad("bp", f, 1.4), c: biquad("bp", f * 2.1, 2) })); for (let i = 0; i < N; i++) { const t = i / SR, n = r() * 2 - 1; let x = 0; for (const q of v) { const w = t - q.a; if (w > 0 && w < 0.5) { const e = Math.sin(Math.PI * Math.min(1, w / 0.42)) ** 2; x += (run(q.b, n) * 1.4 + run(q.c, n) * 0.6) * e * q.k; } } o[i] = x; } });
// lights leaving
sfx("sfx-leaving.wav", 4, (o, N) => { const r = mulberry32(243), ev = Array.from({ length: 26 }, () => [r() * 2.6, 520 * 2 ** (Math.floor(r() * 14) / 12 * 1.0), 0.1 + r() * 0.16]), bp = biquad("bp", 1100, 0.7); for (let i = 0; i < N; i++) { const t = i / SR; let x = run(bp, r() * 2 - 1) * 0.35 * Math.sin(Math.PI * Math.min(1, t / 4)); for (const [a, f, k] of ev) { const w = t - a; if (w > 0 && w < 1.6) x += Math.sin(2 * Math.PI * f * (w + 0.03 * w * w)) * Math.min(1, w * 8) * Math.exp(-w * 2.4) * k; } o[i] = x; } });
// an order through a horn: a wordless two-tone
sfx("sfx-horn.wav", 1.1, (o, N) => { const bp = biquad("bp", 1100, 0.8); for (let i = 0; i < N; i++) { const t = i / SR, f = t < 0.45 ? 392 : 330; o[i] = run(bp, Math.sign(Math.sin(2 * Math.PI * f * t)) * 0.5 + Math.sin(2 * Math.PI * f * 2 * t) * 0.4) * 1.4 * Math.min(1, t * 40) * Math.min(1, (1.1 - t) * 7) * (t > 0.4 && t < 0.47 ? 0.15 : 1); } });
