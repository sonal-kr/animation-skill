/** The whole film as one world and one camera path. */
import type * as THREE from "three";
import { ALL } from "./cast";
import { D1, S1 } from "./parts/s1";
import { clock12, D2, S2 } from "./parts/s2";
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
export const createFilm = async (r: THREE.WebGLRenderer): Promise<World> => { const s = new Stage(r, [...S1, ...S2], [...D1, ...D2], clock12, { city: (q) => new City(q), pier: () => new Pier(), sw: (q) => new SwitchRoom(q), theo: () => new TheoRoom(), flat: () => new DevFlat(), hall: () => new Hall(), cafe: () => new Cafe(), depot: () => new Depot(), ride: () => new Ride(), harbour: () => new Harbour(), ship: () => new Ship(), hosp: () => new Hospital(), ward: () => new Ward(), attic: () => new Attic(), things: () => new Things() }); s.people.need(...ALL); return s; };
export const createDev = async (r: THREE.WebGLRenderer, _f: number) => createFilm(r);
