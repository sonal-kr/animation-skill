/** Day 100: two thousand points of light on four roads and out of the sea; the POWERS plate that turns from days into forever; a vision of the lamp pulling the dead out of the water; the switch nobody may touch. */
import * as THREE from "three";
import { rnd, ss } from "../../mars-air/three/anim";
import { glow, label, matte, mesh, metal, paint, rbox, setGlow, shadows } from "../../mars-air/three/mats";
import { PAL } from "../palette";
import { cyl } from "./bag";
import { heightAt, ISLE_X, roadAt, roadY } from "./terrain";

const X = [ISLE_X.juniper, ISLE_X.ledger, ISLE_X.cinder, ISLE_X.humans];
const eyeMat = () => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { px: { value: 540 }, c: { value: new THREE.Color(PAL.yellow) } }, vertexShader: `attribute float k; varying float a; uniform float px; void main(){ a = k; vec4 mv = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*mv; gl_PointSize = max(2.2, 3.6*px*projectionMatrix[1][1]/-mv.z); }`, fragmentShader: `varying float a; uniform vec3 c; void main(){ float d = length(gl_PointCoord-.5)*2.; if(d>1.||a<.01) discard; gl_FragColor = vec4(c*a*(smoothstep(.36,.2,d)*2.+pow(1.-d,2.5)*.5), 1.); }` });

/** exactly 2,000: 250 on every causeway, 250 out of the sea at every North Sands */
export class TwoThousand {
  pts: THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial>; readonly n = 2000;
  constructor() { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(this.n * 3), 3)); g.setAttribute("k", new THREE.BufferAttribute(new Float32Array(this.n), 1)); this.pts = new THREE.Points(g, eyeMat()); this.pts.frustumCulled = false; this.pts.renderOrder = 9; }
  /** road / sea: 0–1 how many of them are there · p = how far they have come · tide = water height */
  update(f: number, road: number, sea: number, p: number, tide: number) {
    this.pts.visible = road + sea > 0.01; const a = this.pts.geometry.attributes.position as THREE.BufferAttribute, b = this.pts.geometry.attributes.k as THREE.BufferAttribute;
    for (let i = 0; i < this.n; i++) {
      const q = i % 4, j = Math.floor(i / 4), wet = j >= 250, m = j % 250, tw = 0.72 + 0.28 * Math.sin(f * 0.13 + i * 2.1);
      if (!wet) { const gap = q === 2, u0 = 0.9 - p * 0.55 + (m / 250) * 0.5, u = gap ? Math.max(0.345, u0) : u0, on = u < 0.985 && u > 0.02 ? ss(road, (m / 250) * 0.7, (m / 250) * 0.7 + 0.3) : 0, c = roadAt(Math.min(0.99, Math.max(0.01, u))); a.setXYZ(i, X[q] + c.x + (rnd(i * 7) - 0.5) * 8, roadY(u) + 1.7, c.z + (rnd(i * 11) - 0.5) * 5); b.setX(i, on * tw); }
      else { const x = 8 + (rnd(i * 3) - 0.5) * 150, z = -205 - 46 * rnd(i * 5) + 22 * p * rnd(i * 13), h = heightAt(x, z); a.setXYZ(i, X[q] + x, Math.max(h, tide - 0.9) + 1.6, z); b.setX(i, (h + 1.7 > tide - 0.3 ? 1 : 0.35) * ss(sea, rnd(i * 17) * 0.7, rnd(i * 17) * 0.7 + 0.3) * tw); }
    }
    a.needsUpdate = b.needsUpdate = true;
  }
}

/** what the council is afraid of: a lamp over black water and more and more eyes turning to it. Local units = metres, +z towards the viewer */
export class Vision {
  root = new THREE.Group(); private pts: THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial>; private water: THREE.ShaderMaterial; private beam: THREE.ShaderMaterial; private lamp = glow(PAL.green, 3); readonly n = 420;
  constructor() {
    this.water = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: { value: 0 }, k: { value: 0 } }, vertexShader: `varying vec2 q; void main(){ q = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`, fragmentShader: `varying vec2 q; uniform float t, k; void main(){ vec2 p = (q-.5)*2.; float r = length(p); float w = sin(r*46. - t*.12)*.5+.5; float b = exp(-pow(p.x*3.2,2.))*(1.-smoothstep(0.,1.,-p.y+.1)); vec3 c = mix(vec3(.01,.06,.22), vec3(.05,.5,.35), b*.8) + vec3(.1,.9,.5)*pow(w,9.)*.22*(1.-r); float a = 1.-smoothstep(.72,1.,r); gl_FragColor = vec4(c, a*k*.92); #include <colorspace_fragment>\n }`.replace(" #include", "\n#include") });
    this.root.add(mesh(new THREE.CircleGeometry(4.6, 80).rotateX(-Math.PI / 2), this.water)); this.beam = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { k: { value: 0 } }, vertexShader: `varying vec2 q; varying vec3 n, e; void main(){ q = uv; n = normalize(normalMatrix*normal); vec4 v = modelViewMatrix*vec4(position,1.); e = normalize(-v.xyz); gl_Position = projectionMatrix*v; }`, fragmentShader: `varying vec2 q; varying vec3 n, e; uniform float k; void main(){ float a = pow(abs(dot(normalize(n),normalize(e))),1.8)*pow(clamp(q.y,0.,1.),1.5); gl_FragColor = vec4(vec3(.15,1.,.55)*a*k, 1.); }` });
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 1.7, 5.2, 40, 1, true).translate(0, -2.6, 0), this.beam); b.position.set(0, 2.5, -2.6); b.rotation.x = -1.02; this.root.add(b); const st = matte("#1A2A8A"); this.root.add(mesh(cyl(0.16, 0.26, 2.2, 24), st, [0, 1.15, -2.75]), mesh(new THREE.SphereGeometry(0.15, 24, 16), this.lamp, [0, 2.46, -2.75]), mesh(new THREE.ConeGeometry(0.26, 0.24, 24), matte("#3A2AC8"), [0, 2.76, -2.75])); const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(this.n * 3), 3)); g.setAttribute("k", new THREE.BufferAttribute(new Float32Array(this.n), 1)); const m = eyeMat(); m.vertexShader = m.vertexShader.replace("max(2.2, 3.6*", "max(2.2, .045*"); this.pts = new THREE.Points(g, m); this.pts.frustumCulled = false; this.pts.renderOrder = 10; this.root.add(this.pts);
  }
  /** k 0–1 present · pull 0–1 the eyes rise and drift to the lamp */
  update(f: number, k: number, pull: number) { this.root.visible = k > 0.01; this.water.uniforms.t.value = f; this.water.uniforms.k.value = k; this.beam.uniforms.k.value = 0.8 * k; setGlow(this.lamp, PAL.green, 0.2 + 4 * k); const a = this.pts.geometry.attributes.position as THREE.BufferAttribute, b = this.pts.geometry.attributes.k as THREE.BufferAttribute; for (let i = 0; i < this.n; i++) { const an = rnd(i * 3) * 6.283, r0 = 1.0 + 3.3 * Math.sqrt(rnd(i * 5)), on = ss(pull, rnd(i * 7) * 0.75, rnd(i * 7) * 0.75 + 0.25), r = r0 * (1 - 0.28 * on * ss(pull, 0.4, 1)), x = Math.cos(an) * r, z = Math.sin(an) * r - 0.4 * on; a.setXYZ(i, x, 0.05 + 0.1 * on, z); b.setX(i, on * k * (0.7 + 0.3 * Math.sin(f * 0.12 + i))); } a.needsUpdate = b.needsUpdate = true; }
}

/** EMERGENCY POWERS: first a number of days, then a word that has no end */
export class PowersPlate {
  root = new THREE.Group(); private flip = new THREE.Group(); private edge = glow(PAL.green, 1.2); private lock = new THREE.Group(); private bow: THREE.Mesh;
  constructor() { const bd = paint("#0E0A5A", { roughness: 0.4 }), gold = metal("#FFC050", { roughness: 0.28 }), t = label("EMERGENCY POWERS", 0.2, "#FFFFFF", 1.3, 900, 2); t.position.set(0, 0.3, 0.05); this.root.add(mesh(rbox(2.7, 1.1, 0.07, 0.06), bd), mesh(rbox(2.8, 1.2, 0.04, 0.08), this.edge, [0, 0, -0.03]), t); const a = label("15 DAYS", 0.34, PAL.lime, 1.5, 900, 4), b = label("PERMANENT", 0.34, PAL.sun, 1.5, 900, 4); a.position.z = 0.035; b.position.z = -0.035; b.rotation.x = Math.PI; this.flip.add(mesh(rbox(2.3, 0.46, 0.05, 0.04), matte("#1A1490")), a, b); this.flip.position.set(0, -0.17, 0.08); this.root.add(this.flip); this.bow = mesh(new THREE.TorusGeometry(0.12, 0.034, 10, 30, Math.PI), gold, [0, 0.12, 0]) as THREE.Mesh; this.lock.add(mesh(rbox(0.36, 0.28, 0.13, 0.04), gold), this.bow, mesh(new THREE.SphereGeometry(0.035, 12, 8), matte("#14063A"), [0, 0, 0.07])); this.lock.position.set(1.28, -0.5, 0.16); this.root.add(this.lock); shadows(this.root); }
  /** k present · turn 0–1 the word flips · lock 0–1 */
  update(f: number, k: number, turn: number, lock: number) { this.root.visible = k > 0.01; this.root.scale.setScalar(Math.max(0.001, k)); this.flip.rotation.x = Math.PI * turn; setGlow(this.edge, turn > 0.5 ? PAL.sun : PAL.green, 1.2); this.lock.visible = lock > 0.01; this.lock.scale.setScalar(Math.max(0.001, lock * 1.1)); this.bow.position.y = 0.12 + 0.1 * (1 - ss(lock, 0.6, 1)); this.root.rotation.z = 0.01 * Math.sin(f * 0.05); }
}

/** the lamp switch on its pedestal: local origin on the floor */
export class LampSwitch {
  root = new THREE.Group(); arm = new THREE.Group(); private on = glow(PAL.green, 0.6); private ring = glow(PAL.lime, 0.5);
  constructor() { const ir = paint("#1A1270", { roughness: 0.4 }), br = metal("#E8A828", { roughness: 0.3 }); this.root.add(mesh(cyl(0.3, 0.4, 0.95, 30), ir, [0, 0.48, 0]), mesh(cyl(0.36, 0.32, 0.1, 36), br, [0, 1.0, 0]), mesh(new THREE.TorusGeometry(0.31, 0.018, 8, 50), this.ring, [0, 1.06, 0], [Math.PI / 2, 0, 0])); const l = label("LAMP", 0.16, "#FFFFFF", 1.4, 900, 3); l.position.set(0, 0.62, 0.36); l.rotation.x = -0.1; this.root.add(l); this.arm.add(mesh(cyl(0.03, 0.036, 0.46, 14), metal("#8A94E0"), [0, 0.23, 0]), mesh(new THREE.SphereGeometry(0.095, 28, 18), this.on, [0, 0.5, 0])); this.arm.position.y = 1.04; this.root.add(this.arm); shadows(this.root); }
  /** pull 0 off … 1 on */
  update(f: number, pull: number, want: number) { this.arm.rotation.x = -0.7 + 1.4 * pull; const p = 0.5 + 0.5 * Math.sin(f * 0.1); setGlow(this.on, PAL.green, 0.35 + 1.6 * want * p + 3 * pull); setGlow(this.ring, PAL.lime, 0.2 + 1.2 * want * p + 2 * pull); }
}
