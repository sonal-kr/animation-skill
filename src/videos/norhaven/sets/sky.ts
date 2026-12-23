/** Sky, sea and weather moods of Norhaven. One Mood = one time and weather; two moods can be mixed. */
import * as THREE from "three";
import { col, GLSL_NOISE, mesh, type V3 } from "../three/kit";

export interface Mood { /** towards the sun or moon */ dir: V3; sun: number; sunC: string; top: string; mid: string; hor: string; /** glow round the sun, and the disc */ glow: string; glowK: number; disc: number; stars: number; cloud: number; cloudC: string; /** open-sky light and bounce */ amb: string; ambK: number; bnc: string; bncK: number; fog: number; /** windows and street lamps */ win: number; lamp: number; exp: number; sky: number }
const M = (o: Partial<Mood>): Mood => ({ dir: [-0.5, 0.62, 0.6], sun: 3.2, sunC: "#FFE3B0", top: "#0A5CE0", mid: "#2F9BFF", hor: "#CFEBFF", glow: "#FFE9B8", glowK: 1, disc: 1, stars: 0, cloud: 0.8, cloudC: "#FFFFFF", amb: "#D2DFF2", ambK: 0.95, bnc: "#FFE2B4", bncK: 0.8, fog: 0.00036, win: 0.85, lamp: 0, exp: 1, sky: 1, ...o });
export const MOOD = {
  /** days 1 to 20: clear summer gold */
  dawn: M({ dir: [0.72, 0.20, 0.62], sun: 3.4, sunC: "#FFB36A", top: "#0A46C8", mid: "#3C9BFF", hor: "#FFC9A0", glow: "#FFC23A", glowK: 1.7, cloudC: "#FFC2DC", amb: "#CBD5E8", ambK: 0.74, bnc: "#FFD2A8", bncK: 0.75, fog: 0.0006, win: 1.3 }),
  summer: M({}),
  dusk: M({ dir: [-0.80, 0.16, 0.55], sun: 2.9, sunC: "#FF9A5C", top: "#0A3AB0", mid: "#3A86FF", hor: "#FFB27E", glow: "#FFAA3A", glowK: 1.7, cloudC: "#FF9CC6", amb: "#A6B4E4", ambK: 0.60, bnc: "#FFB48E", bncK: 0.62, fog: 0.001, win: 1.8 }),
  night: M({ dir: [-0.42, 0.58, 0.70], sun: 0.62, sunC: "#8FC0FF", top: "#010830", mid: "#031A72", hor: "#0A4CB4", glow: "#9FD4FF", glowK: 0.5, disc: 1, stars: 1, cloud: 0.45, cloudC: "#2A56B8", amb: "#2E62D8", ambK: 0.34, bnc: "#3F7BEE", bncK: 0.20, fog: 0.0009, win: 2.3, sky: 0.8 }),
  /** days 21 to 45: hot haze */
  heat: M({ dir: [-0.35, 0.72, 0.60], sun: 3.7, sunC: "#FFD890", top: "#1373E8", mid: "#6CBcff", hor: "#FFE6B8", glow: "#FFDF90", glowK: 1.6, cloud: 0.4, cloudC: "#FFF3D8", amb: "#D8E2F0", ambK: 1.05, bnc: "#FFD79A", bncK: 0.95, fog: 0.0010 }),
  heatDawn: M({ dir: [0.70, 0.24, 0.67], sun: 3.5, sunC: "#FFA657", top: "#1257D0", mid: "#67A6FF", hor: "#FFD08C", glow: "#FFB02E", glowK: 2.1, cloud: 0.4, cloudC: "#FFD0A0", amb: "#D0D9E8", ambK: 0.78, bnc: "#FFCC98", bncK: 0.85, fog: 0.0010, win: 1.2 }),
  /** days 46 to 62: storm */
  storm: M({ dir: [-0.30, 0.72, -0.62], sun: 0.9, sunC: "#B8DAFF", top: "#06123A", mid: "#0E2A68", hor: "#2F6A9E", glow: "#7FB8E8", glowK: 0.35, disc: 0, cloud: 1.6, cloudC: "#2C527E", amb: "#7FA4CE", ambK: 0.52, bnc: "#7C9CC4", bncK: 0.24, fog: 0.0040, win: 2.2, sky: 0.9 }),
  /** days 63 to 75, and every clear cold morning */
  cold: M({ dir: [0.52, 0.42, 0.74], sun: 3.1, sunC: "#FFF0D6", top: "#0848D0", mid: "#3FA8FF", hor: "#D8F0FF", glow: "#FFF3D8", glowK: 0.9, cloud: 0.35, amb: "#D4E0F0", ambK: 0.92, bnc: "#F4E8DC", bncK: 0.72, fog: 0.0004 }),
  frostDusk: M({ dir: [-0.86, 0.12, 0.48], sun: 2.6, sunC: "#FFA078", top: "#0A2C98", mid: "#3F82F4", hor: "#FFC290", glow: "#FFB45A", glowK: 1.7, cloud: 0.5, cloudC: "#FFA6CC", amb: "#A8B6E6", ambK: 0.60, bnc: "#FFBE9E", bncK: 0.55, win: 1.9 }),
  snow: M({ dir: [0.2, 0.8, 0.5], sun: 0.5, sunC: "#DCEBFF", top: "#6E9CDC", mid: "#9CC2F0", hor: "#DCECFF", glow: "#FFFFFF", glowK: 0.1, disc: 0, cloud: 1.2, cloudC: "#D8E8FF", amb: "#B4D2FF", ambK: 1.0, bnc: "#C8DCFF", bncK: 0.5, fog: 0.0065, win: 1.4 }),
  /** day 100 */
  gold: M({ dir: [0.66, 0.17, 0.73], sun: 3.9, sunC: "#FFB04E", top: "#0C48C8", mid: "#54A2FF", hor: "#FFDF9A", glow: "#FFC233", glowK: 2.4, cloud: 0.7, cloudC: "#FFCF8E", amb: "#D2DAE8", ambK: 0.80, bnc: "#FFC488", bncK: 0.9, fog: 0.0006, win: 1.1 }),
  blue: M({ dir: [-0.86, 0.05, 0.50], sun: 0.7, sunC: "#7FA8FF", top: "#020E4C", mid: "#0A34B0", hor: "#5E86FF", glow: "#FF9CC0", glowK: 0.6, disc: 0, stars: 0.6, cloud: 0.5, cloudC: "#4A62D8", amb: "#3C66E0", ambK: 0.42, bnc: "#4A72EE", bncK: 0.24, win: 2.2, sky: 0.85 }),
  /** the lights are out: only stars and the sea */
  black: M({ dir: [-0.42, 0.40, 0.80], sun: 0.015, sunC: "#7FB0FF", top: "#01051C", mid: "#020B34", hor: "#04185A", glow: "#6FA8FF", glowK: 0.12, disc: 0, stars: 1.2, cloud: 0.35, cloudC: "#0A1E58", amb: "#1C3E9C", ambK: 0.11, bnc: "#1C3E9C", bncK: 0.05, fog: 0.0004, win: 2.3, lamp: 1, sky: 0.55 }),
  mist: M({ dir: [0.70, 0.20, 0.70], sun: 3.6, sunC: "#FFC78C", top: "#2F78F2", mid: "#86BCFF", hor: "#FFDDBE", glow: "#FFD69A", glowK: 1.4, disc: 1, cloud: 0.5, cloudC: "#FFD6DC", amb: "#BBD0F8", ambK: 0.92, bnc: "#FFD2A8", bncK: 0.95, fog: 0.0050, win: 0, lamp: 0.8 }),
} satisfies Record<string, Mood>;
const mixC = (a: string, b: string, k: number) => `#${new THREE.Color(a).lerp(new THREE.Color(b), k).getHexString()}`;
export const mixMood = (a: Mood, b: Mood, k: number): Mood => { if (k <= 0) return a; if (k >= 1) return b; const o = {} as Record<string, unknown>; for (const q of Object.keys(a) as (keyof Mood)[]) { const x = a[q], y = b[q]; o[q] = typeof x === "number" ? x + ((y as number) - x) * k : typeof x === "string" ? mixC(x, y as string, k) : (x as V3).map((v, i) => v + ((y as V3)[i] - v) * k); } return o as unknown as Mood; };

const SKY = `uniform vec3 top, mid, hor, glowC, cloudC, md; uniform float stars, cloud, t, glowK;
  vec3 skyAt(vec3 d, float hi){ float h = max(d.y, 0.); vec3 c = mix(hor, mix(mid, top, smoothstep(.06,.55,h)), smoothstep(-.02,.17,h)); float m = max(0., dot(d, md)); c += glowC*glowK*(pow(m, 220.)*.55 + pow(m, 26.)*.26 + pow(m, 4.)*.13);
    if(cloud > .01){ vec2 q = d.xz/(h+.14)*1.1; vec2 w = q*1.15+vec2(t*.006, t*.002); float n = nN(vec3(w, 2.))*.5 + nN(vec3(w*2.3+7., 5.))*.27; if(hi > .5) n += nN(vec3(w*5.2, 9.))*.14 + nN(vec3(w*11., 3.))*.09; else n += .115; float lo = .70-.24*min(cloud, 1.4), cl = smoothstep(lo, lo+.26, n)*smoothstep(.015,.16,h); vec3 lit = cloudC*(.62+.55*smoothstep(lo+.05,lo+.34,n)) + glowC*glowK*pow(m,5.)*.42; c = mix(c, lit, cl*.86); }
    return c; }`;
export class Sky {
  uni = { top: { value: new THREE.Color() }, mid: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, glowC: { value: new THREE.Color() }, cloudC: { value: new THREE.Color() }, md: { value: new THREE.Vector3(0, 1, 0) }, stars: { value: 0 }, cloud: { value: 1 }, t: { value: 0 }, glowK: { value: 1 }, disc: { value: 1 }, rough: { value: 1 }, flash: { value: 0 }, low: { value: 0 } };
  root = new THREE.Group(); dome: THREE.Mesh; sea: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
  constructor(seaY = -3.2) {
    this.dome = mesh(new THREE.SphereGeometry(4000, 48, 28), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: this.uni, vertexShader: `varying vec3 p; void main(){ p = position; vec4 q = projectionMatrix*viewMatrix*vec4(position*.5+cameraPosition,1.); gl_Position = q.xyww; }`,
      fragmentShader: `${GLSL_NOISE}${SKY} uniform float disc, flash; varying vec3 p; void main(){ vec3 d = normalize(p), c = skyAt(d, 1.); if(stars > .01){ vec3 g = floor(d*210.); float s = hN(g); vec3 o = fract(d*210.)-.5; c += stars*step(.9962, s)*smoothstep(.25,.0,length(o))*vec3(.8,.9,1.)*(.4+1.5*hN(g+3.))*smoothstep(.02,.25,d.y); }
        float a = acos(clamp(dot(d,md),-1.,1.)); c += glowC*disc*smoothstep(.030,.024,a)*3.; c += vec3(.55,.75,1.)*flash*(.35+.8*nN(vec3(d.xz*3.,2.))); gl_FragColor = vec4(c,1.); }` }));
    this.dome.frustumCulled = false; this.dome.castShadow = this.dome.receiveShadow = false; this.dome.renderOrder = 50; this.dome.name = "sky"; this.root.add(this.dome);
    const g = new THREE.PlaneGeometry(5200, 5200, 1, 1); g.rotateX(-Math.PI / 2); this.sea = mesh(g, new THREE.ShaderMaterial({ uniforms: this.uni, fog: false, vertexShader: `varying vec3 w; void main(){ vec4 q = modelMatrix*vec4(position,1.); w = q.xyz; gl_Position = projectionMatrix*viewMatrix*q; }`,
      fragmentShader: `${GLSL_NOISE}${SKY} uniform float rough, flash; varying vec3 w; float hgt(vec2 p){ return nN(vec3(p*.055+vec2(t*.20,t*.05), t*.10))*1.3*rough + nN(vec3(p*.20-vec2(t*.2,t*.31), t*.2))*.55 + nN(vec3(p*.75+vec2(t*.5,0.), t*.4))*.20; }
        void main(){ vec3 v = normalize(w-cameraPosition); float d = length(w.xz-cameraPosition.xz), e = .4+d*.004; float h0 = hgt(w.xz); vec3 n = normalize(vec3(h0-hgt(w.xz+vec2(e,0.)), e*(2.2+d*.016), h0-hgt(w.xz+vec2(0.,e)))); vec3 r = reflect(v,n); r.y = abs(r.y)+.02; float f = .05+.95*pow(1.-max(dot(-v,n),0.),5.); vec3 deep = mix(mid*.30, vec3(0.,.16,.24)*(mid.g+.1), .5); vec3 c = mix(deep + hor*.05*smoothstep(.9,1.6,h0), skyAt(normalize(r), 0.), f*.92);
        c += glowC*glowK*pow(max(dot(normalize(r),md),0.), 160.)*3.2; float foam = smoothstep(.46+1.12*rough,.74+1.16*rough,h0+.22*nN(vec3(w.xz*1.7,t))); c += foam*(hor*.6+cloudC*.2); c = mix(c, hor, smoothstep(700.,2300.,d)); c += flash*.12; gl_FragColor = vec4(c,1.); }` }), [0, seaY, 0]) as unknown as Sky["sea"]; this.sea.castShadow = this.sea.receiveShadow = false; this.root.add(this.sea);
  }
  set(f: number, m: Mood, o: { rough?: number; flash?: number } = {}) { const u = this.uni, k = m.sky * 0.78; u.top.value.copy(col(m.top, k)); u.mid.value.copy(col(m.mid, k)); u.hor.value.copy(col(m.hor, k)); u.glowC.value.copy(col(m.glow)); u.cloudC.value.copy(col(m.cloudC, k)); u.md.value.set(...m.dir).normalize(); u.stars.value = m.stars; u.cloud.value = m.cloud; u.t.value = f / 60; u.glowK.value = m.glowK; u.disc.value = m.disc; u.rough.value = o.rough ?? 1; u.flash.value = o.flash ?? 0; }
}
/** reflections that belong to the mood: the sky itself, a pale ground and a few bright soft boxes for glass and lacquer */
export class Mirrors {
  private made = new Map<string, THREE.Texture>(); private g: THREE.PMREMGenerator;
  constructor(r: THREE.WebGLRenderer) { this.g = new THREE.PMREMGenerator(r); }
  get(key: string, m: Mood) { let t = this.made.get(key); if (!t) { const s = new THREE.Scene(), sky = new Sky(); sky.set(0, m); const u = sky.uni; const dome = new THREE.Mesh(new THREE.SphereGeometry(50, 48, 28), new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: u, vertexShader: `varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`, fragmentShader: `${GLSL_NOISE}${SKY} varying vec3 p; void main(){ vec3 d = normalize(p); vec3 c = skyAt(vec3(d.x,abs(d.y),d.z), 1.); c = mix(c, c*.35+mid*.12, smoothstep(.02,-.12,d.y)); gl_FragColor = vec4(min(c, vec3(9.)),1.); }` })); s.add(dome); t = this.g.fromScene(s, 0.01).texture; this.made.set(key, t); } return t; }
}
