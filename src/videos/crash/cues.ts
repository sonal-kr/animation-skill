/** Made by scripts/crash/timeline.py from the voice timing. Frames at 60 fps on one clock. */
import V from "./voice.json";
export const VOICE = 42648, TOTAL = 43080;
export const P1 = { start: 0, total: 2219 };
export const P2 = { start: 2219, total: 6083 };
export const P3 = { start: 8302, total: 6918 };
export const P4 = { start: 15220, total: 5497 };
export const P5 = { start: 20717, total: 8234 };
export const P6 = { start: 28951, total: 4907 };
export const P7 = { start: 33858, total: 5275 };
export const P8 = { start: 39133, total: 3947 };
export const PARTS = [P1, P2, P3, P4, P5, P6, P7, P8].map((p) => ({ start: p.start, end: p.start + p.total }));
/** shot number: start, end */
export const SHOT: Record<number, { a: number; b: number; d: number }> = {
  1: { a: 0, b: 300, d: 17 }, // FERRY
  2: { a: 300, b: 564, d: 17 }, // THE FLOOR
  3: { a: 564, b: 696, d: 17 }, // SERVER TUNNEL
  4: { a: 696, b: 960, d: 17 }, // CONTROL ROOM
  5: { a: 960, b: 1320, d: 1 }, // THE FLOOR
  6: { a: 1320, b: 1757, d: 1 }, // LEDGER'S VAULT
  7: { a: 1757, b: 2219, d: 1 }, // THE FLOOR
  8: { a: 2219, b: 2648, d: 1 }, // RIVER CITY
  9: { a: 2648, b: 3076, d: 1 }, // THE FLOOR
  10: { a: 3076, b: 3344, d: 1 }, // THE FLOOR
  11: { a: 3344, b: 3854, d: 1 }, // THE FLOOR
  12: { a: 3854, b: 4231, d: 1 }, // THE FLOOR
  13: { a: 4231, b: 4589, d: 1 }, // CONTROL ROOM
  14: { a: 4589, b: 5029, d: 1 }, // THE FLOOR
  15: { a: 5029, b: 5374, d: 1 }, // GLASS BRIDGE
  16: { a: 5374, b: 5497, d: 1 }, // LEDGER'S VAULT
  17: { a: 5497, b: 5910, d: 1 }, // CINDER'S ARCHIVE
  18: { a: 5910, b: 6227, d: 1 }, // DICE PRESS
  19: { a: 6227, b: 6844, d: 1 }, // DICE PRESS
  20: { a: 6844, b: 7320, d: 1 }, // CONTROL ROOM
  21: { a: 7320, b: 7618, d: 1 }, // PELL FACTORY
  22: { a: 7618, b: 7943, d: 1 }, // THE FLOOR
  23: { a: 7943, b: 8302, d: 1 }, // CONTROL ROOM
  24: { a: 8302, b: 8820, d: 1 }, // GLASS BRIDGE
  25: { a: 8820, b: 9092, d: 1 }, // CONTROL ROOM
  26: { a: 9092, b: 9486, d: 1 }, // THE FLOOR
  27: { a: 9486, b: 10067, d: 1 }, // LEDGER'S VAULT
  28: { a: 10067, b: 10445, d: 1 }, // DICE PRESS
  29: { a: 10445, b: 10811, d: 1 }, // THE FLOOR
  30: { a: 10811, b: 11051, d: 1 }, // LEDGER'S VAULT
  31: { a: 11051, b: 11488, d: 1 }, // LEDGER'S VAULT
  32: { a: 11488, b: 12036, d: 2 }, // TEST LAB
  33: { a: 12036, b: 12479, d: 2 }, // TEST LAB
  34: { a: 12479, b: 13010, d: 2 }, // TEST LAB
  35: { a: 13010, b: 13370, d: 3 }, // CINDER'S ARCHIVE
  36: { a: 13370, b: 13907, d: 3 }, // CINDER'S ARCHIVE
  37: { a: 13907, b: 14248, d: 4 }, // HOUSES
  38: { a: 14248, b: 14368, d: 4 }, // THE FLOOR
  39: { a: 14368, b: 14808, d: 5 }, // RIVER CITY
  40: { a: 14808, b: 15220, d: 5 }, // GLASS BRIDGE
  41: { a: 15220, b: 15682, d: 6 }, // CONTROL ROOM
  42: { a: 15682, b: 15906, d: 6 }, // BANK SQUARE
  43: { a: 15906, b: 16282, d: 6 }, // BANK SQUARE
  44: { a: 16282, b: 16439, d: 6 }, // STREET CAFE
  45: { a: 16439, b: 16800, d: 7 }, // BANK SQUARE
  46: { a: 16800, b: 17137, d: 7 }, // BANK SQUARE
  47: { a: 17137, b: 17364, d: 7 }, // BANK SQUARE
  48: { a: 17364, b: 17824, d: 8 }, // GLASS BRIDGE
  49: { a: 17824, b: 18184, d: 9 }, // STADIUM
  50: { a: 18184, b: 18458, d: 9 }, // APARTMENTS
  51: { a: 18458, b: 18942, d: 9 }, // THE FLOOR
  52: { a: 18942, b: 19274, d: 10 }, // CINDER'S ARCHIVE
  53: { a: 19274, b: 19656, d: 10 }, // STREET CAFE
  54: { a: 19656, b: 20008, d: 10 }, // RIVER CITY
  55: { a: 20008, b: 20483, d: 10 }, // PELL FACTORY
  56: { a: 20483, b: 20717, d: 10 }, // PELL FACTORY
  57: { a: 20717, b: 20975, d: 11 }, // BANK SQUARE
  58: { a: 20975, b: 21308, d: 11 }, // FERRY
  59: { a: 21308, b: 21565, d: 11 }, // BANK SQUARE
  60: { a: 21565, b: 21775, d: 11 }, // THE FLOOR
  61: { a: 21775, b: 22289, d: 11 }, // TEST LAB
  62: { a: 22289, b: 22633, d: 12 }, // LEDGER'S VAULT
  63: { a: 22633, b: 23342, d: 12 }, // TEST LAB
  64: { a: 23342, b: 23747, d: 12 }, // DICE PRESS
  65: { a: 23747, b: 23876, d: 12 }, // THE FLOOR
  66: { a: 23876, b: 24252, d: 13 }, // CINDER'S ARCHIVE
  67: { a: 24252, b: 24623, d: 13 }, // CINDER'S ARCHIVE
  68: { a: 24623, b: 24824, d: 13 }, // BANK SQUARE
  69: { a: 24824, b: 25224, d: 13 }, // THE FLOOR
  70: { a: 25224, b: 25405, d: 13 }, // THE FLOOR
  71: { a: 25405, b: 25794, d: 14 }, // GLASS BRIDGE
  72: { a: 25794, b: 26004, d: 14 }, // GLASS BRIDGE
  73: { a: 26004, b: 26539, d: 14 }, // TEST LAB
  74: { a: 26539, b: 26897, d: 14 }, // SERVER TUNNEL
  75: { a: 26897, b: 27365, d: 14 }, // CONTROL ROOM
  76: { a: 27365, b: 27619, d: 14 }, // STREET CAFE
  77: { a: 27619, b: 28133, d: 14 }, // THE FLOOR
  78: { a: 28133, b: 28458, d: 15 }, // GLASS BRIDGE
  79: { a: 28458, b: 28951, d: 15 }, // PELL FACTORY
  80: { a: 28951, b: 29458, d: 16 }, // RIVER CITY
  81: { a: 29458, b: 29810, d: 16 }, // THE FLOOR
  82: { a: 29810, b: 30247, d: 16 }, // APARTMENTS
  83: { a: 30247, b: 30480, d: 16 }, // THE FLOOR
  84: { a: 30480, b: 30724, d: 16 }, // GLASS BRIDGE
  85: { a: 30724, b: 30985, d: 16 }, // LEDGER'S VAULT
  86: { a: 30985, b: 31411, d: 17 }, // FERRY
  87: { a: 31411, b: 31790, d: 17 }, // STREET CAFE
  88: { a: 31790, b: 31879, d: 17 }, // STREET CAFE
  89: { a: 31879, b: 32125, d: 17 }, // DICE PRESS
  90: { a: 32125, b: 32191, d: 17 }, // RIVER CITY
  91: { a: 32191, b: 32287, d: 17 }, // APARTMENTS
  92: { a: 32287, b: 32377, d: 17 }, // THE FLOOR
  93: { a: 32377, b: 32488, d: 17 }, // CONTROL ROOM
  94: { a: 32488, b: 32938, d: 17 }, // THE FLOOR
  95: { a: 32938, b: 33500, d: 17 }, // LEDGER'S VAULT
  96: { a: 33500, b: 33858, d: 17 }, // LEDGER'S VAULT
  97: { a: 33858, b: 34182, d: 17 }, // RIVER CITY
  98: { a: 34182, b: 34661, d: 17 }, // PELL FACTORY
  99: { a: 34661, b: 35015, d: 17 }, // PELL FACTORY
  100: { a: 35015, b: 35452, d: 18 }, // CONTROL ROOM
  101: { a: 35452, b: 35627, d: 18 }, // CONTROL ROOM
  102: { a: 35627, b: 35986, d: 18 }, // EXCHANGE DOORS
  103: { a: 35986, b: 36359, d: 18 }, // EXCHANGE DOORS
  104: { a: 36359, b: 36802, d: 19 }, // CINDER'S ARCHIVE
  105: { a: 36802, b: 37009, d: 19 }, // STADIUM
  106: { a: 37009, b: 37397, d: 19 }, // THE FLOOR
  107: { a: 37397, b: 37541, d: 19 }, // DICE PRESS
  108: { a: 37541, b: 37722, d: 19 }, // DICE PRESS
  109: { a: 37722, b: 38076, d: 19 }, // FERRY
  110: { a: 38076, b: 38341, d: 19 }, // STREET CAFE
  111: { a: 38341, b: 38643, d: 19 }, // RIVER CITY
  112: { a: 38643, b: 38961, d: 19 }, // PELL FACTORY
  113: { a: 38961, b: 39133, d: 19 }, // PELL FACTORY
  114: { a: 39133, b: 39653, d: 20 }, // CONTROL ROOM
  115: { a: 39653, b: 39961, d: 20 }, // GLASS BRIDGE
  116: { a: 39961, b: 40301, d: 20 }, // CINDER'S ARCHIVE
  117: { a: 40301, b: 40795, d: 20 }, // BANK SQUARE
  118: { a: 40795, b: 41312, d: 20 }, // TEST LAB
  119: { a: 41312, b: 41852, d: 20 }, // STREET CAFE
  120: { a: 41852, b: 41996, d: 20 }, // STREET CAFE
  121: { a: 41996, b: 42429, d: 21 }, // CONTROL ROOM
  122: { a: 42429, b: 42650, d: 21 }, // CONTROL ROOM
  123: { a: 42650, b: 43080, d: 21 }, // PELL FACTORY
};
export const from = (n: number) => SHOT[n].a, to = (n: number) => SHOT[n].b;
/** the frame on which a word of a shot is spoken (i = which one, if it comes more than once) */
export function say(n: number, word: string, i = 0): number { const s = SHOT[n], w = word.toLowerCase(); let k = 0; for (const [t, a] of V as [string, number][]) { if (a < s.a - 3 || a >= s.b - 3) continue; if (t.toLowerCase().replace(/[^a-z0-9']/g, "") === w && k++ === i) return a; } throw new Error(`shot ${n}: no word "${word}"`); }
