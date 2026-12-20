/**
 * Part 18 (42790 to 45230): somebody says yes.
 *   Juniper lets go of the switch and lifts a telephone → (green mist) the call runs as a light over the roofs into one window → (warm mist) the chair at home; the finger dial is the dice ring: 31; in the window the far lamp comes on
 *   → (flash) the beam, the horde peels off the ferry wall → (green mist) the diary beside a switch that is on
 *   → (shutter) Ledger throws coins from the tower, a hundred lanterns come back to the wall → (dust) the shelter nobody finished comes down
 *   → (cape) Cinder's ring: sixteen lanterns go out, eight turn lime, drones lift eight away → (cold mist) the long gallery, eight doors: 7, eleven lit
 *   → (cloud) the humans vote Dorran back into the box, the square closes round the one it left alone → (dawn mist) their wall, the whole night, until the sun.
 */
import * as THREE from "three";
import { clamp01, lerp, pulse, rnd, sp, ss, type Key } from "../../mars-air/three/anim";
import { COUNCIL } from "../../mars-air/three/colonist";
import { makeCoin } from "../../mars-air/three/company";
import { Diary } from "../../mars-air/three/diary";
import { halo, label, matte, mesh, setGlow } from "../../mars-air/three/mats";
import { blendPose } from "../../mars-air/three/robot";
import { W18 as W } from "../cues";
import { PAL } from "../palette";
import { fellGate } from "../part13/world";
import { createPart17, KEYS as KEYS17 } from "../part17/world";
import { Bag, unitBox } from "../three/bag";
import { courtY } from "../three/dayone";
import { Crowd, LIVE_COATS } from "../three/figures";
import { islander, ROOM } from "../three/lamproom";
import { CallLine, gateCrates, HALL, hallX, PodHall, receiver, Shelter, WallPhone } from "../three/lastnight";
import { Swarm } from "../three/nightwatch";
import { OddsDial } from "../three/oddsdial";
import { atWall, siteY, WALL_A, WALL_R, WALL_YAW } from "../three/siege";
import { idle, key as k, type V3 } from "../three/stage";
import { GATE, outside } from "../three/steelwall";
import { heightAt, ISLE_X, LH } from "../three/terrain";

export const CUTS = [42984, 43054, 43420, 43630, 43952, 44156, 44478, 44758, 44946, 45104];
const JX = ISLE_X.juniper, LX = ISLE_X.ledger, CX = ISLE_X.cinder, HX = ISLE_X.humans, LAST = KEYS17[KEYS17.length - 1], HOME: V3 = [0, -17500, 0], SQL: V3 = [LX, 7.05, 4], SQ: V3 = [HX, 7.05, -9];
const at0 = (o: V3) => (f: number, p: V3, l: V3, fov: number) => k(f, [o[0] + p[0], o[1] + p[1], o[2] + p[2]], [o[0] + l[0], o[1] + l[1], o[2] + l[2]], fov), rm = at0(ROOM), jk = at0([JX, 0, 0]), hm = at0(HOME), sh = at0(SQL), hl = at0(HALL), ek = at0(SQ), wj = (f: number, p: V3, l: V3, fov: number) => k(f, atWall(JX, ...p), atWall(JX, ...l), fov), gt = (x0: number) => (f: number, d: number, y: number, s: number, ld: number, ly: number, ls: number, fov: number) => k(f, outside(x0, d, y, s), outside(x0, ld, ly, ls), fov), gl = gt(LX), gh = gt(HX);
/** Cinder's ring on its south side: s along the wall from its middle, d outwards */
const ringP = (s: number, y: number, d: number): V3 => { const a = Math.PI / 2 + 0.085 - s / WALL_R; return [CX + Math.cos(a) * (WALL_R + d), y, Math.sin(a) * (WALL_R + d)]; }, cr = (f: number, p: V3, l: V3, fov: number) => k(f, ringP(...p), ringP(...l), fov);
export const KEYS: Key[] = [
  ...KEYS17.filter((q) => q.f >= 42680), { f: 42800, v: LAST.v },
  rm(42868, [0.35, 2.0, -4.5], [0.2, 1.5, -1.6], 45),
  rm(42940, [0.2, 1.95, -4.3], [0.42, 1.5, -1.7], 45),
  rm(42983, [0.35, 2.0, -3.9], [0.5, 1.5, -1.7], 45),
  jk(42984, [150, 92, -158], [104, 44, -104], 48),
  jk(43053, [58, 34, -78], [24, 15, -32], 46),
  // at home
  hm(43054, [1.9, 1.95, 3.6], [0.1, 1.5, -1.9], 46),
  hm(43120, [0.5, 1.72, 1.25], [-0.3, 1.58, -1.9], 44),
  hm(43250, [0.25, 1.68, 0.75], [-0.34, 1.6, -1.9], 43),
  hm(43330, [0.5, 1.72, 1.0], [-0.1, 1.58, -1.9], 44),
  hm(43400, [1.15, 1.72, 0.4], [1.3, 1.78, -2], 42),
  hm(43419, [1.25, 1.75, -0.2], [1.34, 1.82, -2], 42),
  // the beam
  wj(43420, [-22, 14, 26], [12, 9, 3], 54),
  wj(43500, [-19, 14, 26], [12, 9, 3], 53),
  wj(43629, [-13, 13, 27], [12, 9, 2], 51),
  rm(43630, [0.5, 2.1, -5.2], [0.0, 1.55, -1.4], 46),
  rm(43720, [0.04, 1.85, -4.75], [-0.05, 1.5, -1.5], 45),
  rm(43951, [-0.05, 1.8, -4.45], [-0.08, 1.5, -1.5], 45),
  // the guards come back
  gl(43952, 23, 10.2, -9, 0, 12.2, 2, 49),
  gl(44040, 20, 10.4, -7, 0, 11.4, 3, 48),
  gl(44155, 24, 8.6, -8, 0, 9.6, 1, 49),
  // the shelter
  sh(44156, [-7.6, 3.9, 12.6], [0, 2.5, 0], 54),
  sh(44270, [-5.0, 3.3, 11.9], [0, 2.8, 0], 54),
  sh(44330, [-4.4, 4.2, 12.2], [0, 2.2, 0], 54),
  sh(44477, [-2.4, 7.0, 12.8], [0, 1.2, 0], 54),
  // Cinder's ring
  cr(44478, [-19, 16.0, 17], [0, 14.6, 0], 48),
  cr(44600, [-12, 16.2, 15], [0, 14.6, 0], 47),
  cr(44690, [-7, 16.6, 13], [1, 15.2, 0], 47),
  cr(44757, [-5, 18.5, 14], [3, 21.5, 0], 49),
  // eleven
  hl(44758, [hallX(4), 1.8, 4.6], [hallX(6), 1.6, -2], 48),
  hl(44830, [hallX(8), 1.82, 5.2], [hallX(8), 1.7, -2], 48),
  hl(44908, [hallX(8) + 0.2, 1.85, 5.8], [hallX(8), 1.8, -1], 48),
  hl(44945, [hallX(7), 2.0, 8.4], [hallX(6.6), 1.7, -2], 50),
  // the humans
  ek(44946, [5.4, 4.6, 13.4], [0.4, 3.2, 0], 47),
  ek(45006, [3.0, 3.7, 10.2], [0, 3.4, -0.6], 46),
  ek(45040, [3.4, 4.0, 12.2], [0.5, 2.6, 2.6], 47),
  ek(45103, [3.6, 4.4, 13.6], [1.0, 1.6, 6.2], 45),
  gh(45104, 21, 6.4, 8, 0, 6.6, 0, 49),
  gh(45160, 18.5, 6.8, 5, 0, 7.0, 0, 48),
  gh(45230, 19.5, 8.4, 2, 0, 8.2, -1, 48),
];

export function createPart18(env: THREE.Texture) {
  const p17 = createPart17(env), { scene, camera, lens, set } = p17, { stage, J, C, L, mist, cloth, shutter, cont, ferry, room, isles, sw, horde17, crew17, wall, stone, scrap, guards8, election, mayor, cold } = set, all = [...scene.children], keep = stage.keep(); [J, C, L].forEach((b) => keep.add(b.root));
  // the call
  const post = new WallPhone(); post.root.position.set(ROOM[0] + 1.02, ROOM[1] + 1.36, ROOM[2] - 1.62); post.root.rotation.y = Math.PI - 0.12; post.root.scale.setScalar(0.5); scene.add(post.root); const pillar = mesh(new THREE.CylinderGeometry(0.09, 0.13, 1.1, 20), matte("#2A1A90"), [ROOM[0] + 1.02, ROOM[1] + 0.55, ROOM[2] - 1.55]); scene.add(pillar); const recJ = receiver(), recW = receiver(); scene.add(recJ, recW);
  const line = new CallLine([[JX + 118, 66, -120], [JX + 98, 32, -94], [JX + 78, 20, -72], [JX + 58, 18, -54], [JX + 40, 17, -42], [JX + 25, 14.5, -33]]); scene.add(line.root);
  const home = new THREE.Group(); home.position.set(...HOME); { const b = new Bag(); for (let i = 0; i < 9; i++) b.add(unitBox(), i % 2 ? "#5A2C8C" : "#66349A", { p: [0, -0.04, -2 + i * 0.8], s: [9, 0.08, 0.78] }); b.add(unitBox(), "#3A4CC0", { p: [0, 1.8, -2.2], s: [9, 3.7, 0.12] }).add(unitBox(), "#E4E0FF", { p: [0, 0.98, -2.11], s: [9, 0.06, 0.08] }).add(unitBox(), "#32349E", { p: [0, 0.5, -2.13], s: [9, 0.92, 0.05] }); for (let i = 0; i < 15; i++) b.add(unitBox(), "#3E40B0", { p: [-4.2 + i * 0.6, 0.52, -2.1], s: [0.46, 0.66, 0.03] }); for (const x of [0.62, 1.34, 2.06]) b.add(unitBox(), "#F0EEFF", { p: [x, 1.82, -2.08], s: [0.07, 1.5, 0.08] }); for (const y of [1.08, 1.82, 2.56]) b.add(unitBox(), "#F0EEFF", { p: [1.34, y, -2.08], s: [1.5, 0.07, 0.08] }); for (let i = 0; i < 8; i++) b.add(new THREE.CylinderGeometry(0.06, 0.08, 1.9, 8), i % 2 ? "#E8A010" : "#C8840A", { p: [i < 4 ? 0.2 + i * 0.1 : 2.18 + (i - 4) * 0.1, 1.78, -2.0] }); b.add(unitBox(), "#FDD43B", { p: [-1.9, 2.0, -2.12], s: [0.7, 0.9, 0.04] }).add(unitBox(), "#E81E7A", { p: [-1.9, 2.0, -2.09], s: [0.58, 0.78, 0.02] }).add(unitBox(), "#7A3A86", { p: [2.9, 0.4, -1.4], s: [0.7, 0.8, 0.7] }).add(new THREE.CylinderGeometry(0.12, 0.24, 0.3, 20), "#FFE0A0", { p: [2.9, 1.2, -1.4] }); const o = new THREE.Mesh(b.geo(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, envMapIntensity: 0.35 })); o.castShadow = o.receiveShadow = true; home.add(o); } scene.add(home);
  const pane = mesh(new THREE.PlaneGeometry(1.44, 1.46), new THREE.ShaderMaterial({ uniforms: { k: { value: 0 } }, vertexShader: `varying vec2 q; void main(){ q = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`, fragmentShader: `varying vec2 q; uniform float k; void main(){ vec3 c = mix(vec3(.10,.02,.30), vec3(.01,.01,.14), smoothstep(.1,.9,q.y)); float h = .24+.05*sin(q.x*9.)+.03*sin(q.x*23.); if(q.y<h) c = vec3(.01,.02,.10); vec2 l = vec2(.74,.66); float tw = step(abs(q.x-l.x), .035+.05*(l.y-q.y))*step(.22,q.y)*step(q.y,l.y); c = mix(c, mix(vec3(.16,.18,.5), vec3(.35,.8,.6), k), tw); float d = length((q-l-vec2(0.,.03))*vec2(1.,1.)); c += vec3(.35,1.,.45)*k*(exp(-d*18.)*3.4+exp(-d*5.)*1.1); float b = abs((q.y-l.y-.03)-(q.x-l.x)*.12); c += vec3(.2,.9,.45)*k*exp(-b*22.)*.5; gl_FragColor = vec4(c,1.);\n#include <colorspace_fragment>\n }` }), [1.34, 1.82, -2.12]) as THREE.Mesh; home.add(pane);
  const phone = new WallPhone(); phone.root.position.set(-0.35, 1.62, -1.98); home.add(phone.root); const chair = islander(COUNCIL[3], 440, "#FFE0F0", "#8A3AE0", false); chair.root.position.set(-1.15, 0.02, -1.2); home.add(chair.root); const ask = new OddsDial([{ on: 43140, odds: 60, oddsAt: 43158, spin: 43166, land: W.n31, n: 31, off: 43330, color: PAL.lime }], 0.5); ask.root.position.set(-0.35, 1.62, -1.7); ask.root.scale.setScalar(0.52); home.add(ask.root);
  const dJ = new Diary({ title: "JUNIPER · PRIVATE DIARY", day: "DAY 100", main: PAL.green, lite: PAL.lime, paper: [0.0, 0.1, 0.1], rows: [["I", "could", "have"], ["done", "it", "alone."], ["I", "wanted", "someone"], ["to", "say", "yes."]], hot: ["alone.", "yes."], size: 0.128 }); scene.add(dJ.root);
  // Ledger
  const crates = gateCrates(), yaw = Math.atan2(GATE.out.x, GATE.out.z); crates.position.set(...outside(LX, 0, GATE.at.y, 0)); crates.rotation.y = yaw; scene.add(crates); const guards = [0, 1].map((q) => new Crowd(50, false, q ? 0 : 3, ["#14307A", "#1A50E0", "#2A2A90", "#E88410"])); guards.forEach((q) => scene.add(q.mesh)); const lan = Array.from({ length: 100 }, () => { const h = halo(PAL.sun, 1.1, 0); h.renderOrder = 10; scene.add(h); return h; }), coins = Array.from({ length: 34 }, () => { const c = makeCoin(); c.scale.setScalar(1.5); scene.add(c); return c; });
  const shelter = new Shelter(); shelter.root.position.set(...SQL); scene.add(shelter.root); const folk = [0, 1, 2].map((q) => new Crowd(24, false, q, LIVE_COATS)); folk.forEach((q) => scene.add(q.mesh)); const six = Array.from({ length: 6 }, () => { const h = halo(PAL.sun, 1.6, 0); h.renderOrder = 10; scene.add(h); return h; });
  // Cinder
  const line24 = [0, 1].map((q) => new Crowd(12, false, q * 3, ["#B0149A", "#D81E7A", "#8A1FD0"])); line24.forEach((q) => scene.add(q.mesh)); const l24 = Array.from({ length: 24 }, () => { const h = halo(PAL.sun, 1.5, 0); h.renderOrder = 10; scene.add(h); return h; }), BIT = [2, 5, 8, 11, 14, 17, 20, 22], up = (i: number, f: number): V3 => { const s = -17 + BIT[i] * 1.5, u = ss(f, 44700 + i * 4, 44780 + i * 4); const p = stoneTop(s); return [p[0] + 3 * u, p[1] + 12 * u * u, p[2] + 4 * u]; }, stoneTop = (s: number): V3 => { const a = Math.PI / 2 + 0.085 - s / WALL_R; let r = a - WALL_A; while (r > Math.PI) r -= 2 * Math.PI; while (r < -Math.PI) r += 2 * Math.PI; return stone.top(r * WALL_R, 0); }; const lift = new Swarm(24, (i, f, o) => { const g = up(Math.floor(i / 3), f), q = i % 3; o.set(g[0] + [-0.5, 0.5, 0][q], g[1] + 2.0, g[2] + [-0.35, -0.35, 0.45][q]); }, 1.0); scene.add(lift.root);
  const hall = new PodHall(cold); scene.add(hall.root); const seven = new OddsDial([{ on: 44822, odds: 70, oddsAt: 44838, spin: 44834, land: W.n7, n: 7, off: 44936, color: PAL.cyan }], 0.5); seven.root.position.set(HALL[0] + hallX(8), HALL[1] + 1.95, HALL[2] + 1.0); seven.root.scale.setScalar(1.25); scene.add(seven.root);
  // the humans
  const ill = islander(COUNCIL[1], 331, "#F4F0FF", "#FF8A5A", false); ill.root.position.set(SQ[0] + 1.0, SQ[1], SQ[2] + 6.6); scene.add(ill.root); const town = [0, 1, 2].map((q) => new Crowd(44, false, q, LIVE_COATS)); town.forEach((q) => scene.add(q.mesh)); const note = label("VOTED OUT", 0.62, PAL.lime, 1.6, 900, 4); scene.add(note);
  const mine = scene.children.filter((o) => !all.includes(o)), mk = mist.material.uniforms, v = new THREE.Vector3(), FY = Math.max(siteY(0, 1.1), siteY(6, 1.1), siteY(-6, 1.1));
  const hold = (r: THREE.Group, bot: THREE.Object3D, x: number, y: number, z: number, rot: V3) => { v.set(x, y, z); bot.localToWorld(v); r.position.copy(v); bot.getWorldQuaternion(r.quaternion); r.rotateX(rot[0]); r.rotateY(rot[1]); r.rotateZ(rot[2]); };

  const OUT = W.dorran + 4;
  const update = (f: number) => {
    const [c0, c1, c2, c3, c4, c5, c6, c7, c8, c9] = CUTS, sit = f < c0, wire = f >= c0 && f < c1, hom = f >= c1 && f < c2, beam = f >= c2 && f < c3, dia = f >= c3 && f < c4, led = f >= c4 && f < c5, she = f >= c5 && f < c6, rin = f >= c6 && f < c7, pod = f >= c7 && f < c8, sqr = f >= c8 && f < c9, dawn = f >= c9;
    if (sit) p17.update(f); else all.forEach((o) => (o.visible = keep.has(o))); mine.forEach((o) => (o.visible = false)); if (!sit) { isles[0].site.visible = isles[2].site.visible = false; J.root.visible = C.root.visible = L.root.visible = false; } J.root.scale.setScalar(1); L.root.scale.setScalar(1); C.root.scale.setScalar(1);
    const th = (a: number[]) => a.reduce((s, h) => s + pulse(f, h, 11), 0), hit = beam ? th([43430, 43452]) : led ? th([44052, 44076, 44100, 44126]) : rin ? th([44500, 44524, 44548, 44580]) : dawn ? th([45112, 45126]) : 0, crash = she ? pulse(f, 44290, 16) + pulse(f, 44306, 16) : 0;
    stage.cam(KEYS, f, CUTS, { hand: wire ? 0.2 : hom || sit || dia || pod ? 0.013 : 0.05, shake: hit * 0.1 + crash * 0.26 + (sqr ? pulse(f, OUT, 9) * 0.07 : 0), near: wire ? 1 : 0.1 }); const px = camera.position;
    const mi = (a: number, c: number, b: number) => (f > a && f < b ? (f < c ? ss(f, a, c - 1) : 1 - ss(f, c + 3, b)) : 0), M: [number, string, string][] = [[mi(42970, c0, 43010), "#B8FFB0", "#0A4A5A"], [mi(43038, c1, 43078), "#FFD890", "#6A2A7A"], [mi(43408, c2, 43452), "#E8FFE0", "#3AE87A"], [mi(43614, c3, 43660), "#B8FFB0", "#0A4A5A"], [mi(44138, c5, 44186), "#FFC88A", "#4A1E7A"], [mi(44742, c7, 44784), "#9AE4FF", "#1448C8"], [mi(44930, c8, 44974), "#7AC8FF", "#1A2AB0"], [mi(45088, c9, 45132), "#B0C8FF", "#2A1A8A"]], top = M.reduce((a, b) => (b[0] > a[0] ? b : a)); mist.visible = top[0] > 0.004; mk.k.value = top[0]; mk.t.value = f; mk.z.value = 0.9; (mk.a.value as THREE.Color).set(top[1]); (mk.b.value as THREE.Color).set(top[2]);
    const wipe = f < c4 && f > c4 - 18 ? 1 - Math.pow(clamp01((f - c4 + 17) / 15), 2) : f >= c4 && f < c4 + 22 ? -ss(f, c4 + 2, c4 + 20) : 1; shutter.set(wipe); const cur = f > c6 - 20 && f < c6 + 26 ? (f < c6 ? ss(f, c6 - 18, c6 - 2) : 1 - ss(f, c6 + 3, c6 + 25)) : 0; cloth.set(cur, f, false, "#8A0E6A", "#1A0440", "#FF6AC8"); const cover = Math.max(top[0], shutter.mesh.visible ? 1 - Math.min(1, Math.abs(wipe)) : 0, cur);

    // ── Juniper does not light it ──
    if (sit) {
      const on = f > 42790; post.root.visible = pillar.visible = f > 42718; post.update(f, 0, f > 42958 ? 1 : 0, 0); if (on) { const id = idle(f, 0), back = ss(f, 42800, 42838), no = ss(f, W.light - 10, W.light + 8) * (1 - ss(f, 42916, 42936)), call = ss(f, 42926, 42956), ear = ss(f, 42958, 42976); J.root.visible = true; J.root.position.set(ROOM[0] + 0.62, ROOM[1] + 0.03, ROOM[2] - 1.28); J.root.rotation.set(0, lerp(2.5, 2.2, call) + 0.5 * (1 - back), 0); let p = blendPose(id, { ...id, head: [0.26, 0.5, 0], spine: [0.05, 0, 0] }, back * (1 - call)); p = blendPose(p, { ...id, head: [0.12, 0.35 * Math.sin(f * 0.22), 0] }, no * 0.8); p = blendPose(p, { ...id, shR: [1.2, 0.25, 0], elR: 0.6, curlR: 0.8, head: [0.1, -0.25, 0] }, call * (1 - ear)); p = blendPose(p, { ...id, shR: [1.35, -0.2, -0.35], elR: 2.05, curlR: 0.8, head: [0.02, 0, 0.08] }, ear); J.pose(p); J.power(1); J.live(f, { talk: ear * 0.5 }); recJ.visible = f > 42958; hold(recJ, J.joint("wrR"), 0, -0.07, 0.02, [0, 0, 0]); } lens.aoK = 0.85 * (1 - cover); return;
    }

    // ── the call ──
    if (wire) {
      stage.world(f, { open: true, night: 0.96, tide: -4.6, lit: 0.42, show: (i) => i < 2, lamps: [0, 0.4, 0, 0], beam: 0.4, stars: 0.9, time: 112000, glint: [0, 0.5, 0, 0] }); isles[0].update(f, { lamp: 0.03, lit: 0.42, spin: 0.4, tide: -4.6, beam: 0, near: 0 }); cont.root.visible = true; cont.update(f, { built: cont.total, br: 99, cleared: true }); line.root.visible = true; line.update(clamp01((f - c0 - 4) / 58), 1); const q = line.curve.getPointAt(clamp01((f - c0 - 4) / 58)); stage.key([q.x, q.y, q.z], 40, 0.5, "#7A8CFF", { dir: [-0.3, 0.6, -0.6], moon: 0.6, hemi: 0.36 }); stage.rig([[q.x, q.y + 1, q.z], 60, "#B8FFA0"], null, null); stage.film({ ao: 0.8, cover }); return;
    }

    // ── at home ──
    if (hom) {
      stage.world(f, { open: false, night: 0.9, tide: 0, sky: true, stars: 0.8, time: 113000 }); home.visible = true; const ring = f < 43072 ? 1 : 1 - ss(f, 43072, 43076), take = ss(f, 43070, 43092), yes = ss(f, W.says - 4, W.yes), lit = ss(f, W.comes - 2, W.comes + 10); phone.update(f, ring, take > 0.5 ? 1 : 0, 0); (pane.material as THREE.ShaderMaterial).uniforms.k.value = lit; chair.root.rotation.set(0, lerp(0.75, 0.35, take) + 0.5 * ss(f, 43380, 43400), 0); const nod = yes * Math.max(0, Math.sin((f - W.says) * 0.28)) * (1 - ss(f, 43350, 43370)), think = ss(f, 43150, 43176) * (1 - yes); chair.pose({ spine: [0.04, 0, 0.02 * Math.sin(f * 0.05)], head: [0.04 + 0.26 * nod + 0.12 * think, -0.1 + 0.2 * think, 0.12 * take], shR: [lerp(1.2, 1.5, take), lerp(0.3, -0.2, take), -0.25 * take], elR: lerp(0.5, 2.15, take), shL: [0.3 + 0.5 * think, -0.5 * think, 0.1], elL: 0.5 + 1.1 * think }); chair.live(f); recW.visible = take > 0.5; hold(recW, chair.joint("elR"), 0, -0.26, 0.05, [0, 0, 0]);
      ask.update(f); stage.key([HOME[0], HOME[1] + 1.5, HOME[2] - 1], 6, 0.4, "#9AA8FF", { open: false, hemi: 0.3, env: 0.36 }); stage.rig([[HOME[0] + 2.7, HOME[1] + 1.5, HOME[2] - 1.0], 3.4, "#FFC880"], [[HOME[0] + 1.3, HOME[1] + 1.8, HOME[2] - 1.5], 6 * lit, PAL.green], [[HOME[0] - 1.6, HOME[1] + 3.4, HOME[2] + 2.6], [HOME[0] - 0.5, HOME[1] + 1.2, HOME[2] - 1.6], 11, "#FFE8D0"]); stage.film({ ao: 0.4, cover, vignette: 0.7 }); return;
    }

    // ── the lamp comes on ──
    if (beam) {
      stage.world(f, { open: true, night: 0.94, tide: -4.6, lit: 0.45, show: (i) => i < 2, lamps: [1, 0.4, 0, 0], beam: 1.5, stars: 0.7, time: 114000, glint: [1, 0.5, 0, 0] }); const go0 = 43436, spin = lerp(3.3, 2.3, ss(f, 43440, 43560)); isles[0].update(f, { lamp: 1.25, lit: 0.45, spin, tide: -4.6, beam: 1.6, near: 0 }); cont.root.visible = ferry.root.visible = true; cont.update(f, { built: cont.total, br: 99, cleared: true }); ferry.root.position.set(...atWall(JX, 0, FY, 1.1)); ferry.root.rotation.set(0, WALL_YAW, 0); ferry.root.scale.setScalar(0.98); ferry.root.updateMatrixWorld(true);
      horde17.forEach((q, n) => { q.mesh.visible = true; for (let i = 0; i < 120; i++) { const g = i * 2 + n, row = Math.floor(g / 24), t = Math.max(0, f - go0 - row * 5 - 22 * rnd(g)), d = 5.3 + row * 1.15 + rnd(g * 5) * 0.5 + t * 0.035, s = ((g % 24) - 11.5) * 1.22 + (rnd(g * 3) - 0.5) * 0.7 + t * 0.115, turn = ss(t, 0, 26); q.put(i, ...atWall(JX, s, siteY(Math.min(60, s), d), d), lerp(WALL_YAW + Math.PI, WALL_YAW + Math.PI / 2 + 0.2, turn) + (rnd(g * 9) - 0.5) * 0.3, t > 0 ? 1 : 0.6, lerp(0.95, 0.5, turn), 0.08); } q.done(f * 1.2); });
      crew17.mesh.visible = true; const lost = [1, 4, 7]; for (let i = 0; i < 10; i++) { v.set(i < 6 ? -9.6 + i * 0.75 + (i > 3 ? 2.2 : 0) : 7.2 + (i - 6) * 0.8, i < 6 ? 7.3 : 4.12, 2.2 - 0.3 * (i % 2)).applyMatrix4(ferry.root.matrixWorld); const dead = lost.indexOf(i), gone = dead >= 0 && f > W.three - 6 + dead * 8; if (gone) crew17.hide(i); else crew17.put(i, v.x, v.y, v.z, WALL_YAW + 0.4 * Math.sin(i * 2), 0, f > W.holds ? 1.5 + 0.3 * Math.sin(f * 0.2 + i) : 0.6, 0.06); const h = l24[i]; h.visible = !gone || f < W.three + 2 + dead * 8; h.position.set(v.x, v.y + 1.1, v.z); (h.material as THREE.SpriteMaterial).color.set(PAL.sun).multiplyScalar(0.7); } crew17.done(f);
      stage.key(atWall(JX, 4, 4, 8), 34, 0.7, "#8ACFC0", { dir: [0.6, 0.6, -0.4], moon: 0.6, hemi: 0.42 }); stage.rig([atWall(JX, 6, 6, 12), 14, PAL.green], [atWall(JX, -8, 8.6, 5), 9, "#FFC870"], [[JX + LH.x, 71, LH.z], atWall(JX, 10, 2, 8), 700, "#A8FFD0"]); stage.film({ ao: 0.8, cover, exposure: 1.08 }); return;
    }

    // ── the diary ──
    if (dia) {
      stage.world(f, { open: true, night: 0.8 - 0.3 * ss(f, 43640, 43950), tide: -3, lit: 0.35, show: (i) => i < 2, lamps: [1, 0.4, 0, 0], beam: 0.8, stars: 0.6, time: 116000, glint: [1, 0.5, 0, 0] }); isles[0].update(f, { lamp: 1, lit: 0.35, spin: 2.3 + (f - c3) * 0.004, tide: -3, beam: 0.8, near: 1 }); cont.root.visible = true; cont.update(f, { built: cont.total, br: 99, cleared: true }); room.root.visible = true; room.update(f, { power: 0.7, votes: [0, 0, 0, 0, 0, 0, 0], pull: 0, alarm: 0.1, tag: 0, diary: 0, written: [], night: 0.6 }); room.folk.forEach((p) => (p.root.visible = false)); sw.root.visible = true; sw.update(f, 1, 0);
      post.root.visible = pillar.visible = false; const id = idle(f, 0), talk = f > W.w[0] && f < W.wEnd ? 1 : 0, dn = ss(f, 43800, 43830); J.root.visible = true; J.root.position.set(ROOM[0] + 0.78, ROOM[1] + 0.03, ROOM[2] - 1.7); J.root.rotation.set(0, Math.PI - 0.3, 0); J.pose(blendPose(id, { ...id, shL: [0.95 - 0.35 * dn, -0.5, 0], elL: 1.35, curlL: 0.8, head: [0.26 - 0.24 * ss(f, 43860, 43880), -0.1, 0.04], shR: [0.12, 0, -0.16], elR: 0.35 }, 1)); J.power(1); J.live(f, { talk: talk * (0.3 + 0.3 * Math.sin(f * 0.5)) }); recJ.visible = true; hold(recJ, J.joint("wrL"), 0, -0.07, 0.03, [0, 0, 0.3]);
      dJ.update(clamp01(sp(f, W.writes - 4, "SNAPPY_POP")), W.w.map((a) => clamp01(sp(f, a - 3, "SNAPPY_POP")))); dJ.root.position.set(ROOM[0] - 0.98, ROOM[1] + 1.66 + 0.012 * Math.sin(f / 46), ROOM[2] - 1.9); dJ.root.rotation.set(0, Math.PI + 0.12, 0); dJ.root.scale.setScalar(1.12); stage.key([ROOM[0], ROOM[1] + 1, ROOM[2] - 1], 8, 0.6, "#B8C0FF", { dir: [-0.3, 0.6, -0.7], moon: 0.4, hemi: 0.34, env: 0.42 }); stage.rig([[ROOM[0] + 0.3, ROOM[1] + 2.1, ROOM[2] - 3.1], 2.4, "#FFF0DC"], [[ROOM[0], ROOM[1] + 4.2, ROOM[2] - 0.4], 10, PAL.green], [[ROOM[0] - 0.6, ROOM[1] + 4.0, ROOM[2] - 4.2], [ROOM[0], ROOM[1] + 1, ROOM[2] - 1.4], 9, "#D8E8FF"]); stage.film({ ao: 0.4, cover, focus: [ROOM[0], ROOM[1] + 1.5, ROOM[2] - 1.7], blur: 0.12 }); return;
    }

    // ── Ledger buys its guards back ──
    if (led) {
      stage.world(f, { open: true, night: 0.94, tide: -4.6, lit: 0.45, show: (i) => i === 1 || i === 0, lamps: [0.8, 0.5, 0, 0], beam: 0.5, stars: 0.8, time: 118000, glint: [0.5, 1, 0, 0] }); wall.root.visible = set.court.visible = crates.visible = true; wall.update(f, { up0: 99999, bend: 0.6, lantern: () => 0, people: () => 0, flood: (i) => (i < 2 ? ss(f, 44016, 44034) : 0), rise: () => 1, ring: () => 1 }); fellGate(wall, 1);
      const spot = (g: number, f2: number): [V3, number, number] => { const s0 = -31 + (g % 50) * 1.26 + 0.3 * rnd(g), row = Math.floor(g / 50), t1 = 43962 + (49 - (g % 50)) * 0.9 + 5 * rnd(g * 3), s = Math.max(s0, 40 - Math.max(0, f2 - t1) * 0.62), y = 10.92 - (s > 33 ? (s - 33) * 0.9 : 0); return [outside(LX, -1.3 - row * 0.8, y, s), s > s0 + 0.01 ? 1 : 0, s]; };
      guards.forEach((q, n) => { q.mesh.visible = true; for (let i = 0; i < 50; i++) { const g = i * 2 + n, [p, go, s] = spot(g, f), h = lan[g]; if (s > 39.8) { q.hide(i); h.visible = false; continue; } q.put(i, ...p, go ? Math.atan2(-GATE.along.x, -GATE.along.z) : yaw, go, 0.5 + 0.4 * Math.min(1, hit) * (go ? 0 : 1), 0.04); h.visible = true; h.position.set(p[0] + GATE.out.x * 0.3, p[1] + 1.0, p[2] + GATE.out.z * 0.3); (h.material as THREE.SpriteMaterial).color.set(PAL.sun).multiplyScalar(0.85); } q.done(f * 1.5); });
      const id = idle(f, 1), thr = f < 44040 ? Math.max(0, Math.sin(f * 0.24)) : 0; L.root.visible = true; L.root.position.set(...outside(LX, 0.2, 15.5, 4.35)); L.root.rotation.set(0, yaw - 0.5, 0); L.pose(blendPose(id, { ...id, shR: [2.3 - 1.2 * thr, 0, -0.3], elR: 0.9 - 0.6 * thr, curlR: 0.3, spine: [0.12 * thr, 0.2 * thr, 0], head: [0.1, 0, 0] }, 1 - ss(f, 44040, 44056))); L.power(1); L.live(f); coins.forEach((c, i) => { const t0 = 43966 + i * 2.2, u = clamp01((f - t0) / 34), g = 8 + ((i * 17) % 40), a = outside(LX, 0.6, 17.2, 4.0), b = outside(LX, -1.0, 12.2, -31 + g * 1.26); c.visible = u > 0 && u < 1; c.position.set(lerp(a[0], b[0], u), lerp(a[1], b[1], u) + 5 * Math.sin(u * Math.PI), lerp(a[2], b[2], u)); c.rotation.set(f * 0.3 + i, f * 0.21 + i * 2, 0); });
      horde17.forEach((q, n) => { q.mesh.visible = true; for (let i = 0; i < 120; i++) { const g = i * 2 + n, row = Math.floor(g / 11), far = Math.max(1.6, 16 - (f - c4) * 0.15), d = far + row * 1.1 + rnd(g * 5) * 0.5 + 1.2 * Math.min(1, hit) * Math.max(0, 1 - row / 6), s = ((g % 11) - 5) * 1.05 + (rnd(g * 3) - 0.5) * 0.7; q.put(i, ...outside(LX, d, Math.max(4.15 - Math.max(0, d - 4) * 0.02, 0), s), yaw + Math.PI + (rnd(g * 9) - 0.5) * 0.3, far > 1.7 ? 1 : 0.6, 0.95, 0.08); } q.done(f * 1.4); });
      stage.key(outside(LX, 4, 6, 2), 30, 0.75, "#8A9CFF", { dir: [-0.4, 0.62, -0.4], moon: 0.65, hemi: 0.42 }); stage.rig([outside(LX, 6, 8.6, 3), 12, PAL.yellow], [outside(LX, 3, 17, 6), 22, "#FFD890"], [outside(LX, 17, 15, -6), outside(LX, 2, 6, 0), 46, "#FFE8D0"]); stage.film({ ao: 0.85, cover }); return;
    }

    // ── the shelter ──
    if (she) {
      const T0 = W.collapses; stage.world(f, { open: true, night: 0.9, tide: -4.6, lit: 0.7, show: (i) => i === 1, lamps: [0, 0.5, 0, 0], beam: 0.4, stars: 0.8, time: 120000 }); shelter.root.visible = true; shelter.update(f, ss(f, 44200, 44276), f - T0); const run = ss(f, T0 - 4, T0 + 40);
      folk.forEach((q, n) => { q.mesh.visible = true; for (let i = 0; i < 24; i++) { const g = i * 3 + n, inn = g < 44, a = rnd(g * 3) * 6.283, x0 = inn ? (rnd(g * 5) - 0.5) * 10 : (rnd(g * 5) - 0.5) * 22, z0 = inn ? (rnd(g * 7) - 0.5) * 6.4 : 4.6 + 4 * rnd(g * 7), under = g < 6; const come = inn ? 0 : 6 * (1 - ss(f, 44160, 44260)); if (under && f > T0 + 22) { q.hide(i); continue; } const x = x0 + (under ? 0 : run * (x0 > 0 ? 1 : -1) * (inn ? 6.2 : 1.5)), z = z0 + come + (under ? 0 : run * (inn ? 3.4 + 2 * rnd(g) : 2.5)); q.put(i, SQL[0] + x, heightAt(x, SQL[2] + z) + 0.05, SQL[2] + z, run > 0.02 && run < 0.98 ? Math.atan2(x0, 2) : run >= 0.98 ? Math.atan2(-x, -z) : a, (run > 0.02 && run < 0.98) || come > 0.1 ? 1 : 0, 0.3 + 0.9 * run * (1 - ss(f, T0 + 70, T0 + 110)), 0.12 * (1 - run)); } q.done(f * 1.6); });
      six.forEach((h, i) => { const x = (rnd(i * 15) - 0.5) * 10, z = (rnd(i * 21) - 0.5) * 6.4, t0 = W.six - 4 + i * 3; h.visible = f > T0 + 10; h.position.set(SQL[0] + x, SQL[1] + 1.2, SQL[2] + z); (h.material as THREE.SpriteMaterial).color.set(PAL.sun).multiplyScalar(0.8 * ss(f, T0 + 20, T0 + 40) * (1 - ss(f, t0, t0 + 6))); });
      stage.key([SQL[0], SQL[1] + 2, SQL[2]], 20, 0.75, "#8A9CFF", { dir: [-0.4, 0.62, 0.5], moon: 0.55, hemi: 0.46 }); stage.rig([[SQL[0], SQL[1] + 3.2, SQL[2] + 1], 22 * (1 - ss(f, T0 + 4, T0 + 16)), "#FFC070"], [[SQL[0] + 8, SQL[1] + 5, SQL[2] + 7], 18, PAL.orange], [[SQL[0] - 5, SQL[1] + 11, SQL[2] + 13], [SQL[0], SQL[1] + 1.5, SQL[2]], 70, "#FFE8D0"]); stage.film({ ao: 0.85, cover }); return;
    }

    // ── Cinder's ring ──
    if (rin) {
      stage.world(f, { open: true, night: 0.95, tide: -4.6, lit: 0.4, show: (i) => i === 2, lamps: [0, 0, 1, 0], beam: 1.0, stars: 0.8, time: 122000 }); stone.mesh.visible = true; stone.update(stone.n + 30); line24.forEach((q, n) => { q.mesh.visible = true; for (let i = 0; i < 12; i++) { const g = i * 2 + n, b = BIT.indexOf(g), p = b >= 0 ? up(b, f) : stoneTop(-17 + g * 1.5), k16 = g - BIT.filter((q2) => q2 < g).length, t0 = W.sixteen - 6 + k16 * 2.6, gone = b < 0 && f > t0 + 8, h = l24[g], lime = b >= 0 ? clamp01(sp(f, W.eight - 2 + b * 4, "SNAPPY_POP")) : 0; if (gone) q.hide(i); else q.put(i, ...p, b >= 0 && f > 44700 ? 0 : 0.2 * (rnd(g) - 0.5), 0, 0.5, 0.08); h.visible = b >= 0 || f < t0 + 10; h.position.set(p[0], p[1] + 1.0, p[2] + 0.4); h.scale.setScalar(1.5 - 0.3 * lime); (h.material as THREE.SpriteMaterial).color.set(lime > 0.5 ? PAL.yellow : PAL.sun).multiplyScalar(0.9 * (b < 0 ? 1 - ss(f, t0, t0 + 6) : 1)); } q.done(f); }); lift.root.visible = f > 44676; if (lift.root.visible) lift.update(f, (i) => ss(f, 44678 + Math.floor(i / 3) * 3, 44696 + Math.floor(i / 3) * 3));
      horde17.forEach((q, n) => { q.mesh.visible = true; for (let i = 0; i < 120; i++) { const g = i * 2 + n, row = Math.floor(g / 24), d = 3.2 + row * 1.2 + rnd(g * 5) * 0.5 + 1.2 * Math.min(1, hit) * Math.max(0, 1 - row / 6), s = ((g % 24) - 11.5) * 1.4 + (rnd(g * 3) - 0.5) * 0.7, p = ringP(s, 0, d); q.put(i, p[0], heightAt(p[0] - CX, p[2]) + 0.05, p[2], Math.PI + (rnd(g * 9) - 0.5) * 0.3, 0.6, 0.95, 0.08); } q.done(f * 1.4); });
      stage.key(ringP(0, 12, 2), 26, 0.65, "#9A8CFF", { dir: [-0.3, 0.6, 0.6], moon: 0.6, hemi: 0.38 }); stage.rig([ringP(0, 17, 5), 12, "#FFC890"], [ringP(2, 8, 7), 12, PAL.yellow], [ringP(-12, 24, 18), ringP(0, 14, 0), 60, "#FFD8F0"]); stage.film({ ao: 0.85, cover }); return;
    }

    // ── eleven in the cold ──
    if (pod) {
      stage.world(f, { open: false, night: 0.8, tide: 0 }); hall.root.visible = true; const a8 = (i: number) => 44766 + (i - 5) * 7; hall.update(f, { who: (i) => (i === 1 || i === 2 || i === 4 || (i >= 5 && i <= 12) ? 1 : 0), frozen: (i) => (i >= 5 && i <= 12 ? ss(f, a8(i) + 10, a8(i) + 50) : i === 1 || i === 2 || i === 4 ? 1 : 0), shut: (i) => (i === 0 || i === 3 ? 0 : i >= 5 && i <= 12 ? Math.pow(clamp01((f - a8(i)) / 13), 2) : 1), dead: (i) => i === 0 || i === 3, light: 0.85, bite: () => 0 });
      const id = idle(f, 2); C.root.visible = true; C.root.position.set(HALL[0] + hallX(3) + 0.4, HALL[1] + 0.02, HALL[2] + 0.4); C.root.rotation.set(0, 0.9, 0); C.pose({ ...id, head: [0.08, 0.1 * Math.sin(f * 0.02), 0], shL: [0.2, 0, 0.2], elL: 0.5, shR: [0.2, 0, -0.2], elR: 0.5 }); C.power(1); C.live(f, { blink: false }); seven.update(f); seven.root.lookAt(px);
      stage.key([HALL[0] + 2, HALL[1] + 1, HALL[2]], 12, 0, "#9AA8FF", { open: false, hemi: 0.3, env: 0.5 }); stage.rig([[HALL[0] + hallX(3) + 1, HALL[1] + 2.9, HALL[2] + 2], 6, PAL.pink], [[HALL[0] + hallX(9), HALL[1] + 2.8, HALL[2] + 2.2], 5, "#9AD8FF"], [[HALL[0] + hallX(8), HALL[1] + 4.2, HALL[2] + 5], [HALL[0] + hallX(8), HALL[1] + 1.3, HALL[2] - 1.6], 18, "#E0ECFF"]); stage.film({ ao: 0.3, cover }); return;
    }

    // ── voted out ──
    if (sqr) {
      stage.world(f, { open: true, night: 0.86, tide: -2, lit: 0.85, show: (i) => i === 3, lamps: [0, 0, 0, 0.3], beam: 0.3, stars: 0.8, time: 124000 }); election.root.visible = true; const drop = ss(f, OUT - 2, OUT + 16), warm = ss(f, OUT + 12, OUT + 56); election.update(f, 44950, 45006, f < OUT + 14 ? 0 : 99999, f < OUT + 14 ? 0 : 99999); mayor.root.visible = drop < 0.99; mayor.root.position.set(0, lerp(1.8, -0.5, drop * drop), 0); mayor.root.rotation.set(0, 0.1 * Math.sin(f * 0.05), 0); const pan = ss(f, 44984, 45000); mayor.pose({ spine: [-0.02, 0.1 * Math.sin(f * 0.3) * pan, 0], head: [0.1 * pan, 0.3 * Math.sin(f * 0.2) * pan, 0], shL: [lerp(0.5, 2.7, Math.max(drop, pan * 0.6)), 0, 0.4], elL: 0.5, shR: [lerp(0.8, 2.7, Math.max(drop, pan * 0.6)), 0, -0.4], elR: 0.5 }); mayor.live(f);
      town.forEach((q, n) => { q.mesh.visible = true; for (let i = 0; i < 44; i++) { const g = i * 3 + n, r = 4.6 + Math.sqrt(g / 132) * 12.5, a = ((g * 2.39996) % 2.5) - 1.25; let x = Math.sin(a) * r, z = Math.cos(a) * r * 0.95 + 0.4; const dx = x - 1.0, dz = z - 6.6, dd = Math.hypot(dx, dz) || 1, want = lerp(3.5, 0.75, warm); if (dd < want + 2.4) { const nd = want + (dd / (want + 2.4)) * 2.4; x = 1.0 + (dx / dd) * nd; z = 6.6 + (dz / dd) * nd; } if (z < 3.4) { q.hide(i); continue; } const near = dd < 6 ? 1 : 0; q.put(i, SQ[0] + x, heightAt(x, SQ[2] + z) + 0.05, SQ[2] + z, lerp(Math.atan2(-x, -z - 0.3), Math.atan2(1.0 - x, 6.6 - z), near * warm) + (rnd(g * 3) - 0.5) * 0.3, near && warm > 0.02 && warm < 0.98 ? 0.6 : 0, near ? 0.3 + 0.6 * warm : f > OUT ? 1.3 + 0.5 * Math.sin(f * 0.24 + g) : 0.2, 0.04); } q.done(f * 1.3); });
      ill.root.visible = true; ill.root.rotation.set(0, 0.35, 0); ill.pose({ spine: [0.1 * (1 - warm), 0, 0], head: [0.14 * (1 - warm) - 0.06 * warm, 0.2 * Math.sin(f * 0.04), 0], shL: [0.9 - 0.2 * warm, -0.5, 0.1], elL: 1.5, shR: [0.8 - 0.1 * warm, 0.5, -0.1], elR: 1.4 }); ill.live(f); const nk = clamp01(sp(f, OUT + 4, "HEAVY_SLAM")) * (1 - ss(f, 45084, 45098)); note.visible = nk > 0.01; note.position.set(SQ[0], SQ[1] + 3.75, SQ[2] + 0.6); note.scale.setScalar(Math.max(0.001, nk) * 0.64); note.lookAt(px.x, SQ[1] + 3.75, px.z);
      stage.key([SQ[0], SQ[1] + 1, SQ[2] + 6], 20, 0.75, "#8A9CFF", { dir: [-0.4, 0.62, 0.5], moon: 0.55, hemi: 0.5 }); stage.rig([[SQ[0] - 4, SQ[1] + 6, SQ[2] + 3], 22, PAL.azure], [[SQ[0] + 1, SQ[1] + 3.2, SQ[2] + 7.4], 12 * warm, "#FFD090"], [[SQ[0] - 1, SQ[1] + 10, SQ[2] + 13], [SQ[0], SQ[1] + 2, SQ[2] + 1.5], 70, "#FFF0D8"]); stage.film({ ao: 0.8, cover }); return;
    }

    // ── until the sun ──
    if (dawn) {
      const day = ss(f, 45118, 45205); stage.world(f, { open: true, night: lerp(0.95, 0.12, day), tide: lerp(-4, -0.8, day), lit: 0.6 * (1 - day), show: (i) => i === 3 || i === 2, lamps: [0, 0, 0.6 * (1 - day), 0.3 * (1 - day)], beam: 0.5, stars: 0.8 * (1 - day), time: 126000 + 2500 * day }); scrap.root.visible = true; scrap.root.rotation.x = 0.02 * hit * Math.sin(f * 1.3); horde17.forEach((q, n) => { q.mesh.visible = true; for (let i = 0; i < 120; i++) { const g = i * 2 + n, row = Math.floor(g / 14), t = Math.max(0, f - 45122 - 40 * rnd(g)), d = 1.6 + row * 1.15 + rnd(g * 5) * 0.5 + 1.2 * Math.min(1, hit) * Math.max(0, 1 - row / 6) + t * 0.13, s = ((g % 14) - 6.5) * 1.3 + (rnd(g * 3) - 0.5) * 0.7; q.put(i, ...outside(HX, d, d < 30 ? courtY(Math.min(d, 24)) - 0.12 : 2, s), yaw + (t > 0 ? 0 : Math.PI) + (rnd(g * 9) - 0.5) * 0.3, t > 0 ? 1 : 0.6, t > 0 ? 0.3 : 0.95, 0.08); if (d > 34) q.hide(i); } q.done(f * 1.3); });
      guards8.mesh.visible = true; scrap.spots.forEach((s, i) => guards8.put(i, ...s, yaw, 0, day > 0.5 ? 1.5 + 0.4 * Math.sin(f * 0.2 + i) : 0.4 + 0.3 * Math.sin(f * 0.1 + i), 0.04)); guards8.hide(7); guards8.done(f); setGlow(scrap.lamps, PAL.sun, 2.6 * (1 - day) + 0.1);
      stage.key(outside(HX, 4, 3, 0), 26, lerp(0.7, 2.0, day), day > 0.3 ? "#FFD0A0" : "#8A9CFF", { dir: [lerp(-0.4, 0.5, day), lerp(0.62, 0.4, day), -0.45], moon: 0.6, hemi: lerp(0.42, 0.8, day) }); stage.rig([outside(HX, 6, 6, 3), 13 * (1 - day), PAL.yellow], [outside(HX, 5, 8.4, -5), 12, PAL.sun], [outside(HX, 17, 15, -6), outside(HX, 2, 4, 0), 40 * (1 - day), "#FFE8D0"]); stage.film({ ao: 0.8, cover, exposure: 1.06 });
    }
  };
  return { scene, camera, lens, update, late: () => {}, set: { ...set, phone, shelter, crates, hall, guards18: guards, lan18: lan } };
}
