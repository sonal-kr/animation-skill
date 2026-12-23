"""S01 + S02 (0 to 6125): the hook, the lab, the three players, the city, the rules, the bridge"""
from shops import *

F = Shops(0, 6125, seed=5); s, n = F.s, F.n
# 1. the last pan
F.bed("2762", s(0), s(398), -21, lp=1500, fi=0.3, fo=0.5, hall=0.3); F.shot("0004", s(66), -13, d=0.9, hall=0.2); F.bed("0143", s(78), s(398), -17, off=1, fi=0.5, fo=0.6, hall=0.15); F.shot("0792", s(say(1, "$17") - 8), -10, d=1.0, hall=0.2); F.coins(say(1, "$17") + 18, -13, 0.5)
F.tense(8, 392, "Am", 0.2, 26); F.cello([(14, 57, 70), (96, 60, 40), (150, 59, 90), (250, 53, 60), (320, 52, 74)], 0.3)
# 2. the shutter
F.shot("1498", s(say(2, "opened") - 4), -13, d=2.2, hall=0.3, peak=False, fo=0.8); F.shot("3062", s(say(2, "shop") + 6), -12, d=0.5, hall=0.3); F.groove(398, 785, ["Am", "F", "Dm", "E"], 112, 0.3, 2); F.cello([(560, 64, 60), (640, 65, 70), (720, 68, 60)], 0.3, "vla")
# 3. the crowd at the bridge
F.bed("3515", s(780), s(1112), -14, fi=0.4, fo=0.4, hall=0.25); F.groove(791, 1098, ["F", "Dm", "Bdim", "E"], 118, 0.32, 3, True); F.rise(960, 1100, 40, 0.3)
# 4. the whole city
F.shot("1802", s(1108), -9, d=1.2, hall=0.4); F.hit(s(1108), 0.55, -2, 45); F.swell(s(1106), 1.0)
for i, w in enumerate((say(4, "AIs"), say(4, "each") + 4, say(4, "days") + 2)):
    F.c("horn", [[57, 64], [60, 67], [64, 69]][i], s(w), 1.0, 0.42, hall=0.65, att=0.04, rel=0.8, shape=DOWN, voices=2); F.shot("3061", s(w), -16, d=0.4, hall=0.5); n("glock", 81 + 3 * i, s(w), 1.2, 0.24, hall=0.7, rel=0.9, human=0)
F.groove(1112, 1500, ["Am", "C", "F", "E"], 118, 0.33, 4); F.pad("Am", 1112, 1500, 0.24, att=0.4, shape=UP)
# 5. one light, three chairs; then nothing
F.bed("0266", s(1519), s(2045), -27, off=5, lp=900, fi=0.8, fo=0.4)
F.pad("Am", 1522, 1720, 0.16, att=1.2); F.pad("F", 1716, 1900, 0.17, att=0.8); F.pad("E", 1896, 1992, 0.18, att=0.6, rel=0.25, shape=UP)
for f, q in ((1540, 69), (1572, 76), (1600, 72), (1640, 71), (1700, 69), (1732, 77), (1770, 76), (1840, 72), (1880, 71), (1920, 68), (1950, 71)):
    n("pno", q, s(f), 1.6, 0.26, hall=0.6, rel=1.2, human=0.004)
for f in (1533, 1610, 1672):
    F.n("glock", 88, s(f), 1.4, 0.14, hall=0.8, rel=1.2, human=0)
n("glock", 93, s(1995), 2.0, 0.16, hall=0.85, rel=1.6, human=0)
# 7 and 8. the test
F.bed("0126", s(2041), s(3068), -28, fi=0.6, fo=0.5, lp=2500)
F.groove(2053, say(7, "GPT") - 10, ["C", "Am", "F", "G"], 104, 0.26, 2)
for w, k, ch in ((say(7, "GPT") + 70, 1.9, "C"), (say(7, "Claude") + 6, 1.4, "Am"), (say(7, "Grock") + 8, 1.0, "Dm")):
    F.coins(w + 16, -13, k); F.coins(w + 60, -16, k * 0.6, 0.5); F.pad(ch, w - 60, w + 90, 0.18, att=0.4); F.sting(w, 0.3, CH[ch][1])
F.tense(2873, 3060, "Bdim", 0.18, 18); F.shot("1251", s(2935), -19, d=1.0, hp=700, hall=0.15)
for f in (2912, 2934, 2956):
    n("bsnS", 47 + (f - 2912) // 22 * 3, s(f), 0.13, 0.34, hall=0.4, rel=0.1)
# 9. three bows
F.gpt(say(9, "polished") - 24, say(9, "one") + 20, 0.36); F.grok(say(9, "gambler") - 26, say(9, "gambler") + 70, 0.44); F.claude(say(9, "Claude") - 6, 3530, 0.34); F.groove(3072, 3540, ["C", "Am", "F", "G"], 112, 0.24, 1); F.shot("0193", s(say(9, "gambler") + 44), -15, d=0.25, hp=1500, hall=0.2); F.shot("3233", s(say(9, "careful") + 6), -15, d=0.9, hall=0.15, peak=False)
# 10. into the city
F.bed("0266", s(3548), s(4150), -19, off=20, lp=2200, fi=0.8, fo=0.8); F.shot("0120", s(3700), -17, d=5.0, lp=2600, hall=0.4, peak=False, fo=2.0); F.bed("3545", s(3700), s(4150), -28, fi=1, fo=1, hp=300)
F.pad("C", 3548, 3700, 0.3, att=0.6, shape=UP); F.pad("G", 3696, 3850, 0.3); F.pad("Am", 3846, 3990, 0.3); F.pad("F", 3986, 4150, 0.3, rel=0.5); F.c("horn", [55, 60, 64], s(3560), 2.6, 0.4, hall=0.7, att=0.2, rel=1.0, shape=SWELL, voices=2); F.groove(3560, 4146, ["C", "G", "Am", "F"], 112, 0.28, 3)
for w in (say(10, "Rent"), say(10, "Wages")):
    F.sting(w, 0.36, (57, 60, 64)); F.coins(w + 4, -17, 0.4)
F.tense(4156, 4240, "Dm", 0.2, 16); F.shot("3061", s(say(10, "out")), -8, d=0.5, hall=0.35); F.hit(s(say(10, "out")), 0.45, -4, 38)
# 11. five new shops
F.bed("2762", s(4290), s(4660), -19, off=10, fi=0.5, fo=0.5, hall=0.2); F.groove(4290, 4655, ["Am", "F", "C", "E"], 108, 0.28, 2); F.shot("1497", s(say(11, "closes") - 24), -11, d=1.6, hall=0.3, peak=False, fo=0.4); F.shot("0103", s(say(11, "year") + 2), -14, d=0.6, lp=1800, hall=0.3)
# 12 and 13. the die and the dial
F.pad("Am7", 4672, 4990, 0.17, att=1.0); F.groove(4690, 4980, ["Am", "Dm", "F", "E"], 100, 0.22, 1); F.die(say(12, "Then") + 14, say(12, "decides") + 34, "good"); F.pad("F", 5150, 5300, 0.2, att=0.5)
for i in range(12):
    n("glock", 76 + [0, 2, 4, 5, 7, 9, 11, 12, 14, 16, 17, 19][i], s(5322 + i * 7.6), 0.9, 0.2, hall=0.65, rel=0.7, human=0); F.shot("1742", s(5322 + i * 7.6), -22, d=0.15, hall=0.3)
F.sting(5436, 0.4)
# 14. the bridge
F.bed("0266", s(5473), s(6125), -17, off=8, lp=2600, fi=0.8, fo=0.8); F.shot("2573", s(5560), -21, d=3.5, hall=0.5, peak=False, fo=1.2); F.bridge(5480, 5920, 1, 0.42); F.pad("Dm", 5916, 6118, 0.26, att=0.7, rel=0.6, shape=UP); F.cello([(5930, 62, 60), (5994, 65, 50), (6050, 64, 66)], 0.34)
F.finish("p1", check=[(s(1120), s(1300), "Am"), (s(3700), s(3850), "G")], level=-9.0, fxlevel=18.0, fxunder=1.0)
