/** Everything the film owns, built once per part: the city, the rooms, three robots, their teams, Tomas and the die. A shot only poses it. Every frame starts from the same quiet state, so any frame can be drawn alone. */
import * as THREE from "three";
import type { World } from "./three/engine";
import { BAKE, block, clamp01, loaded, paint, put, type V3 } from "./three/kit";
import { Place } from "./three/place";
import { DiceSet } from "./three/dice";
import { Robot, Team, type RPose, type Who } from "./three/robot";
import { Tomas, type Body } from "./three/tomas";
import { City } from "./sets/city";
import { Mirrors } from "./sets/sky";
import { Motes, Props } from "./sets/fx";
import { Envelope } from "./sets/tower";
import { Isle, Ribbon } from "./sets/isle";
import { sculpt } from "./three/people";
import { curve, GLSL_NOISE, mesh } from "./three/kit";
import { thin } from "./three/speed";
import { teaCup } from "./three/tomas";
import { COIN } from "./sets/rooms";

export interface Shot { a: number; b: number; draw: (f: number, s: Stage) => void }
export interface Need { /** detail sets and rooms by name, see sets/index.ts */ sets: string[]; robots?: boolean; teams?: number; tomas?: Body[]; dice?: boolean; /** the hand above the switch */ hand?: boolean }
export type Maker = { city?: (c: City) => Promise<{ root: THREE.Object3D }>; room?: (env: THREE.Texture) => Promise<Place> };

export class Stage implements World {
  city: City; bots: Robot[] = []; teams: Team[] = []; tomas!: Tomas; dice = new DiceSet(); motes = new Motes(); props = new Props(); letter = new Envelope(0.34); isle = new Isle(); ribbon = new Ribbon(); private cup_ = teaCup(); private wire_ = mesh(new THREE.BufferGeometry(), paint("#FF9A0A", { roughness: 0.45, clearcoat: 0.4 })); private bar_ = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { k: { value: 0 }, t: { value: 0 }, c: { value: new THREE.Color() } }, vertexShader: "varying vec2 q; void main(){ q = uv*2.-1.; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }", fragmentShader: `${GLSL_NOISE} varying vec2 q; uniform float k, t; uniform vec3 c; void main(){ float l = length(q); vec2 g = q*9.; g.x += .5*mod(floor(g.y),2.); vec2 e = abs(fract(g)-.5); float cell = smoothstep(.40,.49,max(e.x,e.y)); float w = .5+.7*nN(vec3(q*4.,t*.03)); float ring = exp(-pow((l-fract(t*.012)*1.1)*9.,2.)); gl_FragColor = vec4(c*k*(cell*.5+.07+ring*.35)*w*smoothstep(1.,.35,l), 1.); }` })); private sw_ = new THREE.Group(); /** detail sets in the city */ kit: Record<string, { root: THREE.Object3D }> = {}; rooms: Record<string, Place> = {}; private now: Place; private shots: Shot[] = []; extras: { root: THREE.Object3D; quiet?: () => void }[] = [];
  constructor(r: THREE.WebGLRenderer, env: THREE.Texture, dry = false) { if (!dry) Place.mirrors = new Mirrors(r); this.city = new City(env); this.now = this.city; }
  async load(shots: Shot[], need: Need, makers: Record<string, Maker>, env: THREE.Texture) {
    this.shots = shots; const jobs: Promise<unknown>[] = [this.city.load()]; for (const n of need.sets) { const m = makers[n]; if (!m) throw new Error("no set " + n); if (m.city) jobs.push(m.city(this.city).then((k) => { this.kit[n] = k; this.city.scene.add(k.root); })); if (m.room) jobs.push(m.room(env).then((p) => { this.rooms[n] = p; })); }
    if (need.robots !== false) for (const w of [0, 1, 2] as Who[]) { const b = new Robot(w); this.bots.push(b); jobs.push(b.load()); } for (const w of [0, 1, 2] as Who[]) this.teams.push(new Team(w, need.teams ?? 16)); if (need.tomas) { this.tomas = new Tomas(); jobs.push(this.tomas.load(need.tomas)); }
    if (need.hand) jobs.push(sculpt("t-press").then((g) => { const h = mesh(g, paint("#E9F1FF", { roughness: 0.75 })); this.sw_.add(h, mesh(new THREE.CylinderGeometry(0.034, 0.048, 0.34, 26).translate(0, -0.21, 0), paint("#EEF2FA", { roughness: 0.85 }))); this.sw_.rotation.set(-2.35, 0.25, -0.55); }));
    await Promise.all(jobs); await loaded(); this.update(shots[0].a); return this;
  }
  get scene() { return this.now.scene; } get camera() { return this.now.camera; } get lens() { return this.now.lens; }
  /** film in a room; people and robots come along */
  go<T extends Place>(p: T): T { this.now = p; p.quiet(); for (const o of this.cast()) p.scene.add(o); return p; }
  room<T extends Place>(n: string) { return this.go(this.rooms[n] as T); }
  set<T>(n: string) { const k = this.kit[n]; k.root.visible = true; return k as unknown as T; }
  private cast(): THREE.Object3D[] { return [...this.bots.map((b) => b.root), ...this.teams.map((t) => t.root), ...(this.tomas ? [this.tomas.root] : []), this.dice.root, this.motes.root, this.props.root, this.letter.root, this.brick, this.fruit, this.isle.root, this.ribbon.root, this.cup_.root, this.wire_, this.bar_, this.sw_, this.dice12, this.coin_, ...this.extras.map((e) => e.root)]; }
  update(f: number) { const s = this.shots.find((q) => f >= q.a && f < q.b) ?? this.shots[this.shots.length - 1]; this.reset(); s.draw(f, this); for (const t of this.teams) t.done(); this.camera.updateMatrixWorld(true); this.motes.face(this.camera); this.lod(); const p = this.now; p.camera.aspect = 16 / 9; thin(p.camera, p.sun, p.lamp, p === this.city ? this.city.crowds : []); }
  private reset() { this.go(this.city); this.city.hole.value = 1; for (const b of this.bots) { b.root.visible = false; b.level = 1; } for (const t of this.teams) t.clear(); this.dice.root.visible = this.letter.root.visible = false; this.motes.clear(); this.brick.visible = this.fruit.visible = this.isle.root.visible = this.ribbon.root.visible = this.cup_.root.visible = this.wire_.visible = this.bar_.visible = this.sw_.visible = this.dice12.visible = this.coin_.visible = false; this.dice.blank(false); this.props.clear(); if (this.tomas) this.tomas.root.visible = false; for (const e of this.extras) { e.root.visible = false; e.quiet?.(); } for (const k of Object.values(this.kit)) { if (k.root.parent !== this.city.scene) this.city.scene.add(k.root); k.root.visible = false; } BAKE.uLamp.value.w = 0; BAKE.uWet.value = BAKE.uSnow.value = BAKE.uFrost.value = 0; BAKE.uWin.value = 1; BAKE.uPop.value.x = 0; this.city.sun.castShadow = true; }
  private lod() { const c = this.camera, h = Math.tan((c.fov * Math.PI) / 360); for (const b of this.bots) if (b.root.visible) b.detail(b.root.position.distanceTo(c.position) * h < 1.15); }
  private fruit = new THREE.InstancedMesh(new THREE.SphereGeometry(0.058, 20, 14).scale(1, 0.86, 1), paint("#FF3B2E", { roughness: 0.2, clearcoat: 1 }), 24);
  /** a picked tomato; numbers in order from 0 */
  motesTomato(i: number, p: V3) { put(this.fruit, i, p, 1, [0, i * 1.3, 0]); this.fruit.visible = true; this.fruit.castShadow = true; this.fruit.frustumCulled = false; this.fruit.count = i + 1; this.fruit.instanceMatrix.needsUpdate = true; }
  private brick = new THREE.InstancedMesh(block(1, 0.62, 1, 0.06, 0, 0), paint("#ffffff", { roughness: 0.35, clearcoat: 0.6 }), 420);
  /** little toy bricks or stones: place and colour */
  bricks(L: { p: V3; c: string; r?: V3; s?: V3 | number }[], size = 0.09) { const c = new THREE.Color(), b = this.brick; b.visible = L.length > 0; b.castShadow = b.receiveShadow = true; b.frustumCulled = false; L.slice(0, 420).forEach((q, i) => { const k = q.s ?? 1; put(b, i, q.p, typeof k === "number" ? size * k : [k[0] * size, k[1] * size, k[2] * size], q.r ?? [0, 0, 0]); b.setColorAt(i, c.set(q.c)); }); b.count = Math.min(420, L.length); b.instanceMatrix.needsUpdate = true; if (b.instanceColor) b.instanceColor.needsUpdate = true; }
  private dice12 = new THREE.Group(); private coin_ = (() => { const g = new THREE.Group(), c = COIN(); g.add(mesh(c.g, c.m)); return g; })();
  /** the twelve dice of the story in a row */
  row(n: number[], at: (i: number) => V3, s: number) { if (!this.dice12.children.length) n.forEach((q) => this.dice12.add(this.dice.copy(q, new THREE.Vector3(-0.25, 0.55, -1).normalize()))); this.dice12.visible = true; this.dice12.children.forEach((g, i) => { g.position.set(...at(i)); g.scale.setScalar(s); }); }
  coin(p: V3, r: V3, s = 1) { this.coin_.visible = true; this.coin_.position.set(...p); this.coin_.rotation.set(...r); this.coin_.scale.setScalar(s); }
  cupSteam(f: number, k: number) { this.cup_.steam(f, k); }
  /** a falling tea cup */
  cupFall(p: V3, r: V3) { const g = this.cup_.root; g.visible = true; g.position.set(...p); g.rotation.set(...r); this.cup_.steam(0, 0); }
  private wk = "";
  /** one cable through these points */
  wire(P: V3[], r = 0.03) { const k = JSON.stringify(P); if (k !== this.wk) { this.wk = k; this.wire_.geometry.dispose(); this.wire_.geometry = new THREE.TubeGeometry(curve(P), 160, r, 10); } this.wire_.visible = true; }
  /** a round field of light that lets nothing through */
  barrier(p: V3, r: number, k: number, c: string, f: number) { const b = this.bar_, u = (b.material as THREE.ShaderMaterial).uniforms; b.visible = k > 0.01; b.position.set(...p); b.scale.setScalar(r); b.renderOrder = 14; u.k.value = k; u.t.value = f; u.c.value.set(c); }
  /** somebody's gloved hand above a switch: the wrist is up and to the right */
  switchHand(p: V3) { this.sw_.visible = true; this.sw_.position.set(...p); }
  /** pose one robot: 0 Juniper, 1 Ledger, 2 Cinder */
  bot(w: Who, f: number, o: RPose) { return this.bots[w].pose(f, o); }
}
export { clamp01 }; export type { V3 };
