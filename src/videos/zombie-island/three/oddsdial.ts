/**
 * The dice dial for story scenes: a standing ring of 100 ticks, 1 at the lower left, 100 at the lower right, the thing being decided in the middle.
 * Green = up to the odds, cyan = the first fifth (huge win), magenta = 96 to 100 (disaster). A white runner spins and stops on the roll; the number sits in the gap below.
 * Same colours and reading direction as the map-room table. Origin = centre of the ring, facing +z, radius 1 (scale the root).
 */
import * as THREE from "three";
import { clamp01, sp, ss } from "../../mars-air/three/anim";
import { canvasTex, col, FONT, glow, label, matte, mesh, rbox } from "../../mars-air/three/mats";
import { PAL } from "../palette";

const TH = (n: number) => ((-150 + ((n - 0.5) / 100) * 300) * Math.PI) / 180;
let _d: THREE.Texture | null = null;
const digits = () => (_d ??= canvasTex(1280, 160, (x) => { x.clearRect(0, 0, 1280, 160); x.fillStyle = "#fff"; x.font = `900 150px ${FONT}`; x.textAlign = "center"; x.textBaseline = "middle"; for (let i = 0; i < 10; i++) x.fillText(String(i), 64 + i * 128, 88); }));
const VS = `varying vec2 q; void main(){ q = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`;

/** on = dial arrives · oddsAt = odds spoken · spin/land = runner starts/stops · off = dial leaves */
export interface Roll { on: number; odds: number; oddsAt: number; spin: number; land: number; n: number; off: number; color: string }
export class OddsDial {
  root = new THREE.Group(); private ticks: THREE.InstancedMesh; private num: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>; private pins: { o: number; l: THREE.Mesh; p: THREE.Mesh }[]; private flash: THREE.Mesh<THREE.RingGeometry, THREE.ShaderMaterial>; private back: THREE.Mesh<THREE.TorusGeometry, THREE.MeshBasicMaterial>;
  private plate = new THREE.Group(); private edge = glow(PAL.blue, 1); private m4 = new THREE.Matrix4(); private q = new THREE.Quaternion(); private z = new THREE.Vector3(0, 0, 1); private s = new THREE.Vector3(); private p = new THREE.Vector3(); private c = new THREE.Color();
  constructor(readonly rolls: Roll[], readonly numSize = 0.62) {
    this.ticks = new THREE.InstancedMesh(new THREE.BoxGeometry(0.034, 0.13, 0.03), new THREE.MeshBasicMaterial({ toneMapped: false }), 100); this.ticks.frustumCulled = false; for (let n = 0; n < 100; n++) this.ticks.setColorAt(n, new THREE.Color(0, 0, 0));
    this.back = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.012, 8, 120, (300 / 180) * Math.PI).rotateZ((-60 * Math.PI) / 180), glow(PAL.blue, 1)); this.root.add(this.ticks, this.back);
    this.num = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { m: { value: digits() }, d: { value: new THREE.Vector3() }, k: { value: 2 }, c: { value: new THREE.Color("#fff") } }, vertexShader: VS, fragmentShader: `varying vec2 q; uniform sampler2D m; uniform vec3 d, c; uniform float k; void main(){ float x = (q.x-.5)*3.9+k*.5; if(x<0.||x>k) discard; float i = floor(x), n = i<.5?d.x:i<1.5?d.y:d.z; float a = textureLod(m, vec2((n+.09+.82*fract(x))/10., q.y), 0.).a; if(a<.02) discard; gl_FragColor = vec4(c, a); }` })); this.num.position.set(0, -0.98, 0.07); this.num.renderOrder = 6; this.plate.add(mesh(rbox(1.0, 0.56, 0.05, 0.14), matte("#0C0650", { roughness: 0.9 })), mesh(rbox(1.06, 0.62, 0.03, 0.16), this.edge, [0, 0, -0.016])); this.plate.position.set(0, -0.98, 0); this.root.add(this.num, this.plate);
    this.pins = [...new Set(rolls.map((r) => r.odds))].map((o) => { const l = label(`ODDS ${o}%`, 0.17, PAL.lime, 1.4, 900, 3), a = TH(o + 0.5), sd = Math.sin(a) < -0.2 ? -1 : 1; l.position.set(Math.sin(a) * 1.3 + 0.36 * sd, Math.cos(a) * 1.3 + 0.03, 0.03); const p = mesh(new THREE.ConeGeometry(0.045, 0.12, 4), glow(PAL.lime, 2), [Math.sin(a) * 1.2, Math.cos(a) * 1.2, 0.02], [0, 0, -a + Math.PI]); this.root.add(l, p); return { o, l, p }; });
    this.flash = new THREE.Mesh(new THREE.RingGeometry(0.2, 3, 90, 1), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { r: { value: 0 }, k: { value: 0 }, c: { value: new THREE.Color() } }, vertexShader: `varying vec2 p; void main(){ p = position.xy; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`, fragmentShader: `varying vec2 p; uniform float r, k; uniform vec3 c; void main(){ float d = length(p)-r; float ring = 1.-smoothstep(0.,.05,abs(d)); float tail = d>0. ? 0. : smoothstep(-.6,0.,d); gl_FragColor = vec4(c*k*(ring*1.2+tail*.35), 1.); }` })); this.flash.renderOrder = 7; this.root.add(this.flash);
  }
  /** pure function of the frame; returns how present the dial is (0–1) */
  update(f: number) {
    const R = [...this.rolls].reverse().find((r) => f >= r.on) ?? this.rolls[0], on = f < R.on ? 0 : 1 - ss(f, R.off, R.off + 20); this.root.visible = on > 0.004; if (!this.root.visible) return 0;
    const t = clamp01((f - R.spin) / (R.land - R.spin)), e = 1 - Math.pow(1 - t, 2.6), rest = f >= R.land, going = f >= R.spin, raw = R.n + (1 - e) * 200, cur = rest ? R.n : ((Math.round(raw) - 1) % 100) + 1, oddsK = ss(f, R.oddsAt - 16, R.oddsAt + 10), settle = Math.exp(-Math.max(0, f - R.land) / 9);
    for (let i = 0; i < 100; i++) {
      const n = i + 1, a = TH(n), show = clamp01(sp(f, R.on + i * 0.22, "SNAPPY_POP")) * on, hot = going && n === cur ? 1 : 0, behind = (((n - raw) % 100) + 100) % 100, trail = going && !rest ? Math.max(0, 1 - behind / 9) : 0, big = 1 + 0.75 * hot + 0.35 * trail + (rest && hot ? 0.5 * settle : 0), bad = n >= 96, fifth = n * 5 <= R.odds, good = n <= R.odds * oddsK;
      this.m4.compose(this.p.set(Math.sin(a) * (1 + 0.04 * hot), Math.cos(a) * (1 + 0.04 * hot), 0), this.q.setFromAxisAngle(this.z, -a), this.s.set(big * Math.max(0.001, show), big * Math.max(0.001, show), big)); this.ticks.setMatrixAt(i, this.m4);
      this.c.set(bad ? PAL.magenta : good ? (fifth ? PAL.cyan : PAL.green) : "#4A34D8").multiplyScalar((bad ? 1.1 : good ? 1.15 : 0.6) * (1 + trail)); if (hot) this.c.set(rest ? R.color : "#FFFFFF").multiplyScalar(rest ? 3 : 2.4); this.ticks.setColorAt(i, this.c);
    }
    this.ticks.instanceMatrix.needsUpdate = true; this.ticks.instanceColor!.needsUpdate = true; this.back.material.transparent = true; this.back.material.opacity = on; this.back.material.color.set(rest ? R.color : PAL.blue).multiplyScalar(rest ? 1.3 + 1.2 * settle : 0.9); this.back.scale.setScalar(0.9 + 0.1 * on);
    this.pins.forEach(({ o, l, p }) => { const k = o === R.odds ? clamp01(sp(f, R.oddsAt - 5, "SNAPPY_POP")) * on : 0; l.visible = p.visible = k > 0.01; l.scale.setScalar(Math.max(0.001, k)); p.scale.setScalar(Math.max(0.001, k)); });
    const u = this.num.material.uniforms, ds = String(cur).split("").map(Number), nk = going ? clamp01(sp(f, R.spin, "SNAPPY_POP")) * on : 0; this.num.visible = this.plate.visible = nk > 0.01; this.plate.scale.setScalar(Math.max(0.001, nk * this.numSize / 0.62 * (rest ? 1 + 0.12 * settle : 0.92))); this.edge.color.set(rest ? R.color : PAL.blue).multiplyScalar(rest ? 1.4 : 1); (u.d.value as THREE.Vector3).set(ds[0], ds[1] ?? 0, ds[2] ?? 0); u.k.value = ds.length; (u.c.value as THREE.Color).copy(col(rest ? R.color : "#FFFFFF", rest ? 1.25 : 1.1)); this.num.scale.setScalar(Math.max(0.001, this.numSize * nk * (rest ? 1.12 + 0.35 * settle : 0.86)));
    const w = (f - R.land) / 34, fu = this.flash.material.uniforms; this.flash.visible = w > 0 && w < 1; fu.r.value = 1 + 1.7 * w; fu.k.value = 1.5 * (1 - w) ** 2; (fu.c.value as THREE.Color).set(R.color);
    return on;
  }
}
