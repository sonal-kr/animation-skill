/** Everything the film owns, built once per part: the city, the rooms, three robots, their teams, Tomas and the die. A shot only poses it. Every frame starts from the same quiet state, so any frame can be drawn alone. */
import * as THREE from "three";
import type { World } from "./three/engine";
import { BAKE, clamp01, loaded, type V3 } from "./three/kit";
import { Place } from "./three/place";
import { DiceSet } from "./three/dice";
import { Robot, Team, type RPose, type Who } from "./three/robot";
import { Tomas, type Body } from "./three/tomas";
import { City } from "./sets/city";
import { Mirrors } from "./sets/sky";

export interface Shot { a: number; b: number; draw: (f: number, s: Stage) => void }
export interface Need { /** detail sets and rooms by name, see sets/index.ts */ sets: string[]; robots?: boolean; teams?: number; tomas?: Body[]; dice?: boolean }
export type Maker = { city?: (c: City) => Promise<{ root: THREE.Object3D }>; room?: (env: THREE.Texture) => Promise<Place> };

export class Stage implements World {
  city: City; bots: Robot[] = []; teams: Team[] = []; tomas!: Tomas; dice = new DiceSet(); /** detail sets in the city */ kit: Record<string, { root: THREE.Object3D }> = {}; rooms: Record<string, Place> = {}; private now: Place; private shots: Shot[] = []; extras: { root: THREE.Object3D; quiet?: () => void }[] = [];
  constructor(r: THREE.WebGLRenderer, env: THREE.Texture) { Place.mirrors = new Mirrors(r); this.city = new City(env); this.now = this.city; }
  async load(shots: Shot[], need: Need, makers: Record<string, Maker>, env: THREE.Texture) {
    this.shots = shots; const jobs: Promise<unknown>[] = [this.city.load()]; for (const n of need.sets) { const m = makers[n]; if (!m) throw new Error("no set " + n); if (m.city) jobs.push(m.city(this.city).then((k) => { this.kit[n] = k; this.city.scene.add(k.root); })); if (m.room) jobs.push(m.room(env).then((p) => { this.rooms[n] = p; })); }
    if (need.robots !== false) for (const w of [0, 1, 2] as Who[]) { const b = new Robot(w); this.bots.push(b); jobs.push(b.load()); } for (const w of [0, 1, 2] as Who[]) this.teams.push(new Team(w, need.teams ?? 16)); if (need.tomas) { this.tomas = new Tomas(); jobs.push(this.tomas.load(need.tomas)); }
    await Promise.all(jobs); await loaded(); this.update(shots[0].a); return this;
  }
  get scene() { return this.now.scene; } get camera() { return this.now.camera; } get lens() { return this.now.lens; }
  /** film in a room; people and robots come along */
  go<T extends Place>(p: T): T { this.now = p; p.quiet(); for (const o of this.cast()) p.scene.add(o); return p; }
  room<T extends Place>(n: string) { return this.go(this.rooms[n] as T); }
  set<T>(n: string) { const k = this.kit[n]; k.root.visible = true; return k as unknown as T; }
  private cast(): THREE.Object3D[] { return [...this.bots.map((b) => b.root), ...this.teams.map((t) => t.root), ...(this.tomas ? [this.tomas.root] : []), this.dice.root, ...this.extras.map((e) => e.root)]; }
  update(f: number) { const s = this.shots.find((q) => f >= q.a && f < q.b) ?? this.shots[this.shots.length - 1]; this.reset(); s.draw(f, this); for (const t of this.teams) t.done(); this.lod(); }
  private reset() { this.go(this.city); this.city.hole.value = 1; for (const b of this.bots) { b.root.visible = false; b.level = 1; } for (const t of this.teams) t.clear(); this.dice.root.visible = false; if (this.tomas) this.tomas.root.visible = false; for (const e of this.extras) { e.root.visible = false; e.quiet?.(); } for (const k of Object.values(this.kit)) { if (k.root.parent !== this.city.scene) this.city.scene.add(k.root); k.root.visible = false; } BAKE.uLamp.value.w = 0; BAKE.uWet.value = BAKE.uSnow.value = BAKE.uFrost.value = 0; BAKE.uWin.value = 1; }
  private lod() { const c = this.camera, h = Math.tan((c.fov * Math.PI) / 360); for (const b of this.bots) if (b.root.visible) b.detail(b.root.position.distanceTo(c.position) * h < 1.15); }
  /** pose one robot: 0 Juniper, 1 Ledger, 2 Cinder */
  bot(w: Who, f: number, o: RPose) { return this.bots[w].pose(f, o); }
}
export { clamp01 }; export type { V3 };
