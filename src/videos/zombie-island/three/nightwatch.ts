/**
 * Cinder's first night: the drones, the cut-open house with every bedroom in it, and the cloth that covers the lens (a curtain, Cinder's cape).
 * Rooms: x to the right, y up from the lowest floor, z = 0 is the open front, the back wall is at −RD.
 */
import * as THREE from "three";
import { clamp01, lerp, rnd } from "../../mars-air/three/anim";
import { glow, halo, mesh, metal, paint, rbox, setGlow, shadows } from "../../mars-air/three/mats";
import { PAL } from "../palette";
import { Bag, ball, cyl, unitBox, type V3 } from "./bag";

// ── cloth over the lens ─────────────────────────────────────────────────────
/** pair: two curtains that meet at k = 1 · sweep: one cloth that crosses from left to right (k 0 → 1 arrives and covers, 1 → 2 leaves) */
export class ClothVeil {
  mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
  constructor() {
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { k: { value: 0 }, t: { value: 0 }, sweep: { value: 0 }, a: { value: new THREE.Color() }, b: { value: new THREE.Color() }, h: { value: new THREE.Color() } },
      vertexShader: `varying vec2 q; void main(){ q = position.xy; gl_Position = vec4(position.xy, 0., 1.); }`,
      fragmentShader: `varying vec2 q; uniform float k, t, sweep; uniform vec3 a, b, h;
        void main(){ float y = q.y*.5+.5, wv = .05*sin(y*5.+t*.11)+.03*sin(y*11.-t*.17); float d, u;
          if(sweep<.5){ float e = (1.-k)*1.12-.08*k; d = abs(q.x)-e+wv*(1.-k*.6); u = (abs(q.x)-e)/(1.+.4*(1.-k)); }
          else { float lead = -1.35+2.9*min(k,1.)+.28*(y-.5), tail = -1.5+3.1*max(k-1.,0.)+.34*(.5-y); d = min(lead-q.x, q.x-tail)+wv; u = q.x-lead*.6; }
          if(d<0.) discard; float ph = u*15.+1.6*sin(y*2.2+u*3.+t*.03)+.5*sin(y*7.+t*.06); float f = .5+.5*sin(ph), g = .5+.5*sin(ph*2.3+1.3+y*2.); float sh = f*.75+g*.25;
          vec3 c = mix(b, a, smoothstep(.1,.95,sh)); c += h*pow(sh,7.)*.55; float wx = sin(q.x*900.)*sin(q.y*620.); c *= .965+.035*wx; c *= .72+.28*y; c = mix(c, h, smoothstep(.035,.012,d)*.55); gl_FragColor = vec4(c, 1.); }` }));
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 98;
  }
  set(k: number, f: number, sweep: boolean, a: string, b: string, hi: string) { const u = this.mesh.material.uniforms; this.mesh.visible = k > 0.004 && k < (sweep ? 1.996 : 9); u.k.value = k; u.t.value = f; u.sweep.value = sweep ? 1 : 0; u.a.value.set(a); u.b.value.set(b); u.h.value.set(hi); }
}

// ── drones ──────────────────────────────────────────────────────────────────
const fan = (c: string) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { c: { value: new THREE.Color(c) }, k: { value: 1 }, t: { value: 0 } }, vertexShader: `varying vec2 q; void main(){ q = uv; vec4 p = vec4(position,1.);\n#ifdef USE_INSTANCING\n p = instanceMatrix*p;\n#endif\n gl_Position = projectionMatrix*modelViewMatrix*p; }`, fragmentShader: `varying vec2 q; uniform vec3 c; uniform float k, t; void main(){ float l = pow(1.-q.y,1.2)*.55+.12; l *= .72+.28*sin(q.x*70.+t*.2)*sin(q.x*23.-t*.13); l += .9*smoothstep(.035,.0,q.y); l *= smoothstep(0.,.06,q.x)*smoothstep(1.,.94,q.x); gl_FragColor = vec4(c*l*k, 1.); }` });
/** hero drone: 0.6 wide, eye looks down and forward; the scan is a thin sheet of light that falls on the bed */
export class Drone {
  root = new THREE.Group(); body = new THREE.Group(); sheet: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>; private eye = glow(PAL.pink, 3); private rings = glow(PAL.magenta, 1.4); private h = halo(PAL.magenta, 0.5, 0.6); private blades: THREE.Mesh[] = [];
  constructor(w = 0.62, drop = 1.0) {
    const shell = paint("#6A0078", { roughness: 0.25 }), dark = metal("#1C0A52", { roughness: 0.3 }), lite = paint(PAL.pink, { roughness: 0.3 }), b = this.body;
    b.add(mesh(new THREE.SphereGeometry(0.13, 32, 20), shell, [0, 0, 0], [0, 0, 0], [1.15, 0.62, 1.25]), mesh(new THREE.TorusGeometry(0.138, 0.012, 10, 44), lite, [0, 0.008, 0], [Math.PI / 2, 0, 0], [1.1, 1.2, 1]), mesh(new THREE.SphereGeometry(0.062, 24, 16), dark, [0, -0.03, 0.115]), mesh(new THREE.SphereGeometry(0.04, 20, 14), this.eye, [0, -0.034, 0.148]), mesh(new THREE.TorusGeometry(0.052, 0.008, 8, 28), lite, [0, -0.034, 0.15]), mesh(rbox(0.03, 0.06, 0.13, 0.012), lite, [0, 0.09, -0.06], [-0.25, 0, 0]), mesh(rbox(0.16, 0.02, 0.02, 0.008), this.eye, [0, -0.072, 0.02]));
    for (const [x, z] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { const p: V3 = [x * 0.235, 0.03, z * 0.2]; b.add(mesh(cyl(0.013, 0.018, 0.2, 10), dark, [x * 0.15, 0.015, z * 0.125], [Math.PI / 2, 0, (Math.PI / 2 - 0.7) * x * z]), mesh(new THREE.TorusGeometry(0.098, 0.016, 12, 40), dark, p, [Math.PI / 2, 0, 0]), mesh(new THREE.TorusGeometry(0.098, 0.006, 8, 40), this.rings, [p[0], p[1] + 0.016, p[2]], [Math.PI / 2, 0, 0]), mesh(cyl(0.016, 0.02, 0.045, 12), lite, p)); const bl = mesh(rbox(0.17, 0.004, 0.018, 0.002), metal("#B8A8FF", { transparent: true, opacity: 0.55 }), [p[0], p[1] + 0.012, p[2]]); this.blades.push(bl); b.add(bl); }
    shadows(b); this.root.add(b); this.h.position.set(0, -0.034, 0.2); b.add(this.h);
    const g = new THREE.BufferGeometry(); const n = 12, pos: number[] = [], uv: number[] = [], idx: number[] = []; for (let i = 0; i <= n; i++) { const u = i / n; pos.push(0, -0.07, (u - 0.5) * 0.12, 0, -drop, (u - 0.5) * 2 * w); uv.push(u, 1, u, 0); if (i < n) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); } g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
    this.sheet = new THREE.Mesh(g, fan(PAL.magenta)); this.sheet.renderOrder = 8; this.root.add(this.sheet);
  }
  update(f: number, scan: number, alarm = 0) { this.blades.forEach((b, i) => (b.rotation.y = f * 1.9 * (i % 2 ? 1 : -1) + i)); const p = 0.5 + 0.5 * Math.sin(f * 0.5); setGlow(this.eye, alarm > 0.5 ? PAL.yellow : PAL.pink, 3 + 2.5 * alarm * p); setGlow(this.rings, PAL.magenta, 1.3 + alarm * p); (this.h.material as THREE.SpriteMaterial).color.set(alarm > 0.5 ? PAL.yellow : PAL.magenta).multiplyScalar(0.5 + 0.4 * alarm * p); this.sheet.visible = scan > 0.01; this.sheet.material.uniforms.k.value = 1.25 * scan; this.sheet.material.uniforms.t.value = f; }
}

/** many drones over a town: body + light + streak, all instanced */
export class Swarm {
  root = new THREE.Group(); private a: THREE.InstancedMesh; private b: THREE.InstancedMesh; private c: THREE.InstancedMesh; private m = new THREE.Matrix4(); private q = new THREE.Quaternion(); private s = new THREE.Vector3(); private v = new THREE.Vector3(); private up = new THREE.Vector3(0, 1, 0); private col = new THREE.Color();
  constructor(readonly n: number, readonly path: (i: number, f: number, o: THREE.Vector3) => void, readonly size = 1.15) {
    const g = new Bag().add(ball(0.2, 14), "#7A0090", { s: [1.15, 0.6, 1.25] }); for (const [x, z] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) g.add(new THREE.TorusGeometry(0.15, 0.03, 8, 20), "#2A1290", { p: [x * 0.36, 0.04, z * 0.3], r: [Math.PI / 2, 0, 0] }).add(unitBox(), "#3A1AA0", { p: [x * 0.2, 0.03, z * 0.17], r: [0, -x * z * 0.7, 0], s: [0.3, 0.04, 0.05] });
    this.a = new THREE.InstancedMesh(g.geo(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.35, metalness: 0.3 }), n); this.b = new THREE.InstancedMesh(ball(0.13, 10), new THREE.MeshBasicMaterial({ toneMapped: false }), n);
    this.c = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.11, 0.0, 1, 8, 1, true).translate(0, -0.5, 0), new THREE.MeshBasicMaterial({ color: new THREE.Color(PAL.magenta).multiplyScalar(0.9), transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }), n); this.c.renderOrder = 8;
    for (const o of [this.a, this.b, this.c]) { o.frustumCulled = false; this.root.add(o); }
  }
  update(f: number, on: (i: number) => number) {
    const p = new THREE.Vector3(), q = new THREE.Vector3();
    for (let i = 0; i < this.n; i++) { const k = on(i); this.path(i, f, p); this.path(i, f - 3, q); this.v.subVectors(p, q); const sp = this.v.length() / 3; if (k < 0.01) { this.m.makeScale(0, 0, 0); for (const o of [this.a, this.b, this.c]) o.setMatrixAt(i, this.m); continue; }
      this.q.setFromAxisAngle(this.up, Math.atan2(this.v.x, this.v.z)); this.m.compose(p, this.q, this.s.setScalar(k * this.size)); this.a.setMatrixAt(i, this.m); this.m.setPosition(p.x, p.y - 0.06, p.z); this.b.setMatrixAt(i, this.m); this.b.setColorAt(i, this.col.set(PAL.pink).multiplyScalar(4.5 + Math.sin(f * 0.3 + i)));
      if (sp > 0.02) this.q.setFromUnitVectors(this.up, this.v.normalize()); this.m.compose(p, this.q, this.s.set(k, Math.min(9, sp * 9), k)); this.c.setMatrixAt(i, this.m); }
    for (const o of [this.a, this.b, this.c]) o.instanceMatrix.needsUpdate = true; if (this.b.instanceColor) this.b.instanceColor.needsUpdate = true;
  }
}

// ── the house with every bedroom ────────────────────────────────────────────
export const RW = 4.4, RD = 3.8, RH = 3.0, PX = RW + 0.2, PY = RH + 0.26, BED_Y = 0.62, BED_Z = -1.55, BED_L = 2.15;
const WALLS = ["#4A34B8", "#6A2AA4", "#2A4CB4", "#8A2A8A", "#2A68B0", "#5A3CC8"], WOOD = ["#8A3A86", "#6A2A8A", "#9A4A5A"], QUILT: [string, string][] = [[PAL.pink, "#FFD0E8"], [PAL.blue, "#B8E4FF"], [PAL.orange, "#FFE8B0"], [PAL.violet, "#C8A8FF"], ["#00A878", "#B8FFD8"], [PAL.sun, "#FF9A60"], ["#E8ECFF", PAL.azure]], SKIN = ["#8A4B2A", "#F2BE97", "#C98655", "#5B2E1E", "#EDB48C"], HAIR = ["#1C0A2C", "#7A2A10", "#22103A", "#FF8A1E", "#E8E2F8"];
export interface RoomSpec { /** nobody (a real figure is put in the bed) */ empty?: boolean; kid?: boolean; wall?: string; quilt?: [string, string]; /** head of the bed on the right (default by seed) */ right?: boolean; bare?: boolean; /** curtains */ drapes?: string; /** how high the quilt lies over the body */ lump?: number }

/** quilt over a body: u runs from the feet (0) to the chest (1) */
function quilt(b: Bag, at: V3, dir: number, room: number, cols: [string, string], lump: number) {
  const nu = 46, nv = 30, g = new THREE.BufferGeometry(), pos: number[] = [], idx: number[] = [], us: number[] = []; const L = BED_L * 0.74;
  for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) {
    const u = i / nu, v = (j / nv) * 2 - 1, w = v * 0.84, ov = Math.max(0, Math.abs(w) - 0.56), z = Math.sign(w) * Math.min(0.585 + ov * 0.12, Math.abs(w)), prof = 0.13 + 0.05 * Math.sin(u * 3.0) + 0.08 * Math.exp(-(((u - 0.05) / 0.06) ** 2)) + 0.05 * Math.exp(-(((u - 0.42) / 0.1) ** 2)) + 0.05 * u, bump = lump * prof * Math.exp(-((z / (0.22 + 0.06 * u)) ** 4));
    const fold = 0.012 * Math.sin(u * 21 + v * 5 + room) + 0.008 * Math.sin(v * 17 + u * 9 + room * 2), hem = u > 0.965 ? 0.025 : 0; pos.push((u - 0.5) * L, bump + fold + hem - ov * 1.35, z); us.push(u); if (i < nu && j < nv) { const a = i * (nv + 1) + j, c = a + nv + 1; idx.push(a, a + 1, c, a + 1, c + 1, c); }
  }
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); const base = (b as unknown as { pos: number[] }).pos.length / 3; b.add(g, "#fff", { p: [at[0] - dir * BED_L * 0.1, at[1], at[2]], r: dir < 0 ? [0, Math.PI, 0] : [0, 0, 0], seed: room });
  const B = b as unknown as { colr: number[]; x: number[] }, A = new THREE.Color(cols[0]), C = new THREE.Color(cols[1]); for (let i = 0; i < us.length; i++) { const q = i % (nv + 1), u = us[i], chk = (Math.floor(u * 7) + Math.floor((q / nv) * 6)) % 2, c = u > 0.965 ? C : chk ? A : C.clone().lerp(A, 0.45); const o = (base + i) * 3; B.colr[o] = c.r; B.colr[o + 1] = c.g; B.colr[o + 2] = c.b; B.x[(base + i) * 4] = u; }
}
function room(s: Bag, g: Bag, q: Bag, o: V3, id: number, spec: RoomSpec) {
  const R = (k: number) => rnd(id * 17.3 + k), P = (x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z], wall = new THREE.Color(spec.wall ?? WALLS[Math.floor(R(1) * 6)]), side = wall.clone().multiplyScalar(0.78), wood = WOOD[Math.floor(R(2) * 3)], edge = "#8C7CF4", dk = "#1A0E6A", box = unitBox(), hw = RW / 2;
  // shell: floor boards, walls with a panelled lower half, ceiling, the lit edge where the house is cut open
  for (let i = 0; i < 9; i++) s.add(box, i % 2 ? "#5A2C8C" : "#66349A", { p: P(0, -0.03, -RD + 0.21 + i * 0.422), s: [RW, 0.06, 0.41] });
  s.add(box, wall, { p: P(0, RH / 2, -RD), s: [RW, RH, 0.08] }).add(box, "#2A1C88", { p: P(0, RH + 0.02, -RD / 2), s: [RW, 0.06, RD] }); for (const x of [-1, 1]) s.add(box, side, { p: P(x * (hw + 0.05), RH / 2, -RD / 2), s: [0.1, RH, RD] });
  s.add(box, side, { p: P(0, 0.5, -RD + 0.06), s: [RW, 1.0, 0.04] }).add(box, "#E4E0FF", { p: P(0, 1.02, -RD + 0.08), s: [RW, 0.05, 0.07] }).add(box, "#E4E0FF", { p: P(0, 0.07, -RD + 0.08), s: [RW, 0.14, 0.05] }); for (let i = 0; i < 9; i++) s.add(box, wall, { p: P(-hw + 0.25 + i * 0.49, 0.56, -RD + 0.085), s: [0.38, 0.66, 0.02] });
  s.add(box, edge, { p: P(0, -0.13, 0.02), s: [PX + 0.02, 0.2, 0.1] }); for (const x of [-1, 1]) s.add(box, edge, { p: P(x * (hw + 0.1), RH / 2, 0.021), s: [0.2, PY, 0.1] });
  // window with a night sky, frame and drapes
  const wx = spec.bare ? -0.9 : (R(3) - 0.5) * 1.4, wy = 1.85; g.add(box, "#fff", { p: P(wx, wy, -RD + 0.05), s: [1.2, 1.3, 0.04], seed: R(4) }); for (const x of [-0.64, 0, 0.64]) s.add(box, "#F0EEFF", { p: P(wx + x, wy, -RD + 0.09), s: [0.07, 1.44, 0.07] }); for (const y of [-0.69, 0.1, 0.69]) s.add(box, "#F0EEFF", { p: P(wx, wy + y, -RD + 0.09), s: [1.34, 0.07, 0.07] }); s.add(box, "#F0EEFF", { p: P(wx, wy - 0.75, -RD + 0.14), s: [1.5, 0.05, 0.2] }).add(cyl(0.02, 0.02, 1.9, 8), "#FDD43B", { p: P(wx, wy + 0.86, -RD + 0.17), r: [0, 0, Math.PI / 2] });
  const cloth = spec.drapes ?? QUILT[(id * 3 + 1) % 7][0]; for (const x of [-1, 1]) for (let i = 0; i < 4; i++) s.add(cyl(0.055, 0.07, 1.72, 8), new THREE.Color(cloth).multiplyScalar(0.8 - 0.14 * (i % 2)), { p: P(wx + x * (0.66 + i * 0.085), wy - 0.02, -RD + 0.16 + 0.02 * (i % 2)) });
  // bed
  const right = spec.right ?? R(5) > 0.5, d = right ? 1 : -1, bx = spec.bare ? 0.15 : (R(6) - 0.5) * 0.5; s.add(rbox(BED_L, 0.2, 1.12, 0.04), wood, { p: P(bx, 0.3, BED_Z) }).add(rbox(BED_L - 0.06, 0.2, 1.08, 0.07), "#E8E4FF", { p: P(bx, 0.48, BED_Z) }); for (const x of [-1, 1]) for (const z of [-1, 1]) s.add(cyl(0.04, 0.03, 0.22, 8), dk, { p: P(bx + x * (BED_L / 2 - 0.08), 0.1, BED_Z + z * 0.48) });
  s.add(rbox(0.09, 0.98, 1.2, 0.04), wood, { p: P(bx + d * (BED_L / 2 + 0.03), 0.62, BED_Z) }).add(rbox(0.08, 0.5, 1.2, 0.04), wood, { p: P(bx - d * (BED_L / 2 + 0.03), 0.4, BED_Z) }); for (const z of [-0.52, 0.52]) s.add(ball(0.065, 12), "#FDD43B", { p: P(bx + d * (BED_L / 2 + 0.03), 1.15, BED_Z + z) });
  s.add(rbox(0.42, 0.15, 0.74, 0.07), "#F8F6FF", { p: P(bx + d * 0.8, 0.63, BED_Z), r: [0, 0, d * 0.2] }); quilt(q, P(bx, BED_Y - 0.02, BED_Z), d, id, spec.quilt ?? QUILT[id % 7], spec.lump ?? (spec.kid ? 0.72 : 1));
  if (!spec.empty) { const sk = SKIN[Math.floor(R(7) * 5)], hr = HAIR[Math.floor(R(8) * 5)], hx = bx + d * 0.79, hy = 0.79; s.add(ball(0.115, 20), sk, { p: P(hx, hy, BED_Z + 0.03), s: [1.12, 0.95, 0.92] }).add(ball(0.122, 20), hr, { p: P(hx + d * 0.035, hy + 0.012, BED_Z - 0.012), s: [1.05, 0.98, 1] }).add(ball(0.02, 8), sk, { p: P(hx - d * 0.01, hy + 0.07, BED_Z + 0.115) }).add(box, "#2A0E3A", { p: P(hx + d * 0.012, hy + 0.028, BED_Z + 0.136), r: [0, 0, d * 0.3], s: [0.035, 0.008, 0.008] }); if (R(9) > 0.35) s.add(new THREE.CapsuleGeometry(0.045, 0.3, 6, 12), ["#E8ECFF", PAL.azure, PAL.pink, PAL.sun][id % 4], { p: P(hx - d * 0.36, 0.83, BED_Z + 0.2), r: [0.15, d * 0.35, Math.PI / 2] }).add(ball(0.045, 10), sk, { p: P(hx - d * 0.55, 0.84, BED_Z + 0.26), s: [1.2, 0.7, 0.9] }); }
  // bedside: table, lamp (off), a cup, a book; rug; slippers
  const nx = bx + d * (BED_L / 2 + 0.36); if (Math.abs(nx) < hw - 0.2) { s.add(rbox(0.42, 0.5, 0.42, 0.03), wood, { p: P(nx, 0.25, BED_Z - 0.2) }).add(box, "#FDD43B", { p: P(nx, 0.3, BED_Z + 0.02), s: [0.12, 0.03, 0.02] }).add(cyl(0.02, 0.05, 0.22, 10), "#FDD43B", { p: P(nx, 0.61, BED_Z - 0.22) }).add(cyl(0.07, 0.14, 0.17, 16), QUILT[(id + 2) % 7][1], { p: P(nx, 0.79, BED_Z - 0.22) }).add(cyl(0.035, 0.03, 0.08, 10), PAL.cyan, { p: P(nx - d * 0.12, 0.54, BED_Z - 0.06) }); }
  s.add(cyl(0.95, 0.95, 0.03, 36), QUILT[(id + 4) % 7][0], { p: P(bx - 0.1, 0.015, -0.62), s: [1.25, 1, 0.5] }).add(cyl(0.72, 0.72, 0.034, 36), QUILT[(id + 4) % 7][1], { p: P(bx - 0.1, 0.018, -0.62), s: [1.25, 1, 0.5] }); for (const z of [0, 0.13]) s.add(rbox(0.22, 0.06, 0.09, 0.03), PAL.pink, { p: P(bx + d * 0.35, 0.06, -0.62 + z), r: [0, 0.2, 0] });
  if (spec.bare) { s.add(box, "#2A1488", { p: P(hw - 0.75, 1.15, -RD + 0.1), s: [1.0, 2.3, 0.06] }).add(rbox(0.86, 2.14, 0.07, 0.02), "#D81E7A", { p: P(hw - 0.75, 1.1, -RD + 0.14) }).add(ball(0.04, 10), "#FDD43B", { p: P(hw - 1.1, 1.05, -RD + 0.2) }).add(rbox(0.62, 0.42, 0.26, 0.05), PAL.violet, { p: P(-hw + 0.5, 0.22, -2.9), r: [0, 0.5, 0] }).add(rbox(0.2, 0.05, 0.05, 0.02), dk, { p: P(-hw + 0.5, 0.46, -2.9), r: [0, 0.5, 0] }); return; }
  // what belongs to the people who live here
  const kx = -d * (hw - 0.5); if (spec.kid) { s.add(box, "#FFFFFF", { p: P(kx, 0.42, -2.9), s: [0.7, 0.06, 0.7] }); ["#FF42A6", "#00AAFF", "#FDD43B", "#22FF00"].forEach((c, i) => s.add(rbox(0.2, 0.2, 0.2, 0.03), new THREE.Color(c).multiplyScalar(0.8), { p: P(kx - 0.2 + (i % 3) * 0.2 - (i > 2 ? 0.1 : 0), 0.55 + (i > 2 ? 0.2 : 0), -2.85), r: [0, i, 0] })); for (let i = 0; i < 5; i++) s.add(new THREE.OctahedronGeometry(0.09, 0), "#FDD43B", { p: P(bx - 0.7 + i * 0.36, 2.35 - 0.16 * Math.sin(i * 1.6), -2.2) }).add(box, "#8C7CF4", { p: P(bx - 0.7 + i * 0.36, 2.72 - 0.08 * Math.sin(i * 1.6), -2.2), s: [0.01, 0.55, 0.01] }); s.add(ball(0.1, 14), "#C87A3A", { p: P(bx - d * 0.12, 1.0, BED_Z + 0.3) }).add(ball(0.04, 8), "#C87A3A", { p: P(bx - d * 0.05, 1.09, BED_Z + 0.3) }).add(ball(0.04, 8), "#C87A3A", { p: P(bx - d * 0.19, 1.09, BED_Z + 0.3) }); }
  else if (R(10) > 0.55) { s.add(rbox(0.95, 2.0, 0.5, 0.03), wood, { p: P(kx, 1.0, -RD + 0.34) }); for (const x of [-0.24, 0.24]) s.add(rbox(0.42, 1.8, 0.03, 0.02), side, { p: P(kx + x, 1.02, -RD + 0.6) }).add(ball(0.025, 8), "#FDD43B", { p: P(kx + x * 0.25, 1.0, -RD + 0.63) }); s.add(rbox(0.6, 0.26, 0.4, 0.04), PAL.orange, { p: P(kx, 2.14, -RD + 0.34) }); }
  else { for (let r = 0; r < 4; r++) { s.add(box, wood, { p: P(kx, 0.5 + r * 0.5, -RD + 0.24), s: [1.0, 0.05, 0.34] }); for (let i = 0; i < 8; i++) if (R(20 + r * 8 + i) > 0.25) s.add(box, [PAL.pink, PAL.blue, PAL.sun, PAL.violet, "#E8ECFF", PAL.orange][Math.floor(R(60 + r * 8 + i) * 6)], { p: P(kx - 0.42 + i * 0.12, 0.68 + r * 0.5 + 0.03 * R(i), -RD + 0.24), r: [0, 0, R(i + r) > 0.8 ? 0.2 : 0], s: [0.08, 0.28 + 0.08 * R(90 + i + r), 0.24] }); } for (const x of [-0.5, 0.5]) s.add(box, wood, { p: P(kx + x, 1.1, -RD + 0.24), s: [0.05, 2.2, 0.36] }); }
  { const px = wx + (wx * d > 0 ? -d : d) * 1.35; if (Math.abs(px - kx) > 0.9 && Math.abs(px) < hw - 0.4) s.add(box, "#FDD43B", { p: P(px, 1.95, -RD + 0.06), s: [0.56, 0.7, 0.05] }).add(box, QUILT[(id + 5) % 7][0], { p: P(px, 1.95, -RD + 0.09), s: [0.46, 0.6, 0.02] }).add(ball(0.12, 12), QUILT[(id + 5) % 7][1], { p: P(px, 1.9, -RD + 0.1), s: [1, 1.2, 0.1] }); }
}
export class Rooms {
  root = new THREE.Group(); scan: { value: number[] }; tint = { value: new THREE.Color("#3A5CFF") }; private win: THREE.ShaderMaterial; private cols: number;
  /** who(id): id counts left to right, then up */
  constructor(at: V3, cols: number, rows: number, who: (id: number) => RoomSpec, tints?: string[]) {
    this.cols = cols; this.root.position.set(...at); const s = new Bag(), g = new Bag(), q = new Bag(), n = cols * rows; this.scan = { value: new Array(40).fill(-1) };
    for (let i = 0; i < n; i++) { const o = this.origin(i); room(s, g, q, o, i, who(i)); if (tints) { const B = g as unknown as { colr: number[] }, c = new THREE.Color(tints[i]), L = B.colr.length; for (let k = L - 72; k < L; k += 3) { B.colr[k] = c.r; B.colr[k + 1] = c.g; B.colr[k + 2] = c.b; } } }
    const w = cols * PX + 0.5, hgt = rows * PY; s.add(unitBox(), "#1A0E6A", { p: [0, hgt / 2 - 0.1, -RD - 0.2], s: [w, hgt + 0.6, 0.2] }).add(unitBox(), "#8C7CF4", { p: [0, hgt - 0.06, -RD / 2], s: [w, 0.24, RD + 0.4] });
    const m = new THREE.Mesh(s.geo(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.76, envMapIntensity: 0.35 })); m.castShadow = m.receiveShadow = true; this.root.add(m);
    const qm = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, envMapIntensity: 0.3, side: THREE.DoubleSide }), scan = this.scan;
    qm.onBeforeCompile = (h) => { h.uniforms.uS = scan; h.vertexShader = h.vertexShader.replace("#include <common>", "#include <common>\nattribute vec4 aX; uniform float uS[40]; varying float vU, vS, vW;").replace("#include <begin_vertex>", "vec3 transformed = position; vU = aX.x; vS = uS[int(aX.w+.5)]; vW = position.z*9.+position.y*4.;"); h.fragmentShader = h.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vU, vS, vW;").replace("#include <emissivemap_fragment>", "if(vS>-.5 && vS<1.6){ float d = vU-vS, ln = exp(-d*d*900.), wk = step(vU, vS)*exp(d*4.5), gr = smoothstep(.86,.97,abs(fract(vU*14.)*2.-1.))+smoothstep(.86,.97,abs(fract(vW)*2.-1.)); totalEmissiveRadiance += vec3(1.,.0,.42)*(ln*3.2+wk*(.10+.55*gr)); }"); };
    qm.customProgramCacheKey = () => "quilt"; const qq = new THREE.Mesh(q.geo(), qm); qq.castShadow = qq.receiveShadow = true; this.root.add(qq);
    this.win = new THREE.ShaderMaterial({ uniforms: { t: { value: 0 }, sweep: { value: 0 } }, vertexShader: `attribute vec4 aX; attribute vec3 color; varying vec3 p, c; varying float s; void main(){ p = position; c = color; s = aX.w; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`, fragmentShader: `varying vec3 p, c; varying float s; uniform float t, sweep; float h(vec2 q){ return fract(sin(dot(q,vec2(12.9,78.2)))*43758.5); } void main(){ float y = fract(p.y/${PY.toFixed(2)}); vec3 sky = mix(vec3(.20,.05,.62), vec3(.02,.05,.42), smoothstep(.36,.82,y)); vec2 g = floor(p.xy*13.), q = fract(p.xy*13.)-.5; sky += step(.955,h(g))*smoothstep(.16,.04,length(q))*vec3(.8,.88,1.)*(.8+.4*sin(t*.05+h(g)*60.)); float w = smoothstep(.8,1.,sin(t*.022-p.x*.16)); sky += sweep*w*vec3(1.,.02,.45)*.55; sky = mix(sky, sky*.55+c*.34, step(.001, 3.-c.r-c.g-c.b)); gl_FragColor = vec4(sky, 1.); }` });
    this.root.add(new THREE.Mesh(g.geo(), this.win));
  }
  origin(i: number): V3 { return [((i % this.cols) - (this.cols - 1) / 2) * PX, Math.floor(i / this.cols) * PY, 0]; }
  update(f: number, sweep: number) { this.win.uniforms.t.value = f; this.win.uniforms.sweep.value = sweep; }
}
/** where a room's bed stands and which way its head points (same seeds as room()) */
export const bedOf = (id: number, spec: RoomSpec) => { const R = (k: number) => rnd(id * 17.3 + k), right = spec.right ?? R(5) > 0.5; return { d: right ? 1 : -1, x: spec.bare ? 0.15 : (R(6) - 0.5) * 0.5 }; };
/** one small drone over every bed, its scan follows the line on the quilt */
export class RoomDrones {
  root = new THREE.Group(); private bodies: Swarm; private sheets: THREE.InstancedMesh; private o = new THREE.Vector3(); private m = new THREE.Matrix4();
  constructor(readonly rooms: Rooms, readonly n: number, readonly who: (id: number) => RoomSpec, readonly u: (id: number, f: number) => number, readonly skip: number[]) {
    this.bodies = new Swarm(n, (i, f, o) => this.at(i, f, o)); this.bodies.root.children[2].visible = false; const d = new Drone(0.6, 1.0); this.sheets = new THREE.InstancedMesh(d.sheet.geometry, d.sheet.material, n); this.sheets.frustumCulled = false; this.sheets.renderOrder = 8; this.root.add(this.bodies.root, this.sheets);
  }
  at(i: number, f: number, o: THREE.Vector3) { const p = this.rooms.origin(i), b = bedOf(i, this.who(i)), u = this.u(i, f), e = clamp01((u + 0.6) / 0.5), q = Math.max(-0.1, Math.min(1.05, u)), away = clamp01((u - 1.15) / 0.5); o.set(p[0] + b.x + b.d * (q - 0.5 - 0.135) * BED_L * 0.74 - b.d * 1.7 * (1 - e) * (1 - e) + b.d * 0.7 * away * away, p[1] + 1.72 + 0.04 * Math.sin(f * 0.07 + i) + 0.4 * away, p[2] + BED_Z + 0.5 * (1 - e)); }
  update(f: number) { this.bodies.update(f, (i) => (this.skip.includes(i) ? 0 : 0.62 * clamp01((this.u(i, f) + 0.62) * 9))); for (let i = 0; i < this.n; i++) { const u = this.u(i, f), k = this.skip.includes(i) ? 0 : clamp01((u + 0.12) * 8) * clamp01((1.16 - u) * 8); this.at(i, f, this.o); this.m.makeScale(Math.max(1e-4, k), k > 0.01 ? 1 : 0, k > 0.01 ? 1 : 0); this.m.setPosition(this.o); this.sheets.setMatrixAt(i, this.m); } this.sheets.instanceMatrix.needsUpdate = true; (this.sheets.material as THREE.ShaderMaterial).uniforms.t.value = f; }
}
/** put a standing figure on its back in a bed: head to the right, left arm towards the open front */
export const LIE = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 0, 1), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0)));
export const sweepU = (f: number, a: number, n: number) => lerp(-0.1, 1.15, clamp01((f - a) / n));
