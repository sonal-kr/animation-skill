import * as THREE from "three";
import { Film, makeEnv, type World } from "../../src/videos/zombie-island/three/engine";
import { createDev as createPart1 } from "../../src/videos/rogue-ai/film";
let r: THREE.WebGLRenderer, film: Film, world: World, W = 0;
const boot = async (w: number) => {
  await Promise.all(["900 100px Nunito", "800 100px Nunito"].map((f) => document.fonts.load(f, "0123456789ABCabc")));
  const h = Math.round((w * 9) / 16);
  if (!r) { r = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true, powerPreference: "high-performance" }); r.setPixelRatio(1); r.toneMapping = THREE.NoToneMapping; r.shadowMap.enabled = true; r.localClippingEnabled = true; r.shadowMap.type = THREE.PCFShadowMap; document.body.replaceChildren(r.domElement); r.domElement.style.width = "100%"; r.setSize(w, h, false); world = createPart1(makeEnv(r)); }
  if (W !== w) { r.setSize(w, h, false); film = new Film(r, w, h); W = w; world.camera.aspect = 16 / 9; }
};
const draw = (f: number, over?: (w: World) => void) => { world.update(f); over?.(world);  world.camera.updateProjectionMatrix(); world.camera.updateMatrixWorld(true); film.render(world, f); };
const save = async (c: HTMLCanvasElement, n: string) => { const b: Blob = await new Promise((q) => c.toBlob((x) => q(x!), "image/jpeg", 0.9)); return (await fetch("/save?n=" + n, { method: "POST", body: b })).text(); };
/** contact sheet of frames; cam = [x,y,z,lx,ly,lz,fov] overrides the camera */
(window as any).sheet = async (n: string, frames: number[], cols = 3, w = 960, cam?: number[]) => {
  await boot(w); const h = (w * 9) / 16, tw = Math.min(w, Math.floor(1920 / cols)), th = Math.round((tw * 9) / 16), c = document.createElement("canvas"); c.width = tw * cols; c.height = th * Math.ceil(frames.length / cols); const x = c.getContext("2d")!, t0 = performance.now();
  frames.forEach((f, i) => { draw(f, cam && ((q) => { q.camera.position.set(cam[0], cam[1], cam[2]); q.camera.up.set(0, 1, 0); q.camera.lookAt(cam[3], cam[4], cam[5]); q.camera.fov = cam[6]; q.lens.focus = 0; })); x.drawImage(r.domElement, 0, 0, w, h, (i % cols) * tw, Math.floor(i / cols) * th, tw, th); x.fillStyle = "#fff"; x.font = "bold 18px sans-serif"; x.fillText(String(f), (i % cols) * tw + 8, Math.floor(i / cols) * th + 22); });
  return (await save(c, n)) + ` ${(performance.now() - t0).toFixed(0)}ms calls=${r.info.render.calls}`;
};
(window as any).cams = async (n: string, f: number, list: number[][], cols = 2, w = 1280) => {
  await boot(w); const h = (w * 9) / 16, tw = Math.floor(1920 / cols), th = Math.round((tw * 9) / 16), c = document.createElement("canvas"); c.width = tw * cols; c.height = th * Math.ceil(list.length / cols); const x = c.getContext("2d")!;
  list.forEach((cam, i) => { draw(cam[7] ?? f, (q) => { q.camera.position.set(cam[0], cam[1], cam[2]); q.camera.up.set(0, 1, 0); q.camera.lookAt(cam[3], cam[4], cam[5]); q.camera.fov = cam[6]; q.lens.focus = 0; }); x.drawImage(r.domElement, 0, 0, w, h, (i % cols) * tw, Math.floor(i / cols) * th, tw, th); });
  return save(c, n);
};
(window as any).speed = async (a: number, b: number, st = 8) => { await boot(960); const o: string[] = []; let p0 = new THREE.Vector3(), d0 = new THREE.Vector3(); const at = (f: number) => { world.update(f); world.camera.updateMatrixWorld(true); return [world.camera.position.clone(), world.camera.getWorldDirection(new THREE.Vector3())]; };
  for (let f = a; f < b; f += st) { const [p, d] = at(f), [q, e] = at(f + 1); o.push(`${f}:${p.distanceTo(q).toFixed(2)}m ${(d.angleTo(e) * 57.3).toFixed(2)}d`); } void p0; void d0; return o.join("  "); };
/** camera turns faster than lim degrees per frame, skipping cuts */
(window as any).turns = async (a: number, b: number, st = 9, lim = 1.6) => { await boot(480); const o: string[] = []; const at = (f: number) => { world.update(f); world.camera.updateMatrixWorld(true); return [world.camera, world.camera.position.clone(), world.camera.getWorldDirection(new THREE.Vector3())] as const; }; for (let f = a; f < b; f += st) { const [c0, p, d] = at(f), [c1, q, e] = at(f + 1); if (c0 !== c1) continue; const g = d.angleTo(e) * 57.3; if (g > lim) o.push(`${f}:${g.toFixed(1)}d/${p.distanceTo(q).toFixed(2)}m`); } return o.join("  ") || "all calm"; };
(window as any).info = () => ({ err: r?.getContext().getError() });
document.title = "ready";

/** run a list of jobs given in the address: ?j=[["sheet","c1",[1,2,3],3,960],["cams",...],["speed",a,b,step]]; the log lands in out/zi/log.jpg (a text file) */
(async () => { const q = new URLSearchParams(location.search).get("j"); if (!q) return; const L: string[] = [], say = (t: string) => { L.push(t); return fetch("/save?n=log", { method: "POST", body: L.join("\n") }); }; await say("START"); try { for (const [k, ...a] of JSON.parse(q)) await say(`${k} ${a[0]}: ${await (window as any)[k](...a)}`); await say("DONE"); } catch (e: any) { await say("ERR " + e.stack); } })();
