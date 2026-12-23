import type { Place, Stage } from "../stage";
import { Dice } from "./dice";
import { Market } from "./market";
import { Campus, Car, Hospital, Street, Tower } from "./more";
import { River } from "./river";
import { Docks, Lab, Roof } from "./small";
import { Station } from "./station";
import { Van } from "./van";
export const MAKERS: Record<string, (s: Stage) => Place> = { station: () => new Station(), market: (s) => new Market(s.mirror), river: (s) => new River(s.mirror), lab: () => new Lab(), roof: () => new Roof(), docks: () => new Docks(), street: () => new Street(), hospital: () => new Hospital(), campus: () => new Campus(), car: () => new Car(), tower: () => new Tower(), dice: () => new Dice(), van: () => new Van() };
