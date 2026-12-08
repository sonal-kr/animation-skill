/**
 * The energy gauge used in S01 (the home world itself lives in homeworld.tsx).
 */
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { springAt, Glow, ImpactBurst } from "../../../components/hybrid-kit";
import { Chip } from "./space";

/**
 * Capsule energy gauge: a short lime "supply" stub, and a magenta "need" fill that launches at
 * `burstAt`, pops the cap and keeps rising out of the top of frame.
 */
export const EnergyGauge: React.FC<{ x: number; top: number; height: number; dockAt: number; burstAt: number; dim?: number }> = ({ x, top, height, dockAt, burstAt, dim = 1 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const w = 136;
  const dock = springAt(frame, fps, "HEAVY_SLAM", dockAt);
  if (frame < dockAt - 2) return null;
  const bottom = top + height;
  const supply = 74 * springAt(frame, fps, "SNAPPY_POP", dockAt + 14);
  const fill = springAt(frame, fps, "HEAVY_SLAM", burstAt);
  const popAt = burstAt + 26;
  const over = frame > popAt ? Math.min(1, (frame - popAt) / 70) : 0;
  const need = Math.min(height - 12, fill * height * 1.15) + over * (top + 220);
  const capT = Math.max(0, frame - popAt);
  const capX = capT * 7;
  const capY = -capT * 16 + 0.5 * 0.7 * capT * capT;
  const slide = (1 - dock) * 420;
  return (
    <div style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${slide}px)`, opacity: dim }}>
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {/* body */}
        <rect x={x - w / 2} y={top} width={w} height={height} rx={w / 2} fill="#13105A" />
        <rect x={x - w / 2 + 10} y={top + 10} width={w - 20} height={height - 20} rx={(w - 20) / 2} fill="#0C0A2A" />
        {/* need (magenta) */}
        {frame >= burstAt ? (
          <rect x={x - w / 2 + 18} y={bottom - 18 - need} width={w - 36} height={need} rx={(w - 36) / 2} fill="#FF2BD6" />
        ) : null}
        {/* supply (lime) */}
        <rect x={x - w / 2 + 18} y={bottom - 18 - supply} width={w - 36} height={supply} rx={(w - 36) / 2} fill="#8CFF2A" />
        <rect x={x - w / 2 + 26} y={top + 34} width={14} height={height - 90} rx={7} fill="#E4DEFF" opacity={0.12} />
        {/* cap */}
        <g transform={`translate(${capX} ${capY}) rotate(${capT * 9} ${x} ${top})`} opacity={capT > 60 ? Math.max(0, 1 - (capT - 60) / 20) : 1}>
          <rect x={x - w / 2 - 8} y={top - 22} width={w + 16} height={44} rx={22} fill="#3B2BC8" />
          <rect x={x - w / 2 + 6} y={top - 14} width={w - 30} height={10} rx={5} fill="#6E5BD0" />
        </g>
      </svg>
      <ImpactBurst at={popAt} x={x} y={top} color="#FF2BD6" dust="#FFA8EE" radius={200} flatten={0.6} seed="cap" />
      {over > 0 ? <Glow x={x} y={top - 40} radius={60} color="#FF2BD6" core="#FFA8EE" intensity={0.5 * over} /> : null}
      <div style={{ position: "absolute", left: x + w / 2 + 22, top: bottom - 70, opacity: Math.min(1, supply / 40) }}>
        <Chip text="Supply" color="#8CFF2A" size={26} />
      </div>
      <div style={{ position: "absolute", left: x + w / 2 + 22, top: Math.max(top + 40, bottom - 18 - need + 10), opacity: frame >= burstAt + 6 ? 1 : 0 }}>
        <Chip text="Need" color="#FF6FE0" size={26} />
      </div>
    </div>
  );
};
