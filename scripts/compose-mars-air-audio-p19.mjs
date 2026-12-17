// Original audio for Mars Air Part 19 (global frames 47156–49648).  node scripts/compose-mars-air-audio-p19.mjs
import { mulberry32, biquad, run, sfx, setOut, SR } from "./audio-lib.mjs";
import { studio } from "./mars-kit.mjs";
setOut("public/mars-air/audio");
const g = (f) => (f - 47156) / 60, M = studio(43);
const { pad, pluck, box, bass, taiko, hat, snap, clock, boom, riser, choir, gliss, brass } = M;
// ── the key theme again, and this time it has company ──
pad(-1, g(47190), [38, 45, 50, 57], 0.012, { att: 0.1, rel: 0.6, bright: 900 }); { const B = 60 / 108, t0 = g(47192); for (let k = 0; t0 + (k * B) / 2 < g(47502); k++) { const t = t0 + (k * B) / 2, bar = Math.floor(k / 8) % 4, r = [41, 46, 38, 48][bar]; if (k % 2 === 0) bass(t, r, 0.062, B * 0.6); pluck(t, r + [24, 28, 31, 36, 40, 36, 31, 28][k % 8], 0.032, k % 2 ? 0.4 : -0.4, 6); if (k % 2) hat(t, 0.024, 0.2); if (k % 8 === 0) taiko(t, 0.1, 58); if (k % 8 === 4) snap(t, 0.1); } pad(g(47200), g(47505), [53, 57, 60, 65], 0.011, { att: 0.5, rel: 0.3, bright: 1500 }); } for (let i = 0; i < 12; i++) box(g(47372 + i * 6), 72 + [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19][i], 0.024, -0.7 + i * 0.12);
const tense = (a, b, amp = 1) => { pad(g(a), g(b), [26, 38, 39], 0.014 * amp, { att: 0.2, rel: 0.12, bright: 480 }); for (let t = g(a), k = 0; t < g(b) - 0.05; k++) { const u = (t - g(a)) / (g(b) - g(a)); clock(t, 0.034 * amp, k % 2); if (k % 4 === 0) taiko(t, (0.05 + 0.05 * u) * amp, 100); t += 0.085 + u * u * 0.2; } };
tense(47512, 47638, 1); boom(g(47646), 0.2); brass(g(47646), [41, 53, 57, 60, 65], 0.036, 0.9); for (let i = 0; i < 16; i++) pluck(g(47698) + i * 0.05, 65 + [0, 4, 7, 12, 16, 19, 24, 28][i % 8], 0.036, Math.sin(i) * 0.7, 5); choir(g(47696), g(47790), [60, 65, 69], 0.013);
// stepping down: two footsteps and a bow; then the reserve, seven small bells
pad(g(47740), g(47900), [41, 48, 53, 57, 60], 0.014, { att: 0.4, rel: 0.6, bright: 1100 }); [47780, 47806].forEach((f, i) => { taiko(g(f), 0.16, 56 - i * 6); bass(g(f), 41 - i * 5, 0.06, 0.3); }); [77, 72, 69, 65].forEach((n, i) => box(g(47824) + i * 0.2, n, 0.034, -0.3 + i * 0.2));
pad(g(47896), g(48160), [38, 45, 50, 57, 62], 0.013, { att: 0.5, rel: 0.6, bright: 1200 }); for (let i = 0; i < 6; i++) gliss(g(47910 + i * 10), g(47940 + i * 10), 69 - i, 57 - i, 0.008, 1); boom(g(48010), 0.2); for (let i = 0; i < 7; i++) box(g(48058 + i * 6 + 36), [65, 69, 72, 76, 77, 81, 84][i] + 12, 0.032, -0.7 + i * 0.23); brass(g(48110), [50, 57, 62], 0.022, 0.7);
// ── and Cinder? the light goes round, until it doesn't ──
pad(g(48146), g(48460), [25, 37, 44, 49, 56], 0.016, { att: 0.5, rel: 0.1, bright: 700 }); for (let t = g(48170), k = 0; t < g(48446); k++, t += 0.898) { box(t, k % 2 ? 80 : 85, 0.02, k % 2 ? 0.7 : -0.7); taiko(t, 0.08, 44); } brass(g(48242), [49, 56, 61], 0.018, 0.9); for (let i = 0; i < 6; i++) pluck(g(48340) + i * 0.2, 68 + i * 2, 0.018, 0.5, 6); riser(g(48400), g(48450), 0.07, 391); boom(g(48452), 0.3); gliss(g(48452), g(48530), 61, 25, 0.034, 0.7); pad(g(48470), g(48560), [23, 30, 35], 0.016, { att: 0.3, rel: 0.3, bright: 300 });
tense(48556, 48680, 1.1); brass(g(48686), [44, 51, 56], 0.028, 0.6); boom(g(48686), 0.14);
// by sight: engines, strings of notes holding the ship up
pad(g(48720), g(48850), [45, 52, 57, 61, 64], 0.015, { att: 0.5, rel: 0.4, bright: 1200 }); for (let i = 0, t = g(48730); t < g(48826); i++, t += 0.11) pluck(t, [69, 73, 76, 81, 76, 73][i % 6], 0.022 + i * 0.0006, i % 2 ? 0.5 : -0.5, 8); boom(g(48834), 0.32); brass(g(48835), [45, 52, 57, 61], 0.034, 0.8);
// ── the offer: for a moment both keys fit in one chord ──
pad(g(48880), g(49270), [37, 44, 49, 53, 56], 0.013, { att: 0.8, rel: 0.4, bright: 820 }); [[48943, 61], [48985, 65], [49024, 68]].forEach(([f, n], i) => box(g(f), n + 12, 0.032, -0.3 + i * 0.3)); pluck(g(49073), 77, 0.04, 0.4, 3); pluck(g(49123), 80, 0.034, 0.4, 3); pluck(g(49184), 73, 0.04, -0.4, 3); pluck(g(49242), 68, 0.034, -0.4, 3); choir(g(49184), g(49275), [56, 61, 65], 0.01);
tense(49284, 49414, 1.15); brass(g(49422), [37, 43, 49], 0.032, 0.6); boom(g(49422), 0.2);
// one word
pad(g(49466), g(49606), [25, 37], 0.013, { att: 0.6, rel: 0.02, bright: 380 }); for (let t = g(49500); t < g(49596); t += 0.52) { taiko(t, 0.14, 38); taiko(t + 0.14, 0.08, 38); } boom(g(49611), 0.4); taiko(g(49611), 0.34, 36); brass(g(49611), [25, 31, 37, 44], 0.046, 1.3);
M.finish("music-p19.wav", 0.32, 0.5);

// heavy lever, then every lamp at once
sfx("sfx-lever.wav", 1.8, (o, N) => { const r = mulberry32(401), lp = biquad("lp", 900, 0.9), bp = biquad("bp", 640, 5); let ph = 0; for (let i = 0; i < N; i++) { const t = i / SR, w = t - 0.3; let x = t < 0.32 ? run(bp, (r() * 2 - 1) * Math.max(0, Math.sin(t * 70)) ** 4) * 4 : 0; if (w > 0) { const f = 40 + 300 * Math.exp(-w * 3); ph += f / SR; x += run(lp, r() * 2 - 1) * Math.exp(-w * 34) * 2.6 + Math.sin(2 * Math.PI * 110 * w) * Math.exp(-w * 12) + (2 * (ph % 1) - 1) * 0.34 * Math.exp(-w * 2); } o[i] = x; } });
// the light turning
sfx("sfx-beaconturn.wav", 4.6, (o, N) => { const r = mulberry32(402), bp = biquad("bp", 480, 1.2); for (let i = 0; i < N; i++) { const t = i / SR, s = 0.5 + 0.5 * Math.sin(2 * Math.PI * t * 1.113); o[i] = (run(bp, r() * 2 - 1) * (0.3 + 1.1 * s ** 3) + Math.sin(2 * Math.PI * 98 * t) * 0.12 + Math.sin(2 * Math.PI * 196 * t) * 0.07 * s) * Math.min(1, t * 2) * Math.min(1, (4.6 - t) * 2); } });
