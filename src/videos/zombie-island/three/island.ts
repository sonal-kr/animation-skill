/** One island = the shared ground + town + lighthouse, tinted only by its lamp. Four of these stand in a row. */
import * as THREE from "three";
import { fresnel, glow, halo, lathe, mesh, setGlow, softTex } from "../../mars-air/three/mats";
import { AI, PAL, type LaneId } from "../palette";
import { Bag, ball, cyl, unitBox } from "./bag";
import { groundBump, groundGeo, heightAt, ISLE_X, LH, PLACE, WIND } from "./terrain";
import { boat, poolGeo, streetGeo, streetMat, town } from "./town";

export const beamMat = (c: string, k = 0.5) => new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { c: { value: new THREE.Color(c) }, k: { value: k }, t: { value: 0 } },
  vertexShader: `varying vec3 n; varying vec3 v; varying vec2 q; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); n = normalize(normalMatrix*normal); v = normalize(-mv.xyz); q = uv; gl_Position = projectionMatrix*mv; }`,
  fragmentShader: `varying vec3 n; varying vec3 v; varying vec2 q; uniform vec3 c; uniform float k, t; void main(){ float f = clamp(abs(dot(normalize(n+1e-5),normalize(v))),0.,1.); float l = pow(clamp(q.y,.0,1.), 2.2)*f*f; l *= .82+.18*sin(q.x*37.+q.y*9.+t*.01); gl_FragColor = vec4(c*k*l, 1.); }`,
});

/** lit windows: `lit` 0–1 switches them on one by one (seed order) */
const winMat = () => new THREE.ShaderMaterial({
  uniforms: { lit: { value: 1 }, t: { value: 0 } },
  vertexShader: `attribute vec4 aX; attribute vec3 color; varying float s, z; varying vec3 c; void main(){ s = aX.w; c = color; vec4 mv = modelViewMatrix*vec4(position,1.); z = -mv.z; gl_Position = projectionMatrix*mv; }`,
  fragmentShader: `varying float s, z; varying vec3 c; uniform float lit, t; void main(){ float on = smoothstep(s-.06, s+.02, lit*1.08); float fl = .9+.1*sin(t*.07+s*60.); vec3 warm = mix(vec3(1.,.50,.04), vec3(1.,.82,.32), fract(s*7.3)); vec3 col = mix(vec3(.02,.02,.16), warm*c*(1.5+.9*fract(s*3.1))*fl, on); gl_FragColor = vec4(mix(col, col*.75+vec3(.02,.0,.08), clamp(z*.0005,0.,.6)), 1.); }`,
});

/** tower + lantern room; the room is open to the south (+z) so the camera can fly in */
function tower() {
  const b = new Bag(), w = new Bag(), wh = "#E4E8FF", bl = "#1A1270";
  b.add(lathe([[12.6, -3], [12.6, 1.2], [11.4, 1.6], [10.9, 2], [9.4, 10], [8.2, 20], [7.3, 30], [7.0, 34], [7.6, 34.6], [9.8, 35.8], [9.8, 36.38]], 48), wh).add(lathe([[9.8, 36.38], [9.75, 36.42], [0, 36.42]], 48), "#5A4AC8");
  for (const [y, h, r0, r1] of [[8, 5, 9.95, 9.15], [20, 5, 8.36, 7.86]]) b.add(new THREE.CylinderGeometry(r1, r0, h, 48, 1, true), "#4A36D0", { p: [0, y + h / 2, 0] });
  for (let i = 0; i < 44; i++) { const a = (i / 44) * 6.283; if (Math.cos(a) > 0.98) continue; b.add(cyl(0.045, 0.045, 1.2, 6), bl, { p: [Math.sin(a) * 9.55, 37, Math.cos(a) * 9.55] }); }
  const ring = (r: number, t: number, y: number, gap: number) => new THREE.TorusGeometry(r, t, 6, 72, Math.PI * 2 - gap).rotateZ(Math.PI / 2 + gap / 2).rotateX(-Math.PI / 2).rotateY(Math.PI).translate(0, y, 0);
  b.add(ring(9.55, 0.075, 37.6, 0.4), bl).add(ring(9.55, 0.035, 37.2, 0.4), bl).add(ring(9.55, 0.035, 36.8, 0.4), bl);
  b.add(lathe([[8.1, 43.2], [8.1, 43.7], [7.5, 44], [6.6, 45.6], [4.6, 47.6], [2, 48.9], [1.1, 49.2], [1.1, 50.4], [1.5, 50.6], [0.2, 52], [0.08, 55], [0.0001, 55]], 48), "#3A2AC8").add(ring(7.6, 0.24, 43.4, 0), "#FDD43B");
  for (let i = 0; i < 16; i++) { const a = (i / 16) * 6.283 + 0.196; if (Math.cos(a) > 0.9) continue; b.add(unitBox(), bl, { p: [Math.sin(a) * 7.05, 39.9, Math.cos(a) * 7.05], r: [0, a, 0], s: [0.2, 7, 0.28] }); }
  for (const y of [36.65, 41.2, 43]) b.add(ring(7.05, 0.14, y, 0.92), bl);
  for (let i = 0; i < 9; i++) { const a = i * 1.1 + 0.4, y = 6 + i * 3.1, r = 10.1 - y * 0.1; w.add(unitBox(), "#fff", { p: [Math.sin(a) * r, y, Math.cos(a) * r], r: [0, a, 0], s: [0.9, 1.7, 0.5], seed: 0.1 }); }
  b.add(unitBox(), "#D81E7A", { p: [0, 2.8, 11.1], s: [2.6, 4.4, 1.2] }).add(unitBox(), "#5A4AB8", { p: [0, 0.2, 13], s: [5, 1, 5] });
  return { solid: b.geo(), win: w.geo() };
}
let _tower: ReturnType<typeof tower> | null = null;

export class Island {
  root = new THREE.Group();
  /** world position of the lamp */
  lampPos: THREE.Vector3;
  readonly tint: THREE.Color;
  light: THREE.PointLight;
  /** trees round the edge of town */
  site: THREE.Mesh;
  private pool = new THREE.MeshBasicMaterial({ map: softTex(), color: "#FF9A20", transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -4 }); private win = winMat(); private towerWin = winMat(); private beams: THREE.ShaderMaterial; private head = new THREE.Group(); private lens: THREE.MeshBasicMaterial; private core: THREE.MeshBasicMaterial; private ring: THREE.MeshBasicMaterial;
  private arms: THREE.Group[] = []; private halos: THREE.Sprite[]; private rotors: THREE.Group[] = []; private boats: THREE.Group[] = [];
  constructor(readonly id: LaneId) {
    const c = AI[id].main, { root, head } = this; this.tint = new THREE.Color(c); root.position.x = ISLE_X[id]; root.name = `island-${id}`;
    const add = (g: THREE.BufferGeometry, m: THREE.Material, to: THREE.Object3D = root, sh = true) => { const o = new THREE.Mesh(g, m); o.castShadow = o.receiveShadow = sh; to.add(o); return o; };
    add(groundGeo(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, bumpMap: groundBump(), bumpScale: 1.6, envMapIntensity: 0.4 }));
    const solid = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.74, envMapIntensity: 0.5 }), t = town(); add(t.solid, solid); this.site = add(t.site, solid); if (id !== "cinder") add(t.cliff, solid); add(t.win, this.win, root, false); add(streetGeo(), streetMat()).castShadow = false; const pool = new THREE.Mesh(poolGeo(), this.pool); pool.renderOrder = 1; root.add(pool);
    _tower ??= tower(); const L = new THREE.Group(); L.position.set(LH.x, LH.ground, LH.z); root.add(L);
    add(_tower.solid, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, envMapIntensity: 0.7, side: THREE.DoubleSide }), L); add(_tower.win, this.towerWin, L, false);
    this.ring = glow(c, 2); L.add(mesh(new THREE.TorusGeometry(8.15, 0.11, 8, 72), this.ring, [0, 43.3, 0], [Math.PI / 2, 0, 0]), mesh(new THREE.TorusGeometry(9.82, 0.1, 8, 72), this.ring, [0, 36.1, 0], [Math.PI / 2, 0, 0]));
    const gl = mesh(new THREE.CylinderGeometry(7, 7, 6.5, 48, 1, true, 0.46, Math.PI * 2 - 0.92), fresnel(PAL.azure, 0.5, 2.2, 0, { side: THREE.DoubleSide }), [0, 39.9, 0]); gl.renderOrder = 7; L.add(gl);
    // the lamp hangs high in the lantern room: stacked lens rings around a bright core
    const brass = new THREE.MeshStandardMaterial({ color: "#E0A020", roughness: 0.25, metalness: 0.9, envMapIntensity: 1.2 });
    this.lens = glow(c, 1.2); this.core = glow("#ffffff", 3); head.position.y = 41.4; L.add(head);
    for (let i = -4; i <= 4; i++) head.add(mesh(new THREE.TorusGeometry(1.25 * Math.cos(i * 0.24), 0.07 + 0.05 * (1 - Math.abs(i) / 5), 8, 40), this.lens, [0, i * 0.3, 0], [Math.PI / 2, 0, 0]));
    head.add(mesh(new THREE.SphereGeometry(0.55, 20, 14), this.core));
    for (let i = 0; i < 6; i++) { const a = (i / 6) * 6.283; head.add(mesh(cyl(0.05, 0.05, 2.9, 8), brass, [Math.sin(a) * 1.36, 0, Math.cos(a) * 1.36])); }
    for (const y of [-1.45, 1.45]) head.add(mesh(new THREE.TorusGeometry(1.36, 0.1, 8, 40), brass, [0, y, 0], [Math.PI / 2, 0, 0]));
    L.add(mesh(cyl(0.18, 0.18, 2.4, 10), brass, [0, 44, 0]));
    this.beams = beamMat(c, 0.6);
    for (const s of [0, Math.PI]) { const bm = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 34, 430, 40, 1, true), this.beams), g = new THREE.Group(); bm.rotation.z = Math.PI / 2; bm.position.x = 215; bm.frustumCulled = false; bm.renderOrder = 8; g.rotation.y = s; g.rotation.z = -0.02; g.add(bm); head.add(g); this.arms.push(g); }
    this.halos = [halo(c, 60, 0.6), halo("#ffffff", 13, 0.8)]; this.halos.forEach((h) => { h.position.y = 41.4; h.renderOrder = 9; L.add(h); });
    this.light = new THREE.PointLight(c, 0, 46, 1.3); this.light.position.y = 41.4; L.add(this.light);
    this.lampPos = new THREE.Vector3(ISLE_X[id] + LH.x, LH.ground + 41.4, LH.z);
    const blade = new Bag(); for (let i = 0; i < 3; i++) blade.add(new THREE.ConeGeometry(0.7, 13, 4), "#F4F6FF", { m: new THREE.Matrix4().makeRotationZ((i * 6.283) / 3), p: [0, 6.6, 0], s: [1, 1, 0.22] }); blade.add(ball(0.8, 10), "#FDD43B");
    const bg = blade.geo(); for (const [x, z] of WIND) { const g = new THREE.Group(); g.position.set(x, heightAt(x, z) + 27, z + 2.6); add(bg, solid, g); root.add(g); this.rotors.push(g); }
    for (let i = 0; i < 4; i++) { const g = boat(i); g.position.set(PLACE.ferryDock[0] + [28, 44, 58, 36][i], 0, PLACE.ferryDock[1] + [-9.5, 9.5, -10, 24][i]); g.rotation.y = [0.05, 3.2, 0.1, 0.9][i]; root.add(g); this.boats.push(g); }
  }
  /** lamp 0–1 (the AI's light) · lit 0–1 (town windows) · spin = beam angle · beam 0–1 = visible shafts · near 0–1 hides the big halo when the camera is in the room */
  update(f: number, o: { lamp: number; lit: number; spin: number; tide: number; beam?: number; near?: number }) {
    const k = o.lamp, fl = 1 + 0.05 * Math.sin(f * 0.21), n = 1 - (o.near ?? 0);
    this.win.uniforms.lit.value = this.towerWin.uniforms.lit.value = o.lit; this.win.uniforms.t.value = f; this.pool.color.set("#FF9A20").multiplyScalar(0.62 * Math.min(1, o.lit * 2));
    this.beams.uniforms.k.value = 0.5 * k * (o.beam ?? 1); this.beams.uniforms.t.value = f; this.arms.forEach((a) => (a.visible = k * (o.beam ?? 1) > 0.02));
    this.head.rotation.y = o.spin;
    setGlow(this.lens, AI[this.id].main, 0.03 + (0.75 + 1.85 * n) * k * fl); setGlow(this.core, n < 0.5 ? "#F4FFE0" : AI[this.id].lite, 0.04 + (4 + 5 * n) * k); setGlow(this.ring, AI[this.id].main, 0.04 + 1.9 * k);
    this.halos[0].material.color.set(AI[this.id].main).multiplyScalar(0.55 * k * fl * n); this.halos[1].material.color.set("#ffffff").multiplyScalar(0.7 * k * (0.25 + 0.75 * n));
    this.light.intensity = 46 * k * (0.02 + 0.98 * n);
    this.rotors.forEach((r, i) => (r.rotation.z = f * (0.021 + i * 0.002) + i));
    this.boats.forEach((b, i) => { b.position.y = Math.max(o.tide, -2.6) + 0.12 * Math.sin(f * 0.03 + i * 2); b.rotation.z = 0.03 * Math.sin(f * 0.023 + i); b.rotation.x = 0.02 * Math.sin(f * 0.031 + i * 3); });
  }
}
