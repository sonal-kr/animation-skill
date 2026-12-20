/** Place names for the place tag (one fixed map, see three/terrain.ts PLACE). Zones become INSIDE WALL / OUTSIDE WALL once walls exist. */
export type Zone = "INSIDE TOWN" | "OUTSIDE TOWN" | "AT SEA" | "THE MAINLAND" | "FLASH-FORWARD" | "THE GAME" | "A REAL PLACE" | "INSIDE WALL" | "OUTSIDE WALL" | "A REAL FUNGUS";
export const PLACES = {
  mainland: { label: "Mainland shore", zone: "THE MAINLAND" }, causeway: { label: "The causeway", zone: "OUTSIDE TOWN" }, town: { label: "Town square", zone: "INSIDE TOWN" },
  lighthouse: { label: "Lighthouse, council room", zone: "OUTSIDE TOWN" }, sea: { label: "Open water", zone: "AT SEA" }, cliff: { label: "Lighthouse cliff", zone: "OUTSIDE TOWN" },
  maproom: { label: "The map room", zone: "THE GAME" }, later: { label: "What is coming", zone: "FLASH-FORWARD" }, end: { label: "Day 120, open water", zone: "AT SEA" },
  holyisland: { label: "Holy Island, England", zone: "A REAL PLACE" }, rainforest: { label: "Ophiocordyceps, rainforest floor", zone: "A REAL FUNGUS" },
  dock: { label: "Ferry dock", zone: "OUTSIDE TOWN" }, council: { label: "Lighthouse, council room", zone: "OUTSIDE TOWN" }, gate: { label: "Tide gate", zone: "OUTSIDE TOWN" },
  bedrooms: { label: "Every bedroom", zone: "INSIDE TOWN" }, cannery: { label: "Fish factory", zone: "OUTSIDE TOWN" }, coldstore: { label: "Fish factory, cold store", zone: "OUTSIDE TOWN" }, streets: { label: "Town streets", zone: "INSIDE TOWN" },
  school: { label: "The school", zone: "INSIDE WALL" }, cove: { label: "South Cove", zone: "AT SEA" },
  deck: { label: "The carrier, flight deck", zone: "AT SEA" }, home: { label: "The chair, at home", zone: "INSIDE WALL" }, ring: { label: "The steel wall", zone: "OUTSIDE WALL" }, radioroom: { label: "Radio room", zone: "INSIDE WALL" }, bridge: { label: "The carrier, bridge", zone: "AT SEA" },
  windfarm: { label: "Wind farm", zone: "OUTSIDE WALL" },
  square: { label: "Town square", zone: "INSIDE WALL" },
  factory: { label: "Fish factory", zone: "OUTSIDE WALL" }, tidegate: { label: "Tide gate", zone: "OUTSIDE WALL" }, lamp: { label: "Lighthouse", zone: "OUTSIDE WALL" },
  northSands: { label: "North Sands", zone: "OUTSIDE WALL" },
  pantry: { label: "The food store", zone: "INSIDE WALL" },
  stone: { label: "The stone ring", zone: "OUTSIDE WALL" },
  wall: { label: "The container wall", zone: "OUTSIDE WALL" }, samoa: { label: "Samoa, November 1918", zone: "A REAL PLACE" },
} as const satisfies Record<string, { label: string; zone: Zone }>;
export type PlaceId = keyof typeof PLACES;
