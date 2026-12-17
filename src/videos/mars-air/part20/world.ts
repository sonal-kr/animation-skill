/**
 * Part 20 (global frames 49648–52452): MONTH 52, the swarm writes 1 2 3.
 *   TEST 1 · air: the four columns from the storm now fill past what each colony breathes, the humans' too
 *   TEST 2 · lives: 103, 44, 16 (one fire), 1 → TEST 3 · the ship home: 110, 93, 76 walk to it
 *   → Ledger among its forty-four lanterns and the 5x tag: just 69 leave; the colony most people chose to stay in.
 */
import * as THREE from "three";
import { AI, PAL } from "../palette";
import type { World } from "../three/engine";
import { clamp01, inOut, lerp, pulse, rnd, sp, ss, track, wob, type Key } from "../three/anim";
import { col, label, matte, paint } from "../three/mats";
import { blendPose, type Pose } from "../three/robot";
import { heightAt } from "../three/exterior";
import { pictures, Swarm, SWARM, type Formation } from "../three/jezero";
import { AirColumn } from "../three/power";
import { Toll, Transit } from "../three/signal";
import { LandingKit } from "../three/arrival";
import { Stream } from "../three/goodbye";
import { Fire, Marks } from "../three/ember";
import { text3 } from "../three/text3d";
import { lightBudget } from "../three/lights";
import { createPart19 } from "../part19/world";
import { W20 as W } from "../cues";

type V3 = [number, number, number];
const gy = (x: number, z: number) => heightAt(x, z);
const HAND = 49712, SH = 4.6, SHIP: V3 = [29, 0, -84], CX = [-13, 14.5, 42, 69.5], SKY: V3 = [29, 38, -122];
const k = (f: number, p: V3, l: V3, fov: number): Key => ({ f, v: [...p, ...l, fov] });
const KEYS: Key[] = [
  k(49648, [10.35, 2.9, -90], [10.6, 3, -96], 46), k(49658, [10.4, 3.2, -89.2], [11, 3.4, -96.4], 46), k(49728, [29, 15, -23], [29, 26, -122], 57), k(49900, [29, 14.2, -27], [29, 27.5, -122], 56),
  k(49966, [30, 14.5, -35], [30, 11.0, -96], 56), k(50256, [30, 12.5, -40], [30, 11.4, -96], 56), k(50316, [29, 14.6, -24], [29, 27.0, -122], 57), k(50394, [29.4, 15.4, -18], [29.4, 23, -110], 56), k(50452, [30, 15.4, -21], [29.5, 12.6, -84], 56), k(51046, [29.5, 13.2, -25.5], [29.5, 12.2, -84], 56),
  k(51098, [29, 14.4, -26], [29, 27.4, -122], 56), k(51166, [29, 15.4, -29], [29, 22, -112], 55), k(51214, [29, 16.4, -42], [29, 10.4, -92], 55), k(51850, [29, 13.6, -46.5], [29, 11.0, -94], 55), k(51908, [56.6, 4.8, -80.8], [57.2, 3.2, -98], 49), k(52140, [57.1, 3.9, -83.6], [57.4, 3.2, -98], 48),
  k(52190, [30, 14.2, -45], [29.6, 11.0, -95], 55), k(52268, [30.4, 13.6, -46.4], [30, 11.0, -95], 55), k(52336, [56.6, 5.4, -75], [57.2, 7.0, -108], 53), k(52452, [57, 4.6, -79.4], [57.3, 6.4, -108], 52),
];
const scatter = (): Formation => { const p = new Float32Array(SWARM * 3), c = new Float32Array(SWARM * 3), o = new THREE.Color(), cs = [PAL.magenta, PAL.purple, PAL.azure]; for (let i = 0; i < SWARM; i++) { p.set([(rnd(i + 0.3) - 0.5) * 9, 2.4 + rnd(i + 0.7) * 2.4, -0.6 - rnd(i + 0.9) * 1.4], i * 3); o.set(cs[i % 3]); c.set([o.r, o.g, o.b], i * 3); } return { p, c }; };

export function createPart20(renderer: THREE.WebGLRenderer, env: THREE.Texture) {
  const p19 = createPart19(renderer, env), { p18, p17, p16, p15, p14, p13, p12, p11, p10, p9, p8, p7, p6, p5, reg, storm } = p19, { strike } = p18, { tag, lanterns } = p11, { desk } = p10, { V, bots, idle, put } = p5, scene = p5.valleyScene, camera = p5.cam5, lens = p5.lens5, world: World = { scene, camera, lens, update: () => undefined };
  const swarm = new Swarm([0, 0, -96]), pics = pictures(), dust = scatter(); scene.add(swarm.mesh); const SHOW: [number, number, Formation][] = [[W.tests - 34, 49932, pics.badges], [W.two - 20, 50420, pics.lives], [W.three - 20, 51194, pics.ship]];
  const cols = [AI.juniper.main, AI.cinder.main, AI.ledger.main, PAL.cyan].map((c) => new AirColumn(c)), needs = CX.map(() => label("NEEDED", 1.75, PAL.white, 1.1, 900, 8)), ticks = new Marks(CX.map((): V3 => [0, 0, 0])), ticksAt = CX.map((x): V3 => [x, 23.6, -94]); const who = ["JUNIPER", "CINDER", "LEDGER", "HUMANS"].map((t, i) => { const l = label(t, 2.1, PAL.white, 1.15, 900, 8); l.position.set(CX[i], 0.9, -91.5); scene.add(l); return l; }); cols.forEach((c, i) => { c.root.position.set(CX[i], 2.2, -96); scene.add(c.root, needs[i]); }); ticks.root.children.forEach((c, j) => { const p = ticksAt[Math.floor(j / 2)]; c.position.set(...p); c.userData.y = p[1]; }); scene.add(ticks.root);
  const flag = (t: string, size: number, c: string) => { const l = label(t, size, c, 1.15, 900, 10); scene.add(l); return l; }, test = ["TEST 1", "TEST 2", "TEST 3"].map((t) => flag(t, 6.2, PAL.yellow)), word = ["AIR", "LIVES", "THE SHIP HOME"].map((t) => flag(t, 4.4, PAL.white));
  const TX = [-16.5, 14, 44.5, 75.5], tolls = [new Toll(16, "JUNIPER", AI.juniper.main), new Toll(1, "CINDER", AI.cinder.main), new Toll(44, "LEDGER", AI.ledger.main), new Toll(103, "HUMANS", PAL.cyan)], at = [W.n16, W.n1, W.n44, W.n103], flame = new Fire(5, 5.4), oneFire = flag("ONE FIRE", 1.9, PAL.white); tolls.forEach((t, i) => { t.root.position.set(TX[i], 10.6, -84); scene.add(t.root); }); flame.root.scale.setScalar(1.5); flame.root.position.set(TX[0] + 14.6, 1.0, -82); scene.add(flame.root);
  const ship = new Transit(), gear = new LandingKit(SH); ship.root.add(gear.root); ship.root.position.set(SHIP[0], gy(SHIP[0], SHIP[2]) + SH, SHIP[2]); scene.add(ship.root); const S = (n: number, x: number, tint: string, end: number) => new Stream(n, [[x, 0, -124], [x + (29 - x) * 0.3, 0, -113], [x + (29 - x) * 0.72, 0, -101], [end, 0, -87.5]], tint, gy), streams = [S(110, 110, PAL.cyan, 34), S(93, -52, PAL.green, 24), S(76, 2, PAL.pink, 27), S(69, 55, PAL.orange, 31)]; streams.forEach((s) => scene.add(s.root));
  const big = (t: string, size: number, c: string, e = 0.45) => { const m = text3(t, size, matte(c, { emissive: col(c, e), roughness: 0.8 }), paint("#3A0E9E", { roughness: 0.35 })); scene.add(m); return m; }, month = big("MONTH 52", 9, PAL.yellow, 0.5), seats = big("300 FREE SEATS", 3.6, PAL.yellow), nums = ["110", "93", "76", "69"].map((n, i) => big(n, i === 3 ? 6.8 : 6, i === 3 ? PAL.yellow : PAL.white)), stay = big("MOST STAYED", 3.3, PAL.yellow), NP: V3[] = [[70, 10.4, -100], [-12, 10.4, -100], [13.5, 17.6, -112], [43, 17.8, -112]], names = ["HUMANS", "JUNIPER", "CINDER", "LEDGER"].map((t) => flag(t, 2.5, PAL.white));
  const spot = new THREE.SpotLight("#FFE9DC", 0, 60, 0.8, 0.85, 1.2); scene.add(spot, spot.target); const look = new THREE.Vector3(), budget = lightBudget(scene), aim = (p: V3, t: V3, i: number) => { spot.position.set(...p); spot.target.position.set(...t); spot.intensity = i; };

  world.update = (f: number) => {
    if (f < HAND) p19.update(f); else { p6.hideAll6(); p7.hideAll7(); p8.hideAll8(); p9.hideAll9(); p10.hideAll10(); p11.hideAll11(); p12.hideAll12(); p13.hideAll13(); p14.hideAll14(); p15.hideAll15(); p16.hideAll16(); p17.hideAll17(); p18.hideAll18(); p19.hideAll19(); p6.council.root.visible = p6.tank.root.visible = false; reg.root.visible = false; p6.shell.visible = true; Object.values(bots).forEach((b) => (b.root.visible = false)); }
    spot.intensity = 0; world.scene = scene; world.camera = camera; world.lens = lens; lens.exposure = 1.07; const near = f > 51872 && f < 52168, v = track(KEYS, f), h = f < 49670 ? 0.014 : near ? 0.026 : 0.08, shake = pulse(f, 49700, 10) * 0.2 + at.reduce((a, x) => a + pulse(f, x + 4, 9) * 0.2, 0) + [W.n110, W.n93, W.n76, W.n69].reduce((a, x) => a + pulse(f, x + 4, 9) * 0.14, 0) + pulse(f, W.most + 4, 10) * 0.12;
    camera.position.set(v[0] + wob(f, 1, 260) * h, v[1] + wob(f, 2, 310) * h + Math.sin(f * 1.9) * shake, v[2]); look.set(v[3] + wob(f, 3, 280) * h, v[4] + wob(f, 4, 330) * h, v[5]); camera.up.set(0, 1, 0); camera.lookAt(look); camera.rotateZ(0.05 * inOut(f, 49668, 49712, 24) - 0.05 * inOut(f, 51856, 51896, 20) + 0.05 * inOut(f, 52144, 52180, 16)); camera.fov = v[6]; camera.updateProjectionMatrix();
    const F = track([{ f: 49648, v: [6.6, 0.11] }, { f: 49728, v: [100, 0.02] }, { f: 49966, v: [62, 0.02] }, { f: 50256, v: [57, 0.02] }, { f: 50320, v: [98, 0.02] }, { f: 50394, v: [92, 0.02] }, { f: 50452, v: [63, 0.02] }, { f: 51046, v: [58.6, 0.02] }, { f: 51166, v: [84, 0.02] }, { f: 51214, v: [50, 0.02] }, { f: 51850, v: [47, 0.02] }, { f: 51908, v: [16, 0.06] }, { f: 52140, v: [13.4, 0.07] }, { f: 52190, v: [50, 0.02] }, { f: 52268, v: [49, 0.02] }, { f: 52452, v: [17, 0.05] }], f); lens.focus = F[0]; lens.aperture = F[1];
    const swarmOn = Math.max(inOut(f, 49740, 49926, 30), inOut(f, W.two - 20, 50410, 26), inOut(f, W.three - 20, 51186, 26)), night = (f < HAND ? 0.5 : 0.24) + 0.3 * swarmOn + 0.2 * inOut(f, 50430, 51060, 40) - 0.14 * ss(f, 51200, 51260), shade: V3 = f < 49690 ? [11, 0, -95] : near ? [57, 0, -95] : f > 52290 ? [57, 0, -94] : [29, 0, -96]; V.light(f, night, camera.position, look, shade, near || f < 49690 ? 18 : f > 52290 ? 26 : 70); V.fog.density = 0.0032; V.sky.mesh.visible = true; storm.root.visible = false; const gold = ss(f, 52270, 52360); V.colonies.forEach((c, i) => c.life(i === 2 ? 1 : 1 - 0.55 * gold, f, [AI.juniper.main, AI.cinder.main, AI.ledger.main][i])); p6.humans.root.visible = f > 49660; if (p6.humans.root.visible) p6.humans.life(1 - 0.55 * gold, f, PAL.cyan);

    if (f >= HAND && f < 49952) { const sink = 24 * ss(f, 49896, 49948), { beacon, ship: old, gear: og, lamps: ol } = p19; beacon.root.visible = old.root.visible = true; beacon.update(f, 0); beacon.root.position.y = gy(8, -103) - sink; old.root.position.set(24, gy(24, -100) + SH + 0.14 - sink, -100); old.root.rotation.set(0, 0.02, 0); old.update(f, 0.9, 1e6, 0); old.engines(0); old.agent.root.visible = false; og.update(f, 0, 0, 999); ol.update(f, 0, 0); }

    // ── the swarm announces each test ──
    { const s = SHOW.find(([a, b]) => f > a && f < b + 40); swarm.mesh.visible = false; if (s) { const leaving = f > s[1]; swarm.update(f, { spread: 4, ground: gy, from: leaving ? s[2] : dust, to: leaving ? dust : s[2], k: leaving ? ss(f, s[1], s[1] + 38) : ss(f, s[0], s[0] + 44), centre: SKY, size: 19.5, glow: 0.5, pulse: 0.4 }); } }
    { const a = sp(f, W.n52 - 6, "HEAVY_SLAM"), o = ss(f, 49752, 49774); month.visible = f > W.n52 - 8 && o < 1; month.position.set(29, 33 + (1 - a) * 34 + o * 40, -112); }
    test.forEach((l, i) => { const a = [W.one - 8, W.two - 4, W.three - 8][i], z = [49928, 50414, 51190][i], q = clamp01(sp(f, a, "SNAPPY_POP")) * (1 - ss(f, z, z + 16)); l.visible = q > 0.01; l.position.set(29, 14.6, -104); l.scale.setScalar(Math.max(0.001, q)); const b = [W.air - 8, W.lives - 6, W.ship - 4][i], q2 = clamp01(sp(f, b, "SNAPPY_POP")) * (1 - ss(f, z + (i ? 0 : 22), z + (i ? 16 : 40))); word[i].visible = q2 > 0.01; word[i].position.set(29, 7.8, -104); word[i].scale.setScalar(Math.max(0.001, q2)); });

    // ── test one ──
    const av = f > 49900 && f < 50330; cols.forEach((c, i) => { const last = i === 3, q = clamp01(sp(f, 49934 + i * 6, "HEAVY_SLAM")) * (1 - ss(f, 50268 + i * 3, 50292 + i * 3)), rise = last ? ss(f, W.more - 30, W.breathe) * 0.5 + 0.5 * ss(f, W.even - 8, W.humans + 12) : ss(f, W.make - 60 + i * 9, W.breathe - 10 + i * 9); c.update(av ? q * 1.28 : 0, lerp(0.24, last ? 0.62 : [0.72, 0.84, 0.9][i], rise) + 0.005 * Math.sin(f / 9 + i), 0); const l = clamp01(sp(f, 49964 + i * 5, "SNAPPY_POP")) * (av && q > 0.6 ? 1 : 0); needs[i].visible = l > 0.01; needs[i].position.set(CX[i] + 8.2, 2.2 + 15 * 0.5 * 1.28, -93.5); needs[i].scale.setScalar(Math.max(0.001, l)); who[i].visible = l > 0.01; who[i].scale.setScalar(Math.max(0.001, l)); }); ticks.root.visible = av; if (av) { const g = (i: number) => clamp01(sp(f, i === 3 ? W.humans : W.breathe - 6 + i * 9, "SNAPPY_POP")) * (1 - ss(f, 50262, 50282)); ticks.update(f, (i) => g(i) * 3.6, () => 0); ticks.root.children.forEach((c, j) => { c.position.y = ticksAt[Math.floor(j / 2)][1] + 0.3 * Math.sin(f / 18 + j); }); }

    // ── test two ──
    const lv = f > 50420 && f < 51120; tolls.forEach((t, i) => { t.update(f, at[i]); if (!lv) t.root.visible = false; t.root.position.y = 10.6 - 34 * ss(f, 51052, 51090); }); flame.root.visible = false; if (lv) flame.update(f, inOut(f, W.all2 - 6, 50960, 18) * 0.85, 0); { const q = clamp01(sp(f, W.all2, "SNAPPY_POP")) * (1 - ss(f, 50972, 50990)); oneFire.visible = q > 0.01; oneFire.position.set(TX[0] + 14.6, 11.6, -80); oneFire.scale.setScalar(Math.max(0.001, q * 0.9)); }

    // ── test three ──
    const sv = f > 51120 && !near && f < 52330; ship.root.visible = sv; if (sv) { ship.update(f, 1, 1e6, 0); ship.engines(0); gear.update(f, 0, 0, 999); ship.seats(lerp(0, 100, ss(f, 51500, 52260))); ship.agent.root.visible = false; } { const a = sp(f, W.n300 - 4, "HEAVY_SLAM"), o = ss(f, 51392, 51412); seats.visible = f > W.n300 - 6 && o < 1; seats.position.set(29, 13.8 + (1 - a) * 12 + o * 22, -84); }
    const hit = [W.n110, W.n93, W.n76, W.n69]; streams.forEach((s2, i) => { const st = [51412, 51590, 51716, 52006][i], vis = sv && f > st; s2.root.visible = vis; if (vis) s2.update(f, (f - st) * 0.4, 2.1); const a = sp(f, hit[i] - 5, "HEAVY_SLAM"), o = ss(f, 52272 + i * 2, 52300 + i * 2), on = !near && f < 52330 && f > hit[i] - 7, q = clamp01(sp(f, [W.humans3, W.juniper2, W.cinder2, 52176][i] - 4, "SNAPPY_POP")) * (1 - o); nums[i].visible = on; nums[i].position.set(NP[i][0], NP[i][1] + (1 - a) * 18 + o * 30, NP[i][2]); names[i].visible = q > 0.01 && !near && f < 52330; names[i].position.set(NP[i][0], NP[i][1] - 5.4, NP[i][2] + 1); names[i].scale.setScalar(Math.max(0.001, q)); });

    // ── over a price ──
    if (f >= HAND) { const pv = f > 51850 && f < 52180; desk.root.visible = lanterns.root.visible = pv; if (pv) { desk.update(f, 0.6, () => 0, 0, 0); desk.folk.forEach((c) => (c.root.visible = false)); tag.root.position.set(57.5, 7.0, -100.1); tag.root.rotation.set(0, 0, 0); tag.update(f, [51000, 51001, 51002, 51003, 51004], clamp01(sp(f, 51876, "SNAPPY_POP")), [0, -20, 0]); } const L = bots.ledger, late = f > 52284; if (pv || late) { put(L, late ? 57 : 54.6, late ? -90.6 : -97.2, late ? 0 : 0.2, late ? 1.3 : 1.15); if (!late) L.root.position.y += 0.15; let p: Pose = idle(f, 1); p = blendPose(p, late ? { ...p, shL: [1.0, 0, 1.0], elL: 0.35, wrL: [0, -1.2, 0], curlL: 0.05, shR: [1.0, 0, -1.0], elR: 0.35, wrR: [0, 1.2, 0], curlR: 0.05, head: [-0.06, 0, 0] } : { ...p, spine: [0.12, 0, 0], head: [0.36, 0.06 * Math.sin(f / 70), 0], shL: [0.1, 0, 0.08], elL: 0.2, shR: [0.1, 0, -0.08], elR: 0.2 }, 1); L.pose(p); L.power(1); L.live(f); aim(late ? [48, 16, -74] : [50, 9, -84], late ? [57.5, 2, -96] : [56.6, 1.2, -97], late ? 70 : 34); } strike.root.visible = late; if (late) { strike.update(f, 1, 0, 1); strike.boards(0); strike.folk.forEach((c, i) => { const b = Math.sin(f / 7 + i * 1.2), hop = Math.max(0, b) * 0.16; c.root.position.y += hop; c.pose({ spine: [-0.04, 0.05 * b, 0], head: [-0.12, 0.1 * b, 0], shL: [i % 2 ? 2.5 + 0.2 * b : 0.3, 0, 0.2], elL: 0.35, shR: [i % 3 ? 2.5 - 0.2 * b : 0.4, 0, -0.2], elR: 0.35 }); }); } }
    { const a = sp(f, W.most - 5, "HEAVY_SLAM"); stay.visible = f > W.most - 7; stay.position.set(57.2, 12.6 + (1 - a) * 11, -104); }
    budget();
  };
  return Object.assign(world, { p19, swarm, pics });
}
