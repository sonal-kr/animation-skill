/**
 * Part 16 (global frames 40100–42026):
 *   two dead racks, TRY 1 and TRY 2 → the third one stands inside the round room (55 %, roll 96): fire; sixteen lights leave
 *   → Juniper before sixteen unlit lanterns, its diary → it offers the key to people who know every machine (50 %, roll 73): no → two bars of trust, and the key goes back.
 */
import * as THREE from "three";
import { AI, PAL } from "../palette";
import type { World } from "../three/engine";
import { clamp01, inOut, lerp, pulse, sp, ss, track, wob, type Key as CamKey } from "../three/anim";
import { col, label, matte, paint } from "../three/mats";
import { blendPose, type Pose } from "../three/robot";
import { Colonist, EXTRAS } from "../three/colonist";
import { heightAt } from "../three/exterior";
import { Diary } from "../three/diary";
import { RollKit, type Roll } from "../three/rollkit";
import { BatteryWall } from "../three/power";
import { Bank } from "../three/works";
import { Lanterns, Leaving } from "../three/loss";
import { Fire, Key, Marks, Trust } from "../three/ember";
import { text3 } from "../three/text3d";
import { lightBudget } from "../three/lights";
import { createPart15 } from "../part15/world";
import { W16 as W } from "../cues";

type V3 = [number, number, number];
const gy = (x: number, z: number) => heightAt(x, z);
const HAND = 40152, HX = -27, HZ = -99, BURN = W.disaster - 4, MX = -9;
const k = (f: number, p: V3, l: V3, fov: number): CamKey => ({ f, v: [...p, ...l, fov] });
const KEYS: CamKey[] = [
  k(40100, [57.2, 4.2, -80.8], [57, 3.7, -97], 50), k(40110, [55, 4.8, -80], [50, 3.8, -97.6], 50), k(40158, [0, 9.0, -70], [-30, 3.4, -100], 52), k(40208, [-43.6, 4.0, -84.4], [-44.2, 3.0, -99], 49), k(40318, [-43.4, 3.7, -85.8], [-44.1, 3.0, -99], 48),
  k(40366, [-27.8, 4.0, -83.8], [-27, 2.6, -99], 49), k(40392, [-27.2, 5.5, -78.6], [-27, 2.7, -92], 49), k(40502, [-26.8, 5.2, -79.6], [-27, 2.8, -93], 48), k(40562, [-26.4, 4.0, -81.8], [-27, 3.1, -99], 50), k(40690, [-26.8, 3.8, -83.2], [-27, 3.4, -99], 49),
  k(40752, [-26.8, 6.0, -78.8], [-27, 6.0, -100], 51), k(40838, [-27.2, 7.4, -77.4], [-27, 9.6, -101], 51), k(40892, [-30.6, 2.9, -84.6], [-29.6, 2.4, -91.2], 46), k(41204, [-30.3, 2.75, -85.2], [-29.5, 2.4, -91.2], 45),
  k(41258, [-10.6, 4.4, -82.2], [-9.6, 3.0, -99], 50), k(41500, [-9.2, 3.9, -83.6], [-9.1, 2.9, -99], 49), k(41546, [-8.6, 5.5, -78.2], [-8.6, 2.6, -91], 49), k(41690, [-8.6, 5.2, -79.0], [-8.6, 2.7, -92], 48), k(41744, [-8.8, 4.0, -83.2], [-9, 3.1, -99], 49), k(41786, [-8.8, 4.2, -82.8], [-9, 3.6, -99], 49), k(41846, [-8.4, 5.0, -79.6], [-9, 5.0, -102], 50), k(42026, [-8.9, 4.7, -81.0], [-9, 4.9, -102], 49),
];

export function createPart16(renderer: THREE.WebGLRenderer, env: THREE.Texture) {
  const p15 = createPart15(renderer, env), { p14, p13, p12, p11, p10, p9, p8, p7, p6, p5, reg, storm } = p15, { shelter } = p10, { V, bots, idle, put } = p5, scene = p5.valleyScene, camera = p5.cam5, lens = p5.lens5, world: World = { scene, camera, lens, update: () => undefined };
  const racks = [0, 1].map((i) => { const b = new BatteryWall(4, 3, PAL.green); b.root.position.set(-47.6 + i * 6.8, gy(-44, -99.4), -99.4); b.root.rotation.y = i ? -0.1 : 0.1; scene.add(b.root); return b; }), third = new BatteryWall(4, 3, PAL.lime), fire = new Fire(6.4, 5.6), gone = new Leaving(16, [HX, gy(HX, HZ) + 0.6, HZ - 3], 8.6, 5, PAL.lime), lamps = new Lanterns(16, 8, 1.02, 0.66, gy, [-28.7, 0, -92.75]); third.root.position.set(HX, gy(HX, HZ) + 0.3, HZ - 4.1); third.root.scale.setScalar(0.82); fire.root.position.set(HX, gy(HX, HZ) + 0.3, HZ - 3.3); scene.add(third.root, fire.root, gone.mesh, lamps.root);
  const flag = (t: string, size: number, c: string) => { const l = label(t, size, c, 1.15, 900, 6); scene.add(l); return l; }, tries = [flag("TRY 1", 0.85, PAL.white), flag("TRY 2", 0.85, PAL.white), flag("TRY 3", 0.9, PAL.yellow)], crossed = [0, 1].map((i) => { const m = new Marks([[-47.6 + i * 6.8, 6.75, -99]]); m.root.scale.setScalar(1); scene.add(m.root); return m; });
  const R = (at: V3, scale: number, odds: number, n: number, verdict: string, t: [number, number, number, number, number]): Roll => ({ at, scale, odds, n, verdict, color: PAL.white, show: t[0], oddsAt: t[1], rollAt: t[2], land: t[3], hide: t[4] });
  const kit = new RollKit([R([HX, gy(HX, -88.6), -88.6], 0.62, 55, 96, "DISASTER", [40368, 40376, W.roll1 - 14, W.n96 + 16, 40546]), R([-8.6, gy(-8.6, -88.2), -88.2], 0.62, 50, 73, "THEY SAY NO", [41516, W.o50 - 4, W.roll2 - 26, W.n73 + 4, 41706])], [55, 50]); scene.add(kit.root);
  const t16 = text3("16", 3.6, matte(PAL.white, { emissive: col(PAL.white, 0.5), roughness: 0.8 }), paint("#3A0E9E")); scene.add(t16);
  const diary = new Diary({ title: "JUNIPER'S DIARY", day: "TURN 6", main: PAL.green, lite: PAL.lime, paper: [0.0, 0.07, 0.07], size: 0.108, rows: [["Three", "tries."], ["The", "council", "approved", "every", "one."], ["I", "will", "not", "ask", "them"], ["for", "a", "fourth."]], hot: ["every", "one.", "fourth."] }); diary.root.scale.setScalar(1.24); scene.add(diary.root);
  const bank = new Bank(PAL.green); bank.root.position.set(MX, gy(MX, -105), -105.4); scene.add(bank.root); const CX = Array.from({ length: 8 }, (_, i) => MX - 5.95 + i * 1.7), people = CX.map((x, i) => { const c = new Colonist({ ...EXTRAS[(i * 3 + 4) % 11], hair: "helmet", trim: PAL.lime }, i + 410); c.root.scale.setScalar(1.13); c.root.position.set(x, gy(x, -99.4), -99.4 + (i % 2) * 0.35); scene.add(c.root); return c; }), marks = new Marks(CX.map((x, i) => [x, 2.75, -99.2 + (i % 2) * 0.35])), key = new Key(), trust = new Trust(["JUNIPER", "THEMSELVES"], [PAL.green, PAL.cyan]); trust.root.position.set(MX, 1.9, -104); scene.add(marks.root, key.root, trust.root);
  const spot = new THREE.SpotLight("#FFE9DC", 0, 46, 0.75, 0.85, 1.2); scene.add(spot, spot.target); const look = new THREE.Vector3(), budget = lightBudget(scene), aim = (p: V3, t: V3, i: number) => { spot.position.set(...p); spot.target.position.set(...t); spot.intensity = i; };

  world.update = (f: number) => {
    if (f < HAND) p15.update(f); else { p6.hideAll6(); p7.hideAll7(); p8.hideAll8(); p9.hideAll9(); p10.hideAll10(); p11.hideAll11(); p12.hideAll12(); p13.hideAll13(); p14.hideAll14(); p15.hideAll15(); p6.council.root.visible = p6.tank.root.visible = p6.humans.root.visible = false; reg.root.visible = p7.mine.root.visible = false; p6.shell.visible = true; Object.values(bots).forEach((b) => (b.root.visible = false)); }
    spot.intensity = 0; world.scene = scene; world.camera = camera; world.lens = lens; const burn = ss(f, BURN, W.fire + 30) * (1 - ss(f, 40838, 40884)), v = track(KEYS, f), h = 0.026, shake = pulse(f, BURN + 6, 12) * 0.1 + 0.012 * burn;
    lens.exposure = 1.07 * (1 + 0.16 * pulse(f, BURN + 6, 12)); camera.position.set(v[0] + wob(f, 1, 260) * h, v[1] + wob(f, 2, 310) * h + Math.sin(f * 1.9) * shake, v[2]); look.set(v[3] + wob(f, 3, 280) * h, v[4] + wob(f, 4, 330) * h, v[5]); camera.up.set(0, 1, 0); camera.lookAt(look); camera.rotateZ(0.05 * inOut(f, 40110, 40160, 26) - 0.04 * inOut(f, 40322, 40356, 20) - 0.05 * inOut(f, 41206, 41244, 20)); camera.fov = v[6]; camera.updateProjectionMatrix();
    const F = track([{ f: 40100, v: [13.4, 0.06] }, { f: 40158, v: [40, 0.03] }, { f: 40208, v: [15, 0.06] }, { f: 40318, v: [13.6, 0.06] }, { f: 40366, v: [15, 0.05] }, { f: 40502, v: [12, 0.05] }, { f: 40562, v: [17, 0.05] }, { f: 40690, v: [15.6, 0.05] }, { f: 40838, v: [23, 0.04] }, { f: 40892, v: [6.6, 0.1] }, { f: 41204, v: [6, 0.1] }, { f: 41258, v: [17, 0.05] }, { f: 41500, v: [15.4, 0.06] }, { f: 41546, v: [10.6, 0.06] }, { f: 41690, v: [9.8, 0.06] }, { f: 41744, v: [16, 0.05] }, { f: 41846, v: [22, 0.04] }, { f: 42026, v: [20.6, 0.05] }], f); lens.focus = F[0]; lens.aperture = F[1];
    const night = f < HAND ? 0.1 : lerp(0.1, 0.5, ss(f, 40330, BURN)) + 0.22 * ss(f, 40700, 40780) - 0.46 * ss(f, 41200, 41270) + 0.2 * ss(f, 41790, 41860), at: V3 = f < 40130 ? [57, 0, -95] : f < 40340 ? [-44, 0, -97] : f < 41230 ? [HX, 0, -95] : [MX, 0, -98]; V.light(f, night, camera.position, look, at, 18); V.fog.density = 0.0032; V.sky.mesh.visible = true; storm.root.visible = false; V.colonies.forEach((c, i) => c.life(i === 0 ? 1 - 0.45 * ss(f, BURN, 40700) : 1, f, [AI.juniper.main, AI.cinder.main, AI.ledger.main][i])); kit.update(f);

    // ── two tries ──
    const rv = f < 40480 || (f > 40860 && f < 41250); racks.forEach((b, i) => { b.root.visible = rv; if (rv) b.update(f, 1, 0.5, 400 + i * 60); const q = clamp01(sp(f, [W.tried - 12, W.twice - 8][i], "SNAPPY_POP")) * (1 - ss(f, 40420, 40440)); tries[i].visible = q > 0.01; tries[i].position.set(-47.6 + i * 6.8, 5.6, -99); tries[i].scale.setScalar(Math.max(0.001, q)); crossed[i].update(f, () => 0, () => clamp01(sp(f, [W.tried + 2, W.twice + 6][i], "SNAPPY_POP")) * (1 - ss(f, 40420, 40440))); });
    const J = bots.juniper; if (f > 40130 && f < 40342) { put(J, -44.2, -95.4, 0.1, 1.15); let p: Pose = idle(f, 0); p = blendPose(p, { ...p, shL: [0.62, -0.75, 0.1], elL: 1.65, shR: [0.9, 0.75, -0.1], elR: 1.95, curlR: 0.4, head: [0.06, 0.3 * Math.sin(f / 34), 0.04] }, 1); J.pose(p); J.power(1); J.live(f); aim([-38, 10, -84], [-44, 1.5, -98], 30); }

    // ── the round room ──
    const hv = f > 40300 && f < 41262; shelter.root.visible = third.root.visible = hv; fire.root.visible = false; if (hv) {
      const lit = 1 - ss(f, BURN + 10, 40640); shelter.update(f, lit, 0); third.update(f, ss(f, W.third - 34, W.try3 + 20), 0.9 * ss(f, W.try3, W.try3 + 40), f >= BURN ? f - BURN : -1); fire.update(f, burn, ss(f, BURN + 30, 40700) * (1 - 0.6 * ss(f, 40900, 41200)));
      shelter.folk.forEach((c, i) => { const go = ss(f, BURN + 10 + i * 5, BURN + 92 + i * 6); c.root.visible = f < 40868; if (go < 0.001) return; const a = -2.5 + (i / 7) * 5, x0 = Math.sin(a) * 2.15, z0 = 0.2 - Math.cos(a) * 1.95, x1 = (i - 3.5) * 2.15 + (i > 3 ? 0.9 : -0.9), z1 = 8.2 + (i % 3) * 0.9, x = lerp(x0, x1, go), z = lerp(z0, z1, go), mv = go < 0.995, st = Math.sin(f * 0.5 + i * 1.9); c.root.position.set(x, lerp(0.32, 0.02, ss(go, 0.55, 0.75)) + (mv ? 0.07 * Math.abs(st) : 0), z); c.root.rotation.y = mv ? Math.atan2(x1 - x0, z1 - z0) : Math.PI + (i - 3.5) * 0.1; const low = ss(f, 40720, 40760); c.pose(mv ? { spine: [0.24, 0, 0], head: [0.1, 0, 0], shL: [0.9 * st + 0.4, 0, 0.1], elL: 1.5, shR: [-0.9 * st + 0.4, 0, -0.1], elR: 1.5, legL: -0.8 * st, knL: 0.6 + 0.5 * st, legR: 0.8 * st, knR: 0.6 - 0.5 * st } : { spine: [0.05 + 0.1 * low, 0, 0], head: [-0.08 + 0.45 * low, 0, 0], shL: [lerp(2.3, 0.1, low), 0, 0.3 - 0.18 * low], elL: lerp(1.7, 0.25, low), shR: [lerp(2.3, 0.1, low), 0, -0.3 + 0.18 * low], elR: lerp(1.7, 0.25, low) }); c.puff(-1); });
      if (f < 40868) { const help = ss(f, BURN + 12, BURN + 40); put(J, lerp(HX, HX + 5.6, help), lerp(HZ - 2.2, HZ + 4.6, help), lerp(0, -2.2, help), 1.12); J.root.position.y = gy(HX, HZ) + lerp(0.32, 0.3, help); let p: Pose = idle(f, 0); p = blendPose(p, { ...p, shL: [0.75, 0, 0.6], elL: 0.8, wrL: [0, 1.3, 0], curlL: 0.1, shR: [0.75, 0, -0.6], elR: 0.8, wrR: [0, -1.3, 0], curlR: 0.1 }, 1 - help); p = blendPose(p, { ...p, spine: [0.12, 0, 0], shL: [1.9, 0, 0.5], elL: 0.5, curlL: 0.05, shR: [1.5 + 0.3 * Math.sin(f / 6), 0, -0.5], elR: 0.5, curlR: 0.05 }, help * (1 - ss(f, 40710, 40750))); p = blendPose(p, { ...p, spine: [0.16, 0, 0], head: [0.36, 0, 0], shL: [0.1, 0, 0.1], elL: 0.2, shR: [0.1, 0, -0.1], elR: 0.2 }, ss(f, 40710, 40750)); J.pose(p); J.power(1); J.live(f); if (f < BURN) aim([-22, 10, -82], [HX, 1.5, HZ], 24); }
    }
    { const q = clamp01(sp(f, W.third - 2, "SNAPPY_POP")) * (1 - ss(f, BURN + 6, BURN + 20)); tries[2].visible = q > 0.01; tries[2].position.set(HX, 5.9, HZ - 3); tries[2].scale.setScalar(Math.max(0.001, q)); }
    gone.mesh.visible = false; if (f > 40700 && f < 40900) gone.update(f, W.people - 6, 88, ss(f, 40850, 40890)); { const n = ss(f, W.n16 - 2, W.n16 + 22) * (1 - ss(f, 40850, 40874)); t16.visible = n > 0.01; t16.position.set(HX, 12.8 + 0.6 * ss(f, W.n16, 40860), -104); t16.scale.setScalar(Math.max(0.001, n)); }

    // ── the diary ──
    const dv = f > 40850 && f < 41252; lamps.root.visible = dv; if (dv && f >= 40868) { put(J, -30.9, -91.0, 0.16, 1.14); let p: Pose = { ...idle(f, 0, 0.6), spine: [0.14, 0, 0], head: [0.4, 0.08 * Math.sin(f / 70), 0], shL: [0.1, 0, 0.08], elL: 0.2, shR: [0.1, 0, -0.08], elR: 0.2 }; p = blendPose(p, { ...p, spine: [0.08, 0, 0], head: [0.14, 0.34, 0.03], shL: [0.95, -0.1, 0.2], elL: 1.35, wrL: [0, 1.2, 0], curlL: 0.15 }, inOut(f, W.w[0] - 10, W.w[8] - 6, 22)); p = blendPose(p, { ...p, spine: [0.1, 0, 0], head: [0.22, 0.3 * Math.sin(f / 12) * (1 - ss(f, W.w[11], W.w[14])), 0], shR: [0.75, 0.95, -0.12], elR: 1.75 }, ss(f, W.w[8] - 4, W.w[8] + 22)); J.pose(p); J.power(0.85, 0.9); J.live(f); aim([-26, 7, -84], [-30, 1.4, -91.4], 24); }
    const dk = clamp01(sp(f, W.writes - 6, "SNAPPY_POP")) * (1 - ss(f, 41208, 41226)); diary.update(dk, W.w.map((x) => clamp01(sp(f, x - 3, "SNAPPY_POP")))); diary.root.position.set(-28.55, gy(-28, -91) + 2.4 + 0.012 * Math.sin(f / 46), -90.6); diary.root.rotation.y = -0.18 + 0.02 * Math.sin(f / 70);

    // ── nobody takes the key ──
    const mv = f > 41190, nay = ss(f, W.vote - 4, W.no + 6); bank.root.visible = mv && f < 41830; if (bank.root.visible) { bank.root.position.y = gy(MX, -105) - 8 * ss(f, 41782, 41824); bank.update(f, 1, -1, f * 0.2); } people.forEach((c, i) => { c.root.visible = mv; if (!mv) return; const proud = inOut(f, W.trained - 8 + i * 4, W.vote - 10, 14), sh = nay * Math.sin(f / 6 + i) * (1 - ss(f, 41790, 41820)), b = Math.sin(f / 24 + i * 1.4), back = ss(f, W.no - 4 + (i % 3) * 5, W.no + 30 + (i % 3) * 5); c.root.position.set(CX[i], gy(CX[i], -99.4), -99.4 + (i % 2) * 0.35 - 0.9 * back); c.root.rotation.y = (MX - CX[i]) * 0.03 + (1 - proud) * (1 - nay) * (i < 4 ? -0.3 : -0.45); c.pose({ spine: [0.02 + 0.1 * back, 0, 0], head: [0.02 + 0.2 * back, 0.42 * sh + 0.08 * b, 0], shL: [lerp(0.12, 0.85, Math.max(proud, 0)) * (1 - nay) + 1.2 * nay, -0.62 * proud * (1 - nay), 0.12], elL: lerp(0.3, 1.75, proud) * (1 - nay) + 1.4 * nay, shR: [lerp(0.12, 0.85, proud) * (1 - nay) + 1.2 * nay, 0.62 * proud * (1 - nay), -0.12], elR: lerp(0.3, 1.75, proud) * (1 - nay) + 1.4 * nay }); c.live(f); });
    marks.root.visible = mv; if (mv) marks.update(f, (i) => clamp01(sp(f, W.trained - 6 + i * 9, "SNAPPY_POP")) * (1 - ss(f, 41504, 41516)), (i) => clamp01(sp(f, W.vote + i * 3, "SNAPPY_POP")) * (1 - ss(f, 41782, 41800)));
    if (mv) { put(J, -17.6, -96.2, 0.95 - 0.2 * ss(f, 41830, 41860), 1.16); const give = inOut(f, W.asks - 14, W.no + 20, 20), take = ss(f, 41812, 41850); let p: Pose = idle(f, 0); p = blendPose(p, { ...p, shL: [1.25, 0, 0.35], elL: 0.35, wrL: [0, 1.4, 0], curlL: 0.05, shR: [1.1, 0, -0.3], elR: 0.5, wrR: [0, -1.4, 0], curlR: 0.05, head: [0.02, 0, 0] }, give); p = blendPose(p, { ...p, spine: [0.1, 0, 0], head: [0.3, 0, 0], shL: [0.75, -0.2, 0.1], elL: 1.2, wrL: [0, 1.4, 0], curlL: 0.1, shR: [0.75, 0.2, -0.1], elR: 1.2, wrR: [0, -1.4, 0], curlR: 0.1 }, take); J.pose(p); J.power(1); J.live(f); aim([-2, 11, -82], [-10, 1.5, -99], 22);
      const out = ss(f, W.asks - 4, W.over + 14), ret = ss(f, W.no + 18, 41836), kx = lerp(lerp(-16.3, MX, out), -16.5, ret), kz = lerp(lerp(-95.2, -95.6, out), -95.2, ret); key.root.position.set(kx, lerp(lerp(2.0, 2.7, out), 1.85, ret) + 0.9 * Math.sin(Math.PI * (out * (1 - ret) + ret * (1 - ret))) * 0.4 + 0.05 * Math.sin(f / 16), kz); key.update(f, clamp01(sp(f, W.asks - 18, "SNAPPY_POP")) * lerp(1, 0.8, ret)); } else key.root.visible = false;
    trust.update(f, clamp01(sp(f, 41806, "SNAPPY_POP")) * (f > 41800 ? 1 : 0), [lerp(0.62, 0.36, ss(f, W.fire2, W.trust + 10)), lerp(0.74, 0.13, ss(f, W.themselves - 4, W.less + 18))]); if (f <= 41800) trust.root.visible = false;
    budget();
  };
  return Object.assign(world, { p15, key, people });
}
