/**
 * S45 · Not Alone (global 26570–27128, offset 26570) — a dark graphite studio, the machine on a low round stage.
 * The whip arrives in near darkness; "Here's the real secret": a single spotlight clicks on and the camera creeps in.
 * "ASML doesn't build this machine alone": the plain-text ASML band glows, then on "alone" the machine comes apart
 * along its parting lines (a heavy exploded view: light source, frame, optics, vacuum, electronics, wafer stage,
 * robotics, isolation), tags cascade in (flags only where the supplier country is well known: optics DE, light source
 * US, frame NL). "It assembles parts from about 5,000 suppliers": every module sheds a spray of small parts and the
 * counter climbs to ≈ 5,000; the modules fade to ghosts while the parts settle into one round cloud.
 * matchMorph(the cloud's rim → the globe) → S46.
 */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, springAt, springTrack, ImpactBurst, rgba } from "../../../components/hybrid-kit";
import { Grade, SVG, Motes, FONT } from "../props/cine";
import { Pill, commas } from "../props/camera";
import { ExplodedMachine, MODULES, moduleCentre, PartTag, BITS, BitGlyph } from "../props/exploded";
import { P12, W12 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const MS = 0.7, MX = 960 - 750 * MS, MY = 800;
export const S45_CLOUD = { x: 960, y: 540, r: 330 };
export const S45_CLOUD_PATH = (() => {
  const { x, y, r } = S45_CLOUD;
  return `M ${x - r} ${y} A ${r} ${r} 0 1 1 ${x + r} ${y} A ${r} ${r} 0 1 1 ${x - r} ${y} Z`;
})();

export const S45NotAlone: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P12.S45.offset;
  const L = (g: number) => g - o;
  const t = frame + 1300;

  // ── camera ──
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 1.3, fx: 960, fy: 600 } },
    { frame: L(W12.heres), value: { z: 1.4, fx: 960, fy: 590 } },
    { frame: L(W12.alone) - 2, value: { z: 0.9, fx: 960, fy: 560 } },
    { frame: L(W12.about) - 10, value: { z: 1.0, fx: 960, fy: 540 } },
  ]);
  const z = cam.z * (1 + 0.003 * Math.sin(frame / 39));
  const world: React.CSSProperties = { transform: `translate(${960 - cam.fx * z}px, ${540 - cam.fy * z}px) scale(${z})`, transformOrigin: "0 0" };
  const toScreen = (p: { x: number; y: number }) => ({ x: 960 + (p.x - cam.fx) * z, y: 540 + (p.y - cam.fy) * z });

  // ── light ──
  const spot = interpolate(frame, [L(W12.heres) - 4, L(W12.heres)], [0, 1], clamp);
  const band = interpolate(frame, [L(W12.asml) - 4, L(W12.asml) + 10, L(W12.alone)], [0, 1, 0.4], clamp);

  // ── the burst: anticipation squeeze, then a heavy slam apart ──
  const BURST = L(W12.alone) + 2;
  const squeeze = interpolate(frame, [BURST - 6, BURST], [0, 1], clamp) * (frame < BURST ? 1 : 0);
  const burst = springAt(frame, fps, "HEAVY_SLAM", BURST) - 0.05 * squeeze;
  const tagP = MODULES.map((_, i) => springAt(frame, fps, "SNAPPY_POP", BURST + 12 + i * 4));

  // ── 5,000 suppliers: the spray of parts settles into a round cloud ──
  const SPRAY = L(W12.assembles) - 4;
  const count = interpolate(frame, [L(W12.about), L(W12.suppliers) + 4], [0, 5000], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 2) });
  const ghost = interpolate(frame, [L(W12.n5000), L(W12.suppliersEnd) - 4], [1, 0.04], clamp);
  const tagsOut = interpolate(frame, [L(W12.parts) - 6, L(W12.parts) + 10], [1, 0], clamp);
  const rim = interpolate(frame, [L(W12.suppliers) + 6, P12.S45.duration - 30], [0, 1], clamp);

  const logo = (
    <g>
      <text x={0} y={42} fontFamily={FONT} fontWeight={900} fontSize={44} letterSpacing={8} fill="#FFFFFF">ASML</text>
      {band > 0.01 ? <rect x={-14} y={-2} width={190} height={58} rx={12} fill="#FFFFFF" opacity={0.25 * band} /> : null}
    </g>
  );

  return (
    <TactileStage mode="voidNight" baseColor="#080A14" palette={{ shadow: "#04050C", accents: ["#9FD8FF", "#B46BFF", "#FFD27A"] }} vignette={0.6} grain={0.05}>
      <DepthLayer depth="subject">
        <AbsoluteFill style={world}>
          <svg width={1920} height={1080} style={SVG}>
            <defs>
              <linearGradient id="s45-wall" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#0A0C18" />
                <stop offset="1" stopColor="#161A2C" />
              </linearGradient>
              <linearGradient id="s45-cone" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#E6ECFF" stopOpacity="0.32" />
                <stop offset="1" stopColor="#E6ECFF" stopOpacity="0.04" />
              </linearGradient>
              <radialGradient id="s45-pool">
                <stop offset="0" stopColor="#DDE6FF" stopOpacity="0.5" />
                <stop offset="1" stopColor="#DDE6FF" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect x={-600} y={-400} width={3120} height={MY + 400} fill="url(#s45-wall)" />
            <rect x={-600} y={MY} width={3120} height={900} fill="#0E1120" />
            {/* a faint grid on the studio floor */}
            {Array.from({ length: 13 }, (_, i) => (
              <line key={i} x1={960 + (i - 6) * 160} y1={MY + 10} x2={960 + (i - 6) * 520} y2={1700} stroke="#2A3050" strokeWidth={2} opacity={0.5} />
            ))}
            {[0, 1, 2, 3].map((i) => <line key={`h${i}`} x1={-600} y1={MY + 40 + i * i * 40} x2={2520} y2={MY + 40 + i * i * 40} stroke="#2A3050" strokeWidth={2} opacity={0.4} />)}
            {/* the spotlight */}
            <g opacity={0.15 + 0.85 * spot}>
              <polygon points={`880,-200 1040,-200 ${960 + 820},${MY + 40} ${960 - 820},${MY + 40}`} fill="url(#s45-cone)" />
              <ellipse cx={960} cy={MY + 30} rx={860} ry={110} fill="url(#s45-pool)" />
            </g>
            {/* the round stage */}
            <ellipse cx={960} cy={MY + 26} rx={720} ry={64} fill="#1C2034" />
            <ellipse cx={960} cy={MY + 16} rx={720} ry={60} fill="#262B44" />
            <ellipse cx={960} cy={MY + 16} rx={720} ry={60} fill="none" stroke="#9FD8FF" strokeOpacity={0.35 * spot} strokeWidth={3} />
            {/* the machine, then its modules apart */}
            <g opacity={ghost}>
              <ExplodedMachine x={MX} y={MY} s={MS} burst={Math.max(0, burst)} t={t} logo={logo} glow={0.4 + 0.6 * spot} />
            </g>
            {/* the parts leaving every module for the cloud */}
            {BITS.map((b, i) => {
              const k = interpolate(frame, [SPRAY + b.delay, SPRAY + b.delay + 50], [0, 1], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 3) });
              if (k <= 0) return null;
              const from = moduleCentre(MODULES[b.m], MX, MY, MS, Math.max(0, burst));
              const to = { x: S45_CLOUD.x + Math.cos(b.ang) * b.rad * S45_CLOUD.r, y: S45_CLOUD.y + Math.sin(b.ang) * b.rad * S45_CLOUD.r };
              const arc = Math.sin(k * Math.PI) * 120;
              const x = from.x + (to.x - from.x) * k + Math.cos(b.ang + 1.3) * arc;
              const y = from.y + (to.y - from.y) * k + Math.sin(b.ang + 1.3) * arc;
              const tw = 0.75 + 0.25 * Math.sin(t * 0.2 + i);
              return <BitGlyph key={i} x={x} y={y} kind={b.kind} size={b.size * (1 - 0.35 * k)} color={b.hue} o={Math.min(1, k * 4) * tw} spin={k * 200 + i * 17} />;
            })}
            {rim > 0.01 ? <circle cx={S45_CLOUD.x} cy={S45_CLOUD.y} r={S45_CLOUD.r + 8} fill="none" stroke="#9FD8FF" strokeWidth={4} opacity={0.6 * rim} strokeDasharray={`${2 * Math.PI * (S45_CLOUD.r + 8) * rim} 9999`} /> : null}
            {rim > 0.01 ? <circle cx={S45_CLOUD.x} cy={S45_CLOUD.y} r={S45_CLOUD.r} fill={rgba("#1A3A6A", 0.25 * rim)} /> : null}
            {/* tags */}
            <g opacity={tagsOut}>
              {MODULES.map((m, i) => {
                const c = moduleCentre(m, MX, MY, MS, Math.max(0, burst));
                return <PartTag key={m.id} x={c.x + m.tag.x} y={c.y + m.tag.y} at={c} label={m.label} flag={m.flag} p={tagP[i]} />;
              })}
            </g>
            <Motes seed="s45m" n={30} color="#DDE6FF" t={t} area={{ x: 300, y: 0, w: 1320, h: MY }} size={2} opacity={0.3 * spot} />
          </svg>
          <ImpactBurst at={BURST + 3} x={960} y={MY - 280} color="#9FD8FF" radius={520} flatten={0.7} particles={18} seed="s45burst" />
        </AbsoluteFill>
      </DepthLayer>
      <DepthLayer depth="foreground">
        <Pill frame={frame} fps={fps} at={L(W12.asml) - 2} out={L(W12.alone) - 4} x={toScreen({ x: 960, y: 240 }).x} y={toScreen({ x: 960, y: 240 }).y} color="#E8F2FF" bg="rgba(10,14,30,0.9)" size={44}>
          doesn’t build it alone
        </Pill>
        <Pill frame={frame} fps={fps} at={L(W12.about) - 2} x={960} y={110} color="#FFE2B0" bg="rgba(10,14,30,0.92)" size={50} mono>
          {count >= 4999.5 ? "≈ 5,000" : commas(count)} suppliers
        </Pill>
        <Grade shadows="#060A1C" highlights="#E6ECFF" strength={0.2} />
      </DepthLayer>
    </TactileStage>
  );
};
