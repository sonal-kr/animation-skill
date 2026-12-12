/**
 * S55 · Fleets In Taiwan (global 30765–31290, offset 30765) — the missile's chip morphs into Taiwan's outline on a
 * night map of the island and the strait. "most of the world's most advanced chips": violet chip routes leave the
 * island for every edge of the world. "come from one company": one spot flares (Hsinchu's science park), the other
 * lights dim. "in Taiwan": the island glows, TAIWAN lettering. "TSMC": a plain-text tag. "running fleets of them":
 * one continuous zoom down into the park; the main fab's roof is cut away and rows of machines light in a wave.
 * whip(left) across the strait to Shenzhen.
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, springAt, springTrack, ImpactBurst } from "../../../components/hybrid-kit";
import { Grade, SVG } from "../props/cine";
import { NightSea, Island, CityLights, ChipRoutes, CompanyTag, Campus, mapXY, smoothClosed, TAIWAN, HSINCHU } from "../props/taiwan";
import { FONT } from "../props/cine";
import { P14, W14 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const CAM0 = { lz: 0, fx: 1060, fy: 560 };
const H = mapXY(HSINCHU);
/** Taiwan's outline on screen at frame 0 (matchMorph target) */
export const S55_ISLAND_PATH = smoothClosed(TAIWAN.map((ll) => { const q = mapXY(ll); return { x: 960 + (q.x - CAM0.fx), y: 540 + (q.y - CAM0.fy) }; }));

export const S55FleetsInTaiwan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P14.S55.offset;
  const L = (g: number) => g - o;
  const t = frame + 4000;

  const cam = springTrack(frame, fps, [
    { frame: 0, value: CAM0 },
    { frame: L(W14.most) - 14, value: { lz: Math.log(0.8), fx: 1030, fy: 560 } },
    { frame: L(W14.one) - 8, value: { lz: Math.log(1.12), fx: 1070, fy: 480 } },
    { frame: L(W14.tsmc) - 12, value: { lz: Math.log(1.4), fx: 1130, fy: 410 } },
    { frame: L(W14.running) - 24, value: { lz: Math.log(22), fx: H.x, fy: H.y }, preset: "TACTILE_WEIGHT" },
  ]);
  const z = Math.exp(cam.lz) * (1 + 0.003 * Math.sin(frame / 43));
  const mapT = `translate(${960 - cam.fx * z} ${540 - cam.fy * z}) scale(${z})`;
  const toScreen = (p: { x: number; y: number }) => ({ x: 960 + (p.x - cam.fx) * z, y: 540 + (p.y - cam.fy) * z });

  const routeP = interpolate(frame, [L(W14.most) - 4, L(W14.chips2) + 20], [0, 1], clamp);
  const routeO = interpolate(frame, [L(W14.running) - 30, L(W14.running) - 10], [1, 0], clamp);
  const dim = interpolate(frame, [L(W14.one) - 2, L(W14.one) + 18], [0, 1], clamp);
  const isle = interpolate(frame, [L(W14.taiwan) - 6, L(W14.taiwan) + 10, L(W14.taiwan) + 60], [0, 1, 0.5], clamp);
  const lightsO = interpolate(z, [3, 7], [1, 0], clamp);
  const campusO = interpolate(z, [4, 10], [0, 1], clamp);
  const fleetOn = interpolate(frame, [L(W14.running) - 2, L(W14.fleets) + 28], [0, 1], clamp);
  const word = springAt(frame, fps, "SNAPPY_POP", L(W14.taiwan) - 4);
  const wordO = interpolate(frame, [L(W14.running) - 30, L(W14.running) - 14], [1, 0], clamp);
  const tagP = springAt(frame, fps, "SNAPPY_POP", L(W14.tsmc) - 4) * interpolate(frame, [L(W14.running) - 26, L(W14.running) - 12], [1, 0], clamp);
  const tagType = interpolate(frame, [L(W14.tsmc) + 4, L(W14.tsmcEnd) + 10], [0, 1], clamp);
  const ring = interpolate(frame, [L(W14.one) - 2, L(W14.one) + 40], [0, 1], clamp);
  const hs = toScreen(H);

  return (
    <TactileStage mode="voidNight" baseColor="#040A18" palette={{ shadow: "#02050C", accents: ["#7ADAB8", "#B46BFF", "#FFD49A"] }} vignette={0.55} grain={0.05}>
      <DepthLayer depth="subject">
        <svg width={1920} height={1080} style={SVG}>
          <g transform={mapT}>
            <NightSea t={t} />
            <Island glow={isle} />
            <CityLights t={t} o={lightsO} dim={dim} />
            <Campus c={H} o={campusO} wave={frame * 0.16} on={fleetOn} t={t} />
            <ChipRoutes from={H} p={routeP} flow={frame} o={routeO * lightsO} />
            {/* "one company": a flare + ring at the park */}
            {ring > 0 && ring < 1 ? <circle cx={H.x} cy={H.y} r={10 + 70 * ring} fill="none" stroke="#E6D2FF" strokeWidth={3} opacity={1 - ring} /> : null}
            <circle cx={H.x} cy={H.y} r={14} fill="#FFFFFF" opacity={0.85 * dim * lightsO} />
            <circle cx={H.x} cy={H.y} r={44} fill="#C99BFF" opacity={0.35 * dim * lightsO} style={{ filter: "blur(10px)" }} />
            {/* TAIWAN lettering over the eastern sea */}
            <g opacity={Math.min(1, word) * wordO} transform={`translate(1400 590) scale(${0.85 + 0.15 * Math.min(1.08, word)})`}>
              <text x={0} y={0} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={72} letterSpacing={18} fill="#E8FFF6">TAIWAN</text>
              <rect x={-150} y={20} width={300} height={4} rx={2} fill="#7ADAB8" opacity={0.7} />
            </g>
          </g>
          <CompanyTag x={hs.x + 470} y={hs.y - 210} at={hs} name="TSMC" town="Hsinchu, Taiwan" p={tagP} type={tagType} color="#C99BFF" />
        </svg>
        <ImpactBurst at={L(W14.one) - 2} x={hs.x} y={hs.y} color="#E6D2FF" radius={200} particles={8} seed="s55one" />
      </DepthLayer>
      <DepthLayer depth="foreground">
        <Grade shadows="#020814" highlights="#D8F4FF" strength={0.18} />
      </DepthLayer>
    </TactileStage>
  );
};
