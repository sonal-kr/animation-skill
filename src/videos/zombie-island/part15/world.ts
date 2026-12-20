/**
 * Part 15 (35880 to 38360): the day without power.
 *   The dark lighthouse → (cloud) the wind farm: a hatch in the hill, a second core comes up, the ring stands round a turning rotor: 13; night rolls into day and the far lamp comes back
 *   → (cold mist) the five pods in red light: −30° climbs to +3°, drips, pools; 88 → Cinder runs from pod to pod: 79; two stay dark and four eyes open → the plate on pod one: NIGHT ONE
 *   → the rule lights up over the pods, and two of its words fall → the diary in front of two empty pods
 *   → (cloud) the fever patrol: 90; a house cut open where a drape, a wardrobe and a heap of quilts all hold their breath.
 */
import * as THREE from "three";
import { clamp01, lerp, pulse, rnd, sp, ss, type Key } from "../../mars-air/three/anim";
import { EXTRAS } from "../../mars-air/three/colonist";
import { Diary } from "../../mars-air/three/diary";
import { halo, matte, mesh } from "../../mars-air/three/mats";
import { blendPose } from "../../mars-air/three/robot";
import { W15 as W } from "../cues";
import { PAL } from "../palette";
import { createPart14, KEYS as KEYS14 } from "../part14/world";
import { COLD, podX, POD_Z } from "../three/coldstore";
import { islander } from "../three/lamproom";
import { PX, Rooms, type RoomSpec } from "../three/nightwatch";
import { OddsDial } from "../three/oddsdial";
import { idle, key as k, stride, type V3 } from "../three/stage";
import { Turning } from "../three/paused";
import { heightAt, ISLE_X } from "../three/terrain";
import { beamCone, feverStick, HiddenCore, HidingPlaces, puff, RuleLine, ThawKit } from "../three/thaw";

export const CUTS = [35896, 36240, 37915];
const CX = ISLE_X.cinder, LAST = KEYS14[KEYS14.length - 1], HOUSE: V3 = [0, -13500, 0], HUB: V3 = [-103, heightAt(-103, 106) + 27, 108.6], HT: V3 = [-96, heightAt(-96, 124), 124];
const wk = (f: number, p: V3, l: V3, fov: number) => k(f, [CX + p[0], p[1], p[2]], [CX + l[0], l[1], l[2]], fov), ck = (f: number, p: V3, l: V3, fov: number) => k(f, [COLD[0] + p[0], COLD[1] + p[1], COLD[2] + p[2]], [COLD[0] + l[0], COLD[1] + l[1], COLD[2] + l[2]], fov), hk = (f: number, p: V3, l: V3, fov: number) => k(f, [HOUSE[0] + p[0], HOUSE[1] + p[1], HOUSE[2] + p[2]], [HOUSE[0] + l[0], HOUSE[1] + l[1], HOUSE[2] + l[2]], fov);
/** x of the patrol along the house */
const walk = (f: number) => lerp(-9.6, 10.6, clamp01((f - 38092) / 222));
export const KEYS: Key[] = [
  ...KEYS14.filter((q) => q.f >= 35750), { f: 35895, v: [...LAST.v.slice(0, 3), LAST.v[3], LAST.v[4] + 2, LAST.v[5], 54] },
  // the second heart
  wk(35896, [HT[0] + 6.5, HT[1] + 3.4, HT[2] + 12], [HT[0] - 0.6, HT[1] + 1.8, HT[2]], 48),
  wk(35990, [HT[0] + 5.2, HT[1] + 2.9, HT[2] + 10.6], [HT[0] - 1.2, HT[1] + 3.4, HT[2] - 1], 48),
  wk(36050, [HT[0] + 7.5, HT[1] + 6, HT[2] + 19], [HUB[0] + 3, HUB[1] - 1.5, HUB[2]], 52),
  wk(36112, [HT[0] + 8.5, HT[1] + 7.5, HT[2] + 22], [HUB[0] + 3, HUB[1] - 1.5, HUB[2]], 51),
  wk(36150, [HT[0] + 7.5, HT[1] + 10, HT[2] + 23], [HUB[0] + 18, HUB[1] + 0, HUB[2] - 30], 48),
  wk(36186, [HT[0] + 8, HT[1] + 14, HT[2] + 22], [70, 56, -60], 42),
  wk(36239, [HT[0] + 10, HT[1] + 16, HT[2] + 20], [80, 58, -70], 40),
  // nobody ran the freezers
  ck(36240, [podX(4) + 0.6, 1.72, 2.4], [podX(3) + 0.4, 1.6, -2], 46),
  ck(36390, [podX(1) + 0.5, 1.74, 3.5], [podX(1) + 0.1, 1.7, -2], 47),
  ck(36440, [podX(2) - 0.1, 1.9, 5.9], [podX(2) - 0.1, 2.2, -1], 47),
  ck(36545, [podX(2) - 0.1, 1.9, 5.7], [podX(2) - 0.1, 2.2, -1], 47),
  ck(36620, [podX(3) + 0.5, 1.6, 1.15], [podX(3) + 0.05, 1.5, -2], 44),
  ck(36690, [podX(3) + 0.2, 1.62, 1.6], [podX(3) - 0.1, 1.5, -2], 45),
  ck(36760, [podX(2), 1.78, 5.8], [podX(2) - 0.1, 1.7, -1], 49),
  ck(36885, [podX(2), 1.82, 5.6], [podX(2) - 0.1, 2.0, -1], 48),
  ck(36950, [podX(2) - 0.4, 1.76, 4.6], [podX(1) + 0.6, 1.62, -2], 48),
  ck(37030, [podX(1) + 0.1, 1.74, 2.6], [podX(0) + 0.7, 1.75, -2], 46),
  ck(37130, [podX(0) + 0.5, 1.95, 1.8], [podX(0) + 0.1, 2.05, -2], 46),
  ck(37250, [podX(0) + 0.42, 2.1, 1.35], [podX(0) + 0.08, 2.25, -2], 46),
  // the rule
  ck(37312, [podX(2) + 0.3, 2.1, 7.0], [podX(2), 2.5, -1.4], 50),
  ck(37470, [podX(2) - 0.1, 2.0, 7.4], [podX(2), 2.35, -1.4], 50),
  ck(37560, [podX(2) - 0.1, 1.8, 6.0], [podX(2) - 0.1, 1.9, -1.4], 48),
  ck(37640, [podX(2) + 0.1, 1.66, 4.3], [podX(2) + 0.05, 1.62, -1.4], 45),
  ck(37914, [podX(2) + 0.05, 1.64, 3.8], [podX(2) + 0.02, 1.62, -1.4], 45),
  // the house
  hk(37915, [-12.6, 2.0, 5.6], [-8.6, 1.7, 0], 48),
  hk(38080, [-11.6, 1.8, 4.6], [-8.8, 1.75, 0.2], 46),
  hk(38130, [-7.0, 1.9, 6.6], [-5.2, 1.6, -1.2], 48),
  hk(38215, [-0.4, 1.95, 7.2], [0.4, 1.55, -1.4], 49),
  hk(38290, [4.0, 2.0, 7.6], [3.4, 1.5, -1.4], 50),
  hk(38360, [0.9, 2.1, 8.2], [0.2, 1.55, -1.4], 52),
];

export function createPart15(env: THREE.Texture) {
  const p14 = createPart14(env), { scene, camera, lens, set } = p14, { stage, J, C, L, mist, cold, dock, turns, watch, guardTurn, pods14, shutEye, stone, cable } = set, all = [...scene.children], keep = stage.keep(); [J, C, L].forEach((b) => keep.add(b.root));
  const core = new HiddenCore([CX + HT[0], HT[1] + 0.05, HT[2]]); scene.add(core.root); const back = new OddsDial([{ on: 36028, odds: 50, oddsAt: 36046, spin: 36040, land: W.n13, n: 13, off: 36140, color: PAL.cyan }], 0.5); back.root.position.set(CX + HUB[0], HUB[1], HUB[2] + 0.7); back.root.scale.setScalar(9.2); scene.add(back.root);
  const kit = new ThawKit(); kit.root.position.set(...COLD); scene.add(kit.root); const rule = new RuleLine(); rule.root.position.set(COLD[0], COLD[1] + 3.62, COLD[2] - 1.35); scene.add(rule.root); const jets = Array.from({ length: 30 }, () => { const s = puff(); s.renderOrder = 8; scene.add(s); return s; });
  const hold = new OddsDial([{ on: 36402, odds: 55, oddsAt: 36420, spin: 36416, land: W.n88, n: 88, off: 36548, color: PAL.pink }, { on: 36786, odds: 50, oddsAt: 36804, spin: 36800, land: W.n79, n: 79, off: 36930, color: PAL.pink }], 0.5); hold.root.position.set(COLD[0] + podX(2) - 0.1, COLD[1] + 2.05, COLD[2] + 1.0); hold.root.scale.setScalar(1.12); scene.add(hold.root);
  const diary = new Diary({ title: "CINDER · PRIVATE DIARY", day: "DAY 61", main: PAL.magenta, lite: PAL.pink, paper: [0.16, 0.0, 0.12], rows: [["They", "turned", "off", "the", "cold"], ["to", "be", "free", "of", "me."], ["Two", "of", "them"], ["are", "free", "now."]], hot: ["cold", "free", "now."], size: 0.107 }); scene.add(diary.root);
  // the first man and pod four: eyes
  const first = new Turning(dock.man);
  // the house
  const who = (i: number): RoomSpec => ({ empty: true, bare: true, right: i !== 1, wall: ["#2A68B0", "#8A2A8A", "#4A34B8"][i], quilt: [[PAL.orange, "#FFE8B0"], [PAL.pink, "#FFD0E8"], ["#00A878", "#B8FFD8"]][i] as [string, string], drapes: ["#E8A010", "#1A8AFF", "#E81E7A"][i], lump: 0.12 }), house = new Rooms(HOUSE, 3, 1, who), hide = new HidingPlaces([-PX, 0, PX]); hide.root.position.set(...HOUSE); scene.add(house.root, hide.root);
  const lawn = mesh(new THREE.CircleGeometry(70, 48), matte("#1C1890"), [HOUSE[0], HOUSE[1] - 0.16, HOUSE[2]], [-Math.PI / 2, 0, 0]); lawn.receiveShadow = true; scene.add(lawn);
  const guard = [4, 8].map((l, i) => { const c = islander(EXTRAS[l], 360 + i, "#14307A", "#E88410", true); scene.add(c.root); return c; }), stick = feverStick(); scene.add(stick); const beam = beamCone(); beam.renderOrder = 8; scene.add(beam); const bulb = halo("#FFE8B0", 0.9, 0); bulb.renderOrder = 10; scene.add(bulb);
  const near = [0, 3, 7].map((l, i) => { const c = islander(EXTRAS[l], 370 + i, ["#E0701A", "#1A9AE0", "#8A3AE0"][i], ["#FFF0D0", "#FDD43B", "#FFB0E0"][i], i === 1); scene.add(c.root); return c; }), sick = [6, 1, 9].map((l, i) => { const c = islander(EXTRAS[l % EXTRAS.length], 380 + i, ["#FFE0C8", "#F4F0FF", "#D8FFE8"][i], "#FF8A5A", false), h = halo("#FF3A20", 1.2, 0); h.renderOrder = 10; scene.add(c.root, h); return { c, h }; });
  const fever = new OddsDial([{ on: 37996, odds: 60, oddsAt: 38012, spin: 38008, land: W.n90, n: 90, off: 38094, color: PAL.pink }], 0.5); fever.root.position.set(HOUSE[0] - 8.75, HOUSE[1] + 2.0, HOUSE[2] + 1.2); fever.root.scale.setScalar(0.92); scene.add(fever.root);
  const mine = scene.children.filter((o) => !all.includes(o)), mk = mist.material.uniforms, v = new THREE.Vector3(), yAx = new THREE.Vector3(0, 1, 0);
  /** Cinder's run: [frame, x, hand up] */
  const RUN: [number, number, number][] = [[36690, podX(0) - 2.4, 0], [36716, podX(0) + 0.1, 1], [36738, podX(1), 1], [36760, podX(2), 1], [36784, podX(3), 1], [36812, podX(4), 1], [36850, podX(3) + 0.2, 1], [36900, podX(1) + 0.9, 0.2]];
  const runAt = (f: number): [number, number, number] => { for (let i = 1; i < RUN.length; i++) if (f < RUN[i][0]) { const a = RUN[i - 1], b = RUN[i], u = ss(f, a[0], b[0] - 6); return [lerp(a[1], b[1], u), lerp(a[2], b[2], ss(f, b[0] - 8, b[0])), u > 0.02 && u < 0.98 ? Math.sign(b[1] - a[1]) : 0]; } const e = RUN[RUN.length - 1]; return [e[1], e[2], 0]; };

  const update = (f: number) => {
    const [c0, c1, c2] = CUTS, tow = f < c0, wind = f >= c0 && f < c1, ice = f >= c1 && f < c2, home = f >= c2; if (tow) p14.update(f); else all.forEach((o) => (o.visible = keep.has(o))); mine.forEach((o) => (o.visible = false)); if (!tow) { set.isles[0].site.visible = set.isles[2].site.visible = false; J.root.visible = C.root.visible = L.root.visible = false; }
    const blink = ice ? ss(f, 37252, 37262) * (1 - ss(f, 37278, 37300)) : 0, drop = ice ? pulse(f, 37399, 12) + pulse(f, 37424, 12) : 0; stage.cam(KEYS, f, CUTS, { hand: tow ? 0.014 : wind ? 0.05 : 0.014, shake: (wind ? pulse(f, W.n13, 12) * 0.1 : 0) + drop * 0.03, near: 0.1 }); const px = camera.position;
    const mi = (a: number, c: number, b: number) => (f > a && f < b ? (f < c ? ss(f, a, c - 1) : 1 - ss(f, c + 3, b)) : 0), M: [number, string, string][] = [[mi(35876, c0, 35928), "#5A3AB0", "#0A0448"], [mi(36218, c1, 36276), "#FF6A7A", "#3A0A5A"], [mi(37894, c2, 37952), "#7AC8FF", "#1A2AB0"]], top = M.reduce((a, b) => (b[0] > a[0] ? b : a)); mist.visible = top[0] > 0.004; mk.k.value = top[0]; mk.t.value = f; mk.z.value = 0.9; (mk.a.value as THREE.Color).set(top[1]); (mk.b.value as THREE.Color).set(top[2]); const cover = top[0]; if (tow) { lens.aoK = 0.85 * (1 - cover); return; }

    // ── the second core ──
    if (wind) {
      const day = ss(f, 36118, 36172), lamp = ss(f, W.back - 6, W.back + 12), on = ss(f, W.n13 - 1, W.n13 + 14), open = ss(f, W.hidden - 4, W.hidden + 34), up = ss(f, W.backup - 2, W.at + 14); stage.world(f, { open: true, night: lerp(0.96, 0.3, day), tide: -0.6, lit: 0.6 * lamp, show: (i) => i > 0, lamps: [0, 0.3 * (1 - day), lamp, 0], beam: 1.6, stars: 0.9 * (1 - day), time: 92000 + 3000 * day, glint: [0, 0.4, lamp, 0] }); stone.mesh.visible = true; stone.update(stone.n + 30); cable.root.visible = true; cable.update(f, 0, 35806, 1);
      core.root.visible = true; core.update(f, open, up, Math.max(0.12 * up, on)); back.update(f); back.root.lookAt(px);
      stage.key([CX + HT[0], HT[1], HT[2]], 34, lerp(0.5, 1.7, day), day > 0.3 ? "#FFD8A8" : "#7A8CFF", { dir: [lerp(-0.4, 0.6, day), 0.55, 0.5], moon: 0.5, hemi: lerp(0.34, 0.7, day) }); stage.rig([[CX + HT[0] + 3, HT[1] + 4, HT[2] + 6], 9 * (1 - day), "#B0A8FF"], [[CX + HUB[0] + 2, HUB[1] + 1, HUB[2] + 8], 70 * on * (1 - day), PAL.pink], null); stage.film({ ao: 0.8, cover, exposure: 1.06 }); return;
    }

    // ── the warm cold store ──
    if (ice) {
      stage.world(f, { open: false, night: 0.8, tide: 0 }); cold.root.visible = kit.root.visible = true; cold.folk.forEach((q) => (q.root.visible = false)); const saveAt = [1e9, 36744, 36766, 1e9, 36818], warm = ss(f, 36540, 36680), late = [W.late, 1e9, 1e9, W.two - 4, 1e9], cool = saveAt.map((a) => ss(f, a, a + 40)), eye = [0, 3].map((i) => ss(f, late[i], late[i] + 14)), gone = f > 37270;
      const lit = [0, 1, 2, 3, 4].map((i) => (i === 0 || i === 3 ? 0.04 : 0.04 + 0.96 * cool[i])), fr = [0, 1, 2, 3, 4].map((i) => lerp(0.56, 0.1, warm) + (0.46 * warm) * cool[i]); cold.update(f, 0, lit, 0, fr.map((q, i) => ((i === 0 || i === 3) && gone ? 0.0 : q))); const flick = 1 - blink; cold.key.intensity = (3 + 10 * ss(f, 36740, 36830)) * flick; cold.back.intensity = 7 * flick;
      cold.panes.forEach((g, i) => { const op = i === 0 ? ss(f, 37000, 37024) : i === 3 ? ss(f, 37008, 37032) : 0; g.position.y = 1.42 + 2.5 * op; });
      const temp = f < 36540 ? 4.2 * clamp01((f - 36262) / 190) : f < 36700 ? lerp(4.2, 9, clamp01((f - 36540) / 130)) : lerp(9, 0, ss(f, 36744, 36860)), red = f < 36820 ? 1 : 0.35 * (1 - ss(f, 37240, 37262)); kit.update(f, temp, f < 36812 ? ss(f, 36262, 36276) * (1 - ss(f, 36780, 36796)) : 0, [podX(2) - 0.1, f > 36390 && f < 36560 ? 2.05 : 3.62, f > 36390 && f < 36560 ? 0.96 : -1.35], clamp01((f - 36470) / 190) * (f < 37300 ? 1 : 0.5), [f > 36948 ? -1 : 0.1, 0.1 + 0.9 * cool[1], 0.1 + 0.9 * cool[2], f > 36984 ? -1 : 0.1, 0.1 + 0.9 * cool[4]], red * flick);
      kit.plates.forEach(({ g }, i) => { const z = i === 0 ? pulse(f, W.one, 26) : 0; g.scale.setScalar(1 + 0.16 * z); });
      // five people
      const stand = (c: typeof dock.man, i: number, s: number) => { const w = warm * (1 - cool[i]), tw = w * Math.sin(f * 1.3 + i * 2) * 0.014, li = i === 0 || i === 3 ? eye[i ? 1 : 0] : 0, step = i === 0 ? ss(f, 37128, 37180) : 0; c.root.visible = !((i === 0 || i === 3) && gone); c.root.position.set(COLD[0] + podX(i), COLD[1] + 0.27, COLD[2] + POD_Z - 0.02 + 0.22 * step); c.root.quaternion.setFromAxisAngle(yAx, [0.1, -0.08, 0.06, -0.12, 0.1][i]); c.pose({ spine: [0.03 + 0.08 * li, tw * 2, 0.1 * li], head: [lerp([0.14, 0.2, 0.18, 0.1, 0.22][i], -0.06, li) + tw, lerp([0.12, -0.14, 0.1, -0.1, 0.16][i], 0.06, li), 0.04 + 0.2 * li], shL: [lerp([0.62, 0.5, 0.3, 0.7, 0.2][i], 0.5, li), -0.5 * (1 - li), 0.1], elL: lerp(1.1, 0.5, li), shR: [lerp([0.16, 0.2, 0.55, 0.15, 0.6][i], i === 0 ? 1.15 * step : 0.3, li), (i > 1 ? 0.4 : 0) * (1 - li), -0.1], elR: lerp([0.5, 0.45, 1.1, 0.4, 1.15][i], 0.45, li) }); if (li > 0.4) c.live(f + 30); else c.live(shutEye(s)); };
      stand(dock.man, 0, dock.man.seed); turns[0].set(0.3, 0, 0.34 * (1 - warm)); first.set(0.3 + 0.7 * eye[0], eye[0], 0.34 * (1 - warm)); dock.wrap.visible = !gone; dock.update(f, { on: 0, show: 0.1 * (1 - eye[0]), cuff: 0.05 }); stand(watch[2], 1, watch[2].seed); guardTurn.set(0.3, 0, lerp(0.34, 0.06, warm) + 0.28 * warm * cool[1]); pods14.forEach(({ c, t, seed }, i) => { const p = i + 2; stand(c, p, seed); t.set(0.3 + (p === 3 ? 0.7 * eye[1] : 0), p === 3 ? eye[1] : 0, lerp(0.34, 0.04, warm) + 0.3 * warm * cool[p]); });
      hold.update(f); hold.root.lookAt(px);
      // Cinder
      const id = idle(f, 2); if (f > 36688 && f < 36960) { const [x, h, mv] = runAt(f), gait = stride(f * 0.5, 1.25); C.root.visible = true; C.root.position.set(COLD[0] + x, COLD[1] + 0.02, COLD[2] - 0.55); C.root.rotation.set(0, mv ? mv * 1.35 : Math.PI, 0); C.pose(blendPose(mv ? { ...gait, spine: [0.22, 0, 0] } : id, { ...(mv ? gait : id), shL: [1.5, 0, 0.2], elL: 0.2, curlL: 0.1, shR: [1.45, 0, -0.2], elR: 0.25, curlR: 0.1, spine: [0.16, 0, 0] }, h * (mv ? 0.3 : 1))); C.power(1); C.live(f, { blink: false }); } else if (f > 37560) { const talk = f > W.w[0] && f < W.wEnd ? 1 : 0; C.root.visible = true; C.root.position.set(COLD[0] + podX(1) + 0.55, COLD[1] + 0.02, COLD[2] + 0.1); C.root.rotation.set(0, 0.32, 0); C.pose({ ...id, head: [0.3 - 0.22 * ss(f, 37836, 37862), 0.08 * Math.sin(f / 60), 0.03], spine: [0.07, 0, 0], shL: [0.62, 0, 0.16], elL: 1.2, wrL: [0, -1.2, 0], curlL: 0.35, shR: [0.12, 0, -0.16], elR: 0.35 }); C.power(1); C.live(f, { blink: false, talk: talk * (0.4 + 0.4 * Math.sin(f * 0.5)) }); }
      jets.forEach((s, i) => { const which = i % 5, a = [36718, 36740, 36762, 36786, 36814][which], t = (f - a - (i % 6) * 5) / 34; s.visible = t > 0 && t < 1; const q = (s.material as THREE.SpriteMaterial); q.opacity = 0.5 * (1 - t) * Math.min(1, t * 6); s.position.set(COLD[0] + podX(which) + (rnd(i) - 0.5) * (0.3 + 1.2 * t), COLD[1] + 1.3 + (rnd(i * 3) - 0.5) * (0.4 + 1.6 * t), COLD[2] - 1.2 - 0.5 * t); s.scale.setScalar(0.4 + 1.5 * t); });
      // the rule
      const ro = ss(f, 37290, 37300) * (1 - ss(f, 37560, 37590)), T = [W.one2, W.rule - 10, W.rule, W.rule + 12]; rule.root.visible = ro > 0.01; rule.update(f, (i) => clamp01(sp(f, T[i], "SNAPPY_POP")) * ro, (i) => (i === 0 ? f - 37399 : i === 1 ? f - 37424 : -1));
      diary.update(clamp01(sp(f, W.writes - 4, "SNAPPY_POP")) * (1 - ss(f, 37896, 37910)), W.w.map((a) => clamp01(sp(f, a - 3, "SNAPPY_POP")))); diary.root.position.set(COLD[0] + podX(3) - 0.45, COLD[1] + 1.72 + 0.012 * Math.sin(f / 46), COLD[2] + 0.1); diary.root.rotation.set(0, -0.14, 0); diary.root.scale.setScalar(1.2);
      stage.key([COLD[0], COLD[1] + 1, COLD[2]], 8, 0, "#9AA8FF", { open: false, hemi: 0.24 * flick, env: 0.42 * flick }); stage.rig([[COLD[0] + (f > 37560 ? podX(1) + 1.7 : runAt(f)[0]), COLD[1] + 2.8, COLD[2] + 1.2], f > 36690 && (f < 36960 || f > 37560) ? 5 : 0, PAL.pink], [[COLD[0] + (f > 37020 && f < 37262 ? podX(0) + 0.8 : podX(2)), COLD[1] + 2.6, COLD[2] + 1.8], (f > 37020 && f < 37262 ? 4 : 3) * flick, f > 37020 && f < 37262 ? "#E8F0FF" : "#FF7A8A"], [[COLD[0] + 1.5, COLD[1] + 4.0, COLD[2] + 5], [COLD[0] + 0.2, COLD[1] + 1.3, COLD[2] - 1.6], 13 * flick, "#D8D4FF"]); stage.film({ ao: 0.3, cover, fade: 0.94 * blink, vignette: 0.72 }); return;
    }

    // ── the fever patrol ──
    if (home) {
      stage.world(f, { open: false, night: 0.92, tide: 0, sky: true, stars: 0.8, time: 96000 }); house.root.visible = hide.root.visible = lawn.visible = true; house.update(f, 0); for (let i = 0; i < 3; i++) house.scan.value[i] = -1; const X = walk(f), go = f > 38092 && f < 38314 ? 1 : 0, peek = ss(f, W.nobody - 6, W.nobody + 26), H = (x: number, y: number, z: number): V3 => [HOUSE[0] + x, HOUSE[1] + y, HOUSE[2] + z], at = [-PX + 1.35, 1.35, PX - 1.2], hush = (x: number) => 1 - clamp01((Math.abs(X - x) - 1.4) / 1.6); hide.update(f, peek, hush(at[1]));
      guard.forEach((c, i) => { const x = X - i * 1.5, ph = f * 0.19 + i * 1.5, s = Math.sin(ph) * go, side = Math.sin(f * 0.045 + i * 2); c.root.visible = true; c.root.position.set(...H(x, 0.02, 0.35 + 0.35 * i)); c.root.rotation.set(0, go ? Math.PI / 2 + 0.35 * Math.max(0, side) : lerp(0.5, Math.PI / 2, ss(f, 38078, 38094)) + 0.2 * i, 0); c.pose({ spine: [0.05, 0, 0], head: [0.04, (go ? 0.9 : 0.3) * side, 0], shL: i ? [0.4 - 0.4 * s, 0, 0.1] : [1.1, 0, 0.1], elL: i ? 0.5 : 0.9, shR: i ? [1.25, 0.25, 0] : [0.4 + 0.4 * s, 0, -0.1], elR: i ? 0.35 : 0.5, legL: 0.5 * s, legR: -0.5 * s, knL: 0.1 + 0.6 * Math.max(0, Math.cos(ph)) * go, knR: 0.1 + 0.6 * Math.max(0, -Math.cos(ph)) * go }); c.live(f + i * 30); });
      guard[0].joint("elL").localToWorld(v.set(0, -0.24, 0.03)); stick.visible = true; stick.position.set(v.x, HOUSE[1] + 0.02 + 0.02 * Math.abs(Math.sin(f * 0.19)) * go, v.z); stick.rotation.set(0, 0.1, 0.03 * Math.sin(f * 0.1)); guard[1].joint("elR").localToWorld(v.set(0, -0.26, 0.05)); beam.visible = bulb.visible = true; beam.position.copy(v); bulb.position.copy(v); (bulb.material as THREE.SpriteMaterial).color.set("#FFE8B0").multiplyScalar(0.9); const aim = new THREE.Vector3(v.x + 2.6 + 1.2 * Math.sin(f * 0.05), HOUSE[1] + 1.2 + 0.5 * Math.sin(f * 0.07), HOUSE[2] - 2.6).sub(v).normalize(); beam.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), aim); (beam.material as THREE.ShaderMaterial).uniforms.k.value = 0.5;
      near.forEach((c, i) => { const x = [-PX - 0.3, -0.55, PX + 0.75][i], d = Math.abs(X - x), shrug = clamp01(1.4 - d / 2.4); c.root.visible = true; c.root.position.set(...H(x, 0.02, -0.75)); c.root.rotation.set(0, Math.atan2(X - x, 1.4) * 0.6, 0); c.pose({ spine: [-0.03 * shrug, 0, 0], head: [-0.04, 0.12 * Math.sin(f * 0.04 + i), 0.16 * shrug], shL: [0.35 + 0.4 * shrug, 0, 0.2 + 0.35 * shrug], elL: 0.4 + 1.1 * shrug, shR: [0.35 + 0.4 * shrug, 0, -0.2 - 0.35 * shrug], elR: 0.4 + 1.1 * shrug }); c.live(f + i * 44); });
      sick.forEach(({ c, h }, i) => { const p: V3 = [[-PX + 1.3, 0.02, -3.2], [1.06, 0.12, -2.95], [PX - 1.25, 0.0, -1.0]][i] as V3, out = peek * [0.35, 0.28, 0.1][i], kk = (1 - 0.85 * hush(at[i])) * (0.75 + 0.25 * Math.sin(f * 0.12 + i)); c.root.visible = i < 2 || f > W.nobody - 4; c.root.position.set(...H(p[0] - (i === 0 ? out : i === 1 ? out * 0.4 : 0), p[1] - (i === 2 ? 0.5 - 0.5 * peek : 0), p[2] + (i === 1 ? out : 0))); c.root.rotation.set(0, [-0.3, 0.1, 0.4][i], 0); c.pose({ sit: i === 2 ? 0.9 : 0, spine: [0.1, 0, 0], head: [0.06, 0.3 * peek * Math.sin(f * 0.08 + i), 0], shL: [0.9, -0.5, 0.1], elL: 1.5, shR: [0.9, 0.5, -0.1], elR: 1.5 }); c.live(f + i * 25); h.visible = true; v.set(0, 0.08, 0.14); if (c.root.visible) { c.head.localToWorld(v); h.position.copy(v); } else h.position.set(...H(p[0], 0.5, p[2] + 0.5)); (h.material as THREE.SpriteMaterial).color.set("#FF3A20").multiplyScalar(1.1 * kk); });
      fever.update(f); fever.root.lookAt(px); stage.key(H(0, 1.6, -0.5), 11, 0.55, "#8A9CFF", { open: false, hemi: 0.36, env: 0.36 }); stage.rig([H(clamp01((X + 8) / 16) * 12 - 6, 2.4, -0.6), 7, "#FFD8A0"], [H(-9, 2.6, 2.4), 8, PAL.azure], [H(X, 5.2, 6.5), H(X, 1.2, -1), 16, "#E8E0FF"]); stage.film({ ao: 0.4, cover, vignette: 0.7 });
    }
  };
  return { scene, camera, lens, update, late: () => {}, set: { ...set, core, thaw: kit, rule, house15: house } };
}
