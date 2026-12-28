/** Made by scripts/moth/timeline.py from the voice timing. Frames at 60 fps on one clock. */
import V from "./voice.json";
export const VOICE = 34128, TOTAL = 34388;
export const P1 = { start: 0, total: 1584 };
export const P2 = { start: 1584, total: 5947 };
export const P3 = { start: 7531, total: 4095 };
export const P4 = { start: 11626, total: 5200 };
export const P5 = { start: 16826, total: 2778 };
export const P6 = { start: 19604, total: 4814 };
export const P7 = { start: 24418, total: 3518 };
export const P8 = { start: 27936, total: 6452 };
export const PARTS = [P1, P2, P3, P4, P5, P6, P7, P8].map((p) => ({ start: p.start, end: p.start + p.total }));
/** shot number: start, end */
export const SHOT: Record<number, { a: number; b: number }> = {
  1: { a: 0, b: 275 }, // SWITCH ROOM
  2: { a: 275, b: 413 }, // SWITCH ROOM
  3: { a: 413, b: 610 }, // TRAM DEPOT
  4: { a: 610, b: 787 }, // MAYOR'S LIFT
  5: { a: 787, b: 941 }, // THEO'S ROOM
  6: { a: 941, b: 1196 }, // PIER STREET
  7: { a: 1196, b: 1584 }, // SWITCH ROOM
  8: { a: 1584, b: 1944 }, // KESTREL BAY
  9: { a: 1944, b: 2312 }, // KESTREL BAY
  10: { a: 2312, b: 2663 }, // SWITCH ROOM
  11: { a: 2663, b: 3178 }, // PIER STREET
  12: { a: 3178, b: 3456 }, // PIER STREET
  13: { a: 3456, b: 3713 }, // PIER STREET
  14: { a: 3713, b: 4145 }, // KEY WALL
  15: { a: 4145, b: 4458 }, // KEY WALL
  16: { a: 4458, b: 4726 }, // KEY WALL
  17: { a: 4726, b: 5454 }, // SHADOW WALL
  18: { a: 5454, b: 5610 }, // SHADOW WALL
  19: { a: 5610, b: 6192 }, // SHADOW WALL
  20: { a: 6192, b: 6647 }, // THE DIE
  21: { a: 6647, b: 6890 }, // THE DIE
  22: { a: 6890, b: 7531 }, // KEY WALL
  23: { a: 7531, b: 7840 }, // TRAM DEPOT
  24: { a: 7840, b: 8330 }, // TRAM DEPOT
  25: { a: 8330, b: 8668 }, // KESTREL BAY
  26: { a: 8668, b: 8876 }, // CITY HALL
  27: { a: 8876, b: 9053 }, // MAYOR'S LIFT
  28: { a: 9053, b: 9581 }, // MAYOR'S LIFT
  29: { a: 9581, b: 10140 }, // SHADOW WALL
  30: { a: 10140, b: 10636 }, // SHADOW WALL
  31: { a: 10636, b: 10975 }, // MAYOR'S LIFT
  32: { a: 10975, b: 11249 }, // RADIO CAFE
  33: { a: 11249, b: 11626 }, // KEY WALL
  34: { a: 11626, b: 11923 }, // HARBOUR
  35: { a: 11923, b: 12260 }, // HARBOUR
  36: { a: 12260, b: 12668 }, // HARBOUR
  37: { a: 12668, b: 12894 }, // SHIP DECK
  38: { a: 12894, b: 13225 }, // SHIP DECK
  39: { a: 13225, b: 13571 }, // KEY WALL
  40: { a: 13571, b: 13762 }, // PIER STREET
  41: { a: 13762, b: 14266 }, // THEO'S ROOM
  42: { a: 14266, b: 14513 }, // THEO'S ROOM
  43: { a: 14513, b: 14768 }, // THEO'S ROOM
  44: { a: 14768, b: 15017 }, // THEO'S ROOM
  45: { a: 15017, b: 15479 }, // THEO'S ROOM
  46: { a: 15479, b: 15913 }, // TRAM DEPOT
  47: { a: 15913, b: 16223 }, // KESTREL BAY
  48: { a: 16223, b: 16500 }, // TRAM DEPOT
  49: { a: 16500, b: 16826 }, // KESTREL BAY
  50: { a: 16826, b: 17245 }, // HOSPITAL HILL
  51: { a: 17245, b: 17642 }, // HOSPITAL HILL
  52: { a: 17642, b: 17933 }, // HOSPITAL WARD
  53: { a: 17933, b: 18174 }, // HOSPITAL WARD
  54: { a: 18174, b: 18365 }, // HOSPITAL WARD
  55: { a: 18365, b: 18870 }, // HOSPITAL WARD
  56: { a: 18870, b: 19232 }, // KEY WALL
  57: { a: 19232, b: 19604 }, // SWITCH ROOM
  58: { a: 19604, b: 19799 }, // PIER STREET
  59: { a: 19799, b: 19936 }, // PIER STREET
  60: { a: 19936, b: 20223 }, // PIER STREET
  61: { a: 20223, b: 20617 }, // PIER STREET
  62: { a: 20617, b: 20771 }, // PIER STREET
  63: { a: 20771, b: 21035 }, // PIER STREET
  64: { a: 21035, b: 21592 }, // SHADOW WALL
  65: { a: 21592, b: 22026 }, // PIER STREET
  66: { a: 22026, b: 22164 }, // PIER STREET
  67: { a: 22164, b: 22272 }, // PIER STREET
  68: { a: 22272, b: 22465 }, // PIER STREET
  69: { a: 22465, b: 22740 }, // PIER STREET
  70: { a: 22740, b: 23009 }, // PIER STREET
  71: { a: 23009, b: 23284 }, // THEO'S ROOM
  72: { a: 23284, b: 23623 }, // THEO'S ROOM
  73: { a: 23623, b: 23938 }, // THEO'S ROOM
  74: { a: 23938, b: 24223 }, // SWITCH ROOM
  75: { a: 24223, b: 24418 }, // SWITCH ROOM
  76: { a: 24418, b: 24613 }, // KEY WALL
  77: { a: 24613, b: 24743 }, // KEY WALL
  78: { a: 24743, b: 24827 }, // KEY WALL
  79: { a: 24827, b: 24972 }, // KEY WALL
  80: { a: 24972, b: 25379 }, // SWITCH ROOM
  81: { a: 25379, b: 25608 }, // KEY WALL
  82: { a: 25608, b: 25838 }, // KEY WALL
  83: { a: 25838, b: 26168 }, // SWITCH ROOM
  84: { a: 26168, b: 26290 }, // SWITCH ROOM
  85: { a: 26290, b: 26663 }, // KEY WALL
  86: { a: 26663, b: 27175 }, // SHADOW WALL
  87: { a: 27175, b: 27372 }, // SHADOW WALL
  88: { a: 27372, b: 27658 }, // KEY WALL
  89: { a: 27658, b: 27936 }, // SWITCH ROOM
  90: { a: 27936, b: 28336 }, // KEY WALL
  91: { a: 28336, b: 28794 }, // KEY WALL
  92: { a: 28794, b: 28976 }, // KEY WALL
  93: { a: 28976, b: 29264 }, // KEY WALL
  94: { a: 29264, b: 29442 }, // KEY WALL
  95: { a: 29442, b: 29990 }, // KEY WALL
  96: { a: 29990, b: 30174 }, // KEY WALL
  97: { a: 30174, b: 30662 }, // SWITCH ROOM
  98: { a: 30662, b: 31004 }, // KESTREL BAY
  99: { a: 31004, b: 31421 }, // KESTREL BAY
  100: { a: 31421, b: 31888 }, // HARBOUR
  101: { a: 31888, b: 32400 }, // KESTREL BAY
  102: { a: 32400, b: 32731 }, // KEY WALL
  103: { a: 32731, b: 33140 }, // THEO'S ROOM
  104: { a: 33140, b: 33584 }, // PIER STREET
  105: { a: 33584, b: 33852 }, // DEV'S FLAT
  106: { a: 33852, b: 34044 }, // DEV'S FLAT
  107: { a: 34044, b: 34388 }, // DEV'S FLAT
};
export const from = (n: number) => SHOT[n].a, to = (n: number) => SHOT[n].b;
/** the frame on which a word of a shot is spoken (i = which one, if it comes more than once) */
export function say(n: number, word: string, i = 0): number { const s = SHOT[n], w = word.toLowerCase(); let k = 0; for (const [t, a] of V as [string, number][]) { if (a < s.a - 3 || a >= s.b - 3) continue; if (t.toLowerCase().replace(/[^a-z0-9']/g, "") === w && k++ === i) return a; } throw new Error(`shot ${n}: no word "${word}"`); }
