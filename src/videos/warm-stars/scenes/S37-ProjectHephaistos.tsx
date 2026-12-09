/**
 * S37 · Project Hephaistos (global 25906–27056, offset 25906)
 * lavaHeat · low hearth-level close on the anvil → pull-back to the forge → tracking dolly right along the forge to
 * three hanging crucibles → push down onto the mould.
 * The dive out of her whiteboard's seven circled stars lands in a forge. "Which brings us to 2024": a red-hot plate
 * stamped 2024 slams onto the anvil and the hammer strikes it — sparks. "A team led from Sweden launched a search":
 * a chip with a little Nordic-cross flag; the camera pulls back to the whole forge. "They called Project Hephaistos":
 * a bronze plaque with a Greek key border drops in on its chains, and glows hot with each hammer strike. "After the
 * Greek god of fire and forges": the furnace roars up on "fire", the hammer lands on "forges". "They combined data
 * from three telescopes": the camera tracks right to three crucibles dropping in on chains; each one tips and pours as
 * it is named (GAIA gold, WISE teal, 2MASS pink), three streams into one long mould. "For about 5,000,000 nearby
 * stars": the melt turns one white-gold colour and sets into rows of little stars; "≈ 5,000,000 nearby stars" slams.
 * Exit: whip(down) into the filter tower below (S38).
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, KineticWrapper, Glow, ImpactBurst, springAt, springTrack, breathe, rand } from "../../../components/hybrid-kit";
import { Chip } from "../props/space";
import { ForgeWall, Anvil, HotPlate, Hammer, Plaque, Sparks, Crucible, PourStream, Mould, SwedenFlag, PLATE, MOULD } from "../props/hephaistos";
import { P11, W11 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const o = P11.S37.offset;
const L = (g: number) => g - o;
const C = (p: number, wx: number, wy: number) => {
  const s = Math.exp(0.9 * p);
  return { x: s * (wx - 960), y: s * (wy - 540), push: p };
};

const STRIKES = [L(W11.y2024) + 8, L(W11.y2024End) - 14, L(W11.project) + 2, L(W11.hephaistos) + 22, L(W11.forges) + 2];
const UP = 250;
const HIT = 191;
/** hammer angle: idle up, a short wind-up, a hard slam, a bounce back */
const hammerDeg = (f: number) => {
  for (const s of STRIKES) {
    const d = f - s;
    if (d >= -12 && d < 0) {
      const u = (d + 12) / 12;
      return u < 0.4 ? UP + 12 * (u / 0.4) : UP + 12 - (UP + 12 - HIT) * ((u - 0.4) / 0.6) ** 2;
    }
    if (d >= 0 && d < 34) return HIT + (UP - HIT) * (1 - Math.exp(-d / 7)) - 6 * Math.sin(d / 2) * Math.exp(-d / 5);
  }
  return UP + 3 * Math.sin(f / 30);
};
const hitPulse = (f: number) => STRIKES.reduce((a, s) => (f >= s ? Math.max(a, Math.exp(-(f - s) / 10)) : a), 0);

export const S37ProjectHephaistos: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sp = (at: number, preset: "SNAPPY_POP" | "HEAVY_SLAM" | "TACTILE_WEIGHT" | "ELASTIC_SQUASH" = "SNAPPY_POP") => springAt(frame, fps, preset, at);
  const prog = (a: number, b: number) => interpolate(frame, [a, b], [0, 1], clamp);

  const plate = sp(L(W11.y2024) - 16, "HEAVY_SLAM");
  const plateDy = -560 * (1 - Math.min(1, plate));
  const hit = hitPulse(frame);
  const heat = 1 - 0.5 * prog(L(W11.y2024), L(W11.combined));
  const plaque = sp(L(W11.called) - 10, "HEAVY_SLAM");
  const plaqueT = frame - (L(W11.called) - 10);
  const plaqueSwing = plaqueT > 0 ? 4 * Math.exp(-plaqueT / 40) * Math.sin(plaqueT / 7) : 0;
  const plaqueGlow = plaque > 0.5 ? Math.max(hit, 0.35 * prog(L(W11.hephaistos), L(W11.hephaistos) + 20)) : 0;
  const flare = Math.min(1, sp(L(W11.fire) - 8)) * Math.exp(-Math.max(0, frame - (L(W11.fire) + 40)) / 50);

  const named = [W11.gaia, W11.wise, W11.twoMass].map((w) => L(w) - 6);
  const drops = [0, 1, 2].map((i) => Math.min(1, sp(L(W11.combined) - 4 + i * 5, "HEAVY_SLAM")));
  const tilts = named.map((t) => Math.min(1, sp(t, "SNAPPY_POP")) * (1 - Math.min(1, sp(L(W11.fiveM) - 4, "TACTILE_WEIGHT"))));
  const pours = tilts.map((t, i) => (t > 0.55 ? Math.min(1, (frame - named[i] - 8) / 10) : 0));
  const fill = interpolate(frame, [named[0] + 14, L(W11.fiveM)], [0, 0.78], clamp);
  const mixed = prog(L(W11.about) - 10, L(W11.fiveM) + 6);
  const stars = prog(L(W11.fiveM) - 4, L(W11.stars));

  const cam = springTrack(frame, fps, [
    { frame: 0, value: C(0.3, 790, 640) },
    { frame: L(W11.team) - 12, value: C(0.0, 820, 520), preset: "TACTILE_WEIGHT" as const },
    { frame: L(W11.combined) - 14, value: C(0.0, 1980, 500), preset: "TACTILE_WEIGHT" as const },
    { frame: L(W11.about) - 14, value: C(0.3, 1980, 830), preset: "TACTILE_WEIGHT" as const },
  ]);
  const shake = 5 * hit * Math.sin(frame * 2.3);

  return (
    <TactileStage mode="lavaHeat" camera={{ ...cam, y: cam.y + shake, roll: 0.25 * breathe(frame, fps, 8, "s37roll") }} baseColor="#1E0A12" palette={{ shadow: "#12040A", accents: ["#FFC56A", "#2FD5C8", "#FF5A9A"] }} vignette={0.55}>
      <DepthLayer depth="background" parallax={0.7}>
        <ForgeWall frame={frame} flare={flare} />
      </DepthLayer>
      <DepthLayer depth="subject" parallax={1}>
        <Plaque dy={-620 * (1 - Math.min(1, plaque))} glow={plaqueGlow} swing={plaqueSwing} />
        <Glow x={PLATE.x} y={PLATE.y - 30} radius={260} color="#FF8A2A" core="#FFE9A6" intensity={0.18 * Math.min(1, plate) * heat + 0.25 * hit} halo={2} />
        <Anvil squash={hit} />
        <HotPlate s={plate > 0.01 ? 1 : 0} dy={plateDy} heat={heat} text="2024" />
        <Hammer deg={hammerDeg(frame)} />
        {STRIKES.map((s, i) => (
          <Sparks key={i} frame={frame} at={s} x={PLATE.x - 10} y={PLATE.y - 70} seed={`s37sp${i}`} n={i === 4 ? 40 : 26} power={i === 4 ? 1.3 : 1} />
        ))}
        <ImpactBurst at={L(W11.y2024) - 6} x={PLATE.x} y={PLATE.y - 30} color="#FFC56A" dust="#FF8A2A" radius={260} particles={12} flatten={0.5} seed="s37plate" />
        {/* crucibles, streams, the mould */}
        <Mould frame={frame} fill={fill} mix={mixed} stars={stars} />
        {[0, 1, 2].map((i) => (
          <PourStream key={`p${i}`} i={i} o={pours[i]} frame={frame} />
        ))}
        {[0, 1, 2].map((i) => (
          <Crucible key={`c${i}`} i={i} tilt={tilts[i]} frame={frame} drop={drops[i]} />
        ))}
        {stars > 0.05 ? <Glow x={MOULD.x} y={MOULD.y - 40} radius={520} color="#FFE9A6" core="#FFFFFF" intensity={0.16 * stars} halo={1.4} /> : null}
        {/* embers drifting up all the time */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {Array.from({ length: 34 }, (_, i) => {
            const period = rand(`em-p${i}`, 150, 260);
            const t = ((frame + rand(`em-o${i}`, 0, period)) % period) / period;
            const x = rand(`em-x${i}`, 0, 2900) + 30 * Math.sin(t * 6 + i);
            const y = 1050 - t * 1100;
            return <circle key={i} cx={x} cy={y} r={rand(`em-r${i}`, 2, 5)} fill={i % 3 ? "#FFB04A" : "#FFE08A"} opacity={0.8 * Math.sin(t * Math.PI)} />;
          })}
        </svg>
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        <KineticWrapper delay={L(W11.team) - 8} preset="SNAPPY_POP" exitAt={L(W11.combined) - 16} exitTo={{ x: -500, y: 0 }} style={{ left: 110, top: 100 }} origin="0% 50%" from={{ x: -30, y: 0 }}>
          <div style={{ transform: "translate(0, -50%)", display: "flex", alignItems: "center", gap: 18 }}>
            <SwedenFlag w={78} />
            <Chip text="team · led from Sweden" size={38} color="#2A0E1E" bg="#FFE9A6" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
        <KineticWrapper delay={L(W11.greek) - 8} preset="SNAPPY_POP" exitAt={L(W11.combined) - 16} exitTo={{ x: 0, y: 200 }} style={{ left: 960, top: 1000 }} origin="50% 50%" from={{ x: 0, y: 24 }}>
          <div style={{ transform: "translate(-50%, -50%)" }}>
            <Chip text="Greek god of fire + forges" size={38} color="#FFF3DE" bg="#B8401E" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
        <KineticWrapper delay={L(W11.fiveM) - 8} preset="HEAVY_SLAM" style={{ left: 960, top: 140 }} origin="50% 50%" from={{ x: 0, y: -30 }}>
          <div style={{ transform: "translate(-50%, -50%)" }}>
            <Chip text="≈ 5,000,000 nearby stars" size={60} color="#2A0E1E" bg="#FFE9A6" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
      </DepthLayer>
    </TactileStage>
  );
};


