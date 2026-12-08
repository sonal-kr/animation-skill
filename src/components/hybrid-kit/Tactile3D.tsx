/**
 * Tactile3D.tsx — 3D building blocks for use inside <Stage3D> (React Three Fiber).
 * Matte tactile materials (roughness 0.65–0.85), tinted key/rim/hemisphere lighting,
 * extruded rounded geometry (including extruding the SAME SVG path a 2D layer uses — the
 * basis for 2D → 3D match-cuts), additive glow sprites and soft contact shadows (fake AO).
 *
 * Inside the ThreeCanvas pass data down as props (palette, colours) rather than relying on
 * DOM-side React context.
 */
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { TOKENS, light as lighten, type WorldPalette } from "./tokens";
import { ambientDrift, multiSquash, threePhaseEntry, type AmbientOptions, type EntryMode, type SpringPreset } from "./motionPhysics";

const L = TOKENS.lighting3D;

// ─── Lighting rig ────────────────────────────────────────────────────────────
export const TactileLights: React.FC<{
  palette: WorldPalette;
  rim?: string;
  keyIntensity?: number;
  rimIntensity?: number;
  keyColor?: string;
}> = ({ palette, rim, keyIntensity = 1.8, rimIntensity = 2.2, keyColor = L.key.color }) => {
  const rimColor = rim ?? palette.accents[0];
  const sky = lighten(palette.mid[palette.mid.length - 1] ?? palette.accents[0], 0.25);
  return (
    <>
      <hemisphereLight args={[sky, palette.shadow, 0.75]} />
      <directionalLight position={L.key.position as [number, number, number]} color={keyColor} intensity={keyIntensity} />
      <directionalLight position={L.rim.position as [number, number, number]} color={rimColor} intensity={rimIntensity} />
      <pointLight position={L.bounce.position as [number, number, number]} color={palette.mid[0]} intensity={0.45} distance={14} />
    </>
  );
};

// ─── Materials ───────────────────────────────────────────────────────────────
export const TactileMaterial: React.FC<{
  color: string;
  roughness?: number;
  metalness?: number;
  emissive?: string;
  emissiveIntensity?: number;
  opacity?: number;
  flatBands?: boolean;
}> = ({ color, roughness = 0.75, metalness = 0.02, emissive, emissiveIntensity = 0, opacity = 1, flatBands = false }) => {
  const gradientMap = useMemo(() => {
    if (!flatBands) return null;
    const data = new Uint8Array([90, 170, 255]);
    const t = new THREE.DataTexture(data, 3, 1, THREE.RedFormat);
    t.minFilter = THREE.NearestFilter;
    t.magFilter = THREE.NearestFilter;
    t.needsUpdate = true;
    return t;
  }, [flatBands]);
  if (flatBands && gradientMap) {
    return <meshToonMaterial color={color} gradientMap={gradientMap} emissive={emissive ?? "#000000"} emissiveIntensity={emissiveIntensity} transparent={opacity < 1} opacity={opacity} />;
  }
  const r = Math.max(0.65, Math.min(0.85, roughness));
  return (
    <meshStandardMaterial
      color={color}
      roughness={r}
      metalness={metalness}
      emissive={emissive ?? "#000000"}
      emissiveIntensity={emissiveIntensity}
      transparent={opacity < 1}
      opacity={opacity}
    />
  );
};

// ─── Geometry ────────────────────────────────────────────────────────────────
type V3 = [number, number, number];

export const RoundedSlab: React.FC<{
  size: V3;
  radius?: number;
  color: string;
  position?: V3;
  rotation?: V3;
  material?: Partial<React.ComponentProps<typeof TactileMaterial>>;
}> = ({ size, radius = 0.12, color, position, rotation, material }) => {
  const geo = useMemo(() => new RoundedBoxGeometry(size[0], size[1], size[2], 5, Math.min(radius, Math.min(...size) / 2 - 0.001)), [size, radius]);
  return (
    <mesh geometry={geo} position={position} rotation={rotation}>
      <TactileMaterial color={color} {...material} />
    </mesh>
  );
};

export const Capsule3D: React.FC<{ radius: number; length: number; color: string; position?: V3; rotation?: V3; material?: Partial<React.ComponentProps<typeof TactileMaterial>> }> = ({
  radius,
  length,
  color,
  position,
  rotation,
  material,
}) => (
  <mesh position={position} rotation={rotation}>
    <capsuleGeometry args={[radius, length, 8, 24]} />
    <TactileMaterial color={color} {...material} />
  </mesh>
);

export const Sphere3D: React.FC<{ radius: number; color: string; position?: V3; scale?: V3; material?: Partial<React.ComponentProps<typeof TactileMaterial>> }> = ({
  radius,
  color,
  position,
  scale,
  material,
}) => (
  <mesh position={position} scale={scale}>
    <sphereGeometry args={[radius, 40, 28]} />
    <TactileMaterial color={color} {...material} />
  </mesh>
);

const extrudeSettings = (depth: number, bevel: number): THREE.ExtrudeGeometryOptions => ({
  depth,
  bevelEnabled: true,
  bevelThickness: bevel,
  bevelSize: bevel,
  bevelSegments: TOKENS.material3D.extrusion.bevelSegments,
  curveSegments: TOKENS.material3D.extrusion.curveSegments,
});

/** Rounded regular polygon (sides ≥ 3) extruded with a soft bevel. */
export function roundedPolygonShape(sides: number, radius: number, corner: number): THREE.Shape {
  const pts = Array.from({ length: sides }, (_, i) => {
    const a = (i / sides) * Math.PI * 2 - Math.PI / 2;
    return new THREE.Vector2(Math.cos(a) * radius, Math.sin(a) * radius);
  });
  const shape = new THREE.Shape();
  pts.forEach((p, i) => {
    const prev = pts[(i - 1 + sides) % sides];
    const next = pts[(i + 1) % sides];
    const a = p.clone().add(prev.clone().sub(p).setLength(corner));
    const b = p.clone().add(next.clone().sub(p).setLength(corner));
    if (i === 0) shape.moveTo(a.x, a.y);
    else shape.lineTo(a.x, a.y);
    shape.quadraticCurveTo(p.x, p.y, b.x, b.y);
  });
  shape.closePath();
  return shape;
}

export const ExtrudedPolygon: React.FC<{
  sides: number;
  radius: number;
  corner?: number;
  depth?: number;
  color: string;
  position?: V3;
  rotation?: V3;
  material?: Partial<React.ComponentProps<typeof TactileMaterial>>;
}> = ({ sides, radius, corner = radius * 0.25, depth = radius * 0.3, color, position, rotation, material }) => {
  const geo = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(roundedPolygonShape(sides, radius, corner), extrudeSettings(depth, radius * 0.08));
    g.center();
    return g;
  }, [sides, radius, corner, depth]);
  return (
    <mesh geometry={geo} position={position} rotation={rotation}>
      <TactileMaterial color={color} {...material} />
    </mesh>
  );
};

/**
 * Extrude an SVG path `d` (1080p pixel units) into tactile 3D. Use the same `d` that a
 * 2D layer draws → a 2D silhouette can "inflate" into 3D on a match-cut.
 */
export const ExtrudedPath: React.FC<{
  d: string;
  /** extrusion depth in px */
  depthPx?: number;
  bevelPx?: number;
  color: string;
  position?: V3;
  rotation?: V3;
  /** 0..1 inflate progress — animates depth from flat to full */
  inflate?: number;
  material?: Partial<React.ComponentProps<typeof TactileMaterial>>;
}> = ({ d, depthPx = 60, bevelPx = 10, color, position, rotation, inflate = 1, material }) => {
  const geo = useMemo(() => {
    const data = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${d}"/></svg>`);
    const shapes = data.paths.flatMap((p) => SVGLoader.createShapes(p));
    const k = (2 * 10 * Math.tan((17.5 * Math.PI) / 180)) / 1080; // UNITS_PER_PX (stage camera)
    const g = new THREE.ExtrudeGeometry(shapes, extrudeSettings(depthPx * k, bevelPx * k));
    g.scale(k, -k, 1); // SVG y-down → world y-up
    g.center();
    return g;
  }, [d, depthPx, bevelPx]);
  return (
    <mesh geometry={geo} position={position} rotation={rotation} scale={[1, 1, Math.max(0.02, inflate)]}>
      <TactileMaterial color={color} {...material} />
    </mesh>
  );
};

// ─── Glow & shadow sprites ─────────────────────────────────────────────────────
function radialTexture(stops: { offset: number; alpha: number }[], color: string): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  const col = new THREE.Color(color);
  const rgb = `${Math.round(col.r * 255)},${Math.round(col.g * 255)},${Math.round(col.b * 255)}`;
  stops.forEach((s) => g.addColorStop(s.offset, `rgba(${rgb},${s.alpha})`));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Additive camera-facing glow plane (the 3D equivalent of <Glow/>). */
export const GlowSprite3D: React.FC<{ color: string; size: number; position?: V3; intensity?: number }> = ({ color, size, position, intensity = 1 }) => {
  const tex = useMemo(() => radialTexture(TOKENS.color.glow.radialStops, color), [color]);
  return (
    <sprite position={position} scale={[size, size, 1]}>
      <spriteMaterial map={tex} transparent opacity={intensity} blending={THREE.AdditiveBlending} depthWrite={false} />
    </sprite>
  );
};

/** Soft tinted ellipse under an object — doubles as ambient occlusion. */
export const ContactShadow3D: React.FC<{ color: string; width: number; position?: V3; opacity?: number; spread?: number }> = ({
  color,
  width,
  position = [0, 0, 0],
  opacity = 0.45,
  spread = 1,
}) => {
  const tex = useMemo(
    () =>
      radialTexture(
        [
          { offset: 0, alpha: 1 },
          { offset: 0.5, alpha: 0.55 },
          { offset: 1, alpha: 0 },
        ],
        color,
      ),
    [color],
  );
  return (
    <mesh position={position} rotation={[-Math.PI / 2, 0, 0]} scale={[width * spread, width * 0.36 * spread, 1]}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial map={tex} transparent opacity={opacity} depthWrite={false} />
    </mesh>
  );
};

// ─── Kinetic group (3D twin of KineticWrapper) ──────────────────────────────────
export const Kinetic3D: React.FC<{
  delay?: number;
  preset?: SpringPreset;
  mode?: EntryMode;
  /** start offset in world units for "appear" */
  from?: V3;
  ambient?: AmbientOptions | false;
  impacts?: number[];
  position?: V3;
  rotation?: V3;
  children: React.ReactNode;
}> = ({ delay = 0, preset = "HEAVY_SLAM", mode = "appear", from = [0, -1.2, 0], ambient = {}, impacts = [], position = [0, 0, 0], rotation = [0, 0, 0], children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // drive the 2D entry with a px proxy (100 px per world unit) then convert back
  const e = threePhaseEntry({ frame, fps, delay, preset, mode, from: { x: from[0] * 100, y: -from[1] * 100 }, pullPx: 15 });
  const amb = ambient ? ambientDrift(frame, fps, { bob: 4, ...ambient }) : { x: 0, y: 0, rotate: 0, scale: 1 };
  const sq = multiSquash(frame, fps, impacts);
  const s = e.scale * amb.scale;
  return (
    <group
      position={[position[0] + (e.x + amb.x) / 100, position[1] - (e.y + amb.y) / 100, position[2] + from[2] * (1 - e.snap)]}
      rotation={[rotation[0], rotation[1] + (amb.rotate * Math.PI) / 360, rotation[2] + (amb.rotate * Math.PI) / 180]}
      scale={[s * sq.scaleX, s * sq.scaleY, s * sq.scaleX]}
      visible={e.opacity > 0.01}
    >
      {children}
    </group>
  );
};
