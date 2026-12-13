/**
 * S14 · The Pull (global 8870–9520)
 * Back on the bank corner of the meaning map (the morph lands on the same "bank" pin, still at START).
 *  · "If river is nearby" → card "She sat on the river bank"; the small "river" dot rises into a big pin and throws a
 *    yellow attention tether onto bank.
 *  · "bank gets pulled toward water" → the tether reels bank across the ground into the WATER neighbourhood, its
 *    face turns from "?" to waves; a dashed START ring stays where it began.
 *  · "If loan is nearby" → card "a loan from the bank"; "loan" rises; "it drifts toward money" → a second bank leaves
 *    START and is reeled into MONEY, its face turns to a coin. Same word, two places.
 *  · "Every word nudges every other word's address" → pull back: thin tethers flicker between all the neighbours,
 *    every dot on the map shuffles a little, small arrows show each nudge.
 * Exit: whip up (into the tower of layers).
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, ImpactBurst, springAt, springTrack, threePhaseEntry, rgba } from "../../../components/hybrid-kit";
import { Bokeh, Grade, Motes, SVG, FONT } from "../../only-one/props/cine";
import { AskDefs } from "../props/blocks";
import { MapPin, pinPath } from "../props/pin";
import { PER, project, type MapCam } from "../props/meaningMap";
import { BankMapWorld, BANK_M, BANK_W, BSMALL, LOAN, RIVER, START, arrowPts, circ, groundPoly, type UV } from "../props/bankMap";
import { PAL } from "../props/palette";
import { P4, W4 } from "../cues";

const PIN_R = 62;
export const S14_PIN_PATH = pinPath(960, 600, (PIN_R * PER) / (PER - 300));

const lerp = (a: UV, b: UV, k: number): UV => ({ u: a.u + (b.u - a.u) * k, v: a.v + (b.v - a.v) * k });

export const S14ThePull: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = (g: number) => g - P4.S14.offset;
  const t = frame;

  const cam: MapCam = springTrack(frame, fps, [
    { frame: 0, value: { cu: 0, cv: 0, tilt: 58, dz: 300, spin: 0 } },
    { frame: 34, value: { cu: 0, cv: 0, tilt: 58, dz: 300, spin: 0 } },
    { frame: 36, value: { cu: -160, cv: -20, tilt: 55, dz: -640, spin: 2 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W4.if2) - 10, value: { cu: 160, cv: -20, tilt: 55, dz: -640, spin: -2 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W4.every3) - 8, value: { cu: 0, cv: -60, tilt: 46, dz: -1250, spin: 0 }, preset: "TACTILE_WEIGHT" },
  ]);
  cam.dz += Math.sin(t / 60) * 10;
  cam.spin += Math.max(0, frame - L(W4.every3)) * 0.02;

  // ── river side
  const riverUp = springAt(frame, fps, "HEAVY_SLAM", L(W4.river2) - 6);
  const tetherW = springAt(frame, fps, "SNAPPY_POP", L(W4.nearby) - 4);
  const pullW = springAt(frame, fps, "TACTILE_WEIGHT", L(W4.pulled) - 4);
  const waterFace = frame >= L(W4.water) - 2;
  // ── money side
  const loanUp = springAt(frame, fps, "HEAVY_SLAM", L(W4.loan) - 6);
  const tetherM = springAt(frame, fps, "SNAPPY_POP", L(W4.nearby2) - 4);
  const copyOut = springAt(frame, fps, "SNAPPY_POP", L(W4.it) - 6);
  const pullM = springAt(frame, fps, "TACTILE_WEIGHT", L(W4.drifts) - 4);
  const moneyFace = frame >= L(W4.money2) - 2;
  // ── everyone nudges everyone
  const nudgeOn = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W4.nudges) - 8));
  const mutual = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W4.every3) - 4));

  const bankW = lerp(START, BANK_W, Math.min(1.03, pullW));
  const bankM = lerp(START, BANK_M, Math.min(1.03, pullM));
  const riverP = lerp(RIVER, { u: RIVER.u + 60, v: RIVER.v + 20 }, mutual);
  const loanP = lerp(LOAN, { u: LOAN.u - 60, v: LOAN.v + 20 }, mutual);

  const nudge = (i: number, _u: number, _v: number): UV => {
    if (nudgeOn < 0.01) return { u: 0, v: 0 };
    const ph = i * 1.7;
    const k = nudgeOn * (0.6 + 0.4 * Math.sin(t / 9 + ph));
    return { u: Math.sin(t / 23 + ph) * 34 * k, v: Math.cos(t / 19 + ph * 1.3) * 28 * k };
  };

  const head = (p: UV, r: number) => {
    const q = project(cam, p.u, p.v);
    return { x: q.x, y: q.y - r * q.s * 2.3, s: q.s, q };
  };
  const tether = (from: UV, to: UV, k: number, c: string, rFrom: number, rTo: number) => {
    if (k < 0.01) return null;
    const a = head(from, rFrom);
    const b = head(to, rTo);
    const ex = a.x + (b.x - a.x) * Math.min(1, k);
    const ey = a.y + (b.y - a.y) * Math.min(1, k);
    const mx = (a.x + ex) / 2;
    const my = Math.min(a.y, ey) - 60 * a.s;
    const d = `M ${a.x} ${a.y} Q ${mx} ${my} ${ex} ${ey}`;
    const pulse = 0.7 + 0.3 * Math.sin(t / 5);
    return (
      <g>
        <path d={d} stroke={c} strokeWidth={34 * a.s} fill="none" opacity={0.3 * pulse} filter="url(#ab-blur12)" />
        <path d={d} stroke={c} strokeWidth={Math.max(5, 12 * a.s)} fill="none" strokeLinecap="round" />
        <path d={d} stroke={PAL.white} strokeWidth={Math.max(2, 4 * a.s)} fill="none" strokeDasharray="6 22" strokeDashoffset={t * 2} strokeLinecap="round" opacity={0.85} />
      </g>
    );
  };

  // pins, depth sorted
  type PinDef = { key: string; p: UV; c: string; icon: "query" | "wave" | "coin" | "doc"; word: string; up: number; o: number; glow: number };
  const pins: PinDef[] = [
    { key: "river", p: riverP, c: PAL.cyan, icon: "wave", word: "river", up: riverUp, o: Math.min(1, riverUp), glow: 0.3 + 0.5 * Math.min(1, tetherW) },
    { key: "loan", p: loanP, c: PAL.yellow, icon: "doc", word: "loan", up: loanUp, o: Math.min(1, loanUp), glow: 0.3 + 0.5 * Math.min(1, tetherM) },
    { key: "bankM", p: bankM, c: PAL.pink, icon: moneyFace ? "coin" : "query", word: "bank", up: 1, o: Math.min(1, copyOut), glow: 0.5 },
    { key: "bankW", p: bankW, c: PAL.pink, icon: waterFace ? "wave" : "query", word: "bank", up: 1, o: 1, glow: 0.5 },
  ];
  const sorted = pins.map((d) => ({ d, q: project(cam, d.p.u, d.p.v) })).sort((a, b) => a.q.z - b.q.z);

  // neighbour tethers (every word looks at its neighbours)
  const NB: [number, number][] = [];
  BSMALL.forEach((a, i) => BSMALL.forEach((b, j) => { if (j > i && a.c === b.c && Math.hypot(a.u - b.u, a.v - b.v) < 560) NB.push([i, j]); }));

  const card = (x: number, words: string[], hot: Record<number, string>, at: number) => {
    const e = threePhaseEntry({ frame, fps, delay: at, preset: "HEAVY_SLAM", from: { x: 0, y: -70 } });
    const out = threePhaseEntry({ frame, fps, delay: L(W4.every3) - 10, preset: "SNAPPY_POP", mode: "exit", from: { x: 0, y: -30 } });
    const o = e.opacity * out.opacity;
    if (o < 0.01) return null;
    return (
      <div style={{ position: "absolute", left: x, top: 120, transform: `translate(-50%, -50%) translate(${e.x}px, ${e.y + out.y}px) scale(${e.scale * out.scale})`, opacity: o, display: "flex", gap: 10, padding: "12px 18px", borderRadius: 24, background: rgba(PAL.ink, 0.88), border: `4px solid ${rgba(PAL.white, 0.25)}`, fontFamily: FONT, fontWeight: 900, fontSize: 36, whiteSpace: "nowrap" }}>
        {words.map((w, i) => (
          <span key={i} style={{ padding: "3px 14px", borderRadius: 14, background: hot[i] ?? rgba(PAL.white, 0.08), color: hot[i] ? (hot[i] === PAL.pink ? PAL.white : PAL.ink) : rgba(PAL.white, 0.85) }}>{w}</span>
        ))}
      </div>
    );
  };

  return (
    <TactileStage mode="voidNight" baseColor={PAL.ink} palette={{ shadow: PAL.ink, accents: [PAL.cyan, PAL.pink, PAL.yellow] }} vignette={0.5} grain={0.05}>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, ${PAL.ink} 0%, ${PAL.night} 30%, ${PAL.plum} 70%, ${PAL.deep} 100%)` }} />
      <Bokeh seed="s14b" n={26} colors={[PAL.cyan, PAL.pink, PAL.purple, PAL.yellow]} rMin={6} rMax={18} opacity={0.3} blur={4} />
      <svg width={1920} height={1080} style={SVG}>
        <AskDefs />
        <BankMapWorld cam={cam} t={t} nudge={nudge} hide={["river", "loan"]} />

        {/* neighbour tethers + nudge arrows */}
        {nudgeOn > 0.01
          ? NB.map(([i, j], n) => {
              const a = project(cam, BSMALL[i].u, BSMALL[i].v);
              const b = project(cam, BSMALL[j].u, BSMALL[j].v);
              const fl = 0.35 + 0.35 * Math.sin(t / 7 + n * 1.9);
              return <path key={n} d={`M ${a.x} ${a.y} Q ${(a.x + b.x) / 2} ${Math.min(a.y, b.y) - 40 * a.s} ${b.x} ${b.y}`} stroke={BSMALL[i].c} strokeWidth={2.5} fill="none" opacity={fl * nudgeOn} />;
            })
          : null}
        {nudgeOn > 0.01
          ? BSMALL.map((w, i) => {
              const ph = i * 2.1;
              const dir = { u: Math.cos(t / 15 + ph) * 120, v: Math.sin(t / 15 + ph) * 120 };
              return <polygon key={i} points={groundPoly(cam, arrowPts({ u: w.u, v: w.v }, { u: w.u + dir.u, v: w.v + dir.v }, 18, 1))} fill={rgba(w.c, 0.55 * nudgeOn)} stroke={w.c} strokeWidth={2} opacity={nudgeOn} />;
            })
          : null}

        {/* START ring */}
        <polygon points={groundPoly(cam, circ(START.u, START.v, 150, 56))} fill={rgba(PAL.pink, 0.1)} stroke={PAL.pink} strokeWidth={4} strokeDasharray="16 10" opacity={Math.min(1, pullW * 2)} />
        {(() => {
          const q = project(cam, START.u, START.v + 190);
          return <text x={q.x} y={q.y + 12} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34 * q.s} letterSpacing={6} fill={PAL.pink} opacity={Math.min(1, pullW * 2)}>START</text>;
        })()}

        {/* ground trails: how far each bank moved */}
        {pullW > 0.05 ? <polygon points={groundPoly(cam, arrowPts({ u: START.u - 40, v: START.v }, bankW, 30, 1))} fill={rgba(PAL.cyan, 0.3)} stroke={PAL.cyan} strokeWidth={3} strokeDasharray="12 8" /> : null}
        {pullM > 0.05 ? <polygon points={groundPoly(cam, arrowPts({ u: START.u + 40, v: START.v }, bankM, 30, 1))} fill={rgba(PAL.yellow, 0.3)} stroke={PAL.yellow} strokeWidth={3} strokeDasharray="12 8" /> : null}

        {/* rising pins: ground rings */}
        {[{ p: RIVER, at: L(W4.river2) + 3, c: PAL.cyan }, { p: LOAN, at: L(W4.loan) + 3, c: PAL.yellow }, { p: BANK_W, at: L(W4.water) + 2, c: PAL.cyan }, { p: BANK_M, at: L(W4.money2) + 2, c: PAL.yellow }].map(({ p, at, c }, i) => {
          const k = (frame - at) / 32;
          if (k < 0 || k > 1) return null;
          return <polygon key={i} points={groundPoly(cam, circ(p.u, p.v, 50 + 240 * (1 - Math.pow(1 - k, 3))))} fill="none" stroke={c} strokeWidth={8 * (1 - k) + 1} opacity={1 - k} />;
        })}

        {/* pins */}
        {sorted.map(({ d, q }) => {
          if (!q.ok || d.o < 0.01) return null;
          const lift = d.key === "river" || d.key === "loan" ? (1 - Math.min(1, d.up)) * 140 * q.s : 0;
          const r = PIN_R * q.s * (d.key.startsWith("bank") ? 1 : 0.9) * (d.key === "river" || d.key === "loan" ? Math.min(1.08, 0.3 + 0.7 * d.up) : 1);
          return <MapPin key={d.key} x={q.x} tipY={q.y} r={r} color={d.c} icon={d.icon} word={d.word} chip={Math.min(1, d.o)} glow={d.glow} lift={-lift} opacity={d.o} />;
        })}

        {/* attention tethers */}
        {tether(riverP, bankW, tetherW, PAL.yellow, PIN_R * 0.9, PIN_R)}
        {tether(loanP, bankM, tetherM * Math.min(1, copyOut), PAL.yellow, PIN_R * 0.9, PIN_R)}
      </svg>
      {(() => {
        const a = project(cam, BANK_W.u, BANK_W.v);
        const b = project(cam, BANK_M.u, BANK_M.v);
        return (
          <>
            <ImpactBurst at={L(W4.water) + 2} x={a.x} y={a.y} color={PAL.cyan} radius={12} flatten={0.4} particles={10} seed="s14w" />
            <ImpactBurst at={L(W4.money2) + 2} x={b.x} y={b.y} color={PAL.yellow} radius={12} flatten={0.4} particles={10} seed="s14m" />
          </>
        );
      })()}

      <AbsoluteFill style={{ pointerEvents: "none" }}>
        {card(500, ["She", "sat", "on", "the", "river", "bank"], { 4: PAL.cyan, 5: PAL.pink }, L(W4.if) - 6)}
        {card(1420, ["a", "loan", "from", "the", "bank"], { 1: PAL.yellow, 4: PAL.pink }, L(W4.if2) - 6)}
        {(() => {
          const e = threePhaseEntry({ frame, fps, delay: L(W4.money2End) - 4, preset: "SNAPPY_POP", from: { x: 0, y: 30 } });
          const x = threePhaseEntry({ frame, fps, delay: L(W4.every3) - 10, preset: "SNAPPY_POP", mode: "exit", from: { x: 0, y: -20 } });
          const o = e.opacity * x.opacity;
          if (o < 0.01) return null;
          return (
            <div style={{ position: "absolute", left: 960, top: 1000, transform: `translate(-50%, -50%) translate(${e.x}px, ${e.y + x.y}px) scale(${e.scale * x.scale})`, opacity: o, padding: "10px 34px", borderRadius: 999, background: rgba(PAL.ink, 0.88), border: `4px solid ${PAL.pink}`, color: PAL.pink, fontFamily: FONT, fontWeight: 900, fontSize: 42, letterSpacing: 2, whiteSpace: "nowrap" }}>
              SAME WORD · <span style={{ color: PAL.cyan }}>TWO</span> <span style={{ color: PAL.yellow }}>PLACES</span>
            </div>
          );
        })()}
        {(() => {
          const e = threePhaseEntry({ frame, fps, delay: L(W4.nudges) - 4, preset: "SNAPPY_POP", from: { x: 0, y: 30 } });
          if (e.opacity < 0.01) return null;
          return (
            <div style={{ position: "absolute", left: 960, top: 120, transform: `translate(-50%, -50%) translate(${e.x}px, ${e.y}px) scale(${e.scale})`, opacity: e.opacity, padding: "12px 38px", borderRadius: 999, background: rgba(PAL.ink, 0.88), border: `4px solid ${PAL.yellow}`, color: PAL.yellow, fontFamily: FONT, fontWeight: 900, fontSize: 46, letterSpacing: 2, whiteSpace: "nowrap", boxShadow: `0 0 50px ${rgba(PAL.yellow, 0.35)}` }}>
              EVERY WORD NUDGES EVERY OTHER
            </div>
          );
        })()}
      </AbsoluteFill>
      <Motes seed="s14m" n={40} color={PAL.sky} t={t} size={2.4} opacity={0.35} />
      <Grade shadows={PAL.plum} highlights={PAL.cyan} strength={0.26} />
    </TactileStage>
  );
};

