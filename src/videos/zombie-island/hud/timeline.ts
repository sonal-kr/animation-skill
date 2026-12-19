/**
 * Scoreboard numbers by global frame. Part 1 only needs day one (script-annotated.txt: "DAY 1 | ALIVE 1000 | LOST 0 | WALL 0 | FOOD 80").
 * The generated hud-timeline.ts (39 keys from the locked dice log) was not on this PC; add its keys here before the Turn 1 part. Never type later numbers by hand.
 */
import type { LaneId } from "../palette";
export interface LaneState { alive: number; dead: number; turned: number; wall: number; food: number; frozen: number; flags: string[] }
export interface HudKey { frame: number; day: number; focus: LaneId | null; lanes: Record<LaneId, LaneState> }
const start = (): LaneState => ({ alive: 1000, dead: 0, turned: 0, wall: 0, food: 80, frozen: 0, flags: [] });
export const HUD_KEYS: HudKey[] = [{ frame: 0, day: 1, focus: null, lanes: { juniper: start(), ledger: start(), cinder: start(), humans: start() } }];
