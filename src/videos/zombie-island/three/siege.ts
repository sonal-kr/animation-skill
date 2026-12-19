/**
 * The first horde: the moon that is also the dial, three roads of eyes seen from high up, Juniper's ring of shipping containers (stays for the rest of the film),
 * the wall the humans nailed together from doors, boats and planks, and the chalk tally of the dead.
 */
import * as THREE from "three";
import { clamp01, rnd } from "../../mars-air/three/anim";
import { canvasTex, fbm, FONT, glow, halo, label, matte, mesh, metal, rbox, setGlow } from "../../mars-air/three/mats";
import { PAL } from "../palette";
import { Bag, cyl, unitBox } from "./bag";
import type { V3 } from "./stage";
import { GATE, outside } from "./steelwall";
import { heightAt, roadAt, roadY } from "./terrain";
import { boat } from "./town";

/** the moon of the low tide; the dice ring stands round it */
export class Moon {
  root = new THREE.Group(); private m: THREE.ShaderMaterial; private h = halo("#B8C8FF", 5.2, 0.3);
  constructor() { const t = canvasTex(512, 512, (x) => { x.fillStyle = "#E4E8FF"; x.fillRect(0, 0, 512, 512); for (let i = 0; i < 46; i++) { const r = 8 + 70 * rnd(i * 3) ** 2, px = rnd(i * 5) * 512, py = rnd(i * 7) * 512; x.fillStyle = `rgba(130,130,220,${0.12 + 0.2 * rnd(i)})`; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill(); x.fillStyle = "rgba(255,255,255,.16)"; x.beginPath(); x.arc(px - r * 0.12, py - r * 0.12, r * 0.82, 0, 7); x.fill(); } for (let i = 0; i < 900; i++) { const v = fbm(rnd(i) * 9, rnd(i * 3) * 9, 3); x.fillStyle = `rgba(110,110,210,${0.1 * v})`; x.fillRect(rnd(i) * 512, rnd(i * 3) * 512, 10, 10); } });
    this.m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: { value: t }, k: { value: 1 } }, vertexShader: `varying vec2 q; void main(){ q = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`, fragmentShader: `varying vec2 q; uniform sampler2D t; uniform float k; void main(){ vec2 p = q*2.-1.; float r = length(p); if(r>1.) discard; float z = sqrt(1.-r*r); vec3 c = texture2D(t, q*.9+.05).rgb; float l = clamp(.45+.6*dot(vec3(p,z), normalize(vec3(-.5,.4,.8))),0.,1.2); gl_FragColor = vec4(c*l*k*vec3(.86,.9,1.06), smoothstep(1.,.985,r)); }` });
    const d = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), this.m); d.renderOrder = -4; this.h.renderOrder = -5; this.root.add(d, this.h); }
  set(k: number) { this.root.visible = k > 0.004; this.m.uniforms.k.value = 1.05 * k; (this.h.material as THREE.SpriteMaterial).color.set("#8AA0FF").multiplyScalar(0.28 * k); }
}

/** a column of the dead on one causeway, far away: only their eyes (p 0–1 = how far the head of the column has come from the mainland) */
export class Eyes {
  pts: THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial>;
  constructor(readonly x0: number, readonly n = 90) { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute("k", new THREE.BufferAttribute(new Float32Array(n), 1)); this.pts = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { px: { value: 540 }, c: { value: new THREE.Color(PAL.yellow) } }, vertexShader: `attribute float k; varying float a; uniform float px; void main(){ a = k; vec4 mv = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*mv; gl_PointSize = max(3., 11.*px*projectionMatrix[1][1]/-mv.z); }`, fragmentShader: `varying float a; uniform vec3 c; void main(){ float d = length(gl_PointCoord-.5)*2.; if(d>1.||a<.01) discard; gl_FragColor = vec4(c*a*(smoothstep(.34,.2,d)*2.+pow(1.-d,2.5)*.5), 1.); }` })); this.pts.frustumCulled = false; this.pts.renderOrder = 9; }
  update(f: number, p: number, k: number) { this.pts.visible = k > 0.01; const a = this.pts.geometry.attributes.position as THREE.BufferAttribute, b = this.pts.geometry.attributes.k as THREE.BufferAttribute; for (let i = 0; i < this.n; i++) { const u = 0.985 - p * 0.95 + (i / this.n) * 0.34 * (0.3 + p) + 0.01 * rnd(i * 3), on = u < 0.985 && u > 0.02 ? 1 : 0, q = roadAt(Math.min(0.99, Math.max(0.01, u))); a.setXYZ(i, this.x0 + q.x + (rnd(i * 7) - 0.5) * 7, roadY(u) + 1.7, q.z + (rnd(i * 11) - 0.5) * 4); b.setX(i, on * k * (0.7 + 0.3 * Math.sin(f * 0.13 + i * 2.1))); } a.needsUpdate = b.needsUpdate = true; }
}

// ── Juniper's container wall ────────────────────────────────────────────────
export const WALL_R = 95, WALL_A = -2.36, CL = 11.7, CH = 2.75, CW = 2.55, NC = 50;
const NX = Math.cos(WALL_A), NZ = Math.sin(WALL_A), G0 = heightAt(NX * WALL_R, NZ * WALL_R);
/** in front of the place where it will break: s along the wall, y up, d away from the town */
export const atWall = (x0: number, s: number, y: number, d: number): V3 => { const x = NX * (WALL_R + d) - NZ * s, z = NZ * (WALL_R + d) + NX * s; return [x0 + x, G0 + y, z]; };
/** height of the ground there, above the foot of the wall */
export const siteY = (s: number, d: number) => { const p = atWall(0, s, 0, d); return heightAt(p[0], p[2]) - G0 + 0.06; };
export const WALL_YAW = Math.atan2(NX, NZ);
const BOX = ["#D81E7A", "#1A58D8", "#E0701A", "#6A1FD0", "#0E9AD0", "#E8B020", "#B0149A", "#3A2AC8"];
function container(b: Bag, m: THREE.Matrix4, c: string, seed: number) {
  const k = new THREE.Color(c), dk = k.clone().multiplyScalar(0.62), lt = k.clone().lerp(new THREE.Color("#fff"), 0.12), box = unitBox(), o = { m, seed }; b.add(box, dk, { ...o, p: [0, CH / 2, 0], s: [CL - 0.3, CH - 0.24, CW - 0.2] });
  for (let i = 0; i < 24; i++) for (const s of [-1, 1]) b.add(box, i % 2 ? k : lt, { ...o, p: [-CL / 2 + 0.36 + i * 0.478, CH / 2, s * (CW / 2 - 0.1 + (i % 2) * 0.05)], s: [0.4, CH - 0.34, 0.07] });
  for (const x of [-1, 1]) { for (const z of [-1, 1]) b.add(box, lt, { ...o, p: [x * (CL / 2 - 0.1), CH / 2, z * (CW / 2 - 0.1)], s: [0.2, CH, 0.2] }); for (let i = 0; i < 4; i++) b.add(box, "#C8D0FF", { ...o, p: [x * (CL / 2 + 0.02), CH / 2, -0.75 + i * 0.5], s: [0.05, CH - 0.4, 0.05] }); }
  for (const y of [0.09, CH - 0.09]) for (const z of [-1, 1]) b.add(box, lt, { ...o, p: [0, y, z * (CW / 2 - 0.09)], s: [CL, 0.18, 0.18] }); b.add(box, dk, { ...o, p: [0, CH - 0.05, 0], s: [CL - 0.2, 0.06, CW - 0.2] });
}
export class ContainerWall {
  root = new THREE.Group(); private u = { p: { value: 999 } }; fall: THREE.Group[] = []; private lamps: { m: THREE.MeshBasicMaterial; o: THREE.Group; n: number }[] = []; readonly total: number; private tops = new Map<number, number>(); private timer: ReturnType<typeof label>[] = []; private tb = new THREE.Group(); tally: Tally[] = [];
  constructor(readonly x0: number) {
    const { root } = this, b = new Bag(), drop = (mat: THREE.Material, key: string) => { mat.onBeforeCompile = (s) => { s.uniforms.uP = this.u.p; s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute vec4 aX; uniform float uP;").replace("#include <begin_vertex>", "#include <begin_vertex>\n { float q = clamp(uP-aX.w, 0., 1.); transformed.y += (1.-q*q)*34.; if(q<=0.) transformed = vec3(0.,-900.,0.); }"); }; mat.customProgramCacheKey = () => key; return mat; };
    let n = 0; const cells: { i: number; l: number }[] = []; for (let r = 0; r <= NC / 2; r++) for (const s of r === 0 || r === NC / 2 ? [1] : [-1, 1]) for (let l = 0; l < 3; l++) cells.push({ i: r * s, l }); // first the front, all layers, then round both ways
    const first = [[0, 0], [-1, 0], [1, 0], [0, 1], [-1, 1], [1, 1], [-1, 2]], rank = (c: { i: number; l: number }) => { const k = first.findIndex(([i, l]) => i === c.i && l === c.l); return k < 0 ? 50 : k; }; cells.sort((a, c) => rank(a) - rank(c));
    for (const { i, l } of cells) { if (i === 0 && l === 2) continue; const a = WALL_A + ((i + (l % 2 && Math.abs(i) > 1 ? 0.5 : 0)) / NC) * 6.2832, x = Math.cos(a) * WALL_R, z = Math.sin(a) * WALL_R, e = 0.06, y = Math.max(heightAt(x, z), heightAt(Math.cos(a + e) * WALL_R, Math.sin(a + e) * WALL_R), heightAt(Math.cos(a - e) * WALL_R, Math.sin(a - e) * WALL_R)) - 0.12; const m = new THREE.Matrix4().makeRotationY(Math.PI / 2 - a + (rnd(i * 7 + l) - 0.5) * 0.035).setPosition(x, y + l * CH, z), c = BOX[Math.floor(rnd(i * 3.7 + l * 11 + 2) * 8)]; this.tops.set(i, Math.max(this.tops.get(i) ?? -99, y + (l + 1) * CH));
      if (i === 0) { const g = new Bag(); container(g, new THREE.Matrix4().makeTranslation(0, -CH / 2, 0), l ? PAL.orange : "#1A58D8", 0); const o = new THREE.Group(), me = new THREE.Mesh(g.geo(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.15, envMapIntensity: 0.5 })); me.castShadow = me.receiveShadow = true; o.add(me); o.userData = { n, base: [x, y + l * CH + CH / 2, z], yaw: Math.PI / 2 - a }; this.fall.push(o); root.add(o); } else container(b, m, c, n);
      if (n < 7) { const mat = glow(PAL.lime, 1), g = new THREE.Group(), lb = label("YES", 0.62, PAL.lime, 1.7, 900, 4); g.add(mesh(rbox(1.5, 0.86, 0.12, 0.1), matte("#0A1458"), [0, 0, 0]), lb, mesh(rbox(1.62, 0.98, 0.06, 0.12), mat, [0, 0, -0.05])); lb.position.z = 0.08; g.position.set(Math.cos(a) * (WALL_R + CW / 2 + 0.16) - Math.sin(a) * (l === 1 ? -3 : 3), y + l * CH + CH / 2, Math.sin(a) * (WALL_R + CW / 2 + 0.16) + Math.cos(a) * (l === 1 ? -3 : 3)); g.rotation.y = Math.PI / 2 - a; root.add(g); this.lamps.push({ m: mat, o: g, n }); } n++; }
    this.total = n; const geo = b.geo(), mat = drop(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.15, envMapIntensity: 0.5 }), "cont"), w = new THREE.Mesh(geo, mat); w.castShadow = w.receiveShadow = true; w.frustumCulled = false; w.customDepthMaterial = drop(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }), "contD"); root.add(w); root.position.x = x0;
    // two hours on a lit board · the tally on two boards
    for (let i = 0; i <= 12; i++) { const l = label(`${Math.floor(i / 6)}:${i % 6}0`, 1.5, i < 4 ? PAL.pink : "#FFFFFF", 1.5, 900, 6); l.visible = false; this.timer.push(l); this.tb.add(l); } this.tb.add(mesh(rbox(4.7, 2.1, 0.12, 0.12), matte("#0A0640"), [0, 0, -0.1]), mesh(rbox(4.86, 2.26, 0.06, 0.14), glow(PAL.blue, 1), [0, 0, -0.14])); root.add(this.tb);
    for (const [t, c, q] of [["73 DEAD", "#FFFFFF", 1], ["73 TURNED", PAL.yellow, -1]] as const) { const y = new Tally(t, c, 73); y.mesh.position.set(...atWall(0, q * CL * 1.0 + (q < 0 ? 0.2 : -0.2), CH * 1.5 - 0.1, CW / 2 + 0.2)); y.mesh.rotation.y = WALL_YAW; root.add(y.mesh); this.tally.push(y); }
  }
  /** a place to stand on top of the wall, s metres along the ring from the middle */
  top(s: number, d = 0): V3 { const a = WALL_A + s / WALL_R, i = Math.round(s / ((6.2832 * WALL_R) / NC)); return [this.x0 + Math.cos(a) * (WALL_R + d), (this.tops.get(i) ?? G0) + 0.02, Math.sin(a) * (WALL_R + d)]; }
  /** built: how many containers have landed (fractions fall) · yes 0–1 the seven lamps · shake · br = seconds since the break (<0 standing) · clock 0–1 of the two hours, on = board · tally = strokes shown */
  update(f: number, o: { built: number; yes?: number; shake?: number; br?: number; clock?: number; board?: number; tally?: [number, number]; /** turn three on: the fallen containers are taken away */ cleared?: boolean }) {
    this.u.p.value = o.built; this.root.visible = o.built > 0; this.lamps.forEach(({ m, o: g, n }) => { const k = clamp01(o.built - n) >= 1 ? o.yes ?? 0 : 0; g.visible = k > 0.01; g.scale.setScalar(Math.max(0.001, k)); setGlow(m, PAL.lime, 0.5 + 1.2 * k); });
    const t = o.br ?? -1, sh = (o.shake ?? 0) * Math.sin(f * 1.7); this.fall.forEach((g, i) => { const { n, base, yaw } = g.userData as { n: number; base: V3; yaw: number }, q = clamp01(o.built - n); g.visible = q > 0 && !o.cleared; const e = t < 0 ? 0 : clamp01(t / (i ? 1.05 : 0.8)), k = e * e, push = 0.16 * (o.shake ?? 0) * (1 + Math.sin(f * 0.9 + i)); g.rotation.set(0, 0, 0); g.rotation.order = "YXZ";
      if (i === 0) { const b2 = Math.exp(-Math.max(0, t - 0.8) * 5) * Math.sin(Math.max(0, t - 0.8) * 16) * 0.1; g.position.set(base[0] - NX * (6.2 * k + push), base[1] + (1 - q * q) * 34, base[2] - NZ * (6.2 * k + push)); g.rotation.y = yaw - 0.62 * k; g.rotation.x = 0.03 * sh + (t > 0.8 ? b2 : 0); }
      else { const a = Math.min(1, e) ** 2 * (Math.PI / 2), hop = t > 1.05 ? Math.abs(Math.sin((t - 1.05) * 9)) * 0.5 * Math.exp(-(t - 1.05) * 4) : 0, piv = CW / 2; const yy = t < 0 ? 0 : Math.cos(a) * (CH / 2) + Math.sin(a) * piv - CH / 2, dd = t < 0 ? -push : Math.sin(a) * (CH / 2 + 1.4) + (1 - Math.cos(a)) * piv + 1.2 * e; g.position.set(base[0] + NX * dd, base[1] + yy + (1 - q * q) * 34 - (t < 0 ? 0 : CH * k) + hop, base[2] + NZ * dd); g.rotation.y = yaw; g.rotation.x = a + 0.03 * sh; }
    });
    const bd = o.board ?? 0, left = Math.min(12, Math.max(0, Math.ceil(12 * (1 - (o.clock ?? 0))))); this.tb.visible = bd > 0.01; this.tb.scale.setScalar(Math.max(0.001, bd)); this.tb.position.set(...atWall(0, -CL * 1.0, CH * 2.5, CW / 2 + 0.34)); this.tb.rotation.y = WALL_YAW; this.timer.forEach((l, i) => (l.visible = i === left)); (o.tally ?? [0, 0]).forEach((v, i) => this.tally[i].set(v));
  }
}

/** strokes of chalk in bundles of five, under a chalked heading */
export class Tally {
  mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
  constructor(head: string, c: string, readonly n: number) {
    const t = canvasTex(1024, 512, (x) => { x.clearRect(0, 0, 1024, 512); x.lineCap = "round"; const line = (a: number, b: number, d: number, e: number, v: number, w: number) => { x.strokeStyle = `rgb(${v},255,0)`; x.lineWidth = w; x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo((a + d) / 2 + 4, (b + e) / 2 - 3, d, e); x.stroke(); }; x.fillStyle = "rgb(2,255,0)"; x.font = `900 116px ${FONT}`; x.textBaseline = "middle"; x.textAlign = "center"; x.fillText(head, 512, 74);
      for (let i = 0; i < n; i++) { const g = Math.floor(i / 5), k = i % 5, px = 70 + (g % 5) * 186, py = 168 + Math.floor(g / 5) * 116, v = Math.round(10 + (i / n) * 240); if (k < 4) line(px + k * 32 + 6 * rnd(i), py + 8 * rnd(i * 3), px + k * 32 + 8 * rnd(i * 5) - 4, py + 88 - 8 * rnd(i * 7), v, 13); else line(px - 18, py + 72, px + 120, py + 16, v, 13); } }, false);
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(8.4, 4.2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: { value: t }, p: { value: 0 }, c: { value: new THREE.Color(c) } }, vertexShader: `varying vec2 q; void main(){ q = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`, fragmentShader: `varying vec2 q; uniform sampler2D t; uniform float p; uniform vec3 c; float h(vec2 a){ return fract(sin(dot(a,vec2(12.9,78.2)))*43758.5); } void main(){ vec4 m = texture2D(t,q); float a = m.a*step(m.r, p); if(a<.05) discard; float g = .72+.4*h(floor(q*vec2(420.,210.))); gl_FragColor = vec4(c*g*1.1, a*(.78+.22*g)); }` })); this.mesh.renderOrder = 5;
  }
  /** v = how many strokes */
  set(v: number) { this.mesh.visible = v > 0; this.mesh.material.uniforms.p.value = v >= this.n ? 1 : (9.5 + (v / this.n) * 240) / 255; }
}

// ── what the humans built ───────────────────────────────────────────────────
export class ScrapWall {
  root = new THREE.Group(); lamps: THREE.MeshBasicMaterial; spots: V3[] = [];
  constructor(x0: number) {
    const { root } = this; root.position.set(x0 + GATE.at.x, GATE.at.y + 0.9, GATE.at.z); root.rotation.y = Math.atan2(GATE.out.x, GATE.out.z); const b = new Bag(), box = unitBox(), wood = ["#8A4AA8", "#6A2E90", "#9A58B8", "#A8627A", "#7A3A6A"], door = [PAL.pink, PAL.azure, PAL.orange, PAL.sun, "#1A58D8", PAL.violet];
    for (let i = 0; i < 78; i++) { const x = -19.5 + i * 0.5, h = 4.3 + 1.9 * rnd(i * 3) + 0.6 * Math.sin(x * 0.4); b.add(box, wood[i % 5], { p: [x, h / 2 - 0.4, (rnd(i * 5) - 0.5) * 0.16], r: [0, 0, (rnd(i * 7) - 0.5) * 0.07], s: [0.46, h, 0.12] }); if (i % 3 === 0) b.add(new THREE.ConeGeometry(0.16, 0.5, 4), wood[(i + 2) % 5], { p: [x, h - 0.2, 0] }); }
    for (const y of [1.1, 3.1]) for (let i = 0; i < 9; i++) b.add(box, "#4A1E78", { p: [-18 + i * 4.5, y + 0.2 * rnd(i + y), 0.16], r: [0, 0, (rnd(i * 3 + y) - 0.5) * 0.1], s: [4.9, 0.28, 0.14] }); for (let i = 0; i < 10; i++) b.add(cyl(0.16, 0.2, 6.6, 8), "#3A1468", { p: [-18 + i * 4, 2.6, -0.4] }).add(box, "#3A1468", { p: [-18 + i * 4, 1.5, -2], r: [0.75, 0, 0], s: [0.2, 4.6, 0.2] });
    for (let i = 0; i < 8; i++) { const x = -16.5 + i * 4.7 + rnd(i) * 1.2, c = door[i % 6]; b.add(rbox(1.25, 2.5, 0.12, 0.03), c, { p: [x, 1.5 + rnd(i * 3) * 1.5, 0.26], r: [0, 0, (rnd(i * 5) - 0.5) * 0.5] }).add(new THREE.SphereGeometry(0.07, 10, 8), "#FDD43B", { p: [x + 0.42, 1.4 + rnd(i * 3) * 1.5, 0.36] }); } for (let i = 0; i < 5; i++) b.add(new THREE.TorusGeometry(0.46, 0.17, 10, 22), "#1A1060", { p: [-14 + i * 7, 0.55 + (i % 2) * 2.6, 0.4], r: [0.1, 0, 0] });
    for (let r = 0; r < 3; r++) for (let i = 0; i < 26 - r; i++) b.add(new THREE.CapsuleGeometry(0.26, 0.6, 4, 10), ["#E8C890", "#D8B078", "#F0D8A8"][(i + r) % 3], { p: [-12.4 + r * 0.45 + i * 0.96, 0.1 + r * 0.44, 1.0 - r * 0.1], r: [0, 0, Math.PI / 2 + (rnd(i * r + i) - 0.5) * 0.1] });
    b.add(box, "#4A1E78", { p: [0, 3.5, -1.5], s: [38, 0.16, 1.9] }); const m = new THREE.Mesh(b.geo(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, envMapIntensity: 0.4 })); m.castShadow = m.receiveShadow = true; root.add(m); for (const [i, x, r] of [[0, -8.6, 1.35], [3, 10.4, -1.3]] as const) { const g = boat(i); g.position.set(x, 1.5, 1.3); g.rotation.set(-1.3, 0, r * 0.1); g.scale.setScalar(0.56); root.add(g); }
    for (let i = 0; i < 4; i++) { const g = new THREE.Group(); g.add(mesh(cyl(0.05, 0.05, 2.2, 8), metal("#E8ECFF"), [0, 1.1, 0]), mesh(rbox(1.5, 0.7, 0.06, 0.05), matte(["#FDD43B", "#FF42A6", "#00AAFF", "#FDD43B"][i]), [0, 2.3, 0])); const l = label(["STOP", "NO ENTRY", "BEACH", "STOP"][i], 0.26, "#14062A", 1, 900, 2); l.position.set(0, 2.3, 0.05); g.add(l); g.position.set([-3.4, 5.2, 14.6, -15][i], 2.2 + 0.5 * rnd(i), 0.5); g.rotation.z = (rnd(i * 9) - 0.5) * 0.6; root.add(g); }
    this.lamps = glow(PAL.sun, 2.6); for (let i = 0; i < 7; i++) { root.add(mesh(new THREE.SphereGeometry(0.16, 14, 10), this.lamps, [-17 + i * 5.6, 6.2 + 0.4 * rnd(i), 0.1])); this.spots.push(outside(x0, -1.4, GATE.at.y + 4.5, -15 + i * 5)); }
  }
}
export const landed = (f: number, a: number, step: number, n: number) => { let k = 0; for (let i = 0; i < n; i++) k += clamp01((f - a - i * step) / 18); return k; };
