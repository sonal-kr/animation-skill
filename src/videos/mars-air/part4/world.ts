/**
 * Part 4 (global frames 7728–10758): shared bad luck, the fourth Mars, why air is hard, the three tests.
 *   arena: one roll strikes every globe in the same frame → a fourth Mars with people and a governor, no AI → dive into that globe
 *   → (hidden hand-over at SWAP, inside the dust) → the real Mars: rover, MOXIE, 16 runs, 122 g in a jar, a small dog for ten hours
 *   → 2,900 gold boxes fill the crater → they lift off at dusk and draw the three tests in the sky.
 */
import * as THREE from "three";
import { PAL } from "../palette";
import type { World } from "../three/engine";
import { clamp01, inOut, lerp, pulse, rnd, sp, ss, track, wob, type Key } from "../three/anim";
import { col, fresnel, glow, group, halo, label, matte, mesh, metal, mixc, paint } from "../three/mats";
import { Robot } from "../three/robot";
import { Colonist, EXTRAS, type CPose } from "../three/colonist";
import { Globe } from "../three/arena";
import { heightAt, makeDust, makeGround, makeSky, SUN } from "../three/exterior";
import { Dog, Jar, makeMicrowave, makeMoxie, medallion, pictures, Rover, Swarm, type Formation } from "../three/jezero";
import { text3 } from "../three/text3d";
import { createPart3 } from "../part3/world";
import { W4 as W } from "../cues";

type V3 = [number, number, number];
const SWAP = 8566;
const G4 = new THREE.Vector3(13.8, 5.9, -5.2), PADH: V3 = [9.9, 0.06, 1.5];
const HOME: V3 = [0.8, 0, -110];
const k = (f: number, p: V3, l: V3, fov: number): Key => ({ f, v: [...p, ...l, fov] });
const IN = new THREE.Vector3(-0.28, 0.1, 1).normalize(), near = (d: number): V3 => G4.clone().add(IN.clone().multiplyScalar(d)).toArray() as V3, gC = G4.toArray() as V3;

const KA: Key[] = [
  k(7728, [2.6, 2.7, 9.6], [3.2, 2.1, 2.6], 46),
  k(7736, [2.55, 2.72, 9.65], [3.15, 2.12, 2.6], 46),
  k(7806, [0.2, 3.0, 11.0], [0, 2.9, 1.4], 46),
  k(7880, [-0.2, 3.1, 12.2], [0, 3.6, 0.4], 48),
  k(8020, [0.8, 3.3, 13.2], [0.2, 3.9, -0.6], 49),
  k(8096, [6.4, 3.5, 10.8], [10.2, 4.1, -1.6], 49),
  k(8200, [7.4, 2.9, 8.6], [10.1, 2.9, -0.6], 48),
  k(8310, [8.5, 2.3, 6.9], [10.0, 1.95, 0.6], 45),
  k(8404, [8.7, 2.5, 7.4], [10.0, 2.35, 0.4], 45),
  k(8470, [10.2, 4.9, 5.6], gC, 44),
  k(8530, near(4.6), gC, 42),
  k(8568, near(2.2), gC, 40),
];
const KB: Key[] = [
  k(8560, [10, 168, -62], [0, 0, -108], 50),
  k(8592, [8, 60, -82], [-0.4, 0.5, -111.5], 48),
  k(8632, [6.2, 4.6, -103.4], [-0.6, 1.4, -112], 43),
  k(8726, [3.6, 2.3, -105.2], [-0.5, 1.5, -111.9], 42),
  k(8800, [2.0, 2.3, -106.0], [0.1, 1.65, -110.8], 40),
  k(8872, [1.45, 1.75, -105.7], [0.95, 1.22, -108.5], 38),
  k(8950, [1.5, 1.65, -105.45], [1.1, 1.15, -108.5], 37),
  k(9060, [1.75, 1.6, -105.2], [1.35, 1.25, -108.5], 37),
  k(9170, [1.95, 1.55, -105.3], [1.55, 1.22, -108.5], 37),
  k(9250, [2.35, 1.4, -105.75], [2.02, 1.12, -108.4], 36),
  k(9344, [2.4, 1.38, -105.95], [2.05, 1.1, -108.4], 35),
  k(9400, [2.2, 3.4, -101.5], [1.2, 0.9, -110], 42),
  k(9500, [0.8, 25, -76], [0, 0.5, -112], 50),
  k(9600, [0, 45, -54], [0, 2, -112], 52),
  k(9700, [0, 41, -47], [0, 8, -116], 52),
  k(9800, [0, 18, -38], [0, 27, -128], 50),
  k(9940, [-3, 12.5, -36], [0, 30.5, -128], 48),
  k(10460, [3, 12.5, -36.5], [0, 30.5, -128], 47),
  k(10758, [0, 12.5, -39], [0, 30.5, -128], 46),
];

export function createPart4(renderer: THREE.WebGLRenderer, env: THREE.Texture): World {
  const p3 = createPart3(renderer, env), world: World = { scene: p3.scene, camera: p3.camera, lens: p3.lens, update: () => undefined }, AS = p3.arenaScene;
  // ── arena additions ──
  const four = new Globe(PAL.cyan, 29); AS.add(four.root);
  const pad = group(mesh(new THREE.CylinderGeometry(2.1, 2.2, 0.3, 64), metal("#5A30C8", { roughness: 0.26 }), [0, 0.12, 0]), mesh(new THREE.TorusGeometry(2.05, 0.05, 8, 72), glow(PAL.cyan, 2.2), [0, 0.29, 0], [Math.PI / 2, 0, 0])); pad.position.set(...PADH); AS.add(pad);
  const ghostM = fresnel(PAL.white, 1.5, 1.6, 0.05), ghost = new Robot("juniper"); ghost.root.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) { m.material = ghostM; m.castShadow = false; } else if ((o as THREE.Sprite).isSprite) o.visible = false; }); ghost.root.scale.setScalar(1.15); AS.add(ghost.root);
  const noAi = label("NO AI", 0.62, PAL.white, 1.2, 900, 8), gov = label("GOVERNOR", 0.3, PAL.yellow, 1.3, 900, 8), all1 = label("ONE ROLL", 0.5, PAL.yellow, 1.3, 900, 8); AS.add(noAi, gov, all1);
  const folk = [7, 9, 1, 4, 8, 2, 10].map((e, i) => { const c = new Colonist({ ...EXTRAS[e], trim: i === 0 ? PAL.yellow : EXTRAS[e].trim }, i + 40); AS.add(c.root); return c; });
  const podium = group(mesh(new THREE.BoxGeometry(0.62, 0.86, 0.36), paint("#5A1296"), [0, 0.43, 0]), mesh(new THREE.BoxGeometry(0.76, 0.07, 0.5), paint(PAL.orange), [0, 0.89, 0.02], [0.18, 0, 0]), mesh(new THREE.TorusGeometry(0.13, 0.025, 8, 36), glow(PAL.cyan, 2), [0, 0.5, 0.19])); AS.add(podium);
  const med = [medallion("storm"), medallion("broken")]; AS.add(...med);
  const bolts = [0, 1, 2].map(() => { const l = new THREE.Line(new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(new Float32Array(26 * 3), 3)), new THREE.LineBasicMaterial({ color: col(PAL.white, 4), transparent: true, toneMapped: false })), b = mesh(new THREE.CylinderGeometry(0.09, 0.09, 1, 10, 1, true), new THREE.MeshBasicMaterial({ color: col(PAL.orange, 2), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); l.frustumCulled = false; AS.add(l, b); return { l, b }; });
  const rings = [0, 1, 2].map(() => { const r = mesh(new THREE.TorusGeometry(1, 0.03, 8, 80), glow(PAL.orange, 3)); AS.add(r); return r; });

  // ── the real Mars ──
  const scene = new THREE.Scene(); scene.environment = env; const fog = new THREE.FogExp2("#000000", 0.0034); scene.fog = fog;
  const camera = new THREE.PerspectiveCamera(45, 16 / 9, 0.1, 1600), lens = { focus: 10, aperture: 0.1, bloom: 0.78, exposure: 1.06, fade: 0, vignette: 0.6, saturation: 1.08, lift: new THREE.Color("#6A00C0").multiplyScalar(0.018) };
  const sky = makeSky(); scene.add(sky.mesh, makeGround(false));
  const sun = new THREE.DirectionalLight("#FFB45A", 4.4); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.02; scene.add(sun, sun.target); const key = new THREE.DirectionalLight("#FFE2F2", 1); scene.add(key, key.target); const hemi = new THREE.HemisphereLight("#9A4DFF", "#FF2A90", 0.55); scene.add(hemi);
  const sunGlow = halo(PAL.azure, 190, 0.5); sunGlow.position.copy(SUN).multiplyScalar(640); scene.add(sunGlow); const dust = makeDust(420, [40, 10, 34], [1, 4, -108], PAL.orange, 0.06, 5); scene.add(dust);
  const clouds = Array.from({ length: 16 }, (_, i) => { const s = halo(i % 3 ? PAL.orange : PAL.magenta, 60 + rnd(i) * 50, 0); s.position.set(-30 + rnd(i + 2) * 70, 40 + i * 7.5, -92 + rnd(i + 5) * 44); scene.add(s); return s; });
  const gy = (x: number, z: number) => heightAt(x, z), rover = new Rover(); rover.root.position.set(-1.0, gy(-1, -112.2), -112.2); rover.root.rotation.y = 0.62; scene.add(rover.root);
  const SY = gy(1.5, -108.5) + 0.62, slab = group(mesh(new THREE.DodecahedronGeometry(1, 2), matte("#7A1E8C", { flatShading: true, roughness: 0.95 }), [0, -0.09, 0], [0.1, 0.4, 0], [2.0, 0.6, 1.0]), mesh(new THREE.CylinderGeometry(1.75, 1.95, 0.16, 11), matte("#B0409A", { flatShading: true, roughness: 0.9 }), [0, 0.52, 0], [0, 0.3, 0], [1, 1, 0.55])); slab.position.set(1.5, SY - 0.6, -108.5); slab.traverse((o) => { o.castShadow = o.receiveShadow = true; }); scene.add(slab);
  const mox = makeMoxie(), mic = makeMicrowave(), jar = new Jar(), dog = new Dog(); scene.add(mox, mic, jar.root, dog.root);
  const lit = mox.userData.lit as THREE.MeshBasicMaterial;
  const ts = label("TRUE STORY", 0.42, PAL.yellow, 1.25, 900, 10), mw = label("MICROWAVE", 0.12, PAL.white, 1.1, 900, 6); scene.add(ts, mw);
  const runs = Array.from({ length: 16 }, (_, i) => { const l = label(`RUN ${i + 1}`, 0.15, PAL.white, 1.15, 900, 4); scene.add(l); return l; }), puffs = Array.from({ length: 16 }, () => { const s = halo(PAL.cyan, 0.2, 0); scene.add(s); return s; });
  const g122 = text3("122 g", 0.3, matte(PAL.cyan, { emissive: col(PAL.cyan, 0.2), roughness: 0.8 }), paint("#3A0E9E")); g122.castShadow = true; scene.add(g122);
  const segs = Array.from({ length: 10 }, (_, i) => { const m = glow(PAL.orange, 2), s = mesh(new THREE.TorusGeometry(0.25, 0.028, 8, 10, 0.5), m); s.rotation.z = Math.PI / 2 - i * 0.6283 - 0.56; return { s, m }; }), dial = new THREE.Group(); segs.forEach(({ s }) => dial.add(s)); const ten = label("10", 0.2, PAL.white, 1.2), hrs = label("HOURS", 0.082, PAL.white, 1.2, 900, 4); ten.position.y = 0.03; hrs.position.y = -0.105; dial.add(ten, hrs); scene.add(dial);
  const hose = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(1.64, SY + 0.6, -108.45), new THREE.Vector3(1.85, SY + 0.86, -108.4), new THREE.Vector3(2.12, SY + 0.8, -108.42), new THREE.Vector3(2.26, SY + 0.6, -108.44)]), 30, 0.02, 10), metal("#8A66F0", { roughness: 0.3 })); hose.castShadow = true; scene.add(hose);
  const swarm = new Swarm(HOME); scene.add(swarm.mesh); const pics = pictures();
  const n29 = text3("2,900", 11, matte(PAL.white, { emissive: col(PAL.white, 0.3), roughness: 0.8 }), paint("#5A14C8")); n29.castShadow = true; scene.add(n29); const eng = new THREE.PointLight(PAL.cyan, 0, 90, 1.2); eng.position.set(0, 26, -110); scene.add(eng);
  const caps = ["THREE TESTS", "TEST 1: MAKE MORE AIR THAN THEY BREATHE", "TEST 2: KEEP PEOPLE ALIVE", "TEST 3: WHEN THE SHIP COMES…", "…HOW MANY STAY?"].map((t) => { const l = label(t, 3.3, PAL.white, 1.15, 900, 8); scene.add(l); return l; });
  const look = new THREE.Vector3(), tmp = new THREE.Vector3(), q = new THREE.Quaternion(), upY = new THREE.Vector3(0, 1, 0);

  const drive = (c: THREE.PerspectiveCamera, keys: Key[], f: number, shake: number, h: number) => { const v = track(keys, f); c.position.set(v[0] + wob(f, 1, 260) * h, v[1] + wob(f, 2, 310) * h + Math.sin(f * 1.9) * shake, v[2]); look.set(v[3] + wob(f, 3, 280) * h, v[4] + wob(f, 4, 330) * h, v[5]); c.up.set(0, 1, 0); c.lookAt(look); c.rotateZ(0.12 * Math.sin(clamp01((f - 8450) / 190) * Math.PI)); c.fov = v[6]; };

  const arena = (f: number) => {
    p3.update(f); const { A, bots } = p3; world.scene = AS; world.camera = p3.camera; world.lens = p3.lens; const cam = p3.camera, L = p3.lens;
    drive(cam, KA, f, pulse(f, W.hit + 6, 12) * 0.13, 0.014);
    // the last joke leaves the stage
    const go = ss(f, 7734, 7780); p3.cage.position.y += go * 9; p3.noRe.position.y += go * 7; p3.noRe.visible = go < 1; p3.mic.position.x += go * 22; p3.micN.position.x += go * 22; p3.rack.visible = false; p3.tiles.forEach((t) => (t.visible = false));
    // two kinds of bad luck
    const out = ss(f, 8026, 8060); med.forEach((m, i) => { const kk = sp(f, [W.storms - 4, W.broken - 2][i], "HEAVY_SLAM"); m.visible = f > [W.storms - 6, W.broken - 4][i] && out < 1; m.position.set(i ? 2.1 : -2.1, 2.75 + (1 - kk) * 5 - out * 4 + 0.05 * Math.sin(f / 24 + i), 1.9); m.scale.setScalar(Math.max(0.01, 1 + 0.12 * pulse(f, W.hit + 6, 10))); m.rotation.y = 0.12 * Math.sin(f / 40 + i); (m.userData.face as THREE.Mesh).rotation.z = i === 0 ? -f * 0.04 : f > W.hit + 6 ? 0.3 * Math.sin(f * 0.9) * pulse(f, W.hit + 6, 20) : -f * 0.05; });
    // one roll: the die leaves the track and spins above the stage
    const rise = ss(f, 7800, 7848), back = ss(f, 8028, 8090), over = ss(f, 8330, 8372), D = A.die, spin = f < W.hit + 6 ? (f - 7800) * 0.09 * rise : 0; tmp.copy(D.root.position); D.root.position.set(lerp(lerp(tmp.x, 0, rise), 8.3, over), lerp(lerp(tmp.y, 3.1, rise), 2.5, over) + 0.05 * Math.sin(f / 21), lerp(lerp(tmp.z, 1.9, rise), 3.0, over)); D.root.scale.setScalar(lerp(1, 1.15, rise) * lerp(1, 0.72, over)); if (f > 7796) { q.setFromEuler(new THREE.Euler(spin * 1.4 + f * 0.012, spin * 2.2 + f * 0.02, spin)); D.orient(q); } D.light(f > W.hit && f < 8040 ? PAL.orange : PAL.cyan, 0.3 + 1.2 * pulse(f, W.hit + 4, 16)); void back;
    const o1 = clamp01(sp(f, W.once - 8, "SNAPPY_POP")) * (1 - ss(f, 8020, 8040)); all1.visible = o1 > 0.01; all1.position.set(0, 1.92, 2.7); all1.scale.setScalar(Math.max(0.001, o1));
    // the same frame, every colony
    const hitF = W.hit + 6, st = ss(f, hitF, hitF + 40) * (1 - ss(f, 8030, 8120)); A.globes.forEach((g, i) => { g.update(f, 1, st); const a = D.root.position, b = g.root.position, on = f >= hitF && f < hitF + 52, kb = on ? Math.exp(-(f - hitF) / 17) : 0, { l, b: bm } = bolts[i]; l.visible = bm.visible = kb > 0.02; if (kb > 0.02) { const p = l.geometry.attributes.position as THREE.BufferAttribute, sd = Math.floor(f / 2); for (let n = 0; n < 26; n++) { const t = n / 25, w = Math.sin(t * Math.PI) * 0.55; p.setXYZ(n, lerp(a.x, b.x, t) + (rnd(n + sd * 31 + i * 7) - 0.5) * w, lerp(a.y, b.y, t) + (rnd(n + sd * 17 + i * 5) - 0.5) * w, lerp(a.z, b.z, t)); } p.needsUpdate = true; (l.material as THREE.LineBasicMaterial).opacity = kb; tmp.copy(b).sub(a); const len = tmp.length(); bm.scale.set(1, len, 1); bm.position.copy(a).add(b).multiplyScalar(0.5); bm.quaternion.setFromUnitVectors(upY, tmp.normalize()); (bm.material as THREE.MeshBasicMaterial).opacity = 0.65 * kb; } const r = rings[i], u = clamp01((f - hitF) / 34); r.visible = u > 0 && u < 1; r.position.copy(b); r.scale.setScalar(2 + u * 2.6); r.lookAt(cam.position); (r.material as THREE.MeshBasicMaterial).color.copy(col(PAL.orange, 3 * (1 - u))); });
    bots.forEach((b, i) => { const up = inOut(f, W.hit - 4, 8040, 12), see = ss(f, 8086, 8130); b.pose({ ...p3.idle(f, i), head: [-0.42 * up, [0.7, 1.15, 1.05][i] * see * 0.8, 0], chest: [0, [0.15, 0.3, 0.3][i] * see, 0], shL: [0.1 + 0.7 * up, -0.2 * up, 0.18 + 0.3 * up], elL: 0.35 + 1.2 * up, shR: [0.1 + 0.7 * up, 0.2 * up, -0.18 - 0.3 * up], elR: 0.35 + 1.2 * up }); b.live(f, { blink: i !== 1 }); });
    // ── the fourth Mars ──
    const in4 = sp(f, W.fourth - 8, "TACTILE_WEIGHT"); four.root.visible = f > W.fourth - 10; four.root.position.set(G4.x + (1 - in4) * 16, G4.y + (1 - in4) * 3 + 0.1 * Math.sin(f / 44) * (1 - ss(f, 8440, 8500)), G4.z); four.root.scale.setScalar(Math.max(0.01, Math.min(1.05, in4))); four.update(f, 1, 0, 1); four.ball.rotation.y = lerp(f * 0.0032, 0.5, ss(f, 8400, 8520));
    pad.visible = f > 8090; pad.position.y = PADH[1] - 3 * (1 - sp(f, 8092, "TACTILE_WEIGHT"));
    const gk = inOut(f, 8120, 8190, 10), fl = f > 8172 ? 0.5 + 0.5 * Math.sign(Math.sin(f * 1.9)) : 1; ghost.root.visible = gk * fl > 0.05; ghost.root.position.set(PADH[0], PADH[1] + 0.3, PADH[2]); ghost.root.rotation.y = -0.25; ghostM.uniforms.k.value = 1.4 * gk * fl; ghostM.uniforms.b.value = 0.05 * gk * fl; ghost.pose({}); const na = clamp01(sp(f, W.noAi + 8, "SNAPPY_POP")) * (1 - ss(f, 8226, 8244)); noAi.visible = na > 0.01; noAi.position.set(PADH[0], 3.35, PADH[2] + 0.4); noAi.scale.setScalar(Math.max(0.001, na)); noAi.lookAt(cam.position);
    const P: [number, number][] = [[0, 0.95], [-1.15, 0.5], [1.15, 0.45], [-0.62, -0.25], [0.6, -0.3], [-1.35, -0.6], [1.35, -0.65]]; const el = inOut(f, W.elected - 8, W.governor + 30, 16);
    folk.forEach((c, i) => { const at = W.people - 18 + i * 5, kk = sp(f, at, "HEAVY_SLAM"), s = Math.sin(f / 19 + i * 2), br = Math.sin(f / 22 + i); c.root.visible = f > at; c.root.position.set(PADH[0] + P[i][0], PADH[1] + 0.28 + (1 - kk) * 4, PADH[2] + P[i][1]); c.root.rotation.y = -0.2 - P[i][0] * 0.16; c.root.scale.setScalar((EXTRAS[i].tall ?? 1) * 1.08); const base: CPose = { spine: [-0.02 * br, 0, 0], head: [0.03 * br, 0.1 * wob(f, i, 300), 0], shL: [0.06, 0, 0.14], shR: [0.06, 0, -0.14] }; c.pose(i === 0 ? { ...base, shL: [0.75 + 0.15 * s, 0.1, 0.16], elL: 1.0, shR: [0.8 - 0.15 * s + 1.4 * inOut(f, 8316, 8352, 14), 0, -0.2], elR: 0.9 } : { ...base, shR: [lerp(i % 2 ? 0.06 : 0.6, 2.9, el), 0, -0.2], elR: lerp(i % 2 ? 0.25 : 1.6, 0.2, el), shL: i % 3 === 1 ? [-0.35, 0, 0.6] : base.shL, elL: i % 3 === 1 ? 1.65 : 0.3 }); c.live(f); });
    const pk = sp(f, W.elected - 6, "HEAVY_SLAM"); podium.visible = f > W.elected - 8; podium.position.set(PADH[0], PADH[1] + 0.28 - (1 - pk) * 2.4, PADH[2] + 1.5); podium.rotation.y = -0.2; const gl = clamp01(sp(f, W.governor - 4, "SNAPPY_POP")) * (1 - ss(f, 8420, 8440)); gov.visible = gl > 0.01; gov.position.set(PADH[0], 2.75, PADH[2] + 1.0); gov.scale.setScalar(Math.max(0.001, gl)); gov.lookAt(cam.position);
    const F = track([{ f: 7728, v: [6.6, 0.12] }, { f: 7806, v: [9.4, 0.1] }, { f: 8020, v: [12.5, 0.07] }, { f: 8096, v: [12, 0.08] }, { f: 8200, v: [7.6, 0.13] }, { f: 8404, v: [5.8, 0.16] }, { f: 8470, v: [8, 0.1] }, { f: 8530, v: [2.6, 0.06] }, { f: 8566, v: [0.6, 0] }], f); L.focus = F[0]; L.aperture = F[1]; L.exposure = 1.08 * (1 + 0.45 * pulse(f, hitF, 7)) * lerp(1, 1.12, ss(f, 8536, SWAP));
  };

  const mars = (f: number) => {
    world.scene = scene; world.camera = camera; world.lens = lens;
    const show = ss(f, 9690, 9850); drive(camera, KB, f, pulse(f, W.g122 + 2, 7) * 0.012 + pulse(f, W.n2900 + 6, 12) * 0.35, f < 9380 ? 0.008 : 0.05);
    sky.u.night.value = 0.56 * show; sky.u.time.value = f; sky.u.stars.value = ss(f, 9640, 9760); fog.color.copy(mixc(PAL.magenta, PAL.purple, lerp(0.42, 0.6, show)).multiplyScalar(lerp(0.62, 0.26, show))); scene.environmentIntensity = lerp(0.82, 0.5, show);
    const wide = ss(f, 9370, 9440), tg: V3 = [1, 0, -110], span = lerp(6, 62, wide); sun.target.position.set(...tg); sun.position.set(tg[0] + 34, 40, tg[2] - 62); const s = sun.shadow.camera; s.left = s.bottom = -span; s.right = s.top = span; s.near = 8; s.far = 170; s.updateProjectionMatrix(); sun.intensity = lerp(4.4, 1.5, show); sun.color.copy(mixc("#FFB45A", PAL.magenta, 0.4 * show)); key.target.position.copy(look); key.position.copy(camera.position).add(tmp.set(-4, 6, 5)); key.intensity = lerp(1.1, 0.35, show); hemi.intensity = lerp(0.55, 0.4, show); sunGlow.material.color.copy(col(PAL.azure, lerp(0.5, 0.22, show)));
    clouds.forEach((c, i) => { const fa = (1 - ss(f, 8596, 8650)) * clamp01((camera.position.y - c.position.y + 24) / 20 + 0.3); (c.material as THREE.SpriteMaterial).color.copy(col(i % 3 ? PAL.orange : PAL.magenta, 0.17 * fa)); c.visible = fa > 0.01; }); dust.visible = f < 9460; dust.position.x = 1 + Math.sin(f / 160) * 1.2;
    // rover meets camera, then hands over its box
    const o = ss(f, 8752, 8784) * (1 - ss(f, 8880, 8910)); rover.root.visible = f < 9720; rover.update(f, { look: [0.12 + 0.05 * Math.sin(f / 40), lerp(0.9 * Math.sin((f - 8600) / 46), 0.15, ss(f, 8740, 8780)), 0], open: o });
    const tk = clamp01(sp(f, 8614, "SNAPPY_POP")) * (1 - ss(f, 8744, 8764)); ts.visible = tk > 0.01; ts.position.set(-0.6, rover.root.position.y + 3.45, -112); ts.scale.setScalar(Math.max(0.001, tk)); ts.lookAt(camera.position);
    const mv = ss(f, 8776, 8862), hopY = Math.sin(mv * Math.PI) * 0.75, mx = lerp(-0.75, 0.72, mv), mz = lerp(-111.6, -108.5, mv), puffK = f >= W.runs16 && f < W.g122 ? Math.exp(-((f - W.runs16) % 4.6) / 2) : 0; mox.visible = f > 8764 && f < 9460; mox.position.set(mx, lerp(rover.root.position.y + 1.5, SY + 0.2, mv) + hopY, mz); mox.rotation.set(0, (1 - mv) * 5 + lerp(0.6, 0.24, mv) + 0.04 * Math.sin(f / 40), 0); mox.scale.set(1 + 0.05 * puffK, 1 - 0.06 * puffK, 1 + 0.05 * puffK); lit.color.copy(col(PAL.cyan, 1.4 + 5 * puffK));
    const mk = sp(f, W.size + 8, "HEAVY_SLAM") * (1 - ss(f, 8958, 8976)); mic.visible = mk > 0.02; mic.position.set(1.5, SY + 0.18 + (1 - Math.min(1, sp(f, W.size + 8, "HEAVY_SLAM"))) * 1.6, -108.5); mic.rotation.y = -0.16; mic.scale.setScalar(Math.max(0.01, Math.min(1.06, mk))); mw.visible = mk > 0.3; mw.position.set(1.5, SY + 0.5, -108.4); mw.scale.setScalar(Math.max(0.001, clamp01(mk)));
    // sixteen runs, one small jar
    const jk = sp(f, 8962, "SNAPPY_POP"), rn = Math.floor((f - W.runs16) / 4.6), fill = clamp01((f - W.runs16 - 4) / (16 * 4.6)), drainK = ss(f, W.breathes - 6, W.hoursEnd + 4); jar.root.visible = f > 8960 && f < 9470; jar.root.position.set(1.62, SY, -108.45); jar.root.scale.setScalar(Math.max(0.001, jk)); jar.update(f, fill * (1 - drainK) * 0.95);
    runs.forEach((l, i) => { l.visible = f >= W.runs16 && f < W.g122 - 6 && i === Math.min(15, rn); l.position.set(1.62, SY + 0.82, -108.4); l.scale.setScalar(1 + 0.2 * Math.exp(-((f - W.runs16) % 4.6) / 2)); }); puffs.forEach((p, i) => { const t = (f - W.runs16 - i * 4.6) / 16; p.visible = t > 0 && t < 1; p.position.set(lerp(0.86, 1.62, t), SY + 0.5 + Math.sin(t * Math.PI) * 0.36 + t * 0.05, -108.45); p.scale.setScalar(0.16 + 0.08 * Math.sin(t * Math.PI)); (p.material as THREE.SpriteMaterial).color.copy(col(PAL.cyan, 1.7)); });
    const gk = sp(f, W.g122 - 6, "HEAVY_SLAM"), gq = pulse(f, W.g122 + 3, 7) * Math.sin((f - W.g122) * 0.6), gOut = ss(f, 9226, 9250); g122.visible = f > W.g122 - 8 && gOut < 1; g122.position.set(1.62 - gOut * 0.0, SY + 0.78 + (1 - gk) * 1.6, -108.55); g122.scale.set((1 + gq * 0.1) * (1 - gOut), (1 - gq * 0.15) * (1 - gOut), 1);
    // a small dog, ten hours
    const dj = clamp01((f - 9222) / 26), dq = pulse(f, 9248, 7) * Math.sin((f - 9248) * 0.6); dog.root.visible = f > 9222 && f < 9480; dog.root.position.set(lerp(4.3, 2.42, dj), lerp(SY - 0.6, SY, dj) + Math.sin(dj * Math.PI) * 0.8, -108.36); dog.root.rotation.set(0, lerp(-1.5, -0.28, ss(f, 9236, 9256)), 0); dog.root.scale.set(1 + dq * 0.12, 1 - dq * 0.16, 1 + dq * 0.12); dog.update(f, { breath: f / 46, tilt: 0.22 * inOut(f, 9270, 9332, 18), wag: 1 }); hose.visible = f > 9252 && f < 9470;
    const dk = clamp01(sp(f, W.breathes - 8, "SNAPPY_POP")); dial.visible = f > W.breathes - 10 && f < 9470; dial.position.set(1.16, SY + 0.93, -108.3); dial.scale.setScalar(Math.max(0.001, dk)); dial.lookAt(camera.position); segs.forEach(({ m }, i) => m.color.copy(col(i / 10 < drainK ? PAL.orange : "#4A2290", i / 10 < drainK ? 2 : 0.8)));
    // ── 2,900 ──
    const spread = ss(f, 9400, W.ofThem + 4), nk = sp(f, W.n2900 - 8, "HEAVY_SLAM"), nOut = ss(f, 9694, 9726), nq = pulse(f, W.n2900 + 2, 9) * Math.sin((f - W.n2900) * 0.55); n29.visible = f > W.n2900 - 10 && nOut < 1; n29.position.set(0, 2 + (1 - nk) * 40 - nOut * 16, -147); n29.rotation.x = -0.36; n29.scale.set(1 + nq * 0.08, 1 - nq * 0.13, 1);
    const T: [number, Formation | null, Formation | null][] = [[9716, null, pics.badges], [W.one - 22, pics.badges, pics.air], [W.two - 24, pics.air, pics.lives], [W.three3 - 20, pics.lives, pics.ship], [W.how - 10, pics.ship, pics.choice], [10762, pics.choice, pics.turn1]], DUR = [130, 62, 62, 62, 58, 46]; let cur = 0; for (let i = 0; i < T.length; i++) if (f >= T[i][0]) cur = i; const kk = clamp01((f - T[cur][0]) / DUR[cur]);
    if (f > 9396) swarm.update(f, { spread, ground: gy, from: T[cur][1], to: T[cur][2], k: kk, centre: [0, 33.5, -128], size: 23.5, glow: lerp(0.02, 0.5, show), pulse: inOut(f, W.running - 20, 9720, 30) * 0.8 }); else swarm.mesh.visible = false;
    eng.intensity = 620 * show; eng.color.copy(mixc(PAL.cyan, [PAL.cyan, PAL.cyan, PAL.magenta, PAL.orange, PAL.yellow, PAL.yellow][cur], kk));
    const C: [number, number][] = [[W.three, W.one - 16], [W.one + 4, W.two - 18], [W.two + 4, W.three3 - 14], [W.three3 + 8, W.how - 8], [W.how + 4, 10758]]; caps.forEach((l, i) => { const a = clamp01(sp(f, C[i][0], "SNAPPY_POP")) * (1 - ss(f, C[i][1], C[i][1] + 12)); l.visible = a > 0.01; l.position.set(0, 6.6, -108); l.scale.setScalar(Math.max(0.001, a)); l.lookAt(camera.position); });
    const F = track([{ f: 8566, v: [150, 0.02] }, { f: 8632, v: [10.5, 0.12] }, { f: 8726, v: [8.6, 0.16] }, { f: 8800, v: [5.8, 0.2] }, { f: 8872, v: [2.95, 0.2] }, { f: 9060, v: [3.35, 0.2] }, { f: 9250, v: [2.75, 0.22] }, { f: 9344, v: [2.55, 0.22] }, { f: 9410, v: [9, 0.1] }, { f: 9500, v: [44, 0.04] }, { f: 9700, v: [84, 0.03] }, { f: 10758, v: [90, 0.02] }], f); lens.focus = F[0]; lens.aperture = F[1]; lens.exposure = 1.06 * (1 + 0.1 * Math.max(0, 1 - (f - SWAP) / 18)); lens.bloom = lerp(0.78, 0.5, show);
  };
  world.update = (f: number) => (f < SWAP ? arena(f) : mars(f));
  return world;
}
