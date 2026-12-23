/** The surfaces of Norhaven. Windows are drawn by the material: every pane has a room behind it that belongs to somebody. */
import * as THREE from "three";
import { PAL } from "../palette";
import { BAKE, patch, setLight, tame } from "./kit";

const V_UV = (s: THREE.WebGLProgramParametersWithUniforms) => { s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\n varying vec2 vFu;").replace("#include <begin_vertex>", "#include <begin_vertex>\n vFu = uv;"); s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\n varying vec2 vFu; uniform sampler2D uBlk;\n vec4 blkAt(vec3 p){ vec2 c = clamp(floor(p.xz/60.+vec2(6.,5.)), vec2(0.), vec2(11.,9.)); vec4 q = texture2D(uBlk, (c+.5)/vec2(12.,10.)); return vec4(q.rgb*q.rgb, q.a); }"); };
export interface FacadeOpt { /** bay and floor size, metres */ bay: number; floor: number; /** window: left, bottom, right, top as shares */ win: [number, number, number, number]; wall: string[]; frame?: string; rough?: number; /** one fixed light instead of the block's: colour and brightness */ own?: { value: THREE.Vector4 }; /** glass shop front: deeper, brighter rooms */ deep?: number; baked?: boolean; bars?: number }
/** walls with windows and the rooms behind them */
export function facade(id: string, o: FacadeOpt) {
  const n = (x: number) => x.toFixed(3), c = o.wall.map((h) => { const q = new THREE.Color(h); return `vec3(${n(q.r)},${n(q.g)},${n(q.b)})`; }), fr = new THREE.Color(o.frame ?? PAL.iron), [l, b, r, t] = o.win;
  const m = setLight(new THREE.MeshPhysicalMaterial({ color: "#ffffff", roughness: o.rough ?? 0.7, envMapIntensity: 1 }), o.baked ?? true, 1);
  return patch(tame(m, 1.5), "fac" + id, (s) => {
    V_UV(s); if (o.own) s.uniforms.uOwn = o.own;
    s.fragmentShader = s.fragmentShader.replace("#include <color_pars_fragment>", `#include <color_pars_fragment>\n ${o.own ? "uniform vec4 uOwn;" : ""} float gW, gFar; vec2 gCell; vec3 gEm;`)
      .replace("#include <map_fragment>", `{ vec2 S = vec2(${n(o.bay)}, ${n(o.floor)}), q = vFu/S; gCell = floor(q); vec2 u = fract(q), w = fwidth(vFu)/S*.75+1e-4; vec4 B = vec4(${n(l)},${n(b)},${n(r)},${n(t)});
        vec2 a = smoothstep(B.xy-w, B.xy+w, u)*(1.-smoothstep(B.zw-w, B.zw+w, u)); float bars = 1.; ${o.bars ? `{ float x = abs(fract((u.x-B.x)/(B.z-B.x)*${n(o.bars)}+.5)-.5)*(B.z-B.x)/${n(o.bars)}*S.x; bars = smoothstep(.022, .022+fwidth(vFu.x), x); }` : ""} gFar = smoothstep(.25, .8, max(w.x, w.y)); float cov = (B.z-B.x)*(B.w-B.y); gW = mix(a.x*a.y*bars, cov, gFar);
        float edge = mix(smoothstep(.035/S.x+w.x, .035/S.x, min(abs(u.x-B.x), abs(u.x-B.z)))*step(B.y-.02,u.y)*step(u.y,B.w+.02) + smoothstep(.035/S.y+w.y, .035/S.y, min(abs(u.y-B.y), abs(u.y-B.w)))*step(B.x-.02,u.x)*step(u.x,B.z+.02), 0., gFar);
        vec2 bl = floor(vWp.xz/60.+vec2(6.,5.)); float hs = hN(vec3(bl, 3.)+floor(vFu.x/400.)); vec3 W = ${c.length === 1 ? c[0] : c.length === 2 ? `mix(${c[0]}, ${c[1]}, step(.5,hs))` : `hs < .34 ? ${c[0]} : hs < .67 ? ${c[1]} : ${c[2]}`};
        float jo = smoothstep(.012+fwidth(vFu.y), .0, abs(fract(u.y)*S.y-.02))*(1.-gFar); float dirt = nN(vec3(vFu*vec2(.8,.25), hs*9.))*.12 + nN(vec3(vFu*7., 1.))*.05; W *= 1.02-dirt; W *= 1.-.35*jo; W = mix(W, vec3(${n(fr.r)},${n(fr.g)},${n(fr.b)}), clamp(edge+ (1.-bars)*a.x*a.y*(1.-gFar), 0., 1.));
        diffuseColor.rgb = mix(W, vec3(.012,.030,.075), gW);
        // the room: a box behind the pane, seen in true perspective
        gEm = vec3(0.); vec3 N = normalize(vWn), V = normalize(vWp-cameraPosition), T = vec3(-N.z, 0., N.x); vec3 d = vec3(dot(V,T), V.y, max(.02, -dot(V,N))); float D = ${n(o.deep ?? 4.6)}; vec2 p0 = u*S; vec3 tt = vec3(((d.x>0.?S.x:0.)-p0.x)/(abs(d.x)<1e-4?1e-4:d.x), ((d.y>0.?S.y:0.)-p0.y)/(abs(d.y)<1e-4?1e-4:d.y), D/d.z); float k = min(tt.x, min(tt.y, tt.z)); vec3 h = vec3(p0,0.)+d*k; float dz = h.z/D;
        ${o.own ? "vec4 L = uOwn;" : "vec4 L = blkAt(vWp-N*.8);"} float r0 = hN(vec3(gCell, hs*37.)), r1 = hN(vec3(gCell+5., hs*11.)), on = smoothstep(r0*.88, r0*.88+.09, L.a)*step(.10, r1); on = mix(on, L.a*.8, gFar);
        vec3 warm = mix(vec3(1.,.80,.56), vec3(1.,.93,.82), r1), tint = L.rgb/max(.25,max(L.r,max(L.g,L.b))), lc = mix(warm, tint, .34), hot = mix(warm, tint, .80); vec3 c; float r2 = hN(vec3(gCell+9., hs*23.));
        if(tt.z <= tt.x && tt.z <= tt.y){ // back wall: a door, a shelf or a picture, and dark furniture in front
          c = mix(lc, hot, smoothstep(.2,1.,h.y/S.y)*.55)*(.30+.26*h.y/S.y); float dx = abs(h.x-S.x*(.2+.6*r0)); c *= 1.-.55*step(dx,.45)*step(h.y,2.1)*step(r2,.45); if(r2 > .55){ float g = step(abs(fract(h.y/.42)-.5),.42)*step(abs(h.x-S.x*.5),S.x*.36)*step(.5,h.y)*step(h.y,2.5); c *= 1.-.38*g*step(.35,hN(vec3(floor(h.xy/vec2(.16,.42)), gCell.x+gCell.y))); }
          float fu = S.y*(.13+.17*hN(vec3(floor(h.x*1.1), gCell))); c *= 1.-.72*smoothstep(fu+.03,fu,h.y); }
        else if(tt.y <= tt.x){ if(d.y > 0.){ c = lc*(.40-.12*dz); float lx = abs(fract(h.x/S.x*1.5+.25)-.5); c += hot*1.25*smoothstep(.10,.07,lx)*step(.12,dz)*step(dz,.88); } else c = lc*vec3(.62,.50,.42)*(.30-.10*dz); }
        else c = mix(lc, hot, .25)*(.24+.18*h.y/S.y)*(1.05-.35*dz);
        c *= .55+.75*r2; float blind = step(.84, hN(vec3(gCell, 91.+hs)))*step(1.-.6*r1, u.y); c = mix(c, lc*.40*(.85+.15*sin(p0.y*60.)), blind); vec3 far = mix(warm, L.rgb*1.15, .86)*.50; float ff = max(gFar, smoothstep(45.,170.,length(vWp-cameraPosition))); gEm = mix(c*1.45, far, ff)*on*uWin*gW; diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb*.5, on*gW); }`)
      .replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>\n roughnessFactor = mix(roughnessFactor, .075+.10*gFar, gW);`)
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>\n { vec3 j = vec3(hN(vec3(gCell,1.)), hN(vec3(gCell,2.)), hN(vec3(gCell,3.)))-.5; normal = normalize(normal + (viewMatrix*vec4(j,0.)).xyz*.022*gW*(1.-gFar)); }`)
      .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>\n totalEmissiveRadiance += gEm;`)
      .replace("#include <lights_fragment_end>", "#include <lights_fragment_end>\n reflectedLight.directSpecular *= 1.-.90*gW;");
  });
}
/** thin strips that carry the colour of the block's owner; k = brightness */
export const led = (k = 2.2) => { const m = new THREE.MeshBasicMaterial({ color: "#ffffff" }); m.onBeforeCompile = (s) => { Object.assign(s.uniforms, BAKE); s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\n varying vec3 vWq; uniform vec3 uPop;").replace("#include <begin_vertex>", "#include <begin_vertex>\n vWq = (modelMatrix*vec4(position,1.)).xyz; if(uPop.x > .5){ vec2 bc = (floor(vWq.xz/60.)+.5)*60.; float pk = clamp((bc.y+18.*sin(bc.x*.05)-uPop.y)/uPop.z, 0., 1.), pe = 1.-pow(1.-pk,3.); pe = pe*(1.+.22*sin(pk*3.14159)*(1.-pk)*1.6); if(vWq.y > .2) transformed.y *= pe; }"); s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\n varying vec3 vWq; uniform sampler2D uBlk; uniform float uWin;").replace("#include <opaque_fragment>", `vec2 c = clamp(floor(vWq.xz/60.+vec2(6.,5.)), vec2(0.), vec2(11.,9.)); vec4 q = texture2D(uBlk, (c+.5)/vec2(12.,10.)); outgoingLight = q.rgb*q.rgb*q.a*${k.toFixed(2)}*(.35+.65*uWin) + vec3(.05,.09,.18)*(1.-q.a);\n#include <opaque_fragment>`); }; m.customProgramCacheKey = () => "led" + k; return m; };
/** roof lights: glass over a lit hall */
export const roofGlass = () => patch(setLight(new THREE.MeshPhysicalMaterial({ color: "#16306E", roughness: 0.12, envMapIntensity: 1.1 }), true, 1), "rg", (s) => { V_UV(s); s.fragmentShader = s.fragmentShader.replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>\n { vec4 L = blkAt(vWp); vec2 g = abs(fract(vWp.xz/1.5)-.5); float fr = smoothstep(.47,.44,max(g.x,g.y)); totalEmissiveRadiance += mix(L.rgb, vec3(1.,.85,.6), .12)*L.a*uWin*.95*fr; diffuseColor.rgb = mix(vec3(.5,.6,.75), diffuseColor.rgb, fr); }`); });

/** the ground of the whole city, worked out from the place itself: roads, tram bed, paving, crossings, the canal */
export function groundMat(hole: { value: number }) {
  const m = setLight(new THREE.MeshPhysicalMaterial({ color: "#ffffff", roughness: 0.8, envMapIntensity: 0.38 }), false, 1);
  return patch(m, "ground", (s) => {
    s.uniforms.uHole = hole; s.fragmentShader = s.fragmentShader.replace("#include <color_pars_fragment>", `#include <color_pars_fragment>\n uniform float uHole; float gR;
      vec3 paveAt(vec2 p, out float gro){ vec2 q = p/vec2(1.2,.6); q.x += .5*mod(floor(q.y),2.); vec2 c = floor(q), u = fract(q), w = fwidth(p)/vec2(1.2,.6); vec2 e = smoothstep(vec2(.008,.016)+w, vec2(.008,.016), min(u,1.-u)); gro = max(e.x,e.y)*smoothstep(.5,.1,max(w.x,w.y)); float h = hN(vec3(c,1.)); return mix(vec3(.40,.43,.49), vec3(.56,.59,.64), h)*(.93+.10*nN(vec3(p*9.,2.))); }`)
      .replace("#include <map_fragment>", `{ vec2 p = vWp.xz, c = floor(p/60.+.5)*60., d = abs(p-c); float av = step(abs(c.x), .5); bool onX = d.x < 7.6, onZ = d.y < 7.6; float dist = onX && (!onZ || d.x < d.y || true) ? d.x : d.y; if(onX && onZ) dist = min(d.x, d.y); else if(!onX) dist = d.y;
        float along = onX && !onZ ? p.y : p.x; bool cross_ = onX && onZ; if(uHole > .5 && abs(p.x+180.) < 4.4 && d.y > 5.2 && p.y < 318.) discard;
        float gro; vec3 pv = paveAt(onX && !onZ ? p.yx : p, gro); vec3 asp = vec3(.082,.090,.108)*(.80+.16*nN(vec3(p*.5,1.))+.14*nN(vec3(p*24.,3.))+.22*nN(vec3(p*85.,7.))); { vec2 pc = floor(p/vec2(5.,9.)); float pr = hN(vec3(pc,5.)); vec2 pu = abs(fract(p/vec2(5.,9.))-.5); float inP = step(pr,.16)*step(max(pu.x*1.2,pu.y),.30); asp *= 1.-.25*inP; float tar = smoothstep(.012,.0,abs(max(pu.x*1.2,pu.y)-.30))*step(pr,.16); asp *= 1.-.5*tar; } float fw = fwidth(dist); float road = 1.-smoothstep(4.55-fw, 4.55+fw, dist); vec3 C = mix(pv*(1.-.45*gro), asp, road); gR = mix(.62, .80, road);
        float kerb = smoothstep(.11+fw, .11, abs(dist-4.62)); C = mix(C, vec3(.74,.80,.90), kerb*.85);
        bool tram = (av > .5 && onX) || (abs(c.y-300.) < .5 && onZ && !(av > .5 && d.x < 4.5 && p.y < 296.)); float td = av > .5 && onX && p.y < 300. ? d.x : d.y; if(tram && road > .5){ float bed = 1.-smoothstep(1.55-fw, 1.55+fw, td); float gl = nN(vec3(p*3.,5.))*.6+nN(vec3(p*22.,6.))*.6; vec3 gr = mix(vec3(.05,.20,.03), vec3(.20,.46,.06), gl); C = mix(C, cross_ ? vec3(.36,.42,.54)*(.9+.2*nN(vec3(p*8.,1.))) : gr, bed); gR = mix(gR, .95, bed); float rl = smoothstep(.055+fw, .035, abs(td-.72)); C = mix(C, vec3(.55,.62,.72), rl); gR = mix(gR, .22, rl); }
        else if(!cross_ && road > .5){ float dash = smoothstep(.07+fw,.05,dist)*step(fract(along/6.),.5); C = mix(C, vec3(.80,.88,1.), dash*.8); }
        { float z = -1.; if(!cross_){ float q = onX ? d.y : d.x; if(q > 8.2 && q < 10.6 && dist < 4.3) z = step(fract(dist/1.05+.25), .5); } if(z > .5) { C = mix(C, vec3(.88,.93,1.), .85*(.8+.2*nN(vec3(p*6.,2.)))); } }
        diffuseColor.rgb = C; }`)
      .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\n roughnessFactor = gR;");
  });
}
