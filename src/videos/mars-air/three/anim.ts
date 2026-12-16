/** Frame → value helpers (pure, deterministic). Springs come from the kit; camera paths are C1-smooth splines. */
import { springAt, type SpringPreset } from "../../../components/hybrid-kit";

export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
/** smootherstep between two frames */
export const ss = (f: number, a: number, b: number) => { const x = clamp01((f - a) / (b - a)); return x * x * x * (x * (x * 6 - 15) + 10); };
export const sp = (f: number, at: number, preset: SpringPreset = "HEAVY_SLAM") => springAt(f, 60, preset, at);
/** in at a, out at b */
export const inOut = (f: number, a: number, b: number, e = 18) => ss(f, a, a + e) * (1 - ss(f, b, b + e));
export const pulse = (f: number, at: number, decay = 14) => (f < at ? 0 : Math.exp(-(f - at) / decay) * Math.min(1, (f - at + 1) / 3));
export const rnd = (s: number) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const wob = (f: number, seed: number, period = 120) => Math.sin((f / period) * Math.PI * 2 + seed * 7.13) * 0.6 + Math.sin((f / (period * 0.617)) * Math.PI * 2 + seed * 3.7) * 0.4;

export type Key = { f: number; v: number[] };
/** Non-uniform cubic Hermite through keys (finite-difference tangents): continuous position AND velocity. */
export function track(keys: Key[], f: number): number[] {
  const n = keys.length;
  if (f <= keys[0].f) return keys[0].v;
  if (f >= keys[n - 1].f) return keys[n - 1].v;
  let i = 0;
  while (f > keys[i + 1].f) i++;
  const tan = (j: number, d: number) => {
    if (j === 0 || j === n - 1) return 0;
    const a = keys[j - 1], b = keys[j], c = keys[j + 1];
    const s0 = (b.v[d] - a.v[d]) / (b.f - a.f), s1 = (c.v[d] - b.v[d]) / (c.f - b.f);
    if (s0 * s1 <= 0) return 0; // monotone: no wobble past a held key
    const m = (s0 * (c.f - b.f) + s1 * (b.f - a.f)) / (c.f - a.f);
    return Math.sign(m) * Math.min(Math.abs(m), 2.5 * Math.min(Math.abs(s0), Math.abs(s1)));
  };
  const a = keys[i], b = keys[i + 1], h = b.f - a.f, t = (f - a.f) / h, t2 = t * t, t3 = t2 * t;
  return a.v.map((_, d) => (2 * t3 - 3 * t2 + 1) * a.v[d] + (t3 - 2 * t2 + t) * h * tan(i, d) + (-2 * t3 + 3 * t2) * b.v[d] + (t3 - t2) * h * tan(i + 1, d));
}
