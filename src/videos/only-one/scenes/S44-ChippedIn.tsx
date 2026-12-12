/**
 * S44 · Chipped In (global 25965–26600, offset 25965) — a private dining room at night, a long walnut table seen
 * from the host's seat (ASML's place card at the near end). The matchMorph lands on a leather bill folder on a silver
 * tray. "ASML's own customers chipped in": the folder flips open, the receipt unrolls toward us and drops over the
 * edge (the bill is that big: light source, mirrors, vacuum, stages, 15 years of R&D, TOTAL € BILLIONS). The three
 * guests' place cards light on their names, INTEL · SAMSUNG · TSMC, and each slides a stack of gold euro coins onto
 * the tray (Intel's the tallest). "billions of euros": coins rain onto the pile, PAID stamps the receipt. "just to make
 * sure the machine would exist": the pile melts into a violet hologram of the machine rising over the tray, which
 * turns solid on "exist". whip → S45.
 */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, springAt, springTrack, ImpactBurst } from "../../../components/hybrid-kit";
import { Grade, SVG, Motes } from "../props/cine";
import { Pill } from "../props/camera";
import { EuvMachine } from "../props/machine";
import { DiningRoom, DiningTable, Candle, Plate, PlaceCard, HighChair, Tray, BillFolder, Receipt, CoinStack, P, SEATS, TRAY, folderOutline } from "../props/dinner";
import { P12, W12 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const TRAY_P = P(TRAY.X, 0, TRAY.Z);
const CAM0 = { z: 2.7, fx: 960, fy: P(0, 0, 1100).y };
/** the folder outline on screen at frame 0 (matchMorph target) */
export const S44_FOLDER_PATH = (() => {
  const q = folderOutline().map((p) => ({ x: 960 + (p.x - CAM0.fx) * CAM0.z, y: 540 + (p.y - CAM0.fy) * CAM0.z }));
  return `M ${q.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" L ")} Z`;
})();

/** where each guest's stack lands on the tray */
const GUESTS = [
  { key: "intel" as const, name: "INTEL", word: W12.intel, n: 10, land: { X: -46, Z: 1215 }, color: "#5BB8FF" },
  { key: "samsung" as const, name: "SAMSUNG", word: W12.samsung, n: 4, land: { X: 30, Z: 1262 }, color: "#7FA8FF" },
  { key: "tsmc" as const, name: "TSMC", word: W12.tsmc, n: 5, land: { X: 64, Z: 1196 }, color: "#FF8A8A" },
];
const RAIN = Array.from({ length: 18 }, (_, i) => ({ X: -70 + ((i * 47) % 150), Z: 1180 + ((i * 31) % 90), d: i * 2.2 }));

export const S44ChippedIn: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P12.S44.offset;
  const L = (g: number) => g - o;
  const t = frame + 900;

  // ── camera ──
  const cam = springTrack(frame, fps, [
    { frame: 0, value: CAM0 },
    { frame: 14, value: { z: 1.0, fx: 960, fy: 560 } },
    { frame: L(W12.billions) - 14, value: { z: 1.32, fx: 960, fy: 610 } },
    { frame: L(W12.just) + 10, value: { z: 1.62, fx: 960, fy: TRAY_P.y - 110 } },
  ]);
  const z = cam.z * (1 + 0.003 * Math.sin(frame / 37));
  const world: React.CSSProperties = { transform: `translate(${960 - cam.fx * z}px, ${540 - cam.fy * z}px) scale(${z})`, transformOrigin: "0 0" };
  const toScreen = (p: { x: number; y: number }) => ({ x: 960 + (p.x - cam.fx) * z, y: 540 + (p.y - cam.fy) * z });

  // ── the bill ──
  const open = springAt(frame, fps, "SNAPPY_POP", 6);
  const unroll = interpolate(frame, [14, L(W12.customers) + 30], [0, 520], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 2) });
  const totalHi = interpolate(frame, [L(W12.billions) - 4, L(W12.billions) + 10], [0, 1], clamp);
  const paid = springAt(frame, fps, "HEAVY_SLAM", L(W12.euros) - 2);

  // ── the guests' stacks slide in ──
  const stacks = GUESTS.map((g, i) => {
    const go = springAt(frame, fps, "HEAVY_SLAM", L(g.word) - 6);
    const seat = SEATS[g.key];
    const X = interpolate(go, [0, 1], [seat.X * 0.8, g.land.X]);
    const Zs = seat.Z - (g.key === "samsung" ? 140 : 70);
    const Z = interpolate(go, [0, 1], [Zs, g.land.Z]);
    const hop = Math.sin(Math.min(1, go) * Math.PI) * 60;
    const appear = springAt(frame, fps, "SNAPPY_POP", L(g.word) - 12);
    const hi = interpolate(frame, [L(g.word) - 8, L(g.word) + 2, L(g.word) + 60], [0, 1, 0.35], clamp);
    const IMP = L(g.word) + 9;
    const sq = frame >= IMP ? Math.exp(-(frame - IMP) / 4) * Math.cos((frame - IMP) * 1.2) * 0.5 : 0;
    return { ...g, X, Z, hop, appear, hi, IMP, sq, i };
  });
  const lastImpact = (f: number) => {
    let v = 0;
    for (const s of stacks) if (f >= s.IMP) v = Math.max(v, Math.exp(-(f - s.IMP) / 5) * Math.sin((f - s.IMP) * 1.6));
    return v;
  };
  const jig = lastImpact(frame);
  // "billions": the pile grows
  const grow = interpolate(frame, [L(W12.billions), L(W12.euros) + 6], [0, 1], clamp);

  // ── the machine rises from the pile ──
  const rise = interpolate(frame, [L(W12.just) + 4, L(W12.machine) + 10], [0, 1], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 3) });
  const solid = springAt(frame, fps, "SNAPPY_POP", L(W12.exist) - 2);
  const consumed = interpolate(frame, [L(W12.just), L(W12.machine)], [0, 1], clamp);
  const MS = 0.27;
  const MX = TRAY_P.x - 750 * MS, MY = TRAY_P.y + 4;
  const MH = 660 * MS;

  return (
    <TactileStage mode="lavaHeat" baseColor="#1A0A10" palette={{ shadow: "#12060A", accents: ["#FFC24A", "#B46BFF", "#FF8A5A"] }} vignette={0.55} grain={0.05}>
      <DepthLayer depth="subject">
        <AbsoluteFill style={world}>
          <svg width={1920} height={1080} style={SVG}>
            <defs>
              <filter id="s44-holo" x="-20%" y="-20%" width="140%" height="140%">
                <feColorMatrix type="matrix" values="0.25 0.25 0.25 0 0.28  0.08 0.08 0.08 0 0.06  0.35 0.35 0.35 0 0.55  0 0 0 0.85 0" />
              </filter>
              <clipPath id="s44-rise"><rect x={MX - 40} y={MY - MH * rise - 6} width={1500 * MS + 80} height={MH * rise + 12} /></clipPath>
            </defs>
            <DiningRoom t={t} city={1} />
            <HighChair X={0} Z={2300} side={0} />
            <HighChair X={-600} Z={SEATS.intel.Z} side={-1} />
            <HighChair X={600} Z={SEATS.tsmc.Z} side={1} />
            <DiningTable />
            <Candle X={0} Z={1760} t={t} seed={1} gust={jig * 0.6} />
            <Candle X={-60} Z={1700} t={t} seed={2} gust={jig * 0.6} />
            <Candle X={60} Z={1700} t={t} seed={3} gust={jig * 0.6} />
            <Plate X={SEATS.samsung.X} Z={SEATS.samsung.Z} jig={jig * 0.4} />
            <Plate X={SEATS.intel.X} Z={SEATS.intel.Z} jig={jig * 0.6} />
            <Plate X={SEATS.tsmc.X} Z={SEATS.tsmc.Z} jig={jig * 0.6} />
            <Candle X={-200} Z={1620} t={t} seed={4} gust={jig * 0.6} />
            <Candle X={200} Z={1620} t={t} seed={5} gust={jig * 0.6} />
            <PlaceCard X={SEATS.samsung.X} Z={SEATS.samsung.Z - 120} name="SAMSUNG" hi={stacks[1].hi} color={GUESTS[1].color} />
            <PlaceCard X={SEATS.intel.X + 60} Z={SEATS.intel.Z - 90} name="INTEL" hi={stacks[0].hi} color={GUESTS[0].color} />
            <PlaceCard X={SEATS.tsmc.X - 60} Z={SEATS.tsmc.Z - 90} name="TSMC" hi={stacks[2].hi} color={GUESTS[2].color} />
            <Tray jig={jig} />
            {/* the guests' stacks (far ones first) */}
            {[...stacks].sort((a, b) => b.Z - a.Z).map((s) => (
              <CoinStack key={s.key} X={s.X} Z={s.Z} n={s.n * (1 + 0.8 * grow)} lift={s.hop} squash={s.sq} o={Math.min(1, s.appear) * (1 - consumed)} />
            ))}
            {/* coins raining onto the pile on "billions" */}
            {RAIN.map((c, i) => {
              const k = interpolate(frame, [L(W12.billions) + c.d, L(W12.billions) + c.d + 14], [0, 1], clamp);
              if (k <= 0 || k >= 1) return null;
              return <CoinStack key={i} X={c.X} Z={c.Z} n={1} lift={600 * (1 - k * k) + 30} o={1 - consumed} />;
            })}
            <BillFolder open={open} glow={interpolate(frame, [0, 24], [1, 0], clamp)} />
            <Receipt len={unroll} total={totalHi} paid={paid} />
            <PlaceCard X={SEATS.asml.X + 250} Z={SEATS.asml.Z} name="ASML" hi={0.25} color="#B46BFF" />
            {/* the machine rises over the tray: violet hologram → solid */}
            {rise > 0.001 ? (
              <g>
                <ellipse cx={TRAY_P.x} cy={TRAY_P.y} rx={230 * rise} ry={60 * rise} fill="#B46BFF" opacity={0.25 * (1 - solid * 0.6)} style={{ filter: "blur(10px)", mixBlendMode: "screen" }} />
                <g clipPath="url(#s44-rise)">
                  <g opacity={1 - solid} filter="url(#s44-holo)">
                    <EuvMachine x={MX} y={MY} s={MS} t={t} pipes={false} id="s44h" keyLight="#FFE2B0" ambient="#B46BFF" />
                  </g>
                  {solid > 0.01 ? (
                    <g opacity={Math.min(1, solid)}>
                      <EuvMachine x={MX} y={MY} s={MS} t={t} pipes={false} id="s44m" keyLight="#FFE2B0" ambient="#FFB060" />
                    </g>
                  ) : null}
                  {/* hologram scanlines */}
                  {Array.from({ length: 22 }, (_, i) => (
                    <rect key={i} x={MX - 10} y={MY - MH + i * (MH / 22)} width={1500 * MS + 20} height={2} fill="#E9C4FF" opacity={0.18 * (1 - solid)} />
                  ))}
                </g>
                {rise < 1 ? <rect x={MX - 30} y={MY - MH * rise - 3} width={1500 * MS + 60} height={6} rx={3} fill="#F2DDFF" opacity={0.9} style={{ filter: "blur(2px)" }} /> : null}
              </g>
            ) : null}
            <Motes seed="s44m" n={36} color="#FFE2B0" t={t} area={{ x: 300, y: 80, w: 1320, h: 700 }} size={2} opacity={0.35} />
          </svg>
          {stacks.map((s) => (
            <ImpactBurst key={s.key} at={s.IMP} x={P(s.land.X, 0, s.land.Z).x} y={P(s.land.X, 0, s.land.Z).y} color="#FFD27A" radius={110} flatten={0.4} particles={8} seed={`s44${s.key}`} />
          ))}
          <ImpactBurst at={L(W12.exist)} x={TRAY_P.x} y={TRAY_P.y - MH * 0.5} color="#E9C4FF" radius={260} flatten={0.6} particles={14} seed="s44exist" />
        </AbsoluteFill>
      </DepthLayer>
      <DepthLayer depth="foreground">
        <Pill frame={frame} fps={fps} at={L(W12.billions) + 4} out={L(W12.just) + 6} x={toScreen({ x: TRAY_P.x + 330, y: TRAY_P.y - 120 }).x} y={toScreen({ x: TRAY_P.x + 330, y: TRAY_P.y - 120 }).y} color="#FFE2B0" bg="rgba(40,16,10,0.9)" size={44}>
          billions of €
        </Pill>
        <Pill frame={frame} fps={fps} at={L(W12.exist) + 2} x={960} y={150} color="#E9D4FF" bg="rgba(24,10,40,0.9)" size={42}>
          so the machine would exist
        </Pill>
        <Grade shadows="#2A0C14" highlights="#FFE2B0" strength={0.22} />
      </DepthLayer>
    </TactileStage>
  );
};
