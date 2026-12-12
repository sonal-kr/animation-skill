/**
 * S67 set pieces: the people who built the machine, seen from the front for a group photo.
 * `Person` is a stylised geometric figure (no likeness of anyone real): skin tone, hair, outfit (work clothes or a
 * white clean-room suit with a hood), a simple face, an optional wave. `CountryTag` is a plain-text adjective + flag
 * chip (DUTCH · GERMAN · AMERICAN · JAPANESE · KOREAN), the words the narrator says. `HallDusk` dims ASML's hall
 * (S60's HallRoom) to after-hours, tints its high window band with the time of day and throws one spot on the machine.
 */
import React from "react";
import { rand, rgba, mix, shade, light } from "../../../components/hybrid-kit";
import { FONT } from "./cine";
import { FlagArt, type Flag } from "./chess";

const SKINS = ["#F2CBA8", "#E0AC84", "#C68A62", "#9C6644", "#6E4630", "#F6D7BE", "#D8A47A", "#B07650"];
const HAIRS = ["#2A1A12", "#4A2E1C", "#151012", "#7A5A3A", "#B8A08A", "#3A2A22", "#D8C8B0", "#5A3A2A"];
const CLOTHES = ["#2E4A7A", "#3E7A72", "#7A2E3E", "#5A6A3A", "#4A4A5A", "#C8962A", "#E8E8EE", "#2A3A5A", "#8A4A6A", "#3A5A8A", "#6A4A3A", "#D86A4A"];
const LEGS = ["#2A2E44", "#3A3A48", "#4A3E34", "#1E2436", "#5A5A6A"];

export type PersonLook = {
  skin: string;
  hair: string;
  hairStyle: 0 | 1 | 2 | 3 | 4; // short · bun · long · bald · curly
  top: string;
  legs: string;
  suit: boolean; // white clean-room suit with hood
  badge: Flag | null;
};

export function lookFor(seed: string, opts: { suit?: boolean; badge?: Flag | null } = {}): PersonLook {
  const r = (k: string, n: number) => Math.floor(rand(`${seed}-${k}`) * n);
  return {
    skin: SKINS[r("s", SKINS.length)],
    hair: HAIRS[r("h", HAIRS.length)],
    hairStyle: r("hs", 5) as PersonLook["hairStyle"],
    top: CLOTHES[r("c", CLOTHES.length)],
    legs: LEGS[r("l", LEGS.length)],
    suit: opts.suit ?? rand(`${seed}-suit`) > 0.62,
    badge: opts.badge ?? null,
  };
}

/**
 * A front-facing person; origin = feet centre; ~210 px tall at s = 1.
 * walk: gait phase (radians), moving 0..1; wave 0..1 raises the screen-left arm; smile 0..1; lit: key light 0..1.
 */
export const Person: React.FC<{ x: number; y: number; s?: number; look: PersonLook; walk?: number; moving?: number; wave?: number; smile?: number; lit?: number; turn?: number; id: string }> = ({
  x, y, s = 1, look, walk = 0, moving = 0, wave = 0, smile = 0.5, lit = 1, turn = 0, id,
}) => {
  const bob = Math.abs(Math.sin(walk)) * 5 * moving;
  const lL = Math.max(0, Math.sin(walk)) * 10 * moving;
  const lR = Math.max(0, -Math.sin(walk)) * 10 * moving;
  const sw = Math.sin(walk) * 8 * moving;
  const top = look.suit ? "#F2F4FA" : look.top;
  const legs = look.suit ? "#E2E6F0" : look.legs;
  const dim = (c: string) => mix(c, "#1A1630", 0.55 * (1 - lit));
  const T = dim(top), Ts = shade(T, 0.18), Lg = dim(legs), Sk = dim(look.skin), Hr = dim(look.hair);
  const hx = turn * 4;
  const waveA = -20 - 150 * wave + 10 * Math.sin(walk * 2) * wave;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={2} rx={38} ry={8} fill="#1A1630" opacity={0.28} />
      {/* legs + shoes */}
      <rect x={-22} y={-96 + lL} width={19} height={96 - lL} rx={9} fill={Lg} />
      <rect x={3} y={-96 + lR} width={19} height={96 - lR} rx={9} fill={shade(Lg, 0.08)} />
      <ellipse cx={-13} cy={-3 - lL * 0.4} rx={14} ry={7} fill={look.suit ? "#7A9CE8" : "#1E1A26"} />
      <ellipse cx={13} cy={-3 - lR * 0.4} rx={14} ry={7} fill={look.suit ? "#7A9CE8" : "#1E1A26"} />
      <g transform={`translate(0 ${-bob})`}>
        {/* arms (behind the torso edge) */}
        <g transform={`rotate(${8 + sw} -30 -164)`}>
          <rect x={-40} y={-168} width={17} height={74} rx={8.5} fill={Ts} />
          <circle cx={-31.5} cy={-92} r={9} fill={look.suit ? "#8A7AF0" : Sk} />
        </g>
        <g transform={`rotate(${wave > 0.01 ? waveA : -8 - sw} 30 -164)`}>
          <rect x={23} y={-168} width={17} height={74} rx={8.5} fill={Ts} />
          <circle cx={31.5} cy={-92} r={9} fill={look.suit ? "#8A7AF0" : Sk} />
        </g>
        {/* torso */}
        <rect x={-30} y={-172} width={60} height={84} rx={22} fill={T} />
        <rect x={10} y={-168} width={16} height={76} rx={8} fill={Ts} opacity={0.6} />
        {look.suit ? (
          <rect x={-2} y={-168} width={4} height={70} fill={shade(T, 0.12)} />
        ) : (
          <path d="M -12 -172 L 0 -154 L 12 -172 Z" fill={light(T, 0.25)} opacity={0.9} />
        )}
        {/* lanyard badge with a flag chip */}
        {look.badge ? (
          <g>
            <path d="M -9 -170 L -5 -134 M 9 -170 L 5 -134" stroke={look.suit ? "#5A6AA8" : "#E8E0D0"} strokeWidth={2} />
            <rect x={-11} y={-136} width={22} height={18} rx={3} fill="#FFFFFF" />
            <g transform="translate(-8 -133)"><FlagArt f={look.badge} w={16} h={10} /></g>
          </g>
        ) : null}
        {/* head */}
        <g transform={`translate(${hx} 0)`}>
          <rect x={-8} y={-182} width={16} height={14} rx={6} fill={shade(Sk, 0.12)} />
          {look.suit ? (
            <>
              <rect x={-28} y={-226} width={56} height={58} rx={24} fill={T} />
              <ellipse cx={0} cy={-196} rx={18} ry={20} fill={Sk} />
            </>
          ) : (
            <>
              {look.hairStyle === 2 ? <rect x={-25} y={-210} width={50} height={54} rx={20} fill={Hr} /> : null}
              <ellipse cx={0} cy={-197} rx={21} ry={23} fill={Sk} />
              {look.hairStyle === 0 ? <path d="M -22 -198 C -22 -228, 22 -228, 22 -198 C 14 -212, -14 -212, -22 -198 Z" fill={Hr} /> : null}
              {look.hairStyle === 1 ? (
                <>
                  <path d="M -22 -196 C -22 -226, 22 -226, 22 -196 C 12 -212, -12 -212, -22 -196 Z" fill={Hr} />
                  <circle cx={0} cy={-224} r={11} fill={Hr} />
                </>
              ) : null}
              {look.hairStyle === 2 ? <path d="M -23 -192 C -24 -228, 24 -228, 23 -192 C 14 -214, -14 -214, -23 -192 Z" fill={Hr} /> : null}
              {look.hairStyle === 4 ? Array.from({ length: 7 }, (_, k) => <circle key={k} cx={-18 + k * 6} cy={-214 + Math.abs(k - 3) * 2.4} r={9} fill={Hr} />) : null}
              {look.hairStyle === 3 ? <path d="M -20 -204 C -16 -222, 16 -222, 20 -204" stroke={light(Sk, 0.2)} strokeWidth={3} fill="none" opacity={0.5} /> : null}
            </>
          )}
          {/* face */}
          <circle cx={-7} cy={-196} r={2.6} fill="#1E1420" />
          <circle cx={7} cy={-196} r={2.6} fill="#1E1420" />
          <path d={`M -7 -186 Q 0 ${-186 + 6 * smile} 7 -186`} stroke="#5A2A2A" strokeWidth={2.2} fill="none" strokeLinecap="round" />
          <circle cx={-12} cy={-189} r={3.5} fill="#E87A7A" opacity={0.25 * smile} />
          <circle cx={12} cy={-189} r={3.5} fill="#E87A7A" opacity={0.25 * smile} />
        </g>
      </g>
      <g id={id} />
    </g>
  );
};

/** plain-text country adjective + flag chip; (x, y) = centre; p = pop 0..1 */
export const CountryTag: React.FC<{ x: number; y: number; p: number; flag: Flag; word: string; o?: number }> = ({ x, y, p, flag, word, o = 1 }) => {
  if (p <= 0.01 || o <= 0.01) return null;
  const size = 34;
  const W = word.length * size * 0.74 + 116;
  const s = Math.min(1.08, p);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={Math.min(1, p * 1.6) * o}>
      <rect x={-W / 2 + 4} y={-30} width={W} height={64} rx={32} fill="#0A0614" opacity={0.3} />
      <rect x={-W / 2} y={-34} width={W} height={64} rx={32} fill="rgba(14,10,34,0.92)" stroke="#FFE2B0" strokeWidth={3} />
      <g transform={`translate(${-W / 2 + 22} -16)`}>
        <rect x={-2} y={-2} width={52} height={34} rx={5} fill="#FFFFFF" />
        <FlagArt f={flag} w={48} h={30} />
      </g>
      <text x={-W / 2 + 90} y={10} fontFamily={FONT} fontWeight={900} fontSize={size} letterSpacing={3} fill="#FFFFFF">{word}</text>
    </g>
  );
};

/**
 * After-hours light over S60's HallRoom (world units, hall floor 880). `dark` 0..1 dims the room; `sky` colours the
 * high window band (time of day); `spot` 0..1 is a soft light pool on the machine at `spotX`.
 */
export const HallDusk: React.FC<{ dark: number; sky: string; skyGlow: number; spot: number; spotX: number; id: string }> = ({ dark, sky, skyGlow, spot, spotX, id }) => (
  <g>
    {/* window band takes the sky colour */}
    {Array.from({ length: 22 }, (_, i) => (
      <g key={i}>
        <rect x={-560 + i * 210} y={150} width={180} height={64} rx={6} fill={sky} opacity={0.92} />
        <rect x={-560 + i * 210} y={150} width={180} height={64} rx={6} fill="#FFFFFF" opacity={0.18 * skyGlow} />
        <line x1={-470 + i * 210} y1={150} x2={-470 + i * 210} y2={214} stroke={shade(sky, 0.35)} strokeWidth={4} />
      </g>
    ))}
    {/* room dims */}
    <rect x={-600} y={-500} width={4500} height={2200} fill="#120E2A" opacity={0.86 * dark} />
    {/* sky light falling in from the band */}
    <defs>
      <linearGradient id={`${id}-fall`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={sky} stopOpacity={0.2 * skyGlow} />
        <stop offset="1" stopColor={sky} stopOpacity={0} />
      </linearGradient>
      <radialGradient id={`${id}-spot`} cx="0.5" cy="0.25" r="0.75">
        <stop offset="0" stopColor="#FFF2DA" stopOpacity={0.34} />
        <stop offset="0.6" stopColor="#FFD9A0" stopOpacity={0.08} />
        <stop offset="1" stopColor="#FFD9A0" stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect x={-600} y={214} width={4500} height={500} fill={`url(#${id}-fall)`} style={{ mixBlendMode: "screen" }} />
    {spot > 0.01 ? (
      <g opacity={spot} style={{ mixBlendMode: "screen" }}>
        <path d={`M ${spotX - 90} 120 L ${spotX + 90} 120 L ${spotX + 760} 1060 L ${spotX - 760} 1060 Z`} fill={`url(#${id}-spot)`} />
        <ellipse cx={spotX} cy={950} rx={760} ry={110} fill="#FFE2B0" opacity={0.12} />
      </g>
    ) : null}
  </g>
);

/** a white photo border (polaroid style) drawn in screen space around (x0..x1, y0..y1); p 0..1 slides it in */
export const PhotoBorder: React.FC<{ x0: number; y0: number; x1: number; y1: number; p: number; rot?: number }> = ({ x0, y0, x1, y1, p, rot = 0 }) => {
  if (p <= 0.01) return null;
  const m = 26, mb = 74;
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  const path = `M -4000 -4000 H 6000 V 6000 H -4000 Z M ${x0} ${y0} V ${y1} H ${x1} V ${y0} Z`;
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${rot * p}) translate(${-cx} ${-cy})`} opacity={Math.min(1, p * 1.4)}>
      <path d={path} fill="#05040F" opacity={0.86 * p} fillRule="evenodd" />
      <path d={`M ${x0 - m} ${y0 - m} H ${x1 + m} V ${y1 + mb} H ${x0 - m} Z M ${x0} ${y0} V ${y1} H ${x1} V ${y0} Z`} fill="#FBF8F0" fillRule="evenodd" />
      <rect x={x0 - m} y={y0 - m} width={x1 - x0 + 2 * m} height={y1 - y0 + m + mb} fill="none" stroke="#D8D2C4" strokeWidth={2} />
    </g>
  );
};

export { rgba };
