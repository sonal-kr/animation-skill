/** look tests, never part of the film: frames 90000+ */
import * as THREE from "three";
import { PAL } from "../palette";
import { Online } from "../sets/online";
import { K, type Movie, type Shot } from "./kit";
import { CAST, Person } from "./person";
import { Vanta } from "./vanta";

class DevOnline extends Online { v = new Vanta(); constructor(e: THREE.Texture) { super(e); this.scene.add(this.v.root); } }
class DevPeople extends Online { ps = [CAST.actor, CAST.host, CAST.freelancer, CAST.worker, ...CAST.desk].map((l) => new Person(l)); constructor(e: THREE.Texture) { super(e); this.ps.forEach((q, i) => { q.root.position.x = (i - 3.5) * 0.85; this.scene.add(q.root); }); } }
const ppl = (p: DevPeople, f: number) => { p.live(f); p.ps.forEach((q, i) => q.live(f, { talk: i < 2 ? 1 : 0, wide: i === 2 ? 0.7 : 0.1 })); p.spot([-4, 4.5, 6], [0, 1.2, 0], 34, "#FFE6D0", 0.7); p.rim(p.rimA, [0.8, 0.5, -1], 2.6, PAL.cyan); p.rim(p.rimB, [-1, 0.35, -0.8], 1.8, PAL.pink); p.point(p.pA, [3, 1.6, 3], 3, PAL.azure); p.hemi.intensity = 0.5; p.grade({}); };
const vantaDev = (p: DevOnline, f: number) => { p.v.pose({ shL: [0.1, 0, 0.2], shR: [0.5, 0.2, -0.25], elR: 1.2, wrR: [0, 0, 0], curlR: 0.2, head: [0.05, 0.1, 0] }); p.live(f, { vio: [0, 1.5, 0], vioK: 1 }); p.floor.pool([0, 0, 0], PAL.violet, 0.25); p.spot([-3, 5, 4.5], [0, 1.4, 0], 24, "#E8E4FF", 0.5); p.rim(p.rimA, [0.8, 0.5, -1], 2.6, PAL.cyan); p.rim(p.rimB, [-1, 0.35, -0.8], 1.5, PAL.pink); p.point(p.pA, [1.6, 1.2, 2.4], 3, PAL.azure); p.point(p.pB, [0, 0.4, 1.2], 2, PAL.purple); p.hemi.intensity = 0.35; p.grade({}); };
export const DEV: Shot[] = [
  { a: 90000, b: 90100, draw: (f, m) => { const p = m.at(DevOnline); p.v.live(f); p.v.power(1); vantaDev(p, f); p.cam([K(90000, [0.5, 1.5, 6.4], [0, 1.28, 0], 30)], f, { focus: [0, 1.6, 0], blur: 0.25 }); return p; } },
  { a: 90100, b: 90200, draw: (f, m) => { const p = m.at(DevOnline); p.v.live(f); p.v.power(1); vantaDev(p, f); p.cam([K(90100, [0.45, 2.2, 1.7], [0, 2.1, 0], 28)], f, { focus: [0, 2.15, 0.12], blur: 0.4 }); return p; } },
  { a: 90200, b: 90300, draw: (f, m) => { const p = m.at(DevOnline); p.v.live(f, { solid: 1 - (f - 90200) / 100 }); p.v.power(1); vantaDev(p, f); p.cam([K(90200, [-2.6, 0.7, 4.6], [0, 1.5, 0], 34)], f, { focus: [0, 1.6, 0], blur: 0.25 }); return p; } },
  { a: 90300, b: 90400, draw: (f, m) => { const p = m.at(DevOnline); p.v.live(f); p.v.power(1); vantaDev(p, f); p.cam([K(90300, [2.8, 2.2, -5], [0, 1.5, 0], 34)], f, {}); return p; } },
  { a: 90400, b: 90500, draw: (f, m) => { const p = m.at(DevOnline); p.v.live(f); p.v.power(1); vantaDev(p, f); p.cam([K(90400, [0, 5, 16], [0, 4, -20], 40)], f, {}); return p; } },
  { a: 90500, b: 90600, draw: (f, m) => { const p = m.at(DevPeople); ppl(p, f); p.cam([K(90500, [0, 1.3, 9], [0, 0.95, 0], 28)], f, {}); return p; } },
  ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({ a: 90600 + i * 100, b: 90700 + i * 100, draw: (f: number, m: Movie) => { const p = m.at(DevPeople), x = (i - 3.5) * 0.85; ppl(p, f); p.cam([K(0, [x + 0.28, 1.68, 1.15], [x, 1.58, 0], 30)], f, { focus: [x, 1.6, 0.1], blur: 0.35 }); return p; } })),
];
