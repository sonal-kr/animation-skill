import * as THREE from "three";
import type { World } from "./three/engine";
import { K, loaded } from "./three/kit";
import { Hall } from "./sets/hall";
import { Mercy, POSE } from "./sets/mercy";
import { BedNine, DiceSet, Ward } from "./sets/bednine";
import { HeroLantern } from "./sets/lanterns";
import { Ida } from "./three/people";
/** look tests: 0 = dark hall of 2526, 1000 = full hall of 2027 */
export async function createDev(_r: THREE.WebGLRenderer, env: THREE.Texture): Promise<World> {
  const h = new Hall(env), m = new Mercy(), ida = new Ida(), bed = new BedNine(), ward = new Ward(), dice = new DiceSet(), blank = new HeroLantern({ shape: 0, chain: 5.2, size: 0.92 }); await Promise.all([h.load(), m.load(), ida.load()]); await loaded(); h.scene.add(m.root, ida.root, bed.root, ward.root, dice.root, blank.root); ida.root.position.set(0, 0.80, -15.72); blank.root.position.set(0, 3.02, -14.62); dice.root.position.set(0.92, 0.655, -15.60);
  return { get scene() { return h.scene; }, get camera() { return h.camera; }, get lens() { return h.lens; }, update(f) { const full = f >= 1000; h.mood(full ? { moon: 0.35, bed: 1, glow: 1, snow: 0, frost: 0, night: 0.2 } : { moon: 1, bed: 1, glow: 0, snow: 1, frost: 0.6, night: 1 }); h.cam([K(0, [0, 3, 6], [0, 6, -14], 50)], f); h.grade(); ida.root.visible = !full; ida.pose(f, {}); ida.face.set({ look: [0, 0] }); bed.update(f, { who: !full, year: full ? 2027 : 2526, knot: !full }); ward.update(full); dice.root.visible = full; dice.die.position.set(0, dice.r, 0.05); dice.die.quaternion.copy(dice.face(27, new THREE.Vector3(0, 0.8, 1))); dice.update(f, { open: 1, odds: 50, pinK: 1 }); blank.update(f, { k: 1, turn: 0.3 }); m.showVial(full ? 0 : 1);
    m.update(f, full ? 2027 : 2526, { at: [0.25, 5.35, -14.9], lamp: 1, drop: 2.75, L: { p: [-0.42, 1.62, -15.15], r: [2.7, 0, 0.3], pose: POSE.open }, R: { p: [0.34, 1.62, -15.25], r: [2.5, 0, -0.5], pose: POSE.pinch } }); h.finish(f, { lit: () => (full ? 1 : 0), grow: full ? 0 : 1, leaf: full ? 1 : 0 }); } };
}
