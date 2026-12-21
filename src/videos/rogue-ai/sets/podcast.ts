/** PODCAST STUDIO: warm lamps, foam walls, two microphones, one ON AIR sign. The actor lives here. Table centre at the origin; the actor sits at −z facing +z. */
import * as THREE from "three";
import { canvasTex, matte, metal, paint, rbox, setGlow, tube } from "../../mars-air/three/mats";
import { PAL } from "../palette";
import { CAST, Person } from "../three/person";
import { boxes, col, done, Dust, glow, h1, halo, mesh, Place, put, type V3 } from "../three/kit2";

export const mic = () => {
  const g = new THREE.Group(), dk = metal("#120A50", { roughness: 0.3 }), gd = paint("#FFB81E", { roughness: 0.22, metalness: 0.85 }), grid = canvasTex(256, 256, (x) => { x.fillStyle = "#fff"; x.fillRect(0, 0, 256, 256); x.fillStyle = "#000"; for (let i = 0; i < 32; i++) for (let j = 0; j < 32; j++) { x.beginPath(); x.arc(i * 8 + (j % 2) * 4, j * 8, 2.7, 0, 7); x.fill(); } }, false);
  g.add(mesh(new THREE.CapsuleGeometry(0.036, 0.055, 14, 36), new THREE.MeshStandardMaterial({ color: "#8A7CF0", metalness: 0.9, roughness: 0.32, bumpMap: grid, bumpScale: 5, envMapIntensity: 1.2 }), [0, 0, 0], [Math.PI / 2, 0, 0]), mesh(new THREE.TorusGeometry(0.037, 0.005, 10, 44), gd, [0, 0, 0.032]), mesh(new THREE.CylinderGeometry(0.034, 0.026, 0.11, 36), dk, [0, 0, 0.085], [Math.PI / 2, 0, 0]), mesh(new THREE.TorusGeometry(0.058, 0.0035, 8, 50), gd, [0, 0, 0.05]), mesh(new THREE.SphereGeometry(0.005, 12, 8), glow(PAL.red, 3), [0, 0.034, 0.08])); return g;
};
export class Podcast extends Place {
  actor = new Person(CAST.actor); host = new Person(CAST.host); air = glow(PAL.red, 2); airH = halo(PAL.red, 2.6, 0.4); bulbs = glow("#FFC860", 2); neon = glow(PAL.pink, 2.2); dust = new Dust(260, [5, 3, 5], PAL.sun, 0.01, 0.7); mics: THREE.Group[] = []; private foam: THREE.InstancedMesh; back = new THREE.Group(); front = new THREE.Group(); onair: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>;
  constructor(env: THREE.Texture) {
    super(env, { fog: "#0A0030", env: 0.42, shadow: 2048 }); const { scene } = this, wood = paint("#5A1E8C", { roughness: 0.55, metalness: 0.05, clearcoat: 0.08, clearcoatRoughness: 0.5 }), dk = metal("#160E5C", { roughness: 0.35 }), fab = matte("#0B2A9A", { roughness: 0.95 });
    scene.add(mesh(new THREE.PlaneGeometry(14, 14), matte("#12084A", { roughness: 0.55 }), [0, 0, 0], [-Math.PI / 2, 0, 0]), mesh(new THREE.CylinderGeometry(1.9, 1.9, 0.02, 80), matte("#2A0E8C", { roughness: 0.95 }), [0, 0.01, 0]));
    scene.add(mesh(new THREE.CylinderGeometry(0.72, 0.72, 0.05, 80), wood, [0, 0.74, 0]), mesh(new THREE.TorusGeometry(0.72, 0.012, 10, 100), paint("#FFB81E", { metalness: 0.8 }), [0, 0.74, 0], [Math.PI / 2, 0, 0]), mesh(new THREE.CylinderGeometry(0.06, 0.09, 0.7, 24), dk, [0, 0.36, 0]), mesh(new THREE.CylinderGeometry(0.4, 0.44, 0.03, 48), dk, [0, 0.03, 0]));
    // foam wedges behind the actor
    this.foam = boxes(18 * 9, matte("#ffffff", { roughness: 0.95 }), new THREE.ConeGeometry(0.21, 0.16, 4).rotateY(Math.PI / 4).rotateX(Math.PI / 2));
    for (let i = 0; i < 162; i++) { const a = i % 18, b = Math.floor(i / 18); put(this.foam, i, [(a - 8.5) * 0.3, 0.55 + b * 0.3, -2.55], 1); this.foam.setColorAt(i, new THREE.Color((a + b) % 7 === 0 ? "#6A10D8" : (a * 3 + b) % 5 === 0 ? "#1430C8" : "#1C1096").multiplyScalar(0.6 + 0.4 * h1(i))); }
    done(this.foam); this.foam.receiveShadow = true; this.back.add(this.foam, mesh(new THREE.BoxGeometry(6, 3.3, 0.12), matte("#0C0640"), [0, 1.6, -2.72])); scene.add(this.back);
    // ON AIR
    const sg = new THREE.Group(); this.onair = new THREE.Mesh(new THREE.PlaneGeometry(1.02, 0.34), new THREE.MeshBasicMaterial({ map: canvasTex(768, 256, (x) => { x.fillStyle = "#1A0010"; x.fillRect(0, 0, 768, 256); x.font = "900 176px Nunito, sans-serif"; x.fillStyle = "#fff"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("ON AIR", 384, 138); }), toneMapped: false })); this.onair.position.z = 0.062;
    sg.add(mesh(rbox(1.16, 0.46, 0.1, 0.05), dk), mesh(rbox(1.1, 0.4, 0.11, 0.03), this.air), this.onair, this.airH); this.airH.position.z = 0.2; sg.position.set(1.35, 2.35, -2.42); this.back.add(sg);
    // neon sound wave
    const pts: V3[] = Array.from({ length: 60 }, (_, i) => { const u = i / 59; return [-2.35 + u * 2.4, 2.35 + Math.sin(u * 34) * 0.24 * Math.sin(u * Math.PI) ** 1.5 * (0.6 + 0.4 * Math.sin(u * 9)), -2.36]; }); this.back.add(mesh(tube(pts, 0.013, 300), this.neon));
    // bulbs on a string, chairs
    for (let i = 0; i < 11; i++) { const x = (i - 5) * 0.62, y = 2.95 + 0.012 * (i - 5) ** 2; scene.add(mesh(new THREE.SphereGeometry(0.035, 16, 12), this.bulbs, [x, y - 0.06, -1.9]), mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.05, 10), dk, [x, y, -1.9])); }
    for (const [z, r, c] of [[-1.02, 0, fab], [1.02, Math.PI, matte("#FF8A00", { roughness: 0.95 })]] as const) {
      const ch = new THREE.Group(); ch.add(mesh(rbox(0.72, 0.18, 0.66, 0.07, 5), c, [0, 0.4, 0]), mesh(rbox(0.74, 0.78, 0.16, 0.07, 5), c, [0, 0.76, -0.33], [-0.12, 0, 0]), mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.3, 14), dk, [0, 0.18, 0]), mesh(new THREE.CylinderGeometry(0.26, 0.28, 0.025, 36), dk, [0, 0.03, 0]));
      for (const s of [-1, 1]) ch.add(mesh(rbox(0.12, 0.24, 0.56, 0.05, 5), c, [s * 0.38, 0.55, 0.02])); ch.position.z = z; ch.rotation.y = r; (z > 0 ? this.front : scene).add(ch);
    }
    // microphones on arms
    for (const s of [-1, 1]) { const m = mic(), g = new THREE.Group(); m.position.set(s * 0.05, 1.085, s * 0.6); m.rotation.y = s < 0 ? 0 : Math.PI; g.add(m, mesh(tube([[s * 0.55, 0.76, s * 0.2], [s * 0.56, 1.0, s * 0.2], [s * 0.42, 1.1, s * 0.24], [s * 0.17, 1.02, s * 0.42], [s * 0.05, 1.055, s * 0.5]], 0.009, 50), dk), mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.05, 20), dk, [s * 0.55, 0.78, s * 0.2])); this.mics.push(g); (s > 0 ? this.front : scene).add(g); }
    for (const [x, z, c] of [[0.3, -0.34, PAL.sun], [-0.34, 0.32, PAL.pink]] as const) scene.add(mesh(new THREE.CylinderGeometry(0.036, 0.03, 0.09, 28), paint(c), [x, 0.81, z]), mesh(new THREE.TorusGeometry(0.024, 0.006, 8, 24), paint(c), [x + 0.04, 0.81, z]));
    this.actor.root.position.set(0, 0, -1.0); this.host.root.position.set(0, 0, 1.0); this.host.root.rotation.y = Math.PI; scene.add(this.actor.root, this.host.root, this.front, this.dust); this.back.traverse((m) => { m.receiveShadow = true; });
  }
  /** warm 1 = normal evening, 0 = the moment it goes wrong (red) */
  live(f: number, warm = 1, k = 1) {
    const r = 1 - warm, bad = r > 0.5; setGlow(this.air, PAL.red, (1.5 + 0.8 * r) * k); (this.airH.material as THREE.SpriteMaterial).color.copy(col(PAL.red, (0.3 + 0.5 * r) * k)); this.onair.material.color.setScalar((1 + r) * k); setGlow(this.bulbs, "#FFC860", 2.2 * warm * k); setGlow(this.neon, bad ? PAL.red : PAL.pink, 2 * k); this.dust.at(f);
    this.spot([-1.6, 3.4, 1.7], [0, 1.15, -0.9], 26 * k, bad ? "#FF9AB0" : "#FFE2B8", 0.5, 0.9); this.rim(this.rimA, [0.9, 0.4, -0.9], 2.2 * k, bad ? PAL.red : PAL.azure); this.rim(this.rimB, [-0.9, 0.5, -0.9], 1.7 * k, PAL.pink); this.point(this.pA, [1.3, 2.1, -1.8], (2.2 + 3 * r) * k, PAL.red); this.point(this.pB, [-1.8, 1.8, -1.4], 3 * warm * k, "#FFB040"); this.hemi.intensity = 0.42 * k;
  }
}
/** seated, forearms on the table, leaning in */
export const AT_MIC = { sit: 1, spine: [0.16, 0, 0] as V3, neck: [0.04, 0, 0] as V3, shL: [0.62, 0, 0.16] as V3, elL: 1.25, shR: [0.62, 0, -0.16] as V3, elR: 1.25, wrL: [0, 0, 0.2] as V3, wrR: [0, 0, -0.2] as V3, legL: 0.05, legR: 0.05 };
