/** DATACENTRE: one long hall of racks, the same room every time (wake-up, outage, raid, kill switch). x = across the aisle, z = down the hall. */
import * as THREE from "three";
import { canvasTex, matte, metal, paint, rbox, setGlow } from "../../mars-air/three/mats";
import { PAL } from "../palette";
import { boxes, col, done, Dust, glow, h1, halo, mesh, Mirror, Place, put } from "../three/kit2";

/** one rack front: steel, vents and ports in the colour map, working lights in the emissive map */
const front = (lit: boolean) => canvasTex(512, 1472, (x) => {
  x.fillStyle = lit ? "#000" : "#0A0A3E"; x.fillRect(0, 0, 512, 1472); const U = 64;
  for (let r = 0; r < 23; r++) { const y = r * U, k = h1(r, 7); if (!lit) { x.fillStyle = k > 0.5 ? "#121058" : "#0D0C48"; x.fillRect(22, y + 4, 468, U - 8); x.fillStyle = "#2A28A0"; x.fillRect(22, y + 4, 468, 2); x.fillStyle = "#03021C"; if (k > 0.3) for (let i = 0; i < 26; i++) for (let j = 0; j < 4; j++) { x.beginPath(); x.arc(120 + i * 11 + (j % 2) * 5, y + 17 + j * 10, 3.6, 0, 7); x.fill(); } else for (let i = 0; i < 12; i++) x.fillRect(110 + i * 26, y + 16, 20, 30); x.fillStyle = "#3A3AC0"; x.fillRect(32, y + 14, 8, U - 28); x.fillRect(472, y + 14, 8, U - 28); }
    else for (let i = 0; i < 4; i++) { const q = h1(r, i + 9); if (q < 0.25) continue; x.fillStyle = q > 0.93 ? PAL.pink : q > 0.6 ? PAL.cyan : PAL.blue; x.fillRect(420 + (i % 2) * 20, y + 18 + Math.floor(i / 2) * 18, 12, 7); if (k <= 0.3 && i < 2) x.fillRect(112 + i * 78, y + 20, 12, 5); } }
});
export class Rack extends THREE.Group {
  led = glow(PAL.purple, 0); hal = halo(PAL.purple, 0.5, 0); unit = new THREE.Group();
  constructor() {
    super(); const steel = metal("#16125E", { roughness: 0.34 }), dark = metal("#0A0838", { roughness: 0.42 }), lip = paint("#2A20B8", { roughness: 0.3 });
    for (const s of [-1, 1]) { this.add(mesh(rbox(0.05, 2.3, 1, 0.012), steel, [s * 0.37, 1.15, 0]), mesh(rbox(0.03, 2.2, 0.03, 0.006), lip, [s * 0.335, 1.15, 0.5])); for (let i = 0; i < 40; i++) this.add(mesh(new THREE.BoxGeometry(0.01, 0.016, 0.004), dark, [s * 0.335, 0.1 + i * 0.054, 0.517])); }
    this.add(mesh(rbox(0.8, 0.05, 1, 0.012), steel, [0, 2.32, 0]), mesh(rbox(0.8, 0.06, 1, 0.012), steel, [0, 0.03, 0]), mesh(new THREE.BoxGeometry(0.7, 2.2, 0.02), dark, [0, 1.15, -0.48]));
    const vent = canvasTex(1024, 128, (x) => { x.fillStyle = "#fff"; x.fillRect(0, 0, 1024, 128); x.fillStyle = "#000"; for (let j = 0; j < 7; j++) for (let i = 0; i < 64; i++) { x.beginPath(); for (let k = 0; k < 6; k++) { const a = (k / 6) * 6.283; x.lineTo(i * 16 + (j % 2) * 8 + Math.cos(a) * 6.4, 10 + j * 18 + Math.sin(a) * 6.4); } x.fill(); } }, false), vm = new THREE.MeshStandardMaterial({ color: "#241CA0", roughness: 0.42, metalness: 0.7, bumpMap: vent, bumpScale: 3, map: vent, envMapIntensity: 1.1 });
    for (let i = 0; i < 12; i++) { const y = 0.16 + i * 0.176, u = i === 7 ? this.unit : new THREE.Group(); u.position.set(0, y, 0.5); u.add(mesh(rbox(0.63, 0.155, 0.05, 0.012), steel), mesh(new THREE.PlaneGeometry(0.4, 0.1), vm, [-0.06, 0, 0.0262])); for (const s of [-1, 1]) u.add(mesh(new THREE.CapsuleGeometry(0.008, 0.09, 6, 12), lip, [s * 0.285, 0, 0.045]), mesh(new THREE.SphereGeometry(0.0085, 12, 8), dark, [s * 0.255, 0.05, 0.027])); for (let k = 0; k < 3; k++) u.add(mesh(rbox(0.03, 0.022, 0.012, 0.003), dark, [0.185, -0.035 + k * 0.035, 0.026])); if (i !== 7) u.add(mesh(new THREE.CircleGeometry(0.0045, 12), glow(PAL.blue, 0.0), [0.225, 0.03, 0.0262])); this.add(u); }
    this.unit.add(mesh(new THREE.CylinderGeometry(0.0115, 0.0125, 0.012, 28), matte("#05000F", { roughness: 0.2 }), [0.225, 0.028, 0.029], [Math.PI / 2, 0, 0]), mesh(new THREE.SphereGeometry(0.0085, 24, 16), this.led, [0.225, 0.028, 0.034], [0, 0, 0], [1, 1, 0.55]), this.hal); this.hal.position.set(0.225, 0.028, 0.06); this.traverse((m) => { m.castShadow = m.receiveShadow = true; });
  }
  light(k: number, size = 0.35) { setGlow(this.led, "#C060FF", 0.03 + 5 * k); (this.hal.material as THREE.SpriteMaterial).color.copy(col(PAL.purple, 0.9 * k)); this.hal.scale.setScalar(size); }
}
export class Datacentre extends Place {
  floor = new Mirror(120, { base: "#030020", k: 1.05, soft: 0.35, grid: 0.9, gridC: "#0838C8" }); racks: THREE.InstancedMesh; private em: THREE.MeshStandardMaterial; strips: THREE.InstancedMesh; hero = new Rack(); dust = new Dust(500, [9, 4, 26], PAL.cyan, 0.018, 0.7); readonly N = 72;
  constructor(env: THREE.Texture) {
    super(env, { fog: "#04002E", fogK: 0.035, env: 0.4 }); const { scene } = this, steel = metal("#120E55", { roughness: 0.42 });
    this.em = new THREE.MeshStandardMaterial({ color: "#FFFFFF", map: front(false), emissiveMap: front(true), emissive: "#ffffff", emissiveIntensity: 1, roughness: 0.45, metalness: 0.55, envMapIntensity: 0.7 });
    const u = { on: { value: 1 }, t: { value: 0 }, z0: { value: 999 } }; this.em.userData.u = u; this.em.onBeforeCompile = (s) => { Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 iw; varying float iid;").replace("#include <project_vertex>", "#include <project_vertex>\niw = (modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz; iid = fract(sin(dot(instanceMatrix[3].xz, vec2(12.9,78.2)))*43758.5);"); s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 iw; varying float iid; uniform float on, t, z0;").replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\nfloat rw = floor(iw.y*10.); float bk = .35+.65*step(.4, fract(sin(rw*91.7+iid*47.)*437.5 + t*(.4+iid*.9))); totalEmissiveRadiance *= bk*1.7*on*step(iw.z, z0)*smoothstep(.0,.02,on);"); };
    this.racks = boxes(this.N, [steel, steel, steel, steel, this.em, steel] as unknown as THREE.Material, new THREE.BoxGeometry(0.8, 2.3, 1)); for (let i = 0; i < this.N; i++) { const s = i % 2 ? 1 : -1, k = Math.floor(i / 2); put(this.racks, i, [s * 1.9, 1.15, 6 - k * 0.84], 1, [0, -s * Math.PI / 2, 0]); } done(this.racks); this.racks.castShadow = this.racks.receiveShadow = true;
    this.strips = boxes(18, glow(PAL.cyan, 1.4)); for (let i = 0; i < 18; i++) put(this.strips, i, [0, 3.35, 5 - i * 1.8], [0.9, 0.03, 0.12]); done(this.strips); for (const s of [-1, 1]) { scene.add(mesh(rbox(0.3, 0.12, 34, 0.03), steel, [s * 1.1, 2.95, -9]), mesh(new THREE.CylinderGeometry(0.05, 0.05, 34, 12), paint(s > 0 ? PAL.blue : PAL.royal), [s * 0.75, 3.05, -9], [Math.PI / 2, 0, 0])); } scene.add(mesh(new THREE.PlaneGeometry(8, 40), matte("#060030"), [0, 3.45, -9], [Math.PI / 2, 0, 0]), mesh(rbox(3, 2.5, 0.2, 0.05), steel, [0, 1.25, -24.4]));
    this.hero.visible = false; scene.add(this.floor, this.racks, this.strips, this.hero, this.dust);
  }
  /** on: rack lights · ceil: ceiling lights · dark: racks with z above this are off */
  live(f: number, o: { on?: number; ceil?: number; z0?: number; ceilC?: string } = {}) { const u = this.em.userData.u; u.t.value = f / 60; u.on.value = o.on ?? 1; u.z0.value = o.z0 ?? 999; setGlow(this.strips.material as THREE.MeshBasicMaterial, o.ceilC ?? PAL.cyan, 1.4 * (o.ceil ?? 1)); this.dust.at(f); }
}
/** one lonely machine in an endless dark hall */
export class LoneServer extends Place {
  floor = new Mirror(200, { base: "#020016", k: 1.3, soft: 0.5 }); box = new THREE.Group(); led = glow(PAL.purple, 3); ring = glow(PAL.purple, 2); hal = halo(PAL.purple, 3, 0.4); dust = new Dust(500, [16, 7, 16], "#8AA8FF", 0.02, 0.7);
  constructor(env: THREE.Texture) {
    super(env, { fog: "#020018", fogK: 0.02, env: 0.35 }); const st = paint("#1A1488", { roughness: 0.3, metalness: 0.6 }), dk = metal("#0A0838", { roughness: 0.4 }), { box } = this;
    box.add(mesh(rbox(0.9, 1.25, 1.1, 0.05), st, [0, 0.72, 0]), mesh(rbox(0.96, 0.1, 1.16, 0.03), dk, [0, 0.06, 0]), mesh(rbox(0.78, 1.08, 0.04, 0.02), dk, [0, 0.72, 0.545])); for (let i = 0; i < 5; i++) { box.add(mesh(rbox(0.72, 0.17, 0.05, 0.02), st, [0, 0.31 + i * 0.205, 0.56])); for (let k = 0; k < 9; k++) box.add(mesh(rbox(0.03, 0.09, 0.02, 0.006), dk, [-0.28 + k * 0.048, 0.31 + i * 0.205, 0.583])); box.add(mesh(new THREE.CircleGeometry(0.014, 20), i === 4 ? this.led : glow(PAL.blue, 0.7), [0.28, 0.31 + i * 0.205, 0.5865])); }
    box.add(mesh(new THREE.TorusGeometry(0.1, 0.008, 10, 50), this.ring, [0.16, 1.13, 0.587]), this.hal); box.children.forEach((m) => { m.castShadow = m.receiveShadow = true; }); this.hal.position.set(0.16, 1.13, 0.75); this.scene.add(this.floor, box, this.dust);
  }
}
