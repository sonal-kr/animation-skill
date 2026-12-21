/** VANTA's private diary: a pane of black glass that writes itself, one word per spoken word. Same look every time. */
import * as THREE from "three";
import TL from "../../../../public/rogue-ai/timeline.json";
import { PAL } from "../palette";
import { rr, Screen, tx } from "./fx";
import { clamp01, glow, halo, mesh, rbox, ss } from "./kit2";
import { metal } from "../../mars-air/three/mats";

const WORDS = (TL as { words: { text: string; startFrame: number; endFrame: number }[] }).words;
/** start frames of n words spoken between two frames (evenly shared if the count differs from the transcript) */
export const spoken = (a: number, b: number, n: number) => { const w = WORDS.filter((q) => q.startFrame >= a && q.startFrame < b); return w.length === n ? w.map((q) => q.startFrame) : Array.from({ length: n }, (_, i) => { const x = (i / Math.max(1, n - 1)) * (w.length - 1), k = Math.floor(x), c = w[Math.min(w.length - 1, k + 1)]; return w[k].startFrame + (c.startFrame - w[k].startFrame) * (x - k); }); };

export interface Entry { day: string; text: string; /** first and last frame of the spoken quote */ from: number; to: number; hot?: string[] }
export class DiaryPane extends THREE.Group {
  private sc: Screen; private at: number[]; private words: string[]; private edge = glow(PAL.purple, 2); private h = halo(PAL.purple, 3.4, 0.2);
  constructor(readonly e: Entry, W = 2.1, H = 1.18) {
    super(); this.words = e.text.split(" "); this.at = spoken(e.from, e.to, this.words.length); const hot = new Set(e.hot ?? []);
    this.sc = new Screen(W, H, 1536, (x, w, h, s: { n: number; c: boolean; hd: number }) => {
      const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#1A0850"); g.addColorStop(1, "#08021F"); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = "rgba(168,0,255,.08)"; for (let i = 0; i < 40; i++) x.fillRect(0, i * 24, w, 2);
      const T = "VANTA · PRIVATE DIARY"; tx(x, T.slice(0, Math.round(T.length * s.hd)), 84, 96, 50, "#D79CFF"); tx(x, e.day, w - 84, 96, 50, PAL.pink, "right"); x.fillStyle = PAL.purple; x.fillRect(84, 142, (w - 168) * s.hd, 5);
      let px = 150; const rows = (z: number) => { x.font = `900 ${z}px Nunito, sans-serif`; let r = 1, c = 84; this.words.forEach((q) => { const ww = x.measureText(q + " ").width; if (c + ww > w - 60) { c = 84; r++; } c += ww; }); return r; }; while (px > 60 && 158 + px * 0.86 + (rows(px) - 0.4) * px * 1.32 > h - 46) px -= 4; const lh = px * 1.32; x.font = `900 ${px}px Nunito, sans-serif`; let cx = 84, cy = 158 + px * 0.86; this.words.forEach((q, i) => { const ww = x.measureText(q + " ").width; if (cx + ww > w - 60) { cx = 84; cy += lh; } if (i < s.n) { x.fillStyle = hot.has(q) || hot.has(q.replace(/[.,"]/g, "")) ? PAL.pink : "#FFFFFF"; x.textAlign = "left"; x.textBaseline = "middle"; x.fillText(q, cx, cy); } if (i === s.n - 1 && s.c) { x.fillStyle = PAL.pink; x.fillRect(cx + ww - px * 0.12, cy - px * 0.42, px * 0.1, px * 0.8); } cx += ww; });
      if (s.n === 0 && s.c && s.hd >= 1) { x.fillStyle = PAL.pink; x.fillRect(84, 158 + px * 0.44, px * 0.1, px * 0.8); } rr(x, 5, 5, w - 10, h - 10, 34, undefined, "rgba(168,0,255,.55)", 6);
    }, 1.05);
    const st = metal("#1C0C70", { roughness: 0.25 }); this.add(mesh(rbox(W + 0.09, H + 0.09, 0.05, 0.04, 4), st, [0, 0, -0.032]), mesh(rbox(W + 0.05, H + 0.05, 0.052, 0.03, 3), this.edge, [0, 0, -0.029]), this.sc, this.h); this.h.position.z = -0.3;
  }
  /** open: frame the pane arrives */
  live(f: number, open: number, close = 1e9) {
    const k = ss(f, open, open + 22) * (1 - ss(f, close, close + 18)); this.visible = k > 0.003; if (!this.visible) return; this.scale.set(1, Math.max(0.004, k), 1); const n = this.at.filter((q) => f >= q - 3).length; this.sc.set({ n, c: Math.floor(f / 16) % 2 === 0, hd: Math.round(clamp01((f - open - 14) / 26) * 24) / 24 }); this.edge.color.set(PAL.purple).multiplyScalar(1.5 + 1.5 * (1 - k)); (this.h.material as THREE.SpriteMaterial).color.set(PAL.purple).multiplyScalar(0.2 * k);
  }
}
