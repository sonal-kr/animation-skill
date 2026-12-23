/** node out/nh/sculpt.mjs <names...>; --list prints the names. Files land in public/mercy/mesh and are moved by prep.sh */
import { jobs as R } from "./robot"; import { jobs as T } from "./tomas";
const J = { ...R, ...T }, want = process.argv.slice(2); if (want[0] === "--list") console.log(Object.keys(J).join("\n")); else for (const [k, f] of Object.entries(J)) if (!want.length || want.includes(k)) f();
