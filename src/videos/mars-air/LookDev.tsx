/** Look-development stage for the cast (stills only). frame 0: line-up, 1–3 portraits, 4: back/side */
import React from "react";
import * as THREE from "three";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { ThreeFilm, type World } from "./three/engine";
import { Robot } from "./three/robot";
import { col, halo, matte } from "./three/mats";
import { PAL } from "./palette";
loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

const create = (_r: THREE.WebGLRenderer, env: THREE.Texture): World => {
  const scene = new THREE.Scene();
  scene.environment = env; scene.background = col("#1B0050"); scene.fog = new THREE.FogExp2("#3A0070", 0.05);
  const camera = new THREE.PerspectiveCamera(30, 16 / 9, 0.05, 400);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(40, 64), matte("#4A1090", { roughness: 0.35, metalness: 0.4 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  const key = new THREE.DirectionalLight("#FFE9D0", 1.7); key.position.set(-3, 6, 6); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -4, right: 4, top: 4, bottom: -2 }); scene.add(key);
  const rim = new THREE.DirectionalLight(PAL.cyan, 3.6); rim.position.set(4, 3, -5); scene.add(rim);
  const rim2 = new THREE.DirectionalLight(PAL.magenta, 3); rim2.position.set(-5, 2, -4); scene.add(rim2);
  scene.add(new THREE.HemisphereLight("#7A50FF", "#FF2090", 0.3));
  const bg = halo(PAL.purple, 16, 0.7); bg.position.set(0, 2, -9); scene.add(bg);
  const rs = (["juniper", "cinder", "ledger"] as const).map((id, i) => { const r = new Robot(id); r.root.position.set((i - 1) * 1.25, 0, i === 1 ? -0.25 : 0); scene.add(r.root); return r; });
  return { scene, camera, lens: { focus: 0, aperture: 0, bloom: 1, exposure: 1 }, update: (f) => {
    rs.forEach((r, i) => { r.live(40 + f); r.root.rotation.y = f === 4 ? 2.4 : f === 5 ? 1.2 : (1 - i) * 0.22; });
    rs[0].pose(f === 0 ? { shR: [1.0, 0, -0.2], elR: 1.5, curlR: 0.1, head: [0.05, 0, 0.08] } : {});
    const c: Record<number, [number, number, number, number, number, number, number]> = { 0: [0, 1.35, 6.6, 0, 1.18, 0, 25], 1: [-1.0, 2.0, 1.75, -1.25, 1.93, 0, 30], 2: [0.35, 2.15, 2.0, 0, 2.1, 0, 32], 3: [1.0, 2.0, 1.75, 1.25, 1.9, 0, 30], 4: [0, 1.35, 6.6, 0, 1.18, 0, 25], 5: [0, 1.35, 6.6, 0, 1.18, 0, 25] };
    const k = c[f] ?? c[0]; camera.position.set(k[0], k[1], k[2]); camera.lookAt(k[3], k[4], k[5]); camera.fov = k[6];
  } };
};
export const MarsAirLookDev: React.FC = () => <ThreeFilm create={create} />;
