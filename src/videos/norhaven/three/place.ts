/** A place with its own scene: the same camera, lens and stored-light rules as the hall, a sun or window light, one lamp, a rim and a small face light. */
import * as THREE from "three";
import type { Lens } from "./engine";
import { BAKE, col, track, wob, type Key, type V3 } from "./kit";
import type { Mirrors, Mood } from "../sets/sky";

export interface CamOpt { hand?: number; roll?: number; focus?: V3 | THREE.Vector3; blur?: number; ends?: number; /** nearest distance drawn, metres */ near?: number }
export class Place {
  scene = new THREE.Scene(); camera: THREE.PerspectiveCamera; look = new THREE.Vector3(); fog: THREE.FogExp2;
  lens: Lens = { focus: 0, aperture: 0, bloom: 1, exposure: 1.10, fade: 0, vignette: 0.46, saturation: 1.05, ao: 0.4, aoK: 0.8, lift: new THREE.Color(0, 0.003, 0.012), contrast: 0.22 };
  sun = new THREE.DirectionalLight("#ffffff", 0); lamp = new THREE.SpotLight("#FFBE74", 0, 0, 1, 0.7, 1.6); rim = new THREE.SpotLight("#7CC8FF", 0, 0, 0.6, 0.8, 1.2); face = new THREE.PointLight("#FFD9B0", 0, 0, 1.8); hemi = new THREE.HemisphereLight("#BFDcff", "#3A5A2A", 0);
  constructor(env: THREE.Texture, o: { near: number; far: number; box: number; fog: string; fogK: number }) {
    const { scene, sun, lamp } = this; this.camera = new THREE.PerspectiveCamera(32, 16 / 9, o.near, o.far); scene.environment = env; scene.environmentIntensity = 0.5; this.fog = new THREE.FogExp2(o.fog, o.fogK); scene.fog = this.fog; scene.background = new THREE.Color(o.fog);
    sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = 0.03; sun.shadow.bias = -0.00016; sun.shadow.radius = 3; Object.assign(sun.shadow.camera, { left: -o.box, right: o.box, top: o.box, bottom: -o.box, near: 1, far: o.box * 9 }); lamp.castShadow = true; lamp.shadow.mapSize.set(1024, 1024); lamp.shadow.normalBias = 0.03; lamp.shadow.bias = -0.0008; lamp.shadow.camera.near = 0.3; lamp.shadow.camera.far = 9; scene.add(sun, sun.target, lamp, lamp.target, this.rim, this.rim.target, this.face, this.hemi); this.box = o.box;
  }
  /** set once by the stage */ static mirrors: Mirrors | null = null; near0 = 0.1; prop: V3 = [0.32, 0.05, 0.5]; private box: number; private boxNow = 0;
  /** half the width that the sun's shadow map covers; small = crisp shadows for close shots */
  tight(b = this.box) { const D = Math.max(b * 4, 260), v = this.sun.position.clone().sub(this.sun.target.position); if (v.lengthSq() > 0) this.sun.position.copy(this.sun.target.position).addScaledVector(v.normalize(), D); if (b === this.boxNow) return; this.boxNow = b; Object.assign(this.sun.shadow.camera, { left: -b, right: b, top: b, bottom: -b, near: 1, far: Math.max(b * 9, 520) }); this.sun.shadow.camera.updateProjectionMatrix(); this.sun.shadow.normalBias = 0.0022 * b + 0.004; }
  light(o: { sun: number; sunC: string; dir: V3; look: V3; a: number; ac: string; b: number; bc: string; c: number; cc: string; env?: number }) { const d = new THREE.Vector3(...o.dir).normalize(); this.sun.intensity = o.sun; this.sun.color.set(o.sunC); this.sun.target.position.set(...o.look); this.sun.position.copy(this.sun.target.position).addScaledVector(d, this.box * 4); BAKE.uMoon.value.copy(col(o.ac, o.a)); BAKE.uBed.value.copy(col(o.bc, o.b)); BAKE.uGlow.value.copy(col(o.cc, o.c * 3)); this.scene.environmentIntensity = o.env ?? 0.5; }
  /** daylight, weather light, fog and reflections of a mood; look = middle of the crisp shadows, r = half their width */
  mood(key: string, m: Mood, look: V3, r = 40, o: { env?: number; sun?: number; amb?: number; fog?: number } = {}) {
    const d = new THREE.Vector3(...m.dir).normalize(), k = o.amb ?? 1; this.sun.intensity = m.sun * (o.sun ?? 1); this.sun.color.set(m.sunC); this.sun.target.position.set(...look); this.sun.position.copy(this.sun.target.position).addScaledVector(d, 100); this.tight(r); BAKE.uMoon.value.copy(col(m.bnc, m.bncK * k)); BAKE.uBed.value.setRGB(0, 0, 0); BAKE.uGlow.value.copy(col(m.amb, m.ambK * k)); BAKE.uWin.value = m.win; BAKE.uProp.value.set(...this.prop); this.scene.environmentIntensity = o.env ?? 0.9; if (Place.mirrors) this.scene.environment = Place.mirrors.get(key, m); this.fog.color.copy(col(m.hor, m.sky * 0.72)).lerp(col(m.mid, m.sky * 0.72), 0.35); this.fog.density = m.fog * (o.fog ?? 1);
  }
  lampAt(p: V3, t: V3, k: number, c = "#FFBE74", angle = 1) { this.lamp.position.set(...p); this.lamp.target.position.set(...t); this.lamp.intensity = k; this.lamp.color.set(c); this.lamp.angle = angle; }
  rimAt(p: V3, t: V3, k: number, c = "#7CC8FF") { this.rim.position.set(...p); this.rim.target.position.set(...t); this.rim.intensity = k; this.rim.color.set(c); }
  faceAt(p: V3, k: number, c = "#FFD9B0") { this.face.position.set(...p); this.face.intensity = k; this.face.color.set(c); }
  cam(keys: Key[], f: number, o: CamOpt = {}) { const c = track(keys, f, o.ends ?? 0), h = o.hand ?? 0.012, { camera, look, lens } = this; camera.position.set(c[0] + wob(f, 1) * h, c[1] + wob(f, 2, 310) * h, c[2] + wob(f, 5, 290) * h); look.set(c[3] + wob(f, 3, 280) * h, c[4] + wob(f, 4, 330) * h, c[5]); camera.up.set(0, 1, 0); camera.lookAt(look); camera.rotateZ(o.roll ?? 0); camera.fov = c[6]; camera.near = o.near ?? this.near0; camera.updateMatrixWorld(); const t = o.focus; lens.aperture = t ? o.blur ?? 0.3 : 0; lens.focus = t ? camera.position.distanceTo(t instanceof THREE.Vector3 ? t : new THREE.Vector3(...t)) : 0; }
  grade(g: Partial<Omit<Lens, "lift" | "focus" | "aperture">> = {}) { Object.assign(this.lens, { bloom: 1, exposure: 1.10, fade: 0, vignette: 0.46, saturation: 1.05, ao: 0.4, aoK: 0.8, contrast: 0.22 }, g); }
  /** small lights off again before every frame */
  quiet() { this.rim.intensity = this.face.intensity = this.hemi.intensity = 0; this.lamp.intensity = 0; this.tight(); this.grade(); }
}
