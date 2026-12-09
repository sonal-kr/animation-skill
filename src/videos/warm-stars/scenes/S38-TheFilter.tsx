/**
 * S38 · The Filter (global 27030–27828, offset 27030; continues into Part 12)
 * lavaHeat · vertical crane: a wide of the whole tower, then a descent tray by tray down a forged three-tier sieve.
 * The whip down out of the forge lands in a tall brass shaft. "Then they built a filter": three perforated brass dishes
 * slam onto their pillars bottom-up, a FILTER sign drops, and the star pellets from the mould rain onto the top dish.
 * "Out with young stars, because young stars are wrapped in natural dust": the camera drops to dish 1; the dust-wrapped
 * stars light up orange, their cocoons swell on "wrapped in natural dust", the dish tips left and they slide down the
 * chute; the rest fall through the holes. "Out with anything blurry, blended or noisy": dish 2 — a blurred star, a
 * doubled star and a jittering star light up on their words, the dish tips right, out they go. "Out with anything that
 * had a boring explanation": dish 3 — grey tags pop on a few stars ("nebula", "galaxy", "binary"), the dish tips left.
 * Part 11 ends with the survivors on dish 3 above the shut outlet (Part 12: "5,000,000 stars went in, seven came out").
 */
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, KineticWrapper, ImpactBurst, Glow, springAt, springTrack, breathe, rand } from "../../../components/hybrid-kit";
import { Chip } from "../props/space";
import { TRAY, CHUTE_SIDE, chuteTop, chuteEnd, TrayBody, TrayLip, Chute, Pillars, Outlet, Pellet, SieveDefs, OUTLET, type Kind } from "../props/sieve";
import { P11, W11, W12 } from "../cues";

const o = P11.S38.offset;
const L = (g: number) => g - o;
const C = (p: number, wx: number, wy: number) => {
  const s = Math.exp(0.9 * p);
  return { x: s * (wx - 960), y: s * (wy - 540), push: p };
};
const SVG: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };

// ─── the stars and their fates ────────────────────────────────────────────────
const N = 40;
const KINDS: Kind[] = (() => {
  const k: Kind[] = Array.from({ length: N }, (_, i) => (i % 4 === 1 ? "young" : "clean"));
  const r1 = k.map((v, i) => (v === "clean" ? i : -1)).filter((i) => i >= 0);
  [2, 9, 16].forEach((j) => (k[r1[j]] = "blurry"));
  [5, 12, 20].forEach((j) => (k[r1[j]] = "blended"));
  [7, 18, 26].forEach((j) => (k[r1[j]] = "noisy"));
  const r2 = k.map((v, i) => (v === "clean" ? i : -1)).filter((i) => i >= 0);
  [1, 4, 8, 12, 15, 19].forEach((j) => (k[r2[j]] = "boring"));
  return k;
})();
const TAGS = ["nebula", "galaxy", "binary"];
const LAST = (k: number) => (KINDS[k] === "young" ? 0 : KINDS[k] === "boring" || KINDS[k] === "clean" ? 2 : 1);
/** order of each reject among the rejects of its own dish */
const REJ_IDX = KINDS.map((_, k) => KINDS.slice(0, k).filter((q, j) => q !== "clean" && LAST(j) === LAST(k)).length);
/** resting place on dish i (dish-local offsets from its centre) */
const home = (i: number, k: number) => {
  const a = rand(`sv-a${i}-${k}`, 0, Math.PI * 2);
  const d = Math.sqrt(rand(`sv-d${i}-${k}`, 0.05, 1));
  return { x: Math.cos(a) * d * TRAY.rx * 0.82, y: Math.sin(a) * d * TRAY.ry * 0.62 };
};
const G = 1.3;

const POUR = L(W11.filter) - 2;
const SLIDE = [L(W11.dust4) - 2, L(W11.noisyEnd) - 4, L(W11.explanationEnd) - 26];
const DROP = [L(W11.dust4End) + 2, L(W11.out3) + 2];
const HI: Record<Kind, number> = { clean: 1e9, young: L(W11.young) - 4, blurry: L(W11.blurry) - 4, blended: L(W11.blended) - 4, noisy: L(W11.noisy) - 4, boring: L(W11.boring) - 4 };

type StarAt = { group: number; mode: "fall" | "sit" | "chute"; x: number; y: number; o: number; s: number };
/** where star k is at frame f (dish-local for "sit", world for "fall"/"chute"), or null when not in view */
const starAt = (k: number, f: number): StarAt | null => {
  const last = LAST(k);
  for (let i = 0; i <= last; i++) {
    const h = home(i, k);
    const to = { x: TRAY.x + h.x, y: TRAY.ys[i] + h.y };
    const start = i === 0 ? POUR + k * 0.9 : DROP[i - 1] + (k % 10) * 1.5;
    if (f < start) return null;
    const fromY = i === 0 ? TRAY.ys[0] - 900 : TRAY.ys[i - 1] + home(i - 1, k).y;
    const dur = Math.sqrt((2 * (to.y - fromY)) / G);
    const t = f - start;
    if (t < dur) {
      const y = fromY + 0.5 * G * t * t;
      const hidden = i > 0 && y < TRAY.ys[i - 1] + TRAY.ry + 70;
      return hidden ? null : { group: i, mode: "fall", x: to.x, y, o: 1, s: 1 };
    }
    const landed = t - dur;
    const squash = 1 + 0.25 * Math.exp(-landed / 5) * Math.cos(landed / 1.6);
    const leaves = i < last ? DROP[i] + (k % 10) * 1.5 : Infinity;
    if (f < leaves) {
      if (i === last && KINDS[k] !== "clean") {
        const s0 = SLIDE[i] + REJ_IDX[k] * 3;
        const u = (f - s0) / 16;
        if (u < 0) return { group: i, mode: "sit", x: h.x, y: h.y, o: 1, s: squash };
        if (u < 1) {
          const e = u * u;
          return { group: i, mode: "sit", x: h.x + (CHUTE_SIDE[i] * TRAY.rx * 1.02 - h.x) * e, y: h.y * (1 - e), o: 1, s: 1 };
        }
        const v = (f - s0 - 16) / 26;
        if (v > 1) return null;
        const a = chuteTop(i), b = chuteEnd(i);
        return { group: i, mode: "chute", x: a.x + (b.x - a.x) * v, y: a.y - 40 + (b.y - a.y) * v, o: v > 0.7 ? (1 - v) / 0.3 : 1, s: 1 };
      }
      if (i === last && f >= DRAIN + (k % 10) * 1.5) {
        // Part 12: the survivors sink through dish 3's holes into the funnel
        const u = (f - DRAIN - (k % 10) * 1.5) / 14;
        if (u > 1) return null;
        return { group: i, mode: "sit", x: h.x, y: h.y + 30 * u, o: 1 - u, s: 1 - 0.5 * u };
      }
      return { group: i, mode: "sit", x: h.x, y: h.y, o: 1, s: squash };
    }
  }
  return null;
};

// ─── Part 12 tail: "5,000,000 stars went in, seven came out." ─────────────────
const DRAIN = L(W12.seven) - 24;
const HATCH = L(W12.seven) - 8;
/** the catch plate under the outlet and the seven slots on it */
const PLATE = { x: 960, y: 2440, w: 680, h: 120 };
const SLOT = (j: number) => ({ x: PLATE.x + (j - 3) * 86, y: PLATE.y - 6 });
const OUT_AT = (j: number) => HATCH + 10 + j * 5;
const OUT_FALL = 24;
const END_CAM = C(-0.05, 960, 2420);
/** the plate on screen at S38's last frame — Part 12's morph starts here */
export const S38T_PLATE_PATH = (() => {
  const s = Math.exp(0.9 * END_CAM.push);
  const X = (x: number) => 960 - END_CAM.x + s * (x - 960);
  const Y = (y: number) => 540 - END_CAM.y + s * (y - 540);
  const x0 = X(PLATE.x - PLATE.w / 2), x1 = X(PLATE.x + PLATE.w / 2), y0 = Y(PLATE.y - PLATE.h / 2), y1 = Y(PLATE.y + PLATE.h / 2);
  const r = 40 * s;
  return `M ${x0 + r} ${y0} L ${x1 - r} ${y0} Q ${x1} ${y0} ${x1} ${y0 + r} L ${x1} ${y1 - r} Q ${x1} ${y1} ${x1 - r} ${y1} L ${x0 + r} ${y1} Q ${x0} ${y1} ${x0} ${y1 - r} L ${x0} ${y0 + r} Q ${x0} ${y0} ${x0 + r} ${y0} Z`;
})();
/** falling-stream streaks through the whole tower while "5,000,000 stars went in" */
const STREAKS = Array.from({ length: 54 }, (_, i) => ({ x: rand(`s38f-x${i}`, -0.75, 0.75), ph: rand(`s38f-p${i}`, 0, 1), tier: i % 3, v: rand(`s38f-v${i}`, 0.8, 1.2) }));

export const S38TheFilter: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sp = (at: number, preset: "SNAPPY_POP" | "HEAVY_SLAM" | "TACTILE_WEIGHT" | "ELASTIC_SQUASH" = "SNAPPY_POP") => springAt(frame, fps, preset, at);

  const slam = [2, 1, 0].map((i) => sp(L(W11.built) - 8 + (2 - i) * 5, "HEAVY_SLAM"));
  const trayIn = (i: number) => slam[2 - i];
  const tilt = (i: number) => CHUTE_SIDE[i] * 8 * (Math.min(1, sp(SLIDE[i] - 8, "TACTILE_WEIGHT")) - (i < 2 ? Math.min(1, sp(DROP[i] - 12, "TACTILE_WEIGHT")) : 0));
  const stars = Array.from({ length: N }, (_, k) => ({ k, at: starAt(k, frame) }));

  const cam = springTrack(frame, fps, [
    { frame: 0, value: C(-0.55, 960, 1100) },
    { frame: L(W11.out1) - 14, value: C(0.08, 960, 470), preset: "TACTILE_WEIGHT" as const },
    { frame: L(W11.out2) - 16, value: C(0.08, 960, 1130), preset: "TACTILE_WEIGHT" as const },
    { frame: L(W11.out3) + 2, value: C(0.08, 960, 1800), preset: "TACTILE_WEIGHT" as const },
    // Part 12: crane up and out to the whole tower, then drop to the outlet and the catch plate
    { frame: L(W12.fiveM) - 24, value: C(-1.0, 960, 900), preset: "TACTILE_WEIGHT" as const },
    { frame: L(W12.seven) - 10, value: END_CAM, preset: "TACTILE_WEIGHT" as const },
  ]);
  const open = Math.min(1.08, sp(HATCH, "SNAPPY_POP"));
  const flowOn = Math.max(0, Math.min(1, (frame - (L(W12.fiveM) - 10)) / 16)) * Math.max(0, Math.min(1, (L(W12.seven) - 10 - frame) / 16));
  const plateIn = sp(L(W12.went) - 6, "HEAVY_SLAM");

  const pellet = (k: number, x: number, y: number, s: number) => {
    const kind = KINDS[k];
    const hiOn = Math.min(1, sp(HI[kind]));
    const gone = frame > SLIDE[LAST(k)] ? 0 : 1;
    const hi = kind === "clean" || kind === "boring" ? 0 : hiOn * gone;
    const tag = kind === "boring" ? Math.min(1.08, sp(HI.boring + REJ_IDX[k] * 4)) : 0;
    const swell = kind === "young" ? Math.min(1, sp(L(W11.wrapped) - 6)) * 0.5 : 0;
    return <Pellet key={k} x={x} y={y} kind={kind} hi={hi + swell} tag={tag} tagText={TAGS[REJ_IDX[k] % 3]} tagSide={REJ_IDX[k] % 2 ? -1 : 1} tagLift={REJ_IDX[k] % 4 >= 2 ? 56 : 0} frame={frame} k={k} s={s} />;
  };

  const chip = (at: number, text: string, left: number, top: number, align: "left" | "right", bg = "#E0303A", color = "#FFF3DE") => (
    <KineticWrapper delay={at} preset="SNAPPY_POP" style={{ left, top }} origin={align === "left" ? "0% 50%" : "100% 50%"} from={{ x: align === "left" ? -24 : 24, y: 0 }}>
      <div style={{ transform: align === "left" ? "translate(0, -50%)" : "translate(-100%, -50%)" }}>
        <Chip text={text} size={40} color={color} bg={bg} style={{ textTransform: "none" }} />
      </div>
    </KineticWrapper>
  );

  return (
    <TactileStage mode="lavaHeat" camera={{ ...cam, roll: 0.2 * breathe(frame, fps, 8, "s38roll") }} baseColor="#1A0810" palette={{ shadow: "#12040A", accents: ["#FFE9A6", "#FF6A2A", "#C8803A"] }} vignette={0.55}>
      <DepthLayer depth="background" parallax={0.55}>
        <svg width={1920} height={1080} style={SVG}>
          <defs>
            <linearGradient id="s38-shaft" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#5A2014" />
              <stop offset="0.3" stopColor="#2E0E14" />
              <stop offset="1" stopColor="#14060C" />
            </linearGradient>
          </defs>
          <rect x={-1400} y={-1600} width={4800} height={4600} fill="url(#s38-shaft)" />
          {Array.from({ length: 14 }, (_, i) => (
            <rect key={i} x={-1200 + i * 330} y={-1600} width={22} height={4600} rx={11} fill="#3A1418" opacity={0.7} />
          ))}
          {Array.from({ length: 60 }, (_, i) => (
            <circle key={`r${i}`} cx={-1189 + (i % 14) * 330} cy={-1400 + Math.floor(i / 14) * 700} r={9} fill="#5A2A24" />
          ))}
          <ellipse cx={960} cy={-500} rx={1400} ry={700} fill="#FF8A3A" opacity={0.18 + 0.04 * Math.sin(frame / 10)} />
        </svg>
      </DepthLayer>
      <DepthLayer depth="subject" parallax={1}>
        <svg width={1920} height={1080} style={SVG}>
          <SieveDefs />
          <Pillars />
          <Outlet frame={frame} open={open} />
          {flowOn > 0.001
            ? STREAKS.map((q, i) => {
                // tier 0 pours in from above dish 1; tiers 1/2 fall between the dishes (behind the next dish's floor)
                const y0 = q.tier === 0 ? -520 : TRAY.ys[q.tier - 1] + 40;
                const y1 = TRAY.ys[q.tier];
                const t = ((frame * 0.05 * q.v + q.ph) % 1 + 1) % 1;
                const y = y0 + (y1 - y0) * t * t;
                const x = TRAY.x + q.x * TRAY.rx * (q.tier === 0 ? 0.55 : 0.8);
                return <line key={i} x1={x} y1={y - 46} x2={x} y2={y} stroke="#FFF3C8" strokeWidth={9} strokeLinecap="round" opacity={0.75 * flowOn} />;
              })
            : null}
          {[0, 1, 2].map((i) => {
            const t = trayIn(i);
            if (t <= 0.01) return null;
            const dy = -420 * (1 - Math.min(1, t));
            const rot = `rotate(${tilt(i)} ${TRAY.x} ${TRAY.ys[i]})`;
            return (
              <g key={i} transform={`translate(0 ${dy})`} opacity={Math.min(1, t * 3)}>
                <Chute i={i} />
                <g transform={rot}>
                  <TrayBody i={i} />
                </g>
                {stars.map(({ k, at }) => (at && at.group === i && at.mode === "fall" ? pellet(k, at.x, at.y, 1) : null))}
                <g transform={rot}>
                  {stars.map(({ k, at }) => (at && at.group === i && at.mode === "sit" ? <g key={`s${k}`} opacity={at.o}>{pellet(k, TRAY.x + at.x, TRAY.ys[i] + at.y, at.s)}</g> : null))}
                  <TrayLip i={i} />
                </g>
                {stars.map(({ k, at }) => (at && at.group === i && at.mode === "chute" ? <g key={`c${k}`} opacity={at.o}>{pellet(k, at.x, at.y, 1)}</g> : null))}
              </g>
            );
          })}
          {/* rejects spilling off the chute ends while the stream runs */}
          {flowOn > 0.001
            ? [0, 1, 2].flatMap((i) =>
                Array.from({ length: 6 }, (_, j) => {
                  const e = chuteEnd(i);
                  const t = ((frame * 0.035 + j / 6) % 1 + 1) % 1;
                  return <circle key={`sp${i}-${j}`} cx={e.x + CHUTE_SIDE[i] * 160 * t} cy={e.y - 20 + 260 * t * t} r={11} fill="#FFC56A" opacity={0.7 * flowOn * (1 - t)} />;
                }),
              )
            : null}
          {/* the catch plate and the seven that come out */}
          {plateIn > 0.01 ? (
            <g transform={`translate(0 ${(1 - Math.min(1, plateIn)) * 300})`} opacity={Math.min(1, plateIn * 2)}>
              <rect x={PLATE.x - PLATE.w / 2 - 40} y={PLATE.y + 50} width={PLATE.w + 80} height={600} fill="#2A0E14" />
              <ellipse cx={PLATE.x} cy={PLATE.y + 70} rx={PLATE.w * 0.62} ry={40} fill="#12040A" opacity={0.6} />
              <rect x={PLATE.x - PLATE.w / 2} y={PLATE.y - PLATE.h / 2} width={PLATE.w} height={PLATE.h} rx={40} fill="#6A3414" />
              <rect x={PLATE.x - PLATE.w / 2 + 14} y={PLATE.y - PLATE.h / 2 + 12} width={PLATE.w - 28} height={PLATE.h - 34} rx={30} fill="#3A0E1C" />
              <rect x={PLATE.x - PLATE.w / 2} y={PLATE.y - PLATE.h / 2} width={PLATE.w} height={12} rx={6} fill="#FFD08A" opacity={0.6} />
              {Array.from({ length: 7 }, (_, j) => (
                <ellipse key={j} cx={SLOT(j).x} cy={SLOT(j).y + 18} rx={26} ry={9} fill="#1E0610" />
              ))}
            </g>
          ) : null}
          {Array.from({ length: 7 }, (_, j) => {
            const t = frame - OUT_AT(j);
            if (t < 0) return null;
            const s = SLOT(j);
            const from = { x: OUTLET.x, y: OUTLET.y + 20 };
            const u = Math.min(1, t / OUT_FALL);
            const x = from.x + (s.x - from.x) * (1 - (1 - u) * (1 - u));
            const y = from.y + (s.y - from.y) * u * u;
            const land = t - OUT_FALL;
            const sq = land > 0 ? 1 + 0.25 * Math.exp(-land / 5) * Math.cos(land / 1.6) : 1;
            const warm = land > 0 ? Math.min(1, land / 20) : 0;
            return (
              <g key={`o${j}`}>
                <circle cx={x} cy={y} r={36} fill="#FF6A3A" opacity={0.3 * warm * (0.85 + 0.15 * Math.sin(frame / 7 + j))} />
                <Pellet x={x} y={y} kind="clean" hi={0} tag={0} frame={frame} k={100 + j} s={1.25 * sq} />
              </g>
            );
          })}
        </svg>
        {Array.from({ length: 7 }, (_, j) => (
          <ImpactBurst key={`ob${j}`} at={OUT_AT(j) + OUT_FALL} x={SLOT(j).x} y={SLOT(j).y + 14} color="#FFE9A6" dust="#FF8A3A" radius={110} particles={6} flatten={0.35} seed={`s38o${j}`} />
        ))}
        <KineticWrapper delay={L(W12.out) - 6} preset="HEAVY_SLAM" style={{ left: PLATE.x + PLATE.w / 2 + 40, top: PLATE.y - 10 }} origin="0% 50%" from={{ x: -30, y: 0 }}>
          <div style={{ transform: "translate(0, -50%)" }}>
            <Chip text={`${Math.max(0, Math.min(7, Array.from({ length: 7 }, (_, j) => frame >= OUT_AT(j) + OUT_FALL).filter(Boolean).length))} out`} size={64} color="#2A0E1E" bg="#FFC56A" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
        {[0, 1, 2].map((i) => (
          <ImpactBurst key={i} at={L(W11.built) - 8 + (2 - i) * 5 + 8} x={TRAY.x} y={TRAY.ys[i] + 20} color="#FFC56A" dust="#FF8A3A" radius={560} particles={14} flatten={0.25} seed={`s38t${i}`} />
        ))}
        <Glow x={TRAY.x} y={TRAY.ys[0] - 200} radius={500} color="#FFE9A6" core="#FFFFFF" intensity={0.1} halo={1.4} />
        {/* the FILTER sign over the tower, and the reasons, pinned by each chute */}
        <KineticWrapper delay={L(W11.filter) - 8} preset="HEAVY_SLAM" style={{ left: 960, top: 170 }} origin="50% 0%" from={{ x: 0, y: -60 }}>
          <div style={{ transform: "translate(-50%, -50%)" }}>
            <Chip text="FILTER" size={64} color="#2A0E1E" bg="#FFC56A" style={{ letterSpacing: "0.3em" }} />
          </div>
        </KineticWrapper>
        {chip(L(W11.young) - 6, "✗ young stars", 150, 210, "left")}
        {chip(L(W11.natural) - 6, "wrapped in natural dust", 150, 290, "left", "#B88A6A", "#2A0E1E")}
        {chip(L(W11.blurry) - 6, "✗ blurry", 1770, 820, "right")}
        {chip(L(W11.blended) - 6, "✗ blended", 1770, 900, "right")}
        {chip(L(W11.noisy) - 6, "✗ noisy", 1770, 980, "right")}
        {chip(L(W11.boring) - 6, "✗ boring explanation", 150, 1490, "left")}
      </DepthLayer>
      {/* Part 12: the input count, pinned to the screen while the whole tower is in view */}
      <DepthLayer depth="overlayFx" parallax={0}>
        <KineticWrapper delay={L(W12.fiveM) - 6} exitAt={L(W12.seven) - 4} preset="HEAVY_SLAM" style={{ left: 960, top: 96 }} origin="50% 50%" from={{ x: 0, y: -40 }}>
          <div style={{ transform: "translate(-50%, -50%)" }}>
            <Chip text="5,000,000 in ↓" size={58} color="#2A0E1E" bg="#FFE9A6" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
      </DepthLayer>
    </TactileStage>
  );
};
