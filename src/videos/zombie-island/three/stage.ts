/** What every part from Part 7 on needs each frame: islands, sea, sky and time of day, the sun with its shadow box, three travelling lights, the camera on its rail. */
import * as THREE from "three";
import { ss, wob, type Key } from "../../mars-air/three/anim";
import { col } from "../../mars-air/three/mats";
import type { Pose } from "../../mars-air/three/robot";
import { glideCam } from "./cam";
import type { Lens } from "./engine";
import type { Island } from "./island";
import type { Causeway, Mainland } from "./mainland";
import { skyU, type Sea, type SeaLight } from "./sea";

export type V3 = [number, number, number];
export interface StageSet { isles: Island[]; roads: Causeway[]; main: Mainland; sea: Sea; sky: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>; sun: THREE.DirectionalLight; moon: THREE.DirectionalLight; hemi: THREE.HemisphereLight; face: THREE.PointLight; rimL: THREE.PointLight; wind: { value: number }; fog: THREE.FogExp2; lights: SeaLight[]; rigLights: readonly [THREE.PointLight, THREE.PointLight, THREE.SpotLight] }
export const key = (f: number, p: V3, l: V3, fov: number): Key => ({ f, v: [...p, ...l, fov] });
export const idle = (f: number, i: number): Pose => ({ spine: [0.012 * Math.sin(f / 34 + i), 0.02 * wob(f, i, 340), 0], head: [0.02 * wob(f, i + 5, 260), 0.05 * wob(f, i + 8, 380), 0], hips: [0, -0.004 * (1 + Math.sin(f / 34 + i)), 0] });
const fireC = new THREE.Color("#FF6A10");

export class Stage {
  private v = new THREE.Vector3(); look = new THREE.Vector3();
  constructor(readonly set: StageSet, readonly scene: THREE.Scene, readonly camera: THREE.PerspectiveCamera, readonly lens: Lens) {}
  /** objects that stay under our control when everything from earlier parts is switched off */
  keep() { const { isles, roads, main, sea, sky, sun, moon, hemi, face, rimL, rigLights: [a, b, c] } = this.set; return new Set<THREE.Object3D>([sky, sea.mesh, main.root, ...isles.map((i) => i.root), ...roads.map((r) => r.root), sun, sun.target, moon, moon.target, hemi, face, rimL, a, b, c, c.target]); }
  cam(keys: Key[], f: number, cuts: number[], o: { hand?: number; shake?: number; roll?: number; near?: number }) {
    const { camera, look } = this, c = glideCam(keys, f, cuts), h = o.hand ?? 0.03; camera.position.set(c[0] + wob(f, 1, 260) * h, c[1] + wob(f, 2, 310) * h, c[2] + wob(f, 5, 290) * h); look.set(c[3] + wob(f, 3, 280) * h, c[4] + wob(f, 4, 330) * h, c[5]);
    if (o.shake) { camera.position.y += Math.sin(f * 1.9) * o.shake; camera.position.x += Math.sin(f * 2.3 + 1) * o.shake * 0.6; } camera.up.set(0, 1, 0); camera.lookAt(look); camera.rotateZ(o.roll ?? 0); camera.fov = c[6]; camera.near = o.near ?? 0.3; camera.updateMatrixWorld(); this.set.wind.value = f;
  }
  /** lamps: J L C H; show(i) = is this island drawn */
  world(f: number, o: { open: boolean; night: number; tide: number; lamps?: number[]; lit?: number | ((i: number) => number); show?: (i: number) => boolean; stars?: number; time?: number; beam?: number; sky?: boolean; glint?: number[] }) {
    const { isles, roads, main, sea, sky, fog, lights } = this.set, lamps = o.lamps ?? [0.85, 0.85, 0.85, 0.5]; sea.mesh.visible = main.root.visible = o.open; sky.visible = o.open || !!o.sky; skyU.night.value = o.night; skyU.time.value = f + (o.time ?? 12600); fog.color.copy(col("#5A10A0", 0.5 * (1 - 0.55 * o.night))); fog.density = o.open ? 0.00055 : 0; sky.material.uniforms.stars.value = o.stars ?? (o.open ? ss(o.night, 0.3, 0.8) : 0);
    isles.forEach((s, i) => { const on = o.open && (o.show ? o.show(i) : true); s.root.visible = roads[i].root.visible = on; if (!on) return; s.update(f, { lamp: lamps[i], lit: typeof o.lit === "function" ? o.lit(i) : o.lit ?? 0.5, spin: 2.2 + i * 1.7 + f * 0.013, tide: o.tide, beam: o.beam ?? 1, near: 0 }); roads[i].update(f); });
    if (!o.open) return; main.update(f, 1, o.night); lights.length = 0; isles.forEach((s, i) => lights.push({ p: s.lampPos, c: s.tint, k: (i === 3 ? 0.5 : 1.5) * (o.glint?.[i] ?? 1) })); main.fires.filter((_, i) => i % 2 === 0).slice(0, 8).forEach((p) => lights.push({ p: new THREE.Vector3(...p), c: fireC, k: 0.7 })); sea.update(this.camera.position, o.tide, lights);
  }
  /** sun or moonlight with a shadow box of ±span metres round tg */
  key(tg: V3, span: number, k: number, c: string, o: { open?: boolean; dir?: V3; moon?: number; hemi?: number; env?: number } = {}) {
    const { sun, moon, hemi, face, rimL } = this.set, open = o.open ?? true, d = o.dir ?? (open ? [-0.4, 0.62, -0.4] : [-0.42, 0.5, 0.75]), dd = span * 2.2 + 20; sun.target.position.set(...tg); sun.position.set(tg[0] + d[0] * dd, tg[1] + d[1] * dd, tg[2] + d[2] * dd); const S = sun.shadow.camera; S.left = S.bottom = -span; S.right = S.top = span; S.near = 1; S.far = dd * 2 + span; S.updateProjectionMatrix(); sun.shadow.normalBias = span * 0.0011; sun.intensity = k; sun.color.set(c);
    moon.target.position.copy(this.look); moon.position.copy(this.camera.position).add(this.v.set(-60, 110, 60)); moon.intensity = o.moon ?? (open ? 0.8 : 0.18); hemi.intensity = o.hemi ?? (open ? 0.55 : 0.32); face.intensity = rimL.intensity = 0; this.scene.environmentIntensity = o.env ?? (open ? 0.46 : 0.4);
  }
  /** two points and a spot; pass null to switch one off (the number of lights never changes) */
  rig(a: [V3, number, string] | null, b: [V3, number, string] | null, s: [V3, V3, number, string] | null) {
    const [A, B, C] = this.set.rigLights; A.intensity = a ? a[1] : 0; if (a) { A.position.set(...a[0]); A.color.set(a[2]); } B.intensity = b ? b[1] : 0; if (b) { B.position.set(...b[0]); B.color.set(b[2]); } C.intensity = s ? s[2] : 0; if (s) { C.position.set(...s[0]); C.target.position.set(...s[1]); C.color.set(s[3]); }
  }
  film(o: { ao: number; cover?: number; focus?: V3 | null; blur?: number; fade?: number; vignette?: number; exposure?: number }) {
    const L = this.lens; L.aperture = o.focus ? o.blur ?? 0.25 : 0; L.focus = o.focus && L.aperture > 0.003 ? this.camera.position.distanceTo(this.v.set(...o.focus)) : 0; L.ao = o.ao; L.aoK = 0.85 * (1 - Math.min(1, Math.max(o.cover ?? 0, o.fade ?? 0))); L.exposure = o.exposure ?? 1.06; L.fade = o.fade ?? 0; L.bloom = 1; L.vignette = o.vignette ?? 0.64; L.saturation = 1.1;
  }
}
/** two-legged walk for the AI bodies */
export const stride = (ph: number, k = 1): Pose => { const s = Math.sin(ph) * k, c = Math.cos(ph); return { hips: [0, -0.03 * k + 0.03 * Math.abs(c) * k, 0], hipsRot: [0, 0.06 * s, 0], legL: [0.46 * s, 0.05, 0.03], legR: [-0.46 * s, -0.05, -0.03], knL: 0.1 + 0.6 * Math.max(0, c) * k, knR: 0.1 + 0.6 * Math.max(0, -c) * k, shL: [-0.35 * s, 0, 0.16], shR: [0.35 * s, 0, -0.16], elL: 0.4, elR: 0.4 }; };
