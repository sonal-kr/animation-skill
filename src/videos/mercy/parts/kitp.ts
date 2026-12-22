/** Small helpers shared by the chapters: light at the bed, Mercy watching, mixed moods, the pattern of light a window throws on a wall. */
import * as THREE from "three";
import { BAKE, lerp, type V3 } from "../three/kit";
import { POSE } from "../sets/mercy";
import { aimHand, railT, type Stage } from "../stage";
import type { Mood } from "../sets/hall";

export type RoomO = Partial<Parameters<Stage["room"]>[1]>;
export const mixMood = (a: Mood, b: Mood, k: number): Mood => { const n = (x?: number, y?: number) => lerp(x ?? 0, y ?? 0, k); return { moon: n(a.moon, b.moon), moonC: `#${new THREE.Color(a.moonC ?? "#7FB6FF").lerp(new THREE.Color(b.moonC ?? "#7FB6FF"), k).getHexString()}`, bed: n(a.bed, b.bed), glow: n(a.glow, b.glow), snow: 0, frost: n(a.frost, b.frost), night: n(a.night, b.night), day: n(a.day, b.day), rain: n(a.rain, b.rain), fog: n(a.fog, b.fog) }; };
export const gobo = (x: number, y: number, w: number, k: number, c: string) => { BAKE.uGobo.value.set(x, y, w, k); BAKE.uGoboC.value.set(c); };
export const bedLight = (s: Stage, k = 1, cool = "#8CC6F4") => { const { hall } = s; hall.rim.position.set(-3.3, 2.5, -15.6); hall.rim.target.position.set(0, 1.1, -15.7); hall.rim.intensity = 12 * k; hall.rim.color.set(cool); hall.hemi.intensity = 0.16; hall.hemi.color.set("#FFE2BE"); hall.hemi.groundColor.set("#2A4C86"); };
export const faceL = (s: Stage, p: V3, k: number, c = "#FFE2BC") => { s.hall.face.position.set(...p); s.hall.face.color.set(c); s.hall.face.intensity = k; };
/** Mercy keeping watch beside the bed */
export const watch = (s: Stage, f: number, lamp: number, x = 1.55, warm = 0.8) => { s.mercyPose(f, { t: railT(x), drop: 2.25, lamp, warm, tilt: [0.16, 0, 0.10], R: { p: [1.05, 1.75, -15.05], r: aimHand([-0.35, -0.85, -0.35], [-0.5, 0.1, -0.85]), pose: POSE.rest, elbow: [1, 0.2, 0.2] }, L: { p: [0.62, 1.86, -14.70], r: aimHand([-0.2, -0.95, -0.2], [0.2, 0.1, -0.95]), pose: POSE.rest, elbow: [-0.6, 0.5, 0.6] } }); };
