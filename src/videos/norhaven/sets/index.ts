import type * as THREE from "three";
import type { Maker } from "../stage";
import { Gate } from "./gate"; import { Depot, Hall, Lab, Library, Print, Tunnel } from "./rooms"; import { Street } from "./street"; import { Cells, TowerRoom } from "./tower"; import { DataLine, Farm, Market, Plain, Play, Sea } from "./town"; import { Tram } from "./tram";
/** all detail sets and rooms by name */
export const MAKERS: Record<string, Maker> = {
  gate: { city: () => new Gate().load() }, street: { city: () => new Street().load() }, tower: { city: () => new TowerRoom().load() }, market: { city: () => new Market().load() }, play: { city: () => new Play().load() }, bridge: { city: () => new DataLine().load() }, farm: { city: () => new Farm().load() }, sea: { city: () => new Sea().load() }, roof: { city: () => new Plain("roof").load() }, canal: { city: () => new Plain("canal").load() },
  tram: { city: () => new Tram().load(true) }, tram2: { city: () => new Tram().load() }, tram3: { city: () => new Tram().load() },
  cells: { room: (e: THREE.Texture) => new Cells(e).load() }, hall: { room: (e) => new Hall(e).load() }, library: { room: (e) => new Library(e).load() }, print: { room: (e) => new Print(e).load() }, depot: { room: (e) => new Depot(e).load() }, tunnel: { room: (e) => new Tunnel(e).load() }, lab: { room: (e) => new Lab(e).load() },
};
