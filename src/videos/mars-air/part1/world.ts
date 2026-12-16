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
import { col, glow, group, halo, label, matte, mesh, mixc, paint, setGlow } from "../three/mats";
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
/** the camera's own rail: same tunnel, gliding on into the hall so the exit never brakes */
const RAIL: V3[] = [...DRAIN.slice(0, -1), [0, -97.15, -232], [-0.6, -97.4, -238.2]];
const T0 = 1230, T1 = 1346; // in the drain

const drop = (f: number) => -DROP * ss(f, 1768, 1868);

function cameraKeys(path: THREE.CatmullRomCurve3): Key[] {
  const k = (f: number, p: V3, l: V3, fov: number): Key => ({ f, v: [...p, ...l, fov] });
  const j = (f: number, p: V3, l: V3, fov: number): Key => k(f, [p[0] + JW[0], p[1] + JW[1], p[2] + JW[2]], [l[0] + JW[0], l[1] + JW[1], l[2] + JW[2]], fov);
  const keys: Key[] = [
    k(0, [0.5, 26.0, 4.15], [0, 25.93, 0], 33),
    k(78, [0.25, 25.96, 3.75], [0, 25.93, 0], 33),
    k(185, [-1.5, 26.5, 7.3], [0.35, 25.25, -8], 39),
    k(318, [-0.7, 26.7, 6.7], [0.1, 25.4, -8], 39),
    k(366, [-1.8, 29.3, -1.5], [-7, 20, -50], 42),
    k(424, [-26, 19, -56], [-32, 7, -112], 43),
    k(482, [-49.5, 5.2, -94], [-44, 3.8, -116], 42),
    k(548, [-45, 3.5, -98.5], [-41, 4.6, -116], 41),
    k(672, [-35.5, 3.5, -99.5], [-35, 4.6, -116], 41),
    k(748, [-3.6, 2.45, -122.8], [-2.9, 2.75, -131], 42),
    k(822, [-1.8, 2.4, -123.3], [-2.2, 2.8, -131], 42),
    k(898, [24, 5.6, -91.5], [30.4, 6.2, -118], 42),
    k(1088, [27.6, 5.8, -93], [31.5, 6.4, -118], 42),
    k(1152, [27.5, 5.4, -94], [31.2, 6.1, -118], 42),
    k(1204, [25.1, 1.4, -107.1], [25.1, 1.15, -113], 40),
  ];
  const n = 18;
  for (let i = 0; i <= n; i++) {
    const x = i / n, e = Math.pow(x, 0.72), u = e * e * (3 - 2 * e), f = T0 + (T1 - T0) * x, p = path.getPointAt(Math.min(1, u)), q = path.getPointAt(Math.min(1, u + 0.07));
    if (u + 0.07 > 1) q.z -= (u + 0.07 - 1) * 150;
    keys.push(k(f, [p.x, p.y, p.z], [q.x, q.y, q.z - 1], lerp(44, 58, Math.sin(x * Math.PI))));
  }
  const [hx, hy, hz] = HALL, h = (f: number, p: V3, l: V3, fov: number) => k(f, [hx + p[0], hy + p[1], hz + p[2]], [hx + l[0], hy + l[1], hz + l[2]], fov);
  keys.push(
    h(1384, [-2.2, 2.4, 10.5], [-0.5, 1.95, 0], 42),
    h(1470, [-3.6, 3.0, 9.4], [-0.5, 1.65, 0], 42),
    h(1540, [-2.2, 3.9, 9.6], [-0.2, 1.05, 0], 43),
    h(1612, [1.5, 2.2, 7.3], [0.15, 2.25, -1.5], 45),
    h(1664, [-0.6, 2.0, 6.6], [-1.9, 2.05, -1.2], 44),
    j(1720, [0.9, 1.7, 5.3], [0.05, 1.82, 0], 40),
    j(1790, [1.5, 1.95, 4.6], [0, 1.5, 0], 38),
    j(1862, [4.1, 2.25, 0.7], [0, 1.4, 0.7], 41),
    j(1912, [1.5, 2.25, -2.1], [0.1, 1.85, 5.2], 45),
    j(1994, [1.25, 2.15, -1.75], [0.12, 1.9, 5.2], 44),
    j(2052, [5.2, 3.1, 1.9], [0.75, 1.35, 1.9], 42),
    j(2110, [1.12, 2.3, 7.7], [0.03, 1.38, 1.4], 37),
    j(2222, [1.0, 2.24, 7.4], [0.02, 1.4, 1.2], 36),
    j(2310, [0.85, 2.04, 3.4], [0.74, 1.8, 0], 36),
    j(2529, [0.72, 2.0, 3.0], [0.7, 1.82, 0], 36),
  );
  return keys;
}

/** everyday poses so the crowd never reads as a line of dolls */
const STANCE = (i: number, f: number, br: number): CPose => {
  const s = Math.sin(f / 19 + i * 2), b = 0.05 * br;
  return ([
    { shL: [0.75 + 0.2 * s, 0.4, 0.2], elL: 1.3, shR: [0.55 - 0.2 * s, -0.4, -0.2], elR: 1.45 }, // explaining
    { shL: [-0.35, 0, 0.62], elL: 1.65, shR: [-0.35, 0, -0.62], elR: 1.65 }, // hands on hips
    { shL: [0.62, -0.85, 0.12], elL: 1.75, shR: [0.5, 0.85, -0.12], elR: 1.85 }, // arms folded
    { shL: [0.1 + b, 0, 0.14], elL: 0.3, shR: [0.9, 0.3, -0.1], elR: 2.1 }, // hand to chin
    { shL: [0.05, 0, 0.14], elL: 0.25, shR: [2.3, 0, -0.35], elR: 0.75 + 0.3 * Math.sin(f / 7) }, // waving
  ] as CPose[])[i % 5];
};

export function createPart1(env: THREE.Texture) {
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
  const RN = 44, rings = [-78, 0, 78].map((x) => { const m = new THREE.InstancedMesh(new THREE.BoxGeometry(1.15, 3.2, 0.6), glow("#FFFFFF", 1), RN), g = new THREE.Group(); for (let i = 0; i < RN; i++) m.setColorAt(i, new THREE.Color(0, 0, 0)); m.frustumCulled = false; const n = label("1,000", 8.4, PAL.white, 1.35), t = label("PEOPLE", 3.2, PAL.cyan, 1.5, 900, 14), o = label("AIR", 3.2, PAL.cyan, 1.5, 900, 14); n.position.y = 0.2; t.position.y = -6.4; o.position.y = 7.0; g.add(m, n, t, o); g.position.set(x * 0.92, 43, -150); out.add(g); return { m, n, t, o, g }; });
  // numbers that stand in the world
  const faceC = matte(PAL.cyan, { emissive: col(PAL.cyan, 0.34), roughness: 0.8 }), faceM = matte(PAL.magenta, { emissive: col(PAL.magenta, 0.5), roughness: 0.4 }), sideV = paint("#3A0E9E", { roughness: 0.35 });
  const n600 = text3("600 KG", 2.9, faceC, sideV), n840 = text3("840 KG", 1.12, faceM, sideV); n600.castShadow = n840.castShadow = true; out.add(n600, n840);
  const l600 = label("OXYGEN MADE EVERY DAY", 0.62, PAL.white, 1.3, 900, 10), l840 = label("BREATHED EVERY DAY", 0.25, PAL.white, 1.3, 900, 10); out.add(l600, l840);
  const dFace = matte(PAL.orange, { emissive: col(PAL.orange, 0.42), roughness: 0.4 }), digits = [0, 1, 2].map(() => { const g = new THREE.Group(); for (let d = 0; d < 10; d++) { const t = new THREE.Mesh(textGeo(String(d), 4.9, 0.24).geo, [dFace, sideV]); t.castShadow = true; g.add(t); } out.add(g); return g; });
  const days = text3("DAYS", 2.5, dFace, sideV); days.castShadow = true; out.add(days);
  const inL = label("+600 IN", 0.95, PAL.cyan, 1.9, 900, 6), outL = label("−840 OUT", 0.86, PAL.magenta, 2.2, 900, 6); out.add(inL, outL);
  // people on the plaza, breathing
  const crowdC = EXTRAS.map((l, i) => { const c = new Colonist(l, i + 3), row = i % 2; c.root.position.set(-7.0 + i * 0.94 + (row ? 0.2 : 0), 0.85, -130.5 - row * 1.25 - rnd(i) * 0.5); c.root.rotation.y = [0.5, -0.35, 0.1, 0.75, -0.7, 0.3, -0.25, 0.1, 0.6, -0.5, -0.45][i % 11]; c.root.scale.multiplyScalar(1.12); out.add(c.root); return c; });
  const plaza = new THREE.PointLight("#FFE0B0", 0, 16, 1.4); plaza.position.set(-2.5, 4.6, -126.5); out.add(plaza);
  // the one outside, leaning on the tank
  const lone = new Colonist({ ...EXTRAS[0], hair: "helmet", suit: PAL.azure, trim: PAL.orange }, 2); lone.root.position.set(24.15, 0.05, -111.9); lone.root.rotation.y = 0.42; out.add(lone.root);
  const loneL = new THREE.PointLight(PAL.cyan, 0, 4, 1.6); loneL.position.set(24.4, 1.1, -110.9); out.add(loneL);

  // ── under ──
  const drain = new Drain(DRAIN); scene.add(drain.root);
  const hall = new Hall(); scene.add(hall.root);
  const council = new Council([JW[0], JW[1] - DROP, JW[2]]); scene.add(council.root);
  const name = text3("JUNIPER", 0.92, matte(PAL.green, { emissive: col(PAL.green, 0.3), roughness: 0.8 }), paint("#063B52", { roughness: 0.35 })); scene.add(name);

  const bots = { juniper: new Robot("juniper"), cinder: new Robot("cinder"), ledger: new Robot("ledger") };
  Object.values(bots).forEach((b) => scene.add(b.root));
  const heroKey = new THREE.SpotLight("#FFF2E0", 0, 16, 0.7, 0.8, 1.2), heroRim = new THREE.PointLight(PAL.magenta, 0, 9, 1.4); scene.add(heroKey, heroKey.target, heroRim);

  const path = new THREE.CatmullRomCurve3(RAIL.map((p) => new THREE.Vector3(...p)), false, "centripetal"), keys = cameraKeys(path), tmp = new THREE.Vector3(), look = new THREE.Vector3();

  const update = (f: number) => {
    const dr = drop(f), under = f >= 1262, outside = f < 1276;
    // camera
    const c = track(keys, f), hand = 0.012 + 0.02 * inOut(f, 90, 1180, 60);
    camera.position.set(c[0] + wob(f, 1, 260) * hand, c[1] + dr + wob(f, 2, 310) * hand, c[2]);
    look.set(c[3] + wob(f, 3, 280) * hand, c[4] + dr + wob(f, 4, 330) * hand, c[5]);
    const hit = pulse(f, W.n600 + 3, 7) * 0.05 + pulse(f, W.n840 + 3, 7) * 0.05 + pulse(f, W.n125 + 3, 9) * 0.1; camera.position.y += Math.sin(f * 1.9) * hit;
    camera.up.set(0, 1, 0); camera.lookAt(look); camera.rotateZ(0.05 * inOut(f, 330, 440, 40) - 0.05 * inOut(f, 690, 730, 24) + 0.07 * Math.sin(clamp01((f - T0) / (T1 - T0)) * Math.PI * 2)); camera.fov = c[6];

    // visibility
    out.visible = outside; sky.mesh.visible = outside; drain.root.visible = f > 880 && f < 1372; hall.root.visible = under && f < 1862; council.root.visible = f > 1730; name.visible = under && f > 1700 && f < 1850;
    const deep = under ? 1 : 0; fog.density = deep ? (0.013) : 0.0034;
    const dark = ss(f, 1092, 1206);
    fog.color.copy(deep ? col("#1A0060", 0.8) : mixc(PAL.magenta, PAL.purple, 0.42).multiplyScalar(lerp(0.62, 0.05, dark)));
    scene.environmentIntensity = deep ? lerp(0.35, 0.62, ss(f, 1340, 1420)) * (1 - 0.45 * ss(f, 2230, 2300)) : lerp(0.82, 0.22, dark);

    // ── outside ──
    if (outside) {
      sky.u.night.value = dark * 0.92; sky.u.time.value = f; sky.u.stars.value = ss(f, 110, 190) * (1 - ss(f, 1150, 1180));
      const ridge = f < 372, tgt: V3 = ridge ? [0, RIDGE, 0] : [lerp(-38, 18, ss(f, 660, 890)), 0, -118], span = ridge ? 7 : 34;
      sun.target.position.set(...tgt); sun.position.set(tgt[0] + 34, tgt[1] + (ridge ? 24 : 38), tgt[2] - 62); const s = sun.shadow.camera; s.left = -span; s.right = span; s.top = span; s.bottom = -span; s.near = 10; s.far = 140; s.updateProjectionMatrix();
      sun.intensity = lerp(4.4, 0.15, dark); sun.color.copy(mixc("#FFB45A", PAL.purple, dark));
      key.target.position.copy(look); key.position.copy(camera.position).add(tmp.set(-7, 9, 6)); key.intensity = lerp(ridge ? lerp(0.5, 1.15, ss(f, 20, 120)) : 0.85, 0.12, dark);
      hemi.intensity = lerp(ridge ? 0.42 : 0.55, 0.14, dark); sunGlow.material.color.copy(col(PAL.azure, 0.5 * (1 - dark)));
      dust.position.x = f * 0.012; dust.position.z = -8 + Math.sin(f / 200) * 2; dust2.position.x = -4 + f * 0.014;
      // thousand people: the cities light up block by block
      const wake = 0.12 + 0.88 * ss(f, W.thousand - 22, W.people + 24); colonies.forEach((q, i) => q.life(i === 1 ? wake * (1 - ss(f, 1105, 1196)) : wake * (1 - dark), f));
      rings.forEach((r, i) => {
        const on = sp(f, W.thousand - 6 + i * 5, "SNAPPY_POP") * (1 - ss(f, 344, 372)), air = sp(f, W.notEnough - 34 + i * 4, "SNAPPY_POP") * (1 - ss(f, 344, 372)), lvl = lerp(1, 0.13, ss(f, W.notEnough, W.airEnd + 6));
        r.g.visible = on > 0.01; r.n.scale.setScalar(on); r.t.scale.setScalar(on); r.o.scale.setScalar(Math.max(0.001, air)); r.g.lookAt(camera.position);
        const cc = lvl > 0.55 ? mixc(PAL.orange, PAL.cyan, (lvl - 0.55) / 0.45) : mixc(PAL.magenta, PAL.orange, lvl / 0.55); r.o.material.color.copy(cc).multiplyScalar(1.6);
        const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), zz = new THREE.Vector3(0, 0, 1), cl = new THREE.Color();
        for (let k = 0; k < RN; k++) { const a = -(k / RN) * Math.PI * 2, live = k / RN < lvl, pop = clamp01(air * 1.6 - (k / RN) * 0.6); q.setFromAxisAngle(zz, a); m4.compose(tmp.set(-Math.sin(a) * 15.4, Math.cos(a) * 15.4, 0), q, new THREE.Vector3(pop, pop, pop)); r.m.setMatrixAt(k, m4); cl.copy(live ? cc : mixc(PAL.purple, PAL.magenta, 0.2)).multiplyScalar(live ? 2 + 0.8 * Math.sin(f * 0.3) * (1 - lvl) : 0.28); r.m.setColorAt(k, cl); }
        r.m.instanceMatrix.needsUpdate = true; r.m.instanceColor!.needsUpdate = true;
      });
      bank.update(f, 1 - dark, W.machines - 10);
      // 600 / 840: drop on their cue, squash, stay
      const slam = (o: THREE.Object3D, at: number, x: number, y: number, z: number, h: number) => { const k = sp(f, at - 9, "HEAVY_SLAM"), q = pulse(f, at + 1, 6) * Math.sin((f - at) * 0.62); o.visible = f > at - 9; o.position.set(x, y + (1 - k) * h, z); o.scale.set(1 + q * 0.12, 1 - q * 0.16, 1); };
      slam(n600, W.n600, -38, 5.75, -115.4, 5); slam(n840, W.n840, -2.3, 3.08, -129.5, 2.4);
      l600.position.set(-38, 9.6, -115.2); l600.visible = f > W.oxygen - 20; l600.scale.setScalar(Math.max(0.001, sp(f, W.oxygen - 12, "SNAPPY_POP")));
      l840.position.set(-2.3, 4.5, -129.4); l840.visible = f > W.n840 + 4; l840.scale.setScalar(Math.max(0.001, sp(f, W.n840 + 8, "SNAPPY_POP")));
      // plaza
      plaza.intensity = 16 * ss(f, 640, 730) * (1 - dark);
      if (f > 600 && f < 1120) crowdC.forEach((p, i) => { const u = ((f + i * 9) % 96) / 96, br = Math.sin(u * Math.PI * 2); p.root.visible = true; p.pose({ spine: [-0.03 * br, 0, 0], head: [0.04 * br, wob(f, i, 320) * 0.3, 0], shL: [0.05 + 0.05 * br, 0, 0.14], ...STANCE(i, f, br) }); p.live(f); p.puff(clamp01((u - 0.45) / 0.55), 2.6); }); else crowdC.forEach((p) => (p.root.visible = false));
      // tank + countdown
      const count = Math.round(125 * (1 - ss(f, W.daysEnd - 8, W.after + 30))), level = lerp(0.84, 0.62, ss(f, 880, W.daysEnd - 8)) * (1 - ss(f, W.daysEnd - 8, W.after + 40) * 1.0), alarm = clamp01(ss(f, W.daysEnd, W.after + 20));
      tank.update(f, level, alarm, 1 - ss(f, W.after + 20, 1200));
      const str = String(count).padStart(3, " "), cx = 39.9, adv = 3.75;
      digits.forEach((g, i) => { const ch = str[i], k = sp(f, W.n125 - 10 + i * 4, "HEAVY_SLAM"), q = pulse(f, W.n125 + i * 4, 7) * Math.sin((f - W.n125 - i * 4) * 0.6); g.visible = f > W.n125 - 10 && ch !== " "; g.children.forEach((d, n) => (d.visible = ch === String(n))); g.position.set(cx + (i - 1) * adv, 4.2 + (1 - k) * 9, -115); g.scale.set(1 + q * 0.1, 1 - q * 0.16, 1); });
      { const k = sp(f, W.days - 6, "HEAVY_SLAM"); days.visible = f > W.days - 6; days.position.set(cx, 0.9 + (1 - k) * -4, -115); }
      const dc = mixc(PAL.orange, PAL.magenta, ss(f, W.daysEnd + 4, W.daysEnd + 16)); dFace.color.copy(dc); dFace.emissive.copy(dc).multiplyScalar(0.42 * (1 - 0.8 * ss(f, 1170, 1215)));
      inL.position.set(20.2, 12.4, -114); outL.position.set(21.0, 0.75, -111.8); inL.scale.setScalar(Math.max(0.001, sp(f, W.tanks + 14, "SNAPPY_POP") * (1 - dark))); outL.scale.setScalar(Math.max(0.001, sp(f, W.cover + 4, "SNAPPY_POP") * (1 - dark)));
      // the one by the tank
      const fade = ss(f, 1186, 1228); lone.pose({ y: -0.73, spine: [-0.22 + 0.2 * fade, 0, 0.04], head: [0.1 + 0.62 * fade, 0.1, 0.12 * fade], legL: 1.95, knL: 1.15, legR: 1.62, knR: 0.35, shL: [0.5 * (1 - fade) + 0.15, 0, 0.2], elL: 0.9 * (1 - fade) + 0.25, shR: [0.2, 0, -0.16], elR: 0.5 } as CPose);
      lone.root.visible = f > 1000; lone.live(f); const lk = (1 - ss(f, 1204, 1226)) * (f > 1180 ? 0.55 + 0.45 * Math.sign(Math.sin(f * 0.55)) : 1); lone.lampTo(fade > 0.12 ? PAL.magenta : PAL.cyan, 0.03 + 2.6 * lk); loneL.intensity = 7 * lk * ss(f, 1090, 1150); loneL.color.set(fade > 0.12 ? PAL.magenta : PAL.cyan);
    }
    if (drain.root.visible) drain.update(ss(f, T0 - 20, T1 - 22), f);

    // ── hall ──
    const wakeH = ss(f, 1330, 1400), yr = [0, 1, 2, 3].map((i) => clamp01(sp(f, W.four - 12 + i * 11, "SNAPPY_POP")));
    const spot = { juniper: clamp01(sp(f, W.each2 + 6, "SNAPPY_POP")), cinder: clamp01(sp(f, W.plays, "SNAPPY_POP")) * (1 - 0.75 * ss(f, 1690, 1740)), ledger: clamp01(sp(f, W.plays + 24, "SNAPPY_POP")) * (1 - 0.75 * ss(f, 1690, 1740)) };
    if (hall.root.visible) {
      hall.update(f, { orb: clamp01(sp(f, W.oneJob - 8, "HEAVY_SLAM")) * (1 - ss(f, W.but - 4, W.but + 34)), years: yr.map((y) => y * (1 - ss(f, W.but, W.but + 40))), spot, room: 0.14 + 0.86 * wakeH * (1 - 0.2 * ss(f, 1560, 1600)), liftY: dr });
      hall.emblems.juniper.position.y += dr * 0; if (f > 1700) hall.emblems.juniper.scale.multiplyScalar(1 - ss(f, 1700, 1722));
      const k = sp(f, W.juniper - 8, "HEAVY_SLAM"), q = pulse(f, W.juniper + 2, 7) * Math.sin((f - W.juniper) * 0.6); name.position.set(JW[0] + 0.1, JW[1] + 2.52 + (1 - k) * 3.2, JW[2] - 1.9); name.scale.set(1 + q * 0.08, 1 - q * 0.14, 1);
    }

    // ── council ──
    const votes = [0, 1, 2, 3, 4, 5, 6].map((i) => clamp01(sp(f, W.seven + (6 - i) * 11, "SNAPPY_POP")) * (1 - ss(f, 2086, 2110)));
    const press = inOut(f, W.off - 8, W.off + 4, 5) + inOut(f, W.like - 7, W.like + 3, 5), off = f < W.off ? 0 : f < W.like ? 1 : 0;
    const pw = off ? Math.max(0, 1 - (f - W.off) / 12) * (0.5 + 0.5 * Math.sign(Math.sin(f * 2.4))) : f >= W.like && f < W.like + 18 ? clamp01((f - W.like) / 14) * (0.6 + 0.4 * Math.sign(Math.sin(f * 1.9 + 1))) : 1;
    const night = ss(f, 2226, 2306), write = ss(f, 2262, 2318), settle = ss(f, 2330, 2372);
    if (council.root.visible) {
      council.update(f, { room: ss(f, 1760, 1850), power: pw, votes, press: clamp01(press), holo: clamp01(sp(f, W.before - 4, "SNAPPY_POP")) * lerp(0.7, 1.25, sp(f, W.big - 4, "HEAVY_SLAM")) * (1 - ss(f, 2086, 2112)), ok: clamp01(sp(f, W.big + 4, "SNAPPY_POP")) * (1 - ss(f, 2086, 2112)), night, diary: clamp01(sp(f, W.diary - 12, "SNAPPY_POP")), tickY: lerp(Math.PI + 0.25, lerp(1.45, 0.1, ss(f, 2056, 2112)), ss(f, 2004, 2046)), written: W.w.map((w) => clamp01(sp(f, w - 3, "SNAPPY_POP"))) });
      council.holo.position.set(1.0, 1.15 + Math.sin(f / 20) * 0.02, 2.25); council.diary.position.set(1.27, 1.8 + Math.sin(f / 46) * 0.012, 0.55); council.diary.rotation.set(0, -0.24 + Math.sin(f / 70) * 0.02, 0);
      council.folk.forEach((p, i) => {
        const v = votes[i], br = Math.sin(f / 22 + i), reach = i === 3 ? clamp01(inOut(f, W.switchIt - 12, W.likeEnd + 4, 18)) : 0, look2 = (f > 2100 ? 0.2 : 0) * Math.sign(3 - i) * (i === 3 ? 0 : 1);
        p.pose({ sit: 1, spine: [0.06 + 0.02 * br + 0.5 * reach, -0.1 * reach, 0], head: [0.02 - 0.3 * reach, wob(f, i + 2, 300) * 0.12 + look2, 0], shL: [0.75, 0, 0.08], elL: 0.85, shR: [lerp(lerp(0.75, 2.95, v), 2.08, reach), 0, lerp(-0.08, -0.62, Math.max(reach, 0))], elR: lerp(lerp(0.85, 0.12, v), 0.05, reach) });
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
      jp = blendPose(jp, { spine: [0.46, 0, 0.03], chest: [0.26, 0, 0], neck: [0.3, 0, 0], head: [0.42, 0, 0.08], hips: [0, -0.04, -0.07], shL: [-0.12, 0, 0.1], elL: 0.1, shR: [-0.12, 0, -0.1], elR: 0.1, curlL: 0.5, curlR: 0.5 }, clamp01(dead));
      const idx = W.w.filter((w) => f >= w).length, sweep = settle * (0.06 * Math.sin(f / 5) + 0.05 * (idx % 3));
      jp = blendPose(jp, { spine: [0.04, 0.08, 0], head: [0.1 + 0.02 * Math.sin(f / 40), 0.12 + 0.06 * Math.sin(f / 60), 0.05], shL: [1.18 + sweep * 0.4, -0.15 + sweep, 0.12], elL: 0.92 - sweep * 0.6, wrL: [0, 0, 0], pointL: true, curlL: 0.85, shR: [0.35, 0.6, -0.12], elR: 1.35, curlR: 0.3 }, write);
      J.pose(jp); J.power(f < 1500 ? 0.15 + 0.85 * ss(f, 1330, 1372) : pw, 1 - 0.25 * night);
      C.pose(add(idle(2, 0.6), { shL: [0.1, 0.4, 0.2], elL: 0.4, shR: [0.1, -0.4, -0.2], elR: 0.4, curlL: 0.9, curlR: 0.9, head: [0.12, 0, 0] })); L.pose(add(idle(1), { shR: [0.7, 0.8, -0.12], elR: 1.6, shL: [0.6, -0.8, 0.12], elL: 1.65, curlL: 0.5, curlR: 0.5 }));
      C.power(ss(f, 1350, 1392)); L.power(ss(f, 1340, 1382));
      // soft key that follows Juniper's scenes
      const kx = JW[0], ky = JW[1] + dr; heroKey.position.set(kx + 2.6, ky + 5.2, JW[2] + 4.6); heroKey.target.position.set(kx, ky + 1.3, JW[2]); heroKey.intensity = 52 * ss(f, 1690, 1740) * (0.25 + 0.75 * pw) * (1 - 0.45 * night); heroRim.position.set(kx - 2.4, ky + 2.6, JW[2] - 2.2); heroRim.color.set(night > 0.5 ? PAL.purple : PAL.azure); heroRim.intensity = 34 * ss(f, 1690, 1740);
    }
    const talk = f > W.w[0] && f < W.wrongEnd ? 0.5 + 0.5 * Math.sin(f * 0.7) * Math.sin(f * 0.23) : 0;
    J.live(f, { blink: !off, talk }); C.live(f, { blink: false }); L.live(f);

    // lens
    const dist = camera.position.distanceTo(look), F = track([
      { f: 0, v: [3.9, 0.55] }, { f: 90, v: [4.2, 0.5] }, { f: 185, v: [7.6, 0.13] }, { f: 320, v: [7.0, 0.13] }, { f: 372, v: [40, 0.08] }, { f: 480, v: [24, 0.16] }, { f: 560, v: [17.5, 0.3] }, { f: 672, v: [16.5, 0.3] }, { f: 746, v: [7.9, 0.26] }, { f: 822, v: [7.4, 0.26] }, { f: 898, v: [26, 0.14] }, { f: 1130, v: [24, 0.16] }, { f: 1196, v: [6.6, 0.4] }, { f: 1250, v: [12, 0.1] }, { f: 1330, v: [11, 0.1] }, { f: 1560, v: [10.5, 0.16] }, { f: 1718, v: [5.2, 0.3] }, { f: 1862, v: [4.1, 0.24] }, { f: 1908, v: [7.8, 0.14] }, { f: 1992, v: [7.4, 0.14] }, { f: 2050, v: [5.8, 0.16] }, { f: 2108, v: [6.4, 0.1] }, { f: 2222, v: [6.2, 0.1] }, { f: 2306, v: [3.2, 0.3] }, { f: 2529, v: [2.75, 0.3] },
    ], f);
    lens.focus = F[0]; lens.aperture = F[1]; void dist;
    lens.bloom = 0.78 + 0.35 * ss(f, 1240, 1290) * (1 - ss(f, 1330, 1380)); lens.exposure = lerp(1.06, 1.12, deep) * (1 + 0.5 * pulse(f, 1318, 14)); lens.fade = 0.92 * Math.max(0, 1 - Math.abs(f - 1262) / 5) * 0 + (f < 10 ? 0.35 * (1 - f / 10) : 0); lens.lift.copy(deep ? col("#2A0090", 0.02) : col("#6A00C0", 0.018));
  };
  // keep the tree-shaken helpers honest
  void group; void mesh; void setGlow; void DOME_R; void TANK_R;
  const world: World = { scene, camera, lens, update };
  return { ...world, out, sky, colonies, bank, tank, sun, key, hemi, sunGlow, dust2, rings, RN, drain, hall, council, bots, heroKey, heroRim, fog, crowdC, lone, ridgeDust: dust, numbers: [n600, n840, l600, l840, days, inL, outL, name, ...digits], plaza, loneL };
}
