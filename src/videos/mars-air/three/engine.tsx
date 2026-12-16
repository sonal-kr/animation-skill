/**
 * One real-time 3D stage for the whole part: a three.js world driven ONLY by the frame number (seek-safe, chunk-safe),
 * with a small film pipeline: HDR scene (MSAA) → depth of field → bloom → grade / vignette / grain.
 */
import React, { useLayoutEffect, useRef, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";

export interface Lens {
  /** focus distance in world units; 0 = everything sharp */
  focus: number;
  /** blur strength (0–1.5) */
  aperture: number;
  bloom: number;
  exposure: number;
  /** 0–1 white/colour flash and 0–1 fade to ink */
  fade?: number;
  vignette?: number;
  /** grade: tint added to shadows (linear rgb) */
  lift?: THREE.Color;
  saturation?: number;
}
export interface World {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  lens: Lens;
  update: (frame: number) => void;
}

const VERT = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`;
const quad = new THREE.PlaneGeometry(2, 2);
const pass = (frag: string, uniforms: Record<string, THREE.IUniform>) =>
  new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: frag, uniforms, depthTest: false, depthWrite: false, toneMapped: false });

class Film {
  scene: THREE.WebGLRenderTarget;
  dof: THREE.WebGLRenderTarget;
  mips: THREE.WebGLRenderTarget[] = [];
  ups: THREE.WebGLRenderTarget[] = [];
  mesh: THREE.Mesh;
  qScene = new THREE.Scene();
  qCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  mDof: THREE.ShaderMaterial;
  mDown: THREE.ShaderMaterial;
  mUp: THREE.ShaderMaterial;
  mOut: THREE.ShaderMaterial;
  constructor(private r: THREE.WebGLRenderer, w: number, h: number) {
    const o = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false } as const;
    this.scene = new THREE.WebGLRenderTarget(w, h, { ...o, depthBuffer: true, samples: 4 });
    this.scene.depthTexture = new THREE.DepthTexture(w, h, THREE.UnsignedIntType);
    this.dof = new THREE.WebGLRenderTarget(w >> 1, h >> 1, o);
    for (let i = 1; i <= 6; i++) {
      this.mips.push(new THREE.WebGLRenderTarget(Math.max(2, w >> i), Math.max(2, h >> i), o));
      this.ups.push(new THREE.WebGLRenderTarget(Math.max(2, w >> i), Math.max(2, h >> i), o));
    }
    this.mesh = new THREE.Mesh(quad);
    this.mesh.frustumCulled = false;
    this.qScene.add(this.mesh);
    const depthFn = `uniform sampler2D tDepth; uniform float near, far, focus, aperture;
      float linZ(vec2 uv){ float d = texture2D(tDepth, uv).x; return near*far/(far - d*(far-near)); }
      float coc(vec2 uv){ float z = linZ(uv); return focus <= 0. ? 0. : clamp(abs(z-focus)/max(z,.001)*aperture, 0., 1.); }`;
    this.mDof = pass(
      `varying vec2 vUv; uniform sampler2D tMap; uniform vec2 texel; ${depthFn}
       void main(){ float c0 = coc(vUv); float z0 = linZ(vUv); vec3 sum = min(texture2D(tMap, vUv).rgb, vec3(14.)); float w = 1.;
         for(int i=1;i<=28;i++){ float fi=float(i); float r = sqrt(fi/28.); float a = fi*2.39996323; vec2 o = vec2(cos(a),sin(a))*r*26.*texel; vec2 uv = vUv+o;
           float c = coc(uv); float z = linZ(uv); float reach = z < z0 ? c : min(c, c0); float k = smoothstep(r-.12, r+.06, reach+.02);
           sum += min(texture2D(tMap, uv).rgb, vec3(14.))*k; w += k; }
         gl_FragColor = vec4(sum/w, 1.); }`,
      { tMap: { value: null }, tDepth: { value: null }, texel: { value: new THREE.Vector2() }, near: { value: 0.1 }, far: { value: 1000 }, focus: { value: 0 }, aperture: { value: 0 } },
    );
    this.mDown = pass(
      `varying vec2 vUv; uniform sampler2D tMap; uniform vec2 texel; uniform float first;
       vec3 s(vec2 o){ return min(texture2D(tMap, vUv+o*texel).rgb, vec3(24.)); }
       void main(){ vec3 c = s(vec2(0.))*.25 + (s(vec2(1.,1.))+s(vec2(-1.,1.))+s(vec2(1.,-1.))+s(vec2(-1.,-1.)))*.125 + (s(vec2(2.,0.))+s(vec2(-2.,0.))+s(vec2(0.,2.))+s(vec2(0.,-2.)))*.0625;
         if(first>.5){ float m = max(c.r,max(c.g,c.b)); c *= smoothstep(.85, 1.6, m); }
         gl_FragColor = vec4(c,1.); }`,
      { tMap: { value: null }, texel: { value: new THREE.Vector2() }, first: { value: 0 } },
    );
    this.mUp = pass(
      `varying vec2 vUv; uniform sampler2D tMap, tAdd; uniform vec2 texel; uniform float k;
       vec3 s(vec2 o){ return texture2D(tMap, vUv+o*texel).rgb; }
       void main(){ vec3 c = s(vec2(0.))*.25 + (s(vec2(1.,0.))+s(vec2(-1.,0.))+s(vec2(0.,1.))+s(vec2(0.,-1.)))*.125 + (s(vec2(1.,1.))+s(vec2(-1.,1.))+s(vec2(1.,-1.))+s(vec2(-1.,-1.)))*.0625;
         gl_FragColor = vec4(texture2D(tAdd, vUv).rgb + c*k, 1.); }`,
      { tMap: { value: null }, tAdd: { value: null }, texel: { value: new THREE.Vector2() }, k: { value: 1 } },
    );
    this.mOut = pass(
      `varying vec2 vUv; uniform sampler2D tMap, tDof, tBloom; uniform float bloom, exposure, fade, vig, time, sat; uniform vec3 lift; uniform vec2 res; ${depthFn}
       float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
       vec3 shoulder(vec3 x){ vec3 a = min(x, vec3(.72)); vec3 b = max(x-.72, vec3(0.)); return a + .28*(1.-exp(-b/.28)); }
       vec3 toS(vec3 c){ return mix(12.92*c, 1.055*pow(max(c,vec3(1e-5)), vec3(1./2.4))-.055, step(.0031308, c)); }
       void main(){ vec2 q = vUv-.5; float c = coc(vUv);
         vec2 ca = q*dot(q,q)*.006;
         vec3 sh = vec3(texture2D(tMap, vUv+ca).r, texture2D(tMap, vUv).g, texture2D(tMap, vUv-ca).b);
         vec3 bl = texture2D(tDof, vUv).rgb;
         vec3 col = mix(sh, bl, smoothstep(.04,.22,c));
         col += texture2D(tBloom, vUv).rgb*bloom;
         col *= exposure; float l = dot(col, vec3(.3,.55,.15));
         col = max(mix(vec3(l), col, sat), vec3(0.));
         col += lift*(1.-smoothstep(0.,.35,l));
         float v = 1.-vig*smoothstep(.25,.95,length(q*vec2(1.25,1.1))*1.25); col *= mix(vec3(.18,.05,.32), vec3(1.), v);
         col = toS(shoulder(col));
         col += (hash(vUv*res+time)-.5)*.022;
         gl_FragColor = vec4(mix(col, vec3(.028,.0,.09), fade), 1.); }`,
      { tMap: { value: null }, tDof: { value: null }, tBloom: { value: null }, tDepth: { value: null }, near: { value: 0.1 }, far: { value: 1000 }, focus: { value: 0 }, aperture: { value: 0 }, bloom: { value: 1 }, exposure: { value: 1 }, fade: { value: 0 }, vig: { value: 0.6 }, time: { value: 0 }, sat: { value: 1 }, lift: { value: new THREE.Color(0, 0, 0) }, res: { value: new THREE.Vector2(w, h) } },
    );
  }
  private draw(m: THREE.ShaderMaterial, to: THREE.WebGLRenderTarget | null) {
    this.mesh.material = m;
    this.r.setRenderTarget(to);
    this.r.render(this.qScene, this.qCam);
  }
  render(w: World, frame: number) {
    const { r } = this;
    const { lens, camera } = w;
    r.setRenderTarget(this.scene);
    r.clear();
    r.render(w.scene, camera);
    for (const m of [this.mDof, this.mOut]) {
      m.uniforms.tMap.value = this.scene.texture;
      m.uniforms.tDepth.value = this.scene.depthTexture;
      m.uniforms.near.value = camera.near;
      m.uniforms.far.value = camera.far;
      m.uniforms.focus.value = lens.focus;
      m.uniforms.aperture.value = lens.aperture;
    }
    this.mDof.uniforms.texel.value.set(1 / this.scene.width, 1 / this.scene.height).multiplyScalar(this.scene.height / 1080);
    this.draw(this.mDof, this.dof);
    let src: THREE.Texture = this.scene.texture, sw = this.scene.width, sh = this.scene.height;
    this.mips.forEach((m, i) => {
      this.mDown.uniforms.tMap.value = src;
      this.mDown.uniforms.texel.value.set(1 / sw, 1 / sh);
      this.mDown.uniforms.first.value = i === 0 ? 1 : 0;
      this.draw(this.mDown, m);
      src = m.texture; sw = m.width; sh = m.height;
    });
    for (let i = this.mips.length - 2; i >= 0; i--) {
      const from = i === this.mips.length - 2 ? this.mips[i + 1] : this.ups[i + 1];
      this.mUp.uniforms.tMap.value = from.texture;
      this.mUp.uniforms.tAdd.value = this.mips[i].texture;
      this.mUp.uniforms.texel.value.set(1 / from.width, 1 / from.height);
      this.mUp.uniforms.k.value = 0.95;
      this.draw(this.mUp, this.ups[i]);
    }
    const u = this.mOut.uniforms;
    u.tDof.value = this.dof.texture;
    u.tBloom.value = this.ups[0].texture;
    u.bloom.value = lens.bloom * 0.22;
    u.exposure.value = lens.exposure;
    u.fade.value = lens.fade ?? 0;
    u.vig.value = lens.vignette ?? 0.6;
    u.sat.value = lens.saturation ?? 1.08;
    if (lens.lift) u.lift.value.copy(lens.lift);
    u.time.value = (frame % 97) * 0.137;
    this.draw(this.mOut, null);
  }
}

/** Studio reflections in palette colours: what makes the armour look like candy paint. */
export function makeEnv(r: THREE.WebGLRenderer): THREE.Texture {
  const s = new THREE.Scene();
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(50, 32, 24),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      vertexShader: `varying vec3 p; void main(){ p = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
      fragmentShader: `varying vec3 p; void main(){ float h = p.y; vec3 a = vec3(.10,.0,.30), b = vec3(.85,.02,.42), c = vec3(1.,.36,.03), d = vec3(.02,.10,.35);
        vec3 col = h > 0. ? mix(b, a, smoothstep(0.,.55,h)) : mix(b*.5, vec3(.06,.0,.12), smoothstep(0.,-.4,h));
        col = mix(col, c*1.3, exp(-h*h*40.)*smoothstep(-.2,1.,-p.z)); col = mix(col, d, smoothstep(.3,1.,p.x)*.6); gl_FragColor = vec4(col,1.); }`,
    }),
  );
  s.add(sky);
  const panel = (c: string, k: number, w: number, h: number, p: [number, number, number]) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide }));
    m.position.set(...p);
    m.lookAt(0, 0, 0);
    s.add(m);
  };
  panel("#ffffff", 9, 9, 16, [-16, 15, 14]);
  panel("#e8fff0", 5, 3, 26, [20, 6, 12]);
  panel("#00FFF2", 7, 5, 22, [22, 4, -10]);
  panel("#AA00FF", 7, 8, 18, [-24, 2, -8]);
  panel("#FFAA00", 6, 26, 4, [0, -1, -26]);
  panel("#ffffff", 3, 30, 5, [0, 26, 0]);
  const g = new THREE.PMREMGenerator(r);
  const t = g.fromScene(s, 0.02).texture;
  g.dispose();
  return t;
}

export const ThreeFilm: React.FC<{ create: (r: THREE.WebGLRenderer, env: THREE.Texture) => World; fonts?: string[] }> = ({ create, fonts = ["900 100px Nunito", "800 100px Nunito"] }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const ref = useRef<HTMLCanvasElement>(null);
  const st = useRef<{ film: Film; world: World; r: THREE.WebGLRenderer } | null>(null);
  const [ready, setReady] = useState(false);
  const [handle] = useState(() => delayRender("3D fonts", { timeoutInMilliseconds: 110000 }));
  useLayoutEffect(() => {
    let alive = true;
    Promise.all(fonts.map((f) => document.fonts.load(f, "0123456789ABCabc"))).then(() => alive && setReady(true));
    return () => { alive = false; };
  }, []);
  useLayoutEffect(() => {
    if (!ready || !ref.current) return;
    if (!st.current) {
      const dpr = Math.min(2, Math.max(0.5, window.devicePixelRatio || 1));
      const r = new THREE.WebGLRenderer({ canvas: ref.current, antialias: false, preserveDrawingBuffer: true, powerPreference: "high-performance" });
      r.setPixelRatio(1);
      r.setSize(Math.round(width * dpr), Math.round(height * dpr), false);
      r.toneMapping = THREE.NoToneMapping;
      r.shadowMap.enabled = true;
      r.shadowMap.type = THREE.PCFShadowMap;
      const env = makeEnv(r);
      const world = create(r, env);
      world.camera.aspect = width / height;
      st.current = { film: new Film(r, Math.round(width * dpr), Math.round(height * dpr)), world, r };
    }
    const { film, world } = st.current;
    world.update(frame);
    world.camera.updateProjectionMatrix();
    world.camera.updateMatrixWorld(true);
    film.render(world, frame);
    continueRender(handle);
  }, [frame, ready]);
  return (
    <AbsoluteFill>
      <canvas ref={ref} style={{ width: "100%", height: "100%", display: "block" }} />
    </AbsoluteFill>
  );
};
