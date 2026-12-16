/** The thousand: stylised 3D colonists (≈ 1.7 units tall, feet at y = 0, facing +z) in cyan colony suits. */
import * as THREE from "three";
import { PAL } from "../palette";
import { fresnel, glow, halo, matte, mesh, mixc, paint, rbox, setGlow, shadows, tube } from "./mats";
import { body, plateOn, skin } from "./loft";

type V3 = [number, number, number];
export type Hair = "short" | "bun" | "afro" | "long" | "bald" | "bob" | "curly" | "helmet";
export interface Look { skin: string; hair: Hair; hairColor: string; suit?: string; trim?: string; beard?: boolean; build?: number; tall?: number }

/** the recurring council of seven, then extras */
export const COUNCIL: Look[] = [
  { skin: "#8A4B2A", hair: "afro", hairColor: "#1C0A2C", trim: PAL.orange, build: 1.0 },
  { skin: "#F2BE97", hair: "bun", hairColor: "#E8E2F8", trim: PAL.magenta, build: 0.95, tall: 0.95 },
  { skin: "#C98655", hair: "short", hairColor: "#22103A", trim: PAL.lime, beard: true, build: 1.12, tall: 1.04 },
  { skin: "#5B2E1E", hair: "bob", hairColor: "#160722", trim: PAL.yellow, build: 0.95 },
  { skin: "#F5C9A6", hair: "short", hairColor: "#FF8A1E", trim: PAL.purple, build: 1.05, tall: 1.03 },
  { skin: "#D99A6C", hair: "long", hairColor: "#3A0F2E", trim: PAL.orange, build: 0.93, tall: 0.97 },
  { skin: "#7A4024", hair: "bald", hairColor: "#1C0A2C", trim: PAL.magenta, beard: true, build: 1.1 },
];
export const EXTRAS: Look[] = [
  ...COUNCIL,
  { skin: "#EDB48C", hair: "curly", hairColor: "#7A2A10", trim: PAL.lime },
  { skin: "#9C5B35", hair: "long", hairColor: "#12061E", trim: PAL.azure, build: 0.92 },
  { skin: "#F7D2B4", hair: "bob", hairColor: "#B4248C", trim: PAL.yellow, build: 0.92, tall: 0.94 },
  { skin: "#B87546", hair: "curly", hairColor: "#1C0A2C", trim: PAL.purple },
];

export interface CPose { sit?: number; spine?: V3; head?: V3; shL?: V3; elL?: number; shR?: V3; elR?: number; legL?: number; knL?: number; legR?: number; knR?: number; y?: number }
const REST: Required<CPose> = { sit: 0, spine: [0, 0, 0], head: [0, 0, 0], shL: [0.05, 0, 0.12], elL: 0.25, shR: [0.05, 0, -0.12], elR: 0.25, legL: 0, knL: 0, legR: 0, knR: 0, y: 0 };

export class Colonist {
  root = new THREE.Group();
  private hips = new THREE.Group(); private spine = new THREE.Group(); head = new THREE.Group();
  private a: Record<string, THREE.Group> = {};
  private eyes: THREE.Object3D[] = [];
  lamp: THREE.MeshBasicMaterial; private lampC = PAL.cyan as string;
  breath: THREE.Sprite;
  constructor(readonly look: Look, readonly seed = 0) {
    const l = look, B = l.build ?? 1;
    const suit = paint(l.suit ?? PAL.azure, { roughness: 0.5, clearcoat: 0.4, metalness: 0.1 }), dark = matte("#1A0A48", { roughness: 0.5 }), trim = paint(l.trim ?? PAL.orange, { roughness: 0.4 });
    const sk = matte(l.skin, { roughness: 0.6, emissive: mixc(l.skin, "#FF2080", 0.4).multiplyScalar(0.05) }), hair = matte(l.hairColor, { roughness: 0.55 });
    this.lamp = glow(PAL.cyan, 2.4);
    const { root, hips, spine, head } = this;
    root.add(hips); hips.position.y = 0.86;
    hips.add(mesh(skin(body([{ y: -0.1, w: 0.2 * B, d: 0.17 }, { y: 0, w: 0.3 * B, d: 0.21 }, { y: 0.1, w: 0.27 * B, d: 0.19 }])), dark));
    spine.position.y = 0.06; hips.add(spine);
    const t = body([{ y: 0, w: 0.26 * B, d: 0.19 }, { y: 0.12, w: 0.29 * B, d: 0.21, n: 2.4 }, { y: 0.28, w: 0.36 * B, d: 0.23, n: 2.5 }, { y: 0.39, w: 0.35 * B, d: 0.2, n: 2.4 }, { y: 0.45, w: 0.19, d: 0.15 }, { y: 0.48, w: 0.12, d: 0.12 }]);
    spine.add(mesh(skin(t, 36, 22), suit));
    spine.add(mesh(plateOn(t, { v: [0.36, 0.84], l: -0.85, r: 0.85, lo: (u) => 0.07 * u * u, t: 0.012 }), dark));
    for (const s of [-1, 1]) spine.add(mesh(plateOn(t, { v: [0.3, 0.9], l: s > 0 ? 0.95 : -1.2, r: s > 0 ? 1.2 : -0.95, t: 0.012 }), trim));
    { const p = t(0.62, 0, 0.018); spine.add(mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.012, 24), this.lamp, [p.x, p.y, p.z], [Math.PI / 2 - 0.1, 0, 0])); }
    spine.add(mesh(new THREE.TorusGeometry(0.082, 0.022, 10, 28), trim, [0, 0.47, 0], [Math.PI / 2, 0, 0]));
    spine.add(mesh(rbox(0.24 * B, 0.3, 0.11, 0.04), dark, [0, 0.26, -0.14]), mesh(rbox(0.03, 0.2, 0.012, 0.005), this.lamp, [0, 0.26, -0.198]));
    spine.add(mesh(new THREE.CylinderGeometry(0.046, 0.05, 0.1, 16), sk, [0, 0.5, 0]));
    head.position.y = 0.535; spine.add(head);
    const h = body([{ y: 0, w: 0.09, d: 0.11, z: 0.02 }, { y: 0.03, w: 0.15, d: 0.18, z: 0.012 }, { y: 0.1, w: 0.2, d: 0.22 }, { y: 0.17, w: 0.212, d: 0.235, z: -0.004 }, { y: 0.23, w: 0.18, d: 0.2, z: -0.008 }, { y: 0.262, w: 0.1, d: 0.11, z: -0.01 }, { y: 0.27, w: 0.01, d: 0.01, z: -0.01 }]);
    head.add(mesh(skin(h, 36, 28), sk));
    const ink = matte("#14062A", { roughness: 0.25 }), white = matte("#FFFFFF", { roughness: 0.3 });
    for (const s of [-1, 1]) {
      const p = h(0.42, s * 0.42, 0.001), e = new THREE.Group(); e.position.copy(p); e.rotation.y = s * 0.42;
      e.add(mesh(new THREE.SphereGeometry(0.024, 18, 12), white, [0, 0, 0], [0, 0, 0], [0.85, 1.1, 0.35]), mesh(new THREE.SphereGeometry(0.0165, 16, 12), ink, [-s * 0.002, 0, 0.005], [0, 0, 0], [0.9, 1.1, 0.35]), mesh(new THREE.SphereGeometry(0.0046, 8, 6), glow("#FFFFFF", 1.2), [0.005, 0.008, 0.0105]));
      head.add(e); this.eyes.push(e);
      const b0 = h(0.535, s * 0.22, 0.006), b1 = h(0.56, s * 0.42, 0.006), b2 = h(0.53, s * 0.62, 0.004);
      head.add(mesh(tube([[b0.x, b0.y, b0.z], [b1.x, b1.y, b1.z], [b2.x, b2.y, b2.z]], 0.0062, 12), l.hair === "bald" || l.hairColor === "#E8E2F8" ? matte("#3A2040") : hair));
      head.add(mesh(new THREE.SphereGeometry(0.026, 12, 10), sk, [s * 0.105, 0.115, -0.005], [0, 0, 0], [0.5, 1.1, 0.8]));
    }
    { const n = h(0.33, 0, 0.004); head.add(mesh(new THREE.SphereGeometry(0.0165, 12, 10), sk, [n.x, n.y, n.z], [0, 0, 0], [0.9, 1.05, 1])); }
    { const m = [-0.24, 0, 0.24].map((a, i): V3 => { const p = h(i === 1 ? 0.185 : 0.2, a, 0.0015); return [p.x, p.y, p.z]; }); head.add(mesh(tube(m, 0.0048, 14), matte("#7A1238", { roughness: 0.5 }))); }
    if (l.beard) head.add(mesh(plateOn(h, { v: [0.0, 0.3], l: -1.55, r: 1.55, hi: (u) => -0.17 * (1 - u * u) + 0.1 * u * u, t: 0.013, nu: 30, nv: 16 }), hair));
    this.hairdo(h, l.hair, hair);
    if (l.hair === "helmet") {
      head.add(mesh(new THREE.SphereGeometry(0.215, 36, 26), fresnel(PAL.cyan, 1.5, 2.2, 0.03), [0, 0.115, 0]));
      head.add(mesh(new THREE.SphereGeometry(0.222, 32, 22, Math.PI + 0.35, Math.PI - 0.7, 0.3, 2.1), suit, [0, 0.115, 0]), mesh(new THREE.TorusGeometry(0.15, 0.022, 10, 32), trim, [0, -0.045, 0], [Math.PI / 2, 0, 0]));
    }
    for (const S of ["L", "R"] as const) {
      const s = S === "L" ? 1 : -1;
      const g = (n: string, p: THREE.Object3D, y: V3) => { const o = new THREE.Group(); o.position.set(...y); p.add(o); this.a[n + S] = o; return o; };
      const sh = g("sh", spine, [s * 0.185 * B, 0.36, 0]);
      sh.add(mesh(new THREE.SphereGeometry(0.066 * B, 20, 14), suit), mesh(new THREE.CapsuleGeometry(0.048 * B, 0.17, 8, 18), suit, [0, -0.12, 0]), mesh(new THREE.TorusGeometry(0.05 * B, 0.011, 8, 22), trim, [0, -0.1, 0], [Math.PI / 2, 0, 0]));
      const el = g("el", sh, [0, -0.25, 0]);
      el.add(mesh(new THREE.SphereGeometry(0.047 * B, 16, 12), suit), mesh(new THREE.CapsuleGeometry(0.042 * B, 0.15, 8, 18), suit, [0, -0.1, 0]), mesh(new THREE.CylinderGeometry(0.048 * B, 0.045 * B, 0.04, 20), dark, [0, -0.18, 0]), mesh(new THREE.TorusGeometry(0.046 * B, 0.005, 8, 22), this.lamp, [0, -0.165, 0], [Math.PI / 2, 0, 0]));
      const hand = new THREE.Group(); hand.position.y = -0.235; el.add(hand);
      hand.add(mesh(rbox(0.035, 0.075, 0.072, 0.016), sk));
      for (let i = 0; i < 4; i++) hand.add(mesh(new THREE.CapsuleGeometry(0.0088, 0.044, 5, 10), sk, [0, -0.06, 0.027 - i * 0.018]));
      hand.add(mesh(new THREE.CapsuleGeometry(0.0098, 0.034, 5, 10), sk, [-s * 0.004, -0.014, 0.046], [-0.6, 0, 0]));
      const leg = g("leg", hips, [s * 0.082 * B, -0.04, 0]);
      leg.add(mesh(new THREE.CapsuleGeometry(0.074 * B, 0.26, 8, 18), suit, [0, -0.18, 0]), mesh(rbox(0.012, 0.2, 0.06, 0.005), trim, [s * 0.072 * B, -0.18, 0]));
      const kn = g("kn", leg, [0, -0.38, 0]);
      kn.add(mesh(new THREE.SphereGeometry(0.066 * B, 16, 12), dark), mesh(new THREE.CapsuleGeometry(0.06 * B, 0.2, 8, 18), suit, [0, -0.16, 0]), mesh(new THREE.CylinderGeometry(0.068 * B, 0.075 * B, 0.13, 20), dark, [0, -0.31, 0]));
      kn.add(mesh(skin(body([{ y: -0.44, w: 0.12, d: 0.16, f: 0.3, n: 2.6 }, { y: -0.4, w: 0.12, d: 0.15, f: 0.27, n: 2.5 }, { y: -0.35, w: 0.11, d: 0.14, f: 0.15 }]), 22, 10), dark));
    }
    this.breath = halo(PAL.cyan, 0.2, 0); head.add(this.breath);
    root.scale.setScalar(l.tall ?? 1);
    shadows(root, true, false);
    this.pose({});
  }
  private hairdo(h: ReturnType<typeof body>, k: Hair, m: THREE.Material) {
    const { head } = this, sph = (r: number, p: V3, s: V3 = [1, 1, 1]) => head.add(mesh(new THREE.SphereGeometry(r, 20, 14), m, p, [0, 0, 0], s));
    const cap = (t: number, side = 0.34, front = 0.72) => { head.add(mesh(plateOn(h, { v: [side, 0.99], l: 0.95, r: 2 * Math.PI - 0.95, t, nu: 40, nv: 22 }), m), mesh(plateOn(h, { v: [front, 0.99], l: -1.15, r: 1.15, lo: (u) => -0.12 * u * u, t: t * 1.15, nu: 26, nv: 16 }), m)); };
    if (k === "short") { cap(0.017); sph(0.055, [0.03, 0.25, 0.07], [1.5, 0.6, 1]); }
    if (k === "bun") { cap(0.015, 0.3); sph(0.062, [0, 0.265, -0.1]); }
    if (k === "afro") { cap(0.03, 0.4, 0.7); for (let i = 0; i < 26; i++) { const a = i * 2.4, v = 0.52 + (i / 26) * 0.46; if (v < 0.75 && Math.cos(a) > 0.35) continue; const p = h(v, a, 0.035); sph(0.052, [p.x, p.y, p.z]); } }
    if (k === "curly") { cap(0.02, 0.4, 0.74); for (let i = 0; i < 22; i++) { const a = i * 2.4, v = 0.5 + (i / 22) * 0.48; if (v < 0.78 && Math.cos(a) > 0.4) continue; const p = h(v, a, 0.018); sph(0.036, [p.x, p.y, p.z]); } }
    if (k === "bob") { cap(0.024, 0.08, 0.66); }
    if (k === "long") { cap(0.02, 0.2, 0.72); head.add(mesh(skin(body([{ y: -0.2, w: 0.13, d: 0.05, z: -0.1 }, { y: -0.05, w: 0.21, d: 0.09, z: -0.1 }, { y: 0.1, w: 0.22, d: 0.12, z: -0.08 }, { y: 0.2, w: 0.15, d: 0.1, z: -0.07 }])), m)); }
  }
  pose(p: CPose) {
    const q = { ...REST, ...p }, { a } = this, k = q.sit;
    this.hips.position.y = 0.86 - 0.36 * k + q.y;
    this.spine.rotation.set(...q.spine); this.head.rotation.set(...q.head);
    for (const S of ["L", "R"] as const) {
      const sh = S === "L" ? q.shL : q.shR;
      a[`sh${S}`].rotation.order = "ZXY"; a[`sh${S}`].rotation.set(-sh[0], sh[1], sh[2]);
      a[`el${S}`].rotation.x = -(S === "L" ? q.elL : q.elR);
      a[`leg${S}`].rotation.x = -((S === "L" ? q.legL : q.legR) + k * 1.5); a[`kn${S}`].rotation.x = (S === "L" ? q.knL : q.knR) + k * 1.5;
    }
  }
  live(frame: number) {
    const t = (frame + this.seed * 67) % (170 + (this.seed % 5) * 23), b = t < 8 ? Math.abs(t - 4) / 4 : 1;
    this.eyes.forEach((e) => e.scale.setY(Math.max(0.1, b)));
  }
  /** breath puff 0–1 (0 = none) */
  puff(u: number, k = 0.5) {
    this.breath.visible = u > 0 && u < 1;
    this.breath.position.set(0, 0.07 + u * 0.16, 0.16 + u * 0.32); const s = 0.1 + u * 0.5; this.breath.scale.set(s, s, 1);
    (this.breath.material as THREE.SpriteMaterial).color.set(PAL.cyan).multiplyScalar(k * Math.sin(Math.PI * Math.min(1, u)) );
  }
  /** joint group: shL/R, elL/R, legL/R, knL/R */
  joint(n: string) { return this.a[n]; }
  lampTo(c: string, k: number) { this.lampC = c; setGlow(this.lamp, this.lampC, k); }
}

/** cheap distant people: body + head instanced */
export function crowd(pts: V3[], colors: string[]) {
  const n = pts.length, b = new THREE.InstancedMesh(new THREE.CapsuleGeometry(0.17, 0.62, 5, 10), matte("#FFFFFF", { roughness: 0.5 }), n), h = new THREE.InstancedMesh(new THREE.SphereGeometry(0.13, 12, 10), matte("#FFFFFF"), n);
  const m = new THREE.Matrix4(), tones = ["#8A4B2A", "#F2BE97", "#C98655", "#5B2E1E", "#F5C9A6"];
  pts.forEach((p, i) => { m.makeTranslation(p[0], p[1] + 0.62, p[2]); b.setMatrixAt(i, m); b.setColorAt(i, new THREE.Color(colors[i % colors.length])); m.makeTranslation(p[0], p[1] + 1.28, p[2]); h.setMatrixAt(i, m); h.setColorAt(i, new THREE.Color(tones[i % tones.length])); });
  const g = new THREE.Group(); g.add(b, h); return g;
}
