/**
 * Look sheet · frame 7 · CLOSING: dusk on a rooftop, violet → magenta → gold sky; the supplier web glows across the sky
 * in arcs; city lights below; she holds the tiny glowing droplet in her palm like a firefly, its violet light on her face.
 */
import React from "react";
import { AbsoluteFill } from "remotion";
import { TactileStage, DepthLayer, ExperiencerCharacter, useCharacterDrive, rand } from "../../../components/hybrid-kit";
import { LEAD, joints } from "../props/lead";
import { TinDroplet } from "../props/droplet";
import { Bokeh, Grade, Flare, SVG, Motes } from "../props/cine";

const NODES = Array.from({ length: 26 }, (_, i) => ({ x: rand(`cl-x${i}`, 60, 1860), y: rand(`cl-y${i}`, 60, 440) }));

export const FrameClosing: React.FC<{ t: number }> = ({ t }) => {
  const keys = [{ frame: 0, pose: { lean: 2, headTilt: 12, headTurn: -0.2, brow: 0.45, browAngle: 0.25, eyeOpen: 0.85, smile: 0.7, armL: 26, foreL: 122, armR: 26, foreR: 122, shrug: 0.2 } }];
  const drive = useCharacterDrive("viewer", keys, 0);
  const X = 1290, Y = 1760, Hh = 1500;
  const pts = joints(drive.pose, X, Y, Hh);
  const hand = { x: (pts.handL.x + pts.handR.x) / 2, y: (pts.handL.y + pts.handR.y) / 2 };
  return (
    <TactileStage mode="dayBloom" baseColor="#1A0A3A" palette={{ shadow: "#12062A", accents: ["#B46BFF", "#FFB45A", "#FF6AA8"] }} vignette={0.5} grain={0.05}>
      <DepthLayer depth="farSky">
        <AbsoluteFill style={{ background: "linear-gradient(180deg, #2A1070 0%, #6A1A9A 34%, #C2307A 58%, #FF8A4A 76%, #FFC86A 86%, #FFE6A8 100%)" }} />
        {/* the supplier web arcing across the sky */}
        <svg width={1920} height={1080} style={{ ...SVG, mixBlendMode: "screen" }}>
          {NODES.map((a, i) => {
            const b = NODES[(i * 7 + 3) % NODES.length];
            const mx = (a.x + b.x) / 2, my = Math.min(a.y, b.y) - Math.abs(a.x - b.x) * 0.28;
            return <path key={i} d={`M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}`} stroke="#FFE6F4" strokeWidth={2} fill="none" opacity={0.28} />;
          })}
          {NODES.map((n, i) => <circle key={i} cx={n.x} cy={n.y} r={i % 5 === 0 ? 7 : 4} fill={i % 5 === 0 ? "#FF6A6A" : "#FFF6E0"} opacity={0.9} />)}
        </svg>
      </DepthLayer>
      <DepthLayer depth="background">
        {/* city skyline with warm windows */}
        <svg width={1920} height={1080} style={SVG}>
          {Array.from({ length: 30 }, (_, i) => {
            const w = rand(`sk-w${i}`, 50, 110), h = rand(`sk-h${i}`, 80, 300);
            const x = i * 66 - 20;
            return (
              <g key={i}>
                <rect x={x} y={860 - h} width={w} height={h + 220} fill={i % 2 ? "#3A1450" : "#2A0E3E"} />
                {Array.from({ length: Math.floor(h / 30) }, (_, r) => (rand(`sk-l${i}-${r}`) > 0.55 ? <rect key={r} x={x + 10 + (r % 2) * 20} y={860 - h + 16 + r * 28} width={12} height={10} rx={2} fill="#FFC86A" opacity={0.85} /> : null))}
              </g>
            );
          })}
        </svg>
        <Bokeh seed="cl-city" n={30} colors={["#FFC86A", "#FF6AA8", "#FFE6A8"]} rMin={6} rMax={18} area={{ x: 0, y: 760, w: 1920, h: 160 }} opacity={0.6} blur={3} />
      </DepthLayer>
      <DepthLayer depth="midground">
        {/* rooftop parapet */}
        <svg width={1920} height={1080} style={SVG}>
          <rect x={0} y={930} width={1920} height={150} fill="#1A0830" />
          <rect x={0} y={930} width={1920} height={10} fill="#FF9A6A" opacity={0.5} />
        </svg>
      </DepthLayer>
      <DepthLayer depth="subject">
        <ExperiencerCharacter id="viewer" x={X} y={Y} height={Hh} look={LEAD} rim="#FFB45A" drive={drive} lookAt={{ x: -0.1, y: 0.75 }} />
        {/* violet light from the droplet on her face */}
        <div style={{ position: "absolute", left: hand.x - 260, top: hand.y - 380, width: 520, height: 520, borderRadius: "50%", background: "radial-gradient(circle, rgba(199,123,255,0.45), rgba(199,123,255,0) 65%)", mixBlendMode: "screen" }} />
        <svg width={1920} height={1080} style={SVG}>
          <TinDroplet id="firefly" x={hand.x} y={hand.y - 70} r={30} plasma={1} face={{ eyeOpen: 1, smile: 0.6, brow: 0.6 }} t={t} />
        </svg>
        <Motes seed="cl" n={40} color="#FFE6F4" t={t} area={{ x: hand.x - 300, y: hand.y - 400, w: 600, h: 500 }} size={2.4} opacity={0.6} />
      </DepthLayer>
      <DepthLayer depth="foreground">
        <Flare x={hand.x} y={hand.y - 70} color="#C77BFF" size={0.9} streak={0} opacity={0.8} line={false} ghosts={false} />
        <Grade shadows="#2A0650" highlights="#FFE6C8" strength={0.45} />
      </DepthLayer>
    </TactileStage>
  );
};
