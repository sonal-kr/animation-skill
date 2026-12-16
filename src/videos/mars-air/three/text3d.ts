/** Real extruded 3D lettering from the video's own font: glyphs are drawn to a canvas, traced (marching squares), then bevelled. */
import * as THREE from "three";
import { FONT } from "./mats";

type P = [number, number];
const cache = new Map<string, { geo: THREE.BufferGeometry; w: number }>();

function contours(text: string, px: number): { loops: P[][]; w: number } {
  const f = `900 ${px}px ${FONT}`, pad = 12;
  const m = document.createElement("canvas").getContext("2d")!; m.font = f;
  const w = Math.ceil(m.measureText(text).width) + pad * 2, h = Math.ceil(px * 1.3);
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const x = c.getContext("2d", { willReadFrequently: true })!; x.font = f; x.textBaseline = "alphabetic"; x.fillStyle = "#fff"; x.fillText(text, pad, px * 1.0);
  const d = x.getImageData(0, 0, w, h).data;
  const a = (i: number, j: number) => (i < 0 || j < 0 || i >= w || j >= h ? 0 : d[(j * w + i) * 4 + 3] / 255);
  const segs = new Map<string, [P, string]>();
  const it = (p: number, q: number) => (0.5 - p) / (q - p || 1e-6);
  for (let j = -1; j < h; j++) for (let i = -1; i < w; i++) {
    const A = a(i, j), B = a(i + 1, j), C = a(i + 1, j + 1), D = a(i, j + 1);
    const k = (A > 0.5 ? 8 : 0) | (B > 0.5 ? 4 : 0) | (C > 0.5 ? 2 : 0) | (D > 0.5 ? 1 : 0);
    if (k === 0 || k === 15) continue;
    const T: [string, P] = [`h${i},${j}`, [i + it(A, B), j]], R: [string, P] = [`v${i + 1},${j}`, [i + 1, j + it(B, C)]], Bo: [string, P] = [`h${i},${j + 1}`, [i + it(D, C), j + 1]], L: [string, P] = [`v${i},${j}`, [i, j + it(A, D)]];
    const add = (p: [string, P], q: [string, P]) => segs.set(p[0], [p[1], q[0]]); // filled side kept on the left
    const E: Record<number, [[string, P], [string, P]][]> = { 1: [[L, Bo]], 2: [[Bo, R]], 3: [[L, R]], 4: [[R, T]], 5: [[L, T], [R, Bo]], 6: [[Bo, T]], 7: [[L, T]], 8: [[T, L]], 9: [[T, Bo]], 10: [[T, R], [Bo, L]], 11: [[T, R]], 12: [[R, L]], 13: [[R, Bo]], 14: [[Bo, L]] };
    E[k].forEach(([p, q]) => add(p, q));
  }
  const loops: P[][] = [];
  while (segs.size) {
    const first = segs.keys().next().value as string;
    let k: string | undefined = first; const l: P[] = [];
    while (k && segs.has(k)) { const [p, nx]: [P, string] = segs.get(k)!; segs.delete(k); l.push(p); k = nx; }
    if (l.length > 8) loops.push(l);
  }
  return { loops, w: w - pad * 2 };
}
const area = (l: P[]) => l.reduce((s, p, i) => { const q = l[(i + 1) % l.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) / 2;
function simplify(l: P[], eps: number): P[] {
  const rec = (a: number, b: number, out: P[]) => {
    let md = 0, mi = -1; const [x0, y0] = l[a], [x1, y1] = l[b % l.length], len = Math.hypot(x1 - x0, y1 - y0) || 1;
    for (let i = a + 1; i < b; i++) { const dd = Math.abs((x1 - x0) * (y0 - l[i][1]) - (x0 - l[i][0]) * (y1 - y0)) / len; if (dd > md) { md = dd; mi = i; } }
    if (md > eps) { rec(a, mi, out); rec(mi, b, out); } else out.push(l[a]);
  };
  const mid = l.length >> 1, out: P[] = [];
  rec(0, mid, out); rec(mid, l.length, out);
  return out;
}
const inside = (p: P, l: P[]) => { let c = false; for (let i = 0, j = l.length - 1; i < l.length; j = i++) if (l[i][1] > p[1] !== l[j][1] > p[1] && p[0] < ((l[j][0] - l[i][0]) * (p[1] - l[i][1])) / (l[j][1] - l[i][1]) + l[i][0]) c = !c; return c; };

/** geometry centred on x, baseline at y = 0, cap height ≈ size */
export function textGeo(text: string, size: number, depth = 0.25, bevel = 0.035): { geo: THREE.BufferGeometry; w: number } {
  const key = `${text}|${size}|${depth}|${bevel}`;
  const hit = cache.get(key); if (hit) return hit;
  const px = 150, { loops, w } = contours(text, px), k = size / (px * 0.705);
  const ls = loops.map((l) => simplify(l, 0.22)).filter((l) => l.length > 2).map((l) => ({ l, a: Math.abs(area(l)) })).sort((p, q) => q.a - p.a);
  const toV = (l: P[]) => l.map(([x, y]) => new THREE.Vector2((x - 12 - w / 2) * k, (px - y) * k));
  const outer: { l: P[]; s: THREE.Shape }[] = [];
  ls.forEach(({ l }) => { const host = outer.filter((o) => inside(l[0], o.l)); if (host.length) host[host.length - 1].s.holes.push(new THREE.Path(toV(l))); else outer.push({ l, s: new THREE.Shape(toV(l)) }); });
  const geo = new THREE.ExtrudeGeometry(outer.map((o) => o.s), { depth: depth * size, bevelEnabled: true, bevelThickness: bevel * size, bevelSize: bevel * size * 0.6, bevelSegments: 2, curveSegments: 4 });
  geo.translate(0, 0, (-depth * size) / 2);
  const r = { geo, w: w * k };
  cache.set(key, r);
  return r;
}
/** two-tone solid lettering: bright face, deep side */
export function text3(text: string, size: number, face: THREE.Material, side: THREE.Material, depth = 0.25) {
  const { geo } = textGeo(text, size, depth);
  return new THREE.Mesh(geo, [face, side]);
}
