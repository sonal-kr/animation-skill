/**
 * S37 · Two Hundred an Hour (global 21966–22350, offset 21966) — the whip lands in the machine's wafer handler:
 * a graphite hall, cyan strip lights; at the right the machine's flank with its exit slot glowing violet, a lit track
 * running left to an output tower. "It does that for around 200 wafers every hour": a time-lapse hour; the first
 * wafer slides out on its own, then they come faster and faster until they are a stream, stacking up into a tall
 * column; the counter runs 0 → 200 as a stopwatch hand sweeps one hour. "each one holding hundreds of chips": one
 * more wafer slides out, stops at centre, lifts and turns face-on to the camera; the hall dims; its dies light up
 * from the centre out, counted. zDive into that wafer to S38.
 */
import React, { useMemo } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, springAt, rgba, mix } from "../../../components/hybrid-kit";
import { Pill } from "../props/camera";
import { Grade, SVG, Bokeh, FONT, Motes } from "../props/cine";
import { VIOLET } from "../props/lightroad";
import { CYAN, AMBER } from "../props/precision";
import { P10, W10 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const PORT_X = 1500, STACK_X = 300, TRACK_Y = 712;
const N = 200, THICK = 2.2;
const emit = (k: number) => 16 + 175 * Math.pow(k / (N - 1), 0.35);
const travel = (k: number) => Math.max(4, 50 * (1 - k / 12));
const R = 380, PITCH = 28;

const WaferDisc: React.FC<{ x: number; y: number; rx: number; ry: number; printed: number; id: string; o?: number }> = ({ x, y, rx, ry, printed, id, o = 1 }) => (
  <g opacity={o}>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor={mix("#5A6488", "#6A7AC0", printed)} />
        <stop offset="0.4" stopColor={mix("#9AA4C0", "#B98CFF", printed)} />
        <stop offset="0.65" stopColor={mix("#C8D0E4", "#8FD8F0", printed)} />
        <stop offset="1" stopColor={mix("#4A5270", "#4A5A98", printed)} />
      </linearGradient>
    </defs>
    <ellipse cx={x} cy={y + 4} rx={rx} ry={ry} fill="#1A1E30" />
    <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} />
    <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="none" stroke="#FFFFFF" strokeOpacity={0.45} strokeWidth={2} />
  </g>
);

export const S37TwoHundredAnHour: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P10.S37.offset;
  const L = (g: number) => g - o;

  // ── the time-lapse hour ──
  const stacked = useMemo(() => Array.from({ length: N }, (_, k) => emit(k) + travel(k)), []);
  const count = stacked.filter((a) => frame >= a).length;
  const hourK = interpolate(frame, [16, 195], [0, 1], { ...clamp, easing: (x) => x * x * (3 - 2 * x) });
  const counterP = springAt(frame, fps, "SNAPPY_POP", L(W10.it) - 10);
  const counterPop = count >= N ? springAt(frame, fps, "ELASTIC_SQUASH", stacked[N - 1]) : 0;
  const inFlight: { k: number; x: number; speed: number }[] = [];
  for (let k = 0; k < N; k++) {
    const e = emit(k), T = travel(k);
    if (frame >= e && frame < e + T) {
      const u = (frame - e) / T;
      const ease = u * u * (3 - 2 * u);
      inFlight.push({ k, x: PORT_X + (STACK_X - PORT_X) * ease, speed: (PORT_X - STACK_X) / T });
    }
  }
  const stackTop = TRACK_Y + 20 - count * THICK;
  const slotFlash = inFlight.some((w) => w.x > PORT_X - 60) ? 1 : 0.4;

  // ── the hero wafer: out, to centre, lift + turn face-on, dies light up ──
  const out = springAt(frame, fps, "TACTILE_WEIGHT", L(W10.each) - 34);
  const tilt = springAt(frame, fps, "TACTILE_WEIGHT", L(W10.holding) - 22);
  const hx = PORT_X + (960 - PORT_X) * Math.min(1, out);
  const hy = TRACK_Y - 12 + (520 - (TRACK_Y - 12)) * tilt;
  const hrx = 120 + (R - 120) * tilt;
  const hry = 24 + (R - 24) * tilt;
  const heroOn = frame >= L(W10.each) - 34;
  const dim = 0.62 * tilt;
  const dies = useMemo(() => {
    const list: { x: number; y: number; d: number }[] = [];
    for (let i = -14; i <= 14; i++) for (let j = -14; j <= 14; j++) {
      const x = i * PITCH, y = j * PITCH;
      if (Math.hypot(Math.abs(x) + PITCH / 2, Math.abs(y) + PITCH / 2) < R - 12) list.push({ x, y, d: Math.hypot(x, y) });
    }
    return list;
  }, []);
  const litR = interpolate(frame, [L(W10.hundreds) - 14, L(W10.hundreds) + 40], [0, R], clamp);
  const litN = dies.filter((d) => d.d <= litR).length;
  const chipsP = springAt(frame, fps, "SNAPPY_POP", L(W10.hundreds) - 8);
  const push = 1 + 0.05 * interpolate(frame, [0, P10.S37.duration], [0, 1], clamp);

  return (
    <TactileStage mode="voidNight" baseColor="#0E1018" palette={{ shadow: "#05060A", accents: [CYAN, VIOLET, AMBER] }} vignette={0.42} grain={0.05}>
      <DepthLayer depth="background">
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #1C2030 0%, #12141E 55%, #0A0B12 100%)" }} />
      </DepthLayer>
      <DepthLayer depth="subject">
        <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: "960px 600px" }}>
          <svg width={1920} height={1080} style={SVG}>
            <defs>
              <linearGradient id="s37-block" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#3A4058" />
                <stop offset="0.08" stopColor="#262A3C" />
                <stop offset="1" stopColor="#151824" />
              </linearGradient>
              <linearGradient id="s37-floor" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#262A3A" />
                <stop offset="1" stopColor="#0A0B12" />
              </linearGradient>
            </defs>
            {/* back wall: panels + cyan strip lights */}
            {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-40 + i * 170} y={80} width={160} height={560} rx={8} fill="#1A1E2C" stroke="#262B3E" strokeWidth={3} />)}
            {[150, 420].map((y, k) => <rect key={k} x={-40} y={y} width={1560} height={6} rx={3} fill={CYAN} opacity={0.35} />)}
            <rect x={-40} y={640} width={2000} height={500} fill="url(#s37-floor)" />
            {/* the machine's flank with its exit slot */}
            <rect x={PORT_X} y={60} width={520} height={940} rx={18} fill="url(#s37-block)" />
            <rect x={PORT_X + 6} y={60} width={6} height={940} fill="#7A84A8" opacity={0.6} />
            {[200, 380, 860].map((y, k) => <rect key={k} x={PORT_X + 40} y={y} width={360} height={4} rx={2} fill={CYAN} opacity={0.3} />)}
            <rect x={PORT_X - 8} y={TRACK_Y - 70} width={40} height={84} rx={10} fill="#0A0614" />
            <rect x={PORT_X - 4} y={TRACK_Y - 60} width={10} height={64} rx={5} fill={VIOLET} opacity={0.5 + 0.5 * slotFlash} />
            <ellipse cx={PORT_X} cy={TRACK_Y - 28} rx={60} ry={70} fill={VIOLET} opacity={0.25 * slotFlash} style={{ filter: "blur(20px)", mixBlendMode: "screen" }} />
            <text x={PORT_X + 60} y={TRACK_Y - 90} fontFamily={FONT} fontWeight={900} fontSize={26} letterSpacing={3} fill="#9FB4D6">OUT</text>
            {/* the track */}
            <rect x={STACK_X - 40} y={TRACK_Y} width={PORT_X - STACK_X + 60} height={28} rx={8} fill="#2A2F44" />
            <rect x={STACK_X - 40} y={TRACK_Y} width={PORT_X - STACK_X + 60} height={4} rx={2} fill={CYAN} opacity={0.55} />
            {Array.from({ length: 18 }, (_, i) => <circle key={i} cx={STACK_X + 20 + i * 66} cy={TRACK_Y + 16} r={4} fill={CYAN} opacity={0.25 + 0.25 * Math.sin(frame / 4 - i)} />)}
            {/* the output tower */}
            <rect x={STACK_X - 150} y={TRACK_Y + 20} width={300} height={30} rx={8} fill="#2A2F44" />
            <rect x={STACK_X - 146} y={200} width={14} height={TRACK_Y - 180} rx={6} fill="#3A405A" />
            <rect x={STACK_X + 132} y={200} width={14} height={TRACK_Y - 180} rx={6} fill="#3A405A" />
            {count > 0 ? (
              <g>
                <rect x={STACK_X - 120} y={stackTop} width={240} height={TRACK_Y + 20 - stackTop} fill="#4A5A98" />
                {Array.from({ length: Math.ceil(count / 4) }, (_, i) => <rect key={i} x={STACK_X - 120} y={stackTop + i * THICK * 4} width={240} height={1.2} fill="#B98CFF" opacity={0.5} />)}
                <rect x={STACK_X - 120} y={stackTop} width={40} height={TRACK_Y + 20 - stackTop} fill="#FFFFFF" opacity={0.08} />
                <WaferDisc x={STACK_X} y={stackTop} rx={120} ry={22} printed={1} id="s37-top" />
              </g>
            ) : null}
            {/* wafers in flight (motion-blurred when the time-lapse runs fast) */}
            {inFlight.map(({ k, x, speed }) => {
              const blur = Math.max(0, Math.min(1, (speed - 40) / 120));
              return (
                <g key={k}>
                  {blur > 0.1 ? <rect x={x} y={TRACK_Y - 30} width={200 * blur} height={14} rx={7} fill="#B98CFF" opacity={0.25 * blur} /> : null}
                  <WaferDisc x={x} y={TRACK_Y - 12} rx={120 + 40 * blur} ry={24 - 6 * blur} printed={1} id={`s37-w${k}`} />
                </g>
              );
            })}
          </svg>
          {/* dim the hall while the hero wafer turns to us */}
          {dim > 0.01 ? <AbsoluteFill style={{ background: "#05060C", opacity: dim }} /> : null}
          {heroOn ? (
            <svg width={1920} height={1080} style={SVG}>
              <defs>
                <radialGradient id="s37-face" cx="0.4" cy="0.35" r="0.8">
                  <stop offset="0" stopColor="#8A9AE0" />
                  <stop offset="0.5" stopColor="#4A5AA0" />
                  <stop offset="1" stopColor="#2A3270" />
                </radialGradient>
              </defs>
              {tilt < 0.15 ? <WaferDisc x={hx} y={hy} rx={hrx} ry={hry} printed={1} id="s37-hero" /> : (
                <g transform={`translate(${hx} ${hy}) scale(${hrx / R} ${hry / R})`}>
                  <circle r={R + 8} fill="#1A1E34" />
                  <circle r={R} fill="url(#s37-face)" />
                  {dies.map((d, i) => {
                    const on = d.d <= litR;
                    const fresh = on ? Math.max(0, 1 - (litR - d.d) / 60) : 0;
                    return <rect key={i} x={d.x - PITCH / 2 + 2} y={d.y - PITCH / 2 + 2} width={PITCH - 4} height={PITCH - 4} rx={3} fill={on ? mix("#7A5AE0", "#FFFFFF", fresh * 0.7) : "#3A4890"} stroke={on ? "#C9B8FF" : "#5A6AB0"} strokeWidth={1} opacity={on ? 1 : 0.8} />;
                  })}
                  <circle r={R} fill="none" stroke="#FFFFFF" strokeOpacity={0.6} strokeWidth={4} />
                  <path d={`M -40 ${R - 2} L 40 ${R - 2}`} stroke="#1A1E34" strokeWidth={10} />
                  <ellipse cx={-R * 0.35} cy={-R * 0.45} rx={R * 0.5} ry={R * 0.16} fill="#FFFFFF" opacity={0.12} transform={`rotate(-25 ${-R * 0.35} ${-R * 0.45})`} />
                </g>
              )}
              {tilt > 0.5 ? <ellipse cx={hx} cy={hy + hry + 40} rx={hrx * 0.8} ry={30} fill={VIOLET} opacity={0.15 * tilt} style={{ filter: "blur(18px)" }} /> : null}
            </svg>
          ) : null}
          <Motes seed="s37" n={30} color="#BFEFFF" t={frame} area={{ x: 0, y: 60, w: 1920, h: 900 }} size={2} opacity={0.3} />
        </AbsoluteFill>
      </DepthLayer>
      <DepthLayer depth="foreground">
        <Bokeh seed="s37fg" n={5} colors={[CYAN, "#FFFFFF"]} rMin={40} rMax={90} area={{ x: 0, y: 0, w: 1920, h: 300 }} opacity={0.12} blur={12} />
        {/* the counter + the stopwatch */}
        {counterP > 0.01 ? (
          <div style={{ position: "absolute", left: 960, top: 70, transform: `translateX(-50%) scale(${Math.min(1.06, counterP) * (1 + 0.08 * Math.sin(counterPop * Math.PI))})`, opacity: Math.min(1, counterP * 1.5) * (1 - tilt * 0.85), fontFamily: FONT, textAlign: "center", background: "rgba(8,14,24,0.86)", border: `3px solid ${rgba(CYAN, 0.45)}`, borderRadius: 26, padding: "14px 40px 18px", boxShadow: `0 0 36px ${rgba(CYAN, 0.25)}` }}>
            <div style={{ color: "#BFEFFF", fontWeight: 900, fontSize: 26, letterSpacing: 3 }}>WAFERS</div>
            <div style={{ color: "#FFFFFF", fontWeight: 900, fontSize: 100, lineHeight: 1, fontVariantNumeric: "tabular-nums", textShadow: `0 0 24px ${rgba(CYAN, 0.6)}` }}>{count}</div>
            <div style={{ color: CYAN, fontWeight: 900, fontSize: 28 }}>in one hour</div>
          </div>
        ) : null}
        {counterP > 0.01 ? (
          <svg width={1920} height={1080} style={SVG} opacity={Math.min(1, counterP) * (1 - tilt * 0.85)}>
            <g transform="translate(1310 170)">
              <circle r={78} fill="rgba(8,14,24,0.88)" stroke={rgba(CYAN, 0.5)} strokeWidth={4} />
              <rect x={-12} y={-100} width={24} height={16} rx={5} fill="#3A4660" />
              {Array.from({ length: 12 }, (_, k) => {
                const a = (k / 12) * 2 * Math.PI;
                return <line key={k} x1={Math.sin(a) * 60} y1={-Math.cos(a) * 60} x2={Math.sin(a) * 70} y2={-Math.cos(a) * 70} stroke="#AFC2E0" strokeWidth={k % 3 === 0 ? 5 : 2} />;
              })}
              <path d={`M 0 0 L 0 -64 A 64 64 0 ${hourK > 0.5 ? 1 : 0} 1 ${Math.sin(hourK * 2 * Math.PI) * 64} ${-Math.cos(hourK * 2 * Math.PI) * 64} Z`} fill={CYAN} opacity={0.2} />
              <line x1={0} y1={0} x2={Math.sin(hourK * 2 * Math.PI) * 58} y2={-Math.cos(hourK * 2 * Math.PI) * 58} stroke={AMBER} strokeWidth={7} strokeLinecap="round" />
              <circle r={9} fill={AMBER} />
              <text y={118} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={28} fill="#E6EEFA">1 hour</text>
            </g>
          </svg>
        ) : null}
        {chipsP > 0.01 ? (
          <div style={{ position: "absolute", left: 1450, top: 470, transform: `scale(${Math.min(1.08, chipsP)})`, transformOrigin: "0 50%", opacity: Math.min(1, chipsP * 1.5), fontFamily: FONT, background: "rgba(8,14,24,0.88)", border: `3px solid ${rgba("#C9B8FF", 0.55)}`, borderRadius: 24, padding: "12px 30px 16px" }}>
            <div style={{ color: "#D9CCFF", fontWeight: 900, fontSize: 24, letterSpacing: 3 }}>CHIPS</div>
            <div style={{ color: "#FFFFFF", fontWeight: 900, fontSize: 84, lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>{litN}</div>
            <div style={{ color: "#C9B8FF", fontWeight: 800, fontSize: 24 }}>on one wafer</div>
          </div>
        ) : null}
        <Pill frame={frame} fps={fps} at={L(W10.hundreds) - 4} x={960} y={985} color="#E9DEFF" bg="rgba(14,8,40,0.85)" size={46}>
          hundreds of chips, every wafer
        </Pill>
        <Grade shadows="#05060A" highlights="#D9E6FF" strength={0.18} />
      </DepthLayer>
    </TactileStage>
  );
};
