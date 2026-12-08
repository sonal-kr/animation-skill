// Composes the original audio for Warm Stars Part 1, entirely in code (no samples, no licensing):
//   public/warm-stars/audio/music-p1.wav   "Distant Light" bed (stereo, 48 kHz)
//   public/warm-stars/audio/sfx-*.wav      synthesized whoosh / boom / roar / rustle / chime / swell
// Deterministic: seeded PRNG, so every run writes identical files.
// Usage: node scripts/compose-warm-stars-audio.mjs
import fs from "node:fs";
import path from "node:path";

const SR = 48000;
const OUT = path.resolve("public/warm-stars/audio");
fs.mkdirSync(OUT, { recursive: true });

// ── helpers ──────────────────────────────────────────────────────────────────
function mulberry32(a) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);

function biquad(type, f0, q) {
  const w = (2 * Math.PI * f0) / SR, c = Math.cos(w), s = Math.sin(w), al = s / (2 * q);
  let b0, b1, b2, a0, a1, a2;
  if (type === "lp") { b0 = (1 - c) / 2; b1 = 1 - c; b2 = (1 - c) / 2; a0 = 1 + al; a1 = -2 * c; a2 = 1 - al; }
  else if (type === "hp") { b0 = (1 + c) / 2; b1 = -(1 + c); b2 = (1 + c) / 2; a0 = 1 + al; a1 = -2 * c; a2 = 1 - al; }
  else { b0 = al; b1 = 0; b2 = -al; a0 = 1 + al; a1 = -2 * c; a2 = 1 - al; } // band-pass
  return { b0: b0 / a0, b1: b1 / a0, b2: b2 / a0, a1: a1 / a0, a2: a2 / a0, x1: 0, x2: 0, y1: 0, y2: 0 };
}
function run(f, x) {
  const y = f.b0 * x + f.b1 * f.x1 + f.b2 * f.x2 - f.a1 * f.y1 - f.a2 * f.y2;
  f.x2 = f.x1; f.x1 = x; f.y2 = f.y1; f.y1 = y;
  return y;
}
/** time-varying filter: re-designs coefficients every 64 samples, keeping state */
function sweep(type, q, cutoffAt) {
  let f = biquad(type, cutoffAt(0), q);
  return (x, i) => {
    if (i % 64 === 0) { const n = biquad(type, Math.max(30, Math.min(SR * 0.45, cutoffAt(i / SR))), q); Object.assign(f, { b0: n.b0, b1: n.b1, b2: n.b2, a1: n.a1, a2: n.a2 }); }
    return run(f, x);
  };
}

function writeWav(file, channels) {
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

// ── music: "Distant Light" (Part 1, 41 s) ────────────────────────────────────
function music() {
  const DUR = 41.5, N = Math.round(DUR * SR);
  const L = new Float32Array(N), R = new Float32Array(N);
  const add = (i, v, pan = 0) => { if (i >= 0 && i < N) { L[i] += v * 0.5 * (1 - pan); R[i] += v * 0.5 * (1 + pan); } };
  const BEAT = 60 / 72;
  const BAR = BEAT * 4;
  // D major colours: Dmaj9 – Bm9 – Gmaj7(#11) – A6sus
  const chords = [
    [50, 57, 62, 66, 69, 76],
    [47, 54, 61, 62, 66, 73],
    [43, 54, 59, 62, 66, 73],
    [45, 52, 59, 61, 64, 71],
  ];
  const CH = BAR * 2; // two bars per chord
  // pad
  for (let ci = 0; ci * CH < DUR; ci++) {
    const notes = chords[ci % 4];
    const t0 = ci * CH, t1 = t0 + CH + 2.2;
    for (let v = 0; v < notes.length; v++) {
      const f0 = midi(notes[v]);
      const pan = ((v % 3) - 1) * 0.5;
      for (let i = Math.floor(t0 * SR); i < Math.min(N, t1 * SR); i++) {
        const t = i / SR - t0;
        const env = Math.min(1, t / 1.6) * Math.min(1, Math.max(0, (CH + 2.2 - t) / 2.2));
        let s = 0;
        for (let h = 1; h <= 5; h++) {
          const det = 1 + (h % 2 ? 0.0018 : -0.0014);
          s += (Math.sin(2 * Math.PI * f0 * h * det * t + v) + Math.sin(2 * Math.PI * f0 * h / det * t)) / (h * h * 1.6);
        }
        const lfo = 0.85 + 0.15 * Math.sin(2 * Math.PI * 0.11 * (i / SR) + v);
        add(i, s * env * lfo * 0.05 * (v < 1 ? 1.3 : 1), pan);
      }
    }
  }
  // intro fade + "made up" thinning
  const master = (t) => Math.min(1, t / 2.2) * (t < 36.6 ? 1 : Math.max(0.12, 1 - (t - 36.6) / 1.4));
  for (let i = 0; i < N; i++) { const m = master(i / SR); L[i] *= m; R[i] *= m; }
  // pulse plucks (from the launch scene on), lift on "away", 16ths during the time-lapse
  const pluck = (t0, n, amp, pan) => {
    const f0 = midi(n);
    for (let i = Math.floor(t0 * SR); i < Math.min(N, (t0 + 1.2) * SR); i++) {
      const t = i / SR - t0;
      const e = Math.exp(-t * 5.5) * Math.min(1, t * 400);
      add(i, (Math.sin(2 * Math.PI * f0 * t) + 0.35 * Math.sin(4 * Math.PI * f0 * t) + 0.12 * Math.sin(6 * Math.PI * f0 * t)) * e * amp, pan);
    }
  };
  for (let t = 16.4; t < 36.6; t += BEAT / 2) {
    const ci = Math.floor(t / CH) % 4, ch = chords[ci];
    const k = Math.round((t - 16.4) / (BEAT / 2));
    const lift = t >= 21.45 ? 1 : 0;
    pluck(t, ch[2 + (k % 3)] + 12 * lift * (k % 2), 0.05 + 0.025 * lift, (k % 2 ? 0.4 : -0.4));
    if (t >= 33.9 && t < 36.5) pluck(t + BEAT / 4, ch[3 + (k % 2)] + 12, 0.04, 0.6);
  }
  // shimmer bells: the lift and the starlight
  const bell = (t0, n, amp) => {
    const f0 = midi(n);
    for (let i = Math.floor(t0 * SR); i < Math.min(N, (t0 + 3) * SR); i++) {
      const t = i / SR - t0;
      const s = [1, 2.76, 5.4].reduce((a, r, j) => a + Math.sin(2 * Math.PI * f0 * r * t) * Math.exp(-t * (2 + j * 2.2)) / (j + 1), 0);
      add(i, s * amp * Math.min(1, t * 300), 0.3);
    }
  };
  bell(21.45, 81, 0.05); bell(21.7, 85, 0.035); bell(28.6, 88, 0.045); bell(28.9, 81, 0.035);
  // the held note left after "made up"
  for (let i = Math.floor(36.6 * SR); i < N; i++) {
    const t = i / SR - 36.6;
    const e = Math.min(1, t / 0.4) * Math.max(0, 1 - t / 4.8);
    add(i, Math.sin(2 * Math.PI * midi(69) * t + 0.004 * Math.sin(2 * Math.PI * 5 * t) * 40) * e * 0.06, 0);
  }
  // sub root, gently
  for (let i = 0; i < N; i++) {
    const t = i / SR, ci = Math.floor(t / CH) % 4;
    add(i, Math.sin(2 * Math.PI * midi(chords[ci][0] - 12) * t) * 0.035 * master(t), 0);
  }
  writeWav("music-p1.wav", [L, R]);
}

// ── SFX ──────────────────────────────────────────────────────────────────────
function sfx(name, dur, fn) {
  const N = Math.round(dur * SR), out = new Float32Array(N);
  fn(out, N);
  writeWav(name, [out]);
}
music();

sfx("sfx-whoosh.wav", 1.4, (o, N) => {
  const r = mulberry32(11);
  const bp = sweep("bp", 1.1, (t) => (t < 0.55 ? 300 + (t / 0.55) * 2200 : 2500 - ((t - 0.55) / 0.85) * 1900));
  for (let i = 0; i < N; i++) {
    const t = i / SR, e = t < 0.55 ? Math.pow(t / 0.55, 2) : Math.exp(-(t - 0.55) * 4.5);
    o[i] = bp(r() * 2 - 1, i) * e;
  }
});
sfx("sfx-boom.wav", 2.0, (o, N) => {
  const r = mulberry32(22), lp = biquad("lp", 260, 0.8);
  let ph = 0;
  for (let i = 0; i < N; i++) {
    const t = i / SR, f = 38 + 34 * Math.exp(-t * 3);
    ph += (2 * Math.PI * f) / SR;
    o[i] = Math.sin(ph) * Math.exp(-t * 1.7) * Math.min(1, t * 200) + run(lp, r() * 2 - 1) * Math.exp(-t * 6) * 0.9;
  }
});
sfx("sfx-roar.wav", 2.6, (o, N) => {
  const r = mulberry32(33);
  const lp = sweep("lp", 0.9, (t) => 220 + 1500 * Math.exp(-t * 1.4));
  for (let i = 0; i < N; i++) {
    const t = i / SR, e = Math.min(1, t / 0.06) * Math.exp(-t * 1.1);
    const crackle = r() > 0.9985 ? (r() * 2 - 1) * 2 : 0;
    o[i] = (lp(r() * 2 - 1, i) + crackle * Math.exp(-t * 2)) * e + Math.sin(2 * Math.PI * 46 * t) * e * 0.4;
  }
});
sfx("sfx-rustle.wav", 1.5, (o, N) => {
  const r = mulberry32(44);
  const grains = Array.from({ length: 46 }, () => ({ t: Math.pow(r(), 0.8) * 1.25, d: 0.015 + r() * 0.035, a: 0.3 + r() * 0.7, f: 2200 + r() * 3200 }));
  for (const g of grains) {
    const bp = biquad("bp", g.f, 1.6);
    const i0 = Math.floor(g.t * SR), n = Math.floor(g.d * SR);
    for (let k = 0; k < n && i0 + k < N; k++) o[i0 + k] += run(bp, r() * 2 - 1) * Math.sin((Math.PI * k) / n) * g.a;
  }
});
sfx("sfx-chime.wav", 2.6, (o, N) => {
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    o[i] = [1, 2.76, 5.4, 8.93].reduce((a, rr, j) => a + Math.sin(2 * Math.PI * 1318.5 * rr * t) * Math.exp(-t * (1.6 + j * 1.9)) / (j + 1), 0) * Math.min(1, t * 500);
  }
});
sfx("sfx-swell.wav", 1.7, (o, N) => {
  const r = mulberry32(55), hp = biquad("hp", 900, 0.7);
  let ph = 0;
  for (let i = 0; i < N; i++) {
    const t = i / SR, rise = Math.pow(Math.min(1, t / 1.2), 2), cut = t > 1.2 ? Math.exp(-(t - 1.2) * 14) : 1;
    ph += (2 * Math.PI * (900 - 560 * Math.min(1, t / 1.3))) / SR;
    const trem = 0.75 + 0.25 * Math.sin(2 * Math.PI * 9 * t);
    o[i] = (run(hp, r() * 2 - 1) * 0.6 + Math.sin(ph) * 0.5) * rise * cut * trem;
  }
});
