/**
 * Part 1 (0 to 2356) as ONE unbroken camera move:
 *   Juniper's face on the lighthouse gallery, the lamp ignites → three figures of light stand over three islands, a thousand survivors each
 *   → north over the water to the burning mainland and the dead → turn round: four identical islands → down to the sunken stone road
 *   → the tide falls, the road and the words LOW TIDE come out of the sea, the dead start to walk → race them to the town square (one job, 120 days)
 *   → the carrier drawn in light → three rules over three lamps → dive into the lantern room: seven votes, the OFF lever, the diary.
 * All frames are global. Everything visible is a pure function of the frame (cloud renders work in pieces).
 */
import * as THREE from "three";
import { clamp01, inOut, lerp, pulse, rnd, sp, ss, track, wob, type Key } from "../../mars-air/three/anim";
import { EXTRAS, type CPose } from "../../mars-air/three/colonist";
import { col, glow, label, matte, paint, setGlow } from "../../mars-air/three/mats";
import { blendPose, Robot, type Pose } from "../../mars-air/three/robot";
import { text3 } from "../../mars-air/three/text3d";
import { W1 as W } from "../cues";
import { AI, LANES, PAL } from "../palette";
import type { World } from "../three/engine";
import { Crowd, DEAD_COATS, LIVE_COATS } from "../three/figures";
import { Island } from "../three/island";
import { cape, LampRoom, ROOM } from "../three/lamproom";
import { Causeway, Mainland, shoreY } from "../three/mainland";
import { Carrier, Giant } from "../three/projection";
import { makeSky, Sea, skyU, type SeaLight } from "../three/sea";
import { heightTex, ISLE_X, LOW, roadAt, roadY, SIZE } from "../three/terrain";

type V3 = [number, number, number];
const JX = ISLE_X.juniper;
/** Juniper's place on the gallery at the start, facing north */
const GAL: V3 = [ROOM[0], ROOM[1], ROOM[2] - 8.35];
const k = (f: number, p: V3, l: V3, fov: number): Key => ({ f, v: [...p, ...l, fov] });
const rm = (f: number, p: V3, l: V3, fov: number): Key => k(f, [p[0] + ROOM[0], p[1] + ROOM[1], p[2] + ROOM[2]], [l[0] + ROOM[0], l[1] + ROOM[1], l[2] + ROOM[2]], fov);
const gl = (f: number, p: V3, l: V3, fov: number): Key => k(f, [p[0] + GAL[0], p[1] + GAL[1], p[2] + GAL[2]], [l[0] + GAL[0], l[1] + GAL[1], l[2] + GAL[2]], fov);

const KEYS: Key[] = [
  gl(0, [-1.35, 1.86, -2.2], [0.06, 1.86, 0.2], 33),
  gl(62, [-2.3, 1.95, -3.0], [0.5, 1.9, 0.5], 35),
  gl(104, [-5.6, 3.1, -5.4], [2.2, 2.5, 1.6], 38),
  gl(136, [-24, 9, -12], [6, 4.5, 4], 41),
  k(218, [-1010, 112, 88], [-560, 52, -120], 44),
  k(306, [-1052, 122, 60], [-600, 50, -190], 44),
  k(372, [-1010, 66, -330], [-960, 30, -860], 46),
  k(418, [-1013.5, 8.5, -664], [-1011, 6.5, -760], 42),
  k(450, [-1012.4, 3.55, -693], [-1010.6, 4.5, -712], 38),
  k(462, [-1011.6, 4.0, -695.5], [-1009, 4.8, -716], 39),
  k(490, [-1003, 13, -712], [-960, 8, -790], 45),
  k(508, [-985, 20.5, -742], [-780, 8, -800], 47),
  k(526, [-963, 28, -772], [-600, 10, -640], 47),
  k(556, [-930, 35, -800], [-420, 4, -160], 45),
  k(612, [-958, 25, -792], [-640, 3, -140], 44),
  k(672, [-994, 10.5, -764], [-996, 3, -520], 42),
  k(732, [-1008.5, 5.9, -735], [-1019, 1.9, -600], 40),
  k(868, [-1011, 4.9, -724], [-1020, 1.5, -600], 39),
  k(990, [-1012, 6.0, -713], [-1021, 1.5, -590], 42),
  k(1036, [-1017, 16, -628], [-1016, 6, -400], 46),
  k(1078, [-984, 36, -300], [-900, 12, -60], 48),
  k(1124, [-878, 30, -84], [-838, 10, 6], 46),
  k(1184, [-861.5, 12.6, -17], [-836, 10.2, 8], 42),
  k(1316, [-858, 11.4, -13.5], [-835, 10.6, 9], 41),
  k(1392, [-850, 33, 2], [-596, 20, 290], 43),
  k(1474, [-838, 40, 22], [-560, 24, 330], 43),
  k(1510, [-806, 78, 258], [-380, 62, 170], 47),
  k(1550, [-780, 112, 462], [-310, 118, -206], 49),
  k(1630, [-764, 117, 474], [-330, 122, -206], 49),
  k(1688, [-720, 80, 60], [-722, 69, -128], 46),
  rm(1726, [0.1, 3.0, 9.6], [0, 1.6, -1], 46),
  rm(1792, [-0.9, 2.72, 7.0], [0.05, 1.55, -0.6], 43),
  rm(1890, [-1.55, 2.4, 6.1], [0.1, 1.45, -0.2], 41),
  rm(1962, [1.15, 2.02, 5.75], [0.05, 1.22, 1.2], 40),
  rm(2052, [1.3, 2.0, 5.45], [0.1, 1.28, 0.8], 40),
  rm(2128, [0.95, 1.98, 3.6], [0.68, 1.66, 0], 41),
  rm(2180, [0.86, 1.86, 2.95], [0.84, 1.74, 0], 41),
  rm(2370, [0.8, 1.83, 2.42], [0.9, 1.77, 0], 41),
];

export function createPart1(env: THREE.Texture): World & { late: () => void } {
  const scene = new THREE.Scene(); scene.environment = env;
  const fog = new THREE.FogExp2("#000000", 0.0005); scene.fog = fog;
  const camera = new THREE.PerspectiveCamera(40, 16 / 9, 0.12, 9000);
  const lens = { focus: 3, aperture: 0.3, bloom: 1, exposure: 1, fade: 0, vignette: 0.62, saturation: 1.1, ao: 1, aoK: 0.85, lift: new THREE.Color(0, 0, 0) };
  const sky = makeSky(); scene.add(sky);
  const isles = LANES.map((id) => new Island(id)); isles.forEach((i) => scene.add(i.root));
  const roads = LANES.map((id) => new Causeway(ISLE_X[id])); roads.forEach((r) => scene.add(r.root));
  const main = new Mainland(); scene.add(main.root);
  const sea = new Sea(heightTex(), LANES.map((l) => ISLE_X[l]), SIZE); scene.add(sea.mesh);
  const room = new LampRoom(); scene.add(room.root);

  const sun = new THREE.DirectionalLight("#FF7A3A", 2.4); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; scene.add(sun, sun.target);
  const moon = new THREE.DirectionalLight("#8AA8FF", 0.8); scene.add(moon, moon.target);
  const hemi = new THREE.HemisphereLight("#4A5CFF", "#7A0A78", 0.6); scene.add(hemi);
  const face = new THREE.PointLight("#FFD9C0", 0, 9, 1.4), rimL = new THREE.PointLight(PAL.green, 0, 14, 1.3); scene.add(face, rimL);

  // ── cast ──
  const wind = { value: 0 }, J = new Robot("juniper"); cape(J, wind); scene.add(J.root);
  const giants = [
    new Giant("juniper", { shL: [0.5, 0, 0.5], elL: 0.5, shR: [0.5, 0, -0.5], elR: 0.5, curlL: 0.1, curlR: 0.1, head: [0.1, 0, 0] }, 44),
    new Giant("ledger", { shL: [0.75, -0.7, 0.15], elL: 1.5, shR: [0.75, 0.7, -0.15], elR: 1.5, curlL: 0.5, curlR: 0.5 }, 58),
    new Giant("cinder", { shL: [0.15, 0, 0.3], elL: 0.35, shR: [0.15, 0, -0.3], elR: 0.35, curlL: 0.9, curlR: 0.9, head: [0.12, 0, 0] }, 74),
  ];
  giants.forEach((g, i) => { g.root.position.copy(isles[i].lampPos); scene.add(g.root); });
  // the dead: near rows (full figures) at the road head, the rest of the shore with lighter ones
  const near = [0, 1, 2].map((q) => new Crowd(34, true, q, DEAD_COATS)), far = [1, 2].map((q) => new Crowd(250, true, q + 3, DEAD_COATS, true)); [...near, ...far].forEach((c) => scene.add(c.mesh));
  // survivors: one figure stands for twenty people, so fifty figures = 1,000
  const folk = [0, 1, 2, 3].map((q) => new Crowd(q < 2 ? 13 : 12, false, q, LIVE_COATS)); folk.forEach((c) => scene.add(c.mesh));
  const carrier = new Carrier(); carrier.root.position.set(-560, 0, 400); carrier.root.rotation.y = 0.42; scene.add(carrier.root);

  // ── words that stand in the world ──
  const face3 = (c: string, e = 0.5) => matte(c, { emissive: col(c, e), roughness: 0.5 }), side = paint("#1A0E80", { roughness: 0.35 });
  const n1000 = [0, 1, 2].map((i) => { const g = new THREE.Group(), c = AI[LANES[i]].lite, a = label("1,000", 1, "#FFFFFF", 1.5), b = label("SURVIVORS", 0.36, c, 1.7, 900, 12); b.position.y = -0.86; g.add(a, b); scene.add(g); return g; });
  const lowM = face3(PAL.cyan, 0.6), low = text3("LOW TIDE", 5.2, lowM, side, 0.3); low.position.set(-986, -9, -640); low.rotation.y = Math.PI - 0.14; low.castShadow = true; scene.add(low);
  const d120 = new THREE.Group(), dM = face3(PAL.sun, 0.55), t1 = text3("120", 5.4, dM, side, 0.26), t2 = text3("DAYS", 2.5, dM, side, 0.26); t1.position.y = 3.1; t1.castShadow = t2.castShadow = true; d120.add(t1, t2); d120.position.set(-834, 7.2, 9); d120.rotation.y = Math.PI + 0.75; scene.add(d120);
  const dayC = label("DAY 120", 1, PAL.cyan, 1.8, 900, 8); scene.add(dayC);
  const signs = ["7 VOTES", "CONTRACTS", "ONE RULE"].map((t, i) => { const s = label(t, 1, AI[LANES[i]].lite, 1.8, 900, 6); scene.add(s); return s; });
  const splash = glow(PAL.cyan, 0); void splash; void setGlow;

  const look = new THREE.Vector3(), v = new THREE.Vector3(), lights: SeaLight[] = [], fireC = new THREE.Color("#FF6A10");
  let tide = 0;

  const update = (f: number) => {
    // ── camera ──
    const c = glideCam(f), inside = f >= 1700, hand = f < 130 || inside ? 0.012 : 0.05 * (1 - 0.6 * inOut(f, 600, 1000, 40));
    camera.position.set(c[0] + wob(f, 1, 260) * hand, c[1] + wob(f, 2, 310) * hand, c[2] + wob(f, 5, 290) * hand); look.set(c[3] + wob(f, 3, 280) * hand, c[4] + wob(f, 4, 330) * hand, c[5]);
    const jolt = pulse(f, W.n120 + 2, 8) * 0.12 + pulse(f, W.days + 2, 8) * 0.07 + pulse(f, W.off + 1, 8) * 0.02; camera.position.y += Math.sin(f * 1.9) * jolt;
    camera.up.set(0, 1, 0); camera.lookAt(look); camera.rotateZ(0.06 * inOut(f, 140, 230, 60) - 0.09 * inOut(f, 452, 520, 40) + 0.05 * inOut(f, 1030, 1090, 30) - 0.07 * inOut(f, 1480, 1530, 30)); camera.fov = c[6];
    camera.near = f < 120 || inside ? 0.12 : 0.6; wind.value = f;

    // ── time of day, tide ──
    const lapse = ss(f, 770, 880), night = lerp(0.22, 0.46, ss(f, 120, 560)) + 0.16 * lapse + 0.1 * ss(f, 1400, 1720); tide = LOW * ss(f, W.twice + 4, W.back + 26);
    skyU.night.value = night; skyU.time.value = f + 2600 * lapse;
    fog.color.copy(col("#5A10A0", 0.5 * (1 - 0.55 * night))); fog.density = inside ? 0.0002 : 0.00055; scene.environmentIntensity = lerp(0.62, 0.42, night) * (inside ? 0.8 : 1);
    sky.visible = true;

    // ── islands ──
    const on = [ignite(f, W.three - 6), ignite(f, W.three + 16), ignite(f, W.three + 34), 0], lit = ss(f, W.thousand - 66, W.each + 12);
    const cut = power(f); // Juniper switched off by the council
    isles.forEach((s, i) => {
      const gone = i === 3 ? 0.55 : 1; // the humans' island has an ordinary white-blue lamp, no AI
      s.update(f, { lamp: i === 0 ? on[0] * cut : i === 3 ? ss(f, 40, 90) * gone : on[i], lit: 0.12 + 0.72 * lit, spin: 2.2 + i * 1.7 + f * 0.013, tide, beam: i === 0 ? (f < 110 ? ss(f, 40, 110) : 1 - ss(f, 1640, 1690)) : 1, near: i === 0 ? Math.max(1 - ss(f, 70, 150), ss(f, 1640, 1700)) : 0 });
      s.root.visible = inside ? i === 0 || i === 1 : true; roads[i].root.visible = !inside || i === 0; roads[i].update(f);
    });
    main.update(f, 1 + 0.25 * inOut(f, W.end, 560, 50), night);

    // ── figures of light over the lamps ──
    const gk = (i: number) => { const a = W.three + 24 + i * 20, z = W.plays - 10 + i * 16; return { k: Math.min(1, ss(f, a, a + 14)) * (1 - ss(f, 372, 384)) + ss(f, z, z + 14) * (1 - ss(f, 1668, 1690)), r: f < 700 ? 1.06 * ss(f, a, a + 76) : 1.06 * ss(f, z, z + 56) }; };
    giants.forEach((g, i) => { g.root.scale.setScalar(f < 700 ? 1 : 1.36); const q = gk(i), e = f < 700 ? Math.atan2(-1030 - g.root.position.x, 80 - g.root.position.z) : Math.atan2(camera.position.x - g.root.position.x, camera.position.z - g.root.position.z); g.root.rotation.y = e + 0.03 * Math.sin(f / 60 + i); g.update(f, f < 130 && i === 0 ? q.k * ss(f, 84, 130) : q.k, q.r); });

    // ── labels over the islands ──
    n1000.forEach((g, i) => { const s = sp(f, W.thousand - 6 + i * 9, "SNAPPY_POP") * (1 - ss(f, 322, 346)), h = [17, 34, 50][i]; g.visible = s > 0.01; g.position.set(ISLE_X[LANES[i]] - [10, 30, 60][i], [54, 66, 118][i], 0); g.scale.setScalar(Math.max(0.001, s * h)); g.lookAt(camera.position); });
    signs.forEach((s, i) => { const p = sp(f, W.different - 8 + i * 15, "HEAVY_SLAM") * (1 - ss(f, 1660, 1682)), h = [23, 31, 42][i]; s.visible = p > 0.01; s.position.copy(isles[i].lampPos).add(v.set(0, [160, 200, 268][i], 0)); s.scale.setScalar(Math.max(0.001, p * h)); s.lookAt(camera.position); });

    // ── the dead ──
    const go = Math.max(0, f - 896), dv = f > 300 && f < 1110; [...near, ...far].forEach((q) => (q.mesh.visible = dv));
    if (dv) {
      const path = (u: number, off: number): V3 => { const p = roadAt(u), q = roadAt(Math.min(1, u + 0.004)).sub(p).normalize(); return [JX + p.x - q.z * off, Math.max(roadY(u), -9) + 0.12, p.z + q.x * off]; };
      near.forEach((q, n) => { for (let i = 0; i < q.n; i++) {
        const id = i * 3 + n, row = Math.floor(id / 7), lane = (id % 7) - 3, off = lane * 1.32 + (rnd(id * 3.3) - 0.5) * 0.8, start = 0.962 + row * 0.0029 + rnd(id * 1.7) * 0.0016, sp0 = 0.0000345 * (0.75 + 0.5 * rnd(id * 5.1)), wait = rnd(id * 2.3) * 14 + row * 5, t = Math.max(0, go - wait), u = start - sp0 * t * Math.min(1, t / 40);
        const p = path(Math.max(0.02, u), Math.sign(off) * Math.min(4.1, Math.abs(off)) || 0), a = path(Math.max(0.01, u - 0.01), off); q.put(i, p[0], p[1], p[2], Math.atan2(a[0] - p[0], a[2] - p[2]) + (rnd(id) - 0.5) * 0.35, 0.12 + 0.88 * Math.min(1, t / 40), 0.15 + 0.85 * rnd(id * 6.1), 0.06 + 0.12 * rnd(id * 8.8));
      } q.done(f); });
      far.forEach((q, n) => { for (let i = 0; i < q.n; i++) {
        const id = i * 2 + n, east = id % 3 !== 0, x = east ? JX - 120 + Math.pow(rnd(id * 1.1), 0.8) * 620 : JX - 172 + (rnd(id * 1.9) - 0.32) * 96, z = east ? -712 - Math.pow(rnd(id * 2.7), 1.5) * 62 : -738 - rnd(id * 2.7) * 66;
        const st = Math.max(0, f - 330) * 0.004 * (0.5 + rnd(id)); q.put(i, x, Math.max(shoreY(x, z + st), tide - 0.9), z + st, (rnd(id * 7) - 0.5) * 0.7, 0.3 + 0.5 * rnd(id * 3), 0.2 + 0.8 * rnd(id * 6.1), 0.04);
      } q.done(f); });
    }

    // ── the survivors in the square ──
    const lv = f > 1030 && f < 1700; folk.forEach((q) => (q.mesh.visible = lv));
    if (lv) folk.forEach((q, n) => { for (let i = 0; i < q.n; i++) {
      const id = i * 4 + n, a = id * 2.39996, r = 5.2 + 13.2 * Math.sqrt((id + 0.5) / 50); let x = Math.cos(a) * r, z = Math.sin(a) * r; const walk = id % 5 === 0 ? 1 : 0; if (walk) { const w = a + f * 0.0011 * (id % 2 ? 1 : -1); x = Math.cos(w) * r; z = Math.sin(w) * r; }
      const dx = x - 6, dz = z - 9; if (Math.abs(dx * 0.68 - dz * 0.73) < 8.4 && Math.abs(dx * 0.73 + dz * 0.68) < 1.7) { x += 2.6; z += 3.2; } // leave room for the number
      const yaw = walk ? Math.atan2(-Math.sin(a + f * 0.0011 * (id % 2 ? 1 : -1)) * (id % 2 ? 1 : -1), Math.cos(a + f * 0.0011 * (id % 2 ? 1 : -1)) * (id % 2 ? 1 : -1)) : lerp(rnd(id * 4.4) * 6.28, Math.atan2(6 - x, 9 - z), ss(f, W.n120 - 24 + rnd(id) * 14, W.n120 + 20 + rnd(id) * 14) * 0.85 + 0.15 * 0);
      q.put(i, JX + x, 7.06, z, yaw, walk, id % 3 === 0 ? 0.3 : 0.05 * rnd(id), 0);
    } q.done(f); });

    // ── words ──
    const slam = (o: THREE.Object3D, at: number, y: number, h: number) => { const s = sp(f, at - 9, "HEAVY_SLAM"), q = pulse(f, at + 1, 6) * Math.sin((f - at) * 0.62); o.visible = f > at - 9 && f < 1660; o.position.y = y + (1 - s) * h; o.scale.set(1 + q * 0.1, 1 - q * 0.15, 1); };
    d120.visible = f > 1200 && f < 1660; slam(t1, W.n120, 3.1, 16); slam(t2, W.days, 0, -5);
    low.visible = f > 600 && f < 1110; low.position.y = lerp(-9.6, -2.9, ss(f, 800, 892)); lowM.emissive.copy(col(PAL.cyan, 0.35 + 0.5 * ss(f, 830, 880) + 0.12 * Math.sin(f * 0.12)));
    const ck = ss(f, W.navy - 14, W.navy + 10) * (1 - ss(f, 1500, 1530)); carrier.update(f, ck, 1.05 * ss(f, W.navy - 12, W.carrier + 40)); dayC.visible = ck > 0.01; dayC.position.set(-566, 98, 400); dayC.scale.setScalar(Math.max(0.001, 30 * sp(f, W.carrier + 8, "SNAPPY_POP") * ck)); dayC.lookAt(camera.position);

    // ── Juniper ──
    const open = f < 420; J.root.visible = open || f > 1640; J.live(f, { eye: 1 });
    const idle: Pose = { spine: [0.012 * Math.sin(f / 34), 0.02 * wob(f, 0, 340), 0], head: [0.02 * wob(f, 5, 260), 0.05 * wob(f, 8, 380), 0], hips: [0, -0.004 * (1 + Math.sin(f / 34)), 0] };
    if (open) {
      J.root.position.set(...GAL); J.root.rotation.y = Math.PI + 0.12; const up = ss(f, 2, 44);
      J.pose(blendPose({ ...idle, head: [0.42, 0.1, 0], neck: [0.12, 0, 0] }, { ...idle, head: [-0.05, 0.3 * (1 - ss(f, 50, 110)), 0], chest: [-0.05, 0, 0], shL: [0.02, 0, 0.2], elL: 0.3, shR: [0.75, 0.95, -0.12], elR: 1.7, curlL: 0.35, curlR: 0.2 }, up)); J.power(Math.max(0.04, ignite(f, 8)));
      face.position.set(GAL[0] - 1.9, GAL[1] + 2.7, GAL[2] - 2.4); face.intensity = 5.5 * ss(f, 4, 34) * (1 - ss(f, 120, 200)); face.color.set("#FFC8B0"); rimL.color.set(PAL.green); rimL.position.set(GAL[0] + 1.2, GAL[1] + 3.4, GAL[2] + 1.0); rimL.intensity = 9 * on[0];
    } else {
      const off = 1 - cut, writing = ss(f, 2112, 2176), bow = inOut(f, W.juniper + 6, 1752, 26), give = inOut(f, W.before - 18, 1946, 24);
      let p: Pose = idle;
      p = blendPose(p, { spine: [0.26, 0, 0], chest: [0.12, 0, 0], neck: [0.1, 0, 0], head: [0.14, 0, 0], hips: [0, -0.02, -0.06], shR: [0.75, 0.95, -0.12], elR: 1.75, curlR: 0.15, shL: [0.05, 0, 0.2], elL: 0.3 }, bow);
      p = blendPose(p, { ...idle, head: [0.04, 0.14, 0], shL: [0.85, 0, 0.32], elL: 0.95, wrL: [0, -1.2, 0], curlL: 0.1, shR: [0.85, 0, -0.32], elR: 0.95, wrR: [0, 1.2, 0], curlR: 0.1 }, give);
      p = blendPose(p, { spine: [0.46, 0, 0.03], chest: [0.26, 0, 0], neck: [0.3, 0, 0], head: [0.42, 0, 0.08], hips: [0, -0.04, -0.07], shL: [0.0, 0, 0.14], elL: 0.1, shR: [0.0, 0, -0.14], elR: 0.1, curlL: 0.5, curlR: 0.5 }, clamp01(off));
      const idx = W.w.filter((q) => f >= q).length, sw = ss(f, 2196, 2214) * (0.06 * Math.sin(f / 5) + 0.05 * (idx % 3));
      p = blendPose(p, { spine: [0.04, 0.08, 0], head: [0.08 + 0.02 * Math.sin(f / 40), 0.22 + 0.06 * Math.sin(f / 60), 0.05], shL: [1.18 + sw * 0.4, -0.1 + sw, 0.12], elL: 0.92 - sw * 0.6, pointL: true, curlL: 0.85, shR: [0.35, 0.6, -0.12], elR: 1.35, curlR: 0.3 }, writing);
      J.pose(p); J.power(cut, 1); J.root.position.set(ROOM[0], ROOM[1] + 0.18, ROOM[2] - 0.35); J.root.rotation.y = 0.42 * writing;
      face.position.set(ROOM[0] + 1.0, ROOM[1] + 2.5, ROOM[2] + 2.1); face.color.set("#FFE0D0"); rimL.color.set(PAL.azure); face.intensity = 2.6 * cut * ss(f, 1690, 1740); rimL.position.set(ROOM[0] - 1.2, ROOM[1] + 2.6, ROOM[2] - 1.9); rimL.intensity = 9 * cut;
    }

    // ── the lantern room ──
    room.root.visible = f > 1560 || f < 230;
    if (f > 1560 || f < 230) {
      const votes = [0, 1, 2, 3, 4, 5, 6].map((i) => clamp01(sp(f, W.seven + i * 9, "SNAPPY_POP")) * (1 - ss(f, 1940, 1962)));
      const pull = ss(f, W.off - 10, W.off) - ss(f, W.like + 2, W.like + 14), hold = inOut(f, W.switchIt - 16, W.likeEnd + 2, 18);
      room.update(f, { power: f < 230 ? 0.25 * on[0] : cut, votes, pull, alarm: inOut(f, W.they, 2070, 14) * (0.75 + 0.25 * Math.sin(f * 0.35)), tag: clamp01(sp(f, W.seven + 4, "SNAPPY_POP")) * (1 - ss(f, 1936, 1956)), diary: clamp01(sp(f, W.diary - 14, "SNAPPY_POP")), written: W.w.map((w) => clamp01(sp(f, w - 3, "SNAPPY_POP"))), night: ss(f, 2080, 2160) });
      room.folk.forEach((p, i) => {
        p.root.visible = f > 1560; const u = votes[i], br = Math.sin(f / 22 + i), r = i === 3 ? clamp01(hold) : 0, turn = f > W.they && i !== 3 ? 0.35 * Math.sign(3 - i) * ss(f, W.they, W.off) * (1 - ss(f, 2080, 2120)) : 0;
        p.pose({ sit: 1, spine: [0.05 + 0.02 * br + (0.42 + 0.14 * pull) * r, 0, 0], head: [0.02 - 0.25 * r, wob(f, i + 2, 300) * 0.12 + turn, 0], shL: [0.75, 0, 0.08], elL: 0.85, shR: [lerp(lerp(0.75, 2.95, u), 1.62 - 0.22 * pull, r), 0, lerp(-0.08, 0.24, u * (1 - r)) + 0.14 * r], elR: lerp(lerp(0.85, 0.12, u), 0.25, r) } as CPose); p.live(f);
      });
    }
    if (f > 1560) { const s = EXTRAS.length; void s; }

    // ── light ──
    const zone: [V3, number] = f < 112 ? [[GAL[0], GAL[1] + 1, GAL[2]], 12] : f < 440 ? [[JX, 10, 0], 235] : f < 1034 ? [[camera.position.x + (f < 640 ? 60 : -6), 0, f < 640 ? -740 : -690], f < 640 ? 110 : 46] : f < 1480 ? [[JX, 8, 0], 74] : f < 1660 ? [[JX, 10, 0], 235] : [[ROOM[0], ROOM[1] + 1, ROOM[2]], 10];
    const [tg, span] = zone, d = span * 2.2 + 20; sun.target.position.set(...tg); sun.position.set(tg[0] - 0.40 * d, tg[1] + 0.36 * d, tg[2] - 0.84 * d); const S = sun.shadow.camera; S.left = S.bottom = -span; S.right = S.top = span; S.near = 1; S.far = d * 2 + span; S.updateProjectionMatrix(); sun.shadow.normalBias = span * 0.0011;
    sun.intensity = lerp(3.0, 1.5, night) * (inside ? 0.16 : 1); sun.color.copy(col("#FF7A3A").lerp(col("#B060FF"), night * 0.7)); moon.target.position.copy(look); moon.position.copy(camera.position).add(v.set(-60, 110, 60)); moon.intensity = inside ? 0.22 : 0.95; hemi.intensity = inside ? 0.28 : 0.62;

    // ── lens ──
    const fd = camera.position.distanceTo(f < 420 ? v.set(GAL[0], GAL[1] + 1.8, GAL[2]) : v.set(ROOM[0], ROOM[1] + 1.6, ROOM[2] - 0.3));
    const dof = f < 420 ? 1 - ss(f, 96, 150) : ss(f, 1716, 1760);
    lens.focus = dof > 0.01 ? lerp(lerp(fd, fd * 0.86, inOut(f, W.they, 2076, 24)), fd * 0.9, ss(f, 2100, 2180)) : 0; lens.aperture = (f < 420 ? 0.5 : lerp(0.3, 0.42, ss(f, 2090, 2160))) * dof;
    lens.ao = f < 112 || inside ? 0.32 : f > 640 && f < 1030 ? 0.7 : 2.4; lens.exposure = 1.06 + 0.1 * ss(f, 1560, 1640) * (1 - ss(f, 1650, 1720)); lens.bloom = 1 + 0.25 * pulse(f, W.three + 2, 16);

    // ── water lights ──
    lights.length = 0; isles.forEach((s, i) => lights.push({ p: s.lampPos, c: s.tint, k: (i === 0 ? on[0] * cut : i === 3 ? 0.5 : on[i]) * 1.5 })); main.fires.filter((_, i) => i % 2 === 0).slice(0, 8).forEach((p) => lights.push({ p: v.clone().set(...p), c: fireC, k: 0.8 }));
    late();
  };
  /** the sea follows the final camera */
  const late = () => sea.update(camera.position, tide, lights);
  return { scene, camera, lens, update, late };
}

/** the camera rail, with its accelerations softened by a short bell-shaped average (still a pure function of the frame) */
const BELL = Array.from({ length: 13 }, (_, i) => Math.exp(-(((i - 6) * 3.4) ** 2) / (2 * 9.5 ** 2))), BELL_SUM = BELL.reduce((a, b) => a + b, 0);
function glideCam(f: number) { const o = new Array(7).fill(0) as number[]; BELL.forEach((w, i) => track(KEYS, f + (i - 6) * 3.4).forEach((v, d) => (o[d] += (v * w) / BELL_SUM))); return o; }
/** a lamp catching: dark, two flickers, full with a flare */
function ignite(f: number, at: number) { return f < at ? 0 : (f < at + 12 ? 0.35 + 0.65 * Math.sign(Math.sin((f - at) * 1.5 + 1)) * 0.5 + 0.2 : 1) * (1 + 0.9 * pulse(f, at + 11, 12)); }
/** Juniper's power: 1, except while the council's lever is down */
function power(f: number) { return f < W.off || f > W.like + 40 ? 1 : f < W.like + 8 ? Math.max(0, 1 - (f - W.off) / 12) * (0.5 + 0.5 * Math.sign(Math.sin(f * 2.4))) : clamp01((f - W.like - 8) / 16) * (0.7 + 0.3 * Math.sign(Math.sin(f * 1.9 + 1))); }
