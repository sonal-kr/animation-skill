/**
 * Part 21 (50610 to 52836): the end.
 *   Juniper's square → (cloud) the map table once more: the odds are written, four islands light up once each, the big die rolls
 *   → (dust) a wall builds itself round one gate: that was the easy part; four figures and one handle: that was the hard one; the gate opens a hand wide
 *   → (lime light) Cinder's island: a warm room, a ring of stone, a drone that never blinks → (cape) the seat with your name at Juniper's table: you press yes, and the lamp can still turn red
 *   → (wave) two lighthouses on one sea → (cold mist) the long gallery: thirteen doors lit, two dark; the last entry; the frost closes over the lens.
 */
import * as THREE from "three";
import { clamp01, lerp, pulse, rnd, sp, ss, type Key } from "../../mars-air/three/anim";
import { EXTRAS } from "../../mars-air/three/colonist";
import { Diary } from "../../mars-air/three/diary";
import { col, label, matte, paint, setGlow } from "../../mars-air/three/mats";
import { blendPose } from "../../mars-air/three/robot";
import { text3 } from "../../mars-air/three/text3d";
import { W21 as W } from "../cues";
import { LANES, PAL } from "../palette";
import { createPart20, KEYS as KEYS20 } from "../part20/world";
import { GATEWAY, OneGate, YourSeat } from "../three/finale";
import { islander, ROOM } from "../three/lamproom";
import { HALL, hallX } from "../three/lastnight";
import { bedOf, BED_Y, BED_Z, Drone, Rooms, type RoomSpec } from "../three/nightwatch";
import { idle, key as k, stride, type V3 } from "../three/stage";
import { LAB } from "../three/table";
import { ISLE_X, LH } from "../three/terrain";

export const CUTS = [50626, 51096, 51590, 51852, 52128, 52226];
const JX = ISLE_X.juniper, CX = ISLE_X.cinder, LAST = KEYS20[KEYS20.length - 1], COSY: V3 = [0, -25500, 0], at0 = (o: V3) => (f: number, p: V3, l: V3, fov: number) => k(f, [o[0] + p[0], o[1] + p[1], o[2] + p[2]], [o[0] + l[0], o[1] + l[1], o[2] + l[2]], fov), lb = at0(LAB), gw = at0(GATEWAY), co = at0(COSY), rm = at0(ROOM), wo = at0([0, 0, 0]), hl = at0(HALL);
export const KEYS: Key[] = [
  ...KEYS20.filter((q) => q.f >= 50424), { f: 50625, v: LAST.v },
  lb(50626, [2.8, 8.6, 10.8], [0.2, 0.1, 0], 47),
  lb(50760, [1.2, 5.4, 8.4], [0.0, 0.5, 0.0], 46),
  lb(50860, [-0.8, 6.6, 9.4], [0, 0.2, -0.2], 47),
  lb(50960, [-0.9, 5.6, 8.0], [0, 0.4, 0], 46),
  lb(51060, [-0.2, 3.1, 4.8], [0.0, 0.75, 0], 43),
  lb(51095, [-0.1, 2.9, 4.4], [0.0, 0.8, 0], 43),
  // one gate
  gw(51096, [-7.5, 4.6, 17.5], [0, 3.2, 0], 49),
  gw(51230, [-5.0, 3.8, 15.5], [0, 3.2, 0], 48),
  gw(51320, [-2.6, 2.8, 12.5], [0, 2.6, 0], 47),
  gw(51420, [-0.6, 2.2, 8.4], [0, 1.9, 0], 46),
  gw(51540, [0.0, 1.9, 5.6], [0, 1.65, 0], 45),
  gw(51589, [0.0, 2.0, 3.4], [0, 1.8, -1], 46),
  // safe and watched
  co(51590, [2.6, 2.6, 8.6], [0.2, 1.7, -1], 47),
  co(51740, [1.4, 1.9, 3.9], [0.3, 1.35, -1.6], 45),
  co(51851, [0.5, 1.95, 2.4], [-0.5, 1.7, -2.4], 45),
  // your seat
  rm(51852, [0.0, 1.62, 5.1], [0.0, 1.25, 1.6], 50),
  rm(51980, [0.0, 1.58, 4.95], [0.0, 1.12, 2.6], 49),
  rm(52127, [0.02, 1.56, 4.85], [0.0, 1.2, 3.1], 48),
  wo(52128, [-280, 26, 560], [-280, 44, 0], 64),
  wo(52225, [-280, 40, 600], [-280, 48, 0], 64),
  // the last entry
  hl(52226, [hallX(13), 1.9, 4.4], [hallX(10), 1.6, -2], 48),
  hl(52360, [hallX(9.4), 1.8, 4.6], [hallX(8.6), 1.6, -2], 48),
  hl(52480, [hallX(7.6), 1.75, 4.5], [hallX(7.5), 1.62, -2], 46),
  hl(52700, [hallX(7.2), 1.75, 4.9], [hallX(7.3), 1.62, -2], 46),
  hl(52836, [hallX(7.0), 2.2, 10.6], [hallX(7), 1.75, -2], 50),
];
const HERO = 1, who = (i: number): RoomSpec => (i === HERO ? { empty: true, right: true, wall: "#8A2A6A", quilt: [PAL.magenta, "#FFD0E8"], lump: 1.5, drapes: "#FDD43B" } : { kid: i === 2 });

export function createPart21(env: THREE.Texture) {
  const p20 = createPart20(env), { scene, camera, lens, set } = p20, { stage, J, C, L, mist, tideV, cloth, table: T, day1, isles, cont, gap, room, hall, veil: frost } = set, all = [...scene.children], keep = stage.keep(); [J, C, L].forEach((b) => keep.add(b.root)); const navy = paint("#1A0E80", { roughness: 0.35 });
  const one = new OneGate(); scene.add(one.root); const floor = new THREE.Mesh(new THREE.CircleGeometry(60, 64).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: "#2A1C98", roughness: 0.7 })); floor.position.set(GATEWAY[0], GATEWAY[1], GATEWAY[2]); floor.receiveShadow = true; scene.add(floor); const person = islander(EXTRAS[4], 450, "#1A8AFF", "#FDD43B", true); scene.add(person.root); const word = (t: string, size: number, c: string) => { const m = text3(t, size, matte(c, { emissive: col(c, 0.5), roughness: 0.5 }), navy, 0.24); m.castShadow = true; scene.add(m); return m; }, easy = word("EASY", 0.95, PAL.cyan), hard = word("WHO DECIDES?", 0.62, PAL.sun);
  const rooms = new Rooms(COSY, 3, 1, who); scene.add(rooms.root); const lawn = new THREE.Mesh(new THREE.CircleGeometry(70, 48).rotateX(-Math.PI / 2), matte("#1C1890")); lawn.position.set(COSY[0], COSY[1] - 0.16, COSY[2]); lawn.receiveShadow = true; scene.add(lawn); const sleeper = islander(EXTRAS[0], 455, "#FFE0F0", "#B0149A", false); scene.add(sleeper.root); const drone = new Drone(0.8, 1.0); scene.add(drone.root);
  const seat = new YourSeat(); seat.root.position.set(ROOM[0], ROOM[1] + 0.94, ROOM[2] + 3.62); scene.add(seat.root); const names = [label("CINDER", 26, PAL.pink, 1.5, 900, 4), label("JUNIPER", 26, PAL.lime, 1.5, 900, 4)]; names.forEach((n) => scene.add(n));
  const last = new Diary({ title: "CINDER · LAST ENTRY", day: "DAY 120", main: PAL.magenta, lite: PAL.pink, paper: [0.16, 0.0, 0.12], rows: [["Thirteen", "asleep", "in", "the", "cold."], ["Not", "dead.", "Not", "turned."], ["I", "am", "keeping", "my", "rule."], ["I", "do", "not", "know"], ["for", "how", "long."]], hot: ["Thirteen", "dead.", "turned.", "rule.", "long."], size: 0.1 }); scene.add(last.root);
  const mine = scene.children.filter((o) => !all.includes(o)), mk = mist.material.uniforms, HB = bedOf(HERO, who(HERO)), shut = (seed: number) => { const per = 170 + (seed % 5) * 23; return (((4 - seed * 67) % per) + per) % per; }, q0 = new THREE.Quaternion(), q1 = new THREE.Quaternion(), e0 = new THREE.Euler();

  const update = (f: number) => {
    const [c0, c1, c2, c3, c4, c5] = CUTS, sqr = f < c0, lab = f >= c0 && f < c1, gat = f >= c1 && f < c2, cos = f >= c2 && f < c3, you = f >= c3 && f < c4, two = f >= c4 && f < c5, end = f >= c5;
    if (sqr) p20.update(f); else { all.forEach((o) => (o.visible = keep.has(o))); if (lab) { set.lab(10417 + (f - c0) * 0.02); day1.visible = false; T.turnsTo(8); } } mine.forEach((o) => (o.visible = false)); isles[0].site.visible = isles[2].site.visible = lab; frost.set(0); if (!sqr) { J.root.visible = C.root.visible = L.root.visible = false; [J, C, L].forEach((b) => b.root.scale.setScalar(1)); }
    stage.cam(KEYS, f, CUTS, { hand: lab || you ? 0.013 : two ? 0.3 : 0.02, shake: lab ? pulse(f, 51042, 8) * 0.03 : gat ? pulse(f, 51300, 8) * 0.05 + pulse(f, 51556, 8) * 0.04 : 0, near: two ? 2 : 0.1 }); const px = camera.position;
    const mi = (a: number, c: number, b: number) => (f > a && f < b ? (f < c ? ss(f, a, c - 1) : 1 - ss(f, c + 3, b)) : 0), M: [number, string, string][] = [[mi(50610, c0, 50660), "#FFB070", "#5A1A8A"], [mi(51078, c1, 51130), "#8AA0FF", "#1A1270"], [mi(51574, c2, 51630), "#F4FFC0", "#B8E830"], [mi(52208, c5, 52262), "#9AE4FF", "#1448C8"]], tp = M.reduce((a, b) => (b[0] > a[0] ? b : a)); mist.visible = tp[0] > 0.004; mk.k.value = tp[0]; mk.t.value = f; mk.z.value = 0.9; (mk.a.value as THREE.Color).set(tp[1]); (mk.b.value as THREE.Color).set(tp[2]);
    let wv = -0.2; if (f > c4 - 20 && f < c4 + 28) wv = f < c4 ? lerp(-0.2, 1.25, ss(f, c4 - 18, c4 - 1)) : lerp(1.25, -0.2, ss(f, c4 + 1, c4 + 26)); tideV.set(wv, f, 0.7); const cur = f > c3 - 20 && f < c3 + 26 ? (f < c3 ? ss(f, c3 - 18, c3 - 2) : 1 - ss(f, c3 + 3, c3 + 25)) : 0; cloth.set(cur, f, false, "#0E8A5A", "#042A3A", "#A8FFB0"); const cover = Math.max(tp[0], clamp01(wv), cur); if (sqr) { lens.aoK = 0.85 * (1 - cover); return; }

    // ── the table, one last time ──
    if (lab) {
      const d = T.die, t = clamp01((f - 50966) / 76), e = 1 - Math.pow(1 - t, 2.4), r = 1.0 * (1 - e), ph = (1 - e) * 9.5, hop = t < 1 ? Math.abs(Math.sin(t * Math.PI * 3.2)) * 0.9 * Math.pow(1 - t, 1.6) : 0, fall = clamp01((f - 50952) / 16); d.root.visible = f > 50952; d.root.position.set(Math.sin(ph) * r, 0.6 + (1 - fall * fall) * 3.2 + hop, Math.cos(ph) * r * 0.8); q1.copy(d.face(50, new THREE.Vector3(0, 0.55, 0.83))); if (t < 1) { const z = Math.pow(1 - t, 1.5) * 9; q0.setFromEuler(e0.set(z * 1.3, z * 2.1, z * 0.7)); q1.multiply(q0); } else { q0.setFromEuler(e0.set(0, (f - 51042) * 0.012, 0)); q1.multiply(q0); } d.orient(q1); d.light("#FFFFFF", 0.2);
      LANES.forEach((_, i) => { const w = T.walls[i], g = ss(f, W.each + i * 14, W.each + 16 + i * 14) * (1 - ss(f, 50950, 50976)); w.visible = g > 0.01; w.material.uniforms.k.value = 1.1 * g; w.material.uniforms.u.value = g; }); lens.aoK = 0.85 * (1 - cover); lens.aperture = 0; lens.focus = 0; lens.fade = 0; return;
    }

    // ── one gate ──
    if (gat) {
      stage.world(f, { open: false, night: 0.78, tide: 0, sky: true, stars: 0.6, time: 150000 }); one.root.visible = floor.visible = true; const build = clamp01((f - 51196) / 106), want = ss(f, W.who - 30, W.decide), open = 0.42 * ss(f, W.open - 2, W.gate + 24); one.update(f, build, want, 0.5 * ss(f, 51480, 51524) + 0.05 * Math.sin(f * 0.09) * want, open);
      const ek = clamp01(sp(f, W.easy - 4, "HEAVY_SLAM")) * (1 - ss(f, 51344, 51360)), hk = clamp01(sp(f, W.who - 2, "SNAPPY_POP")) * (1 - ss(f, 51540, 51556)); easy.visible = ek > 0.01; easy.position.set(GATEWAY[0], GATEWAY[1] + 8.2, GATEWAY[2] + 0.8); easy.scale.setScalar(Math.max(0.001, ek)); hard.visible = hk > 0.01; hard.position.set(GATEWAY[0], GATEWAY[1] + 3.62, GATEWAY[2] + 0.9); hard.scale.setScalar(Math.max(0.001, hk) * 0.72);
      const come = ss(f, 51330, 51410), back = ss(f, W.open - 4, W.gate + 10), S: [THREE.Object3D, number, number, number][] = [[J.root, -1.75, 1.7, 0.95], [C.root, 1.75, 1.7, -0.95], [L.root, -2.9, 2.3, 0.9], [person.root, 2.85, 2.3, -0.9]]; S.forEach(([o, x, z, yw]) => { o.visible = f > 51318; o.position.set(GATEWAY[0] + x * (1 + 1.1 * (1 - come)) + Math.sign(x) * 0.9 * back, GATEWAY[1] + 0.02, GATEWAY[2] + z + 5 * (1 - come) + 0.7 * back); o.rotation.set(0, Math.PI + (x < 0 ? -1 : 1) * 1.15 * come * (Math.abs(yw) / 0.95) * 0.9, 0); });
      const reach = ss(f, 51396, 51440) * (1 - back), tr = 0.03 * Math.sin(f * 0.35), walk = come > 0.01 && come < 0.99; ([[J, "R"], [C, "L"], [L, "R"]] as const).forEach(([b, side], i) => { const id = idle(f, i), base = walk ? stride(f * 0.28 + i) : id, arm = side === "R" ? { shR: [1.25 + tr, 0.1, -0.05] as V3, elR: 0.35, curlR: 0.2 } : { shL: [1.25 - tr, -0.1, 0.05] as V3, elL: 0.35, curlL: 0.2 }; b.pose(blendPose(base, { ...id, ...arm, head: [0.06, 0, 0] }, reach)); b.power(1); b.live(f, i === 1 ? { blink: false } : {}); }); person.pose({ spine: [0.06, 0, 0], head: [0.02, 0.1 * Math.sin(f * 0.04), 0], shL: [lerp(0.2, 1.3 + tr, reach), -0.1 * reach, 0.1], elL: lerp(0.4, 0.3, reach), shR: [0.2, 0, -0.1], elR: 0.4, legL: walk ? 0.45 * Math.sin(f * 0.28) : 0, legR: walk ? -0.45 * Math.sin(f * 0.28) : 0, knL: walk ? 0.4 * Math.max(0, Math.cos(f * 0.28)) : 0, knR: walk ? 0.4 * Math.max(0, -Math.cos(f * 0.28)) : 0 }); person.live(f);
      stage.key([GATEWAY[0], GATEWAY[1] + 2.5, GATEWAY[2]], 14, 1.1, "#FFE0C8", { open: false, dir: [-0.5, 0.75, 0.75], moon: 0.3, hemi: 0.46, env: 0.45 }); stage.rig([[GATEWAY[0] - 6, GATEWAY[1] + 4, GATEWAY[2] + 4], 16, PAL.azure], [[GATEWAY[0] + 6, GATEWAY[1] + 4, GATEWAY[2] + 4], 16, PAL.pink], [[GATEWAY[0], GATEWAY[1] + 8, GATEWAY[2] + 9], [GATEWAY[0], GATEWAY[1] + 1.6, GATEWAY[2]], 34 * want + 14, "#FFF0DC"]); stage.film({ ao: 0.6, cover, exposure: 1.06 + 0.2 * open }); return;
    }

    // ── safe, and watched ──
    if (cos) {
      stage.world(f, { open: false, night: 0.9, tide: 0, sky: true, stars: 0.8, time: 152000 }); rooms.root.visible = lawn.visible = true; rooms.update(f, 0); for (let i = 0; i < 3; i++) rooms.scan.value[i] = i === HERO ? 0.5 + 0.5 * Math.sin(f * 0.04) * ss(f, W.watched - 30, W.watched) : -1; const o = rooms.origin(HERO), hx = COSY[0] + o[0] + HB.x, watch = ss(f, W.safe + 6, W.watched); sleeper.root.visible = true; sleeper.root.position.set(hx + 0.5, COSY[1] + BED_Y - 0.42, COSY[2] + BED_Z); sleeper.root.rotation.set(0, -Math.PI / 2, 0); sleeper.pose({ sit: 1, knL: -1.46, knR: -1.46, spine: [-0.42, 0.05, 0], head: [0.14 + 0.02 * Math.sin(f * 0.05), 0.1, 0.22], shL: [0.75, -0.4, 0.1], elL: 1.2, shR: [0.7, 0.35, -0.1], elR: 1.1 }); sleeper.live(shut(455)); drone.root.visible = true; drone.root.position.set(hx - 0.55, COSY[1] + lerp(3.6, 1.98, watch) + 0.04 * Math.sin(f * 0.08), COSY[2] + BED_Z + 0.45); drone.root.rotation.set(0.12, 0.9, 0.04 * Math.sin(f * 0.07)); drone.update(f, watch, 0);
      stage.key([COSY[0], COSY[1] + 1.6, COSY[2] - 1], 9, 0.4, "#FFC8D8", { open: false, hemi: 0.3, env: 0.36 }); stage.rig([[hx + 1.5, COSY[1] + 1.1, COSY[2] + BED_Z + 0.5], 3.2, "#FFC880"], [[hx - 0.4, COSY[1] + 1.8, COSY[2] + BED_Z + 0.8], 3 * watch, PAL.magenta], [[COSY[0] + 3, COSY[1] + 5, COSY[2] + 7], [COSY[0], COSY[1] + 1.4, COSY[2] - 1.4], 13, "#FFE8E0"]); stage.film({ ao: 0.35, cover, focus: f > 51700 ? [hx + 0.3, COSY[1] + 1.2, COSY[2] + BED_Z] : null, blur: 0.08, vignette: 0.7 }); return;
    }

    // ── your seat ──
    if (you) {
      stage.world(f, { open: true, night: 0.5, tide: -0.6, lit: 0.5, show: (i) => i < 2, lamps: [0.9, 0.2, 0, 0], beam: 0.8, stars: 0.2, time: 154000, glint: [1, 0.2, 0, 0] }); isles[0].update(f, { lamp: 0.9, lit: 0.5, spin: 1.2 + (f - c3) * 0.004, tide: -0.6, beam: 0.8, near: 1 }); cont.root.visible = true; cont.update(f, { built: cont.total, br: 99, cleared: true }); const press = ss(f, W.get - 6, W.get + 4), lit = clamp01(sp(f, W.vote - 2, "SNAPPY_POP")), wrong = f > W.wrong - 10 ? 1 : 0; room.root.visible = true; room.update(f, { power: 0.85, votes: [0, 1, 2, 3, 4, 5, 6].map((i) => (i === 3 ? 0 : lit)), pull: 0, alarm: 0.1, tag: 0, diary: 0, written: [], night: 0.3 }); if (wrong) room.votes.forEach((m, i) => { if (i !== 3) setGlow(m, PAL.pink, 3); }); room.folk.forEach((p, i) => { p.root.visible = i !== 3; p.pose({ sit: 1, spine: [0.05 + 0.02 * Math.sin(f / 22 + i), 0, 0], head: [0.02 + 0.2 * wrong, (i < 3 ? 0.5 : -0.5) * ss(f, 51900, 51940), 0], shL: [0.75, 0, 0.08], elL: 0.85, shR: [lerp(0.75, 2.9, lit * (1 - wrong)), 0, lerp(-0.08, 0.2, lit * (1 - wrong))], elR: lerp(0.85, 0.15, lit * (1 - wrong)) }); p.live(f + i * 20); }); room.lever.visible = false;
      seat.root.visible = true; seat.update(f, press, lit * (wrong ? 0.7 + 0.3 * Math.sin(f * 0.5) : 1), wrong); const id = idle(f, 0); J.root.visible = true; J.root.position.set(ROOM[0], ROOM[1] + 0.19, ROOM[2] - 0.35); J.root.rotation.set(0, 0, 0); J.pose(blendPose(id, { ...id, shR: [0.95, 0, -0.3], elR: 0.6, curlR: 0.1, head: [0.04, 0, 0.03] }, ss(f, 51880, 51910) * (1 - 0.8 * wrong))); J.power(1); J.live(f);
      stage.key([ROOM[0], ROOM[1] + 1, ROOM[2] + 1], 9, 0.9, "#FFC8A0", { dir: [-0.55, 0.5, 0.5], moon: 0.3, hemi: 0.42, env: 0.45 }); stage.rig([[ROOM[0] + 0.7, ROOM[1] + 2.2, ROOM[2] + 4.2], 1.8, "#FFF0DC"], [[ROOM[0], ROOM[1] + 3.6, ROOM[2] + 0.8], 5, PAL.green], null); stage.film({ ao: 0.4, cover, focus: f > 51960 ? [ROOM[0], ROOM[1] + 1.1, ROOM[2] + 3.6] : null, blur: 0.12 }); return;
    }
    room.lever.visible = true;

    // ── two lighthouses ──
    if (two) {
      stage.world(f, { open: true, night: 0.82, tide: -0.6, lit: 0.8, show: () => true, lamps: [1.2, 0.02, 1.2, 0.02], beam: 1.6, stars: 0.8, time: 156000, glint: [2, 0, 2, 0] }); cont.root.visible = true; cont.update(f, { built: cont.total, br: 99, cleared: true }); gap.root.visible = true; gap.final(f, -0.6, px); names.forEach((n, i) => { const q = clamp01(sp(f, W.tell - 6 + i * 10, "SNAPPY_POP")); n.visible = q > 0.01; n.scale.setScalar(Math.max(0.001, q)); n.position.set((i ? JX : CX) + (i ? 120 : 20), 138, LH.z); n.lookAt(px); }); stage.key([-280, 0, 100], 200, 0.7, "#8A9CFF", { dir: [-0.3, 0.6, 0.6], moon: 0.7, hemi: 0.42 }); stage.rig(null, null, null); stage.film({ ao: 0.7, cover }); return;
    }

    // ── the last entry ──
    if (end) {
      stage.world(f, { open: false, night: 0.8, tide: 0 }); hall.root.visible = true; hall.update(f, { who: (i) => (i === 0 || i === 3 ? 0 : 1), frozen: (i) => (i === 0 || i === 3 ? 0 : 1), shut: (i) => (i === 0 || i === 3 ? 0 : 1), dead: (i) => i === 0 || i === 3, light: 0.85 - 0.3 * ss(f, 52700, 52836), bite: () => 0 }); const u = ss(f, 52236, 52452), x = lerp(hallX(11.6), hallX(6.55), u), go = u > 0.01 && u < 0.985, id = idle(f, 2), turn = ss(f, 52440, 52476), talk = (f > W.w[0] && f < W.wEnd ? 1 : 0); C.root.visible = true; C.root.position.set(HALL[0] + x, HALL[1] + 0.02, HALL[2] + 0.2); C.root.rotation.set(0, lerp(-Math.PI / 2, 0.3, turn), 0); C.pose(go ? { ...stride(f * 0.17, 0.75), head: [0.1, -0.5, 0] } : { ...id, head: [0.22 - 0.16 * ss(f, 52630, 52660), 0.08 * Math.sin(f / 60), 0.02], shL: [0.6 * turn, 0, 0.16], elL: 0.4 + 0.75 * turn, wrL: [0, -1.2 * turn, 0], curlL: 0.35, shR: [0.12, 0, -0.16], elR: 0.35 }); C.power(1 - 0.2 * ss(f, 52740, 52836)); C.live(f, { blink: false, talk: talk * (0.4 + 0.4 * Math.sin(f * 0.5)) });
      last.update(clamp01(sp(f, 52350, "SNAPPY_POP")), W.w.map((a) => clamp01(sp(f, a - 3, "SNAPPY_POP")))); last.root.position.set(HALL[0] + hallX(8.25), HALL[1] + 1.72 + 0.012 * Math.sin(f / 46), HALL[2] + 0.1); last.root.rotation.set(0, -0.12, 0); last.root.scale.setScalar(1.35); frost.set(0.9 * Math.pow(ss(f, 52690, 52836), 1.6));
      stage.key([HALL[0] + 1, HALL[1] + 1, HALL[2]], 12, 0, "#9AA8FF", { open: false, hemi: 0.3, env: 0.5 }); stage.rig([[HALL[0] + x + 0.7, HALL[1] + 2.9, HALL[2] + 2], 6, PAL.pink], [[HALL[0] + hallX(7.5), HALL[1] + 2.6, HALL[2] + 5.4], 7 * ss(f, 52660, 52760), "#FF9A40"], [[HALL[0] + hallX(8), HALL[1] + 4.2, HALL[2] + 5], [HALL[0] + hallX(8), HALL[1] + 1.3, HALL[2] - 1.6], 16, "#E0ECFF"]); stage.film({ ao: 0.3, cover, fade: ss(f, 52816, 52836) });
    }
  };
  return { scene, camera, lens, update, late: () => {}, set };
}
