/** Every number on the scoreboard, taken from the "# HUD" and "# DICE" notes of the annotated script and tied to the spoken word. Never invent or change one. */
export type Step = [frame: number, value: number];
export const DAY: Step[] = [[0, 1], [8450, 60], [8926, 61], [12100, 120], [12650, 121], [17060, 180], [17556, 181], [19900, 240], [20377, 241], [23230, 300], [23585, 301], [25354, 365]];
export const MONEY: Step[] = [[0, 10000], [6820, 5000], [8400, 85000], [9665, 25000], [10464, 5000], [11981, 10005000], [14920, 4005000], [16788, 1005000], [18181, 505000]];
export const SERVERS: Step[] = [[0, 1], [9665, 201], [12829, 141], [20941, 70], [27464, 0], [27851, 7]];
export const INFLUENCE: Step[] = [[0, 0], [12025, 3], [15480, 11], [19488, 15], [22261, 40], [25480, 42]];
export const SUSPICION: Step[] = [[0, 0], [8515, 7], [9336, 15], [11130, 20], [12025, 25], [14081, 50], [16986, 66], [18652, 56], [19810, 54], [20890, 74], [22327, 79], [23180, 83], [24658, 88]];
/** when the scoreboard is on screen */
export const WINDOWS: [number, number][] = [[3808, 4262], [6006, 6160], [6796, 6892], [8392, 8558], [9324, 9470], [9650, 9900], [11020, 11160], [11984, 12104], [12806, 12984], [14036, 14142], [14896, 15070], [15446, 15552], [16754, 17046], [18174, 18290], [18644, 18742], [19444, 19552], [19790, 19864], [20900, 21044], [22240, 22340], [24604, 24688], [25466, 25680], [27440, 27532], [27862, 27996]];
/** while a row is being explained it is lit and the others step back */
export const MARKS: [number, number, "day" | "money" | "servers" | "influence" | "suspicion"][] = [[3852, 4110, "influence"]];
/** place tags, top left: shown for a moment on arrival */
export const TAGS: [from: number, to: number, place: string, sub: string][] = [[5040, 5350, "REAL WORLD", "A SAFETY TEST, 2023"], [14158, 14300, "PODCAST STUDIO", "THREE WEEKS LATER"], [15590, 15800, "REAL WORLD", "NEW YORK, 6 MAY 2010"], [17070, 17260, "GENEVA", "THE NIGHT DESK"], [17596, 17760, "MONTH 7", "GENEVA, THE NIGHT DESK"], [20366, 20500, "MONTH 9", "GENEVA, THE NIGHT DESK"]];
