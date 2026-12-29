/** Runs the film without drawing: errors, camera jumps, things in front of the lens. node out/cr/dry.mjs first last step */
import * as THREE from "three";
import { build } from "../../src/videos/crash/film";
import { CUTS, SHOTS } from "../../src/videos/crash/parts/all";
import { Air } from "../../src/videos/crash/three/mood";
import { SHOT } from "../../src/videos/crash/cues";
(Air.prototype as any).env = () => null;
const [a, b, st] = process.argv.slice(2, 5).map(Number), n = (f: number) => { for (let i = 1; i <= 123; i++) if (f < SHOT[i].b) return i; return 123; };
const r = { getContext: () => null, capabilities: {}, properties: {} } as any;
const s = await build(r, SHOTS, CUTS); const P = s.path; let q = P.pose(a), run = ""; const out: string[] = [];
for (let f = a + 1; f < b; f++) { const c = P.pose(f), seg = P.segOf(f) !== P.segOf(f - 1); if (!seg) { const an = (q.q.angleTo(c.q) * 180) / Math.PI, sp = c.p.distanceTo(q.p); if (an > 3.2 || !(an >= 0)) out.push(`${f}(${n(f)}) turn ${an.toFixed(1)}`); if (sp > 3.4 || !(sp >= 0)) out.push(`${f}(${n(f)}) speed ${sp.toFixed(1)}`); } else { const d = P.cuts[P.segOf(f) - 1] as any; if (!d.dark) { const o = P.pose(f - 1, P.segOf(f)), an = (o.q.angleTo(c.q) * 180) / Math.PI; const o2 = P.pose(f - 2, P.segOf(f)), v0 = o.p.distanceTo(o2.p), v1 = c.p.distanceTo(o.p); if (an > 4 || v1 > v0 * 2.5 + 0.02) out.push(`${f}(${n(f)}) GATE turn ${an.toFixed(1)} step ${v0.toFixed(3)} > ${v1.toFixed(3)}`); } } q = c; }
const sq: string[] = []; for (const o of out) { const k = o.replace(/^\d+/, "").split(" ")[0] + o.split(" ")[1]; if (k !== run) sq.push(o); run = k; } console.log(sq.slice(0, 60).join("\n") || "camera calm");
let bad = 0; for (let f = a; f < b; f += st) for (const sub of [true, false]) { if (sub && !s.through(f)) continue; try { s.update(f, sub); if (process.argv[5] === "who") { const v = new THREE.Vector3(), L = [...s.people.log.filter((x) => x.hi).map((x) => [x.k.slice(0, 4), v.set(x.p[0], x.p[1] + 1.5, x.p[2]).clone()]), ...(s.places.get("things") as any).bots.filter((x: any) => x.root.visible).map((x: any) => ["J L C".split(" ")[x.w], x.head.getWorldPosition(new THREE.Vector3())])] as [string, THREE.Vector3][]; console.log(f, n(f), sub ? "sub" : "", L.map(([k, p]) => { const d = p.distanceTo(s.camera.position); p.project(s.camera); return `${k}(${p.x.toFixed(2)},${p.y.toFixed(2)},${p.z < 1 ? d.toFixed(1) : "behind"})`; }).join(" ")); } } catch (e: any) { if (bad++ < 12) console.log("ERR", f, n(f), sub, e.stack.split("\n").slice(0, 4).join(" | ").slice(0, 420)); } }
console.log("drawn", bad ? bad + " errors" : "no errors", "people max", s.people.log.length); process.exit(0);
