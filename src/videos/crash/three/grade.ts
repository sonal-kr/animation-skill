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
    float ice = max(hue(h, 220., 34.), hue(h, 168., 30.))*smoothstep(.03,.09,C), red = hue(h, 27., 13.)*smoothstep(.13,.19,C)*smoothstep(.40,.55,L), keep = max(ice, red);
    ab += (vec2(.0,.030)*gB.x+vec2(.030,.0)*gB.y)*L*(1.-.7*keep);
    ab += vec2(-.006,-.034)*gB.z*(1.-smoothstep(.0,.42,L))*smoothstep(.0,.10,L)*(1.-.6*keep);
    ab += vec2(.007,.030)*gB.w*smoothstep(.52,.90,L)*(1.-smoothstep(.96,1.,L))*(1.-keep);
    C = length(ab); h = C > 1e-4 ? ab/C : vec2(1.,0.);
    float skin = hue(h, 52., 30.)*smoothstep(.22,.40,L)*(1.-smoothstep(.84,.95,L)), neon = hue(h, 128., 42.), blue = hue(h, 266., 26.), pink = hue(h, 330., 40.);
    C *= gA.w; C = mix(C, knee(C, .090, .168), skin*(1.-red)*gK); C = mix(C, knee(C*.94, .10, .185), neon*(1.-ice)); C = mix(C, knee(C, .130, .235), blue*(1.-ice)); C = mix(C, knee(C*.94, .10, .19), pink); C = mix(knee(C, .18, .30), C, keep);
    L -= .20*max(C-.10, 0.)*(1.-keep)*smoothstep(.1,.5,L);
    /* soft edge of the screen's colour range: only the strength gives way, never hue or light */
    vec3 c = o2g(vec3(L, h*C)); if(min(c.r, min(c.g, c.b)) < -.0005 || max(c.r, max(c.g, c.b)) > 1.0005){ float lo = 0., hi = 1.; for(int i=0;i<7;i++){ float m = (lo+hi)*.5; vec3 q = o2g(vec3(L, h*C*m)); if(min(q.r, min(q.g, q.b)) < 0. || max(q.r, max(q.g, q.b)) > 1.) hi = m; else lo = m; } c = o2g(vec3(L, h*C*lo)); }
    return g2s(clamp(c, 0., 1.)); }`;
