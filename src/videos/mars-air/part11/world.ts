/**
 * Part 11 (global frames 27560–30212), still inside the storm:
 *   Ledger's dead batteries → its tank: DAY 63, dry → the price tag flips to 5× (60 %, roll 65: they can't breathe less) → forty private bottles bought, still not enough
 *   → 17 days of thin air: forty-four lights leave the crowd → Ledger among forty-four unlit lanterns, its diary
 *   → the colony with no AI: a governor's order (55 %, roll 64), twelve days short, a hundred and three lights.
 */
import * as THREE from "three";
import { AI, PAL } from "../palette";
import type { World } from "../three/engine";
import { clamp01, inOut, lerp, pulse, sp, ss, track, wob, type Key } from "../three/anim";
import { col, label, matte, mixc, paint } from "../three/mats";
import { blendPose, type Pose } from "../three/robot";
import { heightAt } from "../three/exterior";
import { Diary } from "../three/diary";
import { RollKit, type Roll } from "../three/rollkit";
import { Throng } from "../three/turn2";
import { Forty, Lanterns, Leaving, Odometer, Podium, PriceTag } from "../three/loss";
import { text3 } from "../three/text3d";
import { lightBudget } from "../three/lights";
import { createPart10 } from "../part10/world";
import { W11 as W } from "../cues";

type V3 = [number, number, number];
const gy = (x: number, z: number) => heightAt(x, z);
const LT: V3 = [26, 0, -112], PX = 111;
const k = (f: number, p: V3, l: V3, fov: number): Key => ({ f, v: [...p, ...l, fov] });
const KEYS: Key[] = [
  k(27560, [40.6, 3.9, -85.8], [39.9, 3.0, -97], 47), k(27572, [40.2, 3.8, -86], [39.2, 3.1, -97.4], 47), k(27634, [25.4, 2.6, -90.5], [23.0, 6.0, -112], 55), k(27726, [24.0, 2.3, -92.0], [22.8, 6.2, -112], 54), k(27812, [23.6, 2.2, -93.0], [23.2, 6.1, -112], 53),
  k(27868, [54.6, 4.0, -85.0], [57.2, 3.4, -100], 49), k(27960, [57.2, 3.5, -87.2], [57.5, 3.6, -100], 48), k(28112, [57.9, 3.4, -88.2], [57.6, 3.2, -100], 47), k(28168, [57.2, 5.6, -79.6], [57.0, 2.6, -92], 49), k(28286, [56.8, 5.4, -80.2], [56.7, 2.5, -92], 48),
  k(28352, [35.4, 6.4, -82.6], [28.6, 2.8, -102], 50), k(28470, [32.4, 5.4, -84.6], [27.4, 3.4, -105], 50), k(28560, [29.4, 4.6, -86.8], [25.6, 5.0, -110], 51), k(28640, [28.4, 4.2, -88.4], [25.6, 5.4, -112], 51),
  k(28706, [56, 13, -49], [57, 5.2, -98], 50), k(28880, [57, 11.6, -52], [57, 6.0, -98], 49), k(28996, [57.4, 9.8, -55], [57, 13.5, -100], 49), k(29036, [57, 8.2, -62], [57.2, 8, -99], 48),
  k(29092, [55.6, 4.7, -84.0], [57.0, 1.7, -97], 46), k(29170, [56.9, 2.9, -90.4], [57.5, 2.3, -97], 44), k(29300, [57.2, 2.7, -91.0], [57.75, 2.35, -97], 43), k(29478, [57.3, 2.6, -91.4], [57.7, 2.35, -97], 43),
  k(29548, [88, 8, -74], [108, 4.5, -104], 50), k(29610, [107.4, 3.8, -85.6], [PX, 3.4, -104], 48), k(29770, [110.4, 3.4, -88.2], [PX, 3.4, -104], 46), k(29826, [109.2, 5.6, -81.6], [109.4, 2.7, -94], 49), k(29946, [109.0, 5.4, -82.2], [109.3, 2.7, -94], 48),
  k(29990, [110.4, 4.4, -87.2], [PX, 3.9, -105], 47), k(30042, [PX, 4.6, -86], [PX, 4.0, -105], 47), k(30096, [PX, 12.4, -50], [PX, 6.2, -98], 50), k(30170, [PX, 11.2, -52], [PX, 11.5, -100], 50), k(30212, [PX, 10.4, -53.5], [PX, 14.5, -101], 50),
];

export function createPart11(renderer: THREE.WebGLRenderer, env: THREE.Texture) {
  const p10 = createPart10(renderer, env), { p9, p8, p7, p6, p5, reg, storm, desk, lw, crew } = p10, { V, bots, idle, put } = p5, scene = p5.valleyScene, camera = p5.cam5, lens = p5.lens5, world: World = { scene, camera, lens, update: () => undefined };
  const tag = new PriceTag(), forty = new Forty([27.6, 0, -101.8], gy), crowdL = new Throng([57, 0, -94], gy), crowdH = new Throng([PX, 0, -96], gy), l44 = new Leaving(44, [57, gy(57, -85), -93], 37, 18, PAL.yellow), l103 = new Leaving(103, [PX, gy(PX, -86), -95], 38, 18, PAL.cyan), lanterns = new Lanterns(44, 11, 0.86, 0.78, gy, [57.4, 0, -95.2]), podium = new Podium(); podium.root.position.set(PX, gy(PX, -104), -104); tag.root.position.set(57.5, 7.0, -100.1); scene.add(tag.root, forty.root, crowdL.root, crowdH.root, l44.mesh, l103.mesh, lanterns.root, podium.root);
  const R = (at: V3, scale: number, odds: number, n: number, verdict: string, t: [number, number, number, number, number], aside = 0): Roll => ({ aside, at, scale, odds, n, verdict, color: PAL.white, show: t[0], oddsAt: t[1], rollAt: t[2], land: t[3], hide: t[4] });
  const kit = new RollKit([R([57.0, gy(57, -89.8), -89.8], 0.62, 60, 65, "THEY CAN'T", [28146, 28162, W.roll1 - 24, W.n65 + 4, 28306], -1.75), R([109.4, gy(109.4, -91.6), -91.6], 0.62, 55, 64, "IT FAILS", [29784, W.o55 - 4, W.roll2 - 28, W.n64 + 4, 29972], -1.6)], [60, 55]); scene.add(kit.root);
  const big = (t: string, size: number, c: string, e = 0.36) => { const m = text3(t, size, matte(c, { emissive: col(c, e), roughness: 0.8 }), paint("#3A0E9E", { roughness: 0.35 })); scene.add(m); return m; };
  const dayT = big("DAY", 1.9, PAL.white), dry = big("DRY", 2.0, PAL.magenta, 0.5), odo = new Odometer(2, 4.2, PAL.orange), n17 = big("17 DAYS", 5, PAL.white), thin = label("OF THIN AIR", 2.2, PAL.cyan, 1.1, 900, 8), t44 = big("44", 5.4, PAL.white, 0.5), t103 = big("103", 5.4, PAL.white, 0.5), noAi = label("NO AI", 1.2, PAL.white, 1.2, 900, 10); scene.add(odo.root, thin, noAi);
  const diary = new Diary({ title: "LEDGER'S DIARY", day: "DAY 80", main: PAL.orange, lite: PAL.yellow, paper: [0.12, 0.03, 0.0], size: 0.092, rows: [["Forty-four."], ["Every", "contract", "was", "honored."], ["I", "am", "no", "longer", "sure"], ["that", "is", "the", "same"], ["as", "being", "right."]], hot: ["Forty-four.", "being", "right."] }); diary.root.scale.setScalar(1.3); scene.add(diary.root);
  const spot = new THREE.SpotLight("#FFE9DC", 0, 40, 0.75, 0.85, 1.2); scene.add(spot, spot.target); const look = new THREE.Vector3(), budget = lightBudget(scene), aim = (p: V3, t: V3, i: number) => { spot.position.set(...p); spot.target.position.set(...t); spot.intensity = i; };

  world.update = (f: number) => {
    const v = track(KEYS, f), crowdShot = (f > 28664 && f < 29044) || f > 30060, h = crowdShot ? 0.07 : 0.024, gust = 0.012, shake = [0, 1, 2, 3, 4].reduce((a, i) => a + pulse(f, W.five - 34 + i * 14, 6) * 0.03, 0) + pulse(f, W.dry + 2, 9) * 0.06;
    camera.position.set(v[0] + wob(f, 1, 260) * h + gust * Math.sin(f * 0.9), v[1] + wob(f, 2, 310) * h + Math.sin(f * 1.9) * (shake + gust), v[2]); look.set(v[3] + wob(f, 3, 280) * h, v[4] + wob(f, 4, 330) * h, v[5]); camera.up.set(0, 1, 0); camera.lookAt(look); camera.rotateZ(0.05 * inOut(f, 27574, 27620, 24) - 0.05 * inOut(f, 27818, 27860, 22) + 0.05 * inOut(f, 28292, 28340, 22) - 0.05 * inOut(f, 29482, 29540, 26)); camera.fov = v[6]; camera.updateProjectionMatrix(); world.scene = scene; world.camera = camera; world.lens = lens; lens.exposure = 1.07;
    p6.hideAll6(); p7.hideAll7(); p8.hideAll8(); p9.hideAll9(); p10.hideAll10(); p6.council.root.visible = false; reg.root.visible = p7.mine.root.visible = false; p6.shell.visible = true; Object.values(bots).forEach((b) => (b.root.visible = false)); spot.intensity = 0;
    const at: V3 = f < 27590 ? [42, 0, -96] : f < 27836 ? [25, 0, -108] : f < 28320 ? [57, 0, -97] : f < 28660 ? [27, 0, -104] : f < 29044 ? [57, 0, -88] : f < 29504 ? [57, 0, -96] : f < 30060 ? [PX, 0, -98] : [PX, 0, -86]; V.light(f, 0.72, camera.position, look, at, crowdShot ? 34 : 17);
    V.fog.density = crowdShot ? 0.0078 : 0.0125; V.fog.color.copy(mixc(PAL.magenta, PAL.purple, 0.55).multiplyScalar(0.15)); V.sun.intensity *= 0.16; V.sky.mesh.visible = false; const calm = inOut(f, 28690, 29470, 60) + ss(f, 30060, 30130); storm.update(f, 1, 0.34 - 0.1 * Math.min(1, calm), 0.1, [-0.13, 0.43, -0.9], camera.position, look, lerp(0.62, 0.22, Math.min(1, calm)));
    const ledgerL = lerp(0.5, 0.14, ss(f, W.dry, W.enough)), humL = lerp(0.5, 0.14, ss(f, W.n64, 30110)); V.colonies.forEach((c, i) => c.life(i === 2 ? Math.min(ledgerL, lerp(0.45, 0.5, ss(f, 27560, 27620))) : 0.5, f, [AI.juniper.main, AI.cinder.main, AI.ledger.main][i])); p6.humans.root.visible = f > 29470; if (p6.humans.root.visible) p6.humans.life(humL, f, PAL.cyan); kit.update(f);

    if (f < 27620) aim([46, 9, -85], [41, 1.5, -97], 18 * (1 - ss(f, 27560, 27620)));

    // ── day 63: dry ──
    lw.root.visible = f < 27700; if (lw.root.visible) { lw.update(f, 1, 0.9, f - (27492 + 10)); crew.slice(3).forEach((c, i) => { const [x, z] = [[35.0, -97.2], [43.9, -97.4], [45.0, -96.0]][i]; c.root.visible = true; c.root.position.set(x, gy(x, z), z + 0.5); c.root.rotation.y = Math.atan2(39.6 - x, -100 - z); c.pose({ spine: [0.16, 0, 0], head: [0.34, 0, 0] }); c.live(f); }); }
    const tk = p6.tank, tv = (f > 27566 && f < 27880) || (f > 28290 && f < 28740), bought = ss(f, W.oxygen + 10, W.workers + 6), spent = ss(f, W.isnt - 20, W.enough + 6), lvl = f < 28200 ? 0.13 * (1 - ss(f, 27640, W.dry + 6)) : 0.17 * bought * (1 - spent); tk.root.visible = tv; tk.root.position.set(LT[0], gy(LT[0], LT[2]) - 0.1, LT[2]); if (tv) tk.update(f, lvl, f < 28200 ? lerp(0.7, 1, ss(f, 27640, W.dry)) : 1 - 0.5 * bought * (1 - spent), f < 28200 ? 0.35 * (1 - ss(f, W.tanks, W.dry)) : 0.7 * bought * (1 - spent));
    { const a = ss(f, 27588, 27612), o = ss(f, 27824, 27842), vis = f > 27586 && o < 1; dayT.visible = odo.root.visible = vis; odo.set(String(Math.round(lerp(1, 63, ss(f, 27592, W.days + 26)))).padStart(2, " ")); dayT.position.set(13.4, 11.7 - (1 - a) * 10 + o * 10, -110); odo.root.position.set(13.4, 6.9 - (1 - a) * 10 + o * 10, -110); const d = sp(f, W.dry - 4, "HEAVY_SLAM"); dry.visible = f > W.dry - 6 && o < 1; dry.position.set(13.4, 3.1 + (1 - d) * 6 + o * 10, -109.6); }

    // ── five times over ──
    const sv = (f > 27800 && f < 28440) || (f > 28640 && f < 29560); desk.root.visible = sv; if (sv) { desk.update(f, f < 28600 ? 1 : 0.35, () => 0, 1, f > 28120 ? 0.6 : 0.15); desk.folk.forEach((c, i) => { c.root.visible = f < 28640; if (!c.root.visible) return; const hold = inOut(f, W.hoping, W.breathe + 20, 16), gasp = ss(f, W.they - 6, W.they + 10), st = Math.sin(f / 11 + i); c.pose({ spine: [0.05 + 0.2 * gasp + 0.05 * gasp * st, 0, 0], head: [f < W.hoping ? -0.35 : 0.06 + 0.12 * gasp, 0.1 * Math.sin(f / 40 + i), 0], shL: [0.15 + 0.9 * hold + 0.7 * gasp, -0.5 * hold, 0.1], elL: 0.3 + 1.5 * hold + 0.9 * gasp, shR: [0.15 + 0.9 * hold + 0.7 * gasp, 0.5 * hold, -0.1], elR: 0.3 + 1.5 * hold + 0.9 * gasp }); c.puff(hold > 0.6 ? -1 : clamp01((((f + i * 19) % (gasp > 0.5 ? 46 : 90)) / (gasp > 0.5 ? 46 : 90) - 0.35) / 0.6), 2.2); }); }
    const flips = [27836, W.five - 26, W.five - 12, W.five + 2, W.times + 4]; tag.update(f, flips, clamp01(sp(f, 27834, "SNAPPY_POP")) * (1 - ss(f, 28306, 28330)), [0, gy(57, -97) + 0.17 - 7.0, 2.5]);
    if (f > 27800 && f < 28420) { const L = bots.ledger; put(L, 63.2, -98.0, -0.7, 1.18); let p: Pose = idle(f, 1); p = blendPose(p, { ...p, shR: [2.0, 0.25, -0.1], elR: 0.35, pointR: true, curlR: 0.9, head: [-0.2, 0, 0] }, inOut(f, W.raises - 8, W.over, 14)); p = blendPose(p, { ...p, shL: [0.65, -0.7, 0.1], elL: 1.7, shR: [0.65, 0.7, -0.1], elR: 1.7, head: [0.05, 0, 0] }, inOut(f, W.hoping, W.n65 + 4, 18)); p = blendPose(p, { ...p, shL: [0.1, 0, 0.1], elL: 0.25, shR: [0.1, 0, -0.1], elR: 0.25, head: [0.22, 0.1, 0] }, ss(f, W.n65 + 6, W.n65 + 30)); L.pose(p); L.power(1); L.live(f); aim([50, 10, -84], [58.5, 1.5, -98], 40); }

    // ── the forty ──
    forty.update(f, f > 28286 && f < 28740 ? ss(f, 28290, 28352) * (1 - ss(f, 28700, 28736)) : 0, W.private - 24, [LT[0], 12.4, LT[2]]); if (f > 28420 && f < 28700) aim([36, 12, -86], [27, 1, -103], 70);

    // ── seventeen days ──
    const cl = f > 28656 && f < 29060; crowdL.root.visible = cl; if (cl) crowdL.update(f, ss(f, 28660, 28704) * (1 - ss(f, 29026, 29058)), 1); l44.mesh.visible = false; if (f > 28860 && f < 29100) l44.update(f, W.people44 - 6, 92, ss(f, 29004, 29060));
    { const a = sp(f, W.n17 - 4, "HEAVY_SLAM"), o = ss(f, 28880, 28904), q = clamp01(sp(f, W.thin - 6, "SNAPPY_POP")) * (1 - o), on = f > W.n17 - 6 && f < 28910 && f > 28664; n17.visible = on; n17.position.set(57, 18.5 + (1 - a) * 16 + o * 4, -112); n17.scale.setScalar(Math.max(0.001, 1 - o)); thin.visible = q > 0.01; thin.position.set(57, 13.9, -111.4); thin.scale.setScalar(Math.max(0.001, q)); const n = ss(f, W.n44 - 2, W.n44 + 22) * (1 - ss(f, 29010, 29040)); t44.visible = n > 0.01; t44.position.set(57, 19.5 + 0.8 * ss(f, W.n44, 29040), -112); t44.scale.setScalar(Math.max(0.001, 0.7 + 0.3 * n)); t44.scale.z = 1; if (n < 0.99) t44.scale.multiplyScalar(Math.max(0.001, n)); }
    lanterns.root.visible = f > 29030 && f < 29560; if (f > 29030 && f < 29560) { const L = bots.ledger; put(L, 56.5, -97.0, 0.14, 1.15); L.root.position.y = gy(56.5, -97) + 0.17; let p: Pose = { ...idle(f, 1, 0.6), spine: [0.14, 0, 0], head: [0.4, 0.08 * Math.sin(f / 70), 0], shL: [0.1, 0, 0.08], elL: 0.2, shR: [0.1, 0, -0.08], elR: 0.2 }; p = blendPose(p, { ...p, spine: [0.08, 0, 0], head: [0.16, 0.36, 0.03], shR: [0.95, 0, -0.25], elR: 1.0, wrR: [0, -1.3, 0], curlR: 0.15 }, inOut(f, W.w[1] - 8, W.w[5] - 4, 20)); p = blendPose(p, { ...p, spine: [0.06, 0, 0], head: [-0.08, 0.3, 0.06], shR: [0.9, 0.75, -0.1], elR: 1.95, curlR: 0.4 }, ss(f, W.w[5] - 2, W.w[5] + 24)); L.pose(p); L.power(0.8, 0.85); L.live(f); aim([52, 8, -88], [57, 1, -96.4], 36); }
    const dk = clamp01(sp(f, W.writes - 8, "SNAPPY_POP")) * (1 - ss(f, 29484, 29502)); diary.update(dk, W.w.map((x) => clamp01(sp(f, x - 3, "SNAPPY_POP")))); diary.root.position.set(58.75, gy(58, -96) + 2.42 + 0.012 * Math.sin(f / 46), -96.5); diary.root.rotation.y = -0.2 + 0.02 * Math.sin(f / 70);

    // ── no AI ──
    const hv = f > 29480; podium.root.visible = hv; if (hv) podium.update(f, { lit: 1 - 0.45 * ss(f, 29960, 30060), speak: inOut(f, W.governor, W.rationingEnd, 16), order: clamp01(sp(f, W.deep - 6, "SNAPPY_POP")) * (1 - ss(f, W.n12 - 14, W.n12)), short: ss(f, W.n12 - 4, W.n12 + 46), grief: ss(f, W.n64 + 8, W.n64 + 40) }); { const q = clamp01(sp(f, W.noAi - 6, "SNAPPY_POP")) * (1 - ss(f, 29790, 29806)); noAi.visible = q > 0.01; noAi.position.set(PX, gy(PX, -104) + 7.3, -105.8); noAi.scale.setScalar(Math.max(0.001, q)); if (hv && f < 30070) aim([104, 11, -88], [PX, 2, -102], 44); }
    const ch = f > 30036; crowdH.root.visible = ch; if (ch) crowdH.update(f, ss(f, 30042, 30092), 1); l103.mesh.visible = false; if (f > 30040) l103.update(f, W.people103 - 8, 96, 0); { const n = ss(f, W.n103 - 2, W.n103 + 22); t103.visible = n > 0.01; t103.position.set(PX, 20.5 + 0.8 * ss(f, W.n103, 30212), -112); t103.scale.setScalar(Math.max(0.001, n)); }

    const F = track([{ f: 27560, v: [12.4, 0.06] }, { f: 27634, v: [21, 0.05] }, { f: 27812, v: [18, 0.06] }, { f: 27868, v: [14, 0.06] }, { f: 28112, v: [11.6, 0.07] }, { f: 28168, v: [11, 0.06] }, { f: 28286, v: [10.4, 0.06] }, { f: 28352, v: [21, 0.04] }, { f: 28560, v: [20, 0.04] }, { f: 28706, v: [46, 0.03] }, { f: 28996, v: [44, 0.03] }, { f: 29092, v: [12.6, 0.06] }, { f: 29170, v: [6.6, 0.1] }, { f: 29478, v: [5.5, 0.11] }, { f: 29548, v: [34, 0.04] }, { f: 29610, v: [18, 0.06] }, { f: 29770, v: [15.6, 0.07] }, { f: 29826, v: [10.8, 0.06] }, { f: 29946, v: [10, 0.06] }, { f: 30042, v: [18, 0.05] }, { f: 30096, v: [46, 0.03] }, { f: 30212, v: [44, 0.03] }], f); lens.focus = F[0]; lens.aperture = F[1]; budget();
  };
  return Object.assign(world, { p10, p9, p8, p7, p6, p5, reg, storm, tag, lanterns, podium, crowdH, l103, t103, hideAll11: () => { [tag.root, forty.root, crowdL.root, crowdH.root, l44.mesh, l103.mesh, lanterns.root, podium.root, kit.root, dayT, dry, odo.root, n17, thin, t44, t103, noAi, diary.root].forEach((o) => (o.visible = false)); spot.intensity = 0; } });
}
