// Original audio for Mars Air Part 5 (global frames 10758–13758): TURN ONE.  node scripts/compose-mars-air-audio-p5.mjs
import { mulberry32, biquad, run, sweep, sfx, setOut, SR } from "./audio-lib.mjs";
import { studio } from "./mars-kit.mjs";
setOut("public/mars-air/audio");
const g = (f) => (f - 10758) / 60, M = studio(53);
const { pad, pluck, box, bass, taiko, hat, snap, clock, boom, riser, choir, gliss, brass } = M;
// title and dawn
pad(-1, g(10800), [35, 47, 54, 57, 61], 0.012, { att: 0.1, rel: 0.8, bright: 1000 }); boom(g(10800), 0.18); brass(g(10800), [38, 50, 57, 62], 0.024, 0.8); [62, 69, 74, 81].forEach((n, i) => box(g(10800) + i * 0.07, n, 0.05, -0.4 + i * 0.27));
pad(g(10840), g(11060), [38, 50, 57, 62, 64], 0.013, { att: 1, rel: 0.8, bright: 1400 }); choir(g(10850), g(11050), [62, 66, 69], 0.008); [[10926, 74], [10934, 78], [10942, 81]].forEach(([f, n], i) => { pluck(g(f), n, 0.05, -0.5 + i * 0.5, 4); box(g(f), n + 12, 0.03, -0.5 + i * 0.5); });
// three rockets: a hopeful march in D
{ const B = 60 / 112, t0 = g(11052), ch = [[38, 57, 62, 66], [43, 55, 62, 67], [35, 54, 59, 66], [45, 57, 61, 64]]; for (let k = 0; t0 + (k * B) / 2 < g(11560); k++) { const t = t0 + (k * B) / 2, c = ch[Math.floor(k / 8) % 4]; if (k % 2 === 0) bass(t, c[0], 0.07, B * 0.45); pluck(t, c[1 + (k % 3)] + 12, 0.022, k % 2 ? 0.5 : -0.5, 7); if (k % 4 === 2) snap(t, 0.1); hat(t, 0.016, k % 2 ? 0.3 : -0.3); if (k % 8 === 0) { taiko(t, 0.13, 70); pad(t, t + 4 * B - 0.2, c.map((n) => n + 12).slice(1), 0.008, { att: 0.15, rel: 0.4, bright: 1500 }); } } }
[[11168, 81], [11222, 83], [11256, 86], [11281, 90]].forEach(([f, n], i) => box(g(f), n, 0.044, -0.3 + i * 0.2)); brass(g(11367), [38, 45, 50, 57], 0.03, 0.8); boom(g(11367), 0.16);
// ── Ledger: the walking bass returns ──
const walk = [33, 33, 36, 38, 40, 38, 36, 31], groove = (a, b, amp = 1) => { const B = 60 / 108, t0 = g(a); for (let k = 0; t0 + k * B < g(b); k++) { const t = t0 + k * B; bass(t, walk[k % 8], 0.075 * amp, B * 0.5); if (k % 2) snap(t, 0.13 * amp); hat(t + B / 2, 0.026 * amp, 0.25); if (k % 4 === 0) [57, 60, 64, 67].forEach((n, i) => pluck(t + B / 2 + i * 0.012, n, 0.013 * amp, 0.3 - i * 0.2, 7)); } };
groove(11576, 11886); pad(g(11576), g(11890), [45, 52, 55, 60], 0.008, { att: 0.3, rel: 0.3, bright: 900 });
const tense = (a, b) => { pad(g(a), g(b), [26, 38, 39], 0.014, { att: 0.4, rel: 0.12, bright: 480 }); for (let t = g(a), k = 0; t < g(b) - 0.05; k++) { const u = (t - g(a)) / (g(b) - g(a)); clock(t, 0.034, k % 2); if (k % 4 === 0) taiko(t, 0.05 + 0.05 * u, 100); t += 0.085 + u * u * 0.2; } };
tense(11896, 11972); [57, 61, 64, 69, 73].forEach((n, i) => { box(g(11976) + i * 0.05, n + 12, 0.05, -0.4 + i * 0.2); }); brass(g(11976), [45, 57, 61, 64], 0.026, 0.5); taiko(g(11976), 0.18); brass(g(12040), [33, 45, 52], 0.026, 0.3); taiko(g(12040), 0.22);
groove(12066, 12424, 0.9); for (let i = 0; i < 5; i++) pluck(g(12222 + i * 4), [81, 84, 88, 91, 93][i], 0.03, -0.5 + i * 0.25, 8); for (let t = g(12306), k = 0; t < g(12420); t += 0.39, k++) box(t, k % 2 ? 93 : 88, 0.018, 0.5);
tense(12424, 12474); [64, 69, 73].forEach((n, i) => box(g(12478) + i * 0.06, n + 12, 0.045, i * 0.3 - 0.3)); taiko(g(12478), 0.14);
// overnight: everything slows
gliss(g(12520), g(12600), 69, 45, 0.02, 1); pad(g(12530), g(12716), [33, 45, 52, 60, 64], 0.013, { att: 0.6, rel: 0.6, bright: 620 }); for (let t = g(12560), k = 0; t < g(12710); t += 0.98, k++) { bass(t, [33, 31][k % 2], 0.05, 0.8); box(t + 0.49, [76, 72, 69][k % 3], 0.026, 0.3); } boom(g(12630), 0.14); brass(g(12630), [33, 45], 0.018, 0.4);
// ── Cinder: one note, crawling ──
pad(g(12726), g(13120), [25, 37, 44], 0.022, { att: 0.5, rel: 0.5, bright: 380 }); for (let t = g(12744), k = 0; t < g(12880); k++) { const u = (t - g(12744)) / 2.3; pluck(t, [49, 50, 49, 52][k % 4], 0.03 + 0.02 * u, k % 2 ? 0.5 : -0.5, 9); if (k % 2 === 0) taiko(t, 0.07 + 0.05 * u, 48); t += 0.19 - 0.07 * Math.min(1, u); } boom(g(12880), 0.26); brass(g(12880), [25, 37, 44], 0.034, 0.6);
for (let t = g(12900), k = 0; t < g(13012); t += 60 / 84, k++) { taiko(t, 0.13, 46); taiko(t + 0.2, 0.07, 46); } tense(13012, 13054); brass(g(13058), [25, 37, 49, 53], 0.034, 0.7); taiko(g(13058), 0.22, 44); gliss(g(13062), g(13116), 61, 37, 0.02, 1.2);
// ── breakfast: a canteen radio tune, until it stops ──
{ const B = 60 / 120, mel = [72, 76, 79, 76, 77, 74, 71, 74], t0 = g(13126); for (let k = 0; t0 + (k * B) / 2 < g(13180); k++) { const t = t0 + (k * B) / 2; box(t, mel[k % 8], 0.036, k % 2 ? 0.3 : -0.3); if (k % 2 === 0) pluck(t, [48, 55][(k / 2) % 2], 0.034, 0, 7); } } gliss(g(13180), g(13206), 72, 55, 0.04, 0.7);
pad(g(13200), g(13400), [36, 48, 51, 55], 0.013, { att: 0.6, rel: 0.8, bright: 520 }); [[13278, 63], [13297, 60], [13314, 56]].forEach(([f, n]) => pluck(g(f), n, 0.05, 0, 3)); boom(g(13316), 0.16);
// ── diary at the window ──
pad(g(13396), g(13740), [25, 37, 44, 49, 52], 0.015, { att: 1.0, rel: 1.6, bright: 560 }); choir(g(13500), g(13720), [49, 56], 0.006); [[13510, 73], [13548, 68], [13577, 64], [13638, 73], [13706, 61]].forEach(([f, n], i) => box(g(f), n, 0.04, i % 2 ? 0.25 : -0.25)); for (let t = g(13430), k = 0; t < g(13740); t += 1.22, k++) taiko(t, 0.09, 44);
M.finish("music-p5.wav", 0.28, 1.8);

// hoses slithering over gravel
sfx("sfx-slither.wav", 2.4, (o, N) => { const r = mulberry32(121), bp = sweep("bp", 1.4, (t) => 700 + 500 * Math.sin(t * 9) + 300 * Math.sin(t * 23)), hp = biquad("hp", 2200, 0.8); for (let i = 0; i < N; i++) { const t = i / SR, n = r() * 2 - 1, e = Math.min(1, t * 3) * Math.min(1, (2.4 - t) * 4); o[i] = (bp(n, i) * (0.6 + 0.4 * Math.sin(2 * Math.PI * 7 * t)) + (r() < 0.006 ? run(hp, n) * 2.2 : 0) + Math.sin(2 * Math.PI * (70 + 20 * Math.sin(t * 5)) * t) * 0.2) * e; } });
// steel jaws biting a hull, then pumps
sfx("sfx-clamp.wav", 0.8, (o, N) => { const r = mulberry32(122), bp = biquad("bp", 1100, 1); for (let i = 0; i < N; i++) { const t = i / SR; o[i] = run(bp, r() * 2 - 1) * Math.exp(-t * 40) * 1.8 + [318, 611, 1190].reduce((a, f, j) => a + Math.sin(2 * Math.PI * f * t) * Math.exp(-t * (8 + j * 5)) / (j + 1.6), 0) * 0.7 + Math.sin(2 * Math.PI * 58 * t) * Math.exp(-t * 13); } });
sfx("sfx-pumping.wav", 4.0, (o, N) => { const r = mulberry32(123), lp = biquad("lp", 420, 1.1), bp = biquad("bp", 900, 2); for (let i = 0; i < N; i++) { const t = i / SR, p = (t * 2.3) % 1, n = r() * 2 - 1, e = Math.min(1, t * 4) * Math.min(1, (4 - t) / 0.9); o[i] = (run(lp, n) * (0.5 + Math.exp(-p * 6)) * 1.4 + run(bp, n) * Math.exp(-(((p - 0.5) / 0.12) ** 2)) * 0.7 + Math.sin(2 * Math.PI * 47 * t) * 0.35) * e; } });
// canteen room tone with cutlery; a spoon dropped
sfx("sfx-canteen.wav", 2.6, (o, N) => { const r = mulberry32(124), lp = biquad("lp", 520, 0.8), ev = Array.from({ length: 13 }, () => [r() * 2.1, 2300 + r() * 2600, 0.2 + r() * 0.4]); for (let i = 0; i < N; i++) { const t = i / SR; let x = run(lp, r() * 2 - 1) * 0.4 * (0.7 + 0.3 * Math.sin(2 * Math.PI * 2.1 * t)); for (const [a, f, k] of ev) if (t > a && t < a + 0.2) x += Math.sin(2 * Math.PI * f * (t - a)) * Math.exp(-(t - a) * 34) * k; o[i] = x * Math.min(1, t * 5) * Math.min(1, (2.6 - t) * 3); } });
sfx("sfx-spoon.wav", 0.9, (o, N) => { for (let i = 0; i < N; i++) { const t = i / SR; let x = 0; for (const [a, k] of [[0, 1], [0.17, 0.6], [0.28, 0.4], [0.35, 0.25], [0.39, 0.16]]) if (t > a) x += [2710, 4380, 6920].reduce((s, f, j) => s + Math.sin(2 * Math.PI * f * (t - a)) * Math.exp(-(t - a) * (22 + j * 8)) / (j + 1), 0) * k; o[i] = x * 0.6; } });
// a muffled, angry crowd behind glass
sfx("sfx-angry.wav", 5.6, (o, N) => { const r = mulberry32(125), vs = Array.from({ length: 11 }, () => ({ f: 110 + r() * 150, p: r() * 9, q: 0.7 + r() * 1.1, bp: biquad("bp", 480 + r() * 700, 2.2), ph: 0 })), lp = biquad("lp", 900, 0.8); for (let i = 0; i < N; i++) { const t = i / SR; let x = 0; for (const v of vs) { const a = Math.max(0, Math.sin(2 * Math.PI * v.q * t + v.p)) ** 1.5 * (0.6 + 0.4 * Math.sin(17 * t + v.p)); v.ph += (v.f * (1 + 0.22 * Math.sin(2 * Math.PI * v.q * t + v.p))) / SR; x += run(v.bp, (2 * (v.ph % 1) - 1) * 0.9 + (r() - 0.5) * 0.3) * a; } o[i] = run(lp, x) * Math.min(1, t * 1.6) * Math.min(1, (5.6 - t) * 0.8); } });
// distant signal to Earth
sfx("sfx-uplink.wav", 1.3, (o, N) => { for (let i = 0; i < N; i++) { const t = i / SR, k = Math.floor(t / 0.11); o[i] = (k < 9 ? Math.sin(2 * Math.PI * [880, 1175, 988, 1319, 1175, 1568, 1319, 1760, 2093][k] * t) * Math.exp(-((t % 0.11) * 22)) : 0) * 0.5 + Math.sin(2 * Math.PI * 220 * t) * 0.05 * Math.exp(-t * 2); } });
