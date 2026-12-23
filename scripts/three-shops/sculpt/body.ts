/** Dressed bodies in one relaxed A-pose with joints, for heroes (fine) and crowds (coarse). */
import { box, cap, chain, cl, D, ell, fbm3, I, join, len, mix, noise3, polygonise, rigged, type Rigged, type S, saveRig, sm, sph, U, type V } from "./sdf";
import { hand } from "../../mercy/sculpt/people";
import { ADULT, J, KID, type Skeleton } from "../../../src/videos/three-shops/three/bones";
export const Z = { skin: 0, hair: 1, top: 2, low: 3, acc: 4, shoe: 5, white: 6, dark: 7, metal: 8, light: 9, glass: 10 } as const;
export interface Dress { fem?: number; big?: number; top: "jacket" | "coat" | "shirt" | "hoodie" | "dress" | "tunic" | "suit" | "cardigan"; hem: number; flare?: number; sleeve?: "long" | "short"; low?: "trousers" | "slim" | "bare" | "wide"; shoe?: "boot" | "sneaker" | "flat"; apron?: boolean; kid?: boolean; h: number; seed?: number; bag?: boolean }
const RELAX = { curl: [[0.32, 0.42, 0.25], [0.40, 0.48, 0.28], [0.48, 0.52, 0.30], [0.55, 0.55, 0.32]], spread: 0.3, thumb: [0.45, 0.25, 0.4] as V, stub: -0.05 };
const HAND = hand(RELAX, { skin: "#FFFFFF", nail: "#FFFFFF" });
const near = (p: V, a: V, b: V) => { const d: V = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = d[0] ** 2 + d[1] ** 2 + d[2] ** 2, t = ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1] + (p[2] - a[2]) * d[2]) / l, u = cl(t); return { t, d: len(p[0] - a[0] - d[0] * u, p[1] - a[1] - d[1] * u, p[2] - a[2] - d[2] * u) }; };
/** joints by place: chains with soft elbows and knees */
export const jointer = (K: Skeleton, skirt = 0, hem = 0) => (x: number, y: number, z: number, zone: number): [number, number][] => {
  const L = x >= 0, X = Math.abs(x), p: V = [X, y, z], k = K.tall / 1.76, u = near(p, K.sho, K.elb), f = near(p, K.elb, K.wri), hd = near(p, K.wri, [K.wri[0] + (K.wri[0] - K.elb[0]) * 0.75, K.wri[1] + (K.wri[1] - K.elb[1]) * 0.75, 0.02]), arm = Math.min(u.d, f.d, hd.d - 0.05 * k) / k, tor = len(X / 0.17, z / 0.12) * 0.17 / k;
  const inArm = zone === Z.skin && X > K.elb[0] ? 1 : y < K.sho[1] + 0.09 * k && zone !== Z.acc ? sm(0.075, 0.045, arm - (X > K.sho[0] ? 0.03 : 0)) * sm(K.sho[0] - 0.045 * k, K.sho[0] + 0.035 * k, X + (K.sho[1] - y) * 0.35) : 0, o: [number, number][] = [], W = (j: number, w: number) => o.push([j, w]);
  if (inArm > 0) { const e = sm(-0.16, 0.16, u.t > 0.8 ? f.t * (K.wri[1] - K.elb[1]) / (K.elb[1] - K.sho[1]) : u.t - 1), w = sm(0.93, 1.03, f.t); W(L ? J.uaL : J.uaR, inArm * (1 - e)); W(L ? J.faL : J.faR, inArm * e * (1 - w)); W(L ? J.haL : J.haR, inArm * e * w); }
  const b = 1 - inArm; if (b > 0) {
    const up = sm(K.hips[1] + 0.03 * k, K.chest[1] + 0.13 * k, y), nk = sm(K.head[1] - 0.035 * k, K.head[1] + 0.03 * k, y) * sm(0.11, 0.07, tor); W(J.head, b * nk); W(J.chest, b * up * (1 - nk)); const r = b * (1 - up) * (1 - nk);
    if (r > 0) { const leg = zone === Z.top || zone === Z.acc ? skirt * sm(K.hips[1], hem, y) * 0.92 : sm(K.leg[1] + 0.05 * k, K.leg[1] - 0.09 * k, y), l = zone === Z.top || zone === Z.acc ? sm(-0.09 * k, 0.09 * k, x) : x >= 0 ? 1 : 0, kn = (zone === Z.top || zone === Z.acc ? 0.55 : 1) * sm(K.kne[1] + 0.055 * k, K.kne[1] - 0.055 * k, y), an = zone === Z.top || zone === Z.acc ? 0 : sm(K.ank[1] + 0.035 * k, K.ank[1] - 0.005 * k, y);
      W(J.hips, r * (1 - leg)); for (const [side, w] of [[0, l], [3, 1 - l]] as const) { W(J.thL + side, r * leg * w * (1 - kn)); W(J.shL + side, r * leg * w * kn * (1 - an)); W(J.ftL + side, r * leg * w * kn * an); } }
  }
  return o;
};
export function body(name: string, o: Dress) {
  const K = o.kid ? KID : ADULT, k = K.tall / 1.76, F = o.fem ?? 0, B = o.big ?? 0, sd = o.seed ?? 1, long = o.sleeve !== "short", hem = o.hem, fl = o.flare ?? 0;
  const th = { jacket: 0.024, coat: 0.026, shirt: 0.012, hoodie: 0.028, dress: 0.012, tunic: 0.016, suit: 0.02, cardigan: 0.02 }[o.top], open = o.top === "jacket" || o.top === "coat" || o.top === "suit" || o.top === "cardigan";
  const W = (y: number) => y / k; // work in adult units
  const waistY = 1.08, inv = 1 / k;
  const torso = (x: number, y: number, z: number, t: number) => {
    let d = ell(x, y, z, [0, 1.255, -0.006], [0.158 - 0.016 * F + 0.03 * B + t, 0.175, 0.108 + 0.02 * B + t]); d = U(d, ell(x, y, z, [0, waistY, 0.004 + 0.03 * B], [0.136 - 0.022 * F + 0.05 * B + t, 0.17, 0.096 - 0.006 * F + 0.055 * B + t]), 0.11); d = U(d, ell(x, y, z, [0, 0.925, -0.006], [0.156 + 0.012 * F + 0.03 * B + t, 0.125, 0.115 + 0.03 * B + t]), 0.1);
    if (F) d = U(d, ell(x, y, z, [0, 1.245, 0.065], [0.125 + t, 0.066, 0.068 + t]), 0.06); d = U(d, cap(x, y, z, [0, 1.365, -0.012], [K.sho[0] / k - 0.022 - 0.012 * F, 1.338, -0.012], 0.052 + t * 0.6, 0.046 + t * 0.6), 0.07); return d;
  };
  const sho: V = [K.sho[0] / k - 0.008 * F, K.sho[1] / k, K.sho[2] / k], elb: V = K.elb.map((v) => v / k) as V, wri: V = K.wri.map((v) => v / k) as V, leg: V = K.leg.map((v) => v / k) as V, kne: V = K.kne.map((v) => v / k) as V, ank: V = K.ank.map((v) => v / k) as V;
  const ad: V = (() => { const l = len(wri[0] - elb[0], wri[1] - elb[1]); return [(wri[0] - elb[0]) / l, (wri[1] - elb[1]) / l, 0]; })(), hs = K.hand / k;
  const fold = (x: number, y: number, z: number) => { const s = sd * 3.7, e = Math.exp(-((len(x - elb[0], y - elb[1]) / 0.075) ** 2)), kn = Math.exp(-(((y - 0.5) / 0.08) ** 2)), an = Math.exp(-(((y - 0.13) / 0.07) ** 2)), wa = Math.exp(-(((y - (waistY - 0.03)) / 0.08) ** 2)); return (fbm3(x * 9 + s, y * 5, z * 9, 3) - 0.47) * 0.012 + (e * 0.0055 + kn * 0.005 + an * 0.007 + wa * 0.0045) * Math.sin(y * 105 + x * 34 + z * 40 + noise3(x * 12, y * 12 + s, z * 12) * 5) * 0.6; };
  const topF: S = (x0, y, z) => { const x = Math.abs(x0); let d = torso(x, y, z, th);
    if (hem < 0.86) { const t = cl((1.0 - y) / (1.0 - hem)), w = 0.158 + 0.014 * F + th + t * (0.045 + fl), g = len(x / 1.0, z / 0.82) - w - (fl > 0.05 ? 0.012 * t * Math.sin(Math.atan2(z, x0) * 9 + sd) : 0); d = U(d, Math.max(g * 0.82, y - 1.0, hem - 0.05 - y), 0.07); }
    const e2 = long ? wri : ([mix(sho[0], elb[0], 0.72), mix(sho[1], elb[1], 0.72), sho[2]] as V), rr = o.top === "hoodie" || o.top === "coat" || o.top === "jacket" ? 0.008 : 0; const arm = long ? chain(x, y, z, [sho, elb, wri], [0.052 + th * 0.7 - 0.006 * F, 0.041 + th * 0.6 + rr - 0.004 * F, 0.033 + th * 0.5 + rr * 0.8 - 0.003 * F], 0.03) : cap(x, y, z, sho, e2, 0.053 + th * 0.7, 0.056 + th * 0.7);
    const cut = (x - e2[0]) * ad[0] + (y - e2[1]) * ad[1] - (long ? -0.004 : 0); let q = I(arm, cut, 0.008); if (long) q = U(q, Math.max(len(arm + 0.001) - 0.007, Math.abs(cut + 0.022) - 0.016), 0.004); d = U(d, q, 0.045);
    d = I(d, hem - y - 0.006 * Math.sin(Math.atan2(z, x0) * 5 + sd), 0.01); d = D(d, ell(x, y, z, [0, 1.47, 0.02], [0.068, 0.055, 0.075]), 0.015); d += fold(x0, y, z);
    if (o.top === "hoodie") d = U(d, Math.abs(len(len(x / 1.05, (z + 0.045) / 1.0) - 0.088, (y - 1.425 + z * 0.35) / 1.2)) - 0.032, 0.03);
    else if (o.top !== "dress" && o.top !== "tunic") d = U(d, Math.max(len(len(x, z - 0.004) - 0.070, (y - 1.445 + z * 0.42) / 1.75) - 0.012, open || o.top === "shirt" ? 0.016 + (1.47 - y) * 0.25 - (z > 0 ? x : 9) : -9), 0.01);
    if (open) { const l = 0.012 + (o.top === "cardigan" ? 0.03 : o.top === "suit" || o.top === "coat" ? 0.05 : 0.018) * sm(1.12, 1.42, y); if (z > 0) d = D(d, Math.max(x - l, 0.03 - z, -(y - hem + 0.2)), 0.006); }
    if (o.top === "jacket") { for (const [px, py] of [[0.078, 1.245], [0.095, 1.045]]) d = U(d, Math.max(box(x, y, z, [px, py, 0.13], [0.034, 0.036, 0.05], 0.008), torso(x, y, z, th) - 0.008), 0.005); d = U(d, Math.max(torso(x, y, z, th + 0.006) , Math.abs(y - hem - 0.022) - 0.02), 0.006); }
    if (o.top === "hoodie") d = U(d, Math.max(torso(x, y, z, th + 0.009), Math.abs(y - 1.03) - 0.05, x - 0.105, -z), 0.012);
    return d; };
  const slim = o.low === "slim" ? 0 : o.low === "wide" ? 0.022 : o.low === "bare" ? -0.006 : 0.011;
  const lowF: S = (x0, y, z) => { const x = Math.abs(x0); let d = Math.max(torso(x, y, z, 0.004), y - 1.04); d = U(d, chain(x, y, z, [leg, kne, [ank[0], ank[1] + 0.02, ank[2]]], [0.083 + 0.006 * F + 0.02 * B + slim * 0.4, 0.055 + slim, o.low === "bare" ? 0.036 : 0.044 + slim * 1.25], 0.03), 0.05); return Math.max(d, 0.075 - y) + (o.low === "bare" ? 0 : fold(x0, y, z)); };
  const shoeF: S = (x0, y, z) => { const x = Math.abs(x0) - ank[0], bt = o.shoe === "boot"; let d = ell(x, y, z, [0, 0.050, 0.075], [0.047, 0.043, 0.105]); d = U(d, ell(x, y, z, [0, 0.055, -0.02], [0.041, 0.05, 0.055]), 0.04); if (o.shoe !== "flat") d = U(d, cap(x, y, z, [0, 0.07, -0.014], [0, bt ? 0.20 : 0.105, -0.014], 0.046, bt ? 0.053 : 0.045), 0.03); d = Math.max(d, 0.012 - y); return U(d, Math.max(len(x / 0.054, (z - 0.035) / 0.136) * 0.054 - 0.053, Math.abs(y - 0.012) - 0.012), 0.004); };
  const handF: S = (x0, y, z) => { const x = Math.abs(x0), px = x - wri[0], py = y - wri[1], pz = z - wri[2]; if (len(px, py, pz) > 0.3) return len(px, py, pz) - 0.2; /* y along the forearm, palm inwards, thumb forwards */ const Y = px * ad[0] + py * ad[1], P = px * ad[1] - py * ad[0]; return HAND.f(pz / hs, Y / hs, P / hs) * hs; };
  const armF: S = (x0, y, z) => { const x = Math.abs(x0); return long ? 9 : chain(x, y, z, [sho, elb, wri], [0.043, 0.037, 0.027], 0.03); };
  const neckF: S = (x, y, z) => cap(x, y, z, [0, 1.34, -0.012], [0, 1.5, 0], 0.052, 0.047);
  const innerF: S = (x, y, z) => (open ? torso(Math.abs(x), y, z, 0.006) : 9);
  const apF: S = (x0, y, z) => { if (!o.apron) return 9; const x = Math.abs(x0), y0 = 0.6, t = torso(x, Math.max(y, 0.95), z, th + 0.006), sk = y < 0.95 ? Math.min(t, len(x / 1.16, z) - 0.150 - (0.95 - y) * 0.05 - 0.004 * Math.sin(x0 * 60)) : t; let d = Math.max(sk - 0.008, y - 1.03, y0 - y, x - 0.168, 0.03 - z); d = U(d, Math.max(t - 0.008, y - 1.29, 0.98 - y, x - mix(0.150, 0.086, sm(1.06, 1.19, y)), 0.02 - z), 0.012); d = Math.min(d, Math.max(t - 0.007, Math.abs(y - 1.045) - 0.013)); d = Math.min(d, Math.max(t - 0.006, Math.abs(x - 0.07) - 0.011, 1.25 - y, y - 1.43)); return U(d, Math.max(sk - 0.014, Math.abs(y - 0.86) - 0.055, x - 0.085, 0.03 - z), 0.003); };
  const all: [S, number][] = [[topF, Z.top], [lowF, o.low === "bare" ? Z.skin : Z.low], [shoeF, Z.shoe], [handF, Z.skin], [armF, Z.skin], [neckF, Z.skin], [innerF, Z.white], [apF, Z.acc]];
  const f: S = (x, y, z) => { let d = 9; const a = x * inv, b = W(y), c = z * inv; for (const [q] of all) d = Math.min(d, q(a, b, c)); return d * k; };
  const paint = (x: number, y: number, z: number, n: V): [number, number, number, number] => { const a = x * inv, b = W(y), c = z * inv; let best = 9, zone = 0; for (const [q, w] of all) { const d = q(a, b, c); if (d < best - 1e-6) { best = d; zone = w; } } if (zone === Z.shoe && b < 0.022) zone = Z.white; const ao = f(x + n[0] * 0.03 * k, y + n[1] * 0.03 * k, z + n[2] * 0.03 * k) / (0.03 * k), ao2 = f(x + n[0] * 0.09 * k, y + n[1] * 0.09 * k, z + n[2] * 0.09 * k) / (0.09 * k); return [zone, mix(0.55, 1.04, cl(ao)) * mix(0.72, 1.02, cl(ao2)), 0, 0]; };
  const X = (K.wri[0] + K.hand + 0.03), m = polygonise(f, [-X, -0.01, -0.24 * k - 0.04], [X, 1.5 * k, 0.26 * k + 0.05], o.h, paint);
  saveRig(name, rigged(m, jointer(K, hem < 0.9 ? 1 : 0, hem * k)));
}
export type { Rigged }; export { join, sph, HAND };
