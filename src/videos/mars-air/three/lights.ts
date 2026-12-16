/** Unlit point lights still cost every pixel. Hide the dark ones, keeping the visible count on a step of 4 so shaders are not rebuilt all the time. */
import * as THREE from "three";
export function lightBudget(scene: THREE.Scene, step = 4) {
  const all: THREE.PointLight[] = []; scene.traverse((o) => { if ((o as THREE.PointLight).isPointLight) all.push(o as THREE.PointLight); });
  const shown = (o: THREE.Object3D | null): boolean => { for (let p = o; p; p = p.parent) if (!p.visible) return false; return true; };
  return () => {
    all.forEach((l) => (l.visible = true)); const live = all.filter((l) => l.intensity > 0.01 && shown(l.parent)), idle = all.filter((l) => l.intensity <= 0.01 && shown(l.parent)); idle.forEach((l) => (l.visible = false));
    const want = Math.ceil(live.length / step) * step; for (let i = 0; i < want - live.length && i < idle.length; i++) idle[i].visible = true;
  };
}
