/** node out/ts/sculpt.mjs <names…> (or --list): writes public/three-shops/mesh/*.bin */
import { body, type Dress } from "./body";
import { headRig, type HeadOpt } from "./heads";
import { outfits, robot } from "./robot";
const job: Record<string, () => void> = { robot: () => robot("robot", 1.3), "robot-lo": () => robot("robot-lo", 2.1), outfits }, fine = 0.0074, far = 0.0158;
const B: Record<string, Omit<Dress, "h">> = {
  jacketF: { fem: 1, top: "jacket", hem: 0.9, low: "slim", shoe: "boot", seed: 1 }, jacketM: { top: "jacket", hem: 0.87, low: "trousers", shoe: "sneaker", seed: 2 }, barista: { fem: 0.3, top: "shirt", hem: 0.93, low: "slim", shoe: "sneaker", apron: true, seed: 3 },
  coatF: { fem: 1, top: "coat", hem: 0.56, flare: 0.04, low: "slim", shoe: "boot", seed: 4 }, dress: { fem: 1, top: "dress", hem: 0.52, flare: 0.13, sleeve: "short", low: "bare", shoe: "flat", seed: 5 }, suit: { top: "suit", hem: 0.83, low: "trousers", shoe: "flat", seed: 6 },
  hoodie: { top: "hoodie", hem: 0.9, low: "wide", shoe: "sneaker", seed: 7 }, tunic: { fem: 0.8, top: "tunic", hem: 0.8, sleeve: "short", low: "trousers", shoe: "sneaker", seed: 8 }, cardigan: { big: 0.8, top: "cardigan", hem: 0.82, low: "trousers", shoe: "flat", seed: 9 }, tee: { top: "shirt", hem: 0.9, sleeve: "short", low: "trousers", shoe: "sneaker", seed: 10 },
  kidA: { kid: true, top: "hoodie", hem: 0.88, low: "slim", shoe: "sneaker", seed: 11 }, kidB: { kid: true, fem: 0, top: "dress", hem: 0.6, flare: 0.12, sleeve: "short", low: "bare", shoe: "sneaker", seed: 12 },
};
const H: Record<string, Omit<HeadOpt, "h">> = {
  nadia: { hair: "tied", face: { jaw: 0.5, chin: -0.88, cheek: 0.28, lip: 1.1, nose: 0.92, open: 0.146 }, seed: 1 }, green: { hair: "side", beard: 0.7, face: { jaw: 0.56, chin: -0.96, cheek: 0.22, nose: 1.15, noseW: 1.05, open: 0.118, brow: 0.03 }, seed: 2 }, bari: { hair: "curly", glasses: true, face: { lip: 1.15, noseW: 1.15 }, seed: 3 }, nurse: { hair: "bun", face: { cheek: 0.29, lip: 1.15, noseW: 1.2 }, seed: 4 },
  bob: { hair: "bob", seed: 5 }, long: { hair: "long", face: { lip: 1.1 }, seed: 6 }, short: { hair: "short", face: { jaw: 0.56, chin: -0.95, nose: 1.1 }, seed: 7 }, afro: { hair: "afro", face: { noseW: 1.2, lip: 1.2 }, seed: 8 }, buzz: { hair: "buzz", beard: 0.5, face: { jaw: 0.57, chin: -0.96, nose: 1.1, noseW: 1.15 }, seed: 9 }, bald: { hair: "bald", beard: 1, glasses: true, face: { age: 0.6, jaw: 0.56, nose: 1.2, chin: -0.95, open: 0.12 }, seed: 10 }, beanie: { hair: "beanie", face: { jaw: 0.54 }, seed: 11 }, scarf: { hair: "scarf", face: { lip: 1.1 }, seed: 12 }, sunhat: { hair: "sunhat", face: { age: 0.4 }, seed: 13 }, cap: { hair: "cap", seed: 14 }, messy: { hair: "messy", face: { jaw: 0.53 }, seed: 15 },
  kid1: { kid: true, hair: "messy", seed: 16 }, kid2: { kid: true, hair: "bun", seed: 17 },
};
const HERO = ["jacketF", "jacketM", "barista", "tunic", "coatF", "cardigan"], HH = ["nadia", "green", "bari", "nurse", "bald", "bob"];
for (const [k, o] of Object.entries(B)) { job["b-" + k] = () => body("b-" + k, { ...o, h: far }); if (HERO.includes(k)) job["B-" + k] = () => body("bh-" + k, { ...o, h: fine }); }
for (const [k, o] of Object.entries(H)) { job["h-" + k] = () => { headRig("h-" + k, { ...o, h: 0.052 }); }; if (HH.includes(k)) job["H-" + k] = () => { headRig("hh-" + k, { ...o, h: 0.026 }); }; }
const want = process.argv.slice(2); if (want[0] === "--list") console.log(Object.keys(job).join("\n")); else for (const [k, f] of Object.entries(job)) if (!want.length || want.includes(k)) { const t = Date.now(); f(); console.log("   ", ((Date.now() - t) / 1000).toFixed(1), "s"); }
