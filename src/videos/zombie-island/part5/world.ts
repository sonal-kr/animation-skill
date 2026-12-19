/**
 * Part 5 (10380 to 12820): day one, turn one.
 *   the map-room table, the badges leave, turn plate 1, DAY 1 → down into one model island → (clouds) → the real ferry dock: a thousand people walk off the boats
 *   → one man, a bandage under his sleeve, the dial round him: 50, 45 → up: the same mark over four docks
 *   → Juniper's council: bite checks (55, 63: no), a barricade (65, 80: no again)
 *   → out of the window to Ledger's tide gate: a hundred guards, double rations, a steel gate (60, 5: huge win) → the scoreboard arrives, WALL 50.
 * Time passes: gold morning on the dock, afternoon in the council, violet evening at the gate.
 */
import * as THREE from "three";
import { clamp01, inOut, lerp, pulse, rnd, sp, ss, wob, type Key } from "../../mars-air/three/anim";
import { col, halo, matte, paint, setGlow } from "../../mars-air/three/mats";
import { blendPose, type Pose } from "../../mars-air/three/robot";
import { text3 } from "../../mars-air/three/text3d";
import { W5 as W } from "../cues";
import { LANES, PAL } from "../palette";
import { createPart4, KEYS as KEYS4 } from "../part4/world";
import { glideCam } from "../three/cam";
import { courtY, deckY, Dock, forecourt, Guards, Mark, Proposal, QUAY } from "../three/dayone";
import { ROOM } from "../three/lamproom";
import { OddsDial } from "../three/oddsdial";
import { skyU } from "../three/sea";
import { GATE, outside } from "../three/steelwall";
import { cloudVeil, LAB } from "../three/table";
import { ISLE_X } from "../three/terrain";

type V3 = [number, number, number];
export const CUTS = [10452];
const JX = ISLE_X.juniper, LX = ISLE_X.ledger, Q: V3 = [JX + QUAY[0], QUAY[1], QUAY[2]];
const k = (f: number, p: V3, l: V3, fov: number): Key => ({ f, v: [...p, ...l, fov] });
const at = (o: V3) => (f: number, p: V3, l: V3, fov: number): Key => k(f, [p[0] + o[0], p[1] + o[1], p[2] + o[2]], [l[0] + o[0], l[1] + o[1], l[2] + o[2]], fov);
const lb = at(LAB), dk = at(Q), rm = at(ROOM), gt = (f: number, d: number, y: number, s: number, ld: number, ly: number, ls: number, fov: number): Key => k(f, outside(LX, d, y, s), outside(LX, ld, ly, ls), fov);
const LAST = KEYS4[KEYS4.length - 1];
/** the man's place on the quay, the dial in the council room */
const MAN: V3 = [6, 0, 0.9], RING: V3 = [-0.5, 2.42, 1.65];
export const KEYS: Key[] = [
  ...KEYS4.filter((q) => q.f >= 9684 && q.f < LAST.f), { f: 10384, v: LAST.v },
  lb(10412, [-0.5, 3.6, 8.4], [-1.2, 0.8, 1.4], 45),
  lb(10451, [-3.3, 1.5, 6.3], [-3.9, 0.15, 4.0], 42),
  // the ferry dock
  dk(10452, [-20, 40, 24], [22, 0, -2], 48),
  dk(10492, [-13, 15, 12], [25, -1, -1.5], 47),
  dk(10560, [-6.5, 5.4, 6.6], [24, -0.6, -0.8], 45),
  dk(10640, [-1.6, 2.5, 3.9], [19, 0.5, -0.2], 43),
  dk(10710, [1.0, 1.75, 2.3], [11, 1.05, 0.5], 41),
  dk(10768, [3.7, 1.5, 1.5], [6.0, 1.24, 0.95], 37),
  dk(10826, [4.5, 1.42, 1.5], [5.75, 1.21, 1.06], 35),
  dk(10930, [2.75, 1.42, 1.3], [6.0, 1.3, 0.8], 41),
  dk(11140, [2.5, 1.44, 1.35], [6.0, 1.31, 0.8], 41),
  // four docks
  dk(11174, [-6, 9, 9], [26, 2, -8], 43),
  k(11222, [-792, 112, 226], [-120, 0, -50], 49),
  k(11256, [-800, 116, 214], [-160, 4, -80], 49),
  k(11282, [-776, 103, 82], [-664, 66, -190], 48),
  // the council
  rm(11308, [-1.6, 7.4, 24], [0.6, 2.0, -4], 47),
  rm(11336, [-0.4, 3.5, 9.4], [0.05, 1.7, -0.6], 46),
  rm(11366, [-2.3, 2.9, 5.2], [0.1, 1.72, -0.2], 45),
  rm(11404, [-4.35, 2.7, 1.5], [-0.1, 1.85, 0.6], 45),
  rm(11446, [-3.75, 2.3, -1.6], [0.0, 1.8, 1.3], 44),
  rm(11500, [-2.8, 2.06, -2.5], [0.02, 1.96, 1.35], 45),
  rm(11694, [-2.6, 2.02, -2.35], [0.02, 1.95, 1.5], 45),
  rm(11752, [-1.15, 1.72, 0.9], [0.95, 1.18, 3.55], 39),
  rm(11872, [-0.95, 1.66, 1.1], [1.1, 1.16, 3.6], 38),
  rm(11936, [-2.75, 2.06, -2.4], [0.06, 1.96, 1.35], 45),
  rm(12156, [-2.6, 2.02, -2.25], [0.02, 1.95, 1.5], 45),
  // out of the window to Ledger
  rm(12190, [-1.3, 2.2, -2.2], [3.2, 2.0, -1.6], 44),
  rm(12212, [2.4, 2.6, -2.2], [14, 1.6, -2.8], 46),
  rm(12232, [8.6, 2.4, -2.0], [40, -6, -2], 47),
  k(12262, [-640, 44, -142], [-390, 4, -112], 47),
  gt(12300, 21, 10.5, -15, 7.4, 5.2, 1.0, 45),
  gt(12334, 10.8, 6.05, -3.7, 8.2, 5.35, 2.0, 43),
  gt(12402, 7.6, 5.75, -3.5, 6.8, 5.3, 2.0, 43),
  gt(12452, 13.5, 5.9, -4.2, 0.5, 7.4, 0.3, 46),
  gt(12540, 21, 6.0, -3.4, 0, 9.0, -0.4, 47),
  gt(12700, 20, 6.0, -2.8, 0, 9.0, -1.4, 47),
  gt(12760, 20.4, 5.9, -2.9, 0, 8.9, -2.6, 47),
  gt(12830, 19.4, 5.8, -2.6, 0, 8.8, -2.6, 47),
];

export function createPart5(env: THREE.Texture) {
  const p4 = createPart4(env), { scene, camera, lens, set } = p4, { table: T, isles, roads, main, sea, sky, sun, moon, hemi, face, rimL, room, folk, J, L, wall, wind, fog, lights, badges, d120 } = set, all = [...scene.children];
  const keep = new Set<THREE.Object3D>([sky, sea.mesh, main.root, ...isles.map((i) => i.root), ...roads.map((r) => r.root), sun, sun.target, moon, moon.target, hemi, face, rimL, room.root, J.root]);
  const veil = cloudVeil(); scene.add(veil); const dock = new Dock(JX), marks = LANES.map((id) => { const m = new Mark(); m.root.position.set(ISLE_X[id] + QUAY[0] + 6, QUAY[1], QUAY[2]); scene.add(m.root); return m; }); scene.add(dock.root);
  const navy = paint("#1A0E80", { roughness: 0.35 }), day1 = text3("DAY 1", 0.92, matte(PAL.sun, { emissive: col(PAL.sun, 0.5), roughness: 0.5 }), navy, 0.24); day1.castShadow = true; T.root.add(day1);
  const bite = new OddsDial([{ on: 10872, odds: 50, oddsAt: W.pc50, spin: 11006, land: W.n45, n: 45, off: 11146, color: PAL.yellow }]); bite.root.position.set(Q[0] + MAN[0] - 0.62, Q[1] + 1.26, Q[2] + MAN[2] + 0.1); bite.root.scale.setScalar(0.72); scene.add(bite.root);
  const vote = new OddsDial([{ on: 11420, odds: 55, oddsAt: W.pc55, spin: 11506, land: W.n63, n: 63, off: 11700, color: PAL.pink }, { on: 11930, odds: 65, oddsAt: 12020, spin: 12030, land: W.n80, n: 80, off: 12172, color: PAL.pink }]); vote.root.position.set(ROOM[0] + RING[0], ROOM[1] + RING[1], ROOM[2] + RING[2]); vote.root.scale.setScalar(0.88); scene.add(vote.root); const prop = new Proposal(); vote.root.add(prop.root);
  const vLight = new THREE.PointLight(PAL.green, 0, 7, 1.4); vLight.position.set(ROOM[0] + RING[0], ROOM[1] + 2.1, ROOM[2] + 1.9); scene.add(vLight);
  const steel = new OddsDial([{ on: 12560, odds: 60, oddsAt: W.pc60, spin: 12624, land: W.n5, n: 5, off: 12732, color: PAL.cyan }], 0.5), yaw = Math.atan2(GATE.out.x, GATE.out.z); steel.root.position.set(...outside(LX, 1.9, 10.3, 0)); steel.root.rotation.y = yaw; steel.root.scale.setScalar(4.9); const court = forecourt(LX, roads[1].wet); scene.add(court); scene.add(steel.root);
  const guards = new Guards(); scene.add(guards.root); const huge = text3("HUGE WIN", 1.7, matte(PAL.cyan, { emissive: col(PAL.cyan, 0.5), roughness: 0.45 }), navy, 0.5); huge.castShadow = true; huge.position.set(...outside(LX, 2.7, 9.7, 0)); huge.rotation.y = yaw; scene.add(huge);
  const dust = Array.from({ length: 26 }, () => { const s = halo("#B8C4FF", 1, 0); s.renderOrder = 8; scene.add(s); return s; }), gL = new THREE.SpotLight("#FFE2B8", 0, 34, 0.6, 0.9, 1.05); gL.position.set(...outside(LX, 15, 15, -7)); gL.target.position.set(...outside(LX, 5, 4.5, 1.2)); scene.add(gL, gL.target);

  const look = new THREE.Vector3(), v = new THREE.Vector3(), fireC = new THREE.Color("#FF6A10"), idle = (f: number, i: number): Pose => ({ spine: [0.012 * Math.sin(f / 34 + i), 0.02 * wob(f, i, 340), 0], head: [0.02 * wob(f, i + 5, 260), 0.05 * wob(f, i + 8, 380), 0], hips: [0, -0.004 * (1 + Math.sin(f / 34 + i)), 0] });
  const update = (f: number) => {
    const lab = f < CUTS[0], onDock = !lab && f < 11320, council = f >= 11262 && f < 12240, gate = f >= 12200; all.forEach((o) => (o.visible = lab || keep.has(o))); if (lab) p4.update(f);
    const c = glideCam(KEYS, f, CUTS), hand = lab || council ? 0.014 : f < 10740 ? 0.03 : f < 11150 ? 0.01 : 0.05; camera.position.set(c[0] + wob(f, 1, 260) * hand, c[1] + wob(f, 2, 310) * hand, c[2] + wob(f, 5, 290) * hand); look.set(c[3] + wob(f, 3, 280) * hand, c[4] + wob(f, 4, 330) * hand, c[5]);
    camera.position.y += Math.sin(f * 1.9) * (pulse(f, W.day + 4, 7) * 0.05 + [12446, 12458, 12476, 12490].reduce((s, h) => s + pulse(f, h, 6) * 0.05, 0) + pulse(f, 12752, 10) * 0.24); camera.up.set(0, 1, 0); camera.lookAt(look); camera.rotateZ(0.05 * inOut(f, 11168, 11240, 30) - 0.05 * inOut(f, 12206, 12290, 28)); camera.fov = c[6]; camera.near = lab || council || (onDock && f > 10690 && f < 11160) ? 0.08 : 0.4; camera.updateMatrixWorld(); wind.value = f;
    const vu = veil.material.uniforms; veil.visible = f > 10416 && f < 10510; vu.k.value = lab ? ss(f, 10420, 10449) : 1 - ss(f, 10455, 10500); vu.t.value = f; vu.z.value = lab ? lerp(0.6, 0.9, ss(f, 10420, 10452)) : lerp(0.9, 1.5, ss(f, 10452, 10500)); (vu.a.value as THREE.Color).set("#FF8AC0").lerp(new THREE.Color("#FFB26A"), ss(f, 10440, 10470)); (vu.b.value as THREE.Color).set("#3A18B0").lerp(new THREE.Color("#B050D0"), ss(f, 10440, 10470)); const cover = veil.visible ? (vu.k.value as number) : 0;
    day1.visible = lab && f > W.day - 8;
    if (lab) {
      badges.forEach((b, i) => { const a = Math.pow(clamp01((f - 10386 - i * 4) / 22), 2); b.g.position.y += 5.5 * a; b.ask.visible = b.ask.visible && f < 10390; b.g.visible = a < 0.95; }); d120.visible = f < 10394; d120.scale.setScalar(Math.max(0.001, 1 - ss(f, 10384, 10394))); T.turnsTo(8 - 7 * ss(f, 10384, 10410));
      const s = sp(f, W.day - 8, "HEAVY_SLAM"), q = pulse(f, W.day + 1, 6) * Math.sin((f - W.day) * 0.62); day1.position.set(-1.35, 1.32 + (1 - s) * 3.6, 2.5); day1.rotation.y = -0.1; day1.scale.set(1 + q * 0.08, 1 - q * 0.12, 1); lens.aoK = 0.85 * (1 - cover); [dock.root, guards.root, court, huge, bite.root, vote.root, steel.root, ...marks.map((m) => m.root), ...dust].forEach((o) => (o.visible = false)); vLight.intensity = gL.intensity = 0; return;
    }

    // ── time of day, tide, islands ──
    const night = f < 11320 ? 0.1 : lerp(lerp(0.1, 0.3, ss(f, 11320, 11480)), 0.56, ss(f, 11900, 12300)), ins = inOut(f, 11318, 12196, 26), tide = -0.4; skyU.night.value = night; skyU.time.value = f + 6000 + 2600 * ss(f, 11900, 12200); fog.color.copy(col("#5A10A0", 0.5 * (1 - 0.55 * night))); fog.density = lerp(0.00055, 0.0002, ins); scene.environmentIntensity = lerp(0.66, 0.42, night) * lerp(1, 0.8, ins);
    isles.forEach((s, i) => { s.update(f, { lamp: [0.5, 0.5, 0.5, 0.3][i] * (1 + 0.7 * ss(night, 0.3, 0.55)), lit: lerp(0.2, 0.84, ss(night, 0.2, 0.5)), spin: 2.2 + i * 1.7 + f * 0.013, tide, beam: i === 0 ? 1 - ins : 1, near: i === 0 ? ins : 0 }); s.root.visible = roads[i].root.visible = true; roads[i].update(f); }); main.update(f, 1, night); sky.material.uniforms.stars.value = 0.6 * ss(night, 0.34, 0.56);

    // ── the ferry dock ──
    dock.root.visible = onDock; folk.forEach((q) => (q.mesh.visible = onDock)); marks.forEach((m, i) => m.update(f, W.every - 6 + i * 9, 11292)); bite.update(f); bite.root.lookAt(camera.position);
    if (onDock) {
      folk.forEach((q, n) => { for (let i = 0; i < q.n; i++) {
        const id = i * 4 + n, u = (rnd(id * 1.9) * 62 + (f - 9480) * 0.0245 * (0.82 + 0.36 * rnd(id * 3.7))) % 62, x = 60 - u, side = (rnd(id * 5.3) - 0.5) * 2, wide = lerp(2.7, 6.2, clamp01((15 - x) / 10)); let z = side * wide; z += Math.sign(z - MAN[2] || 1) * 2.0 * clamp01((13 - x) / 5) * clamp01(1.6 - Math.abs(z - MAN[2]) * 0.6);
        q.put(i, Q[0] + x, Q[1] + deckY(x) + 0.04, Q[2] + z, -Math.PI / 2 + 0.08 * Math.sin(id + f / 60), 1, 0.12 * rnd(id), 0.02); if (x < -1.8 && f > 10560 && f < 11160) q.hide(i);
      } q.done(f); });
      dock.extras.forEach((m, i) => { const x = [9.5, 12.2, 10.6, 14.6, 8.4, 16.4][i] - (f - 10600) * 0.0185 * [1, 1.06, 0.95, 1.02, 0.9, 1][i], z = [-1.5, 2.9, -2.9, 0.3, 3.7, -1.7][i] + (i === 3 ? -1.9 * ss(f, 10640, 10760) : 0), ph = f * 0.115 + i * 1.7, sw = Math.sin(ph); m.root.visible = x > -2; m.root.position.set(x, deckY(x) + 0.05 + 0.02 * Math.abs(Math.cos(ph)), z); m.root.rotation.y = -Math.PI / 2; m.pose({ spine: [0.05, 0.06 * sw, 0], head: [0, 0.22 * wob(f, i, 240), 0], legL: 0.42 * sw, legR: -0.42 * sw, knL: 0.6 * Math.max(0, -sw), knR: 0.6 * Math.max(0, sw), shL: [-0.4 * sw, 0, 0.12], shR: [0.4 * sw, 0, -0.12], elL: 0.45, elR: 0.45 }); m.live(f); });
      // the man: he slows down, checks his sleeve, pulls it over the bandage, looks round
      const M = dock.man, shy = inOut(f, 10742, 10864, 16), hide = ss(f, 10866, 10890), walk = 1 - ss(f, 10660, 10722), ph = f * 0.11, sw = Math.sin(ph) * walk, peek = Math.sin(f / 19) * inOut(f, 10896, 11140, 20), armUp = ss(f, 10724, 10762) * (1 - 0.25 * hide), gone = 1 - clamp01((f - 10500) / 220); M.root.position.set(MAN[0] + 4.4 * gone * gone, 0.05, MAN[2]); M.root.rotation.y = -Math.PI / 2 - 0.12;
      M.pose({ spine: [0.05 + 0.02 * Math.sin(f / 26), 0.06 * sw - 0.1 * armUp, 0], head: [0.06 + 0.3 * shy, -0.2 * shy + 0.42 * peek + 0.3 * inOut(f, 10690, 10724, 10), 0], legL: 0.42 * sw, legR: -0.42 * sw, knL: 0.6 * Math.max(0, -sw), knR: 0.6 * Math.max(0, sw), shL: [lerp(-0.4 * sw + 0.05, 0.86, armUp), -0.5 * armUp, 0.12], elL: lerp(0.35, 1.22, armUp), shR: [lerp(0.4 * sw + 0.05, 0.74, armUp), 0.62 * armUp, -0.08], elR: lerp(0.35, 1.62 - 0.1 * inOut(f, 10744, 10766, 8) + 0.12 * ss(f, 10862, 10884), armUp) }); M.live(f); dock.update(f, { on: 1 - ss(f, 11150, 11190), show: ss(f, 10752, 10776), cuff: 1 - ss(f, 10744, 10768) + ss(f, 10862, 10886) });
    }

    // ── Juniper's council ──
    const near = f > 11180 && f < 12290, n1 = W.theySay + 4, n2 = W.noAgain - 10, first = f < 11900; room.root.visible = J.root.visible = near; room.folk.forEach((p) => (p.root.visible = near)); const vK = vote.update(f); vLight.intensity = 5 * vK; vLight.color.set((f >= W.n63 && f < 11720) || f >= W.n80 ? PAL.pink : PAL.green);
    if (near) {
      room.update(f, { power: 1, votes: [0, 0, 0, 0, 0, 0, 0], pull: 0, alarm: 0.2, tag: 0, diary: 0, written: [], night });
      const no = (i: number) => Math.max(ss(f, n1 + i * 7, n1 + i * 7 + 5) * (1 - ss(f, 11880, 11910)), ss(f, n2 + i * 3, n2 + i * 3 + 4)); room.votes.forEach((m, i) => { const q = no(i); if (q > 0.01) setGlow(m, PAL.pink, 0.1 + 4.2 * q); });
      prop.update(f, first ? 0 : 1, clamp01(sp(f, first ? 11430 : W.barricade - 24, "SNAPPY_POP")), first ? W.no - 2 : W.noAgain); vote.root.lookAt(ROOM[0] - 2.65, ROOM[1] + 2.05, ROOM[2] - 2.35);
      const id = idle(f, 0), ask = inOut(f, W.asks - 14, 11600, 22) + inOut(f, W.asks2 - 10, 12090, 20), low = inOut(f, W.no - 4, 11900, 24) + ss(f, W.noAgain, W.again + 14), present = inOut(f, W.bite - 6, 11480, 16) + inOut(f, W.barricade - 16, 12040, 14);
      let p = blendPose(id, { ...id, head: [0.04, 0.06, 0], shL: [0.85, 0, 0.32], elL: 0.95, wrL: [0, -1.2, 0], curlL: 0.1, shR: [0.85, 0, -0.32], elR: 0.95, wrR: [0, 1.2, 0], curlR: 0.1 }, clamp01(ask)); p = blendPose(p, { ...id, chest: [-0.04, 0, 0], shR: [1.5, 0.15, -0.16], elR: 0.5, curlR: 0.1, shL: [0.7, 0, 0.3], elL: 0.9, curlL: 0.1 }, clamp01(present)); p = blendPose(p, { ...id, spine: [0.1, 0, 0], head: [0.3, 0.05, 0], shL: [0.02, 0, 0.15], shR: [0.02, 0, -0.15] }, clamp01(low)); J.pose(p); J.power(1); J.live(f); J.root.position.set(ROOM[0], ROOM[1] + 0.18, ROOM[2] - 0.35); J.root.rotation.y = -0.1;
      room.folk.forEach((m, i) => { const r = clamp01(no(i)), hug = clamp01(inOut(f, W.nobody - 20 + i * 4, 11990, 18) + ss(f, n2 + i * 3, n2 + i * 3 + 14)), tug = i === 2 || i === 1 ? inOut(f, 11776 + (2 - i) * 14, 11866, 10) : 0, br = Math.sin(f / 28 + i * 1.3), shake = r * (1 - hug) * 0.14 * Math.sin((f - n1 - i * 7) * 0.34);
        m.pose({ sit: 1, spine: [0.04 + 0.015 * br - 0.05 * hug, 0, 0], head: [0.02 * br - 0.05 * hug + 0.22 * tug, shake + 0.06 * wob(f, i, 300), 0], shL: [lerp(lerp(0.55, 0.62, hug), 0.9, tug), -0.85 * hug * (1 - 0.35 * tug), 0.08], elL: lerp(lerp(0.8, 1.72, hug), 1.35, tug), shR: [lerp(lerp(0.55, 0.9, hug), 1.0, tug), 0.72 * hug * (1 - 0.2 * tug), -0.08], elR: lerp(lerp(0.8, 1.66, hug), 1.5 - 0.16 * Math.abs(Math.sin(f / 7)), tug) }); m.live(f); });
      face.position.set(ROOM[0] - 1.9, ROOM[1] + 2.5, ROOM[2] - 2.2); face.color.set("#FFE0D0"); rimL.color.set(PAL.azure); rimL.position.set(ROOM[0] + 1.6, ROOM[1] + 2.7, ROOM[2] - 1.6);
    }
    face.intensity = 3.4 * ins; rimL.intensity = 7 * ins;

    // ── Ledger's gate ──
    wall.root.visible = guards.root.visible = L.root.visible = gate; steel.update(f); huge.visible = f > W.aHuge + 14; gL.intensity = 70 * ss(f, 12240, 12310) * (1 - 0.3 * ss(f, 12440, 12500));
    court.visible = gate;
    if (gate) {
      wall.update(f, { up0: 99999, bend: 0, lantern: () => 0, people: () => 0, flood: (i) => (i < 2 ? clamp01(sp(f, 12500 + i * 8, "SNAPPY_POP")) * 0.75 : 0), rise: (p) => (p === 0 ? ss(f, W.build - 12, W.build + 4) : p === 6 ? Math.pow(clamp01((f - 12738) / 14), 2.2) : sp(f, W.steel - 8 + (p === 7 ? 14 : 0), "HEAVY_SLAM")) });
      guards.root.position.set(...outside(LX, 7.2, 0, 2.55)); guards.root.rotation.y = Math.atan2(-GATE.along.x, -GATE.along.z) - 0.1; guards.update(f, { y: (x) => courtY(7.2 - x) + 0.02, in0: 12238, first: 12322, second: W.double - 10, tag: W.hundred - 6, x2: W.double - 2, off: W.build - 6 });
      const lp = outside(LX, 5.4, courtY(5.4), -3.5), id = idle(f, 1), pay = inOut(f, 12290, 12420, 20), call = inOut(f, 12438, 12600, 20), win = ss(f, 12742, 12764); L.root.position.set(...lp); L.root.rotation.y = yaw + 0.5;
      let p = blendPose(id, { ...id, shR: [1.1, 0, -0.35], elR: 0.5, wrR: [0, 1.1, 0], curlR: 0.1, shL: [0.5, 0, 0.3], elL: 1.1, curlL: 0.3, head: [0, 0.3, 0] }, pay); p = blendPose(p, { ...id, shR: [2.3, 0, -0.5], elR: 0.3, pointR: true, curlR: 0.9, head: [-0.1, -0.2, 0] }, call); p = blendPose(p, { ...id, chest: [-0.08, 0, 0], shL: [0.75, 0, 0.6], elL: 0.7, wrL: [0, -1.1, 0], curlL: 0.1, shR: [0.75, 0, -0.6], elR: 0.7, wrR: [0, 1.1, 0], curlR: 0.1, head: [-0.05, 0, 0] }, win); L.pose(p); L.power(1); L.live(f);
      huge.scale.setScalar(Math.max(0.001, sp(f, W.aHuge + 14, "HEAVY_SLAM")));
    }
    dust.forEach((d, i) => { const a = i < 8 ? 12462 + (i % 2) * 14 : 12752, t = (f - a) / 52, s = i < 8 ? [5.9, -5.9][i % 2] + (rnd(i) - 0.5) * 4 : (rnd(i * 3) - 0.5) * 10; d.visible = t > 0 && t < 1; if (!d.visible) return; const e = 1 - (1 - t) ** 2, q = outside(LX, 0.8 + e * (1.5 + 3 * rnd(i * 7)), 0, s * (1 + 0.3 * e)); d.position.set(q[0], 4.3 + e * (0.5 + 1.6 * rnd(i * 5)), q[2]); d.scale.setScalar(1.4 + 4.2 * e); d.material.color.set("#8A94E8").multiplyScalar(0.42 * (1 - t)); });

    // ── light, lens, water ──
    const zone: [V3, number] = f < 10600 ? [[Q[0] + 14, 0, Q[2]], 34] : f < 11170 ? [[Q[0] + 8, Q[1], Q[2]], 13] : f < 11300 ? [[-500, 0, 0], 300] : f < 12210 ? [[ROOM[0], ROOM[1] + 1, ROOM[2]], 10] : f < 12290 ? [[-560, 10, -110], 190] : [outside(LX, 8, 2), 26], [tg, span] = zone, dd = span * 2.2 + 20; sun.target.position.set(...tg); sun.position.set(tg[0] - 0.4 * dd, tg[1] + 0.42 * dd, tg[2] - 0.8 * dd); const S = sun.shadow.camera; S.left = S.bottom = -span; S.right = S.top = span; S.near = 1; S.far = dd * 2 + span; S.updateProjectionMatrix(); sun.shadow.normalBias = span * 0.0011;
    sun.intensity = lerp(3.0, 1.5, night) * lerp(1, 0.2, ins); sun.color.copy(col("#FF9A50").lerp(col("#B060FF"), night * 0.8)); moon.target.position.copy(look); moon.position.copy(camera.position).add(v.set(-60, 110, 60)); moon.intensity = lerp(0.95, 0.22, ins); hemi.intensity = lerp(0.62, 0.28, ins);
    const foc: [V3, number] | null = f > 10700 && f < 11160 ? [[Q[0] + MAN[0] - 0.2, Q[1] + 1.25, Q[2] + MAN[2]], 0.34 * inOut(f, 10716, 11136, 28)] : f > 11720 && f < 11930 ? [[ROOM[0] + 1.3, ROOM[1] + 1.2, ROOM[2] + 3.6], 0.26 * inOut(f, 11730, 11890, 22)] : null; lens.aperture = foc ? foc[1] : 0; lens.focus = foc && foc[1] > 0.003 ? camera.position.distanceTo(v.set(...foc[0])) : 0;
    lens.ao = f > 11320 && f < 12205 ? 0.32 : onDock && f > 10600 && f < 11170 ? 0.5 : f > 12290 ? 0.8 : 2.2; lens.aoK = 0.85 * (1 - cover); lens.exposure = 1.06; lens.fade = 0; lens.bloom = 1; lens.vignette = 0.62; lens.saturation = 1.1;
    lights.length = 0; isles.forEach((s) => lights.push({ p: s.lampPos, c: s.tint, k: 0.8 + 0.7 * ss(night, 0.3, 0.55) })); main.fires.filter((_, i) => i % 2 === 0).slice(0, 8).forEach((p) => lights.push({ p: new THREE.Vector3(...p), c: fireC, k: 0.7 })); sea.update(camera.position, tide, lights);
  };
  return { scene, camera, lens, update, late: () => {}, set: { ...set, dock, guards, steelDial: steel, day1, court } };
}
