/** THE EXCHANGE: one price chart as tall as a street, standing on black glass. Green rises, pink falls. */
import * as THREE from "three";
import { rbox } from "../../mars-air/three/mats";
import { PAL } from "../palette";
import { boxes, col, done, Dust, h1, Mirror, Place, put, type V3 } from "../three/kit2";
import { Vanta } from "../three/vanta";
import { Streams } from "./online";

export const CN = 64, CX = (i: number) => (i - CN / 2) * 0.62;
/** a believable price walk, 0..~7 */
const WALK = (() => { const o = [1]; for (let i = 1; i <= CN; i++) o.push(o[i - 1] + (h1(i, 101) - 0.46) * 2.3 + 0.5 * Math.sin(i * 0.4)); const lo = Math.min(...o), hi = Math.max(...o); return o.map((v, i) => 1.3 + 3.9 * ((v - lo) / (hi - lo)) + 0.012 * i); })();
export class Exchange extends Place {
  floor = new Mirror(200, { base: "#02002A", k: 1.15, soft: 0.45, grid: 1.24, gridC: "#0A3AD0" }); bodies = boxes(CN, new THREE.MeshStandardMaterial({ roughness: 0.3, metalness: 0.2, emissive: "#ffffff", emissiveIntensity: 0 }), rbox(1, 1, 1, 0.06)); glowB = boxes(CN, new THREE.MeshBasicMaterial({ toneMapped: false })); wicks = boxes(CN, new THREE.MeshBasicMaterial({ toneMapped: false })); line = boxes(CN, new THREE.MeshBasicMaterial({ toneMapped: false })); vol = boxes(CN, new THREE.MeshBasicMaterial({ toneMapped: false })); back = boxes(240, new THREE.MeshBasicMaterial({ toneMapped: false, transparent: true, opacity: 0.9 })); v = new Vanta(); dust = new Dust(700, [40, 10, 14], PAL.cyan, 0.022, 0.8); bots = new Streams(46, (i) => ({ p: [0, 0.6 + h1(i, 111) * 6, -2.6 + h1(i, 112) * 4.4], len: 0.7 + h1(i, 113) * 1.4, sp: (i % 2 ? 1 : -1) * (22 + h1(i, 114) * 26), axis: "x", c: i % 3 ? PAL.green : PAL.sun }), 2.4);
  constructor(env: THREE.Texture) { super(env, { fog: "#03003A", fogK: 0.02, env: 0.5 }); for (let i = 0; i < 240; i++) { const h = 1 + h1(i, 121) * 9; put(this.back, i, [(h1(i, 122) - 0.5) * 70, h / 2, -9 - h1(i, 123) * 16], [0.09, h, 0.09]); this.back.setColorAt(i, col([PAL.royal, PAL.violet, PAL.blue][i % 3], 0.1 + 0.22 * h1(i, 124))); } done(this.back); this.scene.add(this.floor, this.bodies, this.glowB, this.wicks, this.line, this.vol, this.back, this.v.root, this.dust, this.bots); this.bodies.castShadow = true; }
  /** n = candles shown (can be fractional) · price(i, base) may bend the walk · z = depth of the wall */
  chart(f: number, n: number, price: (i: number, base: number) => number = (_i, b) => b, z = -4) {
    const c = new THREE.Color(); for (let i = 0; i < CN; i++) {
      const k = Math.min(1, Math.max(0, n - i)), o = price(i, WALK[i]), q = price(i + 1, WALK[i + 1]), up = q >= o, x = CX(i), cl = o + (q - o) * k, a = Math.min(o, cl), b = Math.max(o, cl, a + 0.3 * k), hot = i > n - 2 ? 1.7 : 1, C = up ? PAL.green : PAL.hot, on = k > 0.001 ? 1 : 0.0001;
      put(this.bodies, i, [x, (a + b) / 2, z], on > 0.5 ? [0.42, b - a, 0.42] : 0.0001); this.bodies.setColorAt(i, c.set(up ? "#06A83C" : "#C2006E")); put(this.glowB, i, [x, (a + b) / 2, z + 0.22], on > 0.5 ? [0.32, Math.max(0.03, b - a - 0.09), 0.012] : 0.0001); this.glowB.setColorAt(i, c.set(C).multiplyScalar(0.62 * hot)); put(this.wicks, i, [x, (a + b) / 2 + 0.05 * (h1(i, 131) - 0.5), z], on > 0.5 ? [0.025, b - a + 0.35 + 0.5 * h1(i, 132), 0.025] : 0.0001); this.wicks.setColorAt(i, c.set(C).multiplyScalar(0.9));
      const y0 = price(i, WALK[i]) + 0.55, y1 = price(Math.min(CN, i + 1), WALK[Math.min(CN, i + 1)]) + 0.55, dx = 0.62, d = Math.hypot(dx, y1 - y0); put(this.line, i, [x + dx * 0.5, (y0 + y1) / 2, z + 0.5], on > 0.5 ? [d * k, 0.03, 0.03] : 0.0001, [0, 0, Math.atan2(y1 - y0, dx)]); this.line.setColorAt(i, c.set(PAL.cyan).multiplyScalar(1.5)); const vh = (0.18 + 0.75 * h1(i, 133) ** 2) * k; put(this.vol, i, [x, vh / 2, z], on > 0.5 ? [0.36, vh, 0.36] : 0.0001); this.vol.setColorAt(i, c.set(up ? "#00603A" : "#6A0058").multiplyScalar(0.9));
    } [this.bodies, this.glowB, this.wicks, this.line, this.vol].forEach(done); this.dust.at(f);
  }
  top(i: number, price: (i: number, base: number) => number = (_i, b) => b): V3 { const k = Math.min(CN, Math.max(0, Math.round(i))); return [CX(k), price(k, WALK[k]), -4]; }
}
