/** The only overlay of the film: the year and a small lantern with the number still lit. It comes when a number changes and leaves again. */
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { PAL } from "./palette";
import { ss } from "./three/ease";

/** frame, year, lanterns; numbers glide between keys */
export const HUD_KEYS: [number, number, number][] = [[1540, 2526, 1], [1760, 2027, 10000], [7040, 2027, 10000], [7110, 2027, 9800], [7834, 2027, 9800], [7835, 2030, 9800], [8455, 2030, 9800], [8456, 2041, 9800], [8602, 2041, 9800], [8696, 2041, 8000], [9846, 2041, 8000], [9962, 2041, 8700], [10338, 2041, 8700], [10374, 2094, 8700], [11437, 2094, 8700], [11500, 2094, 7400], [13208, 2094, 7400], [13209, 2101, 7400], [13535, 2101, 7400], [13536, 2102, 7400], [15104, 2102, 7400], [15142, 2181, 7400], [15764, 2181, 7400], [15836, 2181, 5800], [17280, 2181, 5800], [17346, 2181, 6100], [18034, 2181, 6100], [18035, 2182, 6100], [18866, 2182, 6100], [18906, 2268, 6100], [19835, 2268, 6100], [19946, 2268, 4200], [22984, 2268, 4200], [23026, 2359, 4200], [24070, 2359, 4200], [24140, 2359, 3901], [27180, 2359, 3901], [27424, 2526, 1], [34210, 2526, 1], [34236, 2526, 0], [35978, 2526, 0], [36034, 2566, 0], [37904, 2566, 0], [37928, 2566, 1]];
/** when it is on screen */
export const HUD_WINDOWS: [number, number][] = [[1512, 2030], [7030, 7178], [7848, 8150], [8462, 8720], [9836, 10040], [10338, 10540], [11428, 11512], [13222, 13400], [13545, 13705], [15098, 15330], [15752, 15846], [17262, 17378], [18046, 18240], [18862, 19050], [19800, 19996], [22960, 23236], [24048, 24236], [27152, 27640], [30660, 30930], [34196, 34420], [35962, 36176], [37884, 38130]];
export const hudAt = (f: number) => { const k = HUD_KEYS; if (f <= k[0][0]) return k[0].slice(1); for (let i = 0; i + 1 < k.length; i++) if (f < k[i + 1][0]) { const t = ss(f, k[i][0], k[i + 1][0]); return [k[i][1] + (k[i + 1][1] - k[i][1]) * t, k[i][2] + (k[i + 1][2] - k[i][2]) * (i ? t : Math.pow(t, 1.5))]; } return k[k.length - 1].slice(1); };
export const HUD: React.FC = () => {
  const f = useCurrentFrame(), k = Math.max(...HUD_WINDOWS.map(([a, b]) => ss(f, a, a + 26) * (1 - ss(f, b - 22, b)))); if (k < 0.004) return null; const [y, n] = hudAt(f), lit = Math.min(1, n / 10000), num = Math.round(n).toLocaleString("en-US");
  const shadow = "0 2px 14px rgba(2,6,23,.75), 0 0 2px rgba(2,6,23,.9)";
  return <AbsoluteFill style={{ opacity: k, transform: `translateY(${(1 - k) * -18}px)`, fontFamily: "Nunito, sans-serif", color: "#FFF6E2" }}>
    <div style={{ position: "absolute", left: 64, top: 50, display: "flex", alignItems: "center", gap: 26 }}>
      <div style={{ fontWeight: 900, fontSize: 54, letterSpacing: 1, textShadow: shadow, fontVariantNumeric: "tabular-nums" }}>{Math.round(y)}</div>
      <div style={{ width: 2, height: 44, background: "rgba(255,246,226,.45)" }} />
      <svg width="36" height="54" viewBox="0 0 36 54" style={{ filter: `drop-shadow(0 0 ${4 + 12 * lit}px ${PAL.amber})` }}>
        <path d="M18 2 v5 M12 8 h12 l3 6 h-18 z M10 46 h16 v4 h-16 z" fill="#C98A2B" stroke="#F6D08A" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M10 15 Q0 30 11 45 h14 Q36 30 26 15 z" fill="rgba(255,190,80,.26)" stroke="#FFE3AE" strokeWidth="1.8" />
        <path d="M18 41 Q10 34 18 21 Q26 34 18 41" fill="#FFC23D" transform={`translate(18 41) scale(${1 + 0.05 * Math.sin(f * 0.3)} ${1 + 0.07 * Math.sin(f * 0.23)}) translate(-18 -41)`} />
      </svg>
      <div style={{ fontWeight: 800, fontSize: 40, textShadow: shadow, fontVariantNumeric: "tabular-nums" }}>{num}</div>
    </div></AbsoluteFill>;
};
