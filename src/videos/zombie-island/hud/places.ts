/** Place names for the place tag (one fixed map, see three/terrain.ts PLACE). Zones become INSIDE WALL / OUTSIDE WALL once walls exist. */
export type Zone = "INSIDE TOWN" | "OUTSIDE TOWN" | "AT SEA" | "THE MAINLAND" | "FLASH-FORWARD" | "THE GAME";
export const PLACES = {
  mainland: { label: "Mainland shore", zone: "THE MAINLAND" }, causeway: { label: "The causeway", zone: "OUTSIDE TOWN" }, town: { label: "Town square", zone: "INSIDE TOWN" },
  lighthouse: { label: "Lighthouse, council room", zone: "OUTSIDE TOWN" }, sea: { label: "Open water", zone: "AT SEA" }, cliff: { label: "Lighthouse cliff", zone: "OUTSIDE TOWN" },
  maproom: { label: "The map room", zone: "THE GAME" }, later: { label: "What is coming", zone: "FLASH-FORWARD" }, end: { label: "Day 120, open water", zone: "AT SEA" },
} as const satisfies Record<string, { label: string; zone: Zone }>;
export type PlaceId = keyof typeof PLACES;
