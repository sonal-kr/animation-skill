// Original audio for Mars Air Part 3 (global frames 5197–7728), all synthesised.  node scripts/compose-mars-air-audio-p3.mjs
//   music-p3.wav: t = 0 at global 5197.  THE GAME theme: a sly plucked figure over a clock; the REFEREE is an open fifth with no third (it takes no side).
import { SR, mulberry32, biquad, run, sweep, sfx, setOut } from "./audio-lib.mjs";
import { studio } from "./mars-kit.mjs";
setOut("public/mars-air/audio");
const g = (f) => (f - 5197) / 60, M = studio(44.6);
const { pad, pluck, box, bass, taiko, hat, snap, clock, boom, riser, choir, gliss, brass } = M;

// the seat, the window, the climb
pad(-1, g(5262), [43, 50, 57, 59, 64], 0.013, { att: 0.1, rel: 0.8, bright: 1000 }); riser(g(5214), g(5300), 0.13, 61);
boom(g(5304), 0.24); choir(g(5296), g(5400), [50, 57, 62, 66, 69], 0.011); pad(g(5296), g(5740), [38, 50, 57, 62, 66], 0.011, { att: 0.5, rel: 0.8, bright: 1500 });
[74, 78, 81, 86].forEach((n, i) => box(g(5318) + i * 0.09, n, 0.036, -0.4 + i * 0.27));
// one Mars becomes three
[[0, 69, -0.7], [5, 74, 0], [10, 78, 0.7]].forEach(([d, n, p]) => { box(g(5380 + d), n, 0.06, p); pluck(g(5380 + d), n - 12, 0.04, p, 4); }); taiko(g(5380), 0.2);
// the game figure, 116 bpm
const B = 60 / 116, fig = [62, 65, 69, 65, 67, 70, 69, 65], bs = [38, 38, 34, 36];
const game = (t0, t1, amp, lift = 0) => { for (let k = 0; t0 + (k * B) / 2 < t1; k++) { const t = t0 + (k * B) / 2; pluck(t, fig[k % 8] + lift, amp, k % 2 ? 0.4 : -0.4, 8); if (k % 4 === 0) { bass(t, bs[Math.floor(k / 8) % 4], amp * 3, B * 0.5); clock(t, 0.03, 1); } if (k % 4 === 2) { snap(t, amp * 4); clock(t, 0.024, 0); } if (k % 2) hat(t, 0.016, 0.3); } };
game(g(5412), g(5742), 0.026); [5490, 5551, 5635].forEach((f, j) => [0, 1, 2].forEach((i) => box(g(f) + i * 0.083, [74, 77, 81][j] + [0, 4, 7][i], 0.034, -0.6 + i * 0.6)));
// eight turns: eight chimes up the scale
for (let i = 0; i < 8; i++) { const f = [5822, 5830, 5840, 5848, 5856, 5868, 5880, 5892][i]; box(g(f), [62, 64, 65, 67, 69, 70, 72, 74][i] + 12, 0.05, -0.6 + i * 0.17); taiko(g(f), 0.05 + i * 0.012, 90); }
for (let k = 0, t = g(5752); t < g(5960); k++, t += 0.13) clock(t, 0.028, k % 2); pad(g(5750), g(5960), [38, 45, 53, 57, 60], 0.01, { att: 0.3, rel: 0.6, bright: 1100 }); boom(g(5896), 0.16);
// each AI answers with its own sound
[77, 81, 84].forEach((n, i) => box(g(5966) + i * 0.1, n, 0.036, -0.7)); brass(g(5990), [37, 44, 49], 0.016, 0.3); [69, 76, 81].forEach((n, i) => pluck(g(6010) + i * 0.07, n, 0.036, 0.7, 6));
game(g(6030), g(6232), 0.022, 0); [0, 1, 2].forEach((i) => taiko(g(6084 + i * 9), 0.12, 80));
// ── referee: open fifths, perfectly level ──
choir(g(6246), g(6570), [48, 55, 60, 67], 0.013); pad(g(6246), g(6590), [36, 48, 55], 0.013, { att: 0.4, rel: 0.8, bright: 700 }); boom(g(6262), 0.2); [72, 79, 84].forEach((n, i) => box(g(6326) + i * 0.1, n, 0.04, -0.3 + i * 0.3));
taiko(g(6384), 0.22); for (let k = 0, t = g(6400); t < g(6476); k++, t += 0.055) clock(t, 0.02 + k * 0.0006, 1); box(g(6476), 79, 0.05); for (let k = 0, t = g(6490); t < g(6584); k++, t += B) clock(t, 0.03, k % 2);
// ── the die: held breath ──
pad(g(6590), g(6750), [26, 38, 39], 0.018, { att: 0.8, rel: 0.15, bright: 520 }); for (let k = 0, t = g(6600); t < g(6742); k++, t += 0.075) taiko(t, 0.012 + k * 0.0012, 120); riser(g(6660), g(6744), 0.1, 71);
const run1 = (a, b) => { for (let t = g(a), k = 0; t < g(b) - 0.08; k++) { const u = (t - g(a)) / (g(b) - g(a)); hat(t, 0.05 * (1 - u * 0.5), k % 2 ? 0.3 : -0.3); if (k % 3 === 0) taiko(t, 0.05, 110); t += 0.07 + u * u * 0.2; } pad(g(a), g(b), [38, 50, 56], 0.009, { att: 0.2, rel: 0.1, bright: 900 }); };
run1(6770, 6888); [62, 66, 69, 74].forEach((n, i) => { brass(g(6892), [n - 12], 0.022, 0.4); box(g(6892) + i * 0.05, n + 12, 0.045, -0.4 + i * 0.27); }); taiko(g(6892), 0.24);
game(g(6912), g(6984), 0.02); run1(7004, 7082);
[62, 66, 69, 74, 78, 81, 86, 90, 93].forEach((n, i) => box(g(7086) + i * 0.045, n, 0.05, -0.8 + i * 0.2)); brass(g(7086), [38, 50, 57, 62, 66], 0.034, 0.9); boom(g(7086), 0.26); choir(g(7086), g(7150), [62, 66, 69, 74], 0.013);
riser(g(7150), g(7196), 0.06, 77); run1(7206, 7274);
brass(g(7280), [26, 32, 38, 44, 47], 0.05, 1.3); boom(g(7280), 0.4); taiko(g(7280), 0.4, 40); gliss(g(7284), g(7330), 62, 26, 0.05, 0.6);
pad(g(7320), g(7420), [26, 38, 44], 0.012, { att: 0.3, rel: 0.5, bright: 420 }); for (let k = 0, t = g(7336); t < g(7410); k++, t += 0.11) clock(t, 0.026, 1);
// ── filed, locked, hands off ──
pad(g(7420), g(7660), [36, 48, 55, 58], 0.01, { att: 0.4, rel: 0.6, bright: 760 }); [0, 1, 2].forEach((i) => { taiko(g(7455 + i * 11), 0.14, 95); pluck(g(7455 + i * 11), [60, 63, 67][i], 0.036, -0.4 + i * 0.4, 6); }); brass(g(7513), [36, 43, 48], 0.034, 0.35); boom(g(7513), 0.2);
[[7560, 72], [7576, 70], [7600, 67], [7618, 66], [7634, 67], [7646, 70]].forEach(([f, n], i) => pluck(g(f), n, 0.04, i % 2 ? 0.4 : -0.2, 7)); taiko(g(7662), 0.26, 70); brass(g(7680), [43, 50], 0.02, 0.12); brass(g(7692), [38, 45], 0.028, 0.5); [0, 1].forEach((i) => box(g(7702) + i * 0.12, [74, 69][i], 0.034, 0.2));
pad(g(7690), g(7728), [38, 50, 57], 0.01, { att: 0.2, rel: 2, bright: 800 });
M.finish("music-p3.wav", 0.28, 1.5);

// a heavy numbered ball on two steel rails: facet clicks slow down as it does
const roll = (name, dur) => sfx(name, dur + 0.5, (o, N) => { const r = mulberry32(81), bp = biquad("bp", 520, 1.3), hp = biquad("hp", 2300, 0.8); let nx = 0, t0 = -1, a = 0, f = 900; for (let i = 0; i < N; i++) { const t = i / SR, u = Math.min(1, t / dur), v = (1 - u) ** 0.9, n = r() * 2 - 1; if (t >= nx && u < 0.985) { t0 = t; a = 0.5 + 0.5 * v; f = 780 + r() * 900; nx = t + 0.016 + 0.11 * u * u + r() * 0.008; } const w = t - t0; o[i] = run(bp, n) * 1.1 * v + (Math.sin(2 * Math.PI * f * w) * 0.6 + run(hp, n) * 0.5) * Math.exp(-w * 130) * a * (t0 >= 0 ? 1 : 0) + (u >= 1 ? Math.sin(2 * Math.PI * 210 * (t - dur)) * Math.exp(-(t - dur) * 26) * 0.5 : 0); } });
roll("sfx-roll1.wav", 2.1); roll("sfx-roll2.wav", 1.35); roll("sfx-roll3.wav", 1.22);
// the ball dropping onto the rails
sfx("sfx-diedrop.wav", 0.9, (o, N) => { const r = mulberry32(82), lp = biquad("lp", 1500, 0.9); for (let i = 0; i < N; i++) { const t = i / SR; const hit = (t1, k) => (t < t1 ? 0 : (run(lp, r() * 2 - 1) * Math.exp(-(t - t1) * 50) + Math.sin(2 * Math.PI * 96 * (t - t1)) * Math.exp(-(t - t1) * 13) + 0.4 * Math.sin(2 * Math.PI * 1240 * (t - t1)) * Math.exp(-(t - t1) * 30)) * k); o[i] = hit(0, 1) + hit(0.36, 0.45) + hit(0.56, 0.2); } });
// out of the atmosphere
sfx("sfx-ascent.wav", 2.4, (o, N) => { const r = mulberry32(83), bp = sweep("bp", 0.9, (t) => 260 + 2600 * (t / 1.6) ** 2 * Math.exp(-Math.max(0, t - 1.5) * 3)); for (let i = 0; i < N; i++) { const t = i / SR, e = t < 1.5 ? (t / 1.5) ** 1.4 : Math.exp(-(t - 1.5) * 4); o[i] = bp(r() * 2 - 1, i) * e * 1.2 + Math.sin(2 * Math.PI * (50 + 30 * t) * t) * e * 0.4; } });
// disaster: alarm over a cracked sub
sfx("sfx-disaster.wav", 2.0, (o, N) => { const r = mulberry32(84), lp = biquad("lp", 500, 0.9); for (let i = 0; i < N; i++) { const t = i / SR, sq = Math.sign(Math.sin(2 * Math.PI * (t % 0.36 < 0.18 ? 466 : 370) * t)); o[i] = run(lp, r() * 2 - 1) * Math.exp(-t * 5) * 1.8 + Math.sin(2 * Math.PI * (30 * t + 2.4 * (1 - Math.exp(-t * 9)))) * Math.exp(-t * 2.2) + sq * 0.13 * Math.min(1, t * 20) * Math.exp(-t * 1.3); } });
// padlock and steel bar
sfx("sfx-lockbar.wav", 0.8, (o, N) => { const r = mulberry32(85), bp = biquad("bp", 1500, 1); for (let i = 0; i < N; i++) { const t = i / SR; const c = (a, k, f) => (t < a ? 0 : (run(bp, r() * 2 - 1) * Math.exp(-(t - a) * 60) * 1.4 + Math.sin(2 * Math.PI * f * (t - a)) * Math.exp(-(t - a) * 9) * 0.4 + Math.sin(2 * Math.PI * 74 * (t - a)) * Math.exp(-(t - a) * 16)) * k); o[i] = c(0, 1, 640) + c(0.12, 0.7, 980); } });
