// Original audio for Mars Air Part 9 (global frames 21772–24680).  node scripts/compose-mars-air-audio-p9.mjs
import { mulberry32, biquad, run, sfx, setOut, SR } from "./audio-lib.mjs";
import { studio } from "./mars-kit.mjs";
setOut("public/mars-air/audio");
const g = (f) => (f - 21772) / 60, M = studio(51);
const { pad, pluck, box, bass, taiko, hat, snap, clock, boom, riser, choir, gliss, brass } = M;
// ── the chair: heartbeat, one bell per sentence ──
pad(-1, g(22290), [41, 48, 53, 56], 0.014, { att: 0.1, rel: 0.4, bright: 760 }); for (let t = g(21780); t < g(22290); t += 0.84) { taiko(t, 0.16, 38); taiko(t + 0.17, 0.09, 38); }
[[21800, 77], [21818, 72], [22015, 76], [22073, 74], [22103, 69]].forEach(([f, n], i) => box(g(f), n, 0.044, -0.4 + i * 0.2)); pad(g(22090), g(22290), [41, 50, 53, 60], 0.01, { att: 1, rel: 0.3, bright: 1100 }); [65, 67, 71].forEach((n, i) => box(g(22205) + i * 0.16, n + 12, 0.045, i * 0.3 - 0.3)); box(g(22280), 83, 0.03, 0.3);
const tense = (a, b, amp = 1) => { pad(g(a), g(b), [26, 38, 39], 0.014 * amp, { att: 0.4, rel: 0.12, bright: 480 }); for (let t = g(a), k = 0; t < g(b) - 0.05; k++) { const u = (t - g(a)) / (g(b) - g(a)); clock(t, 0.034 * amp, k % 2); if (k % 4 === 0) taiko(t, (0.05 + 0.05 * u) * amp, 100); t += 0.085 + u * u * 0.2; } };
tense(22300, 22416); [65, 69, 72, 77].forEach((n, i) => box(g(22424) + i * 0.06, n + 12, 0.045, i * 0.2 - 0.3)); boom(g(22479), 0.16); [0, 1, 2, 3, 4, 5, 6].forEach((i) => pluck(g(22478 + i * 5), [65, 67, 69, 72, 74, 77, 81][i], 0.045, -0.6 + i * 0.2, 4)); pad(g(22479), g(22560), [41, 53, 57, 60, 65], 0.016, { att: 0.1, rel: 0.5, bright: 1600 }); riser(g(22500), g(22560), 0.06, 191);
// ── every spare hand: a work song, heave on two ──
{ const B = 60 / 108, t0 = g(22556); for (let k = 0; t0 + (k * B) / 2 < g(22800); k++) { const t = t0 + (k * B) / 2, bar = Math.floor(k / 8) % 4, r = [41, 46, 38, 48][bar]; if (k % 4 === 0) { taiko(t, 0.24, 46); bass(t, r, 0.08, B * 0.9); brass(t, [r, r + 7], 0.014, 0.18); } if (k % 4 === 2) { taiko(t, 0.14, 66); snap(t, 0.13); } pluck(t, r + [24, 28, 31, 36, 31, 28, 33, 31][k % 8], 0.034, k % 2 ? 0.4 : -0.4, 6); if (k % 2) hat(t, 0.024, 0.2); } choir(g(22570), g(22780), [53, 57, 60, 65], 0.011); }
tense(22806, 22930, 1.1); boom(g(22942), 0.28); brass(g(22943), [41, 48, 53, 57, 60], 0.036, 0.9); for (let i = 0; i < 16; i++) pluck(g(22944) + i * 0.055, 65 + [0, 4, 7, 12, 16, 19, 24, 28][i % 8], 0.04, Math.sin(i) * 0.7, 5);
{ const B = 60 / 126, t0 = g(22956); for (let k = 0; t0 + (k * B) / 2 < g(23070); k++) { const t = t0 + (k * B) / 2; pluck(t, [77, 81, 84, 89, 88, 84, 81, 84][k % 8], 0.042, k % 2 ? 0.4 : -0.4, 7); if (k % 2 === 0) { bass(t, [41, 46][Math.floor(k / 8) % 2], 0.08, B * 0.6); taiko(t, 0.15, 50); } else hat(t, 0.035, 0.2); if (k % 4 === 2) snap(t, 0.16); } }
// ── the diary: the same two notes, eleven times ──
pad(g(23080), g(23520), [38, 45, 53, 57], 0.013, { att: 0.6, rel: 0.8, bright: 760 }); box(g(23190), 77, 0.045, -0.2); box(g(23199), 74, 0.045, 0.2); for (let i = 0; i < 11; i++) { const t = g(23254 + i * 7.4); box(t, 77, 0.022 + i * 0.001, -0.7 + i * 0.14); clock(t, 0.026, i % 2); } [[23401, 69], [23430, 72], [23440, 77], [23462, 74]].forEach(([f, n], i) => box(g(f), n, 0.04, -0.3 + i * 0.2)); bass(g(23462), 38, 0.07, 1.2);
// ── closest to losing everyone ──
riser(g(23484), g(23580), 0.05, 192); pad(g(23540), g(23740), [33, 40, 45, 48], 0.016, { att: 0.5, rel: 0.2, bright: 620 }); for (let t = g(23591), k = 0; t < g(23700); k++, t += 0.5) { taiko(t, 0.14 - k * 0.018, 36); } gliss(g(23598), g(23660), 69, 57, 0.018, 0.8); [0, 1, 2, 3].forEach((i) => { pluck(g(23734 + i * 5), [65, 69, 72, 77][i] + 12, 0.045, -0.5 + i * 0.33, 4); }); pad(g(23734), g(23812), [41, 53, 57, 60, 65], 0.016, { att: 0.1, rel: 0.15, bright: 1600 });
// yet
boom(g(23818), 0.26); pad(g(23818), g(24040), [25, 26, 37, 38], 0.018, { att: 0.5, rel: 0.4, bright: 420 });
// ── MONTH 12 ──
brass(g(23858), [25, 37, 44, 49], 0.04, 1); boom(g(23858), 0.34); taiko(g(23858), 0.3, 40); brass(g(23953), [24, 36, 43, 48, 51], 0.042, 1.1); boom(g(23953), 0.34); taiko(g(23953), 0.3, 40); for (let t = g(23862), k = 0; t < g(24010); k++, t += 0.31) taiko(t, 0.07 + k * 0.012, k % 3 ? 70 : 48); riser(g(23940), g(24030), 0.13, 193);
// ── orbit: quiet, wide, real ──
choir(g(24040), g(24310), [49, 56, 61, 64], 0.013); pad(g(24036), g(24330), [25, 37, 44, 52, 56], 0.015, { att: 0.5, rel: 0.4, bright: 900 }); boom(g(24060), 0.16); for (let k = 0; k < 8; k++) box(g(24064) + k * 0.5, [73, 80, 76, 85, 83, 80, 76, 73][k], 0.026, k % 2 ? 0.5 : -0.5); riser(g(24290), g(24336), 0.09, 194);
// ── the rover: a small music box in the wind, slower and slower ──
pad(g(24340), g(24690), [30, 37, 42, 49], 0.014, { att: 0.8, rel: 1, bright: 480 }); { let t = g(24350), d = 0.34; const m = [78, 81, 85, 81, 80, 78, 73, 76, 78, 73, 69, 73, 66]; for (let i = 0; i < m.length && t < g(24640); i++) { box(t, m[i], 0.04 - i * 0.0018, i % 2 ? 0.25 : -0.25); t += d; d *= 1.085; } } box(g(24650), 66, 0.02, 0);
M.finish("music-p9.wav", 0.3, 1.6);

// wind: long bed that can be cut anywhere
sfx("sfx-wind.wav", 6, (o, N) => { const r = mulberry32(201), a = biquad("lp", 420, 0.8), b = biquad("bp", 900, 1.6), c = biquad("bp", 2300, 2.2); for (let i = 0; i < N; i++) { const t = i / SR, n = r() * 2 - 1, s = 0.55 + 0.3 * Math.sin(t * 1.1) + 0.2 * Math.sin(t * 2.7 + 1), q = 0.5 + 0.5 * Math.sin(t * 0.8 + 2); o[i] = (run(a, n) * 2.2 * s + run(b, n) * 1.2 * s * s + run(c, n) * 0.5 * q * q) * Math.min(1, t * 1.6) * Math.min(1, (6 - t) * 1.2); } });
// the wall arriving
sfx("sfx-dustwall.wav", 4.2, (o, N) => { const r = mulberry32(202), a = biquad("lp", 190, 0.9), b = biquad("lp", 900, 0.8), c = biquad("hp", 2600, 0.8); for (let i = 0; i < N; i++) { const t = i / SR, u = Math.min(1, t / 3.5), e = u ** 2.2 * Math.min(1, (4.2 - t) * 1.8), n = r() * 2 - 1; o[i] = (run(a, n) * 5 + run(b, n) * 1.4 * u + run(c, n) * 0.5 * u ** 3 + Math.sin(2 * Math.PI * 31 * t) * 0.5) * e; } });
// ropes and effort
sfx("sfx-rope.wav", 1.5, (o, N) => { const r = mulberry32(203), bp = biquad("bp", 520, 5), b2 = biquad("bp", 1300, 6); for (let i = 0; i < N; i++) { const t = i / SR, gr = Math.max(0, Math.sin(t * 46 + 4 * Math.sin(t * 5))) ** 8; o[i] = (run(bp, (r() * 2 - 1) * gr) * 6 + run(b2, (r() * 2 - 1) * gr) * 2.6) * Math.min(1, t * 8) * Math.min(1, (1.5 - t) * 4); } });
// water, at last
sfx("sfx-geyser.wav", 3, (o, N) => { const r = mulberry32(204), hp = biquad("bp", 2600, 0.6), lp = biquad("lp", 500, 0.8), ev = Array.from({ length: 60 }, () => [0.3 + r() * 2.5, 500 + r() * 1500, r() * 0.3]); for (let i = 0; i < N; i++) { const t = i / SR, n = r() * 2 - 1; let x = (run(hp, n) * 0.9 + run(lp, n) * 1.6 * Math.exp(-t * 2)) * Math.min(1, t * 14) * Math.exp(-t * 0.5); for (const [a, f, k] of ev) if (t > a && t < a + 0.08) { const w = t - a; x += Math.sin(2 * Math.PI * (f + 2600 * w) * w) * Math.exp(-w * 50) * k; } o[i] = x * Math.min(1, (3 - t) * 2); } });
// a machine falling asleep
sfx("sfx-roversleep.wav", 2.2, (o, N) => { let ph = 0; for (let i = 0; i < N; i++) { const t = i / SR, f = 60 + 560 * Math.exp(-t * 1.5); ph += f / SR; o[i] = (Math.sin(2 * Math.PI * ph) * 0.6 + Math.sin(4 * Math.PI * ph) * 0.2 + Math.sin(2 * Math.PI * ph * 0.5) * 0.4) * Math.exp(-t * 1.3) * Math.min(1, t * 30) * (0.8 + 0.2 * Math.sin(2 * Math.PI * 14 * t)); } });
sfx("sfx-beep.wav", 0.22, (o, N) => { for (let i = 0; i < N; i++) { const t = i / SR; o[i] = Math.sin(2 * Math.PI * 1180 * t) * Math.min(1, t * 200) * Math.min(1, (0.22 - t) * 14) * Math.exp(-t * 6); } });
