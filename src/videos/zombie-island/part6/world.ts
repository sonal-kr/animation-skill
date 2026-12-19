/**
 * Part 6 (12820 to 15510): Cinder's first night, and the start of night two.
 *   Ledger's gate → across the dark water to Cinder's island: drones pour out of its lamp into the streets → (curtain) one child's bedroom, then the house cut open: every bedroom at once
 *   → the man's room, the dial round the drone: 85, 85 exactly → the bite through the sleeve → Cinder over the bed, a cure that is empty, a snowflake
 *   → (Cinder's cape) it carries him to the fish factory, neon fish, cold door → (mist) pod 1 of five: −30°, dial 50, 36 → the needle DEAD / PAUSED / ZOMBIE → scoreboard, diary
 *   → (frost) NIGHT 2: the same room on three islands, the same man, three pairs of eyes → (curtain) Ledger's street: five guards close a ring: 64 → four lanterns become four pairs of eyes.
 */
import * as THREE from "three";
import { clamp01, inOut, lerp, pulse, rnd, sp, ss, wob, type Key } from "../../mars-air/three/anim";
import { EXTRAS } from "../../mars-air/three/colonist";
import { Diary } from "../../mars-air/three/diary";
import { col, halo, label, matte, paint } from "../../mars-air/three/mats";
import { blendPose, type Pose } from "../../mars-air/three/robot";
import { text3 } from "../../mars-air/three/text3d";
import { W6 as W } from "../cues";
import { PAL } from "../palette";
import { createPart5, KEYS as KEYS5 } from "../part5/world";
import { glideCam } from "../three/cam";
import { COLD, GLASS_Z, POD_Z, podX } from "../three/coldstore";
import { Crowd, DEAD_COATS, LIVE_COATS } from "../three/figures";
import { islander } from "../three/lamproom";
import { bedOf, BED_Y, BED_Z, ClothVeil, Drone, LIE, PX, PY, RoomDrones, Rooms, Swarm, type RoomSpec } from "../three/nightwatch";
import { OddsDial } from "../three/oddsdial";
import { FishFactory, Needle, Palm, Temp, Turning } from "../three/paused";
import { skyU } from "../three/sea";
import { cloudVeil } from "../three/table";
import { ISLE_X, LH } from "../three/terrain";

type V3 = [number, number, number];
export const CUTS = [13042, 13770, 13890, 14835, 15141];
const LX = ISLE_X.ledger, CX = ISLE_X.cinder, BEDS: V3 = [0, -800, 0], TRIO: V3 = [0, -1100, 0];
const COLS = 7, ROWS = 5, KID = 16, MAN = 18, idx = (i: number): V3 => [BEDS[0] + ((i % COLS) - 3) * PX, BEDS[1] + Math.floor(i / COLS) * PY, 0], MR = idx(MAN), KR = idx(KID);
const k = (f: number, p: V3, l: V3, fov: number): Key => ({ f, v: [...p, ...l, fov] });
const at = (o: V3) => (f: number, p: V3, l: V3, fov: number): Key => k(f, [p[0] + o[0], p[1] + o[1], p[2] + o[2]], [l[0] + o[0], l[1] + o[1], l[2] + o[2]], fov);
/** cannery space: origin and turn as in town.ts; the cold store's door is at (23, 0, 5.6) */
const CAN: V3 = [CX + 74, 2.8, 158], CYAW = -0.42, cw = (x: number, y: number, z: number): V3 => [CAN[0] + x * Math.cos(CYAW) + z * Math.sin(CYAW), CAN[1] + y, CAN[2] - x * Math.sin(CYAW) + z * Math.cos(CYAW)];
/** Ledger's street: in front of one house by the square. s along the wall, y up, d away from the wall */
const HY = 0.62, HN = [Math.sin(HY), Math.cos(HY)], HS = [Math.cos(HY), -Math.sin(HY)], sw = (s: number, y: number, d: number): V3 => [LX - 25.4 + HN[0] * (3.65 + d) + HS[0] * s, 7.06 + y, -40.7 + HN[1] * (3.65 + d) + HS[1] * s];
/** the bedroom window the drones lead us to */
const WIN: V3 = [CX + 39.1, 11.6, -20.5], wn = (d: number, y: number, s = 0): V3 => [WIN[0] - 0.921 * d + 0.39 * s, WIN[1] + y, WIN[2] + 0.39 * d + 0.921 * s];
const mr = at(MR), kr = at(KR), bd = at(BEDS), cd = at(COLD), tr = at(TRIO), P0 = podX(0), cn = (f: number, p: V3, l: V3, fov: number) => k(f, cw(...p), cw(...l), fov), st = (f: number, p: V3, l: V3, fov: number) => k(f, sw(...p), sw(...l), fov);
const LAST = KEYS5[KEYS5.length - 1];
export const KEYS: Key[] = [
  ...KEYS5.filter((q) => q.f >= 12700), { f: 12842, v: LAST.v },
  // up from the gate, across the water
  k(12858, [LAST.v[0] - 1.5, 15.5, LAST.v[2] - 3.5], [LAST.v[3] + 26, 12.5, LAST.v[5] + 14], 47.5),
  k(12880, [-400, 31, -124], [-230, 26, -10], 48),
  k(12908, [-318, 44, -84], [-60, 44, -20], 49),
  k(12936, [-120, 52, -40], [250, 46, -60], 49),
  k(12968, [92, 43, -12], [400, 34, -72], 49),
  k(12996, [222, 27, 2], [400, 8, -48], 48),
  k(13018, wn(22, 4.2, 1), wn(-30, -2, 1), 46),
  k(13041, wn(2.2, 0.1), wn(-12, 0, 0), 44),
  // one child's room, then every bedroom
  kr(13042, [-0.5, 1.5, 0.9], [0.1, 0.95, -1.9], 46),
  kr(13086, [-0.2, 1.62, 1.9], [0.05, 1.05, -1.8], 45),
  bd(13130, [-1.9, 8.6, 11.5], [-1.6, 8.0, -1.8], 46),
  bd(13172, [-0.2, 8.5, 18.6], [0, 8.1, -1.8], 46),
  bd(13206, [0.7, 8.5, 18.0], [0.6, 8.1, -1.8], 45),
  mr(13262, [-0.5, 1.95, 4.4], [0.05, 1.42, -1.6], 42),
  mr(13300, [-0.42, 1.86, 3.5], [0.08, 1.45, -1.6], 41),
  mr(13420, [-0.3, 1.82, 3.15], [0.1, 1.45, -1.6], 41),
  mr(13466, [0.45, 1.75, 1.5], [0.62, 1.58, -1.3], 36),
  mr(13500, [0.5, 1.74, 1.25], [0.64, 1.57, -1.3], 36),
  // the sleeve
  mr(13544, [0.15, 1.5, 0.1], [0.42, 0.86, -1.25], 35),
  mr(13600, [0.2, 1.42, -0.05], [0.42, 0.86, -1.25], 33),
  // Cinder over the bed
  mr(13646, [0.25, 1.16, 1.15], [-0.02, 1.62, -2.2], 46),
  mr(13740, [0.3, 1.22, 0.75], [0.02, 1.68, -2.2], 46),
  mr(13769, [0.3, 1.22, 0.7], [0.02, 1.68, -2.2], 46),
  // the fish factory
  cn(13770, [16.0, 1.75, 10.6], [19.2, 1.5, 11.4], 42),
  cn(13800, [14.4, 1.6, 12.2], [20.4, 2.2, 8.8], 45),
  cn(13840, [13.0, 1.5, 15.6], [21.4, 3.5, 5.6], 49),
  cn(13872, [17.2, 1.8, 13.4], [22.6, 2.3, 5.4], 46),
  cn(13889, [20.6, 1.8, 10.4], [23.0, 1.7, 4], 45),
  // pod 1
  cd(13890, [P0 + 0.5, 1.75, 2.4], [P0 + 0.05, 1.55, -2], 46),
  cd(13940, [P0 + 0.35, 1.72, 1.75], [P0 + 0.05, 1.6, -2], 45),
  cd(13984, [P0 + 0.72, 1.74, 1.9], [P0 + 0.34, 1.68, -2], 45),
  cd(14050, [P0 + 0.5, 1.74, 2.1], [P0 + 0.1, 1.78, -2], 45),
  cd(14250, [P0 + 0.36, 1.72, 1.65], [P0 + 0.06, 1.76, -2], 45),
  cd(14312, [P0 + 1.6, 1.72, 2.3], [P0 + 1.1, 1.62, -1.9], 46),
  cd(14424, [P0 + 1.64, 1.71, 2.2], [P0 + 1.16, 1.62, -1.9], 46),
  cd(14468, [P0 + 2.1, 1.7, 2.35], [P0 + 1.86, 1.62, -1.9], 46),
  cd(14500, [P0 + 2.1, 1.7, 2.3], [P0 + 1.86, 1.62, -1.9], 46),
  cd(14540, [P0 + 1.2, 1.66, 2.7], [P0 + 0.8, 1.6, -1.9], 46),
  cd(14790, [P0 + 1.12, 1.66, 2.4], [P0 + 0.76, 1.6, -1.9], 45),
  cd(14834, [P0 + 0.06, 1.72, -0.35], [P0 + 0.02, 1.68, -2.2], 40),
  // the same room three times
  tr(14835, [0.15, 1.95, 11.2], [0.05, 1.72, -1.6], 42),
  tr(14960, [0.0, 1.9, 10.4], [0.0, 1.68, -1.6], 42),
  tr(15046, [0.0, 1.8, 9.6], [0.0, 1.6, -1.6], 41),
  tr(15086, [0.0, 1.66, 7.4], [0.05, 1.45, -1.6], 41),
  tr(15140, [0.15, 1.4, 0.6], [0.32, 1.25, -1.6], 42),
  // Ledger's street
  st(15141, [0.9, 1.35, 7.2], [-0.1, 1.35, 0.4], 46),
  st(15196, [1.7, 2.6, 8.6], [0.0, 1.1, 1.0], 46),
  st(15250, [0.9, 6.1, 8.2], [0.05, 0.3, 2.7], 45),
  st(15350, [0.6, 6.3, 7.5], [0.05, 0.3, 2.8], 44),
  st(15396, [0.1, 4.4, 10.6], [-0.5, 0.9, 1.4], 47),
  st(15470, [0.2, 4.7, 11.0], [-0.4, 1.2, 1.0], 47),
  st(15511, [0.9, 8.6, 13.0], [0.2, 4.2, -2.0], 48),
];
/** where Cinder walks with him (cannery space) */
const walkAt = (f: number): [number, number] => { const t = clamp01((f - 13752) / 138); return [lerp(17.6, 22.3, t), lerp(13.4, 8.1, t)]; }, HEAD = Math.atan2(4.7, -5.3);
/** scan line of each bedroom, −0.7 … 1.7 */
const scanU = (i: number, f: number) => { if (i === KID) return (f - 13036) / 66 - 0.1; const c = i % COLS, r = Math.floor(i / COLS), t = 13096 + 5 * Math.hypot(c - 2, r - 2) + 8 * rnd(i * 3.3); return (f - t) / 78 - 0.1; };
const KB = bedOf(KID, { right: true }).x;
const who = (i: number): RoomSpec => (i === MAN ? { empty: true, bare: true, right: true, wall: "#3A2CA8", quilt: [PAL.blue, "#8AB8F0"], drapes: "#8AA0E8", lump: 2.1 } : i === KID ? { empty: true, kid: true, right: true, wall: "#5A3CC8", quilt: [PAL.pink, "#E8A8D0"], lump: 1.7 } : { kid: rnd(i * 5.9) > 0.7 });

export function createPart6(env: THREE.Texture) {
  const p5 = createPart5(env), { scene, camera, lens, set } = p5, { isles, roads, main, sea, sky, sun, moon, hemi, face, rimL, wind, fog, lights, C, cold, veil: frost, dock, guards } = set, all = [...scene.children];
  const keep = new Set<THREE.Object3D>([sky, sea.mesh, main.root, ...isles.map((i) => i.root), ...roads.map((r) => r.root), sun, sun.target, moon, moon.target, hemi, face, rimL]);
  // ── sets ──
  const rooms = new Rooms(BEDS, COLS, ROWS, who), small = new RoomDrones(rooms, COLS * ROWS, who, scanU, [KID, MAN]); rooms.root.add(small.root); scene.add(rooms.root);
  const same: RoomSpec = { empty: true, bare: true, right: true, quilt: [PAL.blue, "#8AB8F0"], drapes: "#8AA0E8", lump: 2.1 }, trio = new Rooms(TRIO, 3, 1, (i) => ({ ...same, wall: ["#0E6A66", "#8A3E2A", "#1E50B4"][i] }), ["#22C060", "#E88A10", "#00B4F0"]); scene.add(trio.root);
  const dA = new Drone(0.6, 1.05), dB = new Drone(0.6, 1.1); scene.add(dA.root, dB.root);
  const kid = islander(EXTRAS[8], 31, "#E8ECFF", PAL.azure, false); kid.root.scale.setScalar(0.74); scene.add(kid.root);
  const man = dock.man, wrap = dock.wrap; scene.add(man.root); const twins = [0, 1].map(() => { const c = islander(EXTRAS[4], 150, "#F08A20", PAL.blue, false); scene.add(c.root); return c; }), turns = [new Turning(man), ...twins.map((t) => new Turning(t))];
  const lampP = new THREE.Vector3(CX + LH.x, LH.ground + 41.4, LH.z), tgt = Array.from({ length: 72 }, (_, i) => { const a = -2.2 + 4.4 * rnd(i * 3.1), r = 24 + 52 * rnd(i * 5.7); return new THREE.Vector3(CX + Math.cos(a) * r, 10.4 + 2.6 * rnd(i * 9.1), Math.sin(a) * r); }); tgt[0].set(...wn(0.4, 0.35));
  const swarm = new Swarm(72, (i, f, o) => { const t = clamp01((f - 12930 - i * 0.75) / (74 + 22 * rnd(i))), e = t * t * (3 - 2 * t), g = tgt[i], a = i * 2.4; o.copy(lampP).lerp(g, e); o.y += 30 * Math.sin(Math.PI * Math.min(1, e * 1.15)) * (1 - e) * (0.5 + rnd(i * 7)); o.x += Math.cos(a) * 24 * e * (1 - e) + 0.25 * Math.sin(f * 0.07 + i); o.z += Math.sin(a) * 24 * e * (1 - e) + 0.25 * Math.cos(f * 0.06 + i); }, 1.8); scene.add(swarm.root);
  const cloth = new ClothVeil(), mist = cloudVeil(); scene.add(cloth.mesh, mist); frost.mesh.renderOrder = 99;
  const scanDial = new OddsDial([{ on: 13250, odds: 85, oddsAt: W.pc85, spin: 13306, land: W.n85, n: 85, off: 13512, color: PAL.yellow }], 0.5); scanDial.root.position.set(MR[0] + 0.12, MR[1] + 1.88, BED_Z + 0.16); scanDial.root.scale.setScalar(0.74); scene.add(scanDial.root);
  const edge = [label("85", 0.16, PAL.lime, 1.7, 900, 1), label("86", 0.16, PAL.pink, 1.5, 900, 1)]; edge.forEach((l, i) => { const a = ((-150 + (84.5 + i * 3.4) * 3) * Math.PI) / 180; l.position.set(Math.sin(a) * 0.8, Math.cos(a) * 0.8 + (i ? -0.07 : 0.03), 0.03); scanDial.root.add(l); });
  const chill = new OddsDial([{ on: 13996, odds: 50, oddsAt: W.pc50, spin: 14168, land: W.n36, n: 36, off: 14286, color: PAL.cyan }], 0.5); chill.root.position.set(COLD[0] + P0, COLD[1] + 1.72, COLD[2] + GLASS_Z + 0.34); chill.root.scale.setScalar(0.8); scene.add(chill.root);
  const net = new OddsDial([{ on: 15196, odds: 70, oddsAt: 15236, spin: 15252, land: W.n64, n: 64, off: 15372, color: PAL.green }], 0.62); net.root.position.set(...sw(0, 0.34, 2.9)); net.root.quaternion.setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.atan2(HN[0], HN[1])).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -1.47)); net.root.scale.setScalar(2.35); scene.add(net.root);
  const palm = new Palm(); scene.add(palm.root); const fish = new FishFactory(CAN, CYAW); scene.add(fish.root); const temp = new Temp(); temp.root.scale.setScalar(0.86); temp.root.position.set(COLD[0] + P0 + 1.5, COLD[1] + 2.05, COLD[2] + GLASS_Z + 0.3); scene.add(temp.root);
  const needle = new Needle(), nd = new THREE.Group(); nd.position.set(COLD[0] + P0 + 2.05, COLD[1] + 1.38, COLD[2] + GLASS_Z + 0.42); nd.rotation.y = -0.06; nd.scale.setScalar(0.92); nd.add(needle.root); scene.add(nd);
  const diary = new Diary({ title: "CINDER · PRIVATE DIARY", day: "DAY 1", main: PAL.magenta, lite: PAL.pink, paper: [0.16, 0.0, 0.12], rows: [["He", "is", "not", "a"], ["zombie."], ["That", "is", "all", "my"], ["rule", "requires."]], hot: ["zombie.", "rule"], size: 0.126 }); diary.root.position.set(COLD[0] + P0 + 1.86, COLD[1] + 1.7, COLD[2] - 0.75); scene.add(diary.root);
  const navy = paint("#1A0E80", { roughness: 0.35 }), night2 = text3("NIGHT 2", 1.0, matte(PAL.sun, { emissive: col(PAL.sun, 0.6), roughness: 0.5 }), navy, 0.26); night2.castShadow = true; scene.add(night2);
  const names = (["JUNIPER", "LEDGER", "HUMANS"] as const).map((t, i) => { const l = label(t, 0.34, [PAL.green, PAL.orange, PAL.cyan][i], 1.5, 900, 8); l.position.set(TRIO[0] + (i - 1) * PX, TRIO[1] - 0.58, TRIO[2] + 0.34); scene.add(l); return l; });
  { const g = matte("#140A58", { roughness: 0.9, envMapIntensity: 0.12 }), a = new THREE.Mesh(new THREE.PlaneGeometry(600, 600).rotateX(-Math.PI / 2), g), b = new THREE.Mesh(new THREE.BoxGeometry(3 * PX + 0.9, 0.78, 4.4), matte("#22108A", { roughness: 0.7 })); a.position.set(0, -0.94, 0); b.position.set(0, -0.6, -1.95); a.receiveShadow = b.receiveShadow = true; trio.root.add(a, b); }
  // night two in Ledger's street: four neighbours, and what they become
  const spots: [number, number, number][] = [[-4.3, 1.8, 0.4], [-5.3, 3.3, 0.7], [-3.1, 0.7, 0.2], [2.75, 0.7, -0.3]], live = spots.map((_, i) => new Crowd(1, false, 0, [LIVE_COATS[(i * 2 + 1) % 7]])), dead = spots.map((_, i) => new Crowd(1, true, i % 2, [DEAD_COATS[i]])), lant = spots.map(() => { const h = halo(PAL.sun, 1.6, 0); h.renderOrder = 9; scene.add(h); return h; }); [...live, ...dead].forEach((q) => scene.add(q.mesh));
  const helm = guards.men.map(() => { const h = halo("#FFE8B0", 0.9, 0); h.renderOrder = 9; scene.add(h); return h; });
  // three lights that move from set to set (their number never changes)
  const lA = new THREE.PointLight(PAL.magenta, 0, 9, 1.3), lB = new THREE.PointLight(PAL.azure, 0, 12, 1.3), lC = new THREE.SpotLight("#FFE4C8", 0, 30, 0.7, 0.9, 1.1); scene.add(lA, lB, lC, lC.target);

  const look = new THREE.Vector3(), v = new THREE.Vector3(), q0 = new THREE.Quaternion(), yAx = new THREE.Vector3(0, 1, 0), fireC = new THREE.Color("#FF6A10"), idle = (f: number, i: number): Pose => ({ spine: [0.012 * Math.sin(f / 34 + i), 0.02 * wob(f, i, 340), 0], head: [0.02 * wob(f, i + 5, 260), 0.05 * wob(f, i + 8, 380), 0], hips: [0, -0.004 * (1 + Math.sin(f / 34 + i)), 0] }), ASLEEP = 154;
  const update = (f: number) => {
    const gate = f < 12935, fly = f < CUTS[0], beds = !fly && f < CUTS[1], walk = f >= CUTS[1] && f < CUTS[2], inCold = f >= CUTS[2] && f < CUTS[3], three = f >= CUTS[3] && f < CUTS[4], street = f >= CUTS[4], open = fly || walk || street;
    if (gate) p5.update(f); else all.forEach((o) => (o.visible = keep.has(o)));

    // ── camera ──
    const c = glideCam(KEYS, f, CUTS), hand = fly || street ? 0.05 : walk ? 0.03 : beds && f > 13520 && f < 13620 ? 0.006 : 0.012; camera.position.set(c[0] + wob(f, 1, 260) * hand, c[1] + wob(f, 2, 310) * hand, c[2] + wob(f, 5, 290) * hand); look.set(c[3] + wob(f, 3, 280) * hand, c[4] + wob(f, 4, 330) * hand, c[5]);
    camera.position.y += Math.sin(f * 1.9) * (pulse(f, 13917, 7) * 0.03 + pulse(f, W.paused, 8) * 0.03 + pulse(f, W.two - 6, 8) * 0.06); camera.up.set(0, 1, 0); camera.lookAt(look); camera.rotateZ(-0.09 * inOut(f, 12852, 12950, 40)); camera.fov = c[6]; camera.near = fly ? 0.3 : street ? 0.3 : 0.08; camera.updateMatrixWorld(); wind.value = f;

    // ── covers ──
    const cur = f < CUTS[0] ? ss(f, 13024, 13040) : 1 - ss(f, 13044, 13068), cape = f < 13800 && f > 13740 ? (f < CUTS[1] ? ss(f, 13750, 13768) : 1 + ss(f, 13772, 13796)) : 0, cur2 = f < CUTS[4] ? ss(f, 15122, 15139) : 1 - ss(f, 15143, 15166), mk = f < CUTS[2] ? ss(f, 13868, 13888) : 1 - ss(f, 13893, 13934), fr = f < CUTS[3] ? ss(f, 14806, 14833) : 1 - ss(f, 14839, 14872);
    if (f < 13100) cloth.set(cur, f, false, "#7A34D8", "#1E0A78", "#FF8AD0"); else if (f < 13900) cloth.set(cape, f, true, "#8A007A", "#2A0040", PAL.magenta); else cloth.set(f > 15100 ? cur2 : 0, f, false, "#E87A18", "#6A1E28", "#FFD890");
    const mu = mist.material.uniforms; mist.visible = f > 13866 && f < 13936; mu.k.value = mk; mu.t.value = f; mu.z.value = 1.0; (mu.a.value as THREE.Color).set("#9AE4FF"); (mu.b.value as THREE.Color).set("#1448C8"); frost.set(f > 14800 && f < 14880 ? fr : 0);
    const cover = Math.max(cloth.mesh.visible ? (f > 13740 && f < 13800 ? 1 - Math.abs(cape - 1) : f < 13100 ? cur : cur2) : 0, mist.visible ? mk : 0, frost.mesh.visible ? fr : 0);

    // ── time of day, sea, islands ──
    const night = fly ? lerp(0.56, 0.8, ss(f, 12860, 12990)) : street ? 0.82 : 0.84, tide = street ? -1.2 : -0.4; sea.mesh.visible = main.root.visible = open; sky.visible = open || three; skyU.night.value = night; skyU.time.value = f + 8600 + (street ? 4000 : 0); fog.color.copy(col("#5A10A0", 0.5 * (1 - 0.55 * night))); fog.density = open ? 0.00055 : 0;
    const call = pulse(f, W.ask - 4, 26) + 0.8 * inOut(f, 12926, 13030, 14); isles.forEach((s, i) => { const on = open && (fly || (walk ? i === 2 : i === 1)); s.root.visible = roads[i].root.visible = on; if (!on) return; const base = [0.5, 0.5, 0.5, 0.3][i] * 1.7; s.update(f, { lamp: base * (i === 2 && fly ? 1 + 0.9 * call : 1), lit: fly ? (gate ? 0.84 : lerp(0.84, 0.1, ss(f, 12930, 13004))) : walk ? 0.3 : 0.5, spin: 2.2 + i * 1.7 + f * 0.013, tide, beam: 1, near: 0 }); roads[i].update(f); }); if (open) main.update(f, 1, night); sky.material.uniforms.stars.value = three ? 0.7 : open ? 0.6 + 0.4 * ss(f, 12900, 12980) : 0;
    swarm.root.visible = fly && f > 12928; if (swarm.root.visible) swarm.update(f, (i) => clamp01((f - 12930 - i * 0.75) / 10));

    // ── every bedroom ──
    rooms.root.visible = beds; dA.root.visible = beds && f < 13190; dB.root.visible = beds && f > 13120; kid.root.visible = beds && f < 13260; scanDial.update(f); const find = ss(f, W.it - 10, W.bite);
    if (beds) {
      rooms.update(f, 1 - ss(f, 13560, 13620)); small.root.visible = f < 13420; if (small.root.visible) small.update(f); const uM = f < 13510 ? lerp(-0.12, 0.98, ss(f, 13268, W.n85)) : 9; for (let i = 0; i < COLS * ROWS; i++) rooms.scan.value[i] = i === MAN ? uM : scanU(i, f);
      const uK = scanU(KID, f), qK = clamp01((uK + 0.1) / 1.2); dA.root.position.set(KR[0] + KB + (qK - 0.62) * 1.75, KR[1] + 1.7 + 0.03 * Math.sin(f * 0.09) + 0.5 * ss(uK, 1.15, 1.6), BED_Z - 0.2 * ss(uK, 1.15, 1.6)); dA.root.rotation.set(0.1 * Math.sin(f * 0.06), 0.35, 0.06 * Math.sin(f * 0.05)); dA.update(f, clamp01((1.16 - uK) * 8) * clamp01((uK + 0.2) * 6));
      kid.root.position.set(KR[0] + KB - 0.18, KR[1] + BED_Y + 0.1, BED_Z + 0.02); kid.root.quaternion.copy(LIE); kid.pose({ head: [0.08, 0.6, 0.1], shL: [0.34, -1.1, 0.25], elL: 1.35, shR: [0.2, 0.9, -0.15], elR: 1.2, spine: [0.03 * Math.sin(f / 46), 0, 0] }); kid.live((((4 - 31 * 67) % 193) + 193) % 193);
      // the man's room: the drone hangs in the middle of the dial, then goes to the arm
      const arrive = ss(f, 13130, 13262), fx = lerp(MR[0] + 0.12, MR[0] + 0.42, find), fy = lerp(MR[1] + 1.88, MR[1] + 1.8, find); dB.root.position.set(fx - 1.6 * (1 - arrive) + 1.15 * ss(f, 13606, 13640), fy + 0.02 * Math.sin(f * 0.08) + 0.45 * ss(f, 13606, 13640), lerp(BED_Z + 0.06, BED_Z - 0.1, find)); dB.root.rotation.set(0.12 + 0.2 * find, 0.1 * Math.sin(f * 0.03), 0.05 * Math.sin(f * 0.05)); dB.update(f, (f < 13510 ? ss(f, 13262, 13280) : 0.9 * find) * (1 - ss(f, 13612, 13630)), find); const ek = ss(f, W.exactly - 12, W.exactly + 4) * (1 - ss(f, 13500, 13514)); edge.forEach((l, i) => { l.visible = ek > 0.01; l.scale.setScalar(Math.max(0.001, ek * (i ? 0.85 : 1.1))); });
    }
    const lift = ss(f, 13730, 13770);
    // ── the man ──
    const pal = turns[0]; man.root.visible = beds ? f > 13120 : !fly; twins.forEach((t) => (t.root.visible = three)); wrap.visible = !street;
    dock.update(f, { on: 0, show: beds ? Math.max(0.12 * ss(f, 13262, 13300), find) : 1, cuff: beds ? 1 - ss(f, W.it - 8, W.bite - 4) : three ? 1 : 0.05 });
    if (beds) { man.root.position.set(MR[0] - 0.58, MR[1] + BED_Y + 0.09 + 0.1 * lift, BED_Z); man.root.quaternion.copy(LIE); const br = Math.sin(f / 40); man.pose({ spine: [0.02 * br, 0, 0], head: [0.1, 0.42 + 0.1 * wob(f, 3, 500), 0.05], shL: [0.4 + 0.02 * br, -0.75, 0.42], elL: 1.12, shR: [0.2, 0.6, -0.2], elR: 0.6 }); man.live(ASLEEP); pal.set(0.12 * find, 0); }

    // ── Cinder ──
    const cinder = (beds && f > 13520) || walk || inCold; C.root.visible = cinder; palm.update(f, 13656, W.noCure - 4, W.cure + 6, 13722, 13752);
    if (beds && cinder) {
      const id = idle(f, 2), up = ss(f, 13580, 13640), lean = inOut(f, 13600, 13744, 26), reach = ss(f, 13738, 13768); C.root.position.set(MR[0] - 0.42, MR[1], -2.95); C.root.rotation.set(0, 0.12, 0);
      let p = blendPose(id, { ...id, spine: [0.2, 0.05, 0], chest: [0.1, 0, 0], head: [0.28, 0.16, 0], shL: [1.18, -0.1, 0.28], elL: 0.72, wrL: [0, -1.5, 0], curlL: 0.28, shR: [0.35, 0, -0.3], elR: 0.6, curlR: 0.5 }, lean); p = blendPose(p, { ...id, spine: [0.45, 0, 0], chest: [0.25, 0, 0], shL: [1.1, 0, 0.1], elL: 0.4, shR: [1.1, 0, -0.1], elR: 0.4 }, reach); C.pose(p); C.power(0.25 + 0.75 * up); C.live(f, { blink: false }); C.root.updateMatrixWorld(true); C.handL.getWorldPosition(v); palm.root.scale.setScalar(1.45); palm.root.position.set(v.x + 0.2, v.y + 0.3, v.z + 0.12); palm.root.rotation.y = -0.05;
    }
    if (walk) {
      const [x, z] = walkAt(f), w = cw(x, 0, z), yaw = CYAW + HEAD, ph = (f - 13752) * 0.118, s = Math.sin(ph), o = ss(f, 13826, 13858); C.root.position.set(w[0], w[1] + 0.05, w[2]); C.root.rotation.set(0, yaw, 0);
      C.pose({ hips: [0, -0.03 + 0.03 * Math.abs(Math.cos(ph)), 0], hipsRot: [0, 0.06 * s, 0], spine: [0.02, -0.05 * s, 0], chest: [-0.05, 0, 0], head: [0.06, 0.14 * wob(f, 4, 200), 0], legL: [0.46 * s, 0.05, 0.03], legR: [-0.46 * s, -0.05, -0.03], knL: 0.15 + 0.6 * Math.max(0, Math.cos(ph)), knR: 0.15 + 0.6 * Math.max(0, -Math.cos(ph)), shL: [0.72, 0.1, 0.12], elL: 0.95, wrL: [0, -1.4, 0], curlL: 0.35, shR: [0.72, -0.1, -0.12], elR: 0.95, wrR: [0, 1.4, 0], curlR: 0.35 }); C.power(1); C.live(f, { blink: false });
      q0.setFromAxisAngle(yAx, yaw); v.set(-0.82, 1.36 + 0.03 * Math.abs(Math.cos(ph)), 0.5).applyQuaternion(q0); man.root.position.copy(C.root.position).add(v); man.root.quaternion.copy(q0).multiply(LIE); man.pose({ spine: [-0.05, 0, 0], head: [-0.42, 0.3 + 0.06 * s, 0], shL: [-1.25 + 0.06 * s, 0, 0.16], elL: 0.18, shR: [0.5, 0.3, 0], elR: 1.0, legL: 0.35, knL: 1.0 + 0.06 * s, legR: 0.28, knR: 1.15 - 0.06 * s }); man.live(ASLEEP); pal.set(0.3, 0); fish.update(f, o);
    } else fish.light.intensity = 0;
    fish.root.visible = walk;
    if (walk) { dA.root.visible = dB.root.visible = true; [dA, dB].forEach((d, i) => { const [x, z] = walkAt(f + 18), p = cw(x + (i ? 1.5 : -1.3), 2.75 + 0.12 * Math.sin(f * 0.06 + i * 2), z + (i ? 1.1 : -1.5)); d.root.position.set(...p); d.root.rotation.set(0.15, CYAW + HEAD, 0.05 * Math.sin(f * 0.07 + i)); d.update(f, 0.35); }); }

    // ── pod 1 ──
    cold.root.visible = inCold; cold.folk.forEach((q) => (q.root.visible = false)); const froze = ss(f, 13918, 13990), hold = ss(f, W.n36, W.n36 + 30), shut = Math.pow(clamp01((f - 13898) / 18), 2), still = 1 - ss(f, W.paused - 4, W.paused + 14); chill.update(f); temp.root.visible = inCold; temp.update(f, 13926, W.thirty - 4); needle.update(f, 14290, W.dead, W.zombie, W.paused, 14528); nd.visible = inCold;
    if (inCold) {
      // when he is paused, the mist and everything else in the room stands still
      const fs = f < W.paused ? f : W.paused + 14 * (1 - still), one = ss(f, 13902, 13922); cold.update(fs, 0, [one, 0, 0, 0, 0].map((q, i) => (i ? 0.05 : q)), clamp01(sp(f, W.thirty - 4, "SNAPPY_POP")), [lerp(0.02, lerp(0.64, 0.56, hold), froze), 0.12, 0.12, 0.12, 0.12]); cold.sign.position.set(P0 + 1.5, 2.05, GLASS_Z + 0.3); cold.sign.visible = cold.sign.visible && f < 14292; cold.sign.scale.multiplyScalar(0.86); if (cold.sign.visible) cold.sign.scale.multiplyScalar(1 - 0.999 * ss(f, 14272, 14291)); cold.panes.forEach((g, i) => (g.position.y = i ? 1.42 : 1.42 + 2.5 * (1 - shut) + 0.04 * pulse(f, 13916, 5) * Math.sin(f)));
      man.root.position.set(COLD[0] + P0, COLD[1] + 0.27, COLD[2] + POD_Z - 0.02); man.root.quaternion.setFromAxisAngle(yAx, 0.1); const shiver = (1 - ss(f, 13960, 14000)) * ss(f, 13920, 13940) * 0.02 * Math.sin(f * 2.2); man.pose({ spine: [0.03, shiver, 0], head: [0.2 - 0.06 * froze, 0.12 + shiver, 0.06], shL: [0.62, -0.5, 0.1], elL: 1.05, shR: [0.16, 0, -0.1], elR: 0.5 }); man.live(ASLEEP); const beat = Math.pow(0.5 + 0.5 * Math.sin(f * 0.19), 2) * (1 - hold); pal.set(0.3 + 0.1 * beat, 0, 0.34 * ss(f, 13930, 14000)); dock.update(f, { on: 0, show: lerp(0.35 + 0.9 * beat, 0.1, hold), cuff: 0.05 });
      const id = idle(f, 2), press = 1 - ss(f, 13934, 13990), watch = ss(f, 13960, 14010), wr = ss(f, 14500, 14560), talk = inOut(f, W.w[0], 14800, 8); C.root.position.set(COLD[0] + P0 - 1.5, COLD[1] + 0.02, COLD[2] - 0.75); C.root.rotation.set(0, lerp(1.75, lerp(1.25, 0.72, wr), watch), 0);
      let p = blendPose(id, { ...id, head: [0.04, 0.42, 0], shL: [0.3, 0, 0.2], elL: 0.9, curlL: 0.5, shR: [0.25, 0, -0.2], elR: 0.8, curlR: 0.5 }, watch); p = blendPose(p, { ...id, shL: [1.45, 0, 0.2], elL: 0.3, wrL: [0.6, 0, 0], curlL: 0.05 }, press); p = blendPose(p, { ...id, head: [0.04, 0.3 + 0.04 * Math.sin(f / 60), 0], shL: [0.7, 0, 0.15], elL: 1.15, wrL: [0, -1.2, 0], curlL: 0.25, shR: [0.15, 0, -0.16], elR: 0.4 }, wr); C.pose(p); C.power(1); C.live(f, { blink: false, talk: talk * (0.4 + 0.4 * Math.sin(f * 0.5)) });
    }
    diary.update(inCold ? clamp01(sp(f, W.writes - 8, "SNAPPY_POP")) * (1 - ss(f, 14802, 14818)) : 0, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => clamp01(sp(f, W.w[i] - 3, "SNAPPY_POP")))); diary.root.position.y = COLD[1] + 1.68 + Math.sin(f / 46) * 0.012; diary.root.rotation.y = -0.1 + 0.02 * Math.sin(f / 70);

    // ── the same room three times ──
    trio.root.visible = night2.visible = three; names.forEach((n, i) => { const s = clamp01(sp(f, W.other - 14 + i * 9, "SNAPPY_POP")); n.visible = three && s > 0.01; n.scale.setScalar(Math.max(0.001, s)); }); const eyes = ss(f, W.wakes - 2, W.wakes + 8) * (f < 15056 || f > 15060 ? 1 : 0.15);
    if (three) {
      trio.update(f, 0); night2.visible = f > W.nightTwo + 4; const n2 = sp(f, W.two - 14, "HEAVY_SLAM"); night2.position.set(TRIO[0], TRIO[1] + 3.98 + 4 * (1 - n2), TRIO[2] - 0.9); night2.scale.setScalar(0.92);
      [twins[0], man, twins[1]].forEach((m, i) => { const t = [1, 0, 2][i], tw = ss(f, 14990, 15046) * (1 - ss(f, 15046, 15052)), sit = sp(f, W.wakes + 2 + [2, 0, 4][i], "TACTILE_WEIGHT"), hun = ss(f, 15074, 15100); m.root.position.set(TRIO[0] + (i - 1) * PX - 0.58, TRIO[1] + BED_Y + 0.09, BED_Z); m.root.quaternion.copy(LIE); const jerk = tw * 0.05 * Math.sin(f * 1.7 + i) * (Math.sin(f * 0.31) > 0.2 ? 1 : 0);
        m.pose({ spine: [0.02 * Math.sin(f / 40) + jerk + 1.18 * sit, 0.5 * hun, 0], head: [0.1 - 0.35 * sit, 0.42 * (1 - sit) + 0.75 * hun + jerk * 2, 0.05 + 0.22 * sit], shL: [lerp(0.4, 0.95, sit), -0.75 * (1 - sit), lerp(0.42, 0.2, sit)], elL: lerp(1.12, 0.35, sit), shR: [lerp(0.2, 0.8, sit), 0.6 * (1 - sit), -0.2], elR: lerp(0.6, 0.4, sit) }); m.live(f < W.wakes ? ASLEEP : 100); turns[t].set(lerp(0.35, 1, ss(f, 14960, 15070)), eyes); });
    }

    // ── Ledger's street ──
    const ring = ss(f, 15150, 15200), tight = ss(f, 15206, 15246), caught = ss(f, W.n64 + 4, W.n64 + 40); guards.root.visible = street; net.update(f); helm.forEach((h) => (h.visible = street)); [...live, ...dead].forEach((q) => (q.mesh.visible = street)); lant.forEach((h) => (h.visible = street));
    if (street) {
      const yaw = Math.atan2(HN[0], HN[1]), far = 99999; guards.root.position.set(0, 0, 0); guards.root.rotation.y = 0; guards.update(f, { y: () => 0, in0: 0, first: far, second: far, tag: far, x2: far, off: far });
      const ml = Math.sin(f * 0.11), back = 1 - ss(f, 15150, 15232); man.root.position.set(...sw(0.35 * Math.sin(f * 0.05) * (1 - caught) + 0.5 * back, 0, 2.9 - 0.2 * back)); man.root.quaternion.setFromAxisAngle(yAx, yaw + 0.8 * Math.sin(f * 0.037) * (1 - caught)); man.pose({ spine: [0.22 + 0.04 * ml + 0.5 * caught, 0.1 * ml, 0.06 * ml], head: [0.1 + 0.5 * caught, 0.2 * Math.sin(f * 0.07), 0.3], shL: [(1.25 + 0.14 * ml) * (1 - 0.8 * caught), 0, 0.12], elL: 0.35, shR: [(1.05 - 0.14 * ml) * (1 - 0.8 * caught), 0, -0.12], elR: 0.5, legL: 0.2 * ml + 0.2 * caught, legR: -0.2 * ml + 0.9 * caught, knL: 0.15 + 1.5 * caught, knR: 0.15 + 0.9 * caught, y: -0.36 * caught }); man.live(100); turns[0].set(1, 1 - ss(f, W.n64 + 20, W.n64 + 44));
      guards.men.forEach((m, i) => { const a = [-1.8, -1.22, -0.64, 0.64, 1.3][i], r = lerp(lerp(8.5, 3.6, ring), 2.95, tight), s = Math.sin(a) * r, d = 2.9 + Math.cos(a) * r, p = sw(s, 0, d), run = (1 - ring) * 0.9 + 0.25 * inOut(f, 15204, 15240, 8), ph = Math.sin(f * 0.26 + i * 1.9) * run; m.root.position.set(...p); m.root.rotation.y = yaw + a + Math.PI; m.pose({ spine: [0.16, 0, 0], head: [-0.06, 0, 0], legL: 0.6 * ph + 0.24 * tight, legR: -0.6 * ph - 0.2 * tight, knL: 0.8 * Math.max(0, -ph) + 0.22 * tight, knR: 0.8 * Math.max(0, ph) + 0.12 * tight, shR: [0.72 + 0.28 * tight, 0.1, -0.1], elR: 0.85 - 0.5 * tight, shL: [0.8, -0.35, 0.05], elL: 0.75 }); m.live(f + i * 31); helm[i].position.set(p[0] - (HN[0] * Math.cos(a) + HS[0] * Math.sin(a)) * 0.22, p[1] + 1.72, p[2] - (HN[1] * Math.cos(a) + HS[1] * Math.sin(a)) * 0.22); (helm[i].material as THREE.SpriteMaterial).color.set("#FFE0A0").multiplyScalar(0.4); });
      spots.forEach(([s, d, y], i) => { const t = W.four + 2 + i * 13, p = sw(s, 0, d), lit = f < t ? 1 : 0, tw = f > t - 16 && f < t ? (Math.sin(f * 2.3) > 0 ? 1 : 0.2) : 1, gone = ss(f, W.before + i * 5, W.before + 14 + i * 5), yw = yaw + Math.PI * 0.5 * Math.sign(-s) + y * 0.2; live[i].put(0, ...p, yw, 0, 0.1, 0); if (f >= t) live[i].hide(0); live[i].done(f); dead[i].put(0, ...p, yaw + 0.35 * Math.sign(-s) + 0.2 * y, 0.2, 0.85 * ss(f, t, t + 30), 0.04); if (f < t) dead[i].hide(0); dead[i].u.uGlow.value = 11 * (1 - gone); dead[i].done(f); const l = lit ? sw(s + 0.2 * Math.sign(s), 0.62, d + 0.25) : sw(s, 1.62, d + 0.2); lant[i].position.set(...l); lant[i].scale.setScalar(lit ? 1.6 : 0.9); (lant[i].material as THREE.SpriteMaterial).color.set(lit ? PAL.sun : PAL.yellow).multiplyScalar(lit ? 0.75 * tw : 0.5 * (1 - gone)); });
    }

    // ── light, lens, water ──
    const rig = (a: V3, ka: number, ca: string, b: V3, kb: number, cb: string, s: V3, t: V3, ks: number, cs: string) => { lA.position.set(...a); lA.intensity = ka; lA.color.set(ca); lB.position.set(...b); lB.intensity = kb; lB.color.set(cb); lC.position.set(...s); lC.target.position.set(...t); lC.intensity = ks; lC.color.set(cs); };
    if (fly) rig(wn(3, 2), 14 * ss(f, 13000, 13020), PAL.magenta, [0, 900, 0], 0, PAL.azure, [0, 900, 0], [0, 0, 0], 0, "#fff");
    else if (beds) { const kidS = f < 13200, d = kidS ? dA.root.position : dB.root.position, al = find * (0.75 + 0.25 * Math.sin(f * 0.3)), cs = ss(f, 13600, 13640), o = kidS ? KR : MR; rig([d.x, d.y - 0.1, d.z + 0.35], (kidS ? 2.4 : lerp(2.6, 1.0, ss(f, 13510, 13540))) + 0.8 * al, PAL.magenta, cs > 0 ? [MR[0] - 1.5, MR[1] + 2.5, -3.2] : [o[0] + 1.4, o[1] + 2.4, 0.6], lerp(2.6, 9, cs), cs > 0.5 ? PAL.magenta : PAL.azure, [o[0] - 1.6, o[1] + 2.7, 1.8], [o[0] + 0.4, o[1] + 0.8, -1.6], lerp(6, 2.6, ss(f, 13510, 13540)), "#C8D4FF"); }
    else if (walk) { const [x, z] = walkAt(f); rig(cw(x - 0.6, 2.9, z + 0.8), 10, PAL.magenta, cw(x - 1.8, 2.0, z - 1.4), 4, "#FFC8A0", cw(x - 4.6, 4.6, z + 0.5), cw(x, 1.3, z), 15, "#FFE0D8"); }
    else if (inCold) rig([COLD[0] + P0 - 1.2, COLD[1] + 2.9, COLD[2] + 0.9], 5, PAL.pink, [COLD[0] + P0 - 2.2, COLD[1] + 3.6, COLD[2] + 0.4], 7, PAL.magenta, [COLD[0] + P0 + 1.2, COLD[1] + 3.6, COLD[2] + 3.6], [COLD[0] + P0 - 0.4, COLD[1] + 1.3, COLD[2] - 1.6], 10, "#E0ECFF");
    else if (three) { const e = ss(f, W.wakes, W.wakes + 12); rig([TRIO[0], TRIO[1] + 2.5, 1.2], 5, PAL.orange, [TRIO[0] + 4.6, TRIO[1] + 2.5, 1.2], 5, PAL.cyan, [TRIO[0] - 7, TRIO[1] + 6, 7], [TRIO[0], TRIO[1] + 1, -1.6], 16 * (1 - 0.35 * e), "#C0CCFF"); }
    else rig(sw(0.2, 1.2, 4.0), 5 * (1 - caught), PAL.yellow, sw(-4.2, 2.2, 3.6), f < 15404 ? 6 : 5 * (1 - ss(f, 15470, 15484)), f < 15404 ? PAL.sun : PAL.yellow, sw(2.5, 6.8, 5.8), sw(0, 0.2, 3.6), 34 * ring, "#FFE2B0");
    if (f >= 12935) {
      const [tg, span]: [V3, number] = fly ? [[CX + 10, 8, -10], 130] : beds ? [[0, BEDS[1] + 8, -1.8], f < 13230 ? 18 : 18] : walk ? [cw(20, 0, 10), 15] : inCold ? [[COLD[0], COLD[1] + 1, COLD[2]], 8] : three ? [[0, TRIO[1] + 1.4, -1.8], 9] : [sw(0, 0, 4), 15], dd = span * 2.2 + 20; sun.target.position.set(...tg); if (open) sun.position.set(tg[0] - 0.4 * dd, tg[1] + 0.62 * dd, tg[2] - 0.4 * dd); else sun.position.set(tg[0] - 0.42 * dd, tg[1] + 0.5 * dd, tg[2] + 0.75 * dd); const S = sun.shadow.camera; S.left = S.bottom = -span; S.right = S.top = span; S.near = 1; S.far = dd * 2 + span; S.updateProjectionMatrix(); sun.shadow.normalBias = span * 0.0011;
      sun.intensity = fly ? 1.2 : walk || street ? 0.9 : beds ? 0.85 : three ? 0.7 : 0.0; sun.color.set(open ? "#8A7CFF" : "#9AA8FF"); moon.target.position.copy(look); moon.position.copy(camera.position).add(v.set(-60, 110, 60)); moon.intensity = open ? 0.8 : 0.18; hemi.intensity = open ? 0.55 : beds ? 0.34 : 0.3; face.intensity = rimL.intensity = 0; scene.environmentIntensity = open ? 0.46 : inCold ? 0.5 : 0.34;
    }
    const foc: [V3, number] | null = beds && f > 13516 ? [f < 13620 ? [MR[0] + 0.42, MR[1] + 0.9, BED_Z + 0.35] : [MR[0] - 0.1, MR[1] + 1.4, -2.3], 0.3 * ss(f, 13520, 13545)] : beds && f < 13120 ? [[KR[0] + 0.5, KR[1] + 0.9, BED_Z], 0.3 * (1 - ss(f, 13080, 13110))] : inCold && f > 13940 ? [[COLD[0] + P0, COLD[1] + 1.6, COLD[2] + GLASS_Z], 0.16] : null; lens.aperture = foc ? foc[1] : 0; lens.focus = foc && foc[1] > 0.003 ? camera.position.distanceTo(v.set(...foc[0])) : 0;
    lens.ao = fly ? 1.6 : street || walk ? 0.6 : 0.3; lens.aoK = 0.85 * (1 - clamp01(cover)); lens.exposure = 1.06; lens.fade = 0; lens.bloom = 1; lens.vignette = 0.64; lens.saturation = 1.1;
    if (open) { lights.length = 0; isles.forEach((s, i) => lights.push({ p: s.lampPos, c: s.tint, k: i === 3 ? 0.5 : 1.5 * (i === 2 && fly ? 1 + call : 1) })); main.fires.filter((_, i) => i % 2 === 0).slice(0, 8).forEach((p) => lights.push({ p: new THREE.Vector3(...p), c: fireC, k: 0.7 })); sea.update(camera.position, tide, lights); }
  };
  return { scene, camera, lens, update, late: () => {}, set: { ...set, rooms, trio, twins, turns, swarm, dA, dB, net, street: sw, rigLights: [lA, lB, lC] as const, cloth, mist, needle, temp, diary6: diary, helm, fish, lab: (g: number) => p5.update(g) } };
}
