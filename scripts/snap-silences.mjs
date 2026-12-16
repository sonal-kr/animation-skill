// Snap word starts/ends out of real silences (cloud alignment drifts into pauses), and report pitch per speaker run.
// Usage: node scripts/snap-silences.mjs <audio.wav 16k mono> <timestamps.json>
import fs from "node:fs";
const [wav, ts] = process.argv.slice(2);
const b = fs.readFileSync(wav);
let o = 12; while (b.toString("latin1", o, o + 4) !== "data") o += 8 + b.readUInt32LE(o + 4);
const n = b.readUInt32LE(o + 4) >> 1, a = new Float32Array(n);
for (let i = 0; i < n; i++) a[i] = b.readInt16LE(o + 8 + i * 2) / 32768;
const SR = 16000, H = 160, rms = [];
for (let i = 0; i + H <= n; i += H) { let s = 0; for (let k = 0; k < H; k++) s += a[i + k] ** 2; rms.push(Math.sqrt(s / H)); }
const TH = 0.014, gaps = [];
for (let i = 0, st = -1; i <= rms.length; i++) { const q = i < rms.length && rms[i] < TH; if (q && st < 0) st = i; if (!q && st >= 0) { if (i - st >= 14) gaps.push([st / 100, i / 100]); st = -1; } }
const d = JSON.parse(fs.readFileSync(ts, "utf8"));
const W = d.words; let moved = 0;
W.forEach((w, i) => {
  const g = gaps.find(([s, e]) => w.start >= s - 0.06 && w.start < e);
  if (g && g[1] - w.start < 1.2) { const prevEnd = i ? W[i - 1].end : 0; if (g[1] > w.start) { w.start = +g[1].toFixed(3); moved++; } if (w.end <= w.start) w.end = +(w.start + 0.12).toFixed(3); if (prevEnd > g[0] + 0.02) W[i - 1].end = +Math.max(W[i - 1].start + 0.05, g[0]).toFixed(3); }
});
for (let i = 1; i < W.length; i++) if (W[i].start < W[i - 1].start) W[i].start = W[i - 1].start + 0.02;
fs.writeFileSync(ts, JSON.stringify(d, null, 0));
console.log("snapped", moved, "of", W.length, "| gaps", gaps.length, "| audio", (n / SR).toFixed(2));
const f0 = (s, e) => { const r = []; for (let t = s; t < e - 0.06; t += 0.04) { const i0 = Math.floor(t * SR), x = a.subarray(i0, i0 + 1000); let c0 = 0; for (const v of x) c0 += v * v; if (c0 / 1000 < 0.0009) continue; let best = 0, bk = 0; for (let k = 45; k < 250; k++) { let c = 0; for (let i = 0; i + k < 1000; i++) c += x[i] * x[i + k]; c /= (1000 - k) / 1000; if (c > best) { best = c; bk = k; } } if (best > 0.55 * c0) r.push(SR / bk); } r.sort((p, q) => p - q); return Math.round(r[r.length >> 1] || 0); };
let run = null; const runs = [];
for (const w of W) { if (!run || run.s !== w.speaker) { run = { s: w.speaker, a: w.start, b: w.end }; runs.push(run); } run.b = w.end; }
for (const r of runs) console.log(r.s.padEnd(9), r.a.toFixed(2), r.b.toFixed(2), "f0", f0(r.a, Math.min(r.b, r.a + 12)), "Hz");
