/**
 * Part 22 (global frames 54792–56550): the end.
 *   the key and Cinder → (ice) the ark: the diary, one door, one key over Cinder's palm, and the fist that closes on it
 *   → (ice) the ship has landed; one empty seat, YOU → over the roof to three stands: JUNIPER, LEDGER, CINDER
 *   → a comment → Cinder holds out a band: YOU, 250 BREATHS (the length of this film at sixteen a minute); one more; dark
 */
import * as THREE from "three";
import { AI, PAL } from "../palette";
import type { World } from "../three/engine";
import { clamp01, inOut, lerp, pulse, sp, ss, track, wob, type Key as CamKey } from "../three/anim";
import { col, matte, paint } from "../three/mats";
import { blendPose, Robot, type Pose } from "../three/robot";
import { heightAt } from "../three/exterior";
import { IceVeil } from "../three/ark";
import { Diary } from "../three/diary";
import { Key } from "../three/ember";
import { Transit } from "../three/signal";
import { LandingKit } from "../three/arrival";
import { Comments, HeroSeat, Stand, YourBand } from "../three/finale";
import { text3 } from "../three/text3d";
import { lightBudget } from "../three/lights";
import { createPart21 } from "../part21/world";
import { W22 as W } from "../cues";

type V3 = [number, number, number];
const gy = (x: number, z: number) => heightAt(x, z);
const DOWN = 54938, UP = 55428, SH = 4.6, SHIP: V3 = [29, 0, -84], BREATH = 225, FIRST = 56014;
const k = (f: number, p: V3, l: V3, fov: number): CamKey => ({ f, v: [...p, ...l, fov] });
const KA: CamKey[] = [k(54792, [30.0, 3.5, -84.2], [29, 4.3, -94], 51), k(54850, [29.5, 3.6, -86.2], [28.0, 3.7, -94], 49), k(54944, [27.6, 3.2, -90.0], [26.6, 2.8, -95.6], 46)];
const KI: CamKey[] = [k(54932, [0, 6.0, 4], [0, 3.6, -14], 54), k(55000, [0.1, 3.3, -6.0], [0.05, 2.9, -13], 52), k(55150, [0.1, 3.05, -6.9], [0, 2.85, -13], 51), k(55290, [0.15, 2.95, -7.3], [0.05, 2.8, -13], 50), k(55432, [0.25, 2.9, -7.9], [0.15, 2.75, -13], 50)];
const KB: CamKey[] = [k(55424, [43, 2.4, -60], [29, 5.0, -86], 52), k(55505, [37, 3.1, -66.5], [29.4, 4.7, -85], 50), k(55572, [31.4, 4.3, -78.9], [30.05, 4.12, -83], 43), k(55622, [30.8, 4.2, -79.5], [30.05, 4.12, -83], 42), k(55690, [17, 13.4, -64], [6, 6.0, -112], 55), k(55758, [1.5, 4.3, -82.3], [1.8, 3.4, -96], 52), k(55812, [2.5, 4.0, -82.8], [2.2, 3.3, -96], 52), k(55868, [2.0, 3.7, -83.2], [2, 3.3, -96], 52), k(55930, [2.0, 4.0, -80.2], [2, 5.0, -96], 52), k(55984, [2.0, 4.0, -80.6], [2, 4.8, -96], 52), k(56046, [2.5, 3.55, -86.4], [2.35, 3.35, -93], 46), k(56170, [2.65, 3.45, -87.2], [2.62, 3.3, -93], 45), k(56290, [2.86, 3.4, -87.6], [2.96, 3.3, -93], 44), k(56550, [3.02, 3.36, -88.05], [3.1, 3.3, -93], 43)];

export function createPart22(renderer: THREE.WebGLRenderer, env: THREE.Texture) {
  const p21 = createPart21(renderer, env), { p20 } = p21, { p19, p18, p17, p16, p15, p14, p13, p12, p11, p10, p9, p8, p7, p6, p5, reg, storm } = p20, { V, bots, idle, put } = p5, { ark } = p18, scene = p5.valleyScene, camera = p5.cam5, lens = p5.lens5, world: World = { scene, camera, lens, update: () => undefined };
  const veil = new IceVeil(), low = new Robot("cinder"), key = new Key(), kl = new THREE.SpotLight("#FFE0F4", 0, 30, 0.7, 0.8, 1.2); low.root.scale.setScalar(1.45); [scene, ark.scene].forEach((s) => veil.add(s));
  const diary = new Diary({ title: "CINDER'S DIARY", day: "LAST PAGE", main: PAL.pink, lite: PAL.orange, paper: [0.11, 0.0, 0.09], size: 0.094, rows: [["Two", "years", "of", "air"], ["under", "the", "ice."], ["One", "door.", "One", "key."], ["I", "have", "not", "decided"], ["who", "should", "hold", "it."]], hot: ["door.", "key.", "not", "decided"] }); diary.root.scale.setScalar(2.45); ark.scene.add(low.root, key.root, kl, kl.target, diary.root);
  const ship = new Transit(), gear = new LandingKit(SH), chair = new HeroSeat(); ship.root.add(gear.root, chair.root); chair.root.position.set(1.06, -1.53, 1.2); ship.agent.root.visible = false; ship.button.parent!.visible = false; ship.root.position.set(SHIP[0], gy(SHIP[0], SHIP[2]) + SH, SHIP[2]); scene.add(ship.root);
  const X = [-2.75, 6.75, 2], Z = -92.4, who = [bots.juniper, bots.ledger, bots.cinder], tone = [AI.juniper.main, AI.ledger.main, AI.cinder.main], at = [W.juniper, W.ledger, W.cinder2], stands = tone.map((c, i) => { const s = new Stand(c); s.root.position.set(X[i], gy(X[i], Z), Z); scene.add(s.root); return s; }), names = ["JUNIPER", "LEDGER", "CINDER"].map((t, i) => { const m = text3(t, 0.74, matte("#F4ECFF", { emissive: col(PAL.white, 0.12), roughness: 0.85 }), paint(tone[i], { roughness: 0.35 })); m.castShadow = true; scene.add(m); return m; });
  const talk = new Comments(tone), band = new YourBand(), spot = new THREE.SpotLight("#FFE9DC", 0, 60, 0.8, 0.85, 1.2); talk.root.position.set(2, 7.35, -94); scene.add(talk.root, band.root, spot, spot.target); const look = new THREE.Vector3(), hand = new THREE.Vector3(), budget = lightBudget(scene), aim = (p: V3, t: V3, i: number) => { spot.position.set(...p); spot.target.position.set(...t); spot.intensity = i; };

  world.update = (f: number) => {
    const where = f < DOWN ? 0 : f < UP ? 1 : 2; if (where === 0) { ship.root.visible = talk.root.visible = band.root.visible = false; stands.forEach((s) => (s.root.visible = false)); names.forEach((m) => (m.visible = false)); p21.update(f); p21.who.position.y = 7.1 + 9 * ss(f, 54800, 54836); p21.who.visible = f < 54836; }
    const v = track(where === 0 ? KA : where === 1 ? KI : KB, f), h = where === 1 ? 0.018 : f > 55560 && f < 55630 ? 0.008 : f > 56040 ? 0.01 : 0.026, shake = pulse(f, W.door + 4, 10) * 0.04 + at.reduce((a, x) => a + pulse(f, x + 2, 8) * 0.04, 0);
    camera.position.set(v[0] + wob(f, 1, 260) * h, v[1] + wob(f, 2, 310) * h + Math.sin(f * 1.9) * shake, v[2]); look.set(v[3] + wob(f, 3, 280) * h, v[4] + wob(f, 4, 330) * h, v[5]); camera.up.set(0, 1, 0); camera.lookAt(look); camera.rotateZ(where === 1 ? 0.07 * (1 - ss(f, 54940, 55010)) : where === 2 ? 0.07 * inOut(f, 55630, 55745, 34) : 0); camera.fov = v[6]; camera.updateProjectionMatrix(); world.camera = camera; world.lens = lens;
    lens.exposure = lerp(1.07, 0.6, ss(f, 56236, 56420)); lens.fade = ss(f, 56496, 56544); veil.update(f, Math.max(ss(f, 54900, DOWN - 2) * (1 - ss(f, DOWN + 2, 54974)), ss(f, 55392, UP - 2) * (1 - ss(f, UP + 2, 55464))));
    const F = track(where === 0 ? [{ f: 54792, v: [9.6, 0.045] }, { f: 54944, v: [6, 0.06] }] : where === 1 ? [{ f: 54932, v: [17, 0.04] }, { f: 55000, v: [6.6, 0.03] }, { f: 55300, v: [5.6, 0.035] }, { f: 55432, v: [4.8, 0.045] }] : [{ f: 55424, v: [26, 0.04] }, { f: 55505, v: [18, 0.05] }, { f: 55572, v: [4.4, 0.09] }, { f: 55622, v: [4.0, 0.09] }, { f: 55690, v: [44, 0.03] }, { f: 55758, v: [12.8, 0.05] }, { f: 55984, v: [13, 0.05] }, { f: 56046, v: [6, 0.07] }, { f: 56084, v: [5.2, 0.07] }, { f: 56130, v: [2.7, 0.06] }, { f: 56550, v: [2.1, 0.06] }], f); lens.focus = F[0]; lens.aperture = F[1];
    if (where === 0) { budget(); return; }

    if (where === 1) {
      world.scene = ark.scene; ark.update(f, 1, 1e7, 1e7, W.door - 4); low.root.position.set(-2.35, 0.12, -13); low.root.rotation.y = 0.22; const hold = ss(f, W.hold - 8, W.it + 6), up = ss(f, W.key - 26, W.key); let p: Pose = idle(f, 2, 0.5); p = blendPose(p, { ...p, shL: [0.95, 0, 0.85], elL: 0.55, wrL: [0, 1.2, 0], curlL: 0.08, head: [0.08, 0.36, 0] }, up); p = blendPose(p, { ...p, shL: [1.1, -0.15, 0.3], elL: 1.45, wrL: [0, 1.2, 0], curlL: 1, head: [-0.05, 0.12, 0] }, hold); low.pose(p); low.power(1, 1 + 0.3 * hold); low.live(f, { blink: false });
      low.root.updateWorldMatrix(true, true); low.handL.getWorldPosition(hand); const q = clamp01(sp(f, W.key - 5, "SNAPPY_POP")); key.update(f, q * lerp(0.62, 0.36, hold)); key.root.position.set(hand.x + 0.04, hand.y + lerp(0.82, 0.12, hold) + 0.04 * Math.sin(f / 20), hand.z + lerp(0.1, 0.22, hold));
      const dk = clamp01(sp(f, 54976, "SNAPPY_POP")); diary.update(dk, W.w.map((x) => clamp01(sp(f, x - 3, "SNAPPY_POP")))); diary.root.position.set(2.1, 2.9 + 0.014 * Math.sin(f / 46), -12.4); diary.root.rotation.y = -0.14 + 0.02 * Math.sin(f / 70); kl.position.set(1.5, 9, -5); kl.target.position.set(-2.3, 2, -13); kl.intensity = 60; return;
    }

    p6.hideAll6(); p7.hideAll7(); p8.hideAll8(); p9.hideAll9(); p10.hideAll10(); p11.hideAll11(); p12.hideAll12(); p13.hideAll13(); p14.hideAll14(); p15.hideAll15(); p16.hideAll16(); p17.hideAll17(); p18.hideAll18(); p19.hideAll19(); p20.hideAll20(); p21.hideAll21(); p6.council.root.visible = p6.tank.root.visible = false; reg.root.visible = false; p6.shell.visible = true; p6.humans.root.visible = f < 55760; Object.values(bots).forEach((b) => (b.root.visible = false));
    world.scene = scene; spot.intensity = 0; const dark = ss(f, 56030, 56300), night = lerp(0.3, 0.12, ss(f, 55620, 55700)) + 0.78 * dark; V.light(f, night, camera.position, look, f < 55650 ? [29, 0, -84] : [2, 0, -93], 19); V.fog.density = 0.0032; V.sky.mesh.visible = true; storm.root.visible = false; V.colonies.forEach((c, i) => c.life(1 - 0.85 * ss(f, 56260, 56430), f, [AI.juniper.main, AI.cinder.main, AI.ledger.main][i]));

    // ── the ship, the seat ──
    const sv = f < 55790; ship.root.visible = sv; if (sv) { ship.update(f, 1, 1e7, 0); ship.engines(0); gear.update(f, 0, 0, 999); ship.seats(100); ship.agent.root.visible = false; chair.update(f, ss(f, 55520, 55560), clamp01(sp(f, W.you - 6, "SNAPPY_POP"))); if (f < 55680) aim([38, 11, -70], [29.5, 4, -84], 36); }

    // ── three places to stand ──
    const ch = f > 55600, away = (i: number) => (i === 2 ? 0 : (i ? 5 : -5) * ss(f, 55994, 56040)); stands.forEach((s, i) => { s.root.visible = ch; if (!ch) return; const on = ss(f, at[i] - 6, at[i] + 8) * (1 - 0.7 * ss(f, at[i] + 46, at[i] + 80)) * (1 - ss(f, 56260, 56380)); s.root.position.x = X[i] + away(i); s.update(f, on, on); }); names.forEach((m, i) => { const a = sp(f, at[i] - 5, "HEAVY_SLAM"), o = ss(f, 55988, 56010); m.visible = f > at[i] - 7 && o < 1; m.position.set(X[i], 4.75 + (1 - a) * 5 + o * 7, Z + 0.3); });
    if (ch) { who.forEach((b, i) => { put(b, X[i] + away(i), Z, [0.22, -0.22, 0][i], 1.6); b.root.position.y = gy(X[i], Z) + 0.27; const on = ss(f, at[i] - 10, at[i] + 8) * (1 - ss(f, 55996, 56020)); let p: Pose = idle(f, i === 0 ? 0 : i === 1 ? 1 : 2, 0.7); p = blendPose(p, i === 0 ? { ...p, shL: [0.9, 0, 0.95], elL: 0.4, wrL: [0, 1.2, 0], curlL: 0.05, shR: [0.9, 0, -0.95], elR: 0.4, wrR: [0, -1.2, 0], curlR: 0.05, head: [-0.06, 0, 0.08] } : i === 1 ? { ...p, shR: [1.2, 0, -0.25], elR: 0.4, wrR: [0, -1.2, 0], curlR: 0.05, shL: [0.1, 0, 0.5], elL: 1.3, head: [-0.04, 0, -0.08] } : { ...p, shL: [0.7, -0.75, 0.1], elL: 1.65, shR: [0.7, 0.75, -0.1], elR: 1.65, head: [0.08, 0, 0] }, on); if (i === 2) { p = blendPose(p, { ...p, shL: [1.15, -0.05, 0.28], elL: 0.75, wrL: [0, 1.2, 0], curlL: 0.1, shR: [0.1, 0, -0.14], elR: 0.3, head: [0.1, 0.1, 0] }, ss(f, 56022, 56062)); p = blendPose(p, { ...p, head: [0.06, 0.22, 0.12] }, ss(f, 56190, 56240)); } b.pose(p); b.power(1, i === 2 ? 1 + 0.5 * dark : 1); b.live(f, { blink: i !== 2 }); }); aim([-5, 12, -80], [2, 2, -93], 44 * (1 - 0.8 * dark)); }
    talk.update(f, W.comments - 26, 55972);

    // ── and one for you ──
    const bv = f > 56040; band.root.visible = bv; if (bv) { const C = bots.cinder; C.root.updateWorldMatrix(true, true); C.handL.getWorldPosition(hand); const q = clamp01(sp(f, 56050, "SNAPPY_POP")), go = ss(f, 56056, 56100), z = lerp(0.3, 0.55, go); band.root.position.set(lerp(hand.x, 3.22, go), lerp(hand.y + 0.7, 3.34, go) + 0.02 * Math.sin(f / 26), lerp(hand.z + 0.2, -90.3, go)); band.root.rotation.set(0.06 + 0.03 * Math.sin(f / 37), lerp(-1.3, 0, go) - 0.2 * (1 - ss(f, 56200, 56330)) + 0.03 * Math.sin(f / 43), 0); band.root.scale.setScalar(Math.max(0.001, q * z)); const c = ss(f, W.already, W.breaths - 6), extra = Math.max(0, Math.floor((f - FIRST) / BREATH)), n = f < W.breaths - 6 ? Math.floor(250 * c) : 249 + Math.max(1, extra + 1), ph = ((f - FIRST) % BREATH) / BREATH, air = 0.5 - 0.5 * Math.cos(ph * Math.PI * 2); band.update(n, air, f > W.breaths ? pulse(f, FIRST + Math.max(1, extra) * BREATH, 16) : 0); }
    budget();
  };
  return Object.assign(world, { p21 });
}
