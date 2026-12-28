/**
 * The film grade: one look for the whole take, driven by keys along the film (frame number → numbers, eased between keys).
 * It runs last, on the finished picture, in OKLab: light and colour are moved separately, so contrast never burns a colour.
 *   balance → light → S-curve → split tone (blue shadows, warm lights) → skin, neon and blue are tamed, Moth's ice blue and the red lamps are left alone → film density → soft gamut edge
 */
export interface Grade {
  /** light: 1 = as drawn, more = brighter middle, black and white stay */ ev: number;
  /** contrast round the pivot, 1 = none */ con: number; piv: number;
  /** cold (-) to warm (+) and green (-) to pink (+) */ temp: number; tint: number;
  /** colour strength */ sat: number;
  /** how blue the shadows and how golden the lights are */ sh: number; hi: number;
  /** how firmly orange is held back to natural skin; 0 where a whole scene is lamplight */ skin: number;
}
export const GRADE_GLSL = `uniform vec4 gA, gB; uniform float gK;
  vec3 g2l(vec3 c){ return mix(c/12.92, pow(max((c+.055)/1.055, vec3(0.)), vec3(2.4)), step(.04045, c)); }
  vec3 g2s(vec3 c){ return mix(12.92*c, 1.055*pow(max(c, vec3(1e-6)), vec3(1./2.4))-.055, step(.0031308, c)); }
  vec3 g2o(vec3 c){ vec3 m = vec3(dot(c, vec3(.4122214708,.5363325363,.0514459929)), dot(c, vec3(.2119034982,.6806995451,.1073969566)), dot(c, vec3(.0883024619,.2817188376,.6299787005))); m = pow(max(m, vec3(0.)), vec3(1./3.)); return vec3(dot(m, vec3(.2104542553,.7936177850,-.0040720468)), dot(m, vec3(1.9779984951,-2.4285922050,.4505937099)), dot(m, vec3(.0259040371,.7827717662,-.8086757660))); }
  vec3 o2g(vec3 o){ vec3 m = vec3(o.x+.3963377774*o.y+.2158037573*o.z, o.x-.1055613458*o.y-.0638541728*o.z, o.x-.0894841775*o.y-1.2914855480*o.z); m = m*m*m; return vec3(dot(m, vec3(4.0767416621,-3.3077115913,.2309699292)), dot(m, vec3(-1.2684380046,2.6097574011,-.3413193965)), dot(m, vec3(-.0041960863,-.7034186147,1.7076147010))); }
  /** 1 on the hue (degrees), 0 at w degrees from it */
  float hue(vec2 h, float d, float w){ float a = radians(d); return smoothstep(cos(radians(w)), cos(radians(w*.35)), dot(h, vec2(cos(a), sin(a)))); }
  /** everything under k stays, the rest is folded into the room up to m */
  float knee(float c, float k, float m){ return c < k ? c : k+(m-k)*(1.-exp(-(c-k)/(m-k))); }
  vec3 grade(vec3 s){
    vec3 o = g2o(g2l(clamp(s, 0., 1.))); float L = clamp(o.x, 0., 1.);
    L = L*gA.x/(1.+L*(gA.x-1.));
    float p = gA.z; L = L < p ? p*pow(L/p, gA.y) : 1.-(1.-p)*pow((1.-L)/(1.-p), gA.y);
    vec2 ab = o.yz; float C = length(ab); vec2 h = C > 1e-4 ? ab/C : vec2(1.,0.);
    float ice = hue(h, 220., 34.)*smoothstep(.03,.09,C), red = hue(h, 27., 13.)*smoothstep(.13,.19,C)*smoothstep(.40,.55,L), keep = max(ice, red);
    ab += (vec2(.0,.030)*gB.x+vec2(.030,.0)*gB.y)*L*(1.-.7*keep);
    ab += vec2(-.006,-.034)*gB.z*(1.-smoothstep(.0,.42,L))*smoothstep(.0,.10,L)*(1.-.6*keep);
    ab += vec2(.007,.030)*gB.w*smoothstep(.52,.90,L)*(1.-smoothstep(.96,1.,L))*(1.-keep);
    C = length(ab); h = C > 1e-4 ? ab/C : vec2(1.,0.);
    float skin = hue(h, 52., 30.)*smoothstep(.22,.40,L)*(1.-smoothstep(.84,.95,L)), neon = hue(h, 128., 42.), blue = hue(h, 266., 26.), pink = hue(h, 330., 40.);
    C *= gA.w; C = mix(C, knee(C, .090, .168), skin*(1.-red)*gK); C = mix(C, knee(C*.80, .070, .150), neon); C = mix(C, knee(C, .110, .215), blue*(1.-ice)); C = mix(C, knee(C*.94, .10, .19), pink); C = mix(knee(C, .15, .27), C, keep);
    L -= .20*max(C-.10, 0.)*(1.-keep)*smoothstep(.1,.5,L);
    /* soft edge of the screen's colour range: only the strength gives way, never hue or light */
    vec3 c = o2g(vec3(L, h*C)); if(min(c.r, min(c.g, c.b)) < -.0005 || max(c.r, max(c.g, c.b)) > 1.0005){ float lo = 0., hi = 1.; for(int i=0;i<7;i++){ float m = (lo+hi)*.5; vec3 q = o2g(vec3(L, h*C*m)); if(min(q.r, min(q.g, q.b)) < 0. || max(q.r, max(q.g, q.b)) > 1.) hi = m; else lo = m; } c = o2g(vec3(L, h*C*lo)); }
    return g2s(clamp(c, 0., 1.)); }`;
const B: Grade = { ev: 1.1, con: 1.13, piv: 0.44, temp: 0, tint: 0, sat: 1.02, sh: 1, hi: 1, skin: 1 };
const DAWN: Partial<Grade> = { ev: 1.12, hi: 1.3 }, NIGHT: Partial<Grade> = { ev: 1.32, con: 1.27, piv: 0.36, sh: 0.9, hi: 1.2 }, PLAY: Partial<Grade> = { ev: 1.36, con: 1.36, piv: 0.5, temp: 0.1, tint: -0.42, sat: 0.96, sh: 0.4, hi: 0.5, skin: 0 };
/** the low view up at the three */
const TRIO: Partial<Grade> = { ev: 1.42, con: 1.16, piv: 0.36, hi: 1.2 };
/** where the look changes: [middle frame, half length of the change, look]. The short ones sit inside a passage of light, where nobody can see them. */
const CUES: [number, number, Partial<Grade>][] = [
  [0, 0, DAWN], [404, 10, { ev: 1.24, con: 1.22, piv: 0.38 }], [605, 10, { ev: 1.18, temp: 0.2 }], [786, 10, { ev: 1.32, con: 1.24, piv: 0.36 }], [938, 10, NIGHT], [1196, 10, { ev: 1.32, con: 1.24, piv: 0.36 }], [1580, 50, { ev: 1.06, con: 1.18, hi: 1.4, sat: 1.05 }], [2640, 60, DAWN], [2850, 90, NIGHT], [3720, 60, { ev: 1.2, hi: 1.2 }],
  [4704, 10, PLAY], [6886, 10, { ev: 1.08, con: 1.16 }],
  [7527, 10, { ev: 1.34, con: 1.28, piv: 0.37, sh: 0.7, hi: 1.5 }], [8160, 120, { ev: 1.08, con: 1.16, hi: 1.3 }], [8870, 60, { ev: 1.12, temp: 0.15 }], [9577, 10, PLAY], [10638, 10, { ev: 1.14 }], [11243, 10, { ev: 1.12, temp: 0.1, skin: 0.8 }], [11620, 10, { ev: 1.12, con: 1.18, piv: 0.48, temp: 0.35, hi: 1.2, sat: 1.04 }],
  [13196, 10, { ev: 1.05, con: 1.16 }], [13500, 50, { ev: 1.14, con: 1.2, piv: 0.5, temp: 0.4, sat: 1.05 }], [13800, 60, { ev: 1.24, con: 1.24, piv: 0.52, temp: 0.6, sat: 1.1, hi: 1.3 }], [14480, 50, { ev: 1.06, con: 1.16, temp: 0.2, hi: 1.3 }], [14770, 50, { ev: 1.2, con: 1.18, piv: 0.48, temp: 0.45, hi: 1.2 }],
  [15475, 10, { ev: 1.46, con: 1.28, piv: 0.33, sh: 0.6, hi: 1.6 }], [15913, 60, { ev: 1.18, con: 1.16, hi: 1.4, sat: 1.04 }], [16830, 90, { ev: 1.2, con: 1.18, piv: 0.4, sh: 0.7, sat: 0.98 }], [17660, 60, { ev: 1.56, con: 1.28, piv: 0.31, temp: 0.2, sh: 0.6, hi: 1.3 }], [18868, 10, { ev: 1.18, con: 1.16 }], [19620, 60, NIGHT],
  [21032, 10, PLAY], [21590, 10, NIGHT], [23010, 50, { ev: 1.52, con: 1.28, piv: 0.31, sh: 0.8, hi: 1.2 }], [23935, 10, DAWN], [24455, 25, TRIO], [24605, 25, DAWN], [24985, 40, { ev: 1.28, con: 1.05, piv: 0.4, hi: 1.2 }], [25840, 60, DAWN], [26290, 60, { ev: 1.06, con: 1.16 }], [26670, 10, PLAY], [27376, 10, { ev: 1.14, hi: 1.2 }], [29030, 25, TRIO], [29255, 25, { ev: 1.18, hi: 1.3, temp: 0.1 }],
  [30666, 10, { ev: 1.12, con: 1.18, piv: 0.48, temp: 0.3, hi: 1.3 }], [31900, 200, { ev: 1.06, con: 1.18, hi: 1.5, sat: 1.05 }], [32404, 10, { ev: 0.95, con: 1.2, piv: 0.6 }], [32736, 10, { ev: 1.48, con: 1.26, piv: 0.32, sh: 0.7, hi: 1.2, skin: 0.6 }], [33330, 90, NIGHT], [33590, 40, { ev: 1.22, con: 1.16, temp: 0.1, hi: 1.2, skin: 0.7 }], [33980, 60, { ev: 1.34, con: 1.24, piv: 0.31 }], [34110, 20, { ev: 1.04, con: 1.14 }],
];
/** the keys along the film */
export const LOOK: [number, Grade][] = CUES.flatMap(([f, w, g], i): [number, Grade][] => { const now = { ...B, ...g }; return i ? [[f - w, { ...B, ...CUES[i - 1][2] }], [f + w, now]] : [[f, now]]; });
export const gradeAt = (f: number): Grade => {
  let i = 0; while (i < LOOK.length - 1 && f >= LOOK[i + 1][0]) i++; const a = LOOK[i][1], n = LOOK[i + 1]; if (!n) return a; const t = (f - LOOK[i][0]) / (n[0] - LOOK[i][0]), k = t * t * (3 - 2 * t), o = { ...a };
  for (const q of Object.keys(o) as (keyof Grade)[]) o[q] = a[q] + (n[1][q] - a[q]) * k; return o;
};
export const gradeUniforms = (g: Grade): [number[], number[], number] => [[g.ev, g.con, g.piv, g.sat], [g.temp, g.tint, g.sh, g.hi], g.skin];
