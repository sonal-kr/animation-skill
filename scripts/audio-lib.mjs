// Shared synthesis helpers for the Warm Stars audio composers (deterministic, no samples).
import fs from "node:fs";
import path from "node:path";

export const SR = 48000;
export let OUT = path.resolve("public/warm-stars/audio");
fs.mkdirSync(OUT, { recursive: true });
/** write into another video's audio folder (e.g. public/only-one/audio) */
export function setOut(dir) {
  OUT = path.resolve(dir);
  fs.mkdirSync(OUT, { recursive: true });
}

// ── helpers ──────────────────────────────────────────────────────────────────
export function mulberry32(a) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);

export function biquad(type, f0, q) {
  const w = (2 * Math.PI * f0) / SR, c = Math.cos(w), s = Math.sin(w), al = s / (2 * q);
  let b0, b1, b2, a0, a1, a2;
  if (type === "lp") { b0 = (1 - c) / 2; b1 = 1 - c; b2 = (1 - c) / 2; a0 = 1 + al; a1 = -2 * c; a2 = 1 - al; }
  else if (type === "hp") { b0 = (1 + c) / 2; b1 = -(1 + c); b2 = (1 + c) / 2; a0 = 1 + al; a1 = -2 * c; a2 = 1 - al; }
  else { b0 = al; b1 = 0; b2 = -al; a0 = 1 + al; a1 = -2 * c; a2 = 1 - al; } // band-pass
  return { b0: b0 / a0, b1: b1 / a0, b2: b2 / a0, a1: a1 / a0, a2: a2 / a0, x1: 0, x2: 0, y1: 0, y2: 0 };
}
export function run(f, x) {
  const y = f.b0 * x + f.b1 * f.x1 + f.b2 * f.x2 - f.a1 * f.y1 - f.a2 * f.y2;
  f.x2 = f.x1; f.x1 = x; f.y2 = f.y1; f.y1 = y;
  return y;
}
/** time-varying filter: re-designs coefficients every 64 samples, keeping state */
export function sweep(type, q, cutoffAt) {
  let f = biquad(type, cutoffAt(0), q);
  return (x, i) => {
    if (i % 64 === 0) { const n = biquad(type, Math.max(30, Math.min(SR * 0.45, cutoffAt(i / SR))), q); Object.assign(f, { b0: n.b0, b1: n.b1, b2: n.b2, a1: n.a1, a2: n.a2 }); }
    return run(f, x);
  };
}

export function writeWav(file, channels) {
  const n = channels[0].length, ch = channels.length;
  let peak = 1e-9;
  for (const c of channels) for (let i = 0; i < n; i++) peak = Math.max(peak, Math.abs(c[i]));
  const g = 0.708 / peak; // normalise to −3 dBFS
  const buf = Buffer.alloc(44 + n * ch * 2);
  buf.write("RIFF", 0); buf.writeUInt32LE(36 + n * ch * 2, 4); buf.write("WAVE", 8);
  buf.write("fmt ", 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(ch, 22);
  buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * ch * 2, 28); buf.writeUInt16LE(ch * 2, 32); buf.writeUInt16LE(16, 34);
  buf.write("data", 36); buf.writeUInt32LE(n * ch * 2, 40);
  let o = 44;
  for (let i = 0; i < n; i++) for (let c = 0; c < ch; c++) { buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, channels[c][i] * g)) * 32767), o); o += 2; }
  fs.writeFileSync(path.join(OUT, file), buf);
  console.log("wrote", file, (buf.length / 1e6).toFixed(2), "MB");
}

export function sfx(name, dur, fn) {
  const N = Math.round(dur * SR), out = new Float32Array(N);
  fn(out, N);
  writeWav(name, [out]);
}
