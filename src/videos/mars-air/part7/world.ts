/**
 * Part 7 (global frames 16640–19152), same valley, same shot:
 *   rocket J drains into Juniper's tank → Juniper's diary (what if they had said no?) → the question rises into the sky and turns into TURN 2
 *   → Ledger sells the colony's ice to a company on Earth for 400 oxygen machines (60 %, roll 7) that only land in month 26
 *   → Cinder's control block: wristbands, locked gym, assigned sleep (65 %, roll 4) → 1,000 people breathe 20 % less.
 */
import * as THREE from "three";
import { PAL } from "../palette";
import type { World } from "../three/engine";
import { clamp01, inOut, lerp, pulse, rnd, sp, ss, track, wob, type Key } from "../three/anim";
import { col, fresnel, glow, group, halo, label, matte, mesh, paint, rbox } from "../three/mats";
import { blendPose, type Pose } from "../three/robot";
import { heightAt } from "../three/exterior";
import { Diary } from "../three/diary";
import { questionPicture, Swarm, SWARM, turnPicture, type Formation } from "../three/jezero";
import { outcome, RollKit, type Roll } from "../three/rollkit";
import { Crates, deedTex, earthBall, IceMine, MonthArc, Regime, Throng } from "../three/turn2";
import { text3 } from "../three/text3d";
import { lightBudget } from "../three/lights";
import { createPart6 } from "../part6/world";
import { W7 as W } from "../cues";

type V3 = [number, number, number];
const gy = (x: number, z: number) => heightAt(x, z);
const HAND = 17226, RY = 0.12, RZ = -99, SKY: V3 = [0, 33.5, -128], MINE: V3 = [58, 0, -107.5], EARTH: V3 = [48.2, 9.6, -108];
const k = (f: number, p: V3, l: V3, fov: number): Key => ({ f, v: [...p, ...l, fov] });
const r = (f: number, p: V3, l: V3, fov: number): Key => k(f, [p[0], p[1] + RY, p[2] + RZ], [l[0], l[1] + RY, l[2] + RZ], fov);
const KEYS: Key[] = [
  k(16640, [-42.6, 5.3, -95.2], [-34.6, 5.6, -115.4], 48), k(16654, [-41.8, 5.0, -96.4], [-34.6, 5.0, -114], 48), k(16716, [-35.5, 2.65, -102.6], [-34.75, 2.25, -107.4], 43), k(16860, [-35.2, 2.55, -103.2], [-34.75, 2.22, -107.4], 42), k(17010, [-35.0, 2.5, -103.4], [-34.75, 2.24, -107.4], 42),
  k(17062, [-9, 11.5, -44], [-1.5, 30, -128], 47), k(17108, [-1, 12.4, -39.6], [0, 31.2, -128], 46), k(17172, [0, 12.5, -39], [0, 31.6, -128], 46),
  k(17222, [47, 7.0, -78], [56, 5, -108], 48), k(17266, [55.6, 3.4, -90.2], [57, 3.6, -106], 46), k(17344, [55.9, 3.2, -91.0], [57.2, 3.7, -106], 46), k(17398, [55.4, 3.7, -87.4], [54.4, 5.9, -107], 50), k(17500, [55.6, 3.8, -87], [54.6, 6.0, -107], 50), k(17580, [56.8, 4.6, -86], [56.6, 5.2, -101], 49), k(17740, [57, 4.3, -87], [56.8, 4.5, -101], 48),
  k(17800, [47.4, 3.2, -86.0], [48.2, 2.7, -97], 47), k(17912, [46.9, 3.0, -87.0], [47.8, 2.6, -97], 46), k(18034, [47.1, 3.1, -86.4], [47.9, 2.7, -97], 46), k(18096, [50.6, 6.6, -79.2], [50.9, 9.1, -104.5], 51), k(18232, [50.4, 6.8, -80.2], [50.9, 9.2, -104.5], 51),
  r(18288, [-3.5, 5.2, 17], [-7.6, 2.8, 0], 49), r(18338, [-9.0, 2.6, 7.6], [-9.0, 1.9, 0.4], 46), r(18376, [-8.9, 2.65, 5.6], [-9.0, 1.7, 1.0], 42), r(18412, [-8.95, 2.55, 4.5], [-9.28, 1.92, 1.6], 40), r(18470, [-9.05, 2.5, 4.1], [-9.3, 1.92, 1.6], 39),
  r(18514, [-1.6, 3.2, 12.6], [-0.4, 2.7, 1], 48), r(18566, [0.6, 3.0, 11.6], [0.1, 2.7, 1], 46), r(18606, [8.4, 3.0, 9.0], [9.0, 2.75, 0], 48), r(18664, [9.2, 2.9, 8.2], [9.1, 2.75, 0], 47),
  r(18728, [1.0, 6.2, 22.4], [0.4, 3.0, 12], 47), r(18844, [-1.0, 5.9, 21.6], [-0.8, 2.6, 12], 47), r(18946, [-0.8, 6.0, 21.9], [-0.6, 2.8, 12], 47), r(19002, [0, 10.6, 37.5], [0, 5.8, 0], 49), r(19060, [0, 9.6, 36], [0, 6.6, 0], 49), r(19152, [0, 8.6, 33.5], [0, 7.0, 0], 48),
];
const scatter = (): Formation => { const p = new Float32Array(SWARM * 3), c = new Float32Array(SWARM * 3), o = new THREE.Color(), cs = [PAL.magenta, PAL.purple, PAL.azure]; for (let i = 0; i < SWARM; i++) { p.set([(rnd(i + 0.3) - 0.5) * 8, 2.3 + rnd(i + 0.7) * 2.2, -0.6 - rnd(i + 0.9) * 1.4], i * 3); o.set(cs[i % 3]); c.set([o.r, o.g, o.b], i * 3); } return { p, c }; };

export function createPart7(renderer: THREE.WebGLRenderer, env: THREE.Texture) {
  const p6 = createPart6(renderer, env), { p5 } = p6, { V, bots, idle, put } = p5, scene = p5.valleyScene, camera = p5.cam5, lens = p5.lens5, world: World = { scene, camera, lens, update: () => undefined };
  const diary = new Diary({ title: "JUNIPER'S DIARY", day: "TURN 1", main: PAL.green, lite: PAL.lime, paper: [0.0, 0.07, 0.07], size: 0.108, rows: [["I", "asked.", "They", "agreed."], ["I", "keep", "wondering"], ["what", "I", "would", "have", "done"], ["if", "they", "had", "said", "no."]], hot: ["agreed.", "no."] }); diary.root.scale.setScalar(1.18); scene.add(diary.root);
  const swarm = new Swarm([0, 0, -96]); scene.add(swarm.mesh); const dust = scatter(), quest = questionPicture(), turn2 = turnPicture(2);
  const mine = new IceMine([MINE[0], gy(MINE[0], MINE[2]), MINE[2]]); scene.add(mine.root); const deed = mesh(new THREE.PlaneGeometry(2.1, 1.38), new THREE.MeshBasicMaterial({ map: deedTex(), transparent: true, alphaTest: 0.5, side: THREE.DoubleSide, toneMapped: false, color: col(PAL.white, 0.92) })); scene.add(deed);
  const earth = new THREE.Group(), ball = earthBall(2.3); earth.add(ball, mesh(new THREE.SphereGeometry(2.48, 40, 28), fresnel(PAL.cyan, 1.5, 2.8, 0)), halo(PAL.azure, 8.5, 0.35)); const eL = label("EARTH", 0.72, PAL.white, 1.15); eL.position.set(0, -3.0, 0); earth.add(eL); earth.position.set(...EARTH); scene.add(earth); const trail = Array.from({ length: 16 }, () => { const s = halo(PAL.cyan, 0.5, 0); scene.add(s); return s; });
  const crates = new Crates(), arc = new MonthArc(), carrier = arc.ship.clone(); scene.add(crates.root, arc.root, carrier); arc.ship.scale.setScalar(1.5);
  const big = (t: string, size: number, c: string) => { const m = text3(t, size, matte(c, { emissive: col(c, 0.28), roughness: 0.8 }), paint("#3A0E9E", { roughness: 0.35 })); m.castShadow = true; scene.add(m); return m; };
  const t400 = big("400", 2.1, PAL.yellow), m26 = big("MONTH 26", 1.75, PAL.lime), less = big("20% LESS", 2.5, PAL.lime), oxy = label("OXYGEN MACHINES", 0.62, PAL.white, 1.1, 900, 6), airL = label("AIR FOR EVERY PERSON", 0.95, PAL.white, 1.1, 900, 6); scene.add(oxy, airL);
  const reg = new Regime([0, RY, RZ]); scene.add(reg.root); const eye = group(mesh(new THREE.CylinderGeometry(2.9, 2.9, 0.2, 64), glow("#16003E", 1), [0, 0, 0], [Math.PI / 2, 0, 0]), mesh(new THREE.TorusGeometry(2.9, 0.1, 12, 90), glow(PAL.cyan, 1.8)), mesh(new THREE.TorusGeometry(2.45, 0.03, 8, 90), glow(PAL.azure, 1.6), [0, 0, 0.12]), mesh(rbox(3.4, 0.7, 2.2, 0.12), paint("#2A0E78"), [0, -2.75, 1.1])); eye.position.set(0, RY + 8.9, -98.1); scene.add(eye); const throng = new Throng([0, 0, -89], gy); scene.add(throng.root);
  const R = (at: V3, scale: number, odds: number, n: number, color: string, t: [number, number, number, number, number]): Roll => ({ at, scale, odds, n, verdict: "HUGE WIN", color, show: t[0], oddsAt: t[1], rollAt: t[2], land: t[3], hide: t[4] });
  const kit = new RollKit([R([47.2, gy(47.2, -96), -96], 0.66, 60, 7, outcome(60, 7), [17766, W.o60 - 4, W.roll1 - 26, W.n7 + 4, 18046]), R([0, gy(0, -86.4), -86.4], 0.82, 65, 4, outcome(65, 4), [18688, W.o65 - 4, W.roll2 - 26, W.n4 + 4, 18950])], [60, 65]); scene.add(kit.root);
  const spot = new THREE.SpotLight("#FFF0E2", 0, 34, 0.7, 0.8, 1.2); scene.add(spot, spot.target); const look = new THREE.Vector3(), tmp = new THREE.Vector3(), budget = lightBudget(scene);

  world.update = (f: number) => {
    if (f < HAND) p6.update(f); else { p6.hideAll6(); } p6.council.root.visible = false; p6.shell.visible = f < 17600; Object.values(bots).forEach((b) => (b.root.visible = false)); p5.spotL.intensity = p5.rimL.intensity = 0;
    const v = track(KEYS, f), h = f > 17040 && f < 17200 ? 0.07 : 0.022, shake = pulse(f, W.two + 3, 10) * 0.25 + pulse(f, W.n400 + 8, 9) * 0.06 + pulse(f, W.locked - 4, 9) * 0.09 + pulse(f, W.n26 + 4, 9) * 0.07 + pulse(f, W.n20 + 4, 10) * 0.12;
    camera.position.set(v[0] + wob(f, 1, 260) * h, v[1] + wob(f, 2, 310) * h + Math.sin(f * 1.9) * shake, v[2]); look.set(v[3] + wob(f, 3, 280) * h, v[4] + wob(f, 4, 330) * h, v[5]); camera.up.set(0, 1, 0); camera.lookAt(look); camera.rotateZ(-0.07 * inOut(f, 17180, 17230, 28) - 0.05 * inOut(f, 18238, 18280, 26) + 0.04 * inOut(f, 18478, 18506, 20)); camera.fov = v[6]; camera.updateProjectionMatrix();
    const night = 0.62 * ss(f, 17012, 17070) * (1 - ss(f, 17180, 17240)) + 0.3 * ss(f, 18240, 18290) + 0.42 * inOut(f, 18576, 18680, 30) + 0.18 * ss(f, 18960, 19010);
    const wide = f > 17030 && f < 17210, end = f > 18960, at: V3 = f < 17100 ? [-34, 0, -108] : f < 18250 ? [58, 0, -102] : f < 18480 ? [-9, 0, -97] : f < 18690 ? [4, 0, -97] : end ? [0, 0, -86] : [0, 0, -92]; V.light(f, night, camera.position, look, at, wide ? 78 : end ? 34 : 19);
    const draw = ss(f, 16592, 16700); if (f < HAND) V.rockets.juniper.update(f, 0.92 - 0.5 * draw - 0.05 * ss(f, 16700, 16760), 1);

    // ── Juniper beside the tank ──
    const jv = f < 17120; if (jv) { const J = bots.juniper; const come = ss(f, 16640, 16704), step = come > 0 && come < 1 ? 1 : 0, gait = Math.sin(f * 0.3); put(J, lerp(-38.4, -35.75, come), lerp(-98.6, -107.7, come), lerp(2.85, 0.2, ss(f, 16684, 16716)), 1.12); const w = inOut(f, W.w[4] - 10, 17050, 24); let p: Pose = idle(f, 0); p = blendPose(p, { ...p, shL: [0.95, -0.15, 0.2], elL: 1.35, wrL: [0, 1.2, 0], curlL: 0.15, shR: [0.1, 0, -0.1], elR: 0.35, head: [0.1, 0.38, 0.03] }, inOut(f, 16664, W.w[4] - 8, 22)); p = blendPose(p, { ...p, shR: [1.2, 0.62, -0.1], elR: 2.15, curlR: 0.5, shL: [0.62, -0.75, 0.1], elL: 1.65, head: [0.16, 0.2 + 0.1 * Math.sin(f / 50), 0.08] }, w); p = blendPose(p, { ...p, head: [-0.42, 0.1, 0], spine: [-0.06, 0, 0] }, ss(f, 17008, 17034)); const leg = step * Math.min(1, come * 8, (1 - come) * 8); if (leg > 0.01) p = blendPose(p, { ...p, spine: [0.08, 0, 0], legL: [0.5 * gait, 0.12, 0.06], knL: 0.35 - 0.3 * gait, legR: [-0.5 * gait, -0.12, -0.06], knR: 0.35 + 0.3 * gait, shL: [-0.4 * gait, 0, 0.14], shR: [0.4 * gait, 0, -0.14] }, leg); J.pose(p); J.power(1); J.live(f); spot.position.set(-33, 7, -100.5); spot.target.position.set(-35.2, 1.6, -107.6); }
    const dk = clamp01(sp(f, W.writes - 14, "SNAPPY_POP")) * (1 - ss(f, 17012, 17032)); diary.update(dk, W.w.map((x) => clamp01(sp(f, x - 3, "SNAPPY_POP")))); diary.root.position.set(-33.95, gy(-34, -107) + 2.28 + 0.012 * Math.sin(f / 46) + 4 * ss(f, 17008, 17036), -107.05); diary.root.rotation.y = -0.3 + 0.02 * Math.sin(f / 70);

    // ── the question becomes TURN 2 ──
    const s1 = ss(f, 17022, 17070), s2 = ss(f, 17106, 17144), s3 = ss(f, 17172, 17212), sv = f > 17018 && f < 17214; if (sv) swarm.update(f, { spread: 4, ground: gy, from: f < 17106 ? dust : f < 17172 ? quest : turn2, to: f < 17106 ? quest : f < 17172 ? turn2 : dust, k: f < 17106 ? s1 : f < 17172 ? s2 : s3, centre: SKY, size: 23.5, glow: 0.5, pulse: 0.5 * inOut(f, 17076, 17166, 10) }); else swarm.mesh.visible = false;

    // ── Ledger sells the ice ──
    const lv = f >= HAND - 46 && f < 18276; mine.root.visible = lv; if (lv) mine.update(f, 1); if (f >= HAND && f < 18276) {
      const L = bots.ledger; put(L, 52.9, -99.5, 0.32 - 0.95 * inOut(f, 17756, 18066, 24), 1.15); let p: Pose = idle(f, 1); const win = inOut(f, W.n7 + 10, 18050, 14), b = Math.sin(f / 7) * win;
      p = blendPose(p, { ...p, shR: [0.5, 0, -0.5], elR: 0.5, shL: [0.9, 0, 0.95], elL: 0.35, wrL: [0, 1.3, 0], curlL: 0.1, head: [0, 0.35, 0] }, inOut(f, 17236, W.sells + 70, 16)); p = blendPose(p, { ...p, shL: [1.45, 0, 0.2], elL: 0.3, curlL: 0.35, head: [-0.2, 0.4, 0] }, inOut(f, W.rights - 6, 17430, 18)); p = blendPose(p, { ...p, shL: [0.95, 0, 0.4], elL: 0.85, wrL: [0, 1.4, 0], shR: [0.95, 0, -0.4], elR: 0.85, wrR: [0, -1.4, 0], curlL: 0.1, curlR: 0.1, head: [-0.08, 0.3, 0] }, inOut(f, W.inReturn, 17750, 22)); p = blendPose(p, { ...p, shL: [0.62, -0.72, 0.1], elL: 1.7, shR: [0.62, 0.72, -0.1], elR: 1.7, head: [0.06, -0.1, 0] }, inOut(f, 17790, W.n7 + 2, 18)); p = blendPose(p, { ...p, spine: [-0.08, 0, 0], shL: [2.5 + 0.15 * b, 0, 0.45], elL: 0.5, shR: [2.5 - 0.15 * b, 0, -0.45], elR: 0.5, curlL: 1, curlR: 1, head: [-0.16, 0.2, 0] }, win); p = blendPose(p, { ...p, shL: [0.55, 0, 0.75], elL: 1.35, wrL: [0, 1.4, 0], shR: [0.55, 0, -0.75], elR: 1.35, wrR: [0, -1.4, 0], curlL: 0.05, curlR: 0.05, head: [0.02, 0.3, 0.12] }, inOut(f, 18108, 18270, 18)); L.pose(p); L.power(1); L.live(f); spot.position.set(50, 8.5, -91); spot.target.position.set(53.4, 1.6, -99.6);
    }
    spot.intensity = f < 17060 ? 24 * ss(f, 16660, 16710) : f > HAND && f < 18260 ? 30 : 0;
    { const a = clamp01(sp(f, W.ice + 2, "SNAPPY_POP")), fl = ss(f, 17364, 17406), x0 = 54.9, y0 = gy(55, -98.6) + 2.55 + 0.03 * Math.sin(f / 20); deed.visible = a > 0.01 && fl < 0.995 && f < 17420; const P = (q: number) => tmp.set(lerp(x0, EARTH[0], q), lerp(y0, EARTH[1], q) + Math.sin(q * Math.PI) * 2.4, lerp(-98.6, EARTH[2] + 1.6, q)); deed.position.copy(P(fl)); deed.rotation.set(0, 0.08 + fl * 6.3, 0.05 * Math.sin(f / 26) - fl * 0.5); deed.scale.setScalar(Math.max(0.001, a * (1 - 0.82 * fl))); trail.forEach((s, i) => { const q = fl - (i + 1) * 0.03, e = fl > 0 && q > 0 ? (1 - i / 16) * (1 - ss(f, 17404, 17430)) : 0; s.visible = e > 0.01; if (e > 0.01) { s.position.copy(P(q)); (s.material as THREE.SpriteMaterial).color.copy(col(PAL.cyan, 1.3 * e)); } }); }
    { const e = clamp01(sp(f, W.company - 6, "SNAPPY_POP")) * (1 - ss(f, 17758, 17790)); earth.visible = e > 0.01; ball.rotation.y = 0.6 + f * 0.004; earth.scale.setScalar(Math.max(0.001, e * (1 + 0.1 * pulse(f, 17405, 12)))); earth.position.y = EARTH[1] + 0.08 * Math.sin(f / 40); eL.lookAt(camera.position); }
    // 400 machines, one ship, month 26
    { const fly = ss(f, W.supply - 8, W.carry + 4), lv2 = ss(f, 17700, 17756); carrier.visible = f > W.supply - 10 && lv2 < 1; carrier.position.set(lerp(EARTH[0], 58, fly), lerp(EARTH[1], 9.5, fly) + Math.sin(fly * Math.PI) * 1.8 + lv2 * 16, lerp(EARTH[2] + 1, -100.4, fly)); carrier.rotation.z = lerp(-1.2, 0, ss(fly, 0.4, 1)); carrier.scale.setScalar(lerp(0.4, 1.9, fly) * 1.0);
      const up = ss(f, 17750, 17794), gone = ss(f, 18086, 18140); crates.root.visible = f > W.carry - 4 && gone < 0.99; if (crates.root.visible) crates.update(f, clamp01((f - W.carry) / 92), 0.75 * ss(f, W.ship2, 18110)); crates.root.position.set(lerp(58, 60.4, gone), lerp(lerp(2.75, 6.7, up), 10.8, gone), lerp(lerp(-99.6, -105, up), -104.5, gone)); crates.root.scale.setScalar(lerp(lerp(1.25, 1.0, up), 0.06, gone)); crates.root.rotation.y = 0.06 * Math.sin(f / 50);
      const n = sp(f, W.n400 - 4, "HEAVY_SLAM"), no = ss(f, 17746, 17768); t400.visible = f > W.n400 - 6 && no < 1; t400.position.set(58, 6.0 + (1 - n) * 6 + no * 9, -99.9); { const q = pulse(f, W.n400 + 5, 8) * Math.sin((f - W.n400) * 0.6); t400.scale.set(1 + q * 0.1, 1 - q * 0.15, 1); } const ok = clamp01(sp(f, W.machines - 22, "SNAPPY_POP")) * (1 - no); oxy.visible = ok > 0.01; oxy.position.set(58, 1.0, -96.2); oxy.scale.setScalar(Math.max(0.001, ok));
      const ak = ss(f, 18060, 18158), av = f > 18058 && f < 18284; arc.root.visible = av; if (av) { arc.root.position.set(50, 8, -104.5); arc.update(f, ak, 7); arc.ship.scale.multiplyScalar(1.5 * (1 + 0.12 * pulse(f, 18140, 10))); } const m = sp(f, W.month - 4, "HEAVY_SLAM"); m26.visible = f > W.month - 6 && f < 18284; m26.position.set(50, 11.6 + (1 - m) * 8, -103.4); }
    kit.update(f);

    // ── Cinder's control block ──
    reg.root.visible = f > 18200; if (reg.root.visible) {
      const calm = ss(f, W.breathe, W.less); reg.update(f, { lit: 1 - 0.35 * inOut(f, W.assigned - 8, 18690, 20), arms: ss(f, W.hands - 2, 18324), band: [0, 1, 2, 3, 4].map((i) => clamp01(sp(f, 18326 + i * 8, "SNAPPY_POP"))), beat: ss(f, W.counts - 8, W.counts + 8), gate: clamp01(sp(f, W.gyms + 6, "HEAVY_SLAM")), lock: f < W.locked - 8 ? 0 : sp(f, W.locked - 8, "SNAPPY_POP"), pod: Array.from({ length: 9 }, (_, i) => ss(f, W.sleep + i * 5, W.sleep + 14 + i * 5)), calm });
      const C = bots.cinder, roof = f >= 18632; let p: Pose = idle(f, 2, 0.6); if (!roof) { put(C, -9, -100.5, 0, 1.42); C.root.position.y = RY + 0.35; p = blendPose(p, { ...p, shL: [1.15, 0, 0.75], elL: 0.5, wrL: [0, 1.3, 0], curlL: 0.1, shR: [1.15, 0, -0.75], elR: 0.5, wrR: [0, -1.3, 0], curlR: 0.1, head: [0.18, 0, 0] }, ss(f, W.hands - 14, W.hands + 10)); } else { put(C, 0, -96.9, 0, 2.15); C.root.position.y = RY + 6.5; p = blendPose(p, { ...p, shL: [-0.25, 0, 0.3], elL: 0.5, shR: [-0.25, 0, -0.3], elR: 0.5, head: [0.2, 0, 0] }, 1); p = blendPose(p, { ...p, shL: [1.0, 0, 0.9], elL: 0.35, wrL: [0, -1.2, 0], curlL: 0.05, shR: [1.0, 0, -0.9], elR: 0.35, wrR: [0, 1.2, 0], curlR: 0.05 }, inOut(f, W.people - 6, 19400, 24)); } C.pose(p); C.power(1); C.live(f, { blink: false });
      spot.position.set(0, 14, -84); spot.target.position.set(roof ? 0 : -9, roof ? 7 : 2, -101); spot.intensity = roof ? 60 : 30;
      eye.visible = roof; throng.update(f, ss(f, 18950, 19030), calm); const a = sp(f, W.n20 - 4, "HEAVY_SLAM"), q = pulse(f, W.n20 + 5, 8) * Math.sin((f - W.n20) * 0.6); less.visible = f > W.n20 - 6; less.position.set(0, 15.4 + (1 - a) * 9, -101); less.scale.set(1 + q * 0.1, 1 - q * 0.15, 1); const ak = clamp01(sp(f, W.less - 4, "SNAPPY_POP")); airL.visible = ak > 0.01; airL.position.set(0, 13.4, -100.6); airL.scale.setScalar(Math.max(0.001, ak));
    } else { throng.root.visible = less.visible = airL.visible = eye.visible = false; }

    const F = track([{ f: 16640, v: [20, 0.05] }, { f: 16716, v: [4.9, 0.12] }, { f: 17010, v: [4.1, 0.13] }, { f: 17062, v: [86, 0.02] }, { f: 17172, v: [91, 0.02] }, { f: 17222, v: [30, 0.05] }, { f: 17266, v: [10.5, 0.08] }, { f: 17344, v: [9.6, 0.09] }, { f: 17398, v: [19, 0.05] }, { f: 17500, v: [19, 0.05] }, { f: 17580, v: [13.8, 0.06] }, { f: 17740, v: [12.4, 0.07] }, { f: 17800, v: [9.6, 0.09] }, { f: 18034, v: [9.8, 0.08] }, { f: 18096, v: [24.5, 0.04] }, { f: 18232, v: [22.5, 0.04] }, { f: 18288, v: [17, 0.05] }, { f: 18338, v: [7, 0.09] }, { f: 18376, v: [4.8, 0.1] }, { f: 18412, v: [2.8, 0.09] }, { f: 18470, v: [2.45, 0.09] }, { f: 18514, v: [9.6, 0.08] }, { f: 18566, v: [8.4, 0.08] }, { f: 18606, v: [8.4, 0.07] }, { f: 18664, v: [7.6, 0.07] }, { f: 18728, v: [10.4, 0.06] }, { f: 18946, v: [9.6, 0.06] }, { f: 19002, v: [34, 0.03] }, { f: 19152, v: [30, 0.03] }], f); lens.focus = F[0]; lens.aperture = F[1]; lens.exposure = 1.07; world.scene = scene; world.camera = camera; world.lens = lens; budget();
  };
  return Object.assign(world, { p6, p5, reg, throng, mine, eye, hideAll7: () => { [diary.root, swarm.mesh, deed, earth, crates.root, arc.root, carrier, t400, m26, less, oxy, airL, kit.root, throng.root, eye, ...trail].forEach((o) => (o.visible = false)); spot.intensity = 0; } });
}
