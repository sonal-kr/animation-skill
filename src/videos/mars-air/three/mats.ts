/** Materials, glow, procedural textures and geometry helpers shared by every Mars Air set. */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { rnd } from "./anim";

export const col = (c: string, k = 1) => new THREE.Color(c).multiplyScalar(k);
export const mixc = (a: string, b: string, k: number) => new THREE.Color(a).lerp(new THREE.Color(b), k);

/** glossy candy-paint armour */
export const paint = (c: string, o: Partial<THREE.MeshPhysicalMaterialParameters> = {}) =>
  new THREE.MeshPhysicalMaterial({ color: mixc(c, "#ffffff", 0.05), roughness: 0.32, metalness: 0.4, clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 0.75, emissive: col(c, 0.018), ...o });
/** dark satin metal for joints and frames */
export const metal = (c: string = "#2A1060", o: Partial<THREE.MeshStandardMaterialParameters> = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.36, metalness: 0.75, envMapIntensity: 1, ...o });
export const matte = (c: string, o: Partial<THREE.MeshStandardMaterialParameters> = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.78, metalness: 0.0, envMapIntensity: 0.45, ...o });
/** light source: feeds the bloom when k > 1 */
export const glow = (c: string, k = 2, o: Partial<THREE.MeshBasicMaterialParameters> = {}) => new THREE.MeshBasicMaterial({ color: col(c, k), toneMapped: false, ...o });
export const setGlow = (m: THREE.MeshBasicMaterial, c: string, k: number) => m.color.set(c).multiplyScalar(k);

/** glass that only shows at grazing angles (domes, tanks) */
export const fresnel = (rim: string, k = 1.4, power = 2.4, base = 0.04, o: Partial<THREE.ShaderMaterialParameters> = {}) =>
  new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.FrontSide,
    uniforms: { c: { value: col(rim) }, k: { value: k }, p: { value: power }, b: { value: base } },
    vertexShader: `varying vec3 n; varying vec3 v; varying vec3 o; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); n = normalize(normalMatrix*normal); v = normalize(-mv.xyz); o = normal; gl_Position = projectionMatrix*mv; }`,
    fragmentShader: `varying vec3 n; varying vec3 v; varying vec3 o; uniform vec3 c; uniform float k,p,b; void main(){ float f = pow(1.-abs(dot(normalize(n),normalize(v))), p); float s = pow(max(dot(normalize(o), normalize(vec3(-.5,.7,.5))),0.), 26.)*.5; gl_FragColor = vec4(c*(f*k+b) + vec3(s)*k*.5, 1.); }`,
    ...o,
  });

let _soft: THREE.Texture | null = null;
export const softTex = () => {
  if (_soft) return _soft;
  const c = document.createElement("canvas"); c.width = c.height = 128;
  const x = c.getContext("2d")!;
  const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.18, "rgba(255,255,255,.55)"); g.addColorStop(0.45, "rgba(255,255,255,.16)"); g.addColorStop(1, "rgba(255,255,255,0)");
  x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  _soft = new THREE.CanvasTexture(c);
  return _soft;
};
export const halo = (c: string, size: number, k = 1) => {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex(), color: col(c, k), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, toneMapped: false, fog: false }));
  s.scale.set(size, size, 1);
  return s;
};

// ── geometry ────────────────────────────────────────────────────────────────
export const rbox = (w: number, h: number, d: number, r = 0.03, seg = 3) => new RoundedBoxGeometry(w, h, d, seg, Math.min(r, Math.min(w, h, d) / 2 - 1e-4));
/** superellipsoid with sculpting: n = 2 sphere … 6 boxy; taper > 0 widens the top */
export function blob(w: number, h: number, d: number, n = 2.6, taper = 0, sculpt?: (p: THREE.Vector3, u: THREE.Vector3) => void, seg = 40) {
  const g = new THREE.SphereGeometry(1, seg, Math.round(seg * 0.7));
  const p = g.attributes.position as THREE.BufferAttribute, v = new THREE.Vector3(), u = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    u.fromBufferAttribute(p, i);
    const l = Math.pow(Math.pow(Math.abs(u.x), n) + Math.pow(Math.abs(u.y), n) + Math.pow(Math.abs(u.z), n), -1 / n);
    v.copy(u).multiplyScalar(l);
    const t = 1 + taper * v.y;
    v.set((v.x * w * t) / 2, (v.y * h) / 2, (v.z * d * (1 + taper * 0.4 * v.y)) / 2);
    sculpt?.(v, u);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  // weld the seam normals of the sphere
  const nn = g.attributes.normal as THREE.BufferAttribute, rows = Math.round(seg * 0.7) + 1;
  for (let r = 0; r < rows; r++) {
    const a = r * (seg + 1), b = a + seg;
    const m = new THREE.Vector3(nn.getX(a) + nn.getX(b), nn.getY(a) + nn.getY(b), nn.getZ(a) + nn.getZ(b)).normalize();
    nn.setXYZ(a, m.x, m.y, m.z); nn.setXYZ(b, m.x, m.y, m.z);
  }
  return g;
}
export const lathe = (pts: [number, number][], seg = 40) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(Math.max(0.0001, x), y)), seg);
/** bevelled plate from 2D points (smoothed corners), optionally bent around the body */
export function plate(pts: [number, number][], depth: number, bevel = 0.008, curveX = 0, curveY = 0, smooth = false) {
  const s = new THREE.Shape();
  if (smooth) { const c = new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, 0)), true, "catmullrom", 0.6).getPoints(pts.length * 8); c.forEach((p, i) => (i ? s.lineTo(p.x, p.y) : s.moveTo(p.x, p.y))); }
  else pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2, curveSegments: 8, steps: 1 });
  if (curveX || curveY) {
    const p = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) - curveX * p.getX(i) ** 2 - curveY * p.getY(i) ** 2);
    g.computeVertexNormals();
  }
  return g;
}
export const tube = (pts: [number, number, number][], r: number, seg = 48, closed = false) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), closed), seg, r, 10, closed);
export const mesh = (g: THREE.BufferGeometry, m: THREE.Material, p: [number, number, number] = [0, 0, 0], r: [number, number, number] = [0, 0, 0], s: [number, number, number] | number = 1) => {
  const o = new THREE.Mesh(g, m);
  o.position.set(...p); o.rotation.set(...r);
  if (typeof s === "number") o.scale.setScalar(s); else o.scale.set(...s);
  return o;
};
export const group = (...c: THREE.Object3D[]) => { const g = new THREE.Group(); if (c.length) g.add(...c); return g; };
export const shadows = (o: THREE.Object3D, cast = true, receive = true) => o.traverse((m) => { const me = m as THREE.Mesh; if (me.isMesh && !(me.material as THREE.Material).transparent && !(me.material as THREE.MeshBasicMaterial).isMeshBasicMaterial) { me.castShadow = cast; me.receiveShadow = receive; } });

// ── noise ───────────────────────────────────────────────────────────────────
const h2 = (x: number, y: number) => rnd(x * 1.37 + y * 57.31 + 0.5);
export const noise = (x: number, y: number) => {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  return (h2(xi, yi) * (1 - u) + h2(xi + 1, yi) * u) * (1 - v) + (h2(xi, yi + 1) * (1 - u) + h2(xi + 1, yi + 1) * u) * v;
};
export const fbm = (x: number, y: number, o = 5) => { let a = 0.5, s = 0; for (let i = 0; i < o; i++) { s += a * noise(x, y); x = x * 2.03 + 17.1; y = y * 2.03 + 9.2; a *= 0.5; } return s; };

// ── canvas textures ─────────────────────────────────────────────────────────
export function canvasTex(w: number, h: number, draw: (x: CanvasRenderingContext2D) => void, srgb = true) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  draw(c.getContext("2d")!);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
export const FONT = "Nunito, sans-serif";
/** glowing text plane; returns mesh with height `h` world units (premultiplied additive) */
export function label(text: string, h: number, c: string, k = 1.6, weight = 900, spacing = 0) {
  const px = 160, f = `${weight} ${px}px ${FONT}`;
  const m = document.createElement("canvas").getContext("2d")!; m.font = f; m.letterSpacing = `${spacing}px`;
  const w = Math.ceil(m.measureText(text).width) + 60;
  const t = canvasTex(w, 220, (x) => { x.font = f; x.letterSpacing = `${spacing}px`; x.textBaseline = "middle"; x.textAlign = "center"; x.fillStyle = "#fff"; x.fillText(text, w / 2 + spacing / 2, 116); });
  const mat = new THREE.MeshBasicMaterial({ map: t, color: col(c, k), transparent: true, depthWrite: true, alphaTest: 0.35, toneMapped: false, side: THREE.DoubleSide, fog: false });
  const o = new THREE.Mesh(new THREE.PlaneGeometry((w / 220) * h * 1.375, h * 1.375), mat);
  return o as THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>;
}
