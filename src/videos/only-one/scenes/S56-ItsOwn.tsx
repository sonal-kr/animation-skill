/**
 * S56 · Its Own (global 31260–31935, offset 31260) — the whip lands in a Shenzhen backstreet at night: magenta haze,
 * lit towers, shophouses with abstract neon, a wet road, an anonymous grey block with frosted windows. "So China tried
 * to build its own": inside the frosted glass a violet outline of a machine draws itself, window by window; a CN tag
 * pops. "In late 2025… reported": a report band slides up (no outlet named on screen). "a secret prototype": the
 * camera closes in and the roller shutter rolls down, light leaking under it. "in Shenzhen": the tag types the city.
 * "built partly with former ASML engineers": silhouettes move behind the glass; two of four get "former ASML" tags.
 * zDive through the centre window into the lab.
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig, AbsoluteFill } from "remotion";
import { TactileStage, DepthLayer, springAt, springTrack, rgba } from "../../../components/hybrid-kit";
import { Grade, SVG, FONT, Motes } from "../props/cine";
import { Pill } from "../props/camera";
import { FlagArt } from "../props/chess";
import { NeonSky, Shophouses, GreyBlock, BuildOutline, FrostedFigure, WetStreet, Scooter, winRect } from "../props/shenzhen";
import { P14, W14 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
/** the window the zDive goes through (row 1, col 2) */
const DIVE = (() => { const w = winRect(1, 2); return { x: w.x + w.w / 2, y: w.y + w.h / 2 }; })();
export const S56_DIVE_Z = 3.0;

const FIGS = [
  { r: 0, c: 1, tag: true, phase: 0 },
  { r: 1, c: 3, tag: false, phase: 2 },
  { r: 1, c: 0, tag: true, phase: 4 },
  { r: 2, c: 4, tag: false, phase: 1 },
];

export const S56ItsOwn: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P14.S56.offset;
  const L = (g: number) => g - o;
  const t = frame + 5000;

  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 1.0, fx: 900, fy: 560 } },
    { frame: L(W14.build) - 14, value: { z: 1.08, fx: 1180, fy: 540 } },
    { frame: L(W14.secret) - 16, value: { z: 1.3, fx: 1330, fy: 590 } },
    { frame: L(W14.built) - 10, value: { z: 1.5, fx: 1330, fy: 480 } },
    { frame: L(W14.engineers) - 4, value: { z: S56_DIVE_Z, fx: DIVE.x, fy: DIVE.y }, preset: "TACTILE_WEIGHT" },
  ]);
  const z = cam.z * (1 + 0.003 * Math.sin(frame / 39));
  const world: React.CSSProperties = { transform: `translate(${960 - cam.fx * z}px, ${540 - cam.fy * z}px) scale(${z})`, transformOrigin: "0 0" };
  const toScreen = (p: { x: number; y: number }) => ({ x: 960 + (p.x - cam.fx) * z, y: 540 + (p.y - cam.fy) * z });

  const glow = interpolate(frame, [L(W14.so) - 10, L(W14.build), L(W14.prototype), L(W14.prototype) + 20], [0.35, 0.7, 0.75, 1], clamp);
  const build = interpolate(frame, [L(W14.build) - 6, L(W14.ownEnd) + 40], [0, 1], clamp);
  const shut = interpolate(frame, [L(W14.secret) - 4, L(W14.prototype) + 30], [0, 1], { ...clamp, easing: (k) => k * k * (3 - 2 * k) });
  const figO = interpolate(frame, [L(W14.built) - 30, L(W14.built)], [0, 1], clamp);

  // ── tags ──
  const tagP = springAt(frame, fps, "SNAPPY_POP", L(W14.china) - 2);
  const city = "Shenzhen, China";
  const cityN = Math.round(city.length * interpolate(frame, [L(W14.shenzhen) - 4, L(W14.shenzhenEnd) + 6], [0, 1], clamp));
  const tagOut = interpolate(frame, [L(W14.engineers) - 10, L(W14.engineers) + 6], [1, 0], clamp);
  const band = springAt(frame, fps, "TACTILE_WEIGHT", L(W14.late) - 6) * interpolate(frame, [L(W14.engineers) - 6, L(W14.engineers) + 10], [1, 0], clamp);
  const seg = (a: string, from: number, to: number) => a.slice(0, Math.round(a.length * interpolate(frame, [from, to], [0, 1], clamp)));
  const s1 = seg("LATE 2025", L(W14.late) - 2, L(W14.y2025End));
  const s2 = seg("\u00a0·\u00a0SECRET PROTOTYPE", L(W14.secret) - 4, L(W14.prototype) + 30);
  const s3 = seg("\u00a0·\u00a0SHENZHEN", L(W14.shenzhen) - 2, L(W14.shenzhenEnd));

  return (
    <TactileStage mode="magentaPlasma" baseColor="#0A0620" palette={{ shadow: "#05030C", accents: ["#FF4AD8", "#4AE8FF", "#B46BFF"] }} vignette={0.55} grain={0.06}>
      <DepthLayer depth="subject">
        <AbsoluteFill style={world}>
          <svg width={1920} height={1080} style={SVG}>
            <NeonSky t={t} />
            <Shophouses t={t} />
            <GreyBlock glow={glow} shut={shut} t={t} />
            <BuildOutline build={build} glow={glow} id="s56" />
            {FIGS.map((f, i) => (
              <FrostedFigure key={i} r={f.r} c={f.c} dx={18 * Math.sin(frame / 40 + f.phase)} o={figO} />
            ))}
            <WetStreet t={t} />
            <Scooter x={640} y={960} s={1.1} />
            {/* street lamp */}
            <g>
              <rect x={858} y={420} width={10} height={560} fill="#1A1424" />
              <path d="M 863 424 Q 870 400 920 404" fill="none" stroke="#1A1424" strokeWidth={8} />
              <ellipse cx={928} cy={410} rx={22} ry={8} fill="#FFE2B0" />
              <path d="M 910 414 L 800 980 L 1060 980 L 946 414 Z" fill="#FFD49A" opacity={0.07} style={{ filter: "blur(10px)" }} />
            </g>
          </svg>
          <Motes seed="s56m" n={50} color="#FF9AE8" t={t} area={{ x: 0, y: 200, w: 1920, h: 800 }} size={2.2} opacity={0.35} />
        </AbsoluteFill>
      </DepthLayer>
      <DepthLayer depth="foreground">
        {/* "former ASML" tags over two of the four silhouettes */}
        {FIGS.filter((f) => f.tag).map((f, i) => {
          const w = winRect(f.r, f.c);
          const p = toScreen({ x: w.x + w.w / 2, y: w.y - 22 });
          return (
            <Pill key={i} frame={frame} fps={fps} at={L(W14.former) + i * 6} out={L(W14.engineers) + 2} x={p.x} y={p.y} color="#E6D2FF" bg="rgba(20,8,40,0.9)" size={30}>
              former ASML
            </Pill>
          );
        })}
        {/* location tag: CN flag + city */}
        {tagP > 0.01 ? (
          <svg width={1920} height={1080} style={SVG} opacity={Math.min(1, tagP * 1.5) * tagOut}>
            <g transform={`translate(150 150) scale(${Math.min(1.06, tagP)})`}>
              <rect x={6} y={10} width={430} height={96} rx={22} fill="#05040C" opacity={0.35} />
              <rect x={0} y={0} width={430} height={96} rx={22} fill="rgba(16,8,30,0.92)" stroke="#FF6A7A" strokeWidth={3} />
              <g transform="translate(26 26)">
                <rect x={-2} y={-2} width={70} height={48} rx={6} fill="#0A0A10" />
                <FlagArt f="CN" w={66} h={44} />
              </g>
              <text x={112} y={62} fontFamily={FONT} fontWeight={900} fontSize={36} letterSpacing={1} fill="#FFFFFF">{cityN > 0 ? city.slice(0, cityN) : "China"}</text>
            </g>
          </svg>
        ) : null}
        {/* the report band */}
        {band > 0.01 ? (
          <div style={{ position: "absolute", left: 0, right: 0, top: 952 + (1 - band) * 140, height: 84, background: "linear-gradient(90deg, rgba(8,4,16,0.94), rgba(20,8,34,0.9))", borderTop: `3px solid ${rgba("#FF4A5A", 0.8)}`, display: "flex", alignItems: "center", fontFamily: FONT, fontWeight: 900, color: "#FFFFFF", fontSize: 40, letterSpacing: 2 }}>
            <div style={{ background: "#E8303E", padding: "8px 22px", marginLeft: 120, marginRight: 30, borderRadius: 10, fontSize: 32, letterSpacing: 4 }}>REPORT</div>
            <span>{s1}</span>
            <span style={{ color: "#E6D2FF" }}>{s2}</span>
            <span>{s3}</span>
          </div>
        ) : null}
        <Grade shadows="#0A0414" highlights="#FFD8F4" strength={0.2} />
      </DepthLayer>
    </TactileStage>
  );
};
