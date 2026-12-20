/**
 * Part 16 (38360 to 40780): the label.
 *   The house → (cloud) the table, DAY 76 → (shutter) the cannery is a sardine tin: the lid rolls back, thirty-seven lamps walk out over it, the key is the dice ring: 99, the catch opens its eyes, the lid rolls shut
 *   → (shutter) Ledger's wall: a contract on the tower counts down to nothing, a hundred guards take their lanterns and walk off the end of it
 *   → (cape) Cinder's radio room: five people round one microphone, the tuning dial is the ring: 99, only noise
 *   → (white noise) the bridge of the carrier: Cinder's island on the chart table, a stamp comes down on it; Cinder as a figure of light, a tag over every person, one bite caught: 32, the label peels off.
 */
import * as THREE from "three";
import { clamp01, lerp, pulse, rnd, sp, ss, type Key } from "../../mars-air/three/anim";
import { EXTRAS } from "../../mars-air/three/colonist";
import { col, halo, matte, mesh, paint } from "../../mars-air/three/mats";
import { blendPose } from "../../mars-air/three/robot";
import { text3 } from "../../mars-air/three/text3d";
import { W16 as W } from "../cues";
import { PAL } from "../palette";
import { createPart15, KEYS as KEYS15 } from "../part15/world";
import { fellGate } from "../part13/world";
import { Crowd, DEAD_COATS } from "../three/figures";
import { islander } from "../three/lamproom";
import { OddsDial } from "../three/oddsdial";
import { BRIDGE, ChartRoom, Expiry, RADIO, RadioRoom, SardineTin, TD, TH, TIN, TW } from "../three/quarantine";
import { idle, key as k, type V3 } from "../three/stage";
import { GATE, outside } from "../three/steelwall";
import { LAB } from "../three/table";
import { ISLE_X } from "../three/terrain";

export const CUTS = [38374, 38468, 38962, 39244, 39690];
const LX = ISLE_X.ledger, LAST = KEYS15[KEYS15.length - 1], at0 = (o: V3) => (f: number, p: V3, l: V3, fov: number) => k(f, [o[0] + p[0], o[1] + p[1], o[2] + p[2]], [o[0] + l[0], o[1] + l[1], o[2] + l[2]], fov), lb = at0(LAB), tn = at0(TIN), rd = at0(RADIO), br = at0(BRIDGE), gl = (f: number, d: number, y: number, s: number, ld: number, ly: number, ls: number, fov: number) => k(f, outside(LX, d, y, s), outside(LX, ld, ly, ls), fov);
export const KEYS: Key[] = [
  ...KEYS15.filter((q) => q.f >= 38200), { f: 38373, v: LAST.v },
  lb(38374, [2.2, 7.6, 10.2], [0.2, 0.2, 0.2], 46),
  lb(38467, [0.6, 4.8, 8.0], [0.0, 0.5, 0.3], 45),
  // the tin
  tn(38468, [13.5, 6.4, 15.5], [2.6, 1.6, 0], 48),
  tn(38560, [10.5, 6.2, 12.8], [2.4, 2.0, 0], 48),
  tn(38640, [5.2, 6.3, 11.2], [-0.8, 2.4, 0.6], 49),
  tn(38720, [2.6, 6.8, 10.8], [-1.3, 2.4, 0.6], 49),
  tn(38790, [1.0, 8.6, 9.2], [-0.8, 1.6, 0], 48),
  tn(38880, [0.4, 8.2, 11.4], [-0.2, 1.8, 0], 48),
  tn(38961, [-0.4, 6.2, 14.6], [-0.2, 1.5, 0], 47),
  // the wall empties
  gl(38962, 21, 9.4, -10, 0, 11.0, 1, 47),
  gl(39060, 17.5, 10.6, -7.5, 0, 12.0, 3.5, 46),
  gl(39120, 20, 10.6, -6, 0, 11.6, 8, 48),
  gl(39243, 25, 11.0, -3, 0, 10.6, 14, 49),
  // the radio
  rd(39244, [-3.8, 2.6, 5.6], [0, 1.9, -1.4], 48),
  rd(39380, [-1.8, 2.2, 3.5], [0.1, 2.1, -1.4], 46),
  rd(39480, [-0.5, 2.25, 2.5], [0.1, 2.3, -1.4], 45),
  rd(39600, [0.1, 2.3, 2.15], [0.05, 2.35, -1.4], 45),
  rd(39689, [0.1, 2.3, 1.7], [0.04, 2.36, -1.4], 44),
  // the chart table
  br(39690, [-5.6, 4.2, 8.6], [0, 0.8, -0.4], 47),
  br(39860, [-3.6, 4.0, 7.6], [0, 0.9, -0.3], 46),
  br(39970, [-1.6, 4.0, 7.2], [0.1, 1.3, 0], 47),
  br(40030, [-0.6, 4.1, 6.4], [0.1, 0.8, 0.2], 46),
  br(40150, [0.6, 4.3, 6.6], [0.1, 0.9, 0.0], 46),
  br(40260, [2.0, 3.0, 6.0], [0.0, 1.4, -1.0], 46),
  br(40340, [1.5, 3.5, 5.9], [0.0, 1.5, -0.8], 46),
  br(40430, [0.9, 3.4, 5.1], [0.05, 1.4, -0.7], 46),
  br(40520, [0.3, 3.5, 6.2], [0.0, 1.25, -0.3], 46),
  br(40680, [0.0, 3.5, 6.4], [0.0, 1.25, -0.3], 46),
  br(40780, [-0.8, 4.2, 8.4], [0.0, 1.3, -0.6], 47),
];

export function createPart16(env: THREE.Texture) {
  const p15 = createPart15(env), { scene, camera, lens, set } = p15, { stage, J, C, L, mist, cloth, shutter, wall, table: T, day1 } = set, all = [...scene.children], keep = stage.keep(); [J, C, L].forEach((b) => keep.add(b.root)); const navy = paint("#1A0E80", { roughness: 0.35 });
  const day76 = text3("DAY 76", 0.92, matte(PAL.sun, { emissive: col(PAL.sun, 0.5), roughness: 0.5 }), navy, 0.24); day76.castShadow = true; scene.add(day76);
  const tin = new SardineTin(); scene.add(tin.root); const catchC = [0, 1].map((q) => new Crowd(44, true, q, DEAD_COATS)); catchC.forEach((q) => scene.add(q.mesh)); const key9 = new OddsDial([{ on: 38618, odds: 50, oddsAt: 38636, spin: 38630, land: W.n99, n: 99, off: 38778, color: PAL.magenta }], 0.5); key9.root.position.set(TIN[0] - 4.35, TIN[1] + TH + 0.62, TIN[2] + TD / 2 + 1.1); key9.root.scale.setScalar(1.65); scene.add(key9.root);
  const bill = new Expiry(), yaw = Math.atan2(GATE.out.x, GATE.out.z); bill.root.position.set(...outside(LX, 1.7, 11.2, 0)); bill.root.rotation.y = yaw; const hang = new THREE.Group(); hang.position.copy(bill.root.position); hang.rotation.y = yaw; bill.root.position.set(0, 0, 0); bill.root.rotation.y = 0; hang.add(bill.root); scene.add(hang); const guards = [0, 1].map((q) => new Crowd(50, false, q ? 0 : 3, ["#14307A", "#1A50E0", "#2A2A90", "#E88410"])); guards.forEach((q) => scene.add(q.mesh)); const lan = Array.from({ length: 100 }, () => { const h = halo(PAL.sun, 1.1, 0); h.renderOrder = 10; scene.add(h); return h; });
  const radio = new RadioRoom(); scene.add(radio.root); const talkers = [1, 6, 3, 8, 5].map((l, i) => { const c = islander(EXTRAS[l], 400 + i, ["#B0149A", "#E0701A", "#1A58D8", "#8A1FD0", "#E8ECFF"][i], ["#FFC8E8", "#2A0A6E", "#FDD43B", "#FF8AC8", "#B0149A"][i], i % 2 === 0); scene.add(c.root); return c; }), tune = new OddsDial([{ on: 39476, odds: 30, oddsAt: 39492, spin: 39486, land: W.n99b, n: 99, off: 39684, color: PAL.magenta }], 0.5); tune.root.position.set(RADIO[0], RADIO[1] + 2.36, RADIO[2] - 1.0); tune.root.scale.setScalar(0.8); scene.add(tune.root);
  const chart = new ChartRoom(); scene.add(chart.root); const officers = [4, 9].map((l, i) => { const c = islander(EXTRAS[l % EXTRAS.length], 410 + i, "#F4F6FF", "#14307A", false), b = matte("#F4F6FF"), n = matte("#14063A"); c.head.add(mesh(new THREE.CylinderGeometry(0.165, 0.135, 0.07, 30), b, [0, 0.235, 0]), mesh(new THREE.CylinderGeometry(0.137, 0.137, 0.045, 30), n, [0, 0.19, 0]), mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.015, 30, 1, false, -1, 2), n, [0, 0.17, 0.05], [0.2, 0, 0])); scene.add(c.root); return c; });
  const off = new OddsDial([{ on: 40466, odds: 35, oddsAt: W.odds + 4, spin: 40524, land: W.n32, n: 32, off: 40680, color: PAL.lime }], 0.5); off.root.position.set(BRIDGE[0] + 2.15, BRIDGE[1] + 2.62, BRIDGE[2] + 1.2); off.root.scale.setScalar(0.92); scene.add(off.root); const aura = halo(PAL.magenta, 7, 0); aura.renderOrder = 4; scene.add(aura);
  const mine = scene.children.filter((o) => !all.includes(o)), mk = mist.material.uniforms, v = new THREE.Vector3();

  const update = (f: number) => {
    const [c0, c1, c2, c3, c4] = CUTS, hou = f < c0, lab = f >= c0 && f < c1, can = f >= c1 && f < c2, led = f >= c2 && f < c3, rad = f >= c3 && f < c4, brg = f >= c4; if (hou) p15.update(f); else { all.forEach((o) => (o.visible = keep.has(o))); if (lab) { set.lab(10417 + (f - c0) * 0.02); day1.visible = false; T.turnsTo(5 + ss(f, W.turn - 4, W.turn + 12)); } } mine.forEach((o) => (o.visible = false)); set.isles[0].site.visible = set.isles[2].site.visible = lab; if (!hou) J.root.visible = C.root.visible = L.root.visible = false;
    const noise = rad ? ss(f, W.n99b - 2, W.n99b + 4) : 0, slam = brg ? pulse(f, W.zone, 14) : 0; stage.cam(KEYS, f, CUTS, { hand: can || led ? 0.05 : 0.014, shake: (can ? pulse(f, W.n99, 10) * 0.05 + pulse(f, W.disaster, 12) * 0.16 + pulse(f, 38868, 10) * 0.12 : 0) + slam * 0.2 + noise * 0.006, near: 0.1 }); const px = camera.position;
    const mi = (a: number, c: number, b: number) => (f > a && f < b ? (f < c ? ss(f, a, c - 1) : 1 - ss(f, c + 3, b)) : 0), M: [number, string, string][] = [[mi(38356, c0, 38404), "#FFB070", "#5A1A8A"], [mi(39672, c4, 39726), "#F4F0FF", "#5A6AE8"]], top = M.reduce((a, b) => (b[0] > a[0] ? b : a)); mist.visible = top[0] > 0.004; mk.k.value = top[0]; mk.t.value = f; mk.z.value = 0.9; (mk.a.value as THREE.Color).set(top[1]); (mk.b.value as THREE.Color).set(top[2]);
    const wipe = [c1, c2].map((c) => (f < c && f > c - 18 ? 1 - Math.pow(clamp01((f - c + 17) / 15), 2) : f >= c && f < c + 22 ? -ss(f, c + 2, c + 20) : 1)).find((q) => Math.abs(q) < 0.999) ?? 1; shutter.set(wipe); const cur = f > c3 - 20 && f < c3 + 26 ? (f < c3 ? ss(f, c3 - 18, c3 - 2) : 1 - ss(f, c3 + 3, c3 + 25)) : 0; cloth.set(cur, f, false, "#8A0E6A", "#1A0440", "#FF6AC8"); const cover = Math.max(top[0], shutter.mesh.visible ? 1 - Math.min(1, Math.abs(wipe)) : 0, cur); if (hou) { lens.aoK = 0.85 * (1 - cover); return; }
    if (lab) { const s = sp(f, W.turn - 2, "HEAVY_SLAM"), q = pulse(f, W.turn + 8, 6) * Math.sin((f - W.turn) * 0.62); day76.visible = f > W.turn - 2; day76.position.set(LAB[0] + 0.1, LAB[1] + 0.86 + (1 - s) * 3.4, LAB[2] + 1.6); day76.rotation.y = 0.1; day76.scale.set(1 + q * 0.08, 1 - q * 0.12, 1); lens.aoK = 0.85 * (1 - cover); lens.aperture = 0; lens.focus = 0; lens.fade = 0; return; }

    // ── the tin ──
    if (can) {
      stage.world(f, { open: false, night: 0.34, tide: 0, sky: true, stars: 0, time: 98000 }); tin.root.visible = true; const open = ss(f, 38500, 38610) * (1 - ss(f, 38800, 38866)), drop = clamp01((f - W.disaster + 2) / 18), fear = ss(f, W.n99, W.n99 + 14), eyes = ss(f, W.n99 - 1, W.n99 + 10), shut = ss(f, 38800, 38866), outAt = (i: number) => W.lost37 - 4 + ((i * 11) % 37) * 1.35; tin.update(f, open, 22.4 * clamp01((f - 38472) / 214), drop, (i) => 1 - ss(f, outAt(i), outAt(i) + 4), fear);
      catchC.forEach((q, n) => { q.mesh.visible = shut < 0.995; q.u.uGlow.value = 20 * eyes; for (let i = 0; i < 44; i++) { const g = i * 2 + n, cx = g % 11, cz = Math.floor(g / 11), x = -5.0 + cx * 0.98 + 0.2 * (rnd(g * 3) - 0.5), z = -2.75 + cz * 0.79 + 0.2 * (rnd(g * 5) - 0.5), mid = Math.abs(z) < 1.2; if (x < -5 + 0.4 && Math.abs(z) > 2.4) { q.hide(i); continue; } q.put(i, TIN[0] + x, TIN[1] + (mid ? -0.35 : 0.06), TIN[2] + z, Math.PI / 2 + (rnd(g * 7) - 0.5) * 2.4 + (z > 0 ? 1 : -1) * 1.4 * (1 - eyes), 0.35 * eyes, 0.95 * eyes, 0.06); } q.done(f * (0.2 + 1.2 * eyes)); });
      key9.update(f); key9.root.position.x = TIN[0] + TW / 2 - 0.2 - (TW - 1.9); key9.root.lookAt(px); stage.key([TIN[0], TIN[1] + 1.5, TIN[2]], 15, 1.7, "#FFD8B0", { open: false, dir: [-0.5, 0.75, 0.45], moon: 0.3, hemi: 0.62, env: 0.7 }); stage.rig([[TIN[0] - 2, TIN[1] + 1.6, TIN[2]], 14 * eyes * (1 - shut), PAL.yellow], [[TIN[0] + 7, TIN[1] + 5, TIN[2] - 5], 18, PAL.pink], [[TIN[0] - 4, TIN[1] + 10, TIN[2] + 9], [TIN[0], TIN[1] + 2, TIN[2]], 26, "#FFEEDC"]); stage.film({ ao: 0.6, cover }); return;
    }

    // ── the contracts run out ──
    if (led) {
      stage.world(f, { open: true, night: 0.8, tide: -0.6, lit: 0.45, show: (i) => i === 1, lamps: [0, 0.5, 0, 0], beam: 0.4, stars: 0.7, time: 99000 }); wall.root.visible = set.court.visible = true; const left = 1 - clamp01((f - 38990) / 62), torn = clamp01((f - 39112) / 60); wall.update(f, { up0: 99999, bend: 0.6, lantern: () => 0, people: () => 0, flood: (i) => (i < 2 ? 0.8 * (1 - ss(f, 39176, 39196)) : 0), rise: () => 1, ring: () => 1 }); fellGate(wall, 1);
      hang.visible = torn < 1; bill.update(f, left, clamp01(sp(f, 39058, "HEAVY_SLAM")), torn); hang.position.set(...outside(LX, 1.7 + 4 * torn, 11.2 - 16 * torn * torn, 0)); guards.forEach((q, n) => { q.mesh.visible = true; for (let i = 0; i < 50; i++) { const g = i * 2 + n, s0 = -31 + (g % 50) * 1.26 + 0.3 * rnd(g), row = Math.floor(g / 50), t0 = 39086 + (49 - (g % 50)) * 0.7 + 6 * rnd(g * 3), s = s0 + Math.max(0, f - t0) * 0.36, h = lan[g]; const y = 10.92 - (s > 33 ? (s - 33) * 0.9 : 0), w = outside(LX, -1.3 - row * 0.8, y, s); if (s > 41) { q.hide(i); h.visible = false; continue; } const go = f > t0 ? 1 : 0; q.put(i, ...w, go ? Math.atan2(GATE.along.x, GATE.along.z) : yaw, go, 0.5, 0.03); h.visible = true; h.position.set(w[0] + GATE.out.x * 0.3, w[1] + 1.0, w[2] + GATE.out.z * 0.3); (h.material as THREE.SpriteMaterial).color.set(PAL.sun).multiplyScalar(0.8); } q.done(f * 1.3); });
      stage.key(outside(LX, 2, 9, 6), 28, 0.8, "#8A9CFF", { dir: [-0.4, 0.62, -0.4], moon: 0.7, hemi: 0.46 }); stage.rig([outside(LX, 6, 12.5, 3), 3 * (1 - torn), "#FFE0B0"], [outside(LX, 3, 12.5, 16), 14 * (1 - ss(f, 39170, 39230)), PAL.sun], [outside(LX, 15, 16, -6), outside(LX, 0, 11, 2), 40, "#FFE8D0"]); stage.film({ ao: 0.8, cover }); return;
    }

    // ── one microphone ──
    if (rad) {
      stage.world(f, { open: false, night: 0.9, tide: 0, sky: true, stars: 0.9, time: 100000 }); radio.root.visible = true; const talk = f < W.early + 20 ? 1 : 1 - ss(f, W.early + 20, W.early + 40); radio.update(f, talk, noise); const S: [number, number, number][] = [[-0.35, -0.15, 2.95], [-1.45, 0.35, 2.6], [1.35, 0.2, -2.7], [-2.5, -0.4, 2.1], [2.45, -0.3, -2.2]]; talkers.forEach((c, i) => { const beg = f < W.n99b ? 1 : 1 - ss(f, W.n99b + 4, W.n99b + 40), lead = i === 0 ? 1 : 0; c.root.visible = true; c.root.position.set(RADIO[0] + S[i][0] - (i === 0 ? 0.75 : 0), RADIO[1] + 0.02, RADIO[2] + S[i][1]); c.root.rotation.set(0, S[i][2], 0); const t = Math.sin(f * 0.11 + i * 1.7); c.pose({ spine: [0.2 * lead + 0.05 + 0.1 * (1 - beg), 0, 0.02 * t], head: [0.05 + 0.3 * (1 - beg), 0.1 * t, 0], shL: [lerp(0.35, lead ? 1.1 : 0.9 + 0.2 * t, beg), -0.5 * beg, 0.1], elL: lerp(0.3, 1.5, beg), shR: [lerp(0.35, lead ? 1.25 : 0.9 - 0.2 * t, beg), 0.5 * beg, -0.1], elR: lerp(0.3, 1.45, beg) }); c.live(f + i * 37); }); tune.update(f);
      stage.key([RADIO[0], RADIO[1] + 1.5, RADIO[2]], 8, 0.35, "#9A8CFF", { open: false, hemi: 0.3, env: 0.38 }); stage.rig([[RADIO[0], RADIO[1] + 2.5, RADIO[2] + 0.1], 4.5, noise > 0.5 ? PAL.pink : "#FFC880"], [[RADIO[0] - 4.5, RADIO[1] + 3.6, RADIO[2] + 2.4], 8, PAL.magenta], [[RADIO[0] + 3.5, RADIO[1] + 4.4, RADIO[2] + 4.2], [RADIO[0], RADIO[1] + 1.5, RADIO[2] - 1], 15, "#FFE4D0"]); stage.film({ ao: 0.4, cover, focus: [RADIO[0], RADIO[1] + 2.3, RADIO[2] - 1.2], blur: 0.08, vignette: 0.72 }); return;
    }

    // ── the label ──
    if (brg) {
      stage.world(f, { open: false, night: 0.6, tide: 0, sky: true, stars: 0.3, time: 101000 }); chart.root.visible = true; const peel = ss(f, W.label - 2, W.off + 20), tag = ss(f, W.person - 14, W.tagged + 8) * (1 - ss(f, 40740, 40775)), bite = ss(f, W.bite - 6, W.caught + 2) * (1 - ss(f, 40470, 40490)); chart.update(f, { hit: W.zone, peel, tag, bite, lamp: 1 });
      officers.forEach((c, i) => { const s = i ? 1 : -1, back = ss(f, W.stamps - 20, W.island); c.root.visible = true; c.root.position.set(BRIDGE[0] + s * (4.6 + 0.5 * back), BRIDGE[1] - 1.08, BRIDGE[2] - 1.6 + i * 0.5); c.root.scale.setScalar(1.35); c.root.rotation.set(0, -s * 1.05, 0); const hear = f < 39890 ? 1 : 0, no = pulse(f, W.nobody, 40); c.pose({ spine: [0.1 * hear, 0, 0], head: [0.16, -s * 0.1 + 0.4 * no * Math.sin(f * 0.5), 0], shL: [i ? 0.3 : lerp(0.4, 1.6, hear), i ? 0 : 0.2, 0.1], elL: i ? 0.5 : lerp(0.5, 1.9, hear), shR: [0.3, 0, -0.1], elR: 0.5 }); c.live(f + i * 50); });
      const show = ss(f, W.cinder - 10, W.cinder + 22) , id = idle(f, 2); C.root.visible = show > 0.02; C.root.position.set(BRIDGE[0] + 0.0, BRIDGE[1] + 0.62 + 0.03 * Math.sin(f * 0.05), BRIDGE[2] - 2.35); C.root.scale.setScalar(1.25 * Math.max(0.01, show)); C.root.rotation.set(0, 0.08 * Math.sin(f * 0.02), 0); const open = ss(f, W.argues - 6, W.argues + 20), pick = ss(f, W.bite - 14, W.bite + 4) * (1 - ss(f, 40440, 40460)); let p = blendPose(id, { ...id, shL: [0.75, 0, 0.75], elL: 0.45, curlL: 0.1, shR: [0.75, 0, -0.75], elR: 0.45, curlR: 0.1, head: [0.06, 0, 0] }, open); p = blendPose(p, { ...id, shR: [1.25, 0.2, -0.1], elR: 0.35, curlR: 0.5, shL: [0.5, 0, 0.5], elL: 0.6, head: [0.2, -0.1, 0] }, pick); C.pose(p); C.power(1); C.live(f, { blink: false }); C.root.getWorldPosition(v); aura.visible = show > 0.02; aura.position.set(v.x, v.y + 1.5, v.z - 0.6); (aura.material as THREE.SpriteMaterial).color.set(PAL.magenta).multiplyScalar(0.34 * show * (0.85 + 0.15 * Math.sin(f * 0.6)));
      off.update(f); off.root.lookAt(px); stage.key([BRIDGE[0], BRIDGE[1] + 0.8, BRIDGE[2]], 9, 1.0, "#C8D4FF", { open: false, dir: [0.35, 0.85, 0.45], moon: 0.2, hemi: 0.42, env: 0.5 }); stage.rig([[BRIDGE[0] - 4, BRIDGE[1] + 3.4, BRIDGE[2] + 2.5], 9, PAL.azure], [[BRIDGE[0], BRIDGE[1] + 3.0, BRIDGE[2] - 1.4], 12 * show, PAL.pink], [[BRIDGE[0] + 1, BRIDGE[1] + 6.5, BRIDGE[2] + 4.5], [BRIDGE[0], BRIDGE[1], BRIDGE[2]], 30, "#FFF0E0"]); stage.film({ ao: 0.45, cover, focus: [BRIDGE[0], BRIDGE[1] + 0.6, BRIDGE[2]], blur: 0.05 });
    }
  };
  return { scene, camera, lens, update, late: () => {}, set: { ...set, tin, radio, chart, officers } };
}
