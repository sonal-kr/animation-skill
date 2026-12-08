/**
 * lipSync.ts — letters → viseme → clean geometric mouth shape, blended over 3 frames and
 * scaled by live amplitude. Deterministic: derived only from word timings + frame.
 */
export type Viseme = "rest" | "MBP" | "AI" | "E" | "O" | "U" | "FV" | "L" | "WQ" | "TH";

export interface MouthShape {
  /** 0 (closed) .. 1 (wide open) */
  open: number;
  /** relative width 0.6 .. 1.3 */
  width: number;
  /** 0 = flat, 1 = round "O" */
  round: number;
  teeth: number;
  tongue: number;
  viseme: Viseme;
}

export const VISEMES: Record<Viseme, Omit<MouthShape, "viseme">> = {
  rest: { open: 0, width: 1, round: 0, teeth: 0, tongue: 0 },
  MBP: { open: 0, width: 0.92, round: 0, teeth: 0, tongue: 0 },
  AI: { open: 0.85, width: 1.12, round: 0.2, teeth: 0.6, tongue: 0.5 },
  E: { open: 0.45, width: 1.28, round: 0, teeth: 1, tongue: 0.2 },
  O: { open: 0.75, width: 0.78, round: 1, teeth: 0.2, tongue: 0.3 },
  U: { open: 0.4, width: 0.62, round: 1, teeth: 0, tongue: 0 },
  FV: { open: 0.18, width: 1.05, round: 0, teeth: 1, tongue: 0 },
  L: { open: 0.5, width: 1.0, round: 0.1, teeth: 0.7, tongue: 1 },
  WQ: { open: 0.3, width: 0.66, round: 0.9, teeth: 0, tongue: 0 },
  TH: { open: 0.3, width: 1.05, round: 0, teeth: 0.8, tongue: 0.9 },
};

const DIGRAPHS: [RegExp, Viseme][] = [
  [/^th/, "TH"],
  [/^(sh|ch|j)/, "E"],
  [/^(oo|ou|ew)/, "U"],
  [/^(ee|ea|ie)/, "E"],
  [/^(ph)/, "FV"],
  [/^(qu|wh)/, "WQ"],
];

function letterViseme(c: string): Viseme {
  if ("mbp".includes(c)) return "MBP";
  if ("ai".includes(c)) return "AI";
  if ("eycsxzgkhr".includes(c)) return "E";
  if (c === "o") return "O";
  if (c === "u") return "U";
  if ("fv".includes(c)) return "FV";
  if ("ltdn".includes(c)) return "L";
  if ("wq".includes(c)) return "WQ";
  return "AI";
}

/** Split a word into timed viseme units. */
export function wordVisemes(text: string): Viseme[] {
  const w = text.toLowerCase().replace(/[^a-z]/g, "");
  const out: Viseme[] = [];
  let i = 0;
  while (i < w.length) {
    const rest = w.slice(i);
    const d = DIGRAPHS.find(([re]) => re.test(rest));
    if (d) {
      out.push(d[1]);
      i += rest.match(d[0])![0].length;
    } else {
      out.push(letterViseme(w[i]));
      i++;
    }
  }
  // collapse doubles so the mouth doesn't stutter
  return out.filter((v, k) => k === 0 || v !== out[k - 1]);
}

interface WordLike {
  text: string;
  startFrame: number;
  endFrame: number;
}

function rawVisemeAt(words: WordLike[], frame: number): Viseme {
  const w = words.find((x) => frame >= x.startFrame && frame <= x.endFrame);
  if (!w) return "rest";
  const v = wordVisemes(w.text);
  if (!v.length) return "rest";
  const p = (frame - w.startFrame) / Math.max(1, w.endFrame - w.startFrame);
  return v[Math.min(v.length - 1, Math.floor(p * v.length))];
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Mouth shape at `frame`, blending the last 3 frames of visemes (no popping) and scaling by amplitude. */
export function visemeAt(words: WordLike[], frame: number, amplitude = 0.5): MouthShape {
  const weights = [0.5, 0.3, 0.2];
  const acc = { open: 0, width: 0, round: 0, teeth: 0, tongue: 0 };
  weights.forEach((wt, k) => {
    const s = VISEMES[rawVisemeAt(words, frame - k)];
    acc.open += s.open * wt;
    acc.width += s.width * wt;
    acc.round += s.round * wt;
    acc.teeth += s.teeth * wt;
    acc.tongue += s.tongue * wt;
  });
  const viseme = rawVisemeAt(words, frame);
  const ampGain = lerp(0.55, 1.25, Math.max(0, Math.min(1, amplitude)));
  return { ...acc, open: Math.min(1, acc.open * ampGain), viseme };
}

export const CLOSED_MOUTH: MouthShape = { ...VISEMES.rest, viseme: "rest" };
