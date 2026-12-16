/**
 * Part 1 as ONE unbroken shot through one 3D world:
 *   ridge (three faces ignite) → over their heads into the valley → oxygen machines (600) → people behind the glass (840)
 *   → the tank (125 days, counting to 0, the city goes dark) → down the drain → the AI hall (one job, four years, three rules)
 *   → down with Juniper's lift → the council votes, switches it off and on → Juniper writes its diary at the window.
 * All frames are global (part starts at 0).
 */
import * as THREE from "three";
import { PAL } from "../palette";
import type { World } from "../three/engine";
import { clamp01, inOut, lerp, pulse, rnd, sp, ss, track, wob, type Key } from "../three/anim";
import { col, glow, group, halo, label, mesh, mixc, paint, setGlow } from "../three/mats";
import { blendPose, Robot, type Pose } from "../three/robot";
import { Colonist, EXTRAS, type CPose } from "../three/colonist";
import { Colony, DOME_R, Drain, MachineBank, makeDust, makeGround, makeSky, RIDGE, SUN, Tank, TANK, TANK_R } from "../three/exterior";
import { Council, DROP, Hall, HALL, PAD } from "../three/inside";
import { text3, textGeo } from "../three/text3d";
import { W1 as W } from "../cues";

type V3 = [number, number, number];
/** Juniper's pad in the world, before the lift drops */
const JW: V3 = [HALL[0] + PAD.juniper[0], HALL[1], HALL[2] + PAD.juniper[2]];
const MOUTH_Y = 1.75;
const DRAIN: V3[] = [[TANK[0], MOUTH_Y, -110.9], [TANK[0], MOUTH_Y, -119], [26, -5, -130], [18, -40, -165], [6, -80, -205], [0, -97.1, -222], [0, -97.1, -234]];
const T0 = 1232, T1 = 1316; // in the drain

const drop = (f: number) => -DROP * ss(f, 1768, 1868);

function cameraKeys(path: THREE.CatmullRomCurve3): Key[] {
  const k = (f: number, p: V3, l: V3, fov: number): Key => ({ f, v: [...p, ...l, fov] });
  const j = (f: number, p: V3, l: V3, fov: number): Key => k(f, [p[0] + JW[0], p[1] + JW[1], p[2] + JW[2]], [l[0] + JW[0], l[1] + JW[1], l[2] + JW[2]], fov);
  const keys: Key[] = [
    k(0, [0.5, 26.0, 4.15], [0, 25.93, 0], 33),
    k(78, [0.25, 25.96, 3.75], [0, 25.93, 0], 33),
    k(185, [-2.5, 27.1, 10.6], [0.4, 24.7, -20], 40),
    k(318, [-1.7, 27.5, 9.4], [0.1, 24.9, -20], 40),
    k(368, [-2.4, 29.5, -1], [-8, 20, -50], 42),
    k(424, [-26, 19, -56], [-32, 7, -112], 43),
    k(482, [-49.5, 5.2, -94], [-44, 3.8, -116], 42),
    k(548, [-45, 3.5, -98.5], [-41, 4.6, -116], 41),
    k(672, [-35.5, 3.5, -99.5], [-35, 4.6, -116], 41),
    k(742, [-5.6, 2.75, -115.6], [-3.6, 2.75, -131], 39),
    k(818, [-2.4, 2.65, -116.2], [-2.2, 2.85, -131], 39),
    k(898, [24, 5.6, -91.5], [31.6, 6.2, -118], 42),
    k(1088, [27.6, 5.8, -93], [33, 6.4, -118], 42),
    k(1140, [27.4, 5.0, -95.5], [31.4, 5.4, -118], 42),
    k(1196, [25.9, 1.75, -106.2], [26.1, 1.45, -113], 40),
  ];
  const n = 14;
  for (let i = 0; i <= n; i++) {
    const x = i / n, u = 0.35 * x + 0.65 * (x * x * (3 - 2 * x)), f = T0 + (T1 - T0) * x, p = path.getPointAt(Math.min(1, u)), q = path.getPointAt(Math.min(1, u + 0.07));
    if (u + 0.07 > 1) q.z -= (u + 0.07 - 1) * 170;
    keys.push(k(f, [p.x, p.y, p.z], [q.x, q.y, q.z - 1], lerp(44, 58, Math.sin(x * Math.PI))));
  }
  const [hx, hy, hz] = HALL, h = (f: number, p: V3, l: V3, fov: number) => k(f, [hx + p[0], hy + p[1], hz + p[2]], [hx + l[0], hy + l[1], hz + l[2]], fov);
  keys.push(
    h(1366, [0.5, 2.35, 10.6], [0, 2.0, 0], 42),
    h(1470, [-0.9, 3.4, 10.2], [0, 1.6, 0], 42),
    h(1545, [0.6, 4.0, 10.0], [0, 1.5, 0], 43),
    h(1606, [4.4, 2.6, 8.6], [0.9, 1.9, -1], 44),
    h(1660, [0.2, 2.1, 8.4], [-1.6, 1.8, -1], 43),
    j(1718, [1.1, 1.75, 5.2], [0.1, 1.5, 0], 39),
    j(1790, [1.5, 1.95, 4.5], [0, 1.45, 0], 38),
    j(1862, [4.1, 2.25, 0.7], [0, 1.4, 0.7], 41),
    j(1908, [1.8, 2.5, -3.7], [-0.5, 1.25, 4.6], 44),
    j(1992, [1.2, 2.45, -3.9], [-0.35, 1.25, 4.6], 43),
    j(2050, [5.6, 3.3, 1.7], [0.5, 1.2, 2.6], 41),
    j(2108, [2.35, 2.6, 8.1], [0.3, 1.3, 1.4], 37),
    j(2222, [2.05, 2.5, 7.7], [0.25, 1.35, 1.2], 36),
    j(2306, [0.8, 2.06, 3.35], [0.62, 1.8, 0], 34),
    j(2529, [0.6, 2.02, 2.85], [0.55, 1.83, 0], 34),
  );
  return keys;
}

export function createPart1(env: THREE.Texture): World {
  const scene = new THREE.Scene(); scene.environment = env;
  const fog = new THREE.FogExp2("#000000", 0.0034); scene.fog = fog;
  const camera = new THREE.PerspectiveCamera(36, 16 / 9, 0.12, 1600);
  const lens = { focus: 4, aperture: 0.3, bloom: 1, exposure: 1, fade: 0, vignette: 0.6, saturation: 1.08, lift: new THREE.Color(0, 0, 0) };

  // ── outside ──
  const out = new THREE.Group(); scene.add(out);
  const sky = makeSky(); scene.add(sky.mesh);
  out.add(makeGround());
  const colonies = [-78, 0, 78].map((x, i) => { const c = new Colony(i + 1, i === 1); c.root.position.set(x, 0, -150); out.add(c.root); return c; });
  const bank = new MachineBank(), tank = new Tank(); out.add(bank.root, tank.root);
  const sun = new THREE.DirectionalLight("#FFB45A", 4.2); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03; out.add(sun, sun.target);
  const key = new THREE.DirectionalLight("#FFD6F0", 1.2); out.add(key, key.target);
  const hemi = new THREE.HemisphereLight("#9A4DFF", "#FF2A90", 0.75); out.add(hemi);
  const dust = makeDust(420, [60, 16, 60], [0, 28, -8], PAL.orange, 0.11, 3), dust2 = makeDust(420, [110, 16, 46], [-4, 8, -106], PAL.orange, 0.16, 9); out.add(dust, dust2);
  const sunGlow = halo(PAL.azure, 190, 0.5); sunGlow.position.copy(SUN).multiplyScalar(640); out.add(sunGlow);
  // air rings over each dome: 1,000 people inside a ring of air that runs low
  const RN = 44, rings = [-78, 0, 78].map((x) => { const m = new THREE.InstancedMesh(new THREE.BoxGeometry(0.7, 1.9, 0.4), glow("#FFFFFF", 1), RN), g = new THREE.Group(); for (let i = 0; i < RN; i++) m.setColorAt(i, new THREE.Color(0, 0, 0)); m.frustumCulled = false; const n = label("1,000", 5.2, PAL.white, 1.35), t = label("PEOPLE", 1.9, PAL.cyan, 1.5, 900, 14), o = label("AIR", 1.9, PAL.cyan, 1.5, 900, 14); n.position.y = 0.4; t.position.y = -3.6; o.position.y = 4.1; g.add(m, n, t, o); g.position.set(x, 36, -150); out.add(g); return { m, n, t, o, g }; });
  // numbers that stand in the world
  const faceC = paint(PAL.cyan, { emissive: col(PAL.cyan, 0.75), roughness: 0.4 }), faceM = paint(PAL.magenta, { emissive: col(PAL.magenta, 0.85), roughness: 0.4 }), sideV = paint("#3A0E9E", { roughness: 0.35 });
  const n600 = text3("600 KG", 2.9, faceC, sideV), n840 = text3("840 KG", 2.35, faceM, sideV); n600.castShadow = n840.castShadow = true; out.add(n600, n840);
  const l600 = label("OXYGEN MADE EVERY DAY", 0.62, PAL.white, 1.3, 900, 10), l840 = label("BREATHED EVERY DAY", 0.52, PAL.white, 1.3, 900, 10); out.add(l600, l840);
  const dFace = paint(PAL.orange, { emissive: col(PAL.orange, 0.8), roughness: 0.4 }), digits = [0, 1, 2].map(() => { const g = new THREE.Group(); for (let d = 0; d < 10; d++) { const t = new THREE.Mesh(textGeo(String(d), 4.9, 0.24).geo, [dFace, sideV]); t.castShadow = true; g.add(t); } out.add(g); return g; });
  const days = text3("DAYS", 2.5, dFace, sideV); days.castShadow = true; out.add(days);
  const inL = label("+600 KG IN", 0.95, PAL.cyan, 1.9, 900, 6), outL = label("−840 KG OUT", 0.95, PAL.magenta, 2.2, 900, 6); out.add(inL, outL);
  // people on the plaza, breathing
  const crowdC = EXTRAS.map((l, i) => { const c = new Colonist(l, i + 3), row = i % 2; c.root.position.set(-8.6 + i * 1.24 + (row ? 0.2 : 0), 0.85, -130.6 - row * 1.5 - rnd(i) * 0.5); c.root.rotation.y = (rnd(i + 5) - 0.5) * 0.7; c.root.scale.multiplyScalar(1.12); out.add(c.root); return c; });
  const plaza = new THREE.PointLight("#FFE0B0", 0, 16, 1.4); plaza.position.set(-2.5, 4.6, -126.5); out.add(plaza);
  // the one outside, leaning on the tank
  const lone = new Colonist({ ...EXTRAS[0], hair: "helmet", suit: PAL.azure, trim: PAL.orange }, 2); lone.root.position.set(24.15, 0.05, -111.9); lone.root.rotation.y = 0.42; out.add(lone.root);
  const loneL = new THREE.PointLight(PAL.cyan, 0, 4, 1.6); loneL.position.set(24.4, 1.1, -110.9); out.add(loneL);

  // ── under ──
  const drain = new Drain(DRAIN); scene.add(drain.root);
  const hall = new Hall(); scene.add(hall.root);
  const council = new Council([JW[0], JW[1] - DROP, JW[2]]); scene.add(council.root);
  const name = text3("JUNIPER", 1.35, paint(PAL.green, { emissive: col(PAL.green, 0.6), roughness: 0.4 }), paint("#063B52", { roughness: 0.35 })); scene.add(name);

  const bots = { juniper: new Robot("juniper"), cinder: new Robot("cinder"), ledger: new Robot("ledger") };
  Object.values(bots).forEach((b) => scene.add(b.root));
  const heroKey = new THREE.SpotLight("#FFF2E0", 0, 16, 0.7, 0.8, 1.2), heroRim = new THREE.PointLight(PAL.magenta, 0, 9, 1.4); scene.add(heroKey, heroKey.target, heroRim);

  const path = drain.path, keys = cameraKeys(path), tmp = new THREE.Vector3(), look = new THREE.Vector3();

  const update = (f: number) => {
    const dr = drop(f), under = f >= 1262, outside = f < 1276;
    // camera
    const c = track(keys, f), hand = 0.012 + 0.02 * inOut(f, 90, 1180, 60);
    camera.position.set(c[0] + wob(f, 1, 260) * hand, c[1] + dr + wob(f, 2, 310) * hand, c[2]);
    look.set(c[3] + wob(f, 3, 280) * hand, c[4] + dr + wob(f, 4, 330) * hand, c[5]);
    const hit = pulse(f, W.n600 + 3, 7) * 0.05 + pulse(f, W.n840 + 3, 7) * 0.05 + pulse(f, W.n125 + 3, 9) * 0.1; camera.position.y += Math.sin(f * 1.9) * hit;
    camera.up.set(0, 1, 0); camera.lookAt(look); camera.rotateZ(0.05 * inOut(f, 330, 440, 40) - 0.05 * inOut(f, 690, 730, 24) + 0.07 * Math.sin(clamp01((f - T0) / (T1 - T0)) * Math.PI * 2)); camera.fov = c[6];

    // visibility
    out.visible = outside; sky.mesh.visible = outside; drain.root.visible = f > 1120 && f < 1372; hall.root.visible = under && f < 1862; council.root.visible = f > 1730; name.visible = under && f > 1700 && f < 1850;
    const deep = under ? 1 : 0; fog.density = deep ? (f < 1330 ? 0.02 : 0.013) : 0.0034;
    const dark = ss(f, 1096, 1240);
    fog.color.copy(deep ? col("#1A0060", 0.8) : mixc(PAL.magenta, PAL.purple, 0.42).multiplyScalar(lerp(0.62, 0.05, dark)));
    scene.environmentIntensity = deep ? lerp(0.35, 0.62, ss(f, 1340, 1420)) * (1 - 0.45 * ss(f, 2230, 2300)) : lerp(1, 0.25, dark);

    // ── outside ──
    if (outside) {
      sky.u.night.value = dark * 0.92; sky.u.time.value = f;
      const ridge = f < 372, tgt: V3 = ridge ? [0, RIDGE, 0] : [lerp(-38, 18, ss(f, 660, 890)), 0, -118], span = ridge ? 7 : 34;
      sun.target.position.set(...tgt); sun.position.set(tgt[0] + 34, tgt[1] + (ridge ? 24 : 38), tgt[2] - 62); const s = sun.shadow.camera; s.left = -span; s.right = span; s.top = span; s.bottom = -span; s.near = 10; s.far = 140; s.updateProjectionMatrix();
      sun.intensity = lerp(4.4, 0.15, dark); sun.color.copy(mixc("#FFB45A", PAL.purple, dark));
      key.target.position.copy(look); key.position.copy(camera.position).add(tmp.set(-7, 9, 6)); key.intensity = lerp(ridge ? lerp(0.5, 1.15, ss(f, 20, 120)) : 1.25, 0.12, dark);
      hemi.intensity = lerp(ridge ? 0.5 : 0.85, 0.16, dark); sunGlow.material.color.copy(col(PAL.azure, 0.5 * (1 - dark)));
      dust.position.x = f * 0.012; dust.position.z = -8 + Math.sin(f / 200) * 2; dust2.position.x = -4 + f * 0.014;
      // thousand people: the cities light up block by block
      const wake = 0.12 + 0.88 * ss(f, W.thousand - 22, W.people + 24); colonies.forEach((q, i) => q.life(i === 1 ? wake * (1 - ss(f, 1110, 1232)) : wake * (1 - dark), f));
      rings.forEach((r, i) => {
        const on = sp(f, W.thousand - 6 + i * 5, "SNAPPY_POP") * (1 - ss(f, 344, 372)), air = sp(f, W.notEnough - 34 + i * 4, "SNAPPY_POP") * (1 - ss(f, 344, 372)), lvl = lerp(1, 0.13, ss(f, W.notEnough, W.airEnd + 6));
        r.g.visible = on > 0.01; r.n.scale.setScalar(on); r.t.scale.setScalar(on); r.o.scale.setScalar(Math.max(0.001, air)); r.g.lookAt(camera.position);
        const cc = lvl > 0.55 ? mixc(PAL.orange, PAL.cyan, (lvl - 0.55) / 0.45) : mixc(PAL.magenta, PAL.orange, lvl / 0.55); r.o.material.color.copy(cc).multiplyScalar(1.6);
        const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), zz = new THREE.Vector3(0, 0, 1), cl = new THREE.Color();
        for (let k = 0; k < RN; k++) { const a = -(k / RN) * Math.PI * 2, live = k / RN < lvl, pop = clamp01(air * 1.6 - (k / RN) * 0.6); q.setFromAxisAngle(zz, a); m4.compose(tmp.set(-Math.sin(a) * 9.2, Math.cos(a) * 9.2, 0), q, new THREE.Vector3(pop, pop, pop)); r.m.setMatrixAt(k, m4); cl.copy(live ? cc : mixc(PAL.purple, PAL.magenta, 0.2)).multiplyScalar(live ? 2 + 0.8 * Math.sin(f * 0.3) * (1 - lvl) : 0.28); r.m.setColorAt(k, cl); }
        r.m.instanceMatrix.needsUpdate = true; r.m.instanceColor!.needsUpdate = true;
      });
      bank.update(f, 1 - dark, W.machines - 10);
      // 600 / 840: drop on their cue, squash, stay
      const slam = (o: THREE.Object3D, at: number, x: number, y: number, z: number, h: number) => { const k = sp(f, at - 9, "HEAVY_SLAM"), q = pulse(f, at + 1, 6) * Math.sin((f - at) * 0.62); o.visible = f > at - 9; o.position.set(x, y + (1 - k) * h, z); o.scale.set(1 + q * 0.12, 1 - q * 0.16, 1); };
      slam(n600, W.n600, -38, 5.75, -115.4, 5); slam(n840, W.n840, -2.4, 3.75, -127.2, 4);
      l600.position.set(-38, 9.6, -115.2); l600.visible = f > W.oxygen - 20; l600.scale.setScalar(Math.max(0.001, sp(f, W.oxygen - 12, "SNAPPY_POP")));
      l840.position.set(-2.4, 6.75, -127); l840.visible = f > W.n840 + 4; l840.scale.setScalar(Math.max(0.001, sp(f, W.n840 + 8, "SNAPPY_POP")));
      // plaza
      plaza.intensity = 120 * ss(f, 640, 730) * (1 - dark);
      if (f > 600 && f < 1120) crowdC.forEach((p, i) => { const u = ((f + i * 9) % 96) / 96, br = Math.sin(u * Math.PI * 2); p.root.visible = true; p.pose({ spine: [-0.03 * br, 0, 0], head: [0.04 * br, wob(f, i, 320) * 0.3, 0], shL: [0.05 + 0.05 * br, 0, 0.14], shR: i === 4 ? [2.3, 0, -0.3] : [0.05 + 0.05 * br, 0, -0.14], elR: i === 4 ? 0.7 + 0.3 * Math.sin(f / 7) : 0.3 }); p.live(f); p.puff(clamp01((u - 0.45) / 0.55), 0.85); }); else crowdC.forEach((p) => (p.root.visible = false));
      // tank + countdown
      const count = Math.round(125 * (1 - ss(f, W.daysEnd - 8, W.after + 34))), level = lerp(0.84, 0.62, ss(f, 880, W.daysEnd - 8)) * (1 - ss(f, W.daysEnd - 8, W.after + 40) * 1.0), alarm = clamp01(ss(f, W.daysEnd, W.after + 20));
      tank.update(f, level, alarm, 1 - ss(f, W.after + 20, 1200));
      const str = String(count).padStart(3, " "), cx = 41.2, adv = 3.75;
      digits.forEach((g, i) => { const ch = str[i], k = sp(f, W.n125 - 10 + i * 4, "HEAVY_SLAM"), q = pulse(f, W.n125 + i * 4, 7) * Math.sin((f - W.n125 - i * 4) * 0.6); g.visible = f > W.n125 - 10 && ch !== " "; g.children.forEach((d, n) => (d.visible = ch === String(n))); g.position.set(cx + (i - 1) * adv, 4.2 + (1 - k) * 9, -115); g.scale.set(1 + q * 0.1, 1 - q * 0.16, 1); });
      { const k = sp(f, W.days - 6, "HEAVY_SLAM"); days.visible = f > W.days - 6; days.position.set(cx, 0.9 + (1 - k) * -4, -115); }
      const dc = alarm < 0.5 ? mixc(PAL.orange, PAL.magenta, alarm * 2) : new THREE.Color(PAL.magenta); dFace.color.copy(dc); dFace.emissive.copy(dc).multiplyScalar(0.8 * (1 - 0.8 * ss(f, 1170, 1215)));
      inL.position.set(17.2, 12.3, -115.5); outL.position.set(17.4, 4.3, -117.5); inL.scale.setScalar(Math.max(0.001, sp(f, W.tanks + 14, "SNAPPY_POP") * (1 - dark))); outL.scale.setScalar(Math.max(0.001, sp(f, W.cover + 4, "SNAPPY_POP") * (1 - dark)));
      // the one by the tank
      const fade = ss(f, 1186, 1228); lone.pose({ y: -0.73, spine: [-0.22 + 0.2 * fade, 0, 0.04], head: [0.1 + 0.62 * fade, 0.1, 0.12 * fade], legL: 1.95, knL: 1.15, legR: 1.62, knR: 0.35, shL: [0.5 * (1 - fade) + 0.15, 0, 0.2], elL: 0.9 * (1 - fade) + 0.25, shR: [0.2, 0, -0.16], elR: 0.5 } as CPose);
      lone.root.visible = f > 1000; lone.live(f); const lk = (1 - ss(f, 1204, 1226)) * (f > 1180 ? 0.55 + 0.45 * Math.sign(Math.sin(f * 0.55)) : 1); lone.lampTo(fade > 0.12 ? PAL.magenta : PAL.cyan, 0.03 + 2.6 * lk); loneL.intensity = 7 * lk * ss(f, 1090, 1150); loneL.color.set(fade > 0.12 ? PAL.magenta : PAL.cyan);
    }
    if (drain.root.visible) drain.update(clamp01((f - T0) / (T1 - T0)), f);

    // ── hall ──
    const wakeH = ss(f, 1330, 1400), yr = [0, 1, 2, 3].map((i) => clamp01(sp(f, W.four - 12 + i * 11, "SNAPPY_POP")));
    const spot = { juniper: clamp01(sp(f, W.each2 + 6, "SNAPPY_POP")), cinder: clamp01(sp(f, W.plays, "SNAPPY_POP")) * (1 - 0.75 * ss(f, 1690, 1740)), ledger: clamp01(sp(f, W.plays + 24, "SNAPPY_POP")) * (1 - 0.75 * ss(f, 1690, 1740)) };
    if (hall.root.visible) {
      hall.update(f, { orb: clamp01(sp(f, W.oneJob - 8, "HEAVY_SLAM")) * (1 - 0.85 * ss(f, W.but - 4, W.but + 40)), years: yr.map((y) => y * (1 - ss(f, W.but, W.but + 40))), spot, room: 0.14 + 0.86 * wakeH * (1 - 0.35 * ss(f, 1560, 1600)), liftY: dr });
      hall.emblems.juniper.position.y += dr * 0; if (f > 1700) hall.emblems.juniper.scale.multiplyScalar(1 - ss(f, 1700, 1722));
      const k = sp(f, W.juniper - 8, "HEAVY_SLAM"), q = pulse(f, W.juniper + 2, 7) * Math.sin((f - W.juniper) * 0.6); name.position.set(JW[0] + 0.1, JW[1] + 0.1 + (k - 1) * 2.4, JW[2] - 3.3); name.scale.set(1 + q * 0.08, 1 - q * 0.14, 1);
    }

    // ── council ──
    const votes = [0, 1, 2, 3, 4, 5, 6].map((i) => clamp01(sp(f, W.seven + i * 11, "SNAPPY_POP")) * (1 - ss(f, 2086, 2110)));
    const press = inOut(f, W.off - 8, W.off + 4, 5) + inOut(f, W.like - 7, W.like + 3, 5), off = f < W.off ? 0 : f < W.like ? 1 : 0;
    const pw = off ? Math.max(0, 1 - (f - W.off) / 12) * (0.5 + 0.5 * Math.sign(Math.sin(f * 2.4))) : f >= W.like && f < W.like + 18 ? clamp01((f - W.like) / 14) * (0.6 + 0.4 * Math.sign(Math.sin(f * 1.9 + 1))) : 1;
    const night = ss(f, 2226, 2306), write = ss(f, 2262, 2318), settle = ss(f, 2330, 2372);
    if (council.root.visible) {
      council.update(f, { room: ss(f, 1760, 1850), power: pw, votes, press: clamp01(press), holo: clamp01(sp(f, W.before - 4, "SNAPPY_POP")) * lerp(0.75, 1.5, sp(f, W.big - 4, "HEAVY_SLAM")) * (1 - ss(f, 2086, 2112)), ok: clamp01(sp(f, W.big + 4, "SNAPPY_POP")) * (1 - ss(f, 2086, 2112)), night, diary: clamp01(sp(f, W.diary - 12, "SNAPPY_POP")), written: W.w.map((w) => clamp01(sp(f, w - 3, "SNAPPY_POP"))) });
      council.holo.position.set(0.82, 1.52 + Math.sin(f / 20) * 0.02, 1.0); council.diary.position.set(1.27, 1.8 + Math.sin(f / 46) * 0.012, 0.55); council.diary.rotation.set(0, -0.24 + Math.sin(f / 70) * 0.02, 0);
      council.folk.forEach((p, i) => {
        const v = votes[i], br = Math.sin(f / 22 + i), reach = i === 3 ? clamp01(inOut(f, W.switchIt - 12, W.likeEnd + 4, 18)) : 0, look2 = (f > 2100 ? 0.2 : 0) * Math.sign(3 - i) * (i === 3 ? 0 : 1);
        p.pose({ sit: 1, spine: [0.06 + 0.02 * br + 0.42 * reach, 0, 0], head: [0.02 - 0.34 * reach, wob(f, i + 2, 300) * 0.12 + look2, 0], shL: [0.75, 0, 0.08], elL: 0.85, shR: [lerp(lerp(0.75, 2.85, v), 1.15, reach), 0, lerp(-0.08, -0.36, Math.max(reach, 0))], elR: lerp(lerp(0.85, 0.22, v), 0.22, reach) });
      });
    }

    // ── robots ──
    const J = bots.juniper, C = bots.cinder, L = bots.ledger, idle = (i: number, amp = 1): Pose => ({ spine: [0.012 * Math.sin(f / 34 + i) * amp, 0.02 * wob(f, i, 340), 0], head: [0.02 * wob(f, i + 5, 260), 0.06 * wob(f, i + 8, 380), 0], hips: [0, -0.004 * (1 + Math.sin(f / 34 + i)), 0] });
    const add = (p: Pose, q: Pose): Pose => { const o: Pose = { ...p, ...q }; for (const k of ["spine", "head", "hips"] as const) if (p[k] && q[k]) o[k] = (p[k] as V3).map((v, n) => v + (q[k] as V3)[n]) as V3; return o; };
    if (outside) {
      J.root.position.set(-1.2, RIDGE + 0.02, 0.15); C.root.position.set(0, RIDGE + 0.02, -0.4); L.root.position.set(1.2, RIDGE + 0.02, 0.15);
      J.root.rotation.y = 0.16; C.root.rotation.y = 0.02; L.root.rotation.y = -0.16;
      const alert = inOut(f, W.notEnough, 330, 26);
      J.pose(add(idle(0), { head: [0.05 * alert, 0.45 * alert, 0], shR: [0.95 * alert + 0.05, 0.5 * alert, -0.14 - 0.1 * alert], elR: 0.26 + 1.5 * alert })); L.pose(add(idle(1), { head: [0, -0.4 * alert, 0], shL: [0.12, 0, 0.2], elL: 0.3 })); C.pose(add(idle(2, 0.6), { shL: [0.02, 0, 0.2], shR: [0.02, 0, -0.2], curlL: 0.8, curlR: 0.8, head: [0.06, 0, 0] }));
      const ig = (at: number) => (f < at ? 0.02 : f < at + 12 ? 0.4 + 0.6 * Math.sign(Math.sin((f - at) * 1.7 + 1)) : 1) * (1 + 1.1 * pulse(f, at + 10, 12));
      J.power(ig(W.three - 14)); L.power(ig(W.three + 4)); C.power(ig(W.three + 24));
      [J, C, L].forEach((b) => (b.root.visible = f < 420));
    } else {
      const place = (b: Robot, id: "juniper" | "cinder" | "ledger", face: number, y: number) => { const p = PAD[id]; b.root.visible = f > 1300 && (id === "juniper" || f < 1862); b.root.position.set(HALL[0] + p[0], HALL[1] + y, HALL[2] + p[2]); b.root.rotation.y = face; };
      const front = ss(f, 1640, 1715);
      place(J, "juniper", lerp(0.85, 0, front) + 0.62 * ss(f, 2232, 2300), 0.03 + dr); place(C, "cinder", 0, 0.32); place(L, "ledger", -0.85, 0.32);
      const bow = inOut(f, W.polite - 14, W.one + 26, 26), give = inOut(f, W.before - 14, 2092, 22), dead = off ? 1 - Math.exp(-(f - W.off) / 7) : f < W.like ? 0 : Math.exp(-(f - W.like - 4) / 8) * (f < W.like + 60 ? 1 : 0) * Math.min(1, 1);
      let jp: Pose = add(idle(0), {});
      jp = blendPose(jp, { spine: [0.3, 0, 0], chest: [0.14, 0, 0], neck: [0.12, 0, 0], head: [0.16, 0, 0], hips: [0, -0.02, -0.06], shR: [0.75, 0.95, -0.12], elR: 1.75, curlR: 0.15, shL: [-0.2, 0, 0.22], elL: 0.3 }, bow);
      jp = blendPose(jp, { ...idle(0), head: [0.03, 0.12, 0], shL: [0.85, 0, 0.32], elL: 0.95, wrL: [0, -1.2, 0], curlL: 0.12, shR: [0.1, 0, -0.16], elR: 0.3 }, give);
      jp = blendPose(jp, { spine: [0.24, 0, 0.02], chest: [0.12, 0, 0], neck: [0.22, 0, 0], head: [0.36, 0, 0.06], hips: [0, -0.03, 0], shL: [-0.12, 0, 0.1], elL: 0.1, shR: [-0.12, 0, -0.1], elR: 0.1, curlL: 0.5, curlR: 0.5 }, clamp01(dead));
      const idx = W.w.filter((w) => f >= w).length, sweep = settle * (0.06 * Math.sin(f / 5) + 0.05 * (idx % 3));
      jp = blendPose(jp, { spine: [0.04, 0.08, 0], head: [0.1 + 0.02 * Math.sin(f / 40), 0.12 + 0.06 * Math.sin(f / 60), 0.05], shL: [1.18 + sweep * 0.4, -0.15 + sweep, 0.12], elL: 0.92 - sweep * 0.6, wrL: [0, 0, 0], pointL: true, curlL: 0.85, shR: [0.35, 0.6, -0.12], elR: 1.35, curlR: 0.3 }, write);
      J.pose(jp); J.power(f < 1500 ? 0.15 + 0.85 * ss(f, 1330, 1372) : pw, 1 - 0.25 * night);
      C.pose(add(idle(2, 0.6), { shL: [0.1, 0.4, 0.2], elL: 0.4, shR: [0.1, -0.4, -0.2], elR: 0.4, curlL: 0.9, curlR: 0.9, head: [0.12, 0, 0] })); L.pose(add(idle(1), { shR: [0.7, 0.8, -0.12], elR: 1.6, shL: [0.6, -0.8, 0.12], elL: 1.65, curlL: 0.5, curlR: 0.5 }));
      C.power(ss(f, 1350, 1392)); L.power(ss(f, 1340, 1382));
      // soft key that follows Juniper's scenes
      const kx = JW[0], ky = JW[1] + dr; heroKey.position.set(kx + 2.6, ky + 5.2, JW[2] + 4.6); heroKey.target.position.set(kx, ky + 1.3, JW[2]); heroKey.intensity = 120 * ss(f, 1690, 1740) * (0.25 + 0.75 * pw) * (1 - 0.45 * night); heroRim.position.set(kx - 2.4, ky + 2.6, JW[2] - 2.2); heroRim.color.set(night > 0.5 ? PAL.purple : PAL.azure); heroRim.intensity = 34 * ss(f, 1690, 1740);
    }
    const talk = f > W.w[0] && f < W.wrongEnd ? 0.5 + 0.5 * Math.sin(f * 0.7) * Math.sin(f * 0.23) : 0;
    J.live(f, { blink: !off, talk }); C.live(f, { blink: false }); L.live(f);

    // lens
    const dist = camera.position.distanceTo(look), F = track([
      { f: 0, v: [3.9, 0.55] }, { f: 90, v: [4.2, 0.5] }, { f: 185, v: [10.5, 0.16] }, { f: 320, v: [9.6, 0.16] }, { f: 372, v: [40, 0.08] }, { f: 480, v: [24, 0.16] }, { f: 560, v: [17.5, 0.3] }, { f: 672, v: [16.5, 0.3] }, { f: 742, v: [14.8, 0.42] }, { f: 818, v: [14.4, 0.42] }, { f: 898, v: [26, 0.14] }, { f: 1130, v: [24, 0.16] }, { f: 1196, v: [6.6, 0.4] }, { f: 1250, v: [12, 0.1] }, { f: 1330, v: [11, 0.1] }, { f: 1560, v: [10.5, 0.16] }, { f: 1718, v: [5.2, 0.3] }, { f: 1862, v: [4.1, 0.24] }, { f: 1908, v: [8.4, 0.22] }, { f: 1992, v: [8.2, 0.22] }, { f: 2050, v: [5.8, 0.16] }, { f: 2108, v: [7.6, 0.24] }, { f: 2222, v: [7.4, 0.24] }, { f: 2306, v: [3.1, 0.4] }, { f: 2529, v: [2.75, 0.4] },
    ], f);
    lens.focus = F[0]; lens.aperture = F[1]; void dist;
    lens.bloom = 1 + 0.35 * ss(f, 1240, 1290) * (1 - ss(f, 1330, 1380)); lens.exposure = lerp(1.06, 1.12, deep) * (1 + 0.5 * pulse(f, 1318, 14)); lens.fade = 0.92 * Math.max(0, 1 - Math.abs(f - 1262) / 5) * 0 + (f < 10 ? 0.35 * (1 - f / 10) : 0); lens.lift.copy(deep ? col("#2A0090", 0.02) : col("#6A00C0", 0.018));
  };
  // keep the tree-shaken helpers honest
  void group; void mesh; void setGlow; void DOME_R; void TANK_R;
  return { scene, camera, lens, update };
}
