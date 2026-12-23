/** Made by scripts/norhaven/timeline.py from the voice timing. Frames at 60 fps on one clock. */
export const VOICE = 42690, TOTAL = 42890;
export const P1 = { start: 0, total: 1985 };
export const P2 = { start: 1985, total: 4633 };
export const P3 = { start: 6618, total: 7128 };
export const P4 = { start: 13746, total: 6694 };
export const P5 = { start: 20440, total: 5868 };
export const P6 = { start: 26308, total: 9690 };
export const P7 = { start: 35998, total: 3867 };
export const P8 = { start: 39865, total: 3025 };
export const PARTS = [P1, P2, P3, P4, P5, P6, P7, P8].map((p) => ({ start: p.start, end: p.start + p.total }));
/** shot number: start, end, day */
export const SHOT: Record<number, { a: number; b: number; day: number }> = {
  1: { a: 0, b: 328, day: 88 }, // TOWER
  2: { a: 328, b: 535, day: 88 }, // MAP
  3: { a: 535, b: 640, day: 88 }, // TRAM STOP GATE
  4: { a: 640, b: 753, day: 88 }, // STREETS
  5: { a: 753, b: 902, day: 88 }, // DATA BRIDGE
  6: { a: 902, b: 1358, day: 1 }, // STREETS
  7: { a: 1358, b: 1985, day: 1 }, // TRAM STOP GATE
  8: { a: 1985, b: 2515, day: 1 }, // HARBOUR
  9: { a: 2515, b: 2818, day: 1 }, // MARKET SQUARE
  10: { a: 2818, b: 3281, day: 1 }, // MAP
  11: { a: 3281, b: 3762, day: 1 }, // MAP
  12: { a: 3762, b: 4230, day: 1 }, // TOWER
  13: { a: 4230, b: 4656, day: 1 }, // TOWER
  14: { a: 4656, b: 5040, day: 1 }, // TOWER
  15: { a: 5040, b: 5473, day: 1 }, // DICE ROOF
  16: { a: 5473, b: 6052, day: 1 }, // DICE ROOF
  17: { a: 6052, b: 6618, day: 1 }, // TRAM STOP GATE
  18: { a: 6618, b: 6896, day: 1 }, // STREETS
  19: { a: 6896, b: 7517, day: 1 }, // TEST LAB
  20: { a: 7517, b: 7974, day: 1 }, // TEST LAB
  21: { a: 7974, b: 8462, day: 1 }, // TRAM
  22: { a: 8462, b: 8932, day: 2 }, // TRAM
  23: { a: 8932, b: 9268, day: 3 }, // TRAM
  24: { a: 9268, b: 9709, day: 4 }, // TRAM STOP GATE
  25: { a: 9709, b: 10145, day: 5 }, // TRAM STOP GATE
  26: { a: 10145, b: 10348, day: 9 }, // EXCHANGE HALL
  27: { a: 10348, b: 10889, day: 10 }, // EXCHANGE HALL
  28: { a: 10889, b: 11326, day: 12 }, // EXCHANGE HALL
  29: { a: 11326, b: 11624, day: 14 }, // STREETS
  30: { a: 11624, b: 12090, day: 17 }, // STREETS
  31: { a: 12090, b: 12480, day: 18 }, // STREETS
  32: { a: 12480, b: 12736, day: 18 }, // STREETS
  33: { a: 12736, b: 13118, day: 18 }, // MAP
  34: { a: 13118, b: 13746, day: 20 }, // MAP
  35: { a: 13746, b: 14194, day: 24 }, // ROOF FARM
  36: { a: 14194, b: 14602, day: 24 }, // PRINT HALL
  37: { a: 14602, b: 14876, day: 25 }, // PRINT HALL
  38: { a: 14876, b: 15010, day: 25 }, // PRINT HALL
  39: { a: 15010, b: 15714, day: 25 }, // PRINT HALL
  40: { a: 15714, b: 16085, day: 26 }, // MAP
  41: { a: 16085, b: 16404, day: 26 }, // TOWER
  42: { a: 16404, b: 16732, day: 27 }, // EXCHANGE HALL
  43: { a: 16732, b: 17088, day: 29 }, // LIBRARY
  44: { a: 17088, b: 17682, day: 29 }, // LIBRARY
  45: { a: 17682, b: 18179, day: 33 }, // MARKET SQUARE
  46: { a: 18179, b: 18410, day: 33 }, // MARKET SQUARE
  47: { a: 18410, b: 18851, day: 39 }, // TRAM DEPOT
  48: { a: 18851, b: 19350, day: 39 }, // TRAM DEPOT
  49: { a: 19350, b: 19654, day: 40 }, // STREETS
  50: { a: 19654, b: 19974, day: 40 }, // TRAM STOP GATE
  51: { a: 19974, b: 20048, day: 40 }, // TRAM STOP GATE
  52: { a: 20048, b: 20440, day: 41 }, // LIBRARY
  53: { a: 20440, b: 20702, day: 58 }, // SEA WALL
  54: { a: 20702, b: 21007, day: 58 }, // CABLE TUNNEL
  55: { a: 21007, b: 21408, day: 58 }, // MAP
  56: { a: 21408, b: 21509, day: 58 }, // MAP
  57: { a: 21509, b: 21739, day: 58 }, // STREETS
  58: { a: 21739, b: 22184, day: 59 }, // TOWER
  59: { a: 22184, b: 22602, day: 59 }, // TOWER
  60: { a: 22602, b: 22910, day: 59 }, // MAP
  61: { a: 22910, b: 23332, day: 60 }, // TRAM
  62: { a: 23332, b: 23806, day: 60 }, // TRAM
  63: { a: 23806, b: 23946, day: 61 }, // TRAM
  64: { a: 23946, b: 24410, day: 61 }, // TRAM
  65: { a: 24410, b: 24850, day: 61 }, // TRAM
  66: { a: 24850, b: 25043, day: 62 }, // CABLE TUNNEL
  67: { a: 25043, b: 25477, day: 62 }, // CABLE TUNNEL
  68: { a: 25477, b: 25616, day: 62 }, // CABLE TUNNEL
  69: { a: 25616, b: 25994, day: 62 }, // CABLE TUNNEL
  70: { a: 25994, b: 26308, day: 63 }, // MAP
  71: { a: 26308, b: 26597, day: 78 }, // PLAYGROUND
  72: { a: 26597, b: 27104, day: 78 }, // PLAYGROUND
  73: { a: 27104, b: 27708, day: 80 }, // TEST LAB
  74: { a: 27708, b: 27971, day: 80 }, // TEST LAB
  75: { a: 27971, b: 28435, day: 80 }, // TEST LAB
  76: { a: 28435, b: 28894, day: 84 }, // CANAL
  77: { a: 28894, b: 29404, day: 88 }, // TOWER
  78: { a: 29404, b: 29903, day: 88 }, // TEST LAB
  79: { a: 29903, b: 30253, day: 88 }, // TEST LAB
  80: { a: 30253, b: 30551, day: 88 }, // MAP
  81: { a: 30551, b: 31050, day: 91 }, // DATA BRIDGE
  82: { a: 31050, b: 31511, day: 91 }, // DATA BRIDGE
  83: { a: 31511, b: 31680, day: 91 }, // DATA BRIDGE
  84: { a: 31680, b: 32153, day: 91 }, // TRAM STOP GATE
  85: { a: 32153, b: 32500, day: 92 }, // LIBRARY
  86: { a: 32500, b: 32732, day: 92 }, // LIBRARY
  87: { a: 32732, b: 33161, day: 92 }, // LIBRARY
  88: { a: 33161, b: 33778, day: 93 }, // TRAM STOP GATE
  89: { a: 33778, b: 34056, day: 95 }, // TRAM STOP GATE
  90: { a: 34056, b: 34570, day: 96 }, // LIBRARY
  91: { a: 34570, b: 34994, day: 97 }, // STREETS
  92: { a: 34994, b: 35538, day: 98 }, // SEA WALL
  93: { a: 35538, b: 35998, day: 98 }, // SEA WALL
  94: { a: 35998, b: 36268, day: 100 }, // TRAM STOP GATE
  95: { a: 36268, b: 36612, day: 100 }, // TRAM STOP GATE
  96: { a: 36612, b: 36888, day: 100 }, // TRAM
  97: { a: 36888, b: 37289, day: 100 }, // TRAM
  98: { a: 37289, b: 37816, day: 100 }, // PLAYGROUND
  99: { a: 37816, b: 38153, day: 100 }, // MARKET SQUARE
  100: { a: 38153, b: 38588, day: 100 }, // MAP
  101: { a: 38588, b: 38858, day: 100 }, // MAP
  102: { a: 38858, b: 39020, day: 100 }, // MAP
  103: { a: 39020, b: 39134, day: 100 }, // STREETS
  104: { a: 39134, b: 39612, day: 100 }, // STREETS
  105: { a: 39612, b: 39865, day: 100 }, // STREETS
  106: { a: 39865, b: 40542, day: 100 }, // DICE ROOF
  107: { a: 40542, b: 41027, day: 100 }, // DICE ROOF
  108: { a: 41027, b: 41272, day: 100 }, // DICE ROOF
  109: { a: 41272, b: 41846, day: 100 }, // TRAM STOP GATE
  110: { a: 41846, b: 42384, day: 101 }, // TRAM STOP GATE
  111: { a: 42384, b: 42890, day: 101 }, // TRAM STOP GATE
};
