/** Day 120: the real carrier with its lights and helicopters, and the launch with rows of empty seats, one of them marked YOU. Origin of the launch = waterline, bow towards −z (the islands). */
import * as THREE from "three";
import { rnd } from "../../mars-air/three/anim";
import { glow, halo, label, mesh, rbox, setGlow } from "../../mars-air/three/mats";
import { PAL } from "../palette";
import { Bag, ball, cyl, unitBox } from "./bag";
import { beamMat } from "./island";
import { carrierGeo } from "./projection";

export class RealCarrier {
  root = new THREE.Group(); private helis: { g: THREE.Group; r: THREE.Mesh; b: THREE.Mesh }[] = []; private bulbs: THREE.InstancedMesh; private blink: THREE.MeshBasicMaterial; private beams: THREE.ShaderMaterial;
  constructor() {
    const hull = new THREE.Mesh(carrierGeo(), new THREE.MeshStandardMaterial({ color: "#6E7CCB", roughness: 0.55, metalness: 0.35, envMapIntensity: 0.8 })); hull.castShadow = hull.receiveShadow = true; this.root.add(hull);
    this.bulbs = new THREE.InstancedMesh(new THREE.SphereGeometry(0.8, 8, 6), new THREE.MeshBasicMaterial({ toneMapped: false }), 120); const m = new THREE.Matrix4(), c = new THREE.Color();
    for (let i = 0; i < 120; i++) { const row = i < 60 ? 0 : i < 104 ? 1 : 2, k = row === 0 ? i / 59 : row === 1 ? (i - 60) / 43 : (i - 104) / 15; if (row === 0) m.makeTranslation(-158 + k * 320, 21.8, -27); else if (row === 1) m.makeTranslation(-150 + k * 290, 10 + (i % 2) * 4, -21.4); else m.makeTranslation(-42 + k * 42, 27 + (i % 3) * 5, 21.2); this.bulbs.setMatrixAt(i, m); this.bulbs.setColorAt(i, c.set(row === 0 ? PAL.cyan : PAL.sun).multiplyScalar(row === 0 ? 3 : rnd(i) > 0.3 ? 2.4 : 0.2)); }
    this.bulbs.frustumCulled = false; this.root.add(this.bulbs); this.blink = glow(PAL.pink, 3); this.root.add(mesh(ball(1.2, 10), this.blink, [-20, 70, 27]));
    this.beams = beamMat("#CFE8FF", 0.5);
    for (let i = 0; i < 3; i++) {
      const b = new Bag(), col = "#4A58B8"; b.add(rbox(6.4, 2.5, 2.3, 0.7), col).add(rbox(2.2, 1.7, 2.0, 0.6), "#00DCFF", { p: [2.6, 0.1, 0] }).add(cyl(0.2, 0.55, 6.4, 10), col, { p: [-5.8, 0.5, 0], r: [0, 0, Math.PI / 2] }).add(unitBox(), col, { p: [-8.6, 1.3, 0], s: [1.1, 2.2, 0.16] }).add(cyl(0.2, 0.2, 0.8, 8), "#1A1A78", { p: [0, 1.6, 0] }); for (const s of [-1, 1]) b.add(unitBox(), "#1A1A78", { p: [0.2, -1.6, s], s: [5, 0.12, 0.14] });
      const g = new THREE.Group(), r = mesh(unitBox(), new THREE.MeshStandardMaterial({ color: "#1A1A78", transparent: true, opacity: 0.75 }), [0, 2.1, 0], [0, 0, 0], [13.5, 0.07, 0.42]), bm = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 5.5, 34, 24, 1, true).translate(0, -17, 0), this.beams); bm.renderOrder = 8; bm.position.set(2.5, -1, 0); g.add(new THREE.Mesh(b.geo(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4, metalness: 0.3 })), r, bm, mesh(ball(0.22, 8), this.blink, [-8.6, 2.5, 0])); this.root.add(g); this.helis.push({ g, r, b: bm });
    }
  }
  update(f: number) {
    this.root.position.y = -3.2 + 0.25 * Math.sin(f * 0.017); setGlow(this.blink, PAL.pink, Math.sin(f * 0.16) > 0.3 ? 5 : 0.2);
    this.helis.forEach(({ g, r, b }, i) => { const a = f * 0.0042 + i * 2.2; g.position.set(Math.cos(a) * [70, 120, 95][i] - 20, [56, 74, 92][i] + 2 * Math.sin(f * 0.02 + i), -70 + Math.sin(a) * [46, 60, 80][i]); g.rotation.set(0, -a - Math.PI / 2, -0.1); r.rotation.y = f * 0.83 + i; b.rotation.set(0.16 * Math.sin(f * 0.02 + i), 0, 0.2 * Math.sin(f * 0.016 + i * 2)); });
  }
}

export const ROWS = 5, COLS = 4;
export const seatAt = (i: number): [number, number] => [((i % COLS) - 1.5) * 1.02 + ((i % COLS) > 1 ? 0.34 : -0.34), -5.2 + Math.floor(i / COLS) * 1.75];
/** the last seat, alone on the centre line at the stern */
export const YOU: [number, number] = [0, 4.6];
export class Launch {
  root = new THREE.Group(); private seats: THREE.MeshStandardMaterial[] = []; private rims: THREE.MeshBasicMaterial[] = []; tag: THREE.Group = new THREE.Group(); you: THREE.MeshBasicMaterial; light: THREE.PointLight; private lamp: THREE.MeshBasicMaterial; private spots: THREE.PointLight[] = [];
  constructor() {
    const b = new Bag(), hull = "#3A48B4", pk = "#E01A80", wh = "#E8ECFF", g = new THREE.BoxGeometry(5.8, 2.3, 16, 6, 3, 18), p = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) { const y = p.getY(i), z = p.getZ(i), n = Math.max(0, -z / 8 - 0.45) / 0.55; p.setX(i, p.getX(i) * (1 - n * n * 0.45) * (y < -0.4 ? 0.74 : 1)); if (y < 0) p.setY(i, y + n * n * 1.1); } g.computeVertexNormals();
    b.add(g, hull, { p: [0, -0.25, 0] }).add(unitBox(), "#5A3CB8", { p: [0, 0.94, 0.5], s: [5.2, 0.05, 14] });
    for (let i = 0; i < 16; i++) b.add(unitBox(), "#4A2CA0", { p: [0, 0.975, -6 + i * 0.86], s: [5.1, 0.02, 0.05] });
    for (const s of [-1, 1]) { b.add(rbox(0.3, 0.72, 13.6, 0.1), hull, { p: [s * 2.75, 1.22, 0.9] }).add(rbox(0.4, 0.13, 13.8, 0.05), pk, { p: [s * 2.75, 1.62, 0.9] }); for (let i = 0; i < 6; i++) b.add(new THREE.TorusGeometry(0.36, 0.13, 10, 22), "#1A1270", { p: [s * 3.0, 0.5, -4 + i * 2.2], r: [0, Math.PI / 2, 0] }); for (let i = 0; i < 4; i++) b.add(cyl(0.035, 0.035, 0.9, 8), wh, { p: [s * 2.75, 2.1, -4.5 + i * 3.6] }); }
    b.add(unitBox(), hull, { p: [0, 1.25, 7.9], s: [5.5, 0.75, 0.3] }).add(unitBox(), pk, { p: [0, 1.66, 7.9], s: [5.6, 0.12, 0.4] }).add(unitBox(), "#4450C0", { p: [0, 0.62, -9.0], r: [0.16, 0, 0], s: [2.6, 0.12, 3.4] }); for (let i = 0; i < 6; i++) b.add(unitBox(), "#FFB020", { p: [0, 0.72 - i * 0.075 + 0.17, -8.0 - i * 0.46], r: [0.16, 0, 0], s: [2.4, 0.03, 0.12] });
    const all = [...Array.from({ length: ROWS * COLS }, (_, i) => seatAt(i)), YOU];
    all.forEach(([x, z], i) => {
      for (const s of [-1, 1]) b.add(cyl(0.03, 0.04, 0.46, 8), wh, { p: [x + s * 0.28, 1.18, z] }); const last = i === all.length - 1, M = new THREE.MeshStandardMaterial({ color: last ? "#FFB020" : "#2A66E0", roughness: 0.55, envMapIntensity: 0.6, emissive: last ? "#FF8A00" : "#0089F5", emissiveIntensity: 0 }), R = glow(last ? PAL.sun : PAL.cyan, 0); this.seats.push(M); this.rims.push(R);
      const o = new THREE.Group(); o.position.set(x, 1.42, z); o.add(mesh(rbox(0.74, 0.13, 0.66, 0.05), M), mesh(rbox(0.74, 0.82, 0.11, 0.05), M, [0, 0.46, 0.33], [0.12, 0, 0]), mesh(rbox(0.8, 0.03, 0.03, 0.01), R, [0, 0.885, 0.385]), mesh(rbox(0.03, 0.8, 0.03, 0.01), R, [-0.39, 0.46, 0.335], [0.12, 0, 0]), mesh(rbox(0.03, 0.8, 0.03, 0.01), R, [0.39, 0.46, 0.335], [0.12, 0, 0])); o.traverse((q) => { if ((q as THREE.Mesh).isMesh) q.castShadow = q.receiveShadow = true; }); this.root.add(o);
    });
    const m = new THREE.Mesh(b.geo(), new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.45, clearcoat: 0.35, envMapIntensity: 0.7 })); m.castShadow = m.receiveShadow = true; this.root.add(m);
    const t = label("YOU", 0.3, "#2A0070", 1, 900, 8); this.you = t.material; t.position.set(YOU[0], 1.93, YOU[1] + 0.425); t.rotation.x = 0.12; this.tag.add(t); this.root.add(this.tag);
    this.light = new THREE.PointLight("#FFC060", 0, 7, 1.4); this.light.position.set(YOU[0] + 0.6, 3.3, YOU[1] + 1.2); this.lamp = glow(PAL.sun, 2.2); this.root.add(this.light); for (let i = 0; i < 4; i++) for (const s of [-1, 1]) { this.root.add(mesh(ball(0.1, 10), this.lamp, [s * 2.75, 2.6, -4.5 + i * 3.6])); } for (const z of [-3.5, 2]) { const h = halo(PAL.sun, 0.1, 0); this.root.add(h); const L = new THREE.PointLight("#FFB860", 0, 10, 1.3); L.position.set(0, 3.8, z); this.root.add(L); this.spots.push(L); }
  }
  /** lit(i) 0–1 for the twenty seats; you 0–1 */
  update(f: number, lit: (i: number) => number, you: number, on = 1) {
    this.root.position.y = -3.2 + 0.09 * Math.sin(f * 0.031); this.root.rotation.set(0.008 * Math.sin(f * 0.027), 0, 0.014 * Math.sin(f * 0.022 + 1));
    this.seats.forEach((m, i) => { const k = i === ROWS * COLS ? you : lit(i); m.emissiveIntensity = 0.5 * k; setGlow(this.rims[i], i === ROWS * COLS ? PAL.sun : PAL.cyan, 0.04 + 1.35 * k); }); this.light.intensity = 9 * you; this.you.opacity = you; this.tag.visible = you > 0.4; this.spots.forEach((s) => (s.intensity = 13 * on));
  }
}
