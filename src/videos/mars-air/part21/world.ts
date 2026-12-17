/**
 * Part 21 (global frames 52452–54792): the verdict.
 *   Cinder's report card: lives 1st, staying 2nd, air 1st, a vote: a cross; between two lines, the wristbands
 *   → Juniper: a tank with 2 DAYS in it, sixteen lanterns, and the seven keys it gave back
 *   → (Warp) four small Marses, odds that won't sit still, ONE RUN EACH, the die and the numbers it threw
 *   → (Warp) four full columns, the easy part → one key, four who could hold it: WHO CONTROLS IT?
 */
import * as THREE from "three";
import { AI, PAL } from "../palette";
import type { World } from "../three/engine";
import { clamp01, inOut, lerp, pulse, sp, ss, track, wob, type Key as CamKey } from "../three/anim";
import { col, label, matte, paint } from "../three/mats";
import { blendPose, type Pose } from "../three/robot";
import { Colonist, EXTRAS } from "../three/colonist";
import { heightAt } from "../three/exterior";
import { Die, Globe, makeSpace } from "../three/arena";
import { Warp } from "../three/signal";
import { Lanterns } from "../three/loss";
import { Key, Marks } from "../three/ember";
import { Plinth } from "../three/handover";
import { Echoes, OddsCloud, ReportCard } from "../three/verdict";
import { text3 } from "../three/text3d";
import { lightBudget } from "../three/lights";
import { createPart20 } from "../part20/world";
import { W21 as W } from "../cues";

type V3 = [number, number, number];
const gy = (x: number, z: number) => heightAt(x, z);
const HAND = 52492, UP = 53756, DOWN = 54330, CARD: V3 = [5.6, 6.3, -91], KX = 29, KZ = -93.5, CX = [-10, 15.5, 41, 66.5];
const k = (f: number, p: V3, l: V3, fov: number): CamKey => ({ f, v: [...p, ...l, fov] });
const KV: CamKey[] = [
  k(52452, [57, 4.6, -79.4], [57.3, 6.4, -108], 52), k(52462, [55, 5.0, -78.8], [50, 5.8, -106], 52), k(52522, [4.6, 5.6, -77.4], [3.6, 5.2, -91], 51), k(52700, [3.8, 5.1, -78.8], [3.4, 5.0, -91], 50), k(52830, [2.8, 4.9, -79.4], [3.2, 4.9, -91], 50),
  k(52884, [-8.6, 3.0, -91.6], [-9.1, 2.1, -97.4], 44), k(52916, [-8.95, 2.7, -94.2], [-9.28, 2.04, -97.4], 41), k(53004, [-9.05, 2.62, -94.6], [-9.3, 2.04, -97.4], 40), k(53052, [2.4, 5.0, -79.8], [3.5, 5.4, -91], 50), k(53146, [3.8, 4.9, -80.8], [4.2, 5.5, -91], 50),
  k(53208, [-21.6, 5.6, -87.6], [-21.8, 6.2, -113], 51), k(53356, [-22.2, 5.2, -89.6], [-22.4, 6.4, -113], 50), k(53404, [-30.0, 3.6, -84.6], [-30.2, 2.7, -94], 51), k(53524, [-30.2, 3.1, -85.8], [-30.3, 2.6, -94], 51), k(53584, [-31.6, 4.9, -83.4], [-31.8, 3.4, -97], 51), k(53724, [-31.4, 4.5, -84.8], [-31.6, 3.7, -97], 51), k(53760, [-31, 12, -84], [-31, 42, -116], 54),
];
const KS: CamKey[] = [k(53752, [0, 0.8, 19], [0, 0.6, 0], 48), k(53850, [0, 0.6, 15.6], [0, 0.3, 0], 48), k(53990, [0.4, 0.6, 15.0], [0, 0.3, 0], 48), k(54110, [0, 0.3, 14.4], [0, 0.2, 0], 48), k(54230, [0, -0.2, 12.2], [0, -0.4, 0], 47), k(54300, [0, -0.9, 9.0], [0, -1.6, 2], 46), k(54334, [0, -1.4, 6.8], [0, -1.9, 2], 46)];
const KE: CamKey[] = [k(54326, [30, 15, -33], [29, 10.6, -96], 56), k(54440, [30, 11.6, -42], [29, 10.4, -96], 56), k(54566, [29.6, 10.6, -46], [28.6, 10.4, -96], 56), k(54628, [28.4, 4.2, -82.0], [29, 3.5, -94], 51), k(54700, [29.4, 3.8, -83.4], [29, 3.9, -94], 51), k(54792, [30.0, 3.5, -84.2], [29, 4.3, -94], 51)];

export function createPart21(renderer: THREE.WebGLRenderer, env: THREE.Texture) {
  const p20 = createPart20(renderer, env), { p19, p18, p17, p16, p15, p14, p13, p12, p11, p10, p9, p8, p7, p6, p5, reg, storm, cols } = p20, { reserve } = p19, { V, bots, idle, put } = p5, scene = p5.valleyScene, camera = p5.cam5, lens = p5.lens5, world: World = { scene, camera, lens, update: () => undefined };
  const card = new ReportCard(), lamps = new Lanterns(16, 8, 1.04, 0.66, gy, [-30.2, 0, -92.4]); card.root.position.set(...CARD); scene.add(card.root, lamps.root);
  const big = (t: string, size: number, c: string, e = 0.45) => { const m = text3(t, size, matte(c, { emissive: col(c, e), roughness: 0.8 }), paint("#3A0E9E", { roughness: 0.35 })); m.castShadow = true; scene.add(m); return m; }, two = big("2 DAYS", 2.6, PAL.yellow, 0.5), t16 = big("16", 2.6, PAL.white, 0.5), back = big("KEYS BACK", 1.7, PAL.lime), who = big("WHO CONTROLS IT?", 1.08, PAL.yellow, 0.5);
  const ticks = new Marks(CX.map((x): V3 => [x, 23.6, -94])), easy = label("AIR: THE EASY PART", 4.4, PAL.white, 1.15, 900, 8), key = new Key(), plinth = new Plinth(), gov = new Colonist({ ...EXTRAS[5], hair: "helmet", trim: PAL.cyan }, 470); plinth.root.children.forEach((c, i) => { if (i >= 3) c.visible = false; }); plinth.root.position.set(KX, gy(KX, KZ), KZ); gov.root.scale.setScalar(1.3); scene.add(ticks.root, easy, key.root, plinth.root, gov.root);
  // four runs, one die
  const deep = new THREE.Scene(); deep.environment = env; deep.environmentIntensity = 0.5; deep.add(makeSpace(renderer)); const globes = [AI.juniper.main, AI.cinder.main, AI.ledger.main, PAL.cyan].map((c, i) => { const g = new Globe(c, 11 + i * 3); g.root.scale.setScalar(0.8); deep.add(g.root); return g; }), die = new Die(1.35), cloud = new OddsCloud(12), echo = new Echoes([1, 99, 3, 96, 5, 97, 4, 45]), warp = new Warp(), say = (t: string, size: number, c: string) => { const m = text3(t, size, matte(c, { emissive: col(c, 0.5), roughness: 0.8 }), paint("#5A1AD0")); deep.add(m); return m; }, s1 = say("NOT A PREDICTION", 1.0, PAL.white), s2 = say("JUDGMENT CALLS", 1.0, PAL.lime), s3 = say("ONE RUN EACH", 1.1, PAL.yellow), sunS = new THREE.DirectionalLight("#FFE2C8", 2.4); sunS.position.set(-6, 8, 10); deep.add(die.root, cloud.root, echo.root, sunS, new THREE.HemisphereLight("#9A70FF", "#30007A", 0.7)); [scene, deep].forEach((s) => warp.add(s));
  const q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), e1 = new THREE.Euler(), spot = new THREE.SpotLight("#FFE9DC", 0, 60, 0.8, 0.85, 1.2); scene.add(spot, spot.target); const look = new THREE.Vector3(), budget = lightBudget(scene), aim = (p: V3, t: V3, i: number) => { spot.position.set(...p); spot.target.position.set(...t); spot.intensity = i; };

  world.update = (f: number) => {
    const where = f < UP ? 0 : f < DOWN ? 1 : 2; if (f < HAND) p20.update(f); else if (where !== 1) { p6.hideAll6(); p7.hideAll7(); p8.hideAll8(); p9.hideAll9(); p10.hideAll10(); p11.hideAll11(); p12.hideAll12(); p13.hideAll13(); p14.hideAll14(); p15.hideAll15(); p16.hideAll16(); p17.hideAll17(); p18.hideAll18(); p19.hideAll19(); p20.hideAll20(); p6.council.root.visible = p6.tank.root.visible = false; reg.root.visible = false; p6.shell.visible = true; Object.values(bots).forEach((b) => (b.root.visible = false)); }
    const v = track(where === 0 ? KV : where === 1 ? KS : KE, f), close = f > 52880 && f < 53020, h = where === 1 ? 0.03 : close ? 0.01 : f > 54320 && f < 54600 ? 0.07 : 0.026, shake = [W.lives, W.second, W.best, W.vote].reduce((a, x) => a + pulse(f, x + 2, 7) * 0.03, 0) + pulse(f, W.days + 4, 9) * 0.05 + pulse(f, W.n16 + 4, 9) * 0.05 + pulse(f, W.controls + 4, 10) * 0.05 + pulse(f, 54124, 9) * 0.05;
    camera.position.set(v[0] + wob(f, 1, 260) * h, v[1] + wob(f, 2, 310) * h + Math.sin(f * 1.9) * shake, v[2]); look.set(v[3] + wob(f, 3, 280) * h, v[4] + wob(f, 4, 330) * h, v[5]); camera.up.set(0, 1, 0); camera.lookAt(look); camera.rotateZ(where === 0 ? 0.06 * inOut(f, 52462, 52508, 24) + 0.05 * inOut(f, 52836, 52874, 18) - 0.04 * inOut(f, 53008, 53044, 18) + 0.05 * inOut(f, 53150, 53200, 22) : 0); camera.fov = v[6]; camera.updateProjectionMatrix(); world.camera = camera; world.lens = lens; lens.exposure = 1.07;
    warp.update(f, Math.max(ss(f, 53730, UP - 2) * (1 - ss(f, UP + 2, 53786)), ss(f, 54302, DOWN - 2) * (1 - ss(f, DOWN + 2, 54360))));
    const F = track(where === 0 ? [{ f: 52452, v: [17, 0.05] }, { f: 52522, v: [13.6, 0.06] }, { f: 52830, v: [11.6, 0.06] }, { f: 52916, v: [3.1, 0.09] }, { f: 53004, v: [2.8, 0.09] }, { f: 53052, v: [10.6, 0.06] }, { f: 53146, v: [9.2, 0.07] }, { f: 53208, v: [24, 0.04] }, { f: 53356, v: [22, 0.05] }, { f: 53404, v: [9.4, 0.04] }, { f: 53524, v: [8.6, 0.04] }, { f: 53584, v: [12.6, 0.04] }, { f: 53724, v: [11.4, 0.04] }, { f: 53760, v: [60, 0.02] }] : where === 1 ? [{ f: 53752, v: [19, 0.02] }, { f: 54110, v: [14, 0.03] }, { f: 54230, v: [10.4, 0.04] }, { f: 54334, v: [5, 0.06] }] : [{ f: 54326, v: [62, 0.02] }, { f: 54566, v: [49, 0.02] }, { f: 54628, v: [11.6, 0.045] }, { f: 54792, v: [9.6, 0.045] }], f); lens.focus = F[0]; lens.aperture = F[1];

    if (where === 1) {
      world.scene = deep; const focus = ss(f, 54100, 54250); globes.forEach((g, i) => { const hop = f > W.mars - 8 + i * 5 ? 0.12 * pulse(f, W.mars + i * 5, 12) : 0; g.root.position.set((i - 1.5) * 5.0, 1.7 + 0.1 * Math.sin(f / 40 + i) + 2.2 * focus, -1 - 3 * focus); g.root.scale.setScalar(0.8 * (1 + hop)); g.update(f + i * 400, 1, 0, 1); });
      const say1 = (m: THREE.Mesh, a0: number, out: number, y: number) => { const a = sp(f, a0 - 4, "HEAVY_SLAM"), o = ss(f, out, out + 18); m.visible = f > a0 - 6 && o < 1; m.position.set(0, y + (1 - a) * -5 - o * 5, 1.5); }; say1(s1, W.prediction - 20, 53878, -3.5); say1(s2, W.judgment, 53984, -3.5); say1(s3, W.one, 54096, -3.5); cloud.update(f, inOut(f, W.odds - 6, 53986, 22));
      const D0 = 54092, a = sp(f, D0, "HEAVY_SLAM"), roll = 1 - ss(f, D0, 54196); die.root.visible = f > D0 - 2; die.root.position.set(0, -2.2 + (1 - a) * 7, 2); q1.copy(die.face(1, new THREE.Vector3(0, 0.22, 1))); q2.setFromEuler(e1.set(roll * 9, roll * 13, roll * 5)); die.orient(q2.multiply(q1)); die.light(PAL.white, 0.3); echo.update(f, W.dice - 6, [0, -1.9, 2]); return;
    }

    world.scene = scene; spot.intensity = 0; const night = where === 2 ? lerp(0.08, 0.34, ss(f, 54566, 54630)) : lerp(0.1, 0.14, ss(f, 52452, 52500)) + 0.34 * inOut(f, 53156, 53540, 40), shade: V3 = f < 52480 ? [57, 0, -94] : f < 53170 ? [1, 0, -92] : where === 0 ? [-28, 0, -100] : f < 54580 ? [29, 0, -96] : [29, 0, -94]; V.light(f, night, camera.position, look, shade, where === 2 && f < 54600 ? 62 : 19); V.fog.density = 0.0032; V.sky.mesh.visible = true; storm.root.visible = false; V.colonies.forEach((c, i) => c.life(i === 2 || where === 2 ? 1 : lerp(0.45, 1, ss(f, 52452, 52516)), f, [AI.juniper.main, AI.cinder.main, AI.ledger.main][i])); p6.humans.root.visible = where === 2 || f < HAND;

    // ── the card, and the band ──
    const C = bots.cinder, cv = f >= 52470 && f < 53230; card.root.visible = false; if (cv) { card.update(f, clamp01(sp(f, 52496, "HEAVY_SLAM")), [W.lives, W.staying, W.best, W.vote]); if (f >= HAND) { reg.root.visible = true; reg.update(f, { lit: 1, arms: 1, band: [1, 1, 1, 1, 1], beat: ss(f, W.wear - 14, W.band), gate: 1, lock: 1, pod: Array.from({ length: 9 }, () => 1), calm: 1 }); put(C, 0.6, -89.6, 0.22, 1.3); const pt = Math.max(inOut(f, W.cinder - 10, W.staying + 20, 16), inOut(f, W.people - 8, W.best + 20, 14)), fold = ss(f, 53030, 53050); let p: Pose = idle(f, 2, 0.6); p = blendPose(p, { ...p, shL: [1.5, 0, 0.85], elL: 0.2, wrL: [0, 1.2, 0], curlL: 0.05, head: [-0.06, 0.45, 0] }, pt); p = blendPose(p, { ...p, shL: [-0.3, 0, 0.26], elL: 0.55, shR: [-0.3, 0, -0.26], elR: 0.55, head: [0.1, 0.28, 0] }, fold); C.pose(p); C.power(1); C.live(f, { blink: false }); aim([-4, 11, -78], [3, 3, -91], 30); } }

    // ── Juniper: two days, sixteen, seven ──
    const J = bots.juniper, jv = where === 0 && f > 53130; lamps.root.visible = jv; reserve.root.visible = jv; two.visible = t16.visible = back.visible = false; if (jv) { const tk = p6.tank; tk.root.visible = true; tk.root.position.set(-27, gy(-27, -114) - 0.1, -114); tk.update(f, lerp(0.34, 0.055, ss(f, 53170, W.days + 8)), 0.95, 0.2); { const r = clamp01(sp(f, 53540, "SNAPPY_POP")); reserve.root.visible = f > 53540; reserve.root.scale.setScalar(Math.max(0.001, r)); reserve.update(f, 1, 1, (i) => ss(f, W.handed - 20 + i * 8, W.handed + 22 + i * 8), [-34.5 - reserve.root.position.x, 2.4, -92.5 - reserve.root.position.z], 0); lamps.root.visible = f > 53352; lamps.root.position.y = -1.4 * (1 - ss(f, 53352, 53396)); } { const a = sp(f, W.two - 4, "HEAVY_SLAM"), o = ss(f, 53362, 53382); two.visible = f > W.two - 6 && o < 1; two.position.set(-17.2, 7.8 + (1 - a) * 8 + o * 10, -111); const b = sp(f, W.n16 - 4, "HEAVY_SLAM"), o2 = ss(f, 53540, 53560); t16.visible = f > W.n16 - 6 && o2 < 1; t16.position.set(-30.2, 4.9 + (1 - b) * 7 + o2 * 9, -99); const c = sp(f, W.keys - 5, "HEAVY_SLAM"); back.visible = f > W.keys - 7; back.position.set(-31, 7.5 + (1 - c) * 7, -100.5); }
      put(J, -34.9, -93.2, 0.5, 1.18); const low = inOut(f, 53360, 53560, 18), bow = ss(f, W.handed - 8, W.handed + 16); let p: Pose = idle(f, 0); p = blendPose(p, { ...p, spine: [0.14, 0, 0], head: [0.4, 0, 0], shL: [0.1, 0, 0.08], elL: 0.2, shR: [0.1, 0, -0.08], elR: 0.2 }, low); p = blendPose(p, { spine: [0.26, 0, 0], chest: [0.12, 0, 0], head: [0.14, 0, 0], shR: [0.75, 0.95, -0.12], elR: 1.75, shL: [-0.2, 0, 0.22], elL: 0.3 }, bow); J.pose(p); J.power(1); J.live(f); aim([-38, 11, -80], [-31, 1, -95], 34); }

    // ── the easy part, the hard part ──
    const ev = where === 2; ticks.root.visible = ev; easy.visible = key.root.visible = plinth.root.visible = gov.root.visible = who.visible = false; if (ev) {
      const down = ss(f, 54560, 54606); cols.forEach((c, i) => { const q = 1 - down; c.update(q > 0.02 ? q * 1.28 : 0, lerp(0.3, [0.72, 0.84, 0.9, 0.62][i], ss(f, 54346 + i * 6, 54430 + i * 6)) + 0.005 * Math.sin(f / 9 + i), 0); }); ticks.update(f, (i) => clamp01(sp(f, W.every3 - 4 + i * 11, "SNAPPY_POP")) * (1 - ss(f, 54556, 54576)) * 3.6, () => 0); const q = clamp01(sp(f, W.easy - 8, "SNAPPY_POP")) * (1 - ss(f, 54556, 54576)); easy.visible = q > 0.01; easy.position.set(28.3, 2.7, -81); easy.scale.setScalar(Math.max(0.001, q));
      const up = ss(f, 54560, 54612), on = f > 54556; key.root.visible = plinth.root.visible = gov.root.visible = on; if (on) { plinth.root.position.y = gy(KX, KZ) - 1.6 * (1 - up); plinth.update(f, 1); key.update(f * 0.7, clamp01(sp(f, 54576, "SNAPPY_POP"))); key.root.scale.multiplyScalar(2.15); key.root.position.set(KX, 3.35 + 0.08 * Math.sin(f / 22), KZ); const want = (i: number) => ss(f, W.deciding - 14 + i * 12, W.deciding + 10 + i * 12), P: [number, number][] = [[25.3, -92.2], [32.7, -92.2], [26.6, -95.6]], R3 = [bots.juniper, bots.ledger, bots.cinder]; R3.forEach((b, i) => { const [x, z] = P[i], w = want(i), s = i % 2 ? -1 : 1; put(b, x, z, Math.atan2(KX - x, KZ - z) * (i === 2 ? 0.45 : 0.82), 1.28); let p: Pose = idle(f, i, 0.7); p = blendPose(p, s > 0 ? { ...p, spine: [0.08, 0, 0], shL: [1.55, 0, 0.35], elL: 0.25, curlL: 0.05, wrL: [0, 1.2, 0], head: [-0.12, 0.2, 0] } : { ...p, spine: [0.08, 0, 0], shR: [1.55, 0, -0.35], elR: 0.25, curlR: 0.05, wrR: [0, -1.2, 0], head: [-0.12, -0.2, 0] }, w); b.pose(p); b.power(1); b.live(f, { blink: i !== 2 }); }); { const w = want(3), b = Math.sin(f / 24); gov.root.position.set(31.4, gy(31.4, -95.6), -95.6); gov.root.rotation.y = -0.4; gov.pose({ spine: [0.04 + 0.06 * w, 0, 0], head: [-0.16, 0.06 * b, 0], shL: [0.15, 0, 0.12], elL: 0.35, shR: [0.15 + 1.6 * w, 0, -0.2], elR: 0.4 - 0.15 * w }); gov.live(f); } aim([22, 11, -80], [29, 2, -94], 46); const a = sp(f, W.who - 4, "HEAVY_SLAM"); who.visible = f > W.who - 6; who.position.set(29, 7.1 + (1 - a) * 6, -96); }
    }
    budget();
  };
  return Object.assign(world, { p20, who, hideAll21: () => { [card.root, lamps.root, two, t16, back, who, ticks.root, easy, key.root, plinth.root, gov.root, reserve.root].forEach((o) => (o.visible = false)); cols.forEach((c) => (c.root.visible = false)); warp.update(0, 0); spot.intensity = 0; } });
}
