/**
 * Part 14 (33724 to 35880): what the contract did not mention, and who decides who is outside.
 *   The dark fish factory → (mist) the empty quay: 188 cards clocked in, none clocked out, Ledger's diary
 *   → (a wave) Cinder's beach behind an electric fence: whoever comes out of the sea is thrown back; a section fails, six lights go out, three stay with a bite → (frost) five pods, five people
 *   → (cloud) election night on the humans' island: votes fly into a glass-blue box and the winner climbs out of it; one promise, and the square steps back from one person with a fever
 *   → (cloud) the table, DAY 61 → (cape) bedrooms with a drone over every bed, a man who cannot sleep → (his blanket) four engineers, one cable: 25, and 7; the dark climbs up the tower and takes the lamp.
 */
import * as THREE from "three";
import { clamp01, lerp, pulse, rnd, sp, ss, type Key } from "../../mars-air/three/anim";
import { EXTRAS } from "../../mars-air/three/colonist";
import { Diary } from "../../mars-air/three/diary";
import { col, glow, halo, matte, mesh, paint, setGlow } from "../../mars-air/three/mats";
import { blendPose } from "../../mars-air/three/robot";
import { text3 } from "../../mars-air/three/text3d";
import { W14 as W } from "../cues";
import { PAL } from "../palette";
import { createPart13, fellGate, KEYS as KEYS13 } from "../part13/world";
import { BeachFence, Election, PowerCable, TimeCards } from "../three/blackout";
import { COLD, GLASS_Z, podX, POD_Z } from "../three/coldstore";
import { Crowd, DEAD_COATS, LIVE_COATS } from "../three/figures";
import { islander } from "../three/lamproom";
import { bedOf, BED_Y, BED_Z, Drone, Rooms, RoomDrones, type RoomSpec } from "../three/nightwatch";
import { OddsDial } from "../three/oddsdial";
import { Turning } from "../three/paused";
import { idle, key as k, type V3 } from "../three/stage";
import { LAB } from "../three/table";
import { heightAt, ISLE_X, LH } from "../three/terrain";

export const CUTS = [33736, 34046, 34374, 34578, 35054, 35134, 35354];
const LX = ISLE_X.ledger, CX = ISLE_X.cinder, HX = ISLE_X.humans, LAST = KEYS13[KEYS13.length - 1], NIGHT: V3 = [0, -12500, 0], SQ: V3 = [HX, 7.05, -9];
const CAN: V3 = [LX + 74, 2.8, 158], CYAW = -0.42, lw = (x: number, y: number, z: number): V3 => [CAN[0] + x * Math.cos(CYAW) + z * Math.sin(CYAW), CAN[1] + y, CAN[2] - x * Math.sin(CYAW) + z * Math.cos(CYAW)];
let _e: number | undefined; const edge = () => { if (_e === undefined) { _e = -150; while (heightAt(8, _e) > -0.6) _e -= 0.25; } return _e; };
/** Cinder's North Sands: x across, y above sand or water, d inland from the water's edge */
export const ns = (x: number, y: number, d: number): V3 => { const z = edge() + d; return [CX + 8 + x, Math.max(heightAt(8 + x, z), -0.6) + y, z]; };
const PA = 0.42, PO: V3 = [CX + LH.x + Math.sin(PA) * 12.9, LH.ground, LH.z + Math.cos(PA) * 12.9];
/** at the foot of Cinder's lighthouse, +z away from the tower */
export const pc = (x: number, y: number, z: number): V3 => [PO[0] + x * Math.cos(PA) + z * Math.sin(PA), PO[1] + y, PO[2] - x * Math.sin(PA) + z * Math.cos(PA)];
const mk2 = (g: (x: number, y: number, z: number) => V3) => (f: number, p: V3, l: V3, fov: number) => k(f, g(...p), g(...l), fov), at0 = (o: V3) => (x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const qk = mk2(lw), bk = mk2(ns), ck = mk2(at0(COLD)), ek = mk2(at0(SQ)), lb = mk2(at0(LAB)), rk = mk2(at0(NIGHT)), tk = mk2(pc);
export const KEYS: Key[] = [
  ...KEYS13.filter((q) => q.f >= 33560), { f: 33735, v: LAST.v },
  qk(33736, [14.0, 2.3, 24], [15.4, 2.0, 9], 47),
  qk(33800, [16.2, 2.35, 24.0], [17.0, 2.1, 9], 46),
  qk(34045, [16.9, 2.25, 22.6], [17.1, 2.05, 9], 45),
  // the fence
  bk(34046, [-15, 1.9, 8.4], [1, 1.3, -1.6], 48),
  bk(34160, [-9.4, 1.8, 7.4], [3.4, 1.4, -1.6], 47),
  bk(34262, [-6.4, 2.2, 9.2], [2.6, 1.4, 0.6], 47),
  bk(34330, [-5.2, 2.5, 10.4], [2.0, 1.4, 2.2], 46),
  bk(34373, [-4.6, 2.4, 10.0], [2.0, 1.4, 2.6], 46),
  // five
  ck(34374, [podX(3) + 0.5, 1.75, 3.4], [podX(3), 1.6, -2], 47),
  ck(34450, [podX(2) + 0.5, 1.75, 4.6], [podX(2) + 0.2, 1.6, -2], 48),
  ck(34520, [podX(2) - 0.7, 1.8, 7.1], [podX(2) - 0.6, 1.62, -2], 49),
  ck(34577, [podX(2) - 0.7, 1.82, 7.5], [podX(2) - 0.6, 1.62, -2], 49),
  // the election
  ek(34578, [-9.5, 6.4, 22], [0, 2.8, 0], 48),
  ek(34680, [-3.4, 4.0, 14.2], [0, 3.1, 0], 47),
  ek(34770, [0.6, 3.6, 8.8], [0, 4.0, -0.6], 46),
  ek(34870, [1.4, 3.7, 9.2], [0, 4.2, -0.8], 46),
  ek(34960, [3.6, 5.2, 15.6], [1.0, 2.0, 5.0], 46),
  ek(35053, [3.2, 4.6, 13.8], [1.0, 1.7, 6.0], 45),
  lb(35054, [-2.4, 7.4, 10.2], [-0.2, 0.2, 0.2], 46),
  lb(35133, [-0.9, 5.0, 8.0], [0.0, 0.6, 0.4], 45),
  // nobody sleeps
  rk(35134, [1.6, 4.0, 12.6], [0.2, 3.0, 0], 47),
  rk(35210, [1.2, 2.8, 8.2], [0.1, 1.9, -1.2], 46),
  rk(35284, [0.9, 1.75, 2.9], [0.26, 1.26, -1.55], 44),
  rk(35353, [0.82, 1.7, 2.5], [0.32, 1.22, -1.55], 43),
  // the cable
  tk(35354, [7.4, 2.6, 17.5], [-1.2, 1.2, 4.5], 47),
  tk(35470, [3.6, 1.75, 11.6], [-0.4, 1.3, 3.2], 46),
  tk(35580, [1.5, 1.55, 8.3], [-0.05, 1.2, 3.3], 45),
  tk(35750, [1.2, 1.5, 7.7], [-0.05, 1.25, 3.3], 45),
  tk(35808, [1.3, 1.5, 8.0], [-0.05, 1.3, 3.3], 45),
  tk(35858, [3.4, 1.6, 15.5], [-1.6, 26, -4.6], 54),
  tk(35880, [3.7, 1.7, 16.6], [-1.6, 29, -4.6], 54),
];
const COLS = 5, ROWS = 2, HERO = 2, who = (i: number): RoomSpec => (i === HERO ? { empty: true, right: true, wall: "#4A2A9C", quilt: [PAL.magenta, "#FFB8E0"], lump: 1.5 } : { kid: rnd(i * 5.9) > 0.7 });

export function createPart14(env: THREE.Texture) {
  const p13 = createPart13(env), { scene, camera, lens, set } = p13, { stage, J, C, L, mist, tideV, cloth, wall, cold, dock, turns, watch, guardTurn, table: T, day1, fishL, bench, nightLamps, stone } = set, all = [...scene.children], keep = stage.keep(); [J, C, L].forEach((b) => keep.add(b.root)); const navy = paint("#1A0E80", { roughness: 0.35 });
  // the quay
  const cards = new TimeCards(); cards.root.position.set(...lw(14.8, 1.85, 8.86)); cards.root.rotation.y = CYAW; scene.add(cards.root);
  const helm = Array.from({ length: 7 }, (_, i) => { const m = mesh(new THREE.SphereGeometry(0.17, 24, 12, 0, 6.3, 0, 1.5), matte(i % 2 ? PAL.sun : "#F4F6FF"), lw(11.8 + i * 2.1 + rnd(i), 0.1 + 0.05 * (i % 2), 13.6 + 1.8 * rnd(i * 3)), [0.3 * (i % 2), i, 0.9 * ((i % 3) - 1)]); m.castShadow = true; scene.add(m); return m; });
  const dL = new Diary({ title: "LEDGER · PRIVATE DIARY", day: "DAY 46", main: PAL.orange, lite: PAL.sun, paper: [0.16, 0.07, 0.0], rows: [["The", "contract", "required"], ["a", "night", "shift."], ["It", "did", "not"], ["mention", "the", "sea."]], hot: ["shift.", "sea."], size: 0.132 }); scene.add(dL.root);
  // the beach
  const fence = new BeachFence(Array.from({ length: 23 }, (_, i) => ns(-26 + i * 2.5, 0, 1.5 + 0.25 * Math.sin(i * 0.8))), 8); scene.add(fence.root);
  const sea4 = [0, 1].map((q) => new Crowd(34, true, q, DEAD_COATS)), post = [0, 1].map((q) => new Crowd(6, false, q * 3, ["#B0149A", "#D81E7A", "#8A1FD0"])); [...sea4, ...post].forEach((q) => scene.add(q.mesh)); sea4.forEach((q) => (q.u.uGlow.value = 18));
  const lam = Array.from({ length: 9 }, () => { const h = halo(PAL.sun, 1.7, 0); h.renderOrder = 10; scene.add(h); return h; });
  // pods three to five
  const pods = [3, 7, 5].map((l, i) => { const c = islander(EXTRAS[l], 300 + i, ["#8A1FD0", "#E0701A", "#1A58D8"][i], ["#2A0A6E", "#FDD43B", "#FF8AC8"][i], i === 1), h = halo(PAL.yellow, 0.9, 0); h.renderOrder = 10; scene.add(c.root, h); return { c, t: new Turning(c), seed: 300 + i, h }; });
  // the election
  const vote = new Election(SQ); scene.add(vote.root); const mayor = islander(EXTRAS[4], 320, "#1A50E0", "#FDD43B", false); { const b = matte("#14063A"); mayor.head.add(mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.02, 30), b, [0, 0.2, 0]), mesh(new THREE.CylinderGeometry(0.125, 0.13, 0.2, 30), b, [0, 0.3, 0]), mesh(new THREE.CylinderGeometry(0.132, 0.132, 0.045, 30), matte(PAL.pink), [0, 0.225, 0])); } vote.mayor.add(mayor.root);
  const ill = islander(EXTRAS[1], 331, "#F4F0FF", "#FF8A5A", false); ill.root.position.set(SQ[0] + 1.0, SQ[1], SQ[2] + 6.6); scene.add(ill.root); const hot = [0, 1].map(() => { const h = halo("#FF3A20", 0.34, 0); h.renderOrder = 10; scene.add(h); return h; }), folk = [0, 1, 2].map((q) => new Crowd(44, false, q, LIVE_COATS)); folk.forEach((q) => scene.add(q.mesh));
  const day61 = text3("DAY 61", 0.92, matte(PAL.sun, { emissive: col(PAL.sun, 0.5), roughness: 0.5 }), navy, 0.24); day61.castShadow = true; scene.add(day61);
  // the bedrooms
  const rooms = new Rooms(NIGHT, COLS, ROWS, who), scanU = (i: number, f: number) => 0.5 + 0.52 * Math.sin(f * 0.031 + i * 1.7), small = new RoomDrones(rooms, COLS * ROWS, who, scanU, [HERO]); rooms.root.add(small.root); scene.add(rooms.root); const man = islander(EXTRAS[5], 340, "#4A6AE0", "#C8D8FF", false); scene.add(man.root); const lawn = mesh(new THREE.CircleGeometry(60, 40), matte("#1A1480"), [NIGHT[0], NIGHT[1] - 0.2, NIGHT[2]], [-Math.PI / 2, 0, 0]); lawn.receiveShadow = true; scene.add(lawn); const eyeD = new Drone(0.75, 1.0); scene.add(eyeD.root);
  // the cable
  const cable = new PowerCable(PO, PA, (x, z) => { const p = pc(x, 0, z); return heightAt(p[0] - CX, p[2]) - PO[1] + 0.12; }); scene.add(cable.root);
  const team = [6, 2, 4, 0].map((l, i) => { const c = islander(EXTRAS[l], 350 + i, ["#3A2A7A", "#2A3A8A", "#4A2470", "#2A4A7A"][i], ["#14063A", "#E81E5A", "#14063A", "#FDD43B"][i], true); scene.add(c.root); return c; }), torch = halo("#FFE0A0", 1.5, 0); torch.renderOrder = 9; scene.add(torch); const bulb = mesh(new THREE.SphereGeometry(0.07, 14, 10), glow("#FFE8B8", 4)); scene.add(bulb);
  const cut = new OddsDial([{ on: 35606, odds: 25, oddsAt: W.odds + 4, spin: 35672, land: W.n7, n: 7, off: 35790, color: PAL.lime }], 0.5); cut.root.position.set(...pc(0.02, 1.62, 5.45)); cut.root.scale.setScalar(0.78); scene.add(cut.root);
  const mine = scene.children.filter((o) => !all.includes(o)), mk = mist.material.uniforms, v = new THREE.Vector3(), yAx = new THREE.Vector3(0, 1, 0), shutEye = (seed: number) => { const per = 170 + (seed % 5) * 23; return (((4 - seed * 67) % per) + per) % per; };
  const HB = bedOf(HERO, who(HERO)), CUTF = 35806;

  const update = (f: number) => {
    const [c0, c1, c2, c3, c4, c5, c6] = CUTS, fac = f < c0, quay = f >= c0 && f < c1, beach = f >= c1 && f < c2, ice = f >= c2 && f < c3, elec = f >= c3 && f < c4, lab = f >= c4 && f < c5, bedr = f >= c5 && f < c6, tower = f >= c6;
    if (fac) p13.update(f); else { all.forEach((o) => (o.visible = keep.has(o))); if (lab) { set.lab(10417 + (f - c4) * 0.02); day1.visible = false; T.turnsTo(4 + ss(f, W.turn - 4, W.turn + 12)); } } mine.forEach((o) => (o.visible = false)); set.isles[0].site.visible = set.isles[2].site.visible = lab; if (!fac) J.root.visible = C.root.visible = L.root.visible = false;
    const fail = beach ? pulse(f, 34262, 12) : 0, dies = tower ? ss(f, W.goesDark - 22, W.dark) : 0;
    stage.cam(KEYS, f, CUTS, { hand: fac || beach || elec ? 0.05 : quay ? 0.03 : 0.014, shake: fail * 0.12 + (tower ? pulse(f, CUTF, 12) * 0.08 : 0) + (elec ? pulse(f, 34832, 8) * 0.05 : 0), near: 0.1 }); const px = camera.position;

    // ── covers ──
    const mi = (a: number, c: number, b: number) => (f > a && f < b ? (f < c ? ss(f, a, c - 1) : 1 - ss(f, c + 3, b)) : 0), M: [number, string, string][] = [[mi(33712, c0, 33774), "#8A9AE8", "#141A6A"], [mi(34354, c2, 34408), "#9AE4FF", "#1448C8"], [mi(34558, c3, 34616), "#7AC8FF", "#1A2AB0"], [mi(35036, c4, 35084), "#FFB070", "#5A1A8A"]], top = M.reduce((a, b) => (b[0] > a[0] ? b : a)); mist.visible = top[0] > 0.004; mk.k.value = top[0]; mk.t.value = f; mk.z.value = 0.9; (mk.a.value as THREE.Color).set(top[1]); (mk.b.value as THREE.Color).set(top[2]);
    let wv = -0.2; if (f > c1 - 18 && f < c1 + 26) wv = f < c1 ? lerp(-0.2, 1.25, ss(f, c1 - 18, c1 - 1)) : lerp(1.25, -0.2, ss(f, c1 + 1, c1 + 26)); tideV.set(wv, f, 0.75);
    const cur = f > c5 - 20 && f < c5 + 26 ? (f < c5 ? ss(f, c5 - 18, c5 - 2) : 1 - ss(f, c5 + 3, c5 + 25)) : f > c6 - 20 && f < c6 + 26 ? (f < c6 ? ss(f, c6 - 18, c6 - 2) : 1 - ss(f, c6 + 3, c6 + 25)) : 0, cape = f < c5 + 40; cloth.set(cur, f, false, cape ? "#8A0E6A" : "#D81E8A", cape ? "#1A0440" : "#4A0E6A", cape ? "#FF6AC8" : "#FFC8E8"); const cover = Math.max(top[0], clamp01(wv), cur); if (fac) { lens.aoK = 0.85 * (1 - cover); return; }
    if (lab) { const s = sp(f, W.turn - 2, "HEAVY_SLAM"), q = pulse(f, W.turn + 8, 6) * Math.sin((f - W.turn) * 0.62); day61.visible = f > W.turn - 2; day61.position.set(LAB[0] + 0.1, LAB[1] + 0.86 + (1 - s) * 3.4, LAB[2] + 1.6); day61.rotation.y = -0.1; day61.scale.set(1 + q * 0.08, 1 - q * 0.12, 1); lens.aoK = 0.85 * (1 - cover); lens.aperture = 0; lens.focus = 0; lens.fade = 0; return; }

    // ── the empty quay ──
    if (quay) {
      stage.world(f, { open: true, night: 0.62, tide: -0.5, lit: 0.03, show: (i) => i === 1 || i === 2, lamps: [0, 0.4, 0.4, 0], beam: 0.2, stars: 0.35, time: 84000, glint: [0, 1, 0.12, 0] }); fishL.root.visible = bench.visible = cards.root.visible = true; fishL.update(f, 0, 0); helm.forEach((h) => (h.visible = true)); nightLamps.forEach(({ m, h, b }) => { b.visible = true; h.visible = false; setGlow(m, PAL.sun, 0.05); });
      wall.root.visible = set.court.visible = true; wall.update(f, { up0: 99999, bend: 0.6, lantern: () => 0, people: () => 0, flood: () => 0, rise: () => 1, ring: () => 1 }); fellGate(wall, 1); cards.update(1);
      const id = idle(f, 1), look = ss(f, 33880, 33915), talk = f > W.w[0] && f < W.wEnd ? 1 : 0; L.root.visible = true; L.root.position.set(...lw(12.0, 0.04, 13.4)); L.root.rotation.set(0, CYAW + lerp(2.5, 0.75, look), 0); L.root.scale.setScalar(1.05); L.pose(blendPose(id, { ...id, head: [0.1 + 0.16 * ss(f, 33960, 33996), 0.1, 0], shL: [0.5, 0, 0.2], elL: 1.1, shR: [0.2, 0, -0.2], elR: 0.5 }, 1)); L.power(1); L.live(f, { talk: talk * (0.3 + 0.3 * Math.sin(f * 0.5)) });
      dL.update(clamp01(sp(f, W.writes - 4, "SNAPPY_POP")), W.w.map((a) => clamp01(sp(f, a - 3, "SNAPPY_POP")))); dL.root.position.set(...lw(21.7, 2.2 + 0.012 * Math.sin(f / 46), 13.6)); dL.root.lookAt(px.x, dL.root.position.y, px.z); dL.root.scale.setScalar(2.0);
      stage.key(lw(16, 2, 11), 14, 0.9, "#B0B8FF", { dir: [0.5, 0.55, 0.7], moon: 0.5, hemi: 0.55 }); stage.rig([lw(15, 3.4, 12.5), 9, "#FFE0B8"], [lw(10.5, 3.2, 12.2), 7, PAL.orange], [lw(17, 8, 24), lw(15, 1.8, 9), 46, "#FFEEDC"]); stage.film({ ao: 0.6, cover, focus: lw(15, 1.9, 11.5), blur: 0.06 }); return;
    }

    // ── every beach ──
    if (beach) {
      stage.world(f, { open: true, night: 0.86, tide: -0.6, lit: 0.5, show: (i) => i === 2, lamps: [0, 0, 0.8, 0], beam: 0.7, stars: 0.8, time: 86000, glint: [0, 0, 1, 0] }); stone.mesh.visible = true; stone.update(stone.n + 30); fence.root.visible = true; const hits: { from: V3; to: V3; k: number }[] = [], down = f > 34258 && f < 34304, pw = down ? (Math.sin(f * 1.9) > 0.2 ? 0.5 : 0.04) : 1;
      sea4.forEach((q, n) => {
        q.mesh.visible = true;
        for (let i = 0; i < 34; i++) {
          const g = i * 2 + n, x = -19 + (g % 17) * 2.45 + (rnd(g * 3) - 0.5) * 1.6, row = Math.floor(g / 17), T0 = 34058 + row * 62 + 46 * rnd(g * 5), t = f - T0, through = g % 8 === 3 && f > 34262 && row === 3, hit = t > 0, kk = hit && t < 22 ? Math.exp(-t / 9) * (0.6 + 0.4 * Math.sin(f * 2.1)) : 0;
          const d = through ? Math.min(4.6, 0.6 + (f - 34262) * 0.09) : hit ? -0.1 - Math.min(5, 0.16 * t) : Math.min(-0.1, -0.1 + 0.07 * t), p = ns(x, 0, d), hy = heightAt(8 + x, p[2]); if (!through && hit && t > 30) { q.hide(i); continue; }
          q.put(i, p[0] + kk * 0.06 * Math.sin(f * 3.1 + g), hy - (hit && !through ? 0.035 * Math.max(0, t - 8) : 0), p[2], (rnd(g * 9) - 0.5) * 0.3, through || !hit ? 1 : 0, hit && !through ? 1.5 : 0.7, hit && !through ? -0.05 - 0.04 * t : 0.08);
          if (kk > 0.08 && hits.length < 8) hits.push({ from: ns(x + 0.3, 1.6, 1.5), to: [p[0], hy + 1.15, p[2]], k: kk });
        }
        q.done(f * 1.2);
      });
      fence.update(f, pw, hits); const spots = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i): [number, number] => [-2.6 + i * 1.75 + 0.5 * rnd(i * 3), 3.9 + 1.5 * rnd(i * 7)]), bit = [1, 4, 7];
      post.forEach((q, n) => { q.mesh.visible = true; for (let i = 0; i < 6; i++) { const g = i * 2 + n; if (g > 8) { q.hide(i); continue; } const [x, d] = spots[g], b = bit.includes(g), out = W.six - 2 + g * 3.4; if (!b && f > out + 8) { q.hide(i); continue; } const hold = ss(f, W.three, W.three + 14); q.put(i, ...ns(x, 0.03, d), Math.PI + (rnd(g * 5) - 0.5) * 0.6, 0, b ? lerp(0.5, 0.12, hold) : 0.6, b ? 0.12 * hold : 0.06 - 0.14 * ss(f, out, out + 8)); } q.done(f); });
      lam.forEach((h, i) => { const [x, d] = spots[i], b = bit.includes(i), out = W.six - 2 + i * 3.4, p = ns(x + 0.28, 1.0, d - 0.3), lime = b ? clamp01(sp(f, W.three - 2 + i * 2.2, "SNAPPY_POP")) : 0, kk = b ? 1 : 1 - ss(f, out, out + 5); h.visible = true; h.position.set(...p); h.scale.setScalar(1.7 - 0.5 * lime); (h.material as THREE.SpriteMaterial).color.set(lime > 0.5 ? PAL.yellow : PAL.sun).multiplyScalar(0.85 * kk); });
      stage.key(ns(0, 1, 1), 24, 0.75, "#8A9CFF", { dir: [0.4, 0.55, 0.5], moon: 0.55, hemi: 0.4 }); stage.rig([ns(-3, 1.6, 0.6), 8 * pw, PAL.magenta], [ns(6, 1.6, 0.6), 8 * pw, PAL.magenta], [ns(-6, 9, 14), ns(3, 0.5, 2), 34, "#FFD8E8"]); stage.film({ ao: 0.85, cover, exposure: 1.06 + (0.05 * fence.light.intensity) / 40 }); return;
    }

    // ── five in the cold ──
    if (ice) {
      stage.world(f, { open: false, night: 0.8, tide: 0 }); const shutAt = [W.freezer - 6, W.crowded - 24, W.crowded + 6], SH = shutAt.map((a) => Math.pow(clamp01((f - a) / 14), 2)), FZ = shutAt.map((a) => ss(f, a + 12, a + 56)); cold.root.visible = true; cold.folk.forEach((q) => (q.root.visible = false)); cold.update(f, 0, [1, 1, ...FZ.map((q) => 0.15 + 0.85 * q)], 0, [0.56, 0.56, ...FZ.map((q) => lerp(0.02, 0.56, q))]); cold.panes.forEach((g, i) => (g.position.y = i > 1 ? 1.42 + 2.5 * (1 - SH[i - 2]) : 1.42));
      const stand = (c: typeof man, i: number, s: number) => { c.root.visible = true; c.root.position.set(COLD[0] + podX(i), COLD[1] + 0.27, COLD[2] + POD_Z - 0.02); c.root.quaternion.setFromAxisAngle(yAx, [0.1, -0.08, 0.06, -0.12, 0.1][i]); c.pose({ spine: [0.03, 0, 0], head: [[0.14, 0.2, 0.18, 0.1, 0.22][i], [0.12, -0.14, 0.1, -0.1, 0.16][i], 0.04], shL: [[0.62, 0.5, 0.3, 0.7, 0.2][i], -0.5, 0.1], elL: 1.1, shR: [[0.16, 0.2, 0.55, 0.15, 0.6][i], i > 1 ? 0.4 : 0, -0.1], elR: [0.5, 0.45, 1.1, 0.4, 1.15][i] }); c.live(shutEye(s)); };
      stand(dock.man, 0, dock.man.seed); turns[0].set(0.3, 0, 0.34); dock.wrap.visible = true; dock.update(f, { on: 0, show: 0.1, cuff: 0.05 }); stand(watch[2], 1, watch[2].seed); guardTurn.set(0.3, 0, 0.34); pods.forEach(({ c, t, seed, h }, i) => { stand(c, i + 2, seed); t.set(0.3, 0, 0.34 * FZ[i]); c.joint("elL").localToWorld(v.set(0, -0.1, 0)); h.visible = FZ[i] < 0.98; h.position.copy(v); (h.material as THREE.SpriteMaterial).color.set(PAL.yellow).multiplyScalar(0.8 * (1 - FZ[i])); });
      const id = idle(f, 2), P0 = podX(0); C.root.visible = true; C.root.position.set(COLD[0] + P0 - 1.15, COLD[1] + 0.02, COLD[2] + 0.5); C.root.rotation.set(0, 1.05, 0); C.pose({ ...id, head: [0.06, 0.1 * Math.sin(f * 0.02), 0], shL: [0.2, 0, 0.2], elL: 0.5, shR: [0.2, 0, -0.2], elR: 0.5 }); C.power(1); C.live(f, { blink: false });
      stage.key([COLD[0], COLD[1] + 1, COLD[2]], 8, 0, "#9AA8FF", { open: false, hemi: 0.3, env: 0.5 }); stage.rig([[COLD[0] + P0 - 0.6, COLD[1] + 2.9, COLD[2] + 2.0], 6, PAL.pink], [[COLD[0] + P0 - 2.2, COLD[1] + 3.6, COLD[2] + 0.4], 7, PAL.magenta], [[COLD[0] + 1, COLD[1] + 4.0, COLD[2] + 5], [COLD[0] + 0.2, COLD[1] + 1.3, COLD[2] - 1.6], 18, "#E0ECFF"]); stage.film({ ao: 0.3, cover, focus: [COLD[0], COLD[1] + 1.6, COLD[2] + GLASS_Z], blur: 0.06 }); return;
    }

    // ── election night ──
    if (elec) {
      stage.world(f, { open: true, night: 0.84, tide: -0.6, lit: 0.85, show: (i) => i === 3, lamps: [0, 0, 0, 0.3], beam: 0.3, stars: 0.8, time: 88000 }); vote.root.visible = true; const win = W.winner - 4, rise = ss(f, win + 8, win + 44), back = ss(f, W.fever - 22, W.outside + 4), calm = ss(f, 34800, 34826); vote.update(f, 34590, 34676, win, W.promise - 6);
      mayor.root.visible = f > win; const wave = Math.sin(f * 0.21), point = ss(f, W.goes - 8, W.outside - 4); mayor.root.position.set(0, lerp(0.05, 1.8, rise), 0); mayor.root.rotation.set(0, 0.1 * Math.sin(f * 0.03) + 0.1 * point, 0); mayor.pose({ spine: [-0.04, 0.06 * wave, 0], head: [0.04, 0.16 * Math.sin(f * 0.05), 0], shL: [lerp(2.7, 0.5, calm), 0, 0.5 + 0.2 * wave], elL: 0.3 + 0.3 * (1 - point), shR: [lerp(lerp(2.6, 0.8, calm), 1.5, point), 0, -0.5 + 0.2 * wave * (1 - point)], elR: 0.35 * (1 - point) + 0.05 }); mayor.live(f);
      const cheer = f > win && f < 34800; folk.forEach((q, n) => {
        q.mesh.visible = true;
        for (let i = 0; i < 44; i++) {
          const g = i * 3 + n, r = 4.6 + Math.sqrt(g / 132) * 12.5, a = ((g * 2.39996) % 2.5) - 1.25; let x = Math.sin(a) * r, z = Math.cos(a) * r * 0.95 + 0.4; const dx = x - 1.0, dz = z - 6.6, dd = Math.hypot(dx, dz) || 1, want = lerp(0.9, 3.5, back); if (dd < want + 2.4) { const nd = want + (dd / (want + 2.4)) * 2.4; x = 1.0 + (dx / dd) * nd; z = 6.6 + (dz / dd) * nd; } if (z < 3.4) { q.hide(i); continue; }
          const yw = lerp(Math.atan2(-x, -z - 0.3), Math.atan2(1.0 - x, 6.6 - z), back * (dd < 8 ? 1 : 0.3)); q.put(i, SQ[0] + x, heightAt(x, SQ[2] + z) + 0.05, SQ[2] + z, yw + (rnd(g * 3) - 0.5) * 0.3, back > 0.02 && back < 0.98 && dd < 7 ? 0.5 : 0, cheer ? 1.3 + 0.6 * Math.sin(f * 0.24 + g * 1.3) : 0.2, 0.02);
        }
        q.done(f * 1.3);
      });
      ill.root.visible = true; const turn2 = ss(f, W.fever - 10, W.outside); ill.root.rotation.set(0, lerp(Math.PI, 0.35, turn2), 0); ill.pose({ spine: [0.12 * back, 0, 0.02 * Math.sin(f * 0.6) * back], head: [0.16 * back, lerp(0, 0.35, back) * Math.sin(f * 0.05), 0], shL: [0.9 * back, -0.5 * back, 0.1], elL: 0.3 + 1.3 * back, shR: [0.8 * back, 0.5 * back, -0.1], elR: 0.3 + 1.2 * back }); ill.live(f); hot.forEach((h, i) => { const kk = ss(f, W.fever - 8, W.fever + 12); h.visible = kk > 0.02; v.set(i ? 0.06 : -0.06, 0.075, 0.1); ill.head.localToWorld(v); h.position.copy(v); (h.material as THREE.SpriteMaterial).color.set("#FF3A20").multiplyScalar((0.8 + 0.2 * Math.sin(f * 0.2)) * kk); });
      stage.key([SQ[0], SQ[1] + 1, SQ[2] + 6], 20, 0.75, "#8A9CFF", { dir: [-0.4, 0.62, 0.5], moon: 0.55, hemi: 0.5 }); stage.rig([[SQ[0] - 4, SQ[1] + 6, SQ[2] + 3], 26, PAL.azure], [[SQ[0] + 4.4, SQ[1] + 5.4, SQ[2] + 2.6], 22, PAL.sun], back > 0.02 ? [[SQ[0] + 2, SQ[1] + 12, SQ[2] + 9], [SQ[0] + 1.0, SQ[1], SQ[2] + 6.6], 70, "#FFD8C8"] : [[SQ[0] - 1, SQ[1] + 10, SQ[2] + 13], [SQ[0], SQ[1] + 2, SQ[2] - 0.5], 70, "#FFF0D8"]); stage.film({ ao: 0.8, cover }); return;
    }

    // ── nobody sleeps ──
    if (bedr) {
      stage.world(f, { open: false, night: 0.9, tide: 0, sky: true, stars: 0.8, time: 89000 }); rooms.root.visible = lawn.visible = true; rooms.update(f, 0); small.update(f); for (let i = 0; i < COLS * ROWS; i++) rooms.scan.value[i] = i === HERO ? -1 : scanU(i, f); const sit = ss(f, 35226, 35262), hide = ss(f, 35318, 35342), o = rooms.origin(HERO), hx = NIGHT[0] + o[0] + HB.x;
      man.root.visible = true; man.root.position.set(hx + 0.5, NIGHT[1] + BED_Y - 0.42, NIGHT[2] + BED_Z); man.root.rotation.set(0, -Math.PI / 2, 0); man.pose({ sit: 1, knL: -1.46, knR: -1.46, spine: [lerp(-0.34, 0.06, sit), 0.16 * sit, 0], head: [lerp(0.1, -0.1, sit) + 0.5 * hide, lerp(0, 0.75, sit) * (1 - hide), 0.05 * Math.sin(f * 0.06)], shL: [lerp(0.6, 2.3, sit), -0.35 * sit, 0.35], elL: lerp(0.7, 2.25, sit), shR: [lerp(0.6, 2.3, sit), 0.35 * sit, -0.35], elR: lerp(0.7, 2.25, sit) }); man.live(sit < 0.5 ? (f % 90 < 60 ? shutEye(340) : f) : f + 20);
      eyeD.root.visible = true; eyeD.root.position.set(hx - 0.5 + 0.16 * Math.sin(f * 0.035), NIGHT[1] + 1.86 + 0.05 * Math.sin(f * 0.08), NIGHT[2] + BED_Z + 0.42); eyeD.root.rotation.set(0.1, 0.9 + 0.2 * Math.sin(f * 0.03), 0.05 * Math.sin(f * 0.07)); eyeD.update(f, 0.9, 0);
      stage.key([NIGHT[0], NIGHT[1] + 1.6, NIGHT[2] - 1], 10, 0.35, "#8A9CFF", { open: false, hemi: 0.24, env: 0.34 }); stage.rig([[hx - 0.4, NIGHT[1] + 1.8, NIGHT[2] + BED_Z + 0.7], 2.2 + 0.5 * Math.sin(f * 0.2), PAL.pink], [[NIGHT[0] - 4, NIGHT[1] + 4.2, NIGHT[2] + 3.4], 8, PAL.magenta], [[NIGHT[0] + 3, NIGHT[1] + 5.6, NIGHT[2] + 7], [NIGHT[0], NIGHT[1] + 1.8, NIGHT[2] - 1.5], 13, "#C8D0FF"]); stage.film({ ao: 0.35, cover, focus: f > 35240 ? [hx + 0.4, NIGHT[1] + 1.2, NIGHT[2] + BED_Z] : null, blur: 0.12, vignette: 0.72 }); return;
    }

    // ── one cable ──
    if (tower) {
      const lamp = f < CUTF ? 1 : 1 - ss(f, W.dark - 8, W.dark + 2), town = 0.7 * (1 - ss(f, W.dark - 2, W.dark + 26)); stage.world(f, { open: true, night: 0.94, tide: -0.6, lit: town, show: (i) => i === 2 || i === 3, lamps: [0, 0, lamp, 0.3], beam: 1.0, stars: 0.9, time: 90000, glint: [0, 0, lamp, 0.4] }); stone.mesh.visible = true; stone.update(stone.n + 30); cable.root.visible = true;
      const work = f > 35680 && f < CUTF ? 1 : 0, grip = ss(f, 35690, 35742) * 0.55 + 0.45 * ss(f, CUTF - 8, CUTF); cable.update(f, grip, CUTF, dies); cable.cutter.visible = f > 35440; cable.cutter.position.set(0.012 * Math.sin(f * 1.1) * work, 1.24, 3.52); cable.cutter.rotation.set(-1.15, 0, 0);
      const stand: V3[] = [[0.05, 0, 4.75], [-1.5, 0, 4.5], [1.75, 0, 5.2], [-2.9, 0, 5.9]], from: V3[] = [[5.2, 0, 14.5], [3.6, 0, 15.6], [6.8, 0, 15.8], [2.4, 0, 17]], faceTo = [Math.PI, 2.3, 0.5, 5.8];
      team.forEach((c, i) => {
        const a = 35358 + i * 9, u = ss(f, a, a + 96), w = pc(lerp(from[i][0], stand[i][0], u), 0, lerp(from[i][2], stand[i][2], u)), go = u > 0.01 && u < 0.99 ? 1 : 0, ph = f * 0.2 + i, s = Math.sin(ph) * go, jump = pulse(f, CUTF + 1, 10), way = Math.atan2(stand[i][0] - from[i][0], stand[i][2] - from[i][2]) + (Math.atan2(stand[i][0] - from[i][0], stand[i][2] - from[i][2]) < 0 ? 6.283 : 0), cut2 = i === 0 && u > 0.95;
        c.root.visible = true; c.root.position.set(w[0], heightAt(w[0] - CX, w[2]) + 0.02, w[2]); c.root.rotation.set(0, PA + lerp(way, faceTo[i], ss(f, a + 92, a + 116)), 0);
        c.pose({ y: -0.1 * go - (i === 1 ? 0.14 : 0), spine: [0.34 * go + (cut2 ? 0.28 : 0.08) - 0.3 * jump, 0, 0], head: [cut2 ? 0.16 : -0.1 * go, i > 1 ? 0.5 * Math.sin(f * 0.035 + i) : 0, 0], shL: [cut2 ? 1.02 + 0.06 * Math.sin(f * 1.1) * work : i === 1 ? 1.2 : 0.4 - 0.4 * s, cut2 ? -0.18 * grip : 0, 0.1], elL: cut2 ? 0.55 : 0.6, shR: [cut2 ? 1.02 : 0.4 + 0.4 * s, cut2 ? 0.18 * grip : 0, -0.1], elR: cut2 ? 0.55 : 0.6, legL: 0.55 * s + 0.2 * go, legR: -0.55 * s + 0.2 * go, knL: 0.35 * go + 0.5 * Math.max(0, Math.cos(ph)) * go, knR: 0.35 * go + 0.5 * Math.max(0, -Math.cos(ph)) * go }); c.live(f + i * 40);
      });
      team[1].joint("elL").localToWorld(v.set(0, -0.3, 0.06)); bulb.visible = torch.visible = true; bulb.position.copy(v); torch.position.copy(v); (torch.material as THREE.SpriteMaterial).color.set("#FFE0A0").multiplyScalar(0.6); cut.update(f); cut.root.lookAt(px);
      stage.key(pc(0, 1, 4), 16, 0.45 + 0.2 * lamp, lamp > 0.5 ? "#C890FF" : "#7A8CFF", { dir: [0.3, 0.6, 0.6], moon: 0.5, hemi: 0.34 + 0.1 * lamp }); stage.rig([[v.x, v.y + 0.1, v.z], 5, "#FFD898"], [pc(1.6, 2.4, 6.2), 2.4 * (1 - dies), PAL.pink], [pc(5, 7, 12), pc(0, 1, 4.6), 14 * (1 - 0.6 * dies), "#E8D8FF"]); stage.film({ ao: 0.7, cover, exposure: 1.06 - 0.1 * dies, focus: f < CUTF ? pc(0, 1.3, 4) : null, blur: 0.08 });
    }
  };
  return { scene, camera, lens, update, late: () => {}, set: { ...set, fence, pods14: pods, election: vote, mayor, rooms14: rooms, cable, team, shutEye } };
}
