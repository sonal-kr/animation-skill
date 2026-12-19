/**
 * THE ISLAND'S MAP. One master map for the whole video (ANIMATION.md part 2); all four islands are this same ground.
 * Units = metres, local origin = town square, x = east, z = south, y = 0 is high tide (low tide = LOW).
 * PLACE holds the fixed map positions. Never move them: viewers learn the geography once.
 */
import * as THREE from "three";
import { canvasTex, fbm, noise } from "../../mars-air/three/mats";
import type { LaneId } from "../palette";

export const LOW = -3.2;
export const SIZE = 520;
export const ISLE_X: Record<LaneId, number> = { juniper: -840, ledger: -280, cinder: 280, humans: 840 };
export const PLACE = {
  town: [0, 0], hall: [0, -27], school: [34, 26], radio: [-52, -38], lighthouse: [118, -128], tideGate: [-112, -106], northSands: [8, -182],
  ferryDock: [186, 42], farms: [-135, 22], windFarm: [-95, 130], cannery: [74, 158], southCove: [-8, 205],
} as const;
/** lighthouse: the lantern-room floor is at ground + floor */
export const LH = { x: 118, z: -128, ground: 30, floor: 36.4, r: 7 } as const;
export const WIND: [number, number][] = [[-125, 116], [-103, 106], [-81, 120], [-113, 144], [-73, 150]];

/** causeway centre line, local to its island, from the tide gate to the mainland */
const ROAD: [number, number][] = [[-104, -98], [-116, -116], [-134, -158], [-160, -250], [-186, -360], [-192, -470], [-180, -580], [-172, -690], [-170, -730]];
const roadC = new THREE.CatmullRomCurve3(ROAD.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, "centripetal");
export const roadAt = (u: number) => roadC.getPointAt(Math.min(1, Math.max(0, u)));
export const roadY = (u: number) => -1.35 + 5.4 * Math.pow(Math.max(0, 1 - u / 0.1), 1.3) + 4.6 * Math.pow(Math.max(0, (u - 0.9) / 0.1), 1.3) + 0.12 * Math.sin(u * 40);

export const st = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const gauss = (x: number, z: number, p: readonly [number, number] | readonly number[], r: number) => Math.exp(-((x - p[0]) ** 2 + (z - p[1]) ** 2) / (r * r));

/** metres inland from the shoreline (negative = out at sea) */
export function coast(x: number, z: number) {
  const a = Math.atan2(z, x), R = 182 + 14 * Math.sin(a * 3 + 0.6) + 9 * Math.sin(a * 5 + 2.1) + 32 * (noise(Math.cos(a) * 2.3 + 5, Math.sin(a) * 2.3 + 5) - 0.5);
  return R - Math.hypot(x, z) + 46 * gauss(x, z, [132, -140], 62) - 34 * gauss(x, z, [-8, 226], 46) - 20 * gauss(x, z, [96, 190], 30);
}
export function heightAt(x: number, z: number) {
  const d = coast(x, z), sand = Math.max(gauss(x, z, [8, -186], 70), gauss(x, z, [-8, 205], 58)), town = 1 - st(74, 104, Math.hypot(x, z));
  let h = -9 + 12.6 * st(-46 - 30 * sand, 12 + 22 * sand, d) + 4 * st(4, 46, d) + (fbm(x * 0.021 + 3, z * 0.021 + 9, 4) - 0.45) * 11 * st(10, 60, d);
  h += 15 * gauss(x, z, PLACE.windFarm, 58) * st(0, 40, d);
  const cl = Math.hypot(x - LH.x, z - LH.z), top = st(62 + 10 * noise(x * 0.06, z * 0.06), 33, cl) * st(-14, 8, d);
  h = h * (1 - top) + (LH.ground + (fbm(x * 0.1, z * 0.1, 3) - 0.45) * 1.4 * st(12, 24, cl)) * top;
  h = h * (1 - town) + 7 * town;
  const gate = gauss(x, z, [-112, -110], 26), pier = gauss(x, z, [176, 42], 22), can = gauss(x, z, [72, 152], 34);
  h = h * (1 - gate) + 3.9 * gate; h = h * (1 - pier) + 2.6 * pier; h = h * (1 - can) + 2.8 * can;
  if (d < 30 && top > 0.02) h += (noise(x * 0.16, z * 0.16) - 0.5) * 7 * top * (1 - st(18, 30, d));
  return h;
}

/** height map read by the water (shallows and surf) */
export function heightTex() {
  const N = 256, h = new Uint16Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) h[j * N + i] = THREE.DataUtils.toHalfFloat(heightAt(((i + 0.5) / N - 0.5) * SIZE, ((j + 0.5) / N - 0.5) * SIZE));
  const t = new THREE.DataTexture(h, N, N, THREE.RedFormat, THREE.HalfFloatType);
  t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true;
  return t;
}

/** streets of the town, as angles from the square */
export const RAYS = [-2.36, -0.83, 0.22, 1.13, 2.95];
export const nearRay = (a: number, r: number, w: number) => RAYS.some((q) => Math.cos(a - q) > 0 && Math.abs(Math.sin(a - q)) * r < w);

let _ground: THREE.BufferGeometry | null = null;
export function groundGeo() {
  if (_ground) return _ground;
  const g = new THREE.PlaneGeometry(SIZE * 0.94, SIZE * 0.94, 230, 230); g.rotateX(-Math.PI / 2);
  const p = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) p.setY(i, heightAt(p.getX(i), p.getZ(i)));
  g.computeVertexNormals();
  const N = g.attributes.normal as THREE.BufferAttribute, c = new Float32Array(p.count * 3), o = new THREE.Color(), k = (s: string) => new THREE.Color(s);
  const sand = k("#E08A6A"), wet = k("#4A2A90"), grass = k("#0E7A4E"), grass2 = k("#2FA63A"), rock = k("#4B2AA8"), rock2 = k("#7A3AC0"), field = [k("#D8B020"), k("#4FAE22"), k("#8A3AA0")], t = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), s = 1 - N.getY(i), v = fbm(x * 0.05, z * 0.05, 4), r = Math.hypot(x, z);
    o.copy(grass).lerp(grass2, st(0.35, 0.65, v));
    o.lerp(sand, st(3.6, 2.2, y + v * 1.2) * st(0.35, 0.12, s)).lerp(wet, st(0.6, -0.6, y) * 0.75);
    o.lerp(t.copy(rock).lerp(rock2, 0.5 + 0.5 * Math.sin(y * 1.3 + v * 9)), st(0.1, 0.34, s));
    if (Math.abs(x + 138) < 34 && Math.abs(z - 22) < 34 && y > 3) o.copy(field[Math.abs(Math.floor((x + 138) / 12) + Math.floor((z - 22) / 22)) % 3]).multiplyScalar(0.62 + 0.4 * (0.5 + 0.5 * Math.sin((x + z * 0.1) * 2.6)));
    c[i * 3] = o.r; c[i * 3 + 1] = o.g; c[i * 3 + 2] = o.b;
  }
  g.setAttribute("color", new THREE.BufferAttribute(c, 3));
  return (_ground = g);
}
let _bump: THREE.Texture | null = null;
export function groundBump() {
  if (_bump) return _bump;
  _bump = canvasTex(256, 256, (x) => {
    const im = x.createImageData(256, 256);
    for (let j = 0; j < 256; j++) for (let i = 0; i < 256; i++) { const a = Math.min(i, 256 - i), b = Math.min(j, 256 - j), v = 255 * (0.6 * fbm(a * 0.09, b * 0.09, 5) + 0.4 * fbm(a * 0.5 + 9, b * 0.5, 2)), k = (j * 256 + i) * 4; im.data[k] = im.data[k + 1] = im.data[k + 2] = v; im.data[k + 3] = 255; }
    x.putImageData(im, 0, 0);
  }, false);
  _bump.wrapS = _bump.wrapT = THREE.RepeatWrapping; _bump.repeat.set(60, 60);
  return _bump;
}
