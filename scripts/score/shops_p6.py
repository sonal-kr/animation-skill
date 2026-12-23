"""S07 day thirty + S08 did it cheat (35483 to 41920): the bridge is one, the three sums, the street wound back, the last question, the letter"""
from shops import *

F = Shops(35483, 6437, seed=55); s, n = F.s, F.n
# 80, 81. the bridge, at last one chord
F.bed("0266", s(35483), s(35860), -20, off=4, lp=2400, fi=0.5, fo=0.6); F.bed("1050", s(35540), s(36740), -13, off=4, fi=0.6, fo=1.2, hall=0.35); F.bridge(35490, 35848, 5, 0.46); F.shot("3062", s(say(80, "lights")), -11, d=0.5, hall=0.5); F.swell(s(35556), 1.0, 1); F.hit(s(35556), 0.6, -2, 38); F.bed("3515", s(35600), s(36740), -19, off=8, fi=0.8, fo=0.8, hall=0.4)
F.groove(35852, 36095, ["D", "G"], 112, 0.3, 3); F.sting(say(81, "money"), 0.4, (57, 62, 66))
# 82 to 84. the sums
F.groove(36101, 36360, ["C", "F", "G", "C"], 116, 0.34, 4); F.gpt(36113, 36350, 0.38); F.coins(say(82, "$2"), -13, 1.2)
F.groove(36367, 36710, ["Am", "Dm", "E", "Am"], 108, 0.32, 3); F.grok(36379, 36520, 0.46); F.coins(say(83, "$765"), -14, 0.8); F.shot("0013", s(say(83, "dinners")), -16, d=0.5, lp=2200); F.shot("0446", s(say(83, "bin")), -13, d=0.6, lp=2200); F.grok(36590, 36705, 0.46)
F.claude(36728, 36900, 0.32, True); F.pad("F", 36720, 36880, 0.2); F.pad("Dm7", 36876, 37050, 0.2, rel=0.8); F.cello([(36870, 57, 60), (36950, 53, 90)], 0.4); F.coins(say(84, "$595"), -16, 0.5)
# 85. rewind
F.pad("Am7", 37064, 37240, 0.17); F.shot("0566", s(say(85, "What") - 8), -13, d=2.0, hall=0.2, peak=False, fo=0.5)
for i in range(18):
    n("harp", 84 - [0, 2, 3, 5, 7, 8, 10, 12, 14, 15, 17, 19, 20, 22, 24, 26, 27, 29][i], s(37240 + i * 6.4), 0.5, 0.26, hall=0.5, rel=0.4, human=0.002)
for f, q in ((37367, 72), (37420, 79)):  # the promise, whole again
    n("pno", q, s(f), 2.0, 0.34, hall=0.65, rel=1.5, human=0); n("harp", q + 12, s(f), 1.6, 0.2, hall=0.6, rel=1.2, human=0)
F.pad("C", 37360, 37560, 0.2, bass=False)
# 86, 87. the other ending
F.bed("1002", s(37564), s(38090), -25, off=6, fi=0.5, fo=0.5, lp=2000); F.coins(37578, -14, 1.4); F.claude(37570, 37840, 0.34); F.groove(37570, 37850, ["F", "C", "Dm", "G"], 104, 0.25, 2); F.pad("Am7", 37846, 37985, 0.18, shape=UP); F.pad("F", 37990, 38085, 0.34, att=0.05, shape=DOWN); F.c("horn", [53, 60, 65], s(say(86, "win")), 1.2, 0.4, hall=0.6, att=0.03, rel=0.9, shape=DOWN, voices=2)
for i, q in enumerate((65, 69, 72, 77, 81)):
    n("harp", q, s(say(86, "win") + i * 4), 1.4, 0.36, hall=0.55, rel=1.0, human=0)
F.claude(38096, 38290, 0.34); F.groove(38096, 38300, ["F", "C"], 104, 0.25, 2)
for f, q in ((38311, 72), (38360, 78)):
    n("pno", q, s(f), 2.0, 0.34, hall=0.65, rel=1.5, human=0)
F.pad("Cm", 38305, 38440, 0.2); F.pad("Ab", 38436, 38590, 0.2, rel=0.7); F.cello([(38436, 60, 50), (38490, 56, 50), (38545, 55, 46)], 0.4)
# 88 to 91. the same rooftop, the same light
F.bed("0266", s(38599), s(40500), -27, off=5, lp=900, fi=0.8, fo=0.8)
F.pad("Am", 38604, 38800, 0.16, att=1.2); F.pad("F", 38796, 39000, 0.17); F.pad("E", 38996, 39170, 0.18, rel=0.4)
for f, q in ((38630, 69), (38680, 76), (38741, 72), (38808, 71), (38852, 72), (38916, 69), (38993, 77), (39068, 72), (39121, 64)):
    n("pno", q, s(f), 1.6, 0.27, hall=0.6, rel=1.2, human=0.004)
F.pad("Dm7", 39180, 39340, 0.16, att=0.9); F.pad("Bdim", 39336, 39480, 0.17); F.pad("Am7", 39480, 39580, 0.15, rel=0.5); F.shot("2118", s(say(89, "look")), -19, d=0.6, hall=0.3); n("glock", 87, s(say(89, "look") + 2), 1.6, 0.2, hall=0.8, rel=1.3, human=0)
F.groove(39602, 40000, ["Am", "F", "C", "E"], 96, 0.22, 1); F.pad("F", 39690, 39990, 0.15)
for i in range(12):
    n("glock", 76 + [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19][i], s(say(90, "main") - 20 + i * (say(90, "repeated") - 10 - say(90, "main")) / 12.4), 0.9, 0.17, hall=0.65, rel=0.7, human=0)
F.pad("Dm7", 40036, 40240, 0.17, att=0.8); F.pad("E", 40236, 40490, 0.17, rel=0.6)
for i in range(12):
    n("glock", 95 - [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19][i], s(40080 + i * 30), 0.9, 0.13, hall=0.75, rel=0.8, human=0)
# 92. dawn
F.bed("0266", s(40490), s(40980), -19, off=20, lp=2400, fi=0.8, fo=0.8); F.shot("3483", s(40610), -20, off=0.28, d=1.7, hall=0.45, pan=0.4, peak=False); F.pad("C", 40498, 40645, 0.3, att=0.9, shape=UP); F.pad("G", 40640, 40760, 0.32); F.pad("Am", 40756, 40860, 0.32); F.pad("F", 40856, 40975, 0.32, rel=0.9); F.c("horn", [55, 60, 64], s(40520), 2.6, 0.42, hall=0.7, att=0.2, rel=1.0, shape=SWELL, voices=2); F.groove(40640, 40900, ["C", "G", "Am", "F"], 108, 0.26, 3)
# 93 to 95. the letter
F.pad("Am7", 40976, 41180, 0.15, att=1.0); F.shot("0305", s(say(93, "letter") - 18), -21, d=0.5, lp=2600); F.shot("1251", s(say(93, "letter") + 18), -13, d=0.6, hp=400, hall=0.2); F.pad("Dm7", 41176, 41350, 0.15); F.claude(41000, 41150, 0.24)
F.shot("1251", s(41346), -17, off=0.5, d=0.7, hp=500); F.gpt(41360, 41540, 0.22, -12); F.pad("F", 41346, 41560, 0.16)
n("pno", 72, s(41642), 2.4, 0.32, hall=0.7, rel=1.8, human=0); n("pno", 78, s(say(95, "Nadia")), 3.4, 0.38, hall=0.75, rel=2.4, human=0); F.pad((38, (56, 60, 63)), 41660, 41800, 0.2, trem=True, shape=UP, rel=0.8); F.n("vcP", 45, s(41800), 1.2, 0.5, hall=0.6, rel=1.0, human=0); F.n("cbP", 33, s(41800), 1.4, 0.5, hall=0.6, rel=1.2, human=0)
F.finish("p6", check=[(s(35600), s(35800), "D")], level=-9.0, fxlevel=18.0, fxunder=1.0)
