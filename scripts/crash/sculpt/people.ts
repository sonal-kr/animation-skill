/** NOOR and SAM PELL, on the skeleton of the crowd. Files land in public/crash/mesh. */
import fs from "fs";
import { body } from "../../moth/sculpt/body";
import { headRig } from "../../moth/sculpt/heads";
const mv = (n: string) => { fs.mkdirSync("public/crash/mesh", { recursive: true }); fs.renameSync(`public/moth/mesh/${n}.bin`, `public/crash/mesh/${n}.bin`); };
const job: Record<string, () => void> = {
  "bh-noor": () => body("bh-noor", { fem: 0.9, top: "jacket", hem: 0.86, low: "slim", shoe: "boot", seed: 41, h: 0.0058 }), "b-noor": () => body("b-noor", { fem: 0.9, top: "jacket", hem: 0.86, low: "slim", shoe: "boot", seed: 41, h: 0.0158 }),
  "hh-noor": () => headRig("hh-noor", { hair: "bob", glasses: true, face: { jaw: 0.50, chin: -0.90, cheek: 0.27, lip: 1.15, nose: 0.96, noseW: 1.05, open: 0.140 }, seed: 41, h: 0.0175 }), "h-noor": () => headRig("h-noor", { hair: "bob", glasses: true, face: { jaw: 0.50, chin: -0.90, lip: 1.15 }, seed: 41, h: 0.052 }),
  "bh-sam": () => body("bh-sam", { fem: 0.2, big: 0.25, top: "shirt", hem: 0.9, low: "trousers", shoe: "boot", scarf: true, seed: 42, h: 0.0058 }), "b-sam": () => body("b-sam", { fem: 0.2, big: 0.25, top: "shirt", hem: 0.9, low: "trousers", shoe: "boot", scarf: true, seed: 42, h: 0.0158 }),
  "hh-sam": () => headRig("hh-sam", { hair: "curly", face: { jaw: 0.54, chin: -0.94, cheek: 0.26, lip: 1.05, nose: 1.08, noseW: 1.1, open: 0.134, age: 0.25 }, seed: 42, h: 0.0175 }), "h-sam": () => headRig("h-sam", { hair: "curly", face: { jaw: 0.54, chin: -0.94 }, seed: 42, h: 0.052 }),
};
const want = process.argv.slice(2); for (const [k, f] of Object.entries(job)) if (!want.length || want.includes(k)) { f(); mv(k); }
