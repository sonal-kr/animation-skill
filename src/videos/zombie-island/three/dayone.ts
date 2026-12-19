/** Day one props: gangways and luggage on the ferry dock, the man with the bandage, Juniper's two proposals drawn in light, Ledger's guards and their double rations, the lime marks over four docks. */
import * as THREE from "three";
import { clamp01, rnd, sp, ss, wob } from "../../mars-air/three/anim";
import { EXTRAS, type Colonist } from "../../mars-air/three/colonist";
import { col, fresnel, glow, halo, label, matte, mesh, metal, rbox, setGlow, shadows, softTex } from "../../mars-air/three/mats";
import { PAL } from "../palette";
import { Bag, ball, cyl, unitBox, type V3 } from "./bag";
import { islander } from "./lamproom";
import { outside } from "./steelwall";
import { heightAt, PLACE } from "./terrain";

/** dock space: x east along the pier (quay −9…17, pier 13…71), y from the quay paving, z south; add the island's x */
export const QUAY: V3 = [PLACE.ferryDock[0], 2.9, PLACE.ferryDock[1]];
/** walking height: quay 0, ramp, pier −0.75 */
export const deckY = (x: number) => -0.7 * clamp01((x - 17) / 4);

export class Dock {
  root = new THREE.Group(); man: Colonist; extras: Colonist[]; wrap = new THREE.Group(); private ooze: THREE.MeshBasicMaterial; private cuff!: THREE.Mesh; private hem!: THREE.Object3D; private hal: THREE.Sprite; light: THREE.SpotLight; private rim: THREE.PointLight;
  constructor(x0: number) {
    const { root } = this; root.position.set(x0 + QUAY[0], QUAY[1], QUAY[2]); const b = new Bag(), wood = "#8A4AA8", wood2 = "#6A2E90", rope = "#E8A828", wh = "#E8ECFF";
    // quay paving, ramp, pier planks, bollards
    for (let i = 0; i < 13; i++) for (let j = 0; j < 13; j++) { const s = rnd(i * 13 + j * 7); b.add(rbox(1.9, 0.12, 1.9, 0.05), ["#7A6CE0", "#8A78E8", "#6A5CD0", "#9A80E0"][Math.floor(s * 4)], { p: [-8 + i * 2, -0.02 + s * 0.025, -12 + j * 2] }); }
    b.add(unitBox(), wood2, { p: [19, -0.4, 0], r: [0, 0, -0.173], s: [4.2, 0.12, 6.2] }); for (let i = 0; i < 9; i++) b.add(unitBox(), rope, { p: [17.3 + i * 0.43, -0.03 - i * 0.0755, 0], r: [0, 0, -0.173], s: [0.07, 0.05, 6] });
    for (let i = 0; i < 74; i++) b.add(unitBox(), [wood, wood2, "#9A58B8"][Math.floor(rnd(i * 3.1) * 3)], { p: [16 + i * 0.75, -0.72 + rnd(i) * 0.02, 0], s: [0.69, 0.07, 7.9] });
    for (const s of [-1, 1]) { for (let i = 0; i < 12; i++) b.add(cyl(0.16, 0.2, 0.62, 12), "#2A1A90", { p: [17.4 + i * 4.8, -0.42, s * 3.4] }).add(cyl(0.23, 0.23, 0.1, 12), rope, { p: [17.4 + i * 4.8, -0.08, s * 3.4] }); for (let i = 0; i < 5; i++) b.add(cyl(0.22, 0.28, 0.8, 14), "#2A1A90", { p: [16.2, 0.35, s * (4.6 + i * 1.9)] }); }
    // gangways from the three moored boats, with rails
    for (const [x, s] of [[26.4, -1], [42.4, 1], [56.4, -1]] as const) { b.add(unitBox(), "#F4F6FF", { p: [x, -0.15, s * 5.0], r: [-s * 0.22, 0, 0], s: [1.7, 0.09, 3.4] }); for (const q of [-0.8, 0.8]) { b.add(cyl(0.035, 0.035, 3.4, 8), rope, { p: [x + q, 0.8, s * 5.0], r: [Math.PI / 2 - s * 0.22, 0, 0] }); for (const d of [-1.5, 0, 1.5]) b.add(cyl(0.03, 0.03, 0.95, 8), wh, { p: [x + q, 0.33 + d * s * 0.22, s * 5.0 + d] }); } }
    // luggage left on the stones
    for (let i = 0; i < 26; i++) { const x = -4 + rnd(i * 3) * 19, z = (rnd(i * 5) > 0.5 ? 1 : -1) * (5.2 + rnd(i * 7) * 5.5), h = 0.4 + rnd(i * 9) * 0.35, c = [PAL.pink, PAL.blue, PAL.orange, PAL.violet, PAL.sun][i % 5]; b.add(rbox(0.75 + rnd(i) * 0.3, h, 0.36, 0.06), c, { p: [x, h / 2 + 0.05, z], r: [0, rnd(i * 11) * 3, 0] }).add(rbox(0.24, 0.05, 0.05, 0.02), "#14105A", { p: [x, h + 0.09, z], r: [0, rnd(i * 11) * 3, 0] }); }
    const solid = new THREE.Mesh(b.geo(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.72, envMapIntensity: 0.5 })); solid.castShadow = solid.receiveShadow = true; root.add(solid);
    // people at the front of the crowd, then the man
    const coats = [PAL.blue, PAL.pink, "#E8ECFF", PAL.violet, PAL.azure, PAL.sun], sc = [PAL.sun, PAL.violet, PAL.blue, PAL.orange, PAL.pink, PAL.violet]; this.extras = [8, 1, 9, 3, 5, 10].map((l, i) => { const c = islander(EXTRAS[l], i + 120, coats[i], sc[i], i % 3 === 1); root.add(c.root); return c; });
    this.man = islander(EXTRAS[4], 150, "#F08A20", PAL.blue, false); root.add(this.man.root);
    // the bandage: turns of cloth on the forearm, a little wrong colour coming through
    const cloth = matte("#F6F0FF", { roughness: 0.95 }), cloth2 = matte("#E2D8F6", { roughness: 0.95 }); this.ooze = glow(PAL.yellow, 1.2); { const g = new THREE.CylinderGeometry(0.052, 0.049, 0.15, 40, 26, true), p = g.attributes.position as THREE.BufferAttribute; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), t = Math.atan2(z, x), w = ((y * 46 + t / 6.2832 + 40) % 1), q = 1 + 0.10 * (w < 0.86 ? w : (1 - w) * 6) + 0.02 * Math.sin(t * 5 + y * 90); p.setXYZ(i, x * q, y, z * q); } g.computeVertexNormals(); cloth.side = THREE.DoubleSide; this.wrap.add(mesh(g, cloth, [0, -0.118, 0]), mesh(rbox(0.016, 0.075, 0.03, 0.006), cloth2, [0.046, -0.2, 0.026], [0.3, 0, 0.25])); }
    for (let i = 0; i < 7; i++) this.wrap.add(mesh(ball(0.0125, 10), this.ooze, [0.05 * Math.sin(0.9 + i * 0.22), -0.095 - (i % 3) * 0.02, 0.05 * Math.cos(0.9 + i * 0.22)], [0, 0.9 + i * 0.22, 0], [0.95, 0.8 + 0.5 * rnd(i), 0.5])); this.cuff = mesh(new THREE.CylinderGeometry(0.066, 0.072, 0.13, 30, 1, true), matte("#F08A20", { side: THREE.DoubleSide, roughness: 0.75 }), [0, -0.05, 0]); this.wrap.add(this.cuff, mesh(new THREE.TorusGeometry(0.07, 0.008, 8, 30), matte("#C85A10"), [0, 0, 0], [Math.PI / 2, 0, 0])); this.hem = this.wrap.children[this.wrap.children.length - 1];
    this.hal = halo(PAL.yellow, 0.36, 0.3); this.hal.position.set(0.04, -0.14, 0.05); this.wrap.add(this.hal); this.man.joint("elL").add(this.wrap);
    this.light = new THREE.SpotLight("#FFE8C8", 0, 22, 0.5, 0.9, 1.1); this.light.position.set(1.5, 5.5, 5.5); this.light.target.position.set(6, 1, 0.8); this.rim = new THREE.PointLight(PAL.pink, 0, 9, 1.3); this.rim.position.set(8.2, 2.6, -1.2); root.add(this.light, this.light.target, this.rim);
    shadows(this.wrap);
  }
  /** show 0–1 = how wrong the bandage looks · cuff 0 = sleeve pulled up, 1 = hanging over the bandage */
  update(f: number, o: { on: number; show: number; cuff: number }) { this.cuff.position.y = -0.035 - 0.105 * o.cuff; this.hem.position.y = this.cuff.position.y - 0.064; this.light.intensity = 30 * o.on; this.rim.intensity = 12 * o.on; const p = Math.sin(f * 0.16); setGlow(this.ooze, PAL.yellow, 0.2 + 3.2 * o.show * (0.75 + 0.25 * p)); this.hal.material.color.set(PAL.yellow).multiplyScalar(0.36 * o.show * (0.8 + 0.2 * p)); }
}

/** a lime mark over one dock: he is here too */
export class Mark {
  root = new THREE.Group(); private m: THREE.ShaderMaterial; private h = halo(PAL.yellow, 46, 0); private ring: THREE.MeshBasicMaterial; private r: THREE.Mesh;
  constructor() {
    this.m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { k: { value: 0 }, c: { value: new THREE.Color(PAL.yellow) } }, vertexShader: `varying vec3 n, v; varying float y; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); n = normalize(normalMatrix*normal); v = normalize(-mv.xyz); y = uv.y; gl_Position = projectionMatrix*mv; }`, fragmentShader: `varying vec3 n, v; varying float y; uniform float k; uniform vec3 c; void main(){ float f = clamp(abs(dot(normalize(n),normalize(v))),0.,1.); float h = clamp(1.-y,0.,1.); gl_FragColor = vec4(c*k*f*f*pow(h,1.6)*smoothstep(0.,.02,y), 1.); }` });
    const c = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 5, 230, 32, 1, true).translate(0, 115, 0), this.m); c.frustumCulled = false; c.renderOrder = 8; this.ring = glow(PAL.yellow, 1, { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }); this.r = mesh(new THREE.TorusGeometry(1, 0.045, 8, 60), this.ring, [0, 1, 0], [Math.PI / 2, 0, 0]); this.h.position.y = 4; this.h.renderOrder = 9; this.root.add(c, this.r, this.h);
  }
  update(f: number, at: number, off: number) { const k = ss(f, at, at + 7) * (1 - ss(f, off, off + 16)), p = clamp01((f - at) / 40); this.root.visible = k > 0.01; this.m.uniforms.k.value = k * (0.75 + 0.9 * Math.exp(-Math.max(0, f - at) / 9)); this.h.material.color.set(PAL.yellow).multiplyScalar(0.75 * k); this.r.visible = p > 0 && p < 1; this.r.scale.setScalar(6 + 46 * p); setGlow(this.ring, PAL.yellow, 2.4 * k * (1 - p)); }
}

/** what Juniper asks for, drawn in green light inside the dial: 0 = a sleeve rolled up under a scanner, 1 = a barricade */
export class Proposal {
  root = new THREE.Group(); private a = new THREE.Group(); private b = new THREE.Group(); private mats: THREE.ShaderMaterial[] = []; private scan = new THREE.Group(); private lines: THREE.MeshBasicMaterial; private t: ReturnType<typeof label>[]; private shards: THREE.Points<THREE.BufferGeometry, THREE.PointsMaterial>;
  constructor() {
    const ho = () => { const m = fresnel(PAL.green, 1.5, 1.7, 0.16) as THREE.ShaderMaterial; this.mats.push(m); return m; }; this.lines = glow(PAL.lime, 1.6);
    const arm = new THREE.Group(); arm.add(mesh(new THREE.CapsuleGeometry(0.105, 0.56, 12, 26), ho(), [0.1, 0, 0], [0, 0, Math.PI / 2]), mesh(rbox(0.17, 0.09, 0.2, 0.04), ho(), [0.5, 0, 0])); for (let i = 0; i < 4; i++) arm.add(mesh(new THREE.CapsuleGeometry(0.024, 0.13, 6, 12), ho(), [0.64, 0.0, 0.075 - i * 0.05], [0, 0, Math.PI / 2])); arm.add(mesh(new THREE.CapsuleGeometry(0.026, 0.09, 6, 12), ho(), [0.5, 0.06, 0.11], [0.4, 0, Math.PI / 2 - 0.5]), mesh(new THREE.CylinderGeometry(0.155, 0.175, 0.42, 30, 1, true), ho(), [-0.2, 0, 0], [0, 0, Math.PI / 2]), mesh(new THREE.TorusGeometry(0.16, 0.026, 10, 34), this.lines, [0.0, 0, 0], [0, Math.PI / 2, 0])); arm.rotation.set(0.25, -0.35, 0.18); arm.position.y = 0.1; this.a.add(arm);
    this.scan.add(mesh(new THREE.TorusGeometry(0.24, 0.016, 8, 44), this.lines, [0, 0, 0], [0, Math.PI / 2, 0]), mesh(new THREE.TorusGeometry(0.28, 0.006, 8, 44), this.lines, [0.03, 0, 0], [0, Math.PI / 2, 0])); arm.add(this.scan);
    for (const s of [-1, 1]) this.b.add(mesh(rbox(0.1, 0.72, 0.1, 0.02), ho(), [s * 0.4, 0.06, -0.03])); for (let i = 0; i < 3; i++) this.b.add(mesh(rbox(1.06, 0.15, 0.07, 0.02), ho(), [0, -0.14 + i * 0.21, 0.04], [0, 0, (i - 1) * 0.07])); this.b.add(mesh(rbox(1.0, 0.1, 0.05, 0.02), ho(), [0, 0.07, 0.09], [0, 0, 0.62])); this.b.position.y = 0.08;
    this.t = ["BITE CHECKS", "A BARRICADE"].map((s) => { const l = label(s, 0.145, "#FFFFFF", 1.3, 900, 3); l.position.set(0, -0.46, 0.1); this.root.add(l); return l; });
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(140 * 3), 3)); this.shards = new THREE.Points(g, new THREE.PointsMaterial({ map: softTex(), size: 0.05, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); this.shards.frustumCulled = false; this.root.add(this.a, this.b, this.shards);
  }
  /** k 0–1 present · from noAt it is refused: turns pink and falls apart */
  update(f: number, which: number, k: number, noAt: number) {
    const no = clamp01((f - noAt) / 44), s = k * (1 - ss(f, noAt + 6, noAt + 20)), refused = f >= noAt; this.a.visible = which === 0 && s > 0.01; this.b.visible = which === 1 && s > 0.01; (which ? this.b : this.a).scale.setScalar(Math.max(0.001, s)); this.t.forEach((l, i) => { l.visible = i === which && s > 0.01; l.scale.setScalar(Math.max(0.001, s)); });
    const c = refused ? PAL.pink : PAL.green; this.mats.forEach((m) => { for (const q of Object.values(m.uniforms)) if (q.value instanceof THREE.Color) q.value.copy(col(c, refused ? 1.8 : 1)); }); setGlow(this.lines, refused ? PAL.pink : PAL.lime, 1.6);
    this.root.position.x = refused && f < noAt + 14 ? 0.02 * Math.sin(f * 2.4) : 0; this.scan.position.x = 0.12 + 0.34 * Math.sin(f * 0.07); this.a.rotation.y = 0.12 * Math.sin(f / 40); this.b.rotation.set(0.12, -0.3 + 0.12 * Math.sin(f / 44), 0);
    this.shards.visible = no > 0 && no < 1; if (this.shards.visible) { const p = this.shards.geometry.attributes.position as THREE.BufferAttribute; for (let i = 0; i < p.count; i++) { const a = rnd(i) * 6.28, r = 0.1 + 0.45 * rnd(i * 3), e = 1 - (1 - no) ** 2; p.setXYZ(i, Math.cos(a) * r * (1 + 0.7 * e), 0.1 + Math.sin(a) * r * 0.6 - no * no * (0.9 + rnd(i * 7)), 0.1 + (rnd(i * 5) - 0.5) * 0.5 * e); } p.needsUpdate = true; this.shards.material.color.copy(col(PAL.pink, 2.2 * (1 - no))); }
  }
}

/** five guards (one figure = twenty people), a crate of rations at their feet, then a second one */
export class Guards {
  root = new THREE.Group(); men: Colonist[]; private one: THREE.Group[] = []; private two: THREE.Group[] = []; tag: ReturnType<typeof label>; x2: ReturnType<typeof label>;
  constructor() {
    const crate = () => { const g = new THREE.Group(); g.add(mesh(rbox(0.62, 0.42, 0.46, 0.04), matte("#E88A28", { roughness: 0.7 })), mesh(unitBox(), matte("#A84A14"), [0, 0.1, 0], [0, 0, 0], [0.64, 0.05, 0.48]), mesh(unitBox(), matte("#A84A14"), [0, -0.1, 0], [0, 0, 0], [0.64, 0.05, 0.48])); for (let i = 0; i < 3; i++) g.add(mesh(rbox(0.15, 0.16, 0.2, 0.06), matte(["#FFD98A", "#F6C060", "#FFE8B8"][i], { emissive: "#FF9A20", emissiveIntensity: 0.12 }), [-0.18 + i * 0.18, 0.25, 0], [0, i, 0])); shadows(g); return g; };
    const helm = metal("#FDD43B", { roughness: 0.3 }); this.men = [2, 7, 0, 6, 4].map((l, i) => {
      const c = islander(EXTRAS[l], i + 170, "#E88410", "#2A1A90", false); c.head.add(mesh(new THREE.SphereGeometry(0.135, 26, 14, 0, 6.3, 0, 1.45), helm, [0, 0.15, -0.006], [-0.1, 0, 0], [1, 1.05, 1.1]), mesh(new THREE.TorusGeometry(0.135, 0.014, 8, 30), helm, [0, 0.165, -0.004], [Math.PI / 2 - 0.1, 0, 0], [1, 1.1, 1])); c.head.parent!.add(mesh(rbox(0.1, 0.12, 0.02, 0.02), helm, [-0.07, 0.3, 0.135]));
      const pole = new THREE.Group(); pole.add(mesh(cyl(0.018, 0.02, 2.3, 10), metal("#8A94FF")), mesh(new THREE.ConeGeometry(0.05, 0.26, 4), helm, [0, 1.28, 0])); pole.position.set(0.01, -0.24, 0.05); pole.rotation.x = Math.PI / 2; c.joint("elR").add(pole); shadows(c.root); this.root.add(c.root); const a = crate(), b = crate(); this.one.push(a); this.two.push(b); this.root.add(a, b); return c;
    });
    this.tag = label("100 GUARDS", 0.5, "#FFFFFF", 1.5, 900, 6); this.x2 = label("2× RATIONS", 0.4, PAL.sun, 1.6, 900, 4); this.root.add(this.tag, this.x2);
  }
  /** row along x, facing +z */
  update(f: number, o: { y: (x: number) => number; in0: number; first: number; second: number; tag: number; x2: number; off: number }) {
    this.men.forEach((c, i) => {
      const t = clamp01((f - o.in0 - i * 4) / 46), w = 1 - t, x = (i - 2) * 1.28, ph = f * 0.2 + i; c.root.position.set(x, o.y(x), -2.6 * w * w); const sw = Math.sin(ph) * (t < 1 ? Math.min(1, w * 3) : 0), got = ss(f, o.second + i * 5 - 4, o.second + i * 5 + 14), st = Math.min(1.1, sp(f, o.in0 + 46 + i * 4, "SNAPPY_POP"));
      c.pose({ spine: [0.02 * Math.sin(f / 30 + i), 0.02 * wob(f, i, 300), 0], head: [0.16 * Math.sin(Math.min(1, got) * Math.PI), 0.08 * wob(f, i + 3, 260), 0], legL: 0.45 * sw, legR: -0.45 * sw, knL: 0.5 * Math.max(0, -sw), knR: 0.5 * Math.max(0, sw), shR: [0.55 + 0.05 * st, 0, -0.22], elR: 1.02 - 0.05 * st, shL: [0.1 + 0.5 * got * (0.6 + 0.4 * Math.sin(f / 14 + i)), 0, 0.16], elL: 0.3 + 0.7 * got }); c.live(f);
      [this.one[i], this.two[i]].forEach((g, q) => { const at = (q ? o.second : o.first) + i * 5, d = clamp01((f - at) / 12), b = Math.exp(-Math.max(0, f - at - 12) / 7) * Math.abs(Math.sin((f - at - 12) * 0.32)) * 0.1; g.visible = f >= at; g.position.set(x + 0.42, o.y(x + 0.42) + 0.23 + q * 0.45 + 3.2 * (1 - d * d) + (d >= 1 ? b : 0), 0.62); g.rotation.y = 0.24 * (rnd(i * 3 + q) - 0.5); });
    });
    const pop = (l: THREE.Object3D, a: number, y: number) => { const s = sp(f, a, "HEAVY_SLAM") * (1 - ss(f, o.off, o.off + 12)); l.visible = f > a && s > 0.01; l.scale.setScalar(Math.max(0.001, s)); l.position.set(0, o.y(0) + y, 0.1); }; pop(this.tag, o.tag, 2.95); pop(this.x2, o.x2, 2.45);
  }
}

/** height of the stone forecourt in front of (and behind) the tide gate, d metres towards the sea */
export const courtY = (d: number) => { const [x, , z] = outside(0, d, 0, 0); return heightAt(x, z) + 0.2; };
/** paving over the lawn at Ledger's gate, from inside the gate to where the causeway comes out of the ground */
export function forecourt(x0: number, stone: THREE.Material) {
  const pos: number[] = [], uv: number[] = [], idx: number[] = [], S = [-5.6, -5.2, -5.1, 0, 5.1, 5.2, 5.6], Y = [-0.9, 0.06, -0.04, 0.02, -0.04, 0.06, -0.9], n = 58;
  for (let i = 0; i <= n; i++) { const d = -16 + i; S.forEach((s, q) => { const p = outside(x0, d, courtY(d) + Y[q], s); pos.push(...p); uv.push(s / 9, d / 9); }); if (i < n) for (let q = 0; q < S.length - 1; q++) { const a = i * S.length + q, b = a + 1, c = a + S.length, e = c + 1; idx.push(a, b, c, b, e, c); } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); const m = new THREE.Mesh(g, stone); m.receiveShadow = true; return m;
}
