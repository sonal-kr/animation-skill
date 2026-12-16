// Original audio for Mars Air Part 8 (global frames 19152–21772).  node scripts/compose-mars-air-audio-p8.mjs
import { mulberry32, biquad, run, sfx, setOut, SR } from "./audio-lib.mjs";
import { studio } from "./mars-kit.mjs";
setOut("public/mars-air/audio");
const g = (f) => (f - 19152) / 60, M = studio(46);
const { pad, pluck, box, bass, taiko, hat, snap, clock, boom, riser, choir, gliss, brass } = M;
// ── twelve on tiptoe: Cinder's key, muted, close to the floor ──
pad(-1, g(19420), [25, 37, 44, 49], 0.015, { att: 0.1, rel: 0.5, bright: 520 });
for (let t = g(19160), k = 0; t < g(19410); k++, t += 60 / 132 / 2) { pluck(t, [49, 52, 56, 55, 49, 52, 57, 56][k % 8], 0.03, k % 2 ? 0.5 : -0.5, 13); if (k % 4 === 0) bass(t, [25, 25, 28, 24][Math.floor(k / 8) % 4], 0.06, 0.18); if (k % 2) hat(t, 0.018, 0.3); if (k % 8 === 6) taiko(t, 0.07, 76); }
const tense = (a, b, amp = 1) => { pad(g(a), g(b), [26, 38, 39], 0.014 * amp, { att: 0.4, rel: 0.12, bright: 480 }); for (let t = g(a), k = 0; t < g(b) - 0.05; k++) { const u = (t - g(a)) / (g(b) - g(a)); clock(t, 0.034 * amp, k % 2); if (k % 4 === 0) taiko(t, (0.05 + 0.05 * u) * amp, 100); t += 0.085 + u * u * 0.2; } };
tense(19410, 19552, 1.1); boom(g(19567), 0.34); taiko(g(19567), 0.34, 40); brass(g(19568), [25, 31, 37, 44], 0.038, 0.9);
// caught: one held cluster, then a pulse like a slow lamp
pad(g(19590), g(19760), [25, 32, 37, 38], 0.016, { att: 0.5, rel: 0.5, bright: 420 }); for (let t = g(19600), k = 0; t < g(19760); k++, t += 0.9) taiko(t, 0.13, 38); gliss(g(19636), g(19680), 61, 49, 0.02, 1);
// names: twelve bells, one after another, then ice
pad(g(19762), g(20120), [25, 37, 40, 44, 49], 0.014, { att: 0.4, rel: 0.6, bright: 760 }); box(g(19858), 73, 0.05, 0); boom(g(19858), 0.12); for (let i = 0; i < 12; i++) box(g(19906 + i * 3.6), [61, 64, 68, 71, 73, 76, 80, 83, 85, 88, 92, 95][i], 0.024, -0.7 + i * 0.12); [[19994, 68], [20029, 64], [20048, 61], [20077, 56]].forEach(([f, n], i) => { box(g(f), n + 12, 0.036, -0.3 + i * 0.2); pluck(g(f), n, 0.03, 0.3 - i * 0.2, 3); }); choir(g(19994), g(20130), [49, 56, 59], 0.01);
// not punished: a warm chord that does not trust itself; the months run by
pad(g(20137), g(20256), [33, 45, 52, 57, 61], 0.014, { att: 0.3, rel: 0.4, bright: 1200 }); for (let i = 0, t = g(20252); t < g(20330); i++, t += 0.065) clock(t, 0.032, i % 2); riser(g(20260), g(20336), 0.07, 181); gliss(g(20256), g(20330), 37, 61, 0.02, 0.6);
boom(g(20340), 0.3); taiko(g(20340), 0.3, 44); brass(g(20341), [25, 37, 44, 52], 0.03, 0.6); pad(g(20350), g(20500), [25, 37, 44], 0.015, { att: 0.2, rel: 0.4, bright: 460 }); for (let i = 0; i < 6; i++) taiko(g(20348 + i * 3), 0.07, 90);
[[20507, 73], [20525, 76], [20545, 80]].forEach(([f, n], i) => box(g(f), n, 0.04, -0.3 + i * 0.3)); pad(g(20500), g(20584), [49, 56, 61, 64, 68], 0.014, { att: 0.2, rel: 0.1, bright: 1500 }); pad(g(20590), g(20680), [25, 26], 0.01, { att: 0.2, rel: 0.6, bright: 260 }); box(g(20606), 61, 0.03, 0);
// ── JUNIPER: the music box runs, then winds down with the drill ──
{ const J = 60 / 96, mel = [77, 81, 84, 82, 81, 77, 79, 76], t0 = g(20672); let t = t0, k = 0, s = J; while (t < g(20816)) { box(t, mel[k % 8], 0.042, k % 2 ? 0.3 : -0.3); if (k % 2 === 0) bass(t, [41, 38, 46, 36][(k / 2) % 4], 0.055, J * 0.7); pluck(t + J / 2, [60, 64, 65, 62][k % 4] + 12, 0.02, 0.4, 6); k++; t += s; } for (let i = 0, t2 = g(20820), d = 0.2; i < 6; i++) { box(t2, 77 - i * 2.3, 0.034 - i * 0.004, 0.2); t2 += d; d *= 1.45; } } pad(g(20664), g(20816), [41, 53, 57, 60, 64], 0.013, { att: 0.2, rel: 0.1, bright: 1300 }); brass(g(20818), [29, 35, 41], 0.026, 0.5); taiko(g(20818), 0.18, 50);
tense(20880, 21006, 1.1); brass(g(21016), [40, 46, 52], 0.028, 0.5); boom(g(21016), 0.16); for (let i = 0; i < 5; i++) pluck(g(21078 + i * 5), 74 - i * 2, 0.04, -0.4 + i * 0.2, 8); box(g(21114), 60, 0.045, 0); pad(g(21030), g(21160), [38, 41, 44], 0.011, { att: 0.5, rel: 0.5, bright: 500 });
// ── month nine: everything lower ──
boom(g(21170), 0.2); pad(g(21165), g(21460), [29, 36, 41, 44], 0.016, { att: 0.4, rel: 0.4, bright: 560 }); for (let t = g(21200), k = 0; t < g(21352); k++) { const u = (t - g(21200)) / 2.5; clock(t, 0.032, k % 2); if (k % 3 === 0) bass(t, 41 - Math.floor(u * 12), 0.05, 0.16); t += 0.07 + 0.13 * u * u; } gliss(g(21206), g(21350), 72, 41, 0.022, 0.7); boom(g(21354), 0.24); brass(g(21354), [29, 36, 41, 44], 0.028, 0.8); for (let t = g(21400); t < g(21560); t += 0.86) { taiko(t, 0.13, 38); taiko(t + 0.2, 0.08, 38); }
riser(g(21530), g(21576), 0.06, 182); boom(g(21578), 0.34); brass(g(21578), [26, 33, 38, 41, 45], 0.038, 1.1); choir(g(21470), g(21650), [53, 56, 60], 0.016);
// your seat: a heartbeat and one bell
pad(g(21640), g(21790), [41, 48, 53], 0.013, { att: 0.5, rel: 1, bright: 800 }); for (let t = g(21664); t < g(21790); t += 0.8) { taiko(t, 0.17, 38); taiko(t + 0.17, 0.1, 38); } [[21677, 77], [21685, 81], [21737, 84]].forEach(([f, n], i) => box(g(f), n, 0.044, -0.3 + i * 0.3));
M.finish("music-p8.wav", 0.28, 1.5);

// cutters biting into steel
sfx("sfx-cutters.wav", 1.3, (o, N) => { const r = mulberry32(181), bp = biquad("bp", 3200, 1.1), lp = biquad("lp", 900, 0.9); for (let i = 0; i < N; i++) { const t = i / SR, gr = 0.4 + 0.6 * Math.abs(Math.sin(2 * Math.PI * 9 * t + Math.sin(t * 31))), n = r() * 2 - 1; o[i] = (run(bp, n) * 1.2 * gr + Math.sin(2 * Math.PI * (1240 + 160 * Math.sin(t * 40)) * t) * 0.18 * gr + run(lp, n) * 0.5) * Math.min(1, t * 12) * Math.min(1, (1.3 - t) * 6); } });
// seven armour sleeves
sfx("sfx-armour.wav", 1.6, (o, N) => { const r = mulberry32(182), lp = biquad("lp", 800, 0.9), ev = [0, 0.05, 0.05, 0.1, 0.1, 0.15, 0.15].map((a, i) => [a + i * 0.004, 120 + i * 31]); for (let i = 0; i < N; i++) { const t = i / SR; let x = 0; for (const [a, f] of ev) if (t > a) { const w = t - a; x += (run(lp, r() * 2 - 1) * Math.exp(-w * 26) * 1.3 + Math.sin(2 * Math.PI * f * w) * Math.exp(-w * 10) * 0.7 + Math.sin(2 * Math.PI * f * 5.3 * w) * Math.exp(-w * 14) * 0.25 + Math.sin(2 * Math.PI * 52 * w) * Math.exp(-w * 9) * 0.6) * 0.5; } o[i] = x; } });
// floodlights, one row after another
sfx("sfx-floods.wav", 1.3, (o, N) => { const r = mulberry32(183), hp = biquad("hp", 1800, 0.8); for (let i = 0; i < N; i++) { const t = i / SR; let x = 0; for (let k = 0; k < 6; k++) { const w = t - k * 0.1; if (w > 0) x += run(hp, r() * 2 - 1) * Math.exp(-w * 120) * 1.4 + Math.sin(2 * Math.PI * 160 * w) * Math.exp(-w * 45) * 0.8; } o[i] = x + Math.sign(Math.sin(2 * Math.PI * 100 * t)) * 0.05 * Math.min(1, t * 4) * Math.min(1, (1.3 - t) * 4); } });
// the module comes down and locks
sfx("sfx-seal.wav", 2.2, (o, N) => { const r = mulberry32(184), lp = biquad("lp", 600, 0.9), hp = biquad("hp", 3200, 0.8); for (let i = 0; i < N; i++) { const t = i / SR; let x = run(lp, r() * 2 - 1) * Math.exp(-t * 9) * 2 + Math.sin(2 * Math.PI * (40 * t + 2 * (1 - Math.exp(-t * 10)))) * Math.exp(-t * 3.4) * 1.3; for (let k = 0; k < 6; k++) { const w = t - 0.3 - k * 0.05; if (w > 0) x += Math.sin(2 * Math.PI * (340 + k * 22) * w) * Math.exp(-w * 34) * 0.5; } const h = t - 0.72; if (h > 0) x += run(hp, r() * 2 - 1) * Math.exp(-h * 3.2) * 0.55; o[i] = x; } });
// drill dying in the ice
sfx("sfx-drilldie.wav", 2.4, (o, N) => { const r = mulberry32(185), lp = biquad("lp", 500, 1.1), bp = biquad("bp", 1700, 1.3); let ph = 0; for (let i = 0; i < N; i++) { const t = i / SR, f = 24 + 78 * Math.exp(-t * 1.9); ph += f / SR; const crack = [0.02, 0.21, 0.36].reduce((a, c, k) => a + (t > c ? Math.exp(-(t - c) * 38) * (1.4 - k * 0.3) : 0), 0); o[i] = (2 * (ph % 1) - 1) * 0.4 * Math.exp(-t * 1.1) + run(lp, r() * 2 - 1) * (crack * 2 + Math.exp(-t * 2) * 0.5) + run(bp, r() * 2 - 1) * crack * 1.6 + Math.sin(2 * Math.PI * (190 + 70 * Math.sin(t * 5)) * t) * 0.16 * Math.exp(-((t - 0.9) ** 2) * 6); } });
// chair and desk: you sit down
sfx("sfx-sit.wav", 0.7, (o, N) => { const r = mulberry32(186), lp = biquad("lp", 700, 0.8); for (let i = 0; i < N; i++) { const t = i / SR, w = t - 0.16; o[i] = run(lp, r() * 2 - 1) * (Math.exp(-t * 14) * 0.5 + (w > 0 ? Math.exp(-w * 20) * 1.6 : 0)) + (w > 0 ? Math.sin(2 * Math.PI * 78 * w) * Math.exp(-w * 16) : 0); } });
