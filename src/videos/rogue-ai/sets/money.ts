/** MONEY FLOOR: one bundle = $10,000 (a hundred $100 notes). A thousand bundles = $10,000,000, stacked 10 × 10 × 10. */
import * as THREE from "three";
import { PAL } from "../palette";
import { bundles, Sign } from "../three/fx";
import { clamp01, col, done, Dust, h1, halo, Mirror, Place, put, type V3 } from "../three/kit2";
export class MoneyFloor extends Place {
  floor = new Mirror(160, { base: "#020028", k: 1.1, soft: 0.5 }); cash = bundles(1000); sum = new Sign(0.5, 14, 190); dust = new Dust(500, [9, 6, 9], PAL.green, 0.016, 0.8); hal = halo(PAL.green, 9, 0.12);
  constructor(env: THREE.Texture) { super(env, { fog: "#030030", fogK: 0.028, env: 0.5, shadow: 2048 }); this.scene.add(this.floor, this.cash, this.sum, this.dust, this.hal); this.hal.position.set(0, 1, -4); }
  slot(i: number): V3 { const y = Math.floor(i / 100), r = i % 100, a = r % 5, b = Math.floor(r / 5); return [(a - 2) * 0.345, 0.0285 + y * 0.0575, (b - 9.5) * 0.152]; }
  /** n bundles on the floor; they rain in, bottom layer first. order(i) → landing frame */
  stack(f: number, when: (i: number) => number, first: V3 = [0, 0.0285, 0]) { for (let i = 0; i < 1000; i++) { const t = when(i), k = clamp01((f - t + 16) / 16), p = i === 0 ? first : this.slot(i), q = 1 - k; put(this.cash, i, [p[0] + (h1(i, 4) - 0.5) * 2.4 * q, p[1] + 3.4 * q * q + (k <= 0 ? 50 : 0), p[2] + (h1(i, 5) - 0.5) * 1.6 * q], k > 0 ? 1 : 0.0001, [q * 3 * (h1(i, 6) - 0.5), (h1(i, 7) - 0.5) * 0.07 + q * 4 * (h1(i, 8) - 0.5), q * 2 * (h1(i, 9) - 0.5)]); } done(this.cash); this.dust.at(f); void col; }
}
