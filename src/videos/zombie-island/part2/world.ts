/**
 * Part 2 (2356 to 4906). The camera move of Part 1 goes on:
 *   out of Juniper's window, over the water → Ledger's square: the contract unrolls, fifty people in lines, the seal, the diary, price tags
 *   → Cinder's cliff: one rule in metal, privacy / votes / comfort break → frost closes over the lens
 *   → (frost) the freezer row, a hand print → (steel shutter) the strongest wall, its lights going out one by one → (dark) Juniper under a lamp it was told to leave dark
 *   → out through the open room, sunrise: the real carrier, a launch with rows of seats → behind the seat marked YOU, three islands to choose from.
 * Three set changes happen while something solid covers the whole picture (CUTS). All frames are global.
 */
import * as THREE from "three";
import { clamp01, inOut, lerp, pulse, rnd, sp, ss, wob, type Key } from "../../mars-air/three/anim";
import { makeCoin } from "../../mars-air/three/company";
import { glow, label, matte, col, mesh, paint, rbox, setGlow } from "../../mars-air/three/mats";
import { ShatterWord } from "../../mars-air/three/reactor";
import { blendPose, Robot, type Pose } from "../../mars-air/three/robot";
import { text3 } from "../../mars-air/three/text3d";
import { W1, W2 as W } from "../cues";
import { PAL } from "../palette";
import { createPart1, KEYS as KEYS1 } from "../part1/world";
import { cyl } from "../three/bag";
import { glideCam } from "../three/cam";
import { COLD, ColdStore, FrostVeil, Shutter } from "../three/coldstore";
import { Launch, RealCarrier } from "../three/farewell";
import { cape, ROOM } from "../three/lamproom";
import { DESK, LedgerSquare } from "../three/ledgerco";
import { skyU } from "../three/sea";
import { GATE, outside, SteelWall } from "../three/steelwall";
import { heightAt, ISLE_X, LOW, roadAt, roadY } from "../three/terrain";

type V3 = [number, number, number];
export const CUTS = [3556, 3784, 4118];
const LX = ISLE_X.ledger, CX = ISLE_X.cinder;
/** Cinder's stand on its cliff, the rule block behind, the launch on the sea */
const CP: V3 = [CX + 107, heightAt(107, -98), -98], RULE: V3 = [CX + 93, heightAt(93, -120), -121], BOAT: V3 = [-162, LOW, 700];
const k = (f: number, p: V3, l: V3, fov: number): Key => ({ f, v: [...p, ...l, fov] });
const at = (o: V3) => (f: number, p: V3, l: V3, fov: number): Key => k(f, [p[0] + o[0], p[1] + o[1], p[2] + o[2]], [l[0] + o[0], l[1] + o[1], l[2] + o[2]], fov);
const rm = at(ROOM), lg = at([LX, 7.07, DESK[2] - 1.45]), cn = at(CP), cd = at(COLD), bt = at(BOAT);
const gt = (f: number, d: number, y: number, s: number, ld: number, ly: number, ls: number, fov: number): Key => k(f, outside(LX, d, y, s), outside(LX, ld, ly, ls), fov);
const LAST = KEYS1[KEYS1.length - 1];

export const KEYS: Key[] = [
  ...KEYS1.filter((q) => q.f >= 2000), { f: LAST.f + 1, v: LAST.v },
  // out of the window, over the sea
  rm(2388, [1.5, 2.1, 2.6], [5.2, 2.0, -2.6], 43),
  rm(2408, [3.3, 2.5, 2.1], [11, 2.2, 0.2], 45),
  rm(2428, [6.6, 2.75, 0.5], [22, 1.4, 0], 47),
  k(2446, [-690, 70, -124], [-500, 46, -84], 47),
  k(2482, [-512, 50, -56], [-300, 15, -12], 46),
  // Ledger's square
  k(2520, [-346, 25, 30], [LX - 1, 13.5, -13], 46),
  k(2566, [LX - 11, 15, 25], [LX, 12.4, -14], 45),
  k(2690, [LX + 4.4, 10.9, 18.6], [LX, 12.6, -14], 43),
  k(2738, [LX + 2.2, 10.2, 11], [LX + 0.2, 11.8, -14], 42),
  lg(2806, [-0.62, 1.95, 4.3], [-0.6, 1.72, 0.4], 42),
  lg(2870, [-0.76, 1.86, 3.35], [-0.74, 1.7, 0.2], 41),
  lg(3012, [-0.72, 1.84, 3.15], [-0.72, 1.72, 0.2], 41),
  lg(3052, [-0.5, 2.5, 4.7], [-0.2, 3.0, -6], 44),
  k(3076, [LX + 4, 18, 2], [LX + 42, 19, -44], 46),
  // up and over to Cinder
  k(3098, [LX + 40, 46, 24], [CX, 40, -90], 47),
  k(3142, [CX - 150, 62, 0], [CX + 96, 38, -112], 46),
  cn(3186, [-12, 6.6, 17], [-6.5, 5.2, -14], 45),
  cn(3222, [-5.4, 2.6, 9.6], [-4.4, 4.6, -16], 46),
  cn(3400, [-4.6, 2.1, 8.4], [-4.5, 4.5, -16], 45),
  cn(3480, [-4.0, 2.0, 7.4], [-4.1, 3.8, -14], 44),
  cn(3520, [-1.4, 2.15, 3.4], [-0.1, 2.1, 0], 40),
  cn(3555, [-0.16, 2.16, 1.05], [0, 2.13, 0], 38),
  // frost → the freezer row
  cd(3556, [0, 1.62, -1.12], [0, 1.62, -2.2], 44),
  cd(3590, [0.02, 1.62, -0.75], [0, 1.61, -2.2], 44),
  cd(3660, [0.35, 1.66, 0.6], [0.02, 1.62, -2.2], 42),
  cd(3735, [1.5, 1.9, 4.1], [-0.1, 1.85, -2.2], 42),
  cd(3783, [1.8, 1.95, 4.9], [-0.15, 1.9, -2.2], 42),
  // shutter → the wall
  gt(3784, 5.5, 6.2, 0.4, 0, 6.0, 0, 46),
  gt(3830, 11, 7.2, 0.6, 0, 6.8, 0, 47),
  gt(3905, 25, 8.2, 3, 0, 7.6, 0, 48),
  gt(3976, 30, 8.4, 2.4, 0, 6.8, 0, 46),
  gt(4060, 27, 9.0, 1.0, 0, 6.2, 0, 44),
  gt(4117, 25, 9.4, 0, 0, 6.2, 0, 43),
  // dark → the unlit lighthouse, from the sea up and in through the north pane
  k(4118, [-714, 1.6, -262], [-722, 10, -180], 52),
  k(4152, [-717, 4.2, -247], [-722, 30, -150], 51),
  k(4190, [-720, 40, -190], [-722, 64, -130], 48),
  rm(4222, [0.05, 2.7, -17], [0, 2.4, 0], 46),
  rm(4256, [-0.35, 2.15, -7.4], [0.06, 2.35, 0], 44),
  rm(4292, [-1.05, 1.85, -3.75], [0.12, 2.28, -0.3], 42),
  rm(4372, [-1.12, 1.84, -3.3], [0.14, 2.3, -0.3], 41),
  // over its shoulder, out of the open side, to the sea at sunrise
  rm(4412, [-1.5, 2.5, 0.6], [0.2, 2.1, 9], 45),
  rm(4434, [-0.1, 3.2, 9.5], [1.5, 1.4, 30], 47),
  k(4478, [-560, 66, 250], [-200, 22, 800], 47),
  k(4524, [-236, 24, 576], [-150, 14, 960], 47),
  bt(4572, [-6.5, 6.4, -15.5], [0.5, 4.2, 14], 45),
  bt(4598, [0.4, 4.5, -12.2], [0.2, 2.6, 8], 45),
  bt(4621, [5.0, 4.2, -8.8], [-4.2, 2.3, 7], 45),
  bt(4644, [7.6, 4.3, -3.2], [-8, 2.4, 3], 46),
  bt(4667, [8.0, 4.4, 2.8], [-8, 3.4, -2], 47),
  bt(4689, [5.6, 4.1, 8.2], [-5, 6.5, -10], 49),
  bt(4713, [1.8, 3.6, 11.0], [-0.6, 12, -80], 50),
  bt(4752, [0.12, 3.25, 10.4], [0, 13.5, -90], 50),
  bt(4906, [0, 3.1, 9.3], [0, 13.5, -90], 49),
];

export function createPart2(env: THREE.Texture) {
  const p1 = createPart1(env), { scene, camera, lens, set } = p1, { isles, roads, main, sea, room, sky, sun, moon, hemi, face, rimL, fog, wind, J, giants, near, far, folk, lights } = set;

  // ── cast and sets ──
  const L = new Robot("ledger"), C = new Robot("cinder"); cape(L, wind); cape(C, wind); scene.add(L.root, C.root);
  const ls = new LedgerSquare(LX); scene.add(ls.root); const coin = makeCoin(0.085); scene.add(coin);
  const rule = new THREE.Group(), rm3 = matte(PAL.pink, { emissive: col(PAL.magenta, 0.5), roughness: 0.4 }), rs = paint("#3A0070", { roughness: 0.3 });
  const lines = ([["NO HUMAN", 2.5], ["MAY EVER", 2.5], ["BECOME", 2.5], ["A ZOMBIE", 2.9]] as const).map(([t, s]) => { const m = text3(t, s, rm3, rs, 0.3); m.castShadow = true; rule.add(m); return m; }); rule.position.set(...RULE); rule.rotation.y = 0.22; scene.add(rule);
  const negs = ["PRIVACY", "VOTES", "COMFORT"].map((t, i) => { const w = new ShatterWord(t, 0.82, "#E8ECFF", "#2A1A8C", 40 + i * 91); scene.add(w.mesh); return w; });
  const cKey = new THREE.SpotLight("#FFD8E8", 0, 40, 0.34, 0.9, 1.1), cRim = new THREE.PointLight(PAL.magenta, 0, 22, 1.2), cText = new THREE.PointLight(PAL.magenta, 0, 34, 1.1); cKey.position.set(CP[0] - 9, CP[1] + 12, CP[2] + 12); cKey.target.position.set(CP[0], CP[1] + 1.2, CP[2]); cRim.position.set(CP[0] + 1.8, CP[1] + 3.2, CP[2] - 2.6); cText.position.set(RULE[0] + 4, RULE[1] + 7, RULE[2] + 7); scene.add(cKey, cKey.target, cRim, cText);
  const cold = new ColdStore(); scene.add(cold.root); const veil = new FrostVeil(), shutter = new Shutter(); scene.add(veil.mesh, shutter.mesh);
  const wall = new SteelWall(LX); scene.add(wall.root);
  // what hangs from the dark lamp: a plate that says so, and the cord that would light it
  const dark = new THREE.Group(), brass = new THREE.MeshStandardMaterial({ color: "#E0A020", roughness: 0.3, metalness: 0.85 }), ink = glow(PAL.pink, 1.4); dark.position.set(ROOM[0], ROOM[1], ROOM[2]); scene.add(dark);
  const plate = new THREE.Group(); plate.add(mesh(rbox(1.5, 0.62, 0.05, 0.03), paint("#2A1290", { roughness: 0.4 })), mesh(rbox(1.56, 0.04, 0.07, 0.015), brass, [0, 0.31, 0]), mesh(rbox(1.56, 0.04, 0.07, 0.015), brass, [0, -0.31, 0])); for (const s of [1, -1]) { const a = label("LEAVE", 0.2, PAL.sun, 1.25, 900, 6), b = label("DARK", 0.24, PAL.pink, 1.7, 900, 10); a.position.set(0, 0.135, s * 0.035); b.position.set(0, -0.12, s * 0.035); if (s < 0) a.rotation.y = b.rotation.y = Math.PI; plate.add(a, b); } for (const s of [-1, 1]) plate.add(mesh(cyl(0.008, 0.008, 0.5, 6), brass, [s * 0.6, 0.56, 0])); plate.position.set(0, 2.86, -0.1); dark.add(plate);
  const cord = new THREE.Group(); cord.add(mesh(cyl(0.011, 0.011, 1.2, 8), brass, [0, 0.6, 0]), mesh(new THREE.SphereGeometry(0.05, 18, 12), ink)); cord.position.set(0.50, 2.27, -1.04); dark.add(cord);
  const ship = new RealCarrier(); ship.root.position.set(-110, LOW, 1120); ship.root.rotation.y = 0.16; scene.add(ship.root);
  const boat = new Launch(); boat.root.position.set(...BOAT); scene.add(boat.root);
  const ask = [label("PICK ONE", 1, "#FFFFFF", 1.7, 900, 10), label("WOULD YOU STAY?", 1, PAL.sun, 1.7, 900, 6)]; ask.forEach((a) => scene.add(a));

  const look = new THREE.Vector3(), v = new THREE.Vector3(), m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), e4 = new THREE.Euler(), one = new THREE.Vector3(1, 1, 1), fireC = new THREE.Color("#FF6A10");
  const idle = (f: number, i: number, a = 1): Pose => ({ spine: [0.012 * Math.sin(f / 34 + i) * a, 0.02 * wob(f, i, 340), 0], head: [0.02 * wob(f, i + 5, 260), 0.05 * wob(f, i + 8, 380), 0], hips: [0, -0.004 * (1 + Math.sin(f / 34 + i)), 0] });
  const late = () => sea.update(camera.position, LOW, lights);

  const update = (f: number) => {
    const inRoom = f < 2470, inCold = f >= CUTS[0] && f < CUTS[1], inWall = f >= CUTS[1] && f < CUTS[2], lampT = f >= CUTS[2] && f < 4470, town = f >= 2404 && f < 3116, cliff = f >= 3040 && f < CUTS[0], end = f >= 4400;
    if (inRoom) p1.update(f);

    // ── camera ──
    const c = glideCam(KEYS, f, CUTS), hand = inRoom && f < 2420 ? 0.012 : lerp(0.012, 0.05, f < 2800 ? ss(f, 2420, 2470) : f < 3060 ? 0.05 : inCold ? 0 : f < 3180 || (f > 4430 && f < 4540) ? 1 : 0.25);
    camera.position.set(c[0] + wob(f, 1, 260) * hand, c[1] + wob(f, 2, 310) * hand, c[2] + wob(f, 5, 290) * hand); look.set(c[3] + wob(f, 3, 280) * hand, c[4] + wob(f, 4, 330) * hand, c[5]);
    const hits = [3990, 4014, 4044], jolt = pulse(f, W.breaks + 2, 8) * 0.10 + (inWall ? [0, 1, 2, 3].reduce((s, i) => s + pulse(f, W.build + i * 13 + 6, 6) * 0.06, 0) + hits.reduce((s, h) => s + pulse(f, h, 8) * 0.2, 0) : 0);
    camera.position.y += Math.sin(f * 1.9) * jolt;
    camera.up.set(0, 1, 0); camera.lookAt(look); camera.rotateZ(-0.05 * inOut(f, 2404, 2450, 30) + 0.05 * inOut(f, 3080, 3130, 34) + 0.05 * inOut(f, 4440, 4490, 34) - 0.05 * inOut(f, 4630, 4670, 26)); camera.fov = c[6];
    camera.near = f < 2440 || inCold || (f > 3470 && f < CUTS[0]) || (f > 4200 && f < 4440) || f > 4540 ? 0.1 : 0.5; wind.value = f;

    // ── time of day ──
    const nightA = lerp(0.72, 0.62, ss(f, 2440, 2560)), nightB = inWall ? 0.86 : f >= CUTS[2] ? lerp(0.95, 0.02, ss(f, 4400, 4520)) : nightA, night = nightB, ins = f < 2470 ? 1 - ss(f, 2404, 2446) : f > 4200 && f < 4470 ? inOut(f, 4214, 4404, 26) : 0;
    skyU.night.value = night; skyU.time.value = f + 2600 + (f >= CUTS[2] ? 9000 : 0); fog.color.copy(col("#5A10A0", 0.5 * (1 - 0.55 * night))); fog.density = lerp(0.00055, 0.0002, ins);
    scene.environmentIntensity = inCold ? 0.5 : lerp(0.62, 0.42, night) * lerp(1, 0.8, ins) * (lampT ? lerp(0.75, 1, ss(f, 4400, 4470)) : 1);
    const outer = !inCold; sky.visible = sea.mesh.visible = main.root.visible = outer;

    // ── islands ──
    const day120 = f >= CUTS[1], lampOn = (i: number) => (inWall ? 0 : lampT && f < 4400 ? (i === 0 ? 0.16 * inOut(f, W.light - 2, W.lamp + 10, 8) * (0.7 + 0.3 * Math.sin(f * 1.7)) : 0) : day120 ? ss(f, 4690 + i * 16, 4730 + i * 16) : i === 3 ? 0.55 : 1);
    isles.forEach((s, i) => {
      s.update(f, { lamp: lampOn(i), lit: inWall ? 0.3 : lampT ? lerp(0.12, 0.84, ss(f, 4400, 4480)) : 0.84, spin: 2.2 + i * 1.7 + f * 0.013, tide: LOW, beam: i === 0 ? ss(f, 2446, 2500) : 1, near: i === 0 ? Math.max(1 - ss(f, 2416, 2470), f > 4100 && f < 4500 ? 1 : 0) : 0 });
      s.root.visible = outer && (inWall ? i === 1 : lampT && f < 4380 ? i === 0 : true); roads[i].root.visible = s.root.visible; roads[i].update(f);
    });
    main.update(f, day120 && f > 4400 ? 0.45 : 1, night);

    // ── Ledger's square ──
    ls.root.visible = town; folk.forEach((q) => (q.mesh.visible = town));
    if (town) {
      const un = clamp01(0.2 * ss(f, W.company - 26, W.company + 8) + 0.8 * ss(f, W.every + 10, W.contract2 - 24)), sl = clamp01(sp(f, W.breaks - 8, "HEAVY_SLAM")); ls.scroll.update(un, f > W.breaks - 8 ? sl : 0, pulse(f, W.breaks + 1, 7) * Math.sin((f - W.breaks) * 0.7)); ls.update(f, ss(f, 2420, 2500));
      const written = W.w.map((w) => clamp01(sp(f, w - 3, "SNAPPY_POP"))); ls.diary.update(clamp01(sp(f, W.writes - 4, "SNAPPY_POP")) * (1 - ss(f, 3056, 3078)), written); ls.diary.root.position.set(-1.36, DESK[1] + 1.82 + Math.sin(f / 46) * 0.012, DESK[2] - 0.62); ls.diary.root.rotation.set(0, 0.2 + Math.sin(f / 70) * 0.02, 0);
      const tagP: [V3, number][] = [[[0.98, DESK[1] + 1.5, DESK[2] + 0.42], 0.38], [[-4.4, 11.0, -19.4], 1.7], [[2.5, 8.6, -13.2], 0.7], [[4.9, 11.2, -19.0], 1.7], [[2.9, 25.9, -17.6], 2.2]];
      ls.tags.forEach((t, i) => { const s = sp(f, W.prices - 22 + i * 7, "SNAPPY_POP") * (1 - ss(f, 3100, 3112)); t.visible = s > 0.01; t.position.set(...tagP[i][0]); t.scale.setScalar(Math.max(0.001, s * tagP[i][1])); t.rotation.set(0, 0.06 * Math.sin(f / 18 + i), 0.1 * Math.sin(f / 15 + i * 2) * (1 - ss(f, 3060, 3110))); });
      folk.forEach((q, n) => { for (let i = 0; i < q.n; i++) {
        const id = i * 4 + n, [x, z] = ls.spots[id], got = clamp01(sp(f, W.survivor - 6 + (id % 25) * 2.4, "SNAPPY_POP")), yaw = Math.PI + (x > 0 ? 0.22 : -0.22) + (rnd(id * 4) - 0.5) * 0.25; q.put(i, LX + x, 7.07, z, yaw, 0, 0.62 * got, 0);
        e4.set(-0.5, yaw, 0, "YXZ"); q4.setFromEuler(e4); m4.compose(v.set(x + Math.sin(yaw) * 0.46, 8.18 + 0.02 * Math.sin(f * 0.05 + id), z + Math.cos(yaw) * 0.46), q4, one.clone().multiplyScalar(Math.max(0.001, got))); ls.papers.setMatrixAt(id, m4);
      } q.done(f); }); ls.papers.instanceMatrix.needsUpdate = true;
    }
    // Ledger: arms open like a host, stamps the seal, then the diary with a coin in its hand
    L.root.visible = coin.visible = town; if (town) {
      L.root.position.set(LX + 0.42, 7.07, DESK[2] - 1.45); const host = inOut(f, W.like - 10, W.every + 60, 26), slap = ss(f, W.never - 14, W.never + 6) * (1 - ss(f, W.breaks - 8, W.breaks)) , down = inOut(f, W.breaks - 6, W.breaks + 18, 6), wr = ss(f, W.contract2 + 16, W.writes + 20);
      let p = idle(f, 1); p = blendPose(p, { ...idle(f, 1), shL: [0.75, 0, 0.5], elL: 0.75, wrL: [0, -1.1, 0], curlL: 0.1, shR: [0.75, 0, -0.5], elR: 0.75, wrR: [0, 1.1, 0], curlR: 0.1 }, host); p = blendPose(p, { ...idle(f, 1), chest: [-0.08, 0, 0], shR: [2.7, 0, -0.2], elR: 0.5, curlR: 1 }, slap); p = blendPose(p, { spine: [0.2, 0, 0], chest: [0.12, 0, 0], head: [0.1, 0, 0], shR: [1.15, 0, -0.02], elR: 0.5, curlR: 1, shL: [0.4, 0, 0.2], elL: 0.9 }, down);
      const toss = (f - W.writes) / 54, arc = toss - Math.floor(toss), up = wr * Math.sin(Math.min(1, arc / 0.72) * Math.PI) * (arc < 0.72 ? 1 : 0); p = blendPose(p, { ...idle(f, 1), spine: [0.03, 0.06, 0], head: [0.06 + 0.02 * Math.sin(f / 40), -0.16 + 0.05 * Math.sin(f / 60) + 0.3 * inOut(f, W.w[4], 3040, 20), 0], shL: [0.95 - 0.1 * up, -0.2, 0.2], elL: 1.2 + 0.12 * (arc > 0.72 ? 1 : 0), wrL: [0, -1.4, 0], curlL: 0.22, shR: [1.0, 0.35, -0.1], elR: 1.0 + 0.04 * Math.sin(f / 6), pointR: true, curlR: 0.85 }, wr);
      L.pose(p); L.live(f, { talk: inOut(f, W.w[0], W.pricesEnd, 8) * (0.4 + 0.4 * Math.sin(f * 0.5)) }); L.power(1); L.root.rotation.y = -0.22 * wr; L.root.updateMatrixWorld(true); L.handL.getWorldPosition(v); coin.position.set(v.x, v.y + 0.1 + up * 0.46, v.z + 0.02); coin.rotation.set(f * 0.42 * (up > 0.01 ? 1 : 0) + Math.PI / 2, 0, 0.2); coin.scale.setScalar(Math.max(0.001, wr));
    }

    // ── Cinder's cliff ──
    C.root.visible = rule.visible = cliff; cKey.intensity = cliff ? 62 : 0; cRim.intensity = cliff ? 26 : 0;
    if (cliff) {
      const hitAt = [W.human - 14, W.may - 4, W.become - 3, W.zombie - 4], ys = [11.4, 8.2, 5.0, 1.5]; lines.forEach((m, i) => { const s = sp(f, hitAt[i] - 8, "HEAVY_SLAM"), q = pulse(f, hitAt[i] + 1, 6) * Math.sin((f - hitAt[i]) * 0.62); m.visible = f > hitAt[i] - 8; m.position.set(0, ys[i], (1 - s) * 22); m.scale.set(1 + q * 0.08, 1 - q * 0.12, 1); }); rm3.emissive.copy(col(PAL.magenta, 0.42 + 0.06 * Math.sin(f * 0.07) + 0.5 * inOut(f, W.negotiable, 3540, 16))); cText.intensity = 34 * ss(f, 3210, 3380);
      negs.forEach((w, i) => { const a = W.everything - 34 + i * 9, b = [W.else_ - 4, W.else_ + 18, W.negotiable - 2][i], s = sp(f, a, "SNAPPY_POP"); w.mesh.visible = f > a; const X = CP[0] + [-11.3, -6.7, -2.2][i], Z = CP[2] + [-6.0, -5.4, -6.6][i]; w.mesh.position.set(X, heightAt(X - CX, Z) + 0.1 + (1 - s) * -1.6, Z); w.mesh.rotation.y = 0.18 - i * 0.12; w.mesh.scale.setScalar(Math.max(0.001, s)); w.set(Math.max(0, (f - b) / 60), 0.6 * ss(f, b - 12, b) * (f < b ? 1 : 0)); if (f > a && f < b + 100) w.mesh.visible = true; });
      C.root.position.set(...CP); C.root.rotation.y = -0.42 + 0.5 * ss(f, 3486, 3524); const sweep = ss(f, W.else_ - 22, W.else_ - 2) * (1 - ss(f, W.negotiable + 6, W.negotiable + 30)), across = ss(f, W.else_ - 6, W.negotiable), still = idle(f, 2, 0.5);
      let p: Pose = { ...still, shL: [0.06, 0, 0.26], shR: [0.06, 0, -0.26], elL: 0.3, elR: 0.3, curlL: 0.85, curlR: 0.85, head: [0.05, 0.3 * (1 - ss(f, 3486, 3520)), 0] }; p = blendPose(p, { ...still, chest: [-0.06, 0, 0], shR: [1.35, 0, -0.1], elR: 0.25, pointR: true, curlR: 0.9, shL: [0.06, 0, 0.26], elL: 0.3, curlL: 0.85, head: [0, 0.35, 0] }, inOut(f, W.no - 12, W.zombie + 24, 18)); p = blendPose(p, { ...still, shR: [1.5, 0, -1.2 + 1.5 * across], elR: 0.16, curlR: 0.05, shL: [0.1, 0, 0.3], elL: 0.4, curlL: 0.9, spine: [0, -0.3 + 0.5 * across, 0], head: [0.04, 0.4 - 0.2 * across, 0] }, sweep);
      C.pose(p); C.live(f, { blink: false }); C.power(1, 1 + 0.7 * ss(f, 3500, 3545));
    } else { negs.forEach((w) => (w.mesh.visible = false)); cText.intensity = 0; }

    // ── frost → freezer ──
    veil.set(f < CUTS[0] ? ss(f, 3522, 3555) : f < 3640 ? 1 - ss(f, 3560, 3606) : 0); cold.root.visible = inCold;
    if (inCold) cold.update(f, ss(f, 3572, 3650), [0, 1, 2, 3, 4].map((i) => (i === 2 ? 1 : clamp01(sp(f, W.own - 4 + [10, 0, 0, 5, 16][i], "SNAPPY_POP")))), clamp01(sp(f, W.keep - 2, "SNAPPY_POP")));
    shutter.set(f < 3784 ? 1 - Math.pow(clamp01((f - 3766) / 15), 2.2) : f < 3788 ? 0 : -ss(f, 3788, 3816));

    // ── the strongest wall ──
    wall.root.visible = inWall; const deadOn = inWall || (lampT && f < 4400); [...near, ...far].forEach((q) => (q.mesh.visible = deadOn));
    if (inWall) {
      const outAt = (i: number) => W.still + 8 + ((i * 17) % 40) * 2.75, fOut = [4092, 4098, 4066, 4078, 4030, 4050], bend = [0.34, 0.66, 1].reduce((s, a, i) => (f >= hits[i] ? lerp(i ? [0.34, 0.66][i - 1] : 0, a, clamp01(sp(f, hits[i], "HEAVY_SLAM"))) : s), 0);
      const flick = (i: number, a: number) => (f < a ? 1 : f < a + 12 ? 0.5 + 0.5 * Math.sign(Math.sin((f - a) * 1.8 + i)) : 0);
      wall.update(f, { up0: W.build, bend, flood: (i) => clamp01(sp(f, (i < 2 ? 3700 : W.strongest) + i * 5, "SNAPPY_POP")) * flick(i, fOut[i]), lantern: (i) => clamp01(sp(f, W.any + ((i * 7) % 40) * 0.9, "SNAPPY_POP")) * flick(i, outAt(i)), people: (i) => clamp01(sp(f, W.any - 8 + ((i * 7) % 40) * 0.9, "SNAPPY_POP")) * (1 - ss(f, outAt(i) + 8, outAt(i) + 26)) });
      const face4 = Math.atan2(-GATE.out.x, -GATE.out.z), goF = f - 3784;
      near.forEach((q, n) => { for (let i = 0; i < q.n; i++) { const id = i * 3 + n, row = Math.floor(id / 8), d = 41 - 0.072 * goF * (0.8 + 0.4 * rnd(id)) + row * 1.5 + rnd(id * 3) * 0.9 - 13 * ss(f, 3900, 4060), dd = Math.max(1.6 + row * 0.62 + rnd(id * 2) * 0.5, d), s = ((id % 8) - 3.5) * 1.12 + (rnd(id * 7) - 0.5) * 0.7, [x, , z] = outside(LX, dd, 0, s), y = Math.max(heightAt(x - LX, z), roadY(0.035 + dd / 660), LOW - 0.9); q.put(i, x, y + 0.05, z, face4 + (rnd(id * 5) - 0.5) * 0.4, dd > 3 ? 1 : 0.35, 0.5 + 0.5 * rnd(id * 6.1), 0.1 + 0.12 * rnd(id)); } q.done(f * 1.5); });
      far.forEach((q, n) => { for (let i = 0; i < q.n; i++) { const id = i * 2 + n, road = id % 3 !== 0, d = road ? 46 + rnd(id * 1.3) * 130 - 0.03 * goF : 9 + rnd(id * 1.3) * 34, s = road ? (rnd(id * 2.1) - 0.5) * 8 : (rnd(id * 2.1) - 0.5) * 62, [a, , b] = outside(LX, d, 0, s), u = 0.035 + d / 660, rp = roadAt(u), x = road ? LX + rp.x + s * GATE.along.x : a, z = road ? rp.z + s * GATE.along.z : b, y = road ? roadY(u) + 0.1 : Math.max(heightAt(x - LX, z), LOW - 1.0); q.put(i, x, y, z, face4 + (rnd(id * 5) - 0.5) * 0.6, 0.8, 0.4 + 0.6 * rnd(id * 6.1), 0.08); } q.done(f); });
    }
    // ── the lamp it was told to leave dark: the sea below is full ──
    if (lampT && f < 4400) {
      const put = (q: (typeof near)[number], i: number, id: number, x: number, z: number) => { const t = (f - 4118) * 0.016 * (0.6 + 0.8 * rnd(id)); q.put(i, x, Math.max(heightAt(x - ISLE_X.juniper, z + t), LOW - 1.15), z + t, id % 4 === 0 ? Math.PI + (rnd(id * 5) - 0.5) * 0.9 : (rnd(id * 5) - 0.5) * 0.7, 0.9, 0.35 + 0.65 * rnd(id * 6.1), 0.1); };
      near.forEach((q, n) => { for (let i = 0; i < q.n; i++) { const id = i * 3 + n; put(q, i, id, -715 + (rnd(id * 1.7) - 0.5) * 34, -257 + Math.pow(rnd(id * 2.9), 1.2) * 44); } q.done(f * 1.4); });
      far.forEach((q, n) => { for (let i = 0; i < q.n; i++) { const id = i * 2 + n + 300; put(q, i, id, -740 + (rnd(id * 1.7) - 0.5) * 260, -192 - rnd(id * 2.9) * 92); } q.done(f); });
    }
    const inDark = f >= 4118 && f < 4470; dark.visible = inDark; room.root.visible = f < 2500 || inDark || f > 4470; if (f >= 2470) room.folk.forEach((p) => (p.root.visible = false));
    if (f >= 2470) room.update(f, { power: 0, votes: [0, 0, 0, 0, 0, 0, 0], pull: 0, alarm: 0, tag: 0, diary: 0, written: [], night: 1 });
    J.root.visible = f < 2500 || inDark;
    if (inDark) {
      const hov = ss(f, W.one3 + 40, W.light - 6) * (1 - ss(f, W.leave - 6, W.dark + 34)), near2 = 0.5 + 0.5 * Math.sin(f * 0.16) * 0.4; J.root.position.set(ROOM[0] + 0.05, ROOM[1] + 0.18, ROOM[2] - 0.5); J.root.rotation.y = Math.PI - 0.1; const up = idle(f, 0);
      let p = blendPose(up, { ...up, spine: [-0.06, 0, 0], head: [-0.36, 0.06, 0], neck: [-0.1, 0, 0], shR: [2.02 + 0.04 * near2, 0, -0.22], elR: 0.26 + 0.06 * Math.sin(f * 0.16), curlR: 0.16, shL: [0.35, -0.5, 0.12], elL: 1.35, curlL: 0.3 }, hov); p = blendPose(p, { ...up, spine: [0.08, 0, 0], head: [0.26, 0, 0], shR: [0.5, 0, -0.1], elR: 0.8 }, ss(f, W.leave, 4400) * 0.8); J.pose(p); J.live(f); J.power(0.62);
      plate.rotation.z = 0.035 * Math.sin(f * 0.045) + 0.1 * pulse(f, W.told, 22) * Math.sin((f - W.told) * 0.16); cord.rotation.set(0.04 * Math.sin(f * 0.06), 0, 0.05 * Math.sin(f * 0.052 + 1)); setGlow(ink, PAL.lime, 0.5 + 1.8 * inOut(f, W.light - 30, W.lamp + 20, 24));
    }

    // ── day 120: the carrier, the launch, three islands ──
    ship.root.visible = boat.root.visible = end; if (end) { ship.update(f); boat.update(f, (i) => clamp01(sp(f, W.everyone - 10 + i * 3.4, "SNAPPY_POP")), clamp01(sp(f, W.so + 4, "SNAPPY_POP"))); }
    giants.forEach((g, i) => { const z = W.pick - 12 + i * 12, K = ss(f, z, z + 14), s = [3.0, 2.0, 1.72][i]; g.root.scale.setScalar(s); if (f > 4640) g.root.rotation.y = Math.atan2(BOAT[0] - g.root.position.x, BOAT[2] - g.root.position.z) + 0.04 * Math.sin(f / 60 + i); g.update(f, f > 4640 ? K : 0, 1.06 * ss(f, z, z + 60)); });
    ask.forEach((a, i) => { const s = i === 0 ? sp(f, W.pick - 4, "HEAVY_SLAM") * (1 - ss(f, W.decide2 - 14, W.decide2)) : sp(f, W.decide2 + 4, "HEAVY_SLAM"); a.visible = f > 4600 && s > 0.01; a.position.set(BOAT[0], 405, -128); a.scale.setScalar(Math.max(0.001, s * (i ? 62 : 72))); a.lookAt(camera.position); });

    // ── light ──
    const zone: [V3, number] = f < 2440 ? [[ROOM[0], ROOM[1] + 1, ROOM[2]], 10] : f < 2500 ? [[LX, 10, 0], 235] : f < 3076 ? [[LX, 8, -4], 34] : f < 3150 ? [[CX, 10, 0], 235] : cliff ? [[CP[0] - 6, CP[1], CP[2] - 8], 24] : inWall ? [outside(LX, 12, 2), 46] : f < 4200 ? [[-722, 10, -190], 90] : f < 4440 ? [[ROOM[0], ROOM[1] + 1, ROOM[2]], 10] : f < 4530 ? [[-722, 20, 0], 260] : [[BOAT[0], 0, BOAT[2]], 15];
    const [tg, span] = zone, d = span * 2.2 + 20; sun.target.position.set(...tg); sun.position.set(tg[0] - 0.4 * d, tg[1] + 0.36 * d, tg[2] - 0.84 * d); const S = sun.shadow.camera; S.left = S.bottom = -span; S.right = S.top = span; S.near = 1; S.far = d * 2 + span; S.updateProjectionMatrix(); sun.shadow.normalBias = span * 0.0011;
    const dim = inCold ? 0 : inWall ? 0.35 : lampT ? lerp(0.5, 1, ss(f, 4400, 4470)) : 1; sun.intensity = lerp(3.0, 1.5, night) * lerp(1, 0.16, ins) * dim; sun.color.copy(col("#FF7A3A").lerp(col("#B060FF"), night * 0.7)); moon.target.position.copy(look); moon.position.copy(camera.position).add(v.set(-60, 110, 60)); moon.intensity = lerp(0.95, 0.22, ins) * (inCold ? 0.12 : inWall ? 0.5 : 1); hemi.intensity = lerp(0.62, 0.28, ins) * (inCold ? 0.3 : inWall ? 0.5 : 1);
    if (inDark) { face.position.set(ROOM[0] - 1.6, ROOM[1] + 2.0, ROOM[2] - 3.4); face.color.set("#7AA0FF"); face.intensity = 4.2; rimL.position.set(ROOM[0] + 1.4, ROOM[1] + 2.9, ROOM[2] + 1.5); rimL.color.set(PAL.pink); rimL.intensity = 7; } else if (f >= 2470) { face.intensity = 0; rimL.intensity = 0; }

    // ── lens ──
    const foc: [V3, number, number] | null = f < 2450 ? [[ROOM[0], ROOM[1] + 1.6, ROOM[2] - 0.3], 0.42 * (1 - ss(f, 2384, 2412)), 0.9] : f > 2760 && f < 3070 ? [[LX + 0.2, 8.8, DESK[2] - 1.2], 0.4 * inOut(f, 2770, 3010, 40), 0.96] : f > 3170 && f < CUTS[0] ? [[CP[0], CP[1] + 2, CP[2]], 0.2 * ss(f, 3486, 3515), 1] : inCold ? [[COLD[0], COLD[1] + 1.6, COLD[2] - 1.7], 0.25 * ss(f, 3610, 3660), 1] : f > 4236 && f < 4410 ? [[ROOM[0], ROOM[1] + 2, ROOM[2] - 0.6], 0.42 * inOut(f, 4240, 4372, 30), 1] : f > 4700 ? [[BOAT[0], BOAT[1] + 2, BOAT[2] + 4.6], 0.1 * ss(f, 4720, 4760), 1.15] : null;
    lens.aperture = foc ? foc[1] : 0; lens.focus = foc && foc[1] > 0.003 ? camera.position.distanceTo(v.set(...foc[0])) * foc[2] : 0;
    lens.ao = f < 2430 || (f > 4210 && f < 4436) || f > 4545 ? 0.32 : inCold ? 0.22 : f > 2510 && f < 3066 ? (f > 2760 ? 0.35 : 0.9) : cliff && f > 3180 ? 0.6 : inWall ? 0.9 : 2.4; { const cover = Math.max(veil.mesh.visible ? veil.mesh.material.uniforms.k.value : 0, shutter.mesh.visible ? 1 - Math.min(1, Math.abs(shutter.mesh.material.uniforms.y.value) * 1.2) : 0); lens.aoK = 0.85 * (1 - cover); } sky.material.uniforms.stars.value = f > 4210 && f < 4440 ? 0.3 : 1; lens.exposure = 1.06 + (inWall ? 0.08 : 0); lens.bloom = 1; lens.fade = Math.max(inWall ? ss(f, 4096, 4116) : 0, f >= CUTS[2] ? 1 - ss(f, 4119, 4138) : 0); lens.vignette = 0.62; lens.saturation = 1.1;

    // ── water lights ──
    lights.length = 0; isles.forEach((s, i) => lights.push({ p: s.lampPos, c: s.tint, k: lampOn(i) * 1.5 })); main.fires.filter((_, i) => i % 2 === 0).slice(0, 8).forEach((p) => lights.push({ p: v.clone().set(...p), c: fireC, k: (day120 && f > 4400 ? 0.35 : 0.8) }));
    late();
  };
  void W1;
  return { scene, camera, lens, update, late, set: { ...set, L, C, ls, cold, wall, ship, boat, veil, shutter } };
}
