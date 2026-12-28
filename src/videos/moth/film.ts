/** The whole film as one world and one camera path. */
import type * as THREE from "three";
import { ALL } from "./cast";
import { D1, S1 } from "./parts/s1";
import { clock12, D2, S2 } from "./parts/s2";
import { clock3, D3, S3 } from "./parts/s3";
import { clock4, D4, S4 } from "./parts/s4";
import { Attic } from "./sets/attic";
import { City } from "./sets/city";
import { Cafe, Hall } from "./sets/civic";
import { Depot, Ride } from "./sets/depot";
import { Harbour, Ship } from "./sets/harbour";
import { DevFlat, TheoRoom } from "./sets/homes";
import { Hospital, Ward } from "./sets/hospital";
import { Pier } from "./sets/pier";
import { SwitchRoom } from "./sets/switch";
import { Stage } from "./stage";
import { Things } from "./things";
import type { World } from "./three/engine";
/** hours on the clock of the story: 6 = dawn of the day, 24 = midnight, 30 = six in the morning */
export const clock = (f: number) => (f < 7527 ? clock12(f) : f < 11620 ? clock3(f) : clock4(f));
export const createFilm = async (r: THREE.WebGLRenderer): Promise<World> => { const s = new Stage(r, [...S1, ...S2, ...S3, ...S4], [...D1, ...D2, ...D3, ...D4], clock, { city: (q) => new City(q), pier: () => new Pier(), sw: (q) => new SwitchRoom(q), theo: () => new TheoRoom(), flat: () => new DevFlat(), hall: () => new Hall(), cafe: () => new Cafe(), depot: () => new Depot(), ride: () => new Ride(), harbour: () => new Harbour(), ship: () => new Ship(), hosp: () => new Hospital(), ward: () => new Ward(), attic: () => new Attic(), things: () => new Things() }); s.people.need(...ALL); return s; };
export const createDev = async (r: THREE.WebGLRenderer, _f: number) => createFilm(r);
