/** The camera rail: key frames → spline, with accelerations softened by a short bell-shaped average (still a pure function of the frame). */
import { track, type Key } from "../../mars-air/three/anim";
const BELL = Array.from({ length: 13 }, (_, i) => Math.exp(-(((i - 6) * 3.4) ** 2) / (2 * 9.5 ** 2))), SUM = BELL.reduce((a, b) => a + b, 0);
/** `hold`: frames where the set is swapped behind a full cover; the average never mixes keys from both sides of one */
export function glideCam(keys: Key[], f: number, hold: number[] = []) {
  const lo = Math.max(-Infinity, ...hold.filter((h) => h <= f)), hi = Math.min(Infinity, ...hold.filter((h) => h > f)), o = new Array(7).fill(0) as number[];
  const seg = hold.length ? keys.filter((k) => k.f >= lo && k.f < hi) : keys;
  BELL.forEach((w, i) => track(seg, f + (i - 6) * 3.4).forEach((v, d) => (o[d] += (v * w) / SUM)));
  return o;
}
