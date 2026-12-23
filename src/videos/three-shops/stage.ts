/** Everything the film owns. A shot names its place, sets the air, puts people down and moves the camera; every frame starts from nothing, so any frame can be drawn alone. */
import * as THREE from "three";
import type { Lens, World } from "./three/engine";
import { Mirror } from "./three/engine";
import { G, K, loaded, track, wob, type Key, type V3 } from "./three/kit";
import { Air, mixMood, MOOD, type Mood } from "./three/mood";
import { People } from "./three/people";
import { Cards, Fireworks, Rain } from "./three/fx";
import { AT, City, CITY } from "./sets/city";
import { Bridge, bridgeOn, Sea } from "./sets/bay";
import { Props } from "./sets/props";
import { WIN } from "./sets/street";
export interface Place { root: THREE.Group; reset?: () => void; done?: () => void }
export interface Shot { a: number; b: number; n: number; draw: (f: number, s: Stage) => void }
export interface CamOpt { hand?: number; roll?: number; focus?: V3; blur?: number; ends?: number; near?: number; world?: boolean }
export class Stage implements World {
  scene = new THREE.Scene(); camera = new THREE.PerspectiveCamera(32, 16 / 9, 0.2, 7000); mirror = new Mirror(); air: Air; people = new People(); steam = new Cards(1300, false); glows = new Cards(1100, true); rain = new Rain(); works = new Fireworks(); city = new City(); sea: Sea; bridge = new Bridge(); props = new Props(); local = new THREE.Group(); points: THREE.PointLight[] = []; spot = new THREE.SpotLight("#fff", 0, 0, 0.7, 0.6, 1.5); look = new THREE.Vector3(); base = new THREE.Vector3(); yaw = 0; private pn = 0;
  lens: Lens = { focus: 0, aperture: 0, bloom: 1, exposure: 1, fade: 0, vignette: 0.4, saturation: 1.15, ao: 0.35, aoK: 0.8, lift: new THREE.Color(0, 0.003, 0.012), contrast: 0.22 };
  private made = new Map<string, Place>(); private used = new Set<string>(); private now: Shot | null = null;
  constructor(r: THREE.WebGLRenderer, private shots: Shot[], private makers: Record<string, (s: Stage) => Place>, private quiet: () => void = () => {}) {
    const { scene } = this; this.air = new Air(r, scene); this.sea = new Sea(this.mirror); for (let i = 0; i < 5; i++) { const p = new THREE.PointLight("#fff", 0, 0, 1.8); this.points.push(p); this.local.add(p); } const s = this.spot; s.castShadow = true; s.shadow.mapSize.set(1024, 1024); s.shadow.bias = -0.0006; s.shadow.normalBias = 0.03; s.shadow.camera.near = 0.2; s.shadow.camera.far = 40; this.local.add(s, s.target, this.people.group, this.props.root, this.steam.m, this.glows.m); scene.add(this.local, this.city.root, this.sea.mesh, this.bridge.root, this.rain.m, this.works.c.m); this.mirror.hide = [this.sea.mesh, this.rain.m];
  }
  /** a place, built the first time somebody needs it */
  set<T extends Place>(name: string): T { let p = this.made.get(name); if (!p) { p = this.makers[name](this); this.made.set(name, p); this.scene.add(p.root); } this.used.add(name); p.root.visible = true; return p as T; }
  shotAt(f: number) { return this.shots.find((q) => f >= q.a && f < q.b) ?? (f < this.shots[0].a ? this.shots[0] : this.shots[this.shots.length - 1]); }
  async prepare(f: number) { this.update(f); await loaded(); }
  update(f: number) {
    const s = this.shotAt(f); this.now = s; this.quiet(); this.used.clear(); for (const p of this.made.values()) { p.root.visible = false; p.reset?.(); } this.people.begin(); this.props.begin(); this.steam.begin(); this.glows.begin(); this.pn = 0; for (const p of this.points) p.intensity = 0; this.spot.intensity = 0; this.rain.set(0); this.works.c.m.visible = false; G.uWet.value = 0; CITY.dist.value = [1, 1, 1, 1, 1, 1]; this.mirror.on = false; this.mirror.y = -0.6; this.base.set(0, 0, 0); this.yaw = 0; this.local.position.set(0, 0, 0); this.local.rotation.set(0, 0, 0); this.city.root.visible = this.sea.mesh.visible = this.bridge.root.visible = true; Object.assign(this.lens, { focus: 0, aperture: 0, bloom: 1, fade: 0, ao: 0.35, aoK: 0.8 }); this.camera.near = 0.2;
    s.draw(f, this); this.people.done(); this.props.done(); this.steam.done(); this.glows.done(); for (const n of this.used) this.made.get(n)!.done?.();
  }
  get shot() { return this.now!; }
  /** stand at an address: from here on everything is measured from there */
  go(at: V3, yaw = 0) { this.base.set(...at); this.yaw = yaw; this.local.position.copy(this.base); this.local.rotation.y = yaw; }
  /** time of day, city and bridge for a day of the story; b = half width of the sharp shadow area around `at` */
  day(f: number, day: number, mood: Mood | string, o: { at?: V3; b?: number; flash?: number; train?: number; busy?: number; bridge?: Parameters<Bridge["update"]>[1]; mir?: number | null; glit?: number; flags?: number; hideTrain?: boolean; drift?: number; /** another place for the sun: compass, height */ sun?: [number, number]; exp?: number } = {}) {
    const m0 = typeof mood === "string" ? MOOD[mood] : mood, m = o.sun || o.exp ? { ...m0, sun: o.sun ?? m0.sun, exp: m0.exp * (o.exp ?? 1) } : m0, at = o.at ?? [0, 0, 0]; this.air.set(m, f, [at[0] + this.base.x, at[1] + this.base.y, at[2] + this.base.z], o.b ?? 14, { flash: o.flash, drift: o.drift ?? day * 0.7 }); this.city.update(f, { win: m.win, train: o.train, busy: o.busy, flags: o.flags ?? (day >= 22 ? 1 : 0), hideTrain: o.hideTrain }); this.bridge.update(f, { ...bridgeOn(day), win: m.win, ...o.bridge });
    WIN.value = m.win; const amb = 0.18 + 0.82 * Math.min(1, (m.sunK * 0.18 + m.hemiK * 0.55)) * (m.win > 0.9 ? 0.55 : 1); this.sea.tone(this.air.fog, amb, (o.glit ?? 1) * (0.25 + m.disc)); Object.assign(this.lens, { exposure: m.exp, saturation: m.sat, vignette: m.vig, contrast: m.con }); this.lens.lift.set(m.lift); if (o.mir !== null) { this.mirror.on = true; this.mirror.y = o.mir ?? -0.6; } return m;
  }
  mix(a: string, b: string, k: number) { return mixMood(MOOD[a], MOOD[b], k); }
  lamp(p: V3, k: number, c = "#FFC070") { const l = this.points[this.pn++ % this.points.length]; l.position.set(...p); l.intensity = k; l.color.set(c); }
  spotAt(p: V3, t: V3, k: number, c = "#FFE2B0", angle = 0.6) { const s = this.spot; s.position.set(...p); s.target.position.set(...t); s.intensity = k; s.color.set(c); s.angle = angle; }
  /** camera along keys, measured from the current address (world: true = from the city's own zero) */
  cam(keys: Key[], f: number, o: CamOpt = {}) { const c = track(keys, f, o.ends ?? 0.6), h = o.hand ?? 0.006, b = o.world ? new THREE.Vector3() : this.base, { camera, look, lens } = this; const up = new THREE.Vector3(0, 1, 0), y = o.world ? 0 : this.yaw; camera.position.set(c[0] + wob(f, 1) * h, c[1] + wob(f, 2, 310) * h, c[2] + wob(f, 5, 290) * h).applyAxisAngle(up, y).add(b); look.set(c[3] + wob(f, 3, 280) * h, c[4] + wob(f, 4, 330) * h, c[5]).applyAxisAngle(up, y).add(b); camera.up.set(0, 1, 0); camera.lookAt(look); if (o.roll) camera.rotateZ(o.roll); camera.fov = c[6]; camera.near = o.near ?? 0.2; camera.updateMatrixWorld(); const t = o.focus; lens.aperture = t ? (o.blur ?? 0.3) : 0; lens.focus = t ? camera.position.distanceTo(new THREE.Vector3(...t).applyAxisAngle(up, y).add(b)) : 0; }
}
export { AT, K };
