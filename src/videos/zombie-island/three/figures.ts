/**
 * Crowds: the living and the dead. One merged figure per kind, instanced; limbs swing on the GPU from the frame number,
 * so a thousand bodies cost one draw call and every render chunk agrees. Feet at y = 0, about 1.75 units tall, facing +z.
 */
import * as THREE from "three";
import { rnd } from "../../mars-air/three/anim";
import { body, skin } from "../../mars-air/three/loft";
import { PAL } from "../palette";
import { Bag, ball, cyl, unitBox, type V3 } from "./bag";

// limb ids: 0 body, 1 arm L, 2 arm R, 3 leg L, 4 leg R, 5 head, 6 forearm L, 7 forearm R, 8 shin L, 9 shin R
function figure(dead: boolean, kind: number, lite = false): THREE.BufferGeometry {
  const n = (a: number) => Math.max(5, Math.round(a * (lite ? 0.45 : 1))), b = new Bag(), sk = dead ? new THREE.Color("#5A78C8") : new THREE.Color(["#8A4B2A", "#F2BE97", "#C98655", "#5B2E1E"][kind % 4]), dark = new THREE.Color(dead ? "#0C0A3E" : "#14105A"), w = new THREE.Color("#ffffff"), hair = new THREE.Color(dead ? "#080530" : ["#1C0A2C", "#7A2A10", "#22103A", "#12061E"][kind % 4]);
  const coat = dead
    ? body([{ y: 0.62, w: 0.36, d: 0.24, n: 2.1 }, { y: 0.8, w: 0.33, d: 0.23 }, { y: 1.02, w: 0.36, d: 0.25, n: 2.3 }, { y: 1.26, w: 0.45, d: 0.26, n: 2.5, z: 0.03 }, { y: 1.38, w: 0.36, d: 0.2, z: 0.05 }, { y: 1.43, w: 0.14, d: 0.13, z: 0.07 }])
    : body([{ y: 0.44 + 0.1 * (kind % 2), w: 0.47, d: 0.36, n: 2.2 }, { y: 0.72, w: 0.4, d: 0.3, n: 2.2 }, { y: 0.98, w: 0.35, d: 0.25, n: 2.3 }, { y: 1.22, w: 0.44, d: 0.27, n: 2.5 }, { y: 1.36, w: 0.4, d: 0.23, n: 2.4 }, { y: 1.44, w: 0.15, d: 0.14 }]);
  b.add(skin(coat, n(22), n(12)), w, { tint: 1 });
  if (dead) { // torn hem and a loose strap
    for (let i = 0; i < 7; i++) { const a = (i / 7) * 6.28 + kind; b.add(unitBox(), w, { tint: 1, p: [Math.sin(a) * 0.155, 0.56 - rnd(i + kind * 9) * 0.1, Math.cos(a) * 0.105], r: [0, a, (rnd(i * 3 + kind) - 0.5) * 0.5], s: [0.09, 0.2 + 0.12 * rnd(i + 5), 0.014] }); }
  } else {
    b.add(new THREE.TorusGeometry(0.105, 0.045, 8, 16), [PAL.sun, PAL.pink, PAL.cyan, PAL.orange][kind % 4], { p: [0, 1.42, 0.01], r: [Math.PI / 2 - 0.1, 0, 0] });
    b.add(unitBox(), [PAL.sun, PAL.pink, PAL.cyan, PAL.orange][kind % 4], { p: [0.06, 1.26, 0.14], r: [0.1, 0, 0.12], s: [0.08, 0.3, 0.025] });
    if (kind % 2 === 0) b.add(skin(body([{ y: 0.85, w: 0.3, d: 0.15, z: -0.2, n: 3 }, { y: 1.1, w: 0.33, d: 0.19, z: -0.21, n: 3.4 }, { y: 1.34, w: 0.28, d: 0.15, z: -0.19, n: 3 }]), 14, 7), dark); // rucksack
  }
  // head
  const hz = dead ? 0.1 : 0.01, hd = body([{ y: 1.42, w: 0.09, d: 0.1, z: hz }, { y: 1.5, w: 0.15, d: 0.18, z: hz + 0.01 }, { y: 1.6, w: 0.19, d: 0.22, z: hz }, { y: 1.69, w: 0.175, d: 0.2, z: hz - 0.01 }, { y: 1.74, w: 0.02, d: 0.02, z: hz - 0.01 }]);
  b.add(skin(hd, n(18), n(12)), sk, { limb: 5 }); b.add(cyl(0.05, 0.055, 0.12, 8), sk, { p: [0, 1.42, hz * 0.7] });
  const hr = body([{ y: 1.54, w: 0.17, d: 0.12, z: hz - 0.065 }, { y: 1.64, w: 0.21, d: 0.2, z: hz - 0.03 }, { y: 1.72, w: 0.2, d: 0.21, z: hz - 0.012 }, { y: 1.77, w: 0.03, d: 0.03, z: hz - 0.02 }]);
  b.add(skin(hr, n(16), n(8)), hair, { limb: 5 });
  if (!dead && kind % 4 === 1) b.add(skin(body([{ y: 1.52, w: 0.24, d: 0.2, z: -0.04 }, { y: 1.66, w: 0.26, d: 0.26, z: -0.02 }, { y: 1.79, w: 0.1, d: 0.1, z: -0.05 }]), 16, 8), w, { limb: 5, tint: 1 }); // hood
  for (const s of [-1, 1]) if (dead) b.add(ball(lite ? 0.026 : 0.0215, n(8)), "#ffffff", { limb: 5, glow: 1, p: [s * 0.042, 1.605, hz + 0.1], s: [1, 0.75, 0.6] }); else b.add(ball(0.013, 8), "#14062A", { limb: 5, p: [s * 0.042, 1.6, hz + 0.104] });
  if (dead) b.add(ball(0.03, 8), "#05002A", { limb: 5, p: [0, 1.5, hz + 0.088], s: [1, 1.3, 0.5] }); // open jaw
  for (const s of [1, -1]) {
    const L = s > 0, up: V3 = [s * 0.225, 1.31, dead ? 0.03 : 0];
    b.add(cyl(0.052, 0.062, 0.3, n(10)), w, { tint: 1, limb: L ? 1 : 2, p: [up[0], up[1] - 0.15, up[2]] }); b.add(ball(0.066, n(10)), w, { tint: 1, limb: L ? 1 : 2, p: up });
    b.add(cyl(dead ? 0.034 : 0.055, dead ? 0.042 : 0.05, 0.27, n(10)), dead ? sk : w, { tint: dead ? 0 : 1, limb: L ? 6 : 7, p: [up[0], up[1] - 0.42, up[2]] });
    b.add(ball(0.045, n(8)), sk, { limb: L ? 6 : 7, p: [up[0], up[1] - 0.6, up[2] + 0.005], s: [0.7, 1.25, 0.95] });
    if (dead && !lite) for (let i = 0; i < 4; i++) b.add(cyl(0.006, 0.01, 0.1, 5), sk, { limb: L ? 6 : 7, p: [up[0], up[1] - 0.68, up[2] - 0.03 + i * 0.02], r: [0.25 * (i - 1.5), 0, 0] });
    const hip: V3 = [s * 0.095, 0.86, 0];
    b.add(cyl(0.085, 0.066, 0.42, n(10)), dark, { limb: L ? 3 : 4, p: [hip[0], 0.67, 0] }); b.add(cyl(0.062, 0.052, 0.42, n(10)), dark, { limb: L ? 8 : 9, p: [hip[0], 0.27, 0] });
    b.add(skin(body([{ y: 0, w: 0.1, d: 0.1, f: 0.34, n: 2.6 }, { y: 0.05, w: 0.1, d: 0.1, f: 0.28 }, { y: 0.1, w: 0.085, d: 0.09, f: 0.1 }]), n(12), 5), dead ? dark : new THREE.Color("#2E0080"), { limb: L ? 8 : 9, p: [hip[0], 0, 0] });
  }
  if (!dead && kind % 3 === 0) { // lantern in the right hand
    b.add(cyl(0.045, 0.055, 0.13, 8), PAL.sun, { limb: 7, glow: 1, p: [-0.225, 0.54, 0.03] }); b.add(cyl(0.02, 0.062, 0.05, 8), dark, { limb: 7, p: [-0.225, 0.63, 0.03] }); b.add(cyl(0.062, 0.062, 0.02, 8), dark, { limb: 7, p: [-0.225, 0.47, 0.03] });
  }
  return b.geo();
}

const RIG = `
  attribute vec4 aX; attribute vec4 iA; uniform float uT; varying float vTint; varying float vGlow;
  mat3 rx(float a){ float c=cos(a), s=sin(a); return mat3(1.,0.,0., 0.,c,s, 0.,-s,c); }
  mat3 rz(float a){ float c=cos(a), s=sin(a); return mat3(c,s,0., -s,c,0., 0.,0.,1.); }
  // iA: phase, gait (0 stand .. 1 walk), reach (arms forward), lean
  void rig(inout vec3 p, inout vec3 n, float L, float dead){
    float ph = iA.x*6.2831 + uT*(dead>.5 ? .052+.022*fract(iA.x*7.3) : .105), g = iA.y, sw = sin(ph);
    float limp = dead>.5 ? .55+.45*fract(iA.x*13.7) : 1.;
    vec3 pv = vec3(0.); mat3 R = mat3(1.);
    float side = (L==1.||L==3.||L==6.||L==8.) ? 1. : -1.;
    if(L==6.||L==7.){ pv = vec3(side*.225,1.02,.03); float be = dead>.5 ? -.25-.75*iA.z*(.6+.4*fract(iA.x*5.1)) : -.35-.35*g - min(iA.z,1.)*1.3 + max(iA.z-1.,0.)*1.15; R = rx(be); p = R*(p-pv)+pv; n = R*n; }
    if(L==8.||L==9.){ pv = vec3(side*.095,.45,0.); float kn = g*max(0., sin(ph*1. + (side>0.?0.:3.1416) - 1.2))*(dead>.5?.5:.85)*(side>0.?1.:limp); R = rx(kn); p = R*(p-pv)+pv; n = R*n; }
    if(L==1.||L==2.||L==6.||L==7.){ pv = vec3(side*.225,1.31,.03); float a = dead>.5 ? -iA.z*(1.05+.35*fract(iA.x*9.1*(side+2.))) + .12*sin(ph*.7+side) : -side*-1.*sw*.5*g - iA.z*.5 - max(iA.z-1.,0.)*1.85; R = rx(a); p = R*(p-pv)+pv; n = R*n; R = rz(side*(dead>.5?.10+.08*sin(ph*.5+iA.x*9.):.10)); p = R*(p-pv)+pv; n = R*n; }
    if(L==3.||L==4.||L==8.||L==9.){ pv = vec3(side*.095,.86,0.); float a = -side*sw*(dead>.5?.36:.52)*g*(side>0.?1.:limp); R = rx(a); p = R*(p-pv)+pv; n = R*n; }
    if(L==5.){ pv = vec3(0.,1.42,.05); float a = dead>.5 ? .16+.10*sin(ph*.5+2.) : .03*sin(uT*.02+iA.x*20.); R = rx(a)*rz((dead>.5?.42:.06)*sin(iA.x*31.)); p = R*(p-pv)+pv; n = R*n; }
    if(L<3.||L==5.||L==6.||L==7.){ pv = vec3(0.,.8,0.); R = rx((dead>.5?.16:.02)+iA.w)*rz((dead>.5?.10:.035)*sin(ph)*max(g,.25)); p = R*(p-pv)+pv; n = R*n; }
    p.y += abs(cos(ph))*.035*g; }
`;

export class Crowd {
  mesh: THREE.InstancedMesh; u = { uT: { value: 0 }, uGlow: { value: 1 }, uGlowC: { value: new THREE.Color(PAL.yellow) } };
  private a: THREE.InstancedBufferAttribute;
  private m = new THREE.Matrix4(); private q = new THREE.Quaternion(); private s = new THREE.Vector3(); private p = new THREE.Vector3(); private up = new THREE.Vector3(0, 1, 0);
  constructor(readonly n: number, readonly dead: boolean, kind: number, colors: string[], lite = false) {
    const g = figure(dead, kind, lite), mat = new THREE.MeshStandardMaterial({ color: "#ffffff", vertexColors: true, roughness: 0.72, metalness: 0.02, envMapIntensity: dead ? 0.35 : 0.6 }), u = this.u;
    this.a = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4); g.setAttribute("iA", this.a);
    const D = dead ? "1." : "0.";
    mat.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, u);
      s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>\n${RIG}`)
        .replace("#include <beginnormal_vertex>", `vec3 rP = position, objectNormal = normal; rig(rP, objectNormal, aX.x, ${D}); vTint = aX.y; vGlow = aX.z;`)
        .replace("#include <begin_vertex>", "vec3 transformed = rP;")
        .replace("#include <color_vertex>", "vColor = vec4(1.); vColor.rgb *= color; \n#ifdef USE_INSTANCING_COLOR\n vColor.rgb *= mix(vec3(1.), instanceColor.rgb, aX.y);\n#endif");
      s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vTint; varying float vGlow; uniform float uGlow; uniform vec3 uGlowC;")
        .replace("#include <emissivemap_fragment>", "totalEmissiveRadiance += uGlowC*uGlow*vGlow;");
    };
    mat.customProgramCacheKey = () => `crowd${D}`;
    const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
    depth.onBeforeCompile = (s) => { Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>\n${RIG}`).replace("#include <begin_vertex>", `vec3 rP = position, rN = vec3(0.,1.,0.); rig(rP, rN, aX.x, ${D}); vTint = 0.; vGlow = 0.; vec3 transformed = rP;`); };
    depth.customProgramCacheKey = () => `crowdD${D}`;
    this.mesh = new THREE.InstancedMesh(g, mat, n); this.mesh.customDepthMaterial = depth; this.mesh.frustumCulled = false; this.mesh.castShadow = true; this.mesh.receiveShadow = true;
    const c = new THREE.Color(); for (let i = 0; i < n; i++) { c.set(colors[Math.floor(rnd(i * 7.7 + kind) * colors.length)]); const k = 0.7 + 0.5 * rnd(i * 2.9); this.mesh.setColorAt(i, c.multiplyScalar(k)); this.a.setXYZW(i, rnd(i * 1.9 + kind * 11), 0, 0, 0); }
    this.u.uGlowC.value.set(dead ? PAL.yellow : PAL.sun); this.u.uGlow.value = dead ? 11 : 3;
  }
  put(i: number, x: number, y: number, z: number, yaw: number, gait: number, reach = 0, lean = 0, scale = 1) {
    const k = scale * (0.93 + 0.14 * rnd(i * 4.3 + 2));
    this.m.compose(this.p.set(x, y, z), this.q.setFromAxisAngle(this.up, yaw), this.s.set(k * (0.95 + 0.15 * rnd(i + 0.4)), k, k)); this.mesh.setMatrixAt(i, this.m);
    this.a.setY(i, gait); this.a.setZ(i, reach); this.a.setW(i, lean);
  }
  hide(i: number) { this.m.makeScale(0, 0, 0); this.m.setPosition(0, -500, 0); this.mesh.setMatrixAt(i, this.m); }
  done(f: number) { this.u.uT.value = f; this.mesh.instanceMatrix.needsUpdate = true; this.a.needsUpdate = true; }
}
export const DEAD_COATS = ["#1A1268", "#260A5C", "#0E2670", "#3A0C66", "#0A1C54", "#44105C"];
export const LIVE_COATS = [PAL.sun, PAL.blue, PAL.pink, PAL.orange, PAL.violet, "#E8ECFF", PAL.azure];
