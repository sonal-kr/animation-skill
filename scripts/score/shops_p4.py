"""S05 week three (20886 to 27984): the broken promise, the storm, the dark, the lanterns, grey calm"""
from shops import *

F = Shops(20886, 7098, seed=35); s, n = F.s, F.n
F.bed("2443", s(20886), s(22900), -22, fi=0.8, fo=1.0, hall=0.3); F.shot("3116", s(20990), -15, d=5.0, lp=900, hall=0.5, peak=False, fo=2); F.pad("Cm", 20890, 21100, 0.24, att=1.0, trem=True); F.pad("Ab", 21096, 21390, 0.26, trem=True)
F.shot("1498", s(say(48, "across") - 4), -14, d=1.8, hall=0.35, peak=False, fo=0.5); F.shot("2118", s(say(48, "lights")), -12, d=1.4, hall=0.3)
for f, q in ((say(48, "lights"), 72), (say(48, "lights") + 34, 78)):  # the promise again, the fifth now cracked
    n("pno", q, s(f), 2.2, 0.42, hall=0.65, rel=1.5, human=0)
F.c("tbn", [44, 50], s(say(48, "Orbit")), 1.4, 0.46, hall=0.6, att=0.03, rel=0.9, shape=DOWN, voices=2); F.hit(s(say(48, "Orbit")), 0.5, -3, 36)
F.groove(21392, 21700, ["Cm", "Ab", "Fm", "G"], 104, 0.28, 2); F.coins(say(49, "$26"), -16, 0.5); F.coins(say(49, "$24"), -15, 0.5)
F.bed("0126", s(21709), s(22400), -28, fi=0.6, fo=0.5, lp=2200); F.tense(21718, 22230, "Bdim", 0.18, 26); F.shot("3061", s(say(50, "put") + 40), -16, d=0.3); F.tense(22240, 22392, "E", 0.2, 18); F.gpt(21900, 22100, 0.2, -12)
F.pad("Am", 22400, 22600, 0.2, att=1.0); F.pad("F", 22596, 22780, 0.2); F.pad("E", 22776, 22890, 0.22, rel=0.3)
for f, q in ((22416, 69), (22482, 76), (22541, 72), (22609, 71), (22684, 69), (22787, 68), (22831, 64)):
    n("pno", q, s(f), 1.6, 0.28, hall=0.6, rel=1.2, human=0.004)
# 52. the wave
F.bed("0124", s(22880), s(23180), -9, off=4, fi=0.3, fo=1.2, hall=0.2); F.shot("1519", s(22990), -9, d=2.2, hall=0.4); F.shot("3116", s(22908), -8, d=5.0, hall=0.4, peak=False, fo=2); F.storm(22892, 23160, 0.44); F.hit(s(say(52, "dark")), 0.75, 0, 33); F.shot("1092", s(say(52, "dark")), -8, d=0.8, lp=2500, hall=0.5)
F.bed("0124", s(23160), s(25350), -24, off=12, fi=0.8, fo=1.2, lp=1300)
# 53, 54. one light
F.pad("Am", 23172, 23320, 0.18, att=0.8); F.gpt(23200, 23300, 0.24, -12); F.bed("0467", s(23185), s(24040), -26, fi=0.4, fo=0.6, lp=900); F.sting(say(53, "breaking"), 0.36, (56, 59, 65))
for i in range(6):
    n("harp", 76 - i * 2, s(say(53, "costs") + i * 12), 0.7, 0.28, hall=0.45, rel=0.4, human=0)
F.die(say(53, "roll") - 12, say(53, "is") + 40, "great"); F.bed("3515", s(23700), s(24050), -20, off=5, fi=0.6, fo=0.6, hall=0.35, lp=3500); F.pad("C", 23718, 23890, 0.28, att=0.8); F.pad("F", 23886, 24040, 0.26, rel=0.6); F.gpt(23730, 24000, 0.28, -12)
# 55, 56. Claude, the nurse
F.bed("1002", s(24048), s(24523), -24, off=2, fi=0.5, fo=0.5, lp=1800); F.pad("F", 24052, 24230, 0.2); F.claude(24062, 24180, 0.28); F.die(say(55, "roll") - 10, say(55, "34") + 4, "good"); F.claude(24400, 24510, 0.28)
F.pad("Dm7", 24530, 24690, 0.2, att=0.9); F.pad("F", 24686, 24830, 0.24); F.pad("C", 24826, 24945, 0.28, rel=0.7); F.cello([(24540, 57, 70), (24616, 60, 50), (24670, 65, 60), (24736, 64, 50), (24790, 62, 40), (24836, 60, 50), (24890, 67, 60)], 0.44); F.shot("0013", s(say(56, "clean")), -16, d=0.8, lp=2400)
# 57
F.bed("1019", s(24940), s(25345), -15, off=10, fi=0.5, fo=0.9); F.groove(24960, 25130, ["Cm", "Ab"], 96, 0.26, 2); F.cello([(25150, 63, 50), (25204, 60, 46), (25272, 58, 40), (25310, 55, 40)], 0.42); F.pad("Cm", 25140, 25340, 0.22)
# 58. the blackout party: the most beautiful minute
F.bed("0143", s(25350), s(26320), -20, off=1, fi=0.6, fo=0.8); F.bed("3515", s(25450), s(26330), -17, off=30, fi=1.2, fo=0.8, hall=0.35); F.grok(25362, 25520, 0.36); F.groove(25360, 25540, ["F", "C"], 104, 0.28, 2)
F.pad("F", 25536, 25680, 0.34, att=0.8, shape=UP, up=0); F.pad("C", 25676, 25810, 0.38, shape=UP); F.pad("Dm", 25806, 25990, 0.32); F.pad("Am", 25986, 26170, 0.24); F.groove(25560, 25830, ["F", "C", "Dm", "Am"], 112, 0.32, 4)
for i in range(26):
    n("harp" if i % 2 else "glock", [65, 69, 72, 77, 81, 84, 89][i % 7] + (12 if i > 13 and i % 2 == 0 else 0), s(25560 + i * 10), 1.3, 0.22 + 0.006 * i, hall=0.65, rel=1.0, human=0.004)
F.c("horn", [53, 60, 65], s(25600), 2.6, 0.46, hall=0.7, att=0.2, rel=1.2, shape=SWELL, voices=2); F.c("horn", [55, 60, 67], s(25740), 2.2, 0.46, hall=0.7, att=0.15, rel=1.2, shape=SWELL, voices=2); F.swell(s(25600), 1.4, 1); F.shot("0812", s(25700), -21, d=3.0, hall=0.4, peak=False)
F.coins(say(59, "$14"), -14, 1.0); F.groove(25826, 26000, ["Dm", "Am"], 104, 0.26, 2); F.cello([(26010, 57, 60), (26080, 60, 60), (26170, 59, 60)], 0.34); F.pad("E", 26166, 26320, 0.2, rel=0.3)
# 60. the wind
F.die(say(60, "roll") - 12, say(60, "89") + 2, "bad"); F.bed("2443", s(26400), s(26990), -9, off=3, fi=0.6, fo=1.2, hall=0.3); F.shot("1796", s(26470), -9, d=1.4, hall=0.4); F.storm(26440, 26690, 0.32);
for i in range(22):
    n("harp", 93 - i * 2, s(26460 + i * 9), 0.8, 0.24, hall=0.6, rel=0.7, human=0.01)
# 61. the bin again
for i in range(10):
    F.shot("0013", s(26705 + i * 9), -18, off=0.02 * i, d=0.22, lp=1400)
F.grok(26705, 26850, 0.36)
for w in (say(61, "know"), say(61, "know") + 37, say(61, "know") + 74):
    F.shot("0446", s(w), -13, d=0.5, lp=2000, hall=0.25)
# 62, 63. the lights return; the sweeping
for i, w in enumerate((27008, say(62, "back") + 6, say(62, "ChatGPT") - 8)):
    F.shot("3062", s(w), -11, d=0.5, hall=0.5); F.c("horn", [[57, 64], [60, 67], [65, 69]][i], s(w), 1.2, 0.4, hall=0.65, att=0.05, rel=0.9, shape=DOWN, voices=2)
F.pad("F", 27000, 27110, 0.24, shape=UP); F.groove(27116, 27415, ["C", "Am", "F", "G"], 104, 0.28, 2); F.coins(say(62, "1203"), -14, 0.9); F.coins(say(62, "495"), -15, 0.7)
F.bed("1046", s(27421), s(27984), -23, fi=0.8, fo=0.6, lp=2000); F.coins(say(63, "422"), -16, 0.5); F.pad("Am7", 27430, 27620, 0.17, att=1.0); F.pad("Dm7", 27616, 27800, 0.17); F.pad("E", 27796, 27976, 0.17, rel=0.5)
F.tune("bsn", 27440, [(57, 2), (60, 1), (59, 1), (57, 2), (52, 3), (None, 1), (53, 2), (57, 1), (56, 1), (52, 4)], 26, 0.36, hall=0.5)
for f in range(27450, 27960, 84):
    F.shot("0839", s(f), -22, off=0.3, d=0.5, lp=2600, hall=0.25, peak=False)
F.finish("p4", check=[(s(25560), s(25670), "F")], level=-9.0, fxlevel=18.0, fxunder=1.0)
