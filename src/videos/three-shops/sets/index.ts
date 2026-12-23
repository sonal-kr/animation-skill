import type { Place, Stage } from "../stage";
import { Market } from "./market";
import { Campus, Car, Hospital, Street, Tower } from "./more";
import { River } from "./river";
import { Docks, Lab, Roof } from "./small";
import { Station } from "./station";
export const MAKERS: Record<string, (s: Stage) => Place> = { station: () => new Station(), market: (s) => new Market(s.mirror), river: (s) => new River(s.mirror), lab: () => new Lab(), roof: () => new Roof(), docks: () => new Docks(), street: () => new Street(), hospital: () => new Hospital(), campus: () => new Campus(), car: () => new Car(), tower: () => new Tower() };
