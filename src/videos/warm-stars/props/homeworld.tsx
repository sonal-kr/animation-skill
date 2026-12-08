/**
 * The engineer's home world — a highly civilized planet.
 * 3D sphere with procedurally painted (seeded, deterministic) textures:
 *   colour map  : teal oceans, violet/rust continents, ice caps, grey urban sprawl
 *   lights map  : city clusters, megacity hex-grids, road networks, cyan maglev lines (emissive → glows on the night side)
 *   cloud shell : streaks + storm swirls
 * plus an orbital ring habitat with stations and a space elevator, and a 2D atmosphere rim.
 */
import React, { useMemo } from "react";
import * as THREE from "three";
import { px, Stage3D, rand } from "../../../components/hybrid-kit";

const to3 = (x: number, y: number): [number, number, number] => [px(x - 960), -px(y - 540), 0];

type Tex = { color: THREE.CanvasTexture; lights: THREE.CanvasTexture; clouds: THREE.CanvasTexture };
let CACHE: Tex | null = null;

function canvas(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
}

function makeTextures(): Tex {
  const W = 2048;
  const H = 1024;
  const col = canvas(W, H);
  const lit = canvas(W, H);
  const cld = canvas(W, H);
  const c = col.getContext("2d")!;
  const l = lit.getContext("2d")!;
  const k = cld.getContext("2d")!;

  // oceans
  const og = c.createLinearGradient(0, 0, 0, H);
  og.addColorStop(0, "#0B2E52");
  og.addColorStop(0.5, "#1A8AA0");
  og.addColorStop(1, "#0B2E52");
  c.fillStyle = og;
  c.fillRect(0, 0, W, H);
  l.fillStyle = "#000";
  l.fillRect(0, 0, W, H);

  const wrap = (fn: (dx: number) => void) => [-W, 0, W].forEach(fn);
  const ell = (ctx: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, rot = 0) => {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
    ctx.fill();
  };

  type Blob = { x: number; y: number; rx: number; ry: number; rot: number };
  const continents: { cx: number; cy: number; blobs: Blob[] }[] = [];
  for (let i = 0; i < 9; i++) {
    const cx = ((i + rand(`hw-c${i}`, 0, 0.7)) / 9) * W;
    const cy = H / 2 + (i % 2 ? -1 : 1) * rand(`hw-cy${i}`, 40, 290);
    const s = rand(`hw-s${i}`, 0.7, 1.25);
    const blobs = Array.from({ length: 8 }, (_, j) => ({
      x: cx + rand(`hw-bx${i}-${j}`, -150, 150) * s,
      y: cy + rand(`hw-by${i}-${j}`, -75, 75) * s,
      rx: rand(`hw-br${i}-${j}`, 45, 125) * s,
      ry: rand(`hw-bq${i}-${j}`, 26, 70) * s,
      rot: rand(`hw-bt${i}-${j}`, -0.6, 0.6),
    }));
    continents.push({ cx, cy, blobs });
  }
  // shallows → land → highlands → green belts
  const pass = (fill: string, grow: number, shrink = 1, filter = (_b: Blob, _j: number) => true) => {
    c.fillStyle = fill;
    continents.forEach((ct) => ct.blobs.forEach((b, j) => filter(b, j) && wrap((dx) => ell(c, b.x + dx, b.y, Math.max(4, b.rx * shrink + grow), Math.max(4, b.ry * shrink + grow), b.rot))));
  };
  pass("#2A9AAA", 16);
  pass("#5B3FA0", 0);
  pass("#7A5BC8", -6, 0.55, (_b, j) => j % 2 === 0);
  pass("#B8693E", -4, 0.32, (_b, j) => j % 3 === 1);
  pass("#3F9F6A", -2, 0.4, (_b, j) => j % 3 === 2);
  // ice caps
  c.fillStyle = "#E4DEFF";
  for (let i = 0; i < 18; i++) {
    const x = (i / 18) * W;
    wrap((dx) => ell(c, x + dx, rand(`ic-n${i}`, 10, 60), rand(`ic-r${i}`, 80, 140), rand(`ic-q${i}`, 40, 70)));
    wrap((dx) => ell(c, x + dx, H - rand(`ic-s${i}`, 10, 55), rand(`ic-r2${i}`, 80, 140), rand(`ic-q2${i}`, 40, 70)));
  }

  // cities, megacities, roads, maglev
  const hubs: { x: number; y: number }[] = [];
  continents.forEach((ct, ci) => {
    const pts: { x: number; y: number }[] = [];
    ct.blobs.forEach((b, j) => {
      const n = Math.round((b.rx * b.ry) / 650);
      for (let m = 0; m < n; m++) {
        const a = rand(`cy-a${ci}-${j}-${m}`, 0, Math.PI * 2);
        const d = Math.sqrt(rand(`cy-d${ci}-${j}-${m}`)) * 0.85;
        pts.push({ x: b.x + Math.cos(a) * b.rx * d, y: b.y + Math.sin(a) * b.ry * d });
      }
    });
    // roads: each city to its two nearest neighbours
    l.strokeStyle = "rgba(255,200,114,0.55)";
    l.lineWidth = 1.6;
    pts.forEach((p, i) => {
      const near = pts.map((q, j) => ({ j, d: (q.x - p.x) ** 2 + (q.y - p.y) ** 2 })).filter((o) => o.j !== i).sort((a, b) => a.d - b.d).slice(0, 2);
      near.forEach((o) => wrap((dx) => { l.beginPath(); l.moveTo(p.x + dx, p.y); l.lineTo(pts[o.j].x + dx, pts[o.j].y); l.stroke(); }));
    });
    pts.forEach((p, i) => {
      const big = rand(`cy-big${ci}-${i}`) > 0.86;
      wrap((dx) => {
        l.fillStyle = "rgba(255,178,30,0.35)";
        ell(l, p.x + dx, p.y, big ? 13 : 7, big ? 11 : 6);
        l.fillStyle = big ? "#FFF3C8" : "#FFD27A";
        ell(l, p.x + dx, p.y, big ? 4.5 : 2.4, big ? 4 : 2.2);
        c.fillStyle = "rgba(217,203,168,0.55)";
        ell(c, p.x + dx, p.y, big ? 8 : 4, big ? 7 : 3.5);
      });
    });
    // one megacity hex-grid per continent
    const mc = pts[Math.floor(rand(`mc-${ci}`) * pts.length)] ?? { x: ct.cx, y: ct.cy };
    hubs.push(mc);
    for (let q = -3; q <= 3; q++)
      for (let r = -2; r <= 2; r++) {
        const hx = mc.x + q * 11 + (r % 2) * 5.5;
        const hy = mc.y + r * 9.5;
        wrap((dx) => {
          l.fillStyle = "#FFF3C8";
          ell(l, hx + dx, hy, 2.6, 2.6);
        });
      }
  });
  // cyan maglev lines between megacities (across the oceans)
  l.strokeStyle = "rgba(52,232,245,0.6)";
  l.lineWidth = 2.4;
  l.setLineDash([12, 8]);
  hubs.forEach((h, i) => {
    const n = hubs[(i + 1) % hubs.length];
    const nx = n.x < h.x ? n.x + W : n.x;
    wrap((dx) => {
      l.beginPath();
      l.moveTo(h.x + dx, h.y);
      l.quadraticCurveTo((h.x + nx) / 2 + dx, (h.y + n.y) / 2 - 60, nx + dx, n.y);
      l.stroke();
    });
  });
  l.setLineDash([]);

  // clouds
  k.clearRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) {
    const x = rand(`cl-x${i}`, 0, W);
    const y = rand(`cl-y${i}`, 90, H - 90);
    k.fillStyle = `rgba(242,234,255,${rand(`cl-o${i}`, 0.25, 0.55)})`;
    wrap((dx) => ell(k, x + dx, y, rand(`cl-r${i}`, 60, 230), rand(`cl-q${i}`, 6, 18), rand(`cl-t${i}`, -0.15, 0.15)));
  }
  k.strokeStyle = "rgba(242,234,255,0.5)";
  k.lineWidth = 9;
  for (let i = 0; i < 4; i++) {
    const x = rand(`sw-x${i}`, 0, W);
    const y = rand(`sw-y${i}`, 260, H - 260);
    for (let a = 0; a < 3; a++) {
      k.beginPath();
      k.arc(x, y, 14 + a * 14, a, a + Math.PI * 1.3);
      k.stroke();
    }
  }

  const mk = (cv: HTMLCanvasElement) => {
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    t.needsUpdate = true;
    return t;
  };
  return { color: mk(col), lights: mk(lit), clouds: mk(cld) };
}

/** 3D home world. `lightFrom` = screen point the starlight comes from. `lights` = city-light intensity (brown-outs). */
export const HomeWorld3D: React.FC<{
  x: number;
  y: number;
  r: number;
  lightFrom: { x: number; y: number };
  spin?: number;
  kick?: number;
  lights?: number;
  ring?: boolean;
}> = ({ x, y, r, lightFrom, spin = 0, kick = 1, lights = 1.5, ring = true }) => {
  const tex = useMemo(() => (CACHE ??= makeTextures()), []);
  const dx = lightFrom.x - x;
  const dy = -(lightFrom.y - y);
  const L = Math.hypot(dx, dy) || 1;
  const R = px(r);
  return (
    <Stage3D lights={false}>
      <ambientLight color="#3B2BC8" intensity={0.22} />
      <directionalLight position={[(dx / L) * 6, (dy / L) * 6, 3.5]} color="#FFB08A" intensity={10} />
      <directionalLight position={[-(dx / L) * 5, -(dy / L) * 5, 2]} color="#34E8F5" intensity={0.55} />
      <group position={to3(x, y)} scale={[kick, kick, kick]} rotation={[0.32, 0, 0.16]}>
        <group rotation={[0, spin, 0]}>
          <mesh>
            <sphereGeometry args={[R, 64, 44]} />
            <meshStandardMaterial map={tex.color} emissiveMap={tex.lights} emissive="#FFFFFF" emissiveIntensity={lights} roughness={0.8} metalness={0.02} />
          </mesh>
          <mesh>
            <sphereGeometry args={[R * 1.014, 48, 32]} />
            <meshStandardMaterial map={tex.clouds} transparent opacity={0.5} depthWrite={false} roughness={0.85} />
          </mesh>
          {ring ? (
            <>
              {/* space elevator to the ring */}
              <mesh position={[R * 1.19, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[R * 0.006, R * 0.006, R * 0.38, 8]} />
                <meshStandardMaterial color="#E4DEFF" emissive="#FFC872" emissiveIntensity={0.6} roughness={0.7} />
              </mesh>
            </>
          ) : null}
        </group>
        {ring ? (
          <group rotation={[Math.PI / 2, 0, spin * 0.6]}>
            <mesh>
              <torusGeometry args={[R * 1.38, R * 0.02, 12, 180]} />
              <meshStandardMaterial color="#B3A4F5" emissive="#6E5BD0" emissiveIntensity={0.35} roughness={0.7} />
            </mesh>
            <mesh>
              <torusGeometry args={[R * 1.46, R * 0.006, 8, 180]} />
              <meshStandardMaterial color="#34E8F5" emissive="#34E8F5" emissiveIntensity={0.8} roughness={0.7} />
            </mesh>
            {Array.from({ length: 6 }, (_, i) => {
              const a = (i / 6) * Math.PI * 2;
              return (
                <mesh key={i} position={[Math.cos(a) * R * 1.38, Math.sin(a) * R * 1.38, 0]} rotation={[0, 0, a]}>
                  <boxGeometry args={[R * 0.09, R * 0.05, R * 0.07]} />
                  <meshStandardMaterial color="#F2EAD3" emissive="#FFC872" emissiveIntensity={0.7} roughness={0.7} />
                </mesh>
              );
            })}
          </group>
        ) : null}
      </group>
    </Stage3D>
  );
};

/** 2D atmosphere rim drawn over the 3D planet. */
export const Atmosphere: React.FC<{ x: number; y: number; r: number; opacity?: number }> = ({ x, y, r, opacity = 1 }) => {
  const R = r * 1.1;
  return (
    <div
      style={{
        position: "absolute",
        left: x - R,
        top: y - R,
        width: R * 2,
        height: R * 2,
        borderRadius: R,
        opacity,
        background: "radial-gradient(closest-side, rgba(52,232,245,0) 86%, rgba(52,232,245,0.5) 90.5%, rgba(52,232,245,0.14) 95%, rgba(52,232,245,0) 100%)",
      }}
    />
  );
};
