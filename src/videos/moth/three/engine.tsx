/**
 * Film pipeline for Moth. A three.js world driven only by the frame number (seek-safe, chunk-safe).
 * HDR scene (MSAA) → contact shading and lamp haze → camera motion blur → lens blur with real bokeh → bloom and wide halation → neutral film curve with blue shadows and vignette → the film grade (grade.ts) → fine grain.
 */
import React, { useLayoutEffect, useRef, useState } from "react";
import { AbsoluteFill, cancelRender, continueRender, delayRender, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { GRADE_GLSL, gradeAt, gradeUniforms } from "./grade";
import { MIR, PX } from "./kit";

export interface Lens {
  /** focus distance in metres; 0 = everything sharp */ focus: number;
  /** blur strength 0 to 1.5 */ aperture: number;
  bloom: number; exposure: number; fade: number; vignette: number; saturation: number;
  /** contact shading: radius in metres and strength */ ao: number; aoK: number;
  /** shadow tint, linear rgb */ lift: THREE.Color; contrast: number;
  /** haze round lamps, 0 to 1.5 */ haze: number; /** share of the shutter that is open, 0 = no motion blur */ shutter: number;
  /** the passage through a light: how much of the picture it covers (radius, 0 to 1.6), where its middle is (-1 to 1), what is outside it */ wire: Wire | null;
}
export interface Wire { /** radius of the mouth, 1.3 = whole picture */ r: number; x: number; y: number; /** true: the next place shows inside r, the passage outside */ out: boolean; /** metres travelled */ t: number; c: THREE.Color; hot: THREE.Color }
export interface Glow { p: THREE.Vector3; c: THREE.Color; k: number }
export const NG = 24;
export interface World { scene: THREE.Scene; camera: THREE.PerspectiveCamera; lens: Lens; update: (frame: number) => void; /** lamps with haze, camera of the frame before */ glows?: Glow[]; prev?: THREE.Matrix4 | null; /** loads what this frame needs */ prepare: (frame: number) => Promise<void>; /** a level mirror (water, wet floor) for this frame */ mirror?: Mirror | null }
/** Draws the scene upside down below a level plane into a small picture that water and wet ground look up. */
export class Mirror {
  on = false; y = 0; cam = new THREE.PerspectiveCamera(); rt: THREE.WebGLRenderTarget | null = null; hide: THREE.Object3D[] = []; uni = MIR;
  private plane = new THREE.Plane(); private v = new THREE.Vector4(); private q = new THREE.Vector4();
  render(r: THREE.WebGLRenderer, scene: THREE.Scene, main: THREE.PerspectiveCamera, w: number, h: number) {
    this.uni.uMirK.value = this.on ? 1 : 0; this.uni.uMirY.value = this.y; if (!this.on) return; const W = w >> 1, H = h >> 1; if (!this.rt || this.rt.width !== W) { this.rt?.dispose(); this.rt = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 0, generateMipmaps: false }); }
    const c = this.cam, M = new THREE.Matrix4().set(1, 0, 0, 0, 0, -1, 0, 2 * this.y, 0, 0, 1, 0, 0, 0, 0, 1); c.matrixAutoUpdate = false; c.matrixWorldAutoUpdate = false; c.projectionMatrix.copy(main.projectionMatrix);
    // a mirrored view turns triangles inside out; mirroring the picture sideways turns them back
    const flip = new THREE.Matrix4().makeScale(-1, 1, 1); c.matrixWorld.multiplyMatrices(M, main.matrixWorld).multiply(flip); c.matrixWorldInverse.copy(c.matrixWorld).invert(); c.matrix.copy(c.matrixWorld);
    this.plane.set(new THREE.Vector3(0, 1, 0), -this.y + 0.02).applyMatrix4(c.matrixWorldInverse); const p = this.v.set(this.plane.normal.x, this.plane.normal.y, this.plane.normal.z, this.plane.constant), e = c.projectionMatrix.elements, q = this.q; q.set((Math.sign(p.x) + e[8]) / e[0], (Math.sign(p.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]); p.multiplyScalar(2 / p.dot(q)); e[2] = p.x; e[6] = p.y; e[10] = p.z + 1; e[14] = p.w; c.projectionMatrixInverse.copy(c.projectionMatrix).invert();
    this.uni.uMirR.value.set(1 / w, 1 / h);
    const was = this.hide.map((o) => o.visible); this.hide.forEach((o) => (o.visible = false)); this.uni.uMirK.value = 0; r.setRenderTarget(this.rt); r.clear(); r.render(scene, c); this.hide.forEach((o, i) => (o.visible = was[i])); this.uni.uMir.value = this.rt.texture; this.uni.uMirK.value = 1;
  }
}

const VERT = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`;
const quad = new THREE.PlaneGeometry(2, 2);
const U = (o: Record<string, unknown>) => Object.fromEntries(Object.entries(o).map(([k, value]) => [k, { value }]));
const pass = (frag: string, u: Record<string, unknown>) => new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: frag, uniforms: U(u), depthTest: false, depthWrite: false, toneMapped: false });
const DEPTH = `uniform sampler2D tDepth; uniform float near, far, focus, aperture;
  float linZ(vec2 uv){ float d = texture2D(tDepth, uv).x; return near*far/(far - d*(far-near)); }
  float coc(vec2 uv){ float z = linZ(uv); return focus <= 0. ? 0. : clamp(abs(z-focus)/max(z,.001)*aperture, 0., 1.); }`;

export class Film {
  private scene: THREE.WebGLRenderTarget; private blur: THREE.WebGLRenderTarget; private mBlur; private dof: THREE.WebGLRenderTarget; private ao: THREE.WebGLRenderTarget; private mips: THREE.WebGLRenderTarget[] = []; private ups: THREE.WebGLRenderTarget[] = [];
  private mesh = new THREE.Mesh(quad); private qs = new THREE.Scene(); private qc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private mDof; private mAo; private mDown; private mUp; private mOut;
  private up: number;
  constructor(private r: THREE.WebGLRenderer, w: number, h: number) { const e = (this.up = Math.max(0, Math.round(Math.log2(h / 1080))));
    const o = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false } as const;
    this.scene = new THREE.WebGLRenderTarget(w, h, { ...o, depthBuffer: true, samples: 4 }); this.scene.depthTexture = new THREE.DepthTexture(w, h, THREE.UnsignedIntType);
    this.dof = new THREE.WebGLRenderTarget(w >> 1, h >> 1, o); this.ao = new THREE.WebGLRenderTarget(w >> 1, h >> 1, o); this.blur = new THREE.WebGLRenderTarget(w, h, o);
    for (let i = 1; i <= 6; i++) for (const a of [this.mips, this.ups]) a.push(new THREE.WebGLRenderTarget(Math.max(2, w >> (i + e)), Math.max(2, h >> (i + e)), o));
    this.mesh.frustumCulled = false; this.qs.add(this.mesh);
    this.mDof = pass(`varying vec2 vUv; uniform sampler2D tMap; uniform vec2 texel; ${DEPTH}
      vec3 lim(vec3 c){ if(!(c.r >= 0. && c.g >= 0. && c.b >= 0.)) return vec3(0.); float m = max(c.r, max(c.g, c.b)); return c*min(1., 9./max(m, 1e-4)); }
      void main(){ float c0 = coc(vUv), z0 = linZ(vUv); vec3 sum = lim(texture2D(tMap, vUv).rgb); float w = 1.;
        for(int i=1;i<=56;i++){ float fi = float(i), r = sqrt(fi/56.), a = fi*2.39996323; vec2 uv = vUv + vec2(cos(a), sin(a))*r*25.*texel;
          float c = coc(uv), z = linZ(uv), reach = z < z0 ? c : min(c, c0), k = smoothstep(r-.10, r+.05, reach+.02); vec3 s = lim(texture2D(tMap, uv).rgb);
          k *= 1. + .35*smoothstep(.6, 3., max(s.r, max(s.g, s.b)))*r; sum += s*k; w += k; }
        gl_FragColor = vec4(sum/w, 1.); }`, { tMap: null, tDepth: null, texel: new THREE.Vector2(), near: 0.1, far: 1000, focus: 0, aperture: 0 });
    this.mAo = pass(`varying vec2 vUv; uniform sampler2D tDepth; uniform float near, far, radius, haze; uniform vec2 tanHalf, px; uniform mat4 camW; uniform vec3 eye; uniform vec4 gP[${NG}]; uniform vec3 gC[${NG}]; uniform int gN;
      float linZ(vec2 uv){ float d = texture2D(tDepth, uv).x; return near*far/(far - d*(far-near)); }
      vec3 pos(vec2 uv){ vec2 g = (floor(uv/px-.25)+.5)*px; float z = linZ(g); return vec3((g*2.-1.)*tanHalf*z, -z); }
      void main(){ vec3 p = pos(vUv); vec3 hz = vec3(0.);
        if(haze > 0.){ vec3 rd = (camW*vec4(p,0.)).xyz; float T = min(length(rd), 900.); rd = normalize(rd); for(int i=0;i<${NG};i++){ if(i >= gN) break; vec3 q = eye-gP[i].xyz; float b = dot(q, rd), h2 = max(dot(q,q)-b*b, .0025), h = sqrt(h2); float v = (atan((T+b)/h)-atan(b/h))/h; hz += gC[i]*gP[i].w*v; } hz *= haze*.012; }
        if(-p.z > radius*420.){ gl_FragColor = vec4(hz, 1.); return; }
        vec3 l = p-pos(vUv-vec2(px.x,0.)), r = pos(vUv+vec2(px.x,0.))-p, b = p-pos(vUv-vec2(0.,px.y)), t = pos(vUv+vec2(0.,px.y))-p;
        vec3 n = normalize(cross(abs(l.z)<abs(r.z)?l:r, abs(b.z)<abs(t.z)?b:t)); vec2 tl = mod(floor(gl_FragCoord.xy), 4.); float ti = mod(tl.x*5.+tl.y*7.+floor(tl.y*.5)*2., 16.), ang = ti/16.*6.2831;
        float occ = 0., oc2 = 0.;
        for(int i=0;i<20;i++){ bool wide = i >= 11; float R = wide ? radius*4.2 : radius, rr = min(R/(-p.z)/tanHalf.y*.5, .20), fi = wide ? (float(i-11)+.5)/9. : (float(i)+.5)/11., a = ang + float(i)*2.39996; vec2 o = vec2(cos(a)*tanHalf.y/tanHalf.x, sin(a))*rr*fi; vec3 v = pos(vUv+o)-p; float d = length(v), q = max(dot(n, v/max(d,1e-4))-.10, 0.)*smoothstep(R*1.4, R*.3, d); if(wide) oc2 += q; else occ += q; }
        gl_FragColor = vec4(hz, clamp(1.-occ/11.*2.5, 0., 1.)*clamp(1.-oc2/9.*1.7, .25, 1.)); }`, { tDepth: null, near: 0.1, far: 1000, radius: 1, haze: 0, tanHalf: new THREE.Vector2(), px: new THREE.Vector2(1 / w, 1 / h), camW: new THREE.Matrix4(), eye: new THREE.Vector3(), gP: Array.from({ length: NG }, () => new THREE.Vector4()), gC: Array.from({ length: NG }, () => new THREE.Vector3()), gN: 0 });
    this.mBlur = pass(`varying vec2 vUv; uniform sampler2D tMap, tDepth; uniform float near, far, k, hs; uniform vec2 tanHalf, res; uniform mat4 M;
      float linZ(vec2 uv){ float d = texture2D(tDepth, uv).x; return near*far/(far - d*(far-near)); }
      vec3 lim(vec3 c){ if(!(c.r >= 0. && c.g >= 0. && c.b >= 0.)) return vec3(0.); return min(c, vec3(24.)); }
      void main(){ float z = linZ(vUv); vec4 q = M*vec4((vUv*2.-1.)*tanHalf*z, -z, 1.); vec2 v = q.w > .001 ? (vUv-(q.xy/q.w*.5+.5))*k : vec2(0.); float px = length(v*res); vec3 c = lim(texture2D(tMap, vUv).rgb); if(px < 1.2){ gl_FragColor = vec4(c,1.); return; } v *= min(1., .16*res.y/px); float j = fract(52.9829189*fract(dot(gl_FragCoord.xy, vec2(.06711056,.00583715)))+hs)-.5; vec3 s = vec3(0.); float w = 0.; for(int i=0;i<16;i++){ float t = (float(i)+.5+j)/16.-.5; vec2 u = vUv+v*t; if(u.x < 0. || u.x > 1. || u.y < 0. || u.y > 1.) continue; s += lim(texture2D(tMap, u).rgb); w += 1.; } gl_FragColor = vec4(w > 0. ? s/w : c, 1.); }`, { tMap: null, tDepth: null, near: 0.1, far: 1000, k: 0, hs: 0, tanHalf: new THREE.Vector2(), res: new THREE.Vector2(w, h), M: new THREE.Matrix4() });
    this.mDown = pass(`varying vec2 vUv; uniform sampler2D tMap; uniform vec2 texel; uniform float first;
      vec3 s(vec2 o){ return min(texture2D(tMap, vUv+o*texel).rgb, vec3(20.)); }
      void main(){ vec3 c = s(vec2(0.))*.25 + (s(vec2(1.,1.))+s(vec2(-1.,1.))+s(vec2(1.,-1.))+s(vec2(-1.,-1.)))*.125 + (s(vec2(2.,0.))+s(vec2(-2.,0.))+s(vec2(0.,2.))+s(vec2(0.,-2.)))*.0625;
        c = (c.r>=0. && c.g>=0. && c.b>=0.) ? c : vec3(0.); if(first>.5){ float m = max(c.r, max(c.g, c.b)); c *= smoothstep(.75, 1.9, m); } gl_FragColor = vec4(c, 1.); }`, { tMap: null, texel: new THREE.Vector2(), first: 0 });
    this.mUp = pass(`varying vec2 vUv; uniform sampler2D tMap, tAdd; uniform vec2 texel; vec3 s(vec2 o){ return texture2D(tMap, vUv+o*texel).rgb; }
      void main(){ vec3 c = s(vec2(0.))*.25 + (s(vec2(1.,0.))+s(vec2(-1.,0.))+s(vec2(0.,1.))+s(vec2(0.,-1.)))*.125 + (s(vec2(1.,1.))+s(vec2(-1.,1.))+s(vec2(1.,-1.))+s(vec2(-1.,-1.)))*.0625; gl_FragColor = vec4(texture2D(tAdd, vUv).rgb + c*.95, 1.); }`, { tMap: null, tAdd: null, texel: new THREE.Vector2() });
    this.mOut = pass(`varying vec2 vUv; uniform sampler2D tMap, tDof, tBloom, tAo, tWide; uniform float aoK, bloom, exposure, fade, vig, time, sat, con; uniform vec4 wA; uniform vec2 wB; uniform vec3 wC, wH; uniform vec2 aoTexel, res; uniform vec3 lift; ${DEPTH} ${GRADE_GLSL}
      float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
      vec3 tone(vec3 c){ float x = min(c.r, min(c.g, c.b)), o = x < .08 ? x-6.25*x*x : .04; c -= o; float p = max(c.r, max(c.g, c.b)); if(p < .74) return c; float d = 1.-.74, np = 1.-d*d/(p+d-.74); c *= np/p; float g = 1.-1./(.13*(p-np)+1.); return mix(c, vec3(np), g); }
      vec3 ok(vec3 c){ return (c.r >= 0. && c.g >= 0. && c.b >= 0.) ? min(c, vec3(60.)) : vec3(.02); }
      vec3 toS(vec3 c){ return mix(12.92*c, 1.055*pow(max(c, vec3(1e-5)), vec3(1./2.4))-.055, step(.0031308, c)); }
      float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
      /** inside the wire: fibres of light rushing past */
      vec3 fibres(vec2 p, out float r){ vec2 q = p-wA.yz; r = length(q); float a = atan(q.y, q.x)/6.2831853+.5, d = .34/max(r,.012), z = d+wB.x; float tw = a+.05*sin(z*.35)+.02*z*.2; vec3 c = wC*.035; float m = 0.; for(int k=0;k<3;k++){ float n = k == 0 ? 34. : k == 1 ? 71. : 19., s = floor(fract(tw+float(k)*.13)*n), f = abs(fract(fract(tw+float(k)*.13)*n)-.5)*2., h = hash(vec2(s, float(k)*7.)); float core = smoothstep(.62, .0, f)*(.25+.75*h); float run = vn(vec2(s*3.1, z*(k == 1 ? .9 : .45)*(1.+h)+h*40.)); run = smoothstep(.42,.95,run); m += core*(.10+run*1.5)*(k == 2 ? .7 : 1.); }
        c += mix(wC, wH, clamp(m*.55,0.,1.))*m*(.35+1.1*exp(-r*1.4)); float seam = smoothstep(.10,.0,abs(fract(z*.22)-.5)); c *= 1.-.45*seam; c += wH*exp(-r*7.)*1.5; return c; }
      void main(){ vec2 q = vUv-.5; float c = coc(vUv); vec2 ca = q*dot(q,q)*.0045;
        vec3 sh = vec3(texture2D(tMap, vUv+ca).r, texture2D(tMap, vUv).g, texture2D(tMap, vUv-ca).b), col = mix(ok(sh), texture2D(tDof, vUv).rgb, smoothstep(.03, .2, c));
        vec4 as = vec4(0.); for(int i=0;i<4;i++) for(int j=0;j<4;j++) as += texture2D(tAo, vUv+(vec2(float(i), float(j))-1.5)*aoTexel); as /= 16.; float ao = as.a;
        float l0 = dot(col, vec3(.3,.55,.15)); col *= mix(vec3(1.), mix(vec3(.05,.07,.16), vec3(1.), ao), aoK*(1.-smoothstep(.6, 1.6, l0)));
        col += as.rgb; col += texture2D(tBloom, vUv).rgb*bloom; vec3 wd = texture2D(tWide, vUv).rgb; col += wd*vec3(1.05,.9,.95)*bloom*.22;
        col *= exposure; float l = dot(col, vec3(.3,.55,.15)); col = max(mix(vec3(l), col, sat), vec3(0.)); col += lift*(1.-smoothstep(0., .3, l));
        float v = 1.-vig*smoothstep(.25, .95, length(q*vec2(1.25,1.1))*1.25); col *= mix(vec3(.06,.09,.2), vec3(1.), v);
        if(wA.w > .5){ vec2 p = (vUv*2.-1.)*vec2(res.x/res.y, 1.); float r; vec3 f = fibres(p, r); float e = .05+.10*wA.x, wob = .05*wA.x*sin(atan(p.y-wA.z, p.x-wA.y)*5.+wB.x*2.); float k = wB.y > .5 ? smoothstep(wA.x-e, wA.x+e*.4, r+wob) : smoothstep(wA.x+e*.4, wA.x-e, r+wob); float rim = exp(-pow((r+wob-wA.x)/(e*.9+.02), 2.))*step(.02,wA.x); col = mix(col, f, k) + mix(wC,wH,.5)*rim*.75*smoothstep(1.7,1.0,wA.x); }
        col = toS(tone(col)); col = mix(col, col*col*(3.-2.*col), con); col = grade(col); col += (hash(vUv*res+time)-.5)*.018; gl_FragColor = vec4(mix(col, vec3(.004,.008,.022), fade), 1.); }`,
      { tMap: null, tDof: null, tBloom: null, tAo: null, tWide: null, aoK: 1, aoTexel: new THREE.Vector2(), tDepth: null, near: 0.1, far: 1000, focus: 0, aperture: 0, bloom: 1, exposure: 1, fade: 0, vig: 0.6, time: 0, sat: 1, con: 0.2, lift: new THREE.Color(0, 0, 0), wA: new THREE.Vector4(), wB: new THREE.Vector2(), wC: new THREE.Color(), wH: new THREE.Color(), gA: new THREE.Vector4(), gB: new THREE.Vector4(), gK: 1, res: new THREE.Vector2(w, h) });
  }
  private draw(m: THREE.ShaderMaterial, to: THREE.WebGLRenderTarget | null) { this.mesh.material = m; this.r.setRenderTarget(to); this.r.render(this.qs, this.qc); }
  render(w: World, frame: number) {
    const { r, scene } = this, { lens, camera } = w; w.mirror?.render(r, w.scene, camera, scene.width, scene.height); r.shadowMap.autoUpdate = !w.mirror?.on; r.setRenderTarget(scene); r.clear(); r.render(w.scene, camera); r.shadowMap.autoUpdate = true;
    const th0 = Math.tan((camera.fov * Math.PI) / 360); let pic = scene.texture;
    if (w.prev && lens.shutter > 0) { const u = this.mBlur.uniforms; u.tMap.value = scene.texture; u.tDepth.value = scene.depthTexture; u.near.value = camera.near; u.far.value = camera.far; u.k.value = lens.shutter; u.hs.value = (frame * 0.618) % 1; u.tanHalf.value.set(th0 * camera.aspect, th0); u.M.value.multiplyMatrices(w.prev, camera.matrixWorld); this.draw(this.mBlur, this.blur); pic = this.blur.texture; }
    for (const m of [this.mDof, this.mOut]) { const u = m.uniforms; u.tMap.value = pic; u.tDepth.value = scene.depthTexture; u.near.value = camera.near; u.far.value = camera.far; u.focus.value = lens.focus; u.aperture.value = lens.aperture; }
    const A = this.mAo.uniforms, th = Math.tan((camera.fov * Math.PI) / 360); A.tDepth.value = scene.depthTexture; A.near.value = camera.near; A.far.value = camera.far; A.radius.value = Math.max(0.01, lens.ao); A.tanHalf.value.set(th * camera.aspect, th); A.camW.value.copy(camera.matrixWorld); A.eye.value.setFromMatrixPosition(camera.matrixWorld); const G = w.glows ?? []; A.haze.value = lens.haze; A.gN.value = Math.min(NG, G.length); G.slice(0, NG).forEach((g, i) => { A.gP.value[i].set(g.p.x, g.p.y, g.p.z, g.k); A.gC.value[i].set(g.c.r, g.c.g, g.c.b); }); this.draw(this.mAo, this.ao);
    if (lens.focus > 0) { this.mDof.uniforms.texel.value.set(1 / scene.width, 1 / scene.height).multiplyScalar(scene.height / 1080); this.draw(this.mDof, this.dof); }
    let src: THREE.Texture = pic, sw = scene.width, sh = scene.height;
    this.mips.forEach((m, i) => { const u = this.mDown.uniforms; u.tMap.value = src; u.texel.value.set(1 / sw, 1 / sh).multiplyScalar(i ? 1 : 1 << this.up); u.first.value = i ? 0 : 1; this.draw(this.mDown, m); src = m.texture; sw = m.width; sh = m.height; });
    for (let i = this.mips.length - 2; i >= 0; i--) { const from = i === this.mips.length - 2 ? this.mips[i + 1] : this.ups[i + 1], u = this.mUp.uniforms; u.tMap.value = from.texture; u.tAdd.value = this.mips[i].texture; u.texel.value.set(1 / from.width, 1 / from.height); this.draw(this.mUp, this.ups[i]); }
    const u = this.mOut.uniforms; u.tDof.value = lens.focus > 0 ? this.dof.texture : pic; { const W = lens.wire; u.wA.value.set(W?.r ?? 0, (W?.x ?? 0) * camera.aspect, W?.y ?? 0, W ? 1 : 0); u.wB.value.set(W?.t ?? 0, W?.out ? 1 : 0); if (W) { u.wC.value.copy(W.c); u.wH.value.copy(W.hot); } } u.tBloom.value = this.ups[0].texture; u.tWide.value = this.ups[3].texture; u.tAo.value = this.ao.texture; u.aoK.value = lens.ao > 0 ? lens.aoK : 0; u.aoTexel.value.set(1 / this.ao.width, 1 / this.ao.height);
    u.bloom.value = lens.bloom * 0.2; u.exposure.value = lens.exposure; u.fade.value = lens.fade; u.vig.value = lens.vignette; u.sat.value = lens.saturation; u.con.value = lens.contrast; u.lift.value.copy(lens.lift); u.time.value = (frame % 97) * 0.137; { const [a, b, k] = gradeUniforms(gradeAt(frame)); u.gA.value.fromArray(a); u.gB.value.fromArray(b); u.gK.value = k; } this.draw(this.mOut, null);
  }
}

export const setupRenderer = (r: THREE.WebGLRenderer) => { r.setPixelRatio(1); r.toneMapping = THREE.NoToneMapping; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.localClippingEnabled = true; };

export const ThreeFilm: React.FC<{ create: (r: THREE.WebGLRenderer) => Promise<World> }> = ({ create }) => {
  const frame = useCurrentFrame(), { width, height } = useVideoConfig(), ref = useRef<HTMLCanvasElement>(null), st = useRef<{ film: Film; world: World } | null>(null), busy = useRef<Promise<void>>(Promise.resolve());
  const [ready, setReady] = useState(false), [handle] = useState(() => delayRender("Loading the 3D world", { timeoutInMilliseconds: 560000 }));
  useLayoutEffect(() => {
    let alive = true; const dpr = Math.min(2, Math.max(0.5, window.devicePixelRatio || 1)), W = Math.round(width * dpr), H = Math.round(height * dpr); PX.k = H / 1080;
    const r = new THREE.WebGLRenderer({ canvas: ref.current!, antialias: false, preserveDrawingBuffer: true, powerPreference: "high-performance" }); setupRenderer(r); r.setSize(W, H, false);
    create(r).then((world) => { if (!alive) return; world.camera.aspect = width / height; st.current = { film: new Film(r, W, H), world }; setReady(true); continueRender(handle); }).catch((e) => cancelRender(e));
    return () => { alive = false; };
  }, []);
  useLayoutEffect(() => {
    if (!ready || !st.current) return; const { film, world } = st.current, h = delayRender("frame " + frame, { timeoutInMilliseconds: 560000 });
    busy.current = busy.current.then(() => world.prepare(frame)).then(() => { world.update(frame); world.camera.updateProjectionMatrix(); world.camera.updateMatrixWorld(true); film.render(world, frame); continueRender(h); }).catch((e) => { cancelRender(e); });
  }, [frame, ready]);
  return <AbsoluteFill><canvas ref={ref} style={{ width: "100%", height: "100%", display: "block" }} /></AbsoluteFill>;
};
