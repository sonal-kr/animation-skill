// Original audio for Mars Air Part 16 (global frames 40100–42026).  node scripts/compose-mars-air-audio-p16.mjs
import { mulberry32, biquad, run, sfx, setOut, SR } from "./audio-lib.mjs";
import { studio } from "./mars-kit.mjs";
setOut("public/mars-air/audio");
const g = (f) => (f - 40100) / 60, M = studio(34);
const { pad, pluck, box, bass, taiko, hat, snap, clock, boom, riser, choir, gliss, brass } = M;
// ── Juniper's theme, stubborn: the same four bars, twice broken off ──
pad(-1, g(40120), [38, 45, 50, 57], 0.012, { att: 0.1, rel: 0.5, bright: 900 }); const J = 60 / 88, mel = [77, 81, 84, 82], phrase = (at, n, amp = 1) => { for (let k = 0; k < n; k++) { box(g(at) + k * J * 0.5, mel[k % 4] + (k > 3 ? -5 : 0), 0.04 * amp, k % 2 ? 0.3 : -0.3); if (k % 2 === 0) bass(g(at) + k * J * 0.5, [41, 38, 46, 36][(k / 2) % 4], 0.05 * amp, J * 0.5); } };
pad(g(40120), g(40350), [41, 53, 57, 60], 0.011, { att: 0.5, rel: 0.4, bright: 1100 }); phrase(40150, 5); taiko(g(40250), 0.1, 60); phrase(40272, 3, 0.8); taiko(g(40306), 0.1, 56); phrase(40340, 2, 0.7);
const tense = (a, b, amp = 1) => { pad(g(a), g(b), [26, 38, 39], 0.014 * amp, { att: 0.2, rel: 0.12, bright: 480 }); for (let t = g(a), k = 0; t < g(b) - 0.05; k++) { const u = (t - g(a)) / (g(b) - g(a)); clock(t, 0.034 * amp, k % 2); if (k % 4 === 0) taiko(t, (0.05 + 0.05 * u) * amp, 100); t += 0.085 + u * u * 0.2; } };
tense(40372, 40440, 1.1); boom(g(40446), 0.34); brass(g(40446), [26, 32, 38, 44], 0.042, 0.9); riser(g(40456), g(40508), 0.13, 331);
// the fire
boom(g(40509), 0.36); taiko(g(40509), 0.32, 40); brass(g(40510), [25, 31, 37, 43], 0.042, 1.2); pad(g(40515), g(40740), [25, 26, 37, 43], 0.018, { att: 0.2, rel: 0.9, bright: 560 }); for (let t = g(40530), k = 0; t < g(40700); k++, t += 0.19) taiko(t, 0.1 + 0.05 * Math.sin(k * 0.7), k % 3 ? 70 : 46); gliss(g(40540), g(40700), 49, 61, 0.016, 1);
// sixteen: no pulse
pad(g(40724), g(40900), [29, 36, 41, 48], 0.016, { att: 0.9, rel: 1.1, bright: 400 }); choir(g(40736), g(40880), [53, 56, 60], 0.015); for (let i = 0; i < 4; i++) box(g(40755) + i * 0.42, [77, 72, 68, 65][i], 0.034 - i * 0.003, -0.3 + i * 0.2);
// ── the diary: three notes, three times, and the fourth is missing ──
pad(g(40880), g(41230), [38, 45, 50, 53], 0.012, { att: 0.8, rel: 0.8, bright: 620 }); [40924, 40985, 41070].forEach((f) => [65, 67, 71].forEach((n, i) => box(g(f) + i * 0.26, n + 12, 0.034, i * 0.3 - 0.3))); bass(g(41171), 38, 0.05, 1); box(g(41185), 62, 0.034, 0);
// ── the key: hopeful, walking toward them ──
{ const B = 60 / 104, t0 = g(41236); for (let k = 0; t0 + (k * B) / 2 < g(41510); k++) { const t = t0 + (k * B) / 2, bar = Math.floor(k / 8) % 4, r = [41, 46, 38, 48][bar]; if (k % 2 === 0) bass(t, r, 0.062, B * 0.6); pluck(t, r + [24, 28, 31, 36, 40, 36, 31, 28][k % 8], 0.032, k % 2 ? 0.4 : -0.4, 6); if (k % 2) hat(t, 0.022, 0.2); if (k % 8 === 0) taiko(t, 0.1, 58); } pad(g(41240), g(41510), [53, 57, 60, 65], 0.011, { att: 0.5, rel: 0.3, bright: 1500 }); } for (let i = 0; i < 8; i++) box(g(41398 + i * 9), 72 + [0, 2, 4, 5, 7, 9, 11, 12][i], 0.026, -0.6 + i * 0.17);
tense(41524, 41648, 1); brass(g(41654), [40, 46, 52], 0.03, 0.5); boom(g(41654), 0.18); for (let i = 0; i < 8; i++) taiko(g(41730 + i * 3), 0.09, 90 - i * 5); brass(g(41745), [36, 43, 48, 51], 0.03, 0.8);
// trust: two voices sinking, one further
pad(g(41790), g(42050), [36, 43, 48, 55], 0.014, { att: 0.5, rel: 0.8, bright: 600 }); gliss(g(41822), g(41866), 72, 65, 0.022, 1); gliss(g(41870), g(41945), 74, 53, 0.026, 1); boom(g(41945), 0.14); [67, 63, 60].forEach((n, i) => box(g(41964) + i * 0.4, n, 0.034, -0.2 + i * 0.2));
M.finish("music-p16.wav", 0.32, 1);

// cells letting go inside a closed room
sfx("sfx-ignite.wav", 2.2, (o, N) => { const r = mulberry32(341), lp = biquad("lp", 300, 0.9), bp = biquad("bp", 1400, 0.7), hp = biquad("hp", 3200, 0.8); for (let i = 0; i < N; i++) { const t = i / SR, n = r() * 2 - 1, e = Math.min(1, t * 24) * Math.exp(-t * 1.6); o[i] = run(lp, n) * 4.6 * e + run(bp, n) * 1.5 * e * (0.6 + 0.4 * Math.sin(t * 60)) + run(hp, n) * Math.exp(-t * 16) * 1.2 + Math.sin(2 * Math.PI * (46 * t + 3 * (1 - Math.exp(-t * 9)))) * Math.exp(-t * 3) * 1.3; } });
// fire bed
sfx("sfx-firebed.wav", 6, (o, N) => { const r = mulberry32(342), lp = biquad("lp", 420, 0.8), bp = biquad("bp", 1700, 0.9), ev = Array.from({ length: 150 }, () => [r() * 5.9, 0.2 + r() * 0.8]).sort((a, b) => a[0] - b[0]); let j = 0; for (let i = 0; i < N; i++) { const t = i / SR; while (j < 150 && ev[j][0] < t - 0.03) j++; let e = 0; for (let k = j; k < Math.min(150, j + 4); k++) { const w = t - ev[k][0]; if (w > 0) e += Math.exp(-w * 240) * ev[k][1]; } const n = r() * 2 - 1; o[i] = (run(lp, n) * 2.4 * (0.7 + 0.3 * Math.sin(t * 7 + Math.sin(t * 3))) + run(bp, n) * (0.22 + 2.4 * e)) * Math.min(1, t * 3) * Math.min(1, (6 - t) * 0.9); } });
// a heavy key turning in the air
sfx("sfx-key.wav", 1.2, (o, N) => { for (let i = 0; i < N; i++) { const t = i / SR; let x = 0; for (const [a, f, k] of [[0, 1174, 0.5], [0, 2360, 0.25], [0.11, 1568, 0.45], [0.11, 3150, 0.2], [0.25, 1760, 0.3]]) { const w = t - a; if (w > 0) x += Math.sin(2 * Math.PI * f * w) * Math.exp(-w * 5.5) * k * Math.min(1, w * 400); } o[i] = x; } });
