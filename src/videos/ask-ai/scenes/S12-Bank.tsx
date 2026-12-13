/**
 * S12 · Bank (global 7870–8370)
 * The dive from the floating map lands in one corner of it: a WATER neighbourhood (a flowing river, shore, fish, boat)
 * on the left and a MONEY neighbourhood (stacks of coins, cash, vault, loan) on the right, an empty spot between them.
 *  · "Take the word Bank" → the "bank" pin slams onto that spot, a "?" on its face.
 *  · "A river bank" → sentence card A (a · river · bank) drops top-left; a ghost of the pin slides toward the water.
 *  · "or the bank that holds your money" → card B top-right; a second ghost slides toward the coins.
 *  · "Same token" → each card's "bank" drops a tag, 6020 = 6020.
 *  · "same starting address" → both ghosts snap back into the one pin, dashed beams from both tags land on it,
 *    a START ring under it; the pin trembles, pulled both ways.
 * Exit: whip left into the attention hall.
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, ImpactBurst, springAt, springTrack, threePhaseEntry, elasticSquash, rgba, shade } from "../../../components/hybrid-kit";
import { Bokeh, Grade, Motes, SVG, FONT } from "../../only-one/props/cine";
import { AskDefs } from "../props/blocks";
import { MapPin } from "../props/pin";
import { project, type MapCam } from "../props/meaningMap";
import { BankMapWorld, BANK_M, BANK_W, START, circ, groundPoly, arrowPts, type UV } from "../props/bankMap";
import { PAL } from "../props/palette";
import { P4, W4 } from "../cues";

const PIN_R = 62;

/** a sentence card: a row of word chips; `hot` = index → colour of a highlighted chip */
const Card: React.FC<{ x: number; y: number; words: string[]; hot: Record<number, string>; e: { x: number; y: number; scale: number; opacity: number }; pulse?: number }> = ({ x, y, words, hot, e, pulse = 0 }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) translate(${e.x}px, ${e.y}px) scale(${e.scale})`, opacity: e.opacity, display: "flex", gap: 12, padding: "14px 20px", borderRadius: 26, background: rgba(PAL.ink, 0.88), border: `4px solid ${rgba(PAL.white, 0.25)}`, boxShadow: `0 16px 40px ${rgba(PAL.ink, 0.6)}`, fontFamily: FONT, fontWeight: 900, fontSize: 40, whiteSpace: "nowrap" }}>
    {words.map((w, i) => {
      const c = hot[i];
      const isBank = w === "bank";
      return (
        <span key={i} style={{ padding: "4px 18px", borderRadius: 16, background: c ? c : rgba(PAL.white, 0.08), color: c ? (c === PAL.pink ? PAL.white : PAL.ink) : rgba(PAL.white, 0.85), transform: isBank ? `scale(${1 + 0.15 * pulse})` : undefined, boxShadow: isBank && pulse > 0.01 ? `0 0 ${30 * pulse}px ${PAL.pink}` : undefined, display: "inline-block" }}>
          {w}
        </span>
      );
    })}
  </div>
);

export const S12Bank: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = (g: number) => g - P4.S12.offset;
  const t = frame;

  const cam: MapCam = springTrack(frame, fps, [
    { frame: 0, value: { cu: 0, cv: -20, tilt: 58, dz: -260, spin: 6 } },
    { frame: 2, value: { cu: 0, cv: -40, tilt: 56, dz: -560, spin: 0 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W4.river) - 10, value: { cu: -120, cv: -40, tilt: 55, dz: -620, spin: 2 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W4.holds) - 14, value: { cu: 120, cv: -40, tilt: 55, dz: -620, spin: -2 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W4.same) - 4, value: { cu: 0, cv: -30, tilt: 52, dz: -760, spin: 0 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W4.starting) - 8, value: { cu: 0, cv: -10, tilt: 54, dz: -430, spin: 0 }, preset: "TACTILE_WEIGHT" },
  ]);
  cam.dz += Math.sin(t / 60) * 10;

  // ── the bank pin
  const drop = L(W4.bank) - 8;
  const pinE = threePhaseEntry({ frame, fps, delay: drop, preset: "HEAVY_SLAM", from: { x: 0, y: -260 } });
  const land = drop + 9;
  const sq = elasticSquash(frame, fps, land, 0.16);
  const q0 = project(cam, START.u, START.v);
  // pulled both ways: lean toward whichever ghost is out, tremble once both are
  const gW = springAt(frame, fps, "TACTILE_WEIGHT", L(W4.river) - 4);
  const gM = springAt(frame, fps, "TACTILE_WEIGHT", L(W4.money) - 6);
  const back = springAt(frame, fps, "HEAVY_SLAM", L(W4.same2) - 4);
  const gWk = Math.max(0, Math.min(1.05, gW) - Math.min(1, back));
  const gMk = Math.max(0, Math.min(1.05, gM) - Math.min(1, back));
  const torn = Math.min(1, springAt(frame, fps, "SNAPPY_POP", L(W4.starting) - 2));
  const lean = -10 * gWk * (1 - gMk * 0.9) + 10 * gMk * (1 - gWk * 0.5) * (frame > L(W4.money) - 6 ? 1 : 0) + torn * Math.sin(t / 2.6) * 5;
  const merged = Math.max(0, 1 - Math.abs(frame - (L(W4.same2) + 10)) / 16);

  // ── cards, tags
  const cardA = threePhaseEntry({ frame, fps, delay: L(W4.river) - 14, preset: "HEAVY_SLAM", from: { x: -40, y: -80 } });
  const cardB = threePhaseEntry({ frame, fps, delay: L(W4.the) - 8, preset: "HEAVY_SLAM", from: { x: 40, y: -80 } });
  const bankPulse = Math.max(0, 1 - Math.abs(frame - (L(W4.same) + 6)) / 18);
  const tagA = springAt(frame, fps, "SNAPPY_POP", L(W4.same) - 2);
  const tagB = springAt(frame, fps, "SNAPPY_POP", L(W4.same) + 6);
  const eq = springAt(frame, fps, "HEAVY_SLAM", L(W4.token) - 4);
  const beams = springAt(frame, fps, "TACTILE_WEIGHT", L(W4.same2) - 2);
  const ring = springAt(frame, fps, "SNAPPY_POP", L(W4.starting) - 4);

  const A = { x: 470, y: 140 };
  const B = { x: 1430, y: 140 };
  const TAG_A = { x: 790 - 0 * 0, y: 300 };
  const TAG_B = { x: 1130, y: 300 };
  const tagPos = (from: { x: number; y: number }, to: { x: number; y: number }, k: number) => ({ x: from.x + (to.x - from.x) * Math.min(1, k), y: from.y + (to.y - from.y) * Math.min(1, k) - Math.sin(Math.min(1, k) * Math.PI) * 60 });
  const ta = tagPos({ x: A.x + 128, y: A.y + 30 }, TAG_A, tagA);
  const tb = tagPos({ x: B.x - 168, y: B.y + 30 }, TAG_B, tagB);

  const pinHead = { x: q0.x, y: q0.y - PIN_R * q0.s * 2.3 };

  const ghost = (to: UV, k: number, icon: "wave" | "coin", c: string) => {
    if (k < 0.01) return null;
    const p = { u: START.u + (to.u - START.u) * k, v: START.v + (to.v - START.v) * k };
    const q = project(cam, p.u, p.v);
    return (
      <g>
        <polygon points={groundPoly(cam, arrowPts({ u: START.u + (to.u > 0 ? 70 : -70), v: START.v }, p, 26, Math.min(1, k)))} fill={rgba(c, 0.25)} stroke={c} strokeWidth={3} strokeDasharray="12 8" opacity={Math.min(1, k)} />
        <polygon points={groundPoly(cam, circ(p.u, p.v, 90, 40))} fill={rgba(c, 0.12)} stroke={c} strokeWidth={3} strokeDasharray="10 10" opacity={Math.min(1, k)} />
        <MapPin x={q.x} tipY={q.y} r={PIN_R * q.s * 0.92} color={PAL.pink} icon={icon} word="bank?" chip={Math.min(1, k)} opacity={0.62 * Math.min(1, k)} glow={0.4} />
      </g>
    );
  };

  return (
    <TactileStage mode="voidNight" baseColor={PAL.ink} palette={{ shadow: PAL.ink, accents: [PAL.cyan, PAL.pink, PAL.yellow] }} vignette={0.5} grain={0.05}>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, ${PAL.ink} 0%, ${PAL.night} 30%, ${PAL.plum} 70%, ${PAL.deep} 100%)` }} />
      <Bokeh seed="s12b" n={26} colors={[PAL.cyan, PAL.pink, PAL.purple, PAL.yellow]} rMin={6} rMax={18} opacity={0.3} blur={4} />
      <svg width={1920} height={1080} style={SVG}>
        <AskDefs />
        <BankMapWorld cam={cam} t={t} highlight={{ river: Math.max(0, 1 - Math.abs(frame - L(W4.river) - 6) / 24), cash: Math.max(0, 1 - Math.abs(frame - L(W4.money) - 6) / 24) }} />

        {/* START ring */}
        {ring > 0.01 ? (
          <g opacity={Math.min(1, ring)}>
            <polygon points={groundPoly(cam, circ(START.u, START.v, 150 * Math.min(1.08, ring), 56))} fill={rgba(PAL.pink, 0.14)} stroke={PAL.pink} strokeWidth={5} strokeDasharray="16 10" />
            {(() => {
              const q = project(cam, START.u, START.v + 190);
              return <text x={q.x} y={q.y + 14} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34 * q.s} letterSpacing={6} fill={PAL.pink}>START</text>;
            })()}
          </g>
        ) : null}

        {/* ghosts: where "bank" might belong */}
        {ghost(BANK_W, gWk, "wave", PAL.cyan)}
        {ghost(BANK_M, gMk, "coin", PAL.yellow)}

        {/* dashed beams from both tags onto the one pin */}
        {beams > 0.01
          ? [ta, tb].map((p, i) => {
              const k = Math.min(1, beams);
              const ex = p.x + (pinHead.x - p.x) * k;
              const ey = p.y + 30 + (pinHead.y - p.y - 30) * k;
              return <path key={i} d={`M ${p.x} ${p.y + 30} L ${ex} ${ey}`} stroke={PAL.pink} strokeWidth={6} strokeDasharray="14 10" strokeDashoffset={-t * 1.5} strokeLinecap="round" opacity={0.9} />;
            })
          : null}

        {/* the bank pin */}
        {frame >= drop ? (
          <g transform={`rotate(${lean} ${q0.x} ${q0.y})`}>
            <MapPin x={q0.x} tipY={q0.y} r={PIN_R * q0.s * (1 + 0.12 * merged)} color={PAL.pink} icon="query" word="bank" chip={Math.min(1, pinE.opacity)} glow={0.45 + merged} lift={-pinE.y * Math.max(0.4, q0.s)} opacity={pinE.opacity} scaleX={frame >= land ? sq.scaleX : 1} scaleY={frame >= land ? sq.scaleY : 1} />
          </g>
        ) : null}
        {(() => {
          const k = (frame - land) / 32;
          if (k < 0 || k > 1) return null;
          return <polygon points={groundPoly(cam, circ(START.u, START.v, 50 + 260 * (1 - Math.pow(1 - k, 3))))} fill="none" stroke={PAL.pink} strokeWidth={8 * (1 - k) + 1} opacity={1 - k} />;
        })()}
      </svg>
      <ImpactBurst at={land} x={q0.x} y={q0.y} color={PAL.pink} radius={12} flatten={0.4} particles={10} seed="s12bank" />
      <ImpactBurst at={L(W4.same2) + 6} x={pinHead.x} y={pinHead.y} color={PAL.white} radius={60} flatten={0.6} particles={10} seed="s12merge" />

      <AbsoluteFill style={{ pointerEvents: "none" }}>
        <Card x={A.x} y={A.y} words={["a", "river", "bank"]} hot={{ 1: PAL.cyan, 2: PAL.pink }} e={cardA} pulse={bankPulse} />
        <Card x={B.x} y={B.y} words={["the", "bank", "that", "holds", "your", "money"]} hot={{ 1: PAL.pink, 5: PAL.yellow }} e={cardB} pulse={bankPulse} />
        {/* tags: 6020 = 6020 */}
        {[{ p: ta, k: tagA }, { p: tb, k: tagB }].map(({ p, k }, i) =>
          k > 0.01 ? (
            <div key={i} style={{ position: "absolute", left: p.x, top: p.y, transform: `translate(-50%, -50%) scale(${0.4 + 0.6 * Math.min(1.1, k)})`, opacity: Math.min(1, k * 2), padding: "8px 26px", borderRadius: 16, background: PAL.pink, color: PAL.white, fontFamily: FONT, fontWeight: 900, fontSize: 44, fontVariantNumeric: "tabular-nums", boxShadow: `0 8px 0 ${shade(PAL.pink, 0.4)}, 0 0 40px ${rgba(PAL.pink, 0.5)}` }}>
              6020
            </div>
          ) : null,
        )}
        {eq > 0.01 ? (
          <div style={{ position: "absolute", left: (TAG_A.x + TAG_B.x) / 2, top: TAG_A.y, transform: `translate(-50%, -50%) scale(${Math.min(1.1, eq)})`, fontFamily: FONT, fontWeight: 900, fontSize: 70, color: PAL.white, textShadow: `0 0 30px ${PAL.pink}` }}>=</div>
        ) : null}
        {(() => {
          const e = threePhaseEntry({ frame, fps, delay: L(W4.token) - 6, preset: "SNAPPY_POP", from: { x: 0, y: 30 } });
          if (e.opacity < 0.01) return null;
          const two = frame >= L(W4.starting) - 4;
          const pop = two ? Math.min(1.1, springAt(frame, fps, "SNAPPY_POP", L(W4.starting) - 4)) : 1;
          return (
            <div style={{ position: "absolute", left: 960, top: 1000, transform: `translate(-50%, -50%) translate(${e.x}px, ${e.y}px) scale(${e.scale * (two ? 0.9 + 0.1 * pop : 1)})`, opacity: e.opacity, padding: "10px 34px", borderRadius: 999, background: rgba(PAL.ink, 0.88), border: `4px solid ${PAL.pink}`, color: PAL.pink, fontFamily: FONT, fontWeight: 900, fontSize: 42, letterSpacing: 2, whiteSpace: "nowrap" }}>
              {two ? "SAME TOKEN · SAME STARTING ADDRESS" : "SAME TOKEN"}
            </div>
          );
        })()}
      </AbsoluteFill>
      <Motes seed="s12m" n={40} color={PAL.sky} t={t} size={2.4} opacity={0.35} />
      <Grade shadows={PAL.plum} highlights={PAL.cyan} strength={0.26} />
    </TactileStage>
  );
};

