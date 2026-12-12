/**
 * S46 · Exactly One (global 27098–27435, offset 27098) — the parts' cloud becomes the night side of the Earth, floating
 * in space: ~1,800 supplier lights on real land (the visible face of ≈ 5,000), violet supply arcs flowing to one pin at
 * Veldhoven. "And for the hardest parts": the globe turns, every light greys out. "there is exactly one company":
 * one red flare at a time, mirrors (Oberkochen), laser (Ditzingen), light source (San Diego), each tagged ONLY ONE;
 * "in the world that can make them": three more unnamed red points, a slow push. whip(right) → S47.
 */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, springAt, springTrack, ImpactBurst, rand } from "../../../components/hybrid-kit";
import { Grade, SVG } from "../props/cine";
import { Pill } from "../props/camera";
import { WorldGlobe, GlobePin, PLACES, projectLonLat, type LL } from "../props/globe";
import { SupplierLights, OnlyOneFlare, OnlyOneTag } from "../props/suppliers";
import { S45_CLOUD } from "./S45-NotAlone";
import { P12, W12 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const G = { x: S45_CLOUD.x, y: S45_CLOUD.y, r: S45_CLOUD.r, lat0: 30 };
const HARD: { ll: LL; label: string; word: number; tag: { x: number; y: number } }[] = [
  { ll: PLACES.oberkochen, label: "mirrors", word: W12.exactly, tag: { x: 330, y: -150 } },
  { ll: PLACES.ditzingen, label: "laser", word: W12.one, tag: { x: 360, y: 40 } },
  { ll: PLACES.sanDiego, label: "light source", word: W12.company, tag: { x: -330, y: 120 } },
];
const MORE: LL[] = [[-71.5, 42.4], [8.5, 47.3], [-2.2, 53.4]];
const STARS = Array.from({ length: 140 }, (_, i) => ({ x: rand(`s46x${i}`) * 2400 - 240, y: rand(`s46y${i}`) * 1400 - 160, r: 0.6 + rand(`s46r${i}`) * 1.6, b: rand(`s46b${i}`) }));

export const S46ExactlyOne: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P12.S46.offset;
  const L = (g: number) => g - o;
  const t = frame + 1700;

  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 1.0, fx: 960, fy: 540 } },
    { frame: L(W12.exactly) - 10, value: { z: 1.14, fx: 900, fy: 520 } },
  ]);
  const z = cam.z * (1 + 0.003 * Math.sin(frame / 35));
  const world: React.CSSProperties = { transform: `translate(${960 - cam.fx * z}px, ${540 - cam.fy * z}px) scale(${z})`, transformOrigin: "0 0" };

  const lon0 = interpolate(frame, [0, P12.S46.duration], [-44, -30]);
  const on = interpolate(frame, [0, 26], [0.55, 1], clamp);
  const dim = interpolate(frame, [L(W12.hardest) - 4, L(W12.parts2) + 6], [0, 1], clamp);
  const arcs = interpolate(frame, [0, 20], [0.4, 1], clamp);
  const at = (ll: LL) => {
    const p = projectLonLat(ll[0], ll[1], lon0, G.lat0, G.r);
    return { x: G.x + p.x, y: G.y + p.y, front: p.front };
  };
  const hardP = HARD.map((h) => springAt(frame, fps, "SNAPPY_POP", L(h.word) - 4));
  const moreP = MORE.map((_, i) => springAt(frame, fps, "SNAPPY_POP", L(W12.world) - 6 + i * 4));
  const hub = at(PLACES.veldhoven);

  return (
    <TactileStage mode="voidNight" baseColor="#03040C" palette={{ shadow: "#020308", accents: ["#5BE0FF", "#B46BFF", "#FF4A5A"] }} vignette={0.55} grain={0.05}>
      <DepthLayer depth="farSky">
        <svg width={1920} height={1080} style={SVG}>
          {STARS.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#E6ECFF" opacity={0.25 + 0.5 * s.b * (0.8 + 0.2 * Math.sin(t * 0.07 + i))} />)}
        </svg>
      </DepthLayer>
      <DepthLayer depth="subject">
        <AbsoluteFill style={world}>
          <svg width={1920} height={1080} style={SVG}>
            {/* atmosphere */}
            <circle cx={G.x} cy={G.y} r={G.r + 22} fill="none" stroke="#5BE0FF" strokeWidth={26} opacity={0.12} style={{ filter: "blur(10px)" }} />
            <circle cx={G.x} cy={G.y} r={G.r + 6} fill="none" stroke="#7FD8FF" strokeWidth={4} opacity={0.35} />
            <WorldGlobe id="s46" cx={G.x} cy={G.y} r={G.r} lon0={lon0} lat0={G.lat0} ocean="#0B1A3E" land="#1E2A50" lightDir={{ x: -0.6, y: -0.5 }} rim="#2A6A8A" grid={0.07} gloss={0} />
            <SupplierLights cx={G.x} cy={G.y} r={G.r} lon0={lon0} lat0={G.lat0} hub={PLACES.veldhoven} on={on} dim={dim} arcs={arcs} flow={t} />
            <GlobePin cx={G.x} cy={G.y} r={G.r} lon0={lon0} lat0={G.lat0} at={PLACES.veldhoven} size={0.8} drop={1} glow={1 - 0.6 * dim} squash={0} />
            {/* hard parts: red flares, with their lines into the pin */}
            {HARD.map((h, i) => {
              const p = at(h.ll);
              if (p.front < 0.05 || hardP[i] <= 0.01) return null;
              return (
                <g key={h.label}>
                  <path d={`M ${p.x} ${p.y} Q ${(p.x + hub.x) / 2} ${Math.min(p.y, hub.y) - 60} ${hub.x} ${hub.y - 40}`} fill="none" stroke="#FF6A7A" strokeWidth={2.5} strokeDasharray="7 8" strokeDashoffset={-t * 2} opacity={0.8 * Math.min(1, hardP[i])} />
                  <OnlyOneFlare x={p.x} y={p.y} p={hardP[i]} t={t + i * 13} />
                </g>
              );
            })}
            {MORE.map((ll, i) => {
              const p = at(ll);
              return p.front > 0.05 ? <OnlyOneFlare key={i} x={p.x} y={p.y} p={moreP[i]} t={t + 20 + i * 9} size={0.7} /> : null;
            })}
            {HARD.map((h, i) => {
              const p = at(h.ll);
              return <OnlyOneTag key={h.label} x={p.x + h.tag.x} y={p.y + h.tag.y} at={p} label={h.label} p={hardP[i]} />;
            })}
          </svg>
          {HARD.map((h, i) => {
            const p = at(h.ll);
            return <ImpactBurst key={h.label} at={L(h.word) - 1} x={p.x} y={p.y} color="#FF6A7A" radius={90} flatten={0} particles={6} seed={`s46${i}`} />;
          })}
        </AbsoluteFill>
      </DepthLayer>
      <DepthLayer depth="foreground">
        <Pill frame={frame} fps={fps} at={0} out={L(W12.hardest) - 6} x={960} y={110} color="#FFE2B0" bg="rgba(8,10,24,0.92)" size={50} mono>
          ≈ 5,000 suppliers
        </Pill>
        <Pill frame={frame} fps={fps} at={L(W12.hardest) - 2} x={960} y={110} color="#FFD0D6" bg="rgba(24,8,14,0.92)" size={46}>
          the hardest parts
        </Pill>
        <Pill frame={frame} fps={fps} at={L(W12.world) + 6} x={960} y={985} color="#FFFFFF" bg="rgba(40,8,16,0.92)" size={46}>
          exactly one company in the world
        </Pill>
        <Grade shadows="#04081A" highlights="#E6ECFF" strength={0.2} />
      </DepthLayer>
    </TactileStage>
  );
};
