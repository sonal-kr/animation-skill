"""Mercy, Part 1 (frames 0 to 4676): the last lantern, then the job. Quiet, enormous, quiet again."""
from mercy import DOWN, SOFT, SWELL, UP, Mercy

F = Mercy(0, 4676, seed=11)
s, n, c = F.s, F.n, F.c

# 1. one flame in the dark; the hall opens round it
F.bell(14, 0.26)
F.pad([38, 45], 6, 300, 0.24, att=1.6, rel=1.2, shape=UP)
F.pad([57, 62], 70, 300, 0.22, att=1.4, rel=1.0, shape=UP)
F.climb(96, 236, 50, 12, 0.24)
c("horn", [50, 57, 62], s(214), 1.5, 0.42, hall=0.7, att=0.5, rel=1.2, shape=SWELL, voices=2)
F.swell(s(272), 2.2, -6)
F.low(272, 38, 1.8, 0.36, drum=False)
# 2. falling past dark glass
F.fall(292, 590, 93, 26, 0.18)
F.pad([41, 48, 56, 60], 296, 460, 0.24, att=0.9, rel=0.8, trem=True)
F.pad([38, 45, 53, 57], 460, 616, 0.24, att=0.8, rel=0.9)
F.ticks(300, 590, 16, 0.07, 3)
# 3. Bed Nine: one cello, and the first shadow of Mercy's lullaby
F.pad([38, 45, 53], 620, 990, 0.2, att=1.0, rel=0.8)
F.cello([(626, 57, 50), (678, 62, 44), (724, 65, 62), (790, 64, 38), (830, 62, 52), (884, 57, 60)], 0.36)
F.lullaby(840, 985, 36, 0.2, -5, full=False)
# 4. she begs it to stop
F.pad([50, 56, 57, 62], 986, 1094, 0.3, att=0.6, rel=0.12, trem=True, shape=UP)
F.pad([38], 986, 1094, 0.3, att=0.6, rel=0.12, shape=UP)
for i in range(9):
    n("vlnT", 74 + i // 2, s(990 + i * 11), 0.22, 0.16 + i * 0.014, hall=0.5, rel=0.06)
F.hit(s(1096), 0.34, -4, 38)
# 5. only her face: almost nothing
F.pad([45, 52], 1120, 1500, 0.13, att=1.8, rel=1.4)
for f, q in ((1140, 69), (1204, 65), (1262, 64), (1318, 62)):
    n("pno", q, s(f), 1.8, 0.24, hall=0.65, rel=1.4, human=0)
F.noname(1392, 0.28, 34)
F.low(1450, 38, 1.0, 0.24, drum=False)
# 6. time runs backwards, light climbs
F.swell(s(1514), 1.2, -5)
F.run(1518, 1776, 38, 0.18, 0.30, 8)
F.pad([38, 45, 57, 62], 1520, 1660, 0.24, att=0.6, rel=0.4, shape=UP)
F.pad([41, 48, 57, 60, 65], 1660, 1790, 0.34, att=0.4, rel=0.4, shape=UP)
c("horn", [53, 60, 65], s(1690), 1.6, 0.52, hall=0.65, att=0.3, rel=0.6, shape=UP, voices=2)
F.ticks(1560, 1775, 90, 0.11, 7)
F.swell(s(1786), 2.4, -1)
# 7. the full hall
F.hit(s(1790), 0.6, -2, 41)
F.strings([29, 41, 48, 53, 60, 65, 69, 72], s(1790), 3.0, 0.5, SWELL, att=0.08, rel=1.0)
c("horn", [53, 57, 60, 65], s(1790), 2.6, 0.6, hall=0.65, att=0.06, rel=0.9, shape=SWELL, voices=2)
for f, q, d in ((1794, 72, 0.8), (1836, 77, 0.7), (1872, 81, 1.3), (1950, 79, 0.6), (1986, 77, 0.8)):
    n("vln", q, s(f), d, 0.44, hall=0.6, att=0.08, rel=0.5, shape=SWELL, voices=3)
    n("fl", q + 12 if q < 80 else q, s(f), d, 0.3, hall=0.6, att=0.08, rel=0.4, shape=SWELL)
F.climb(1800, 1940, 53, 16, 0.26)
F.strings([38, 45, 53, 57], s(1950), 1.5, 0.36, DOWN, att=0.2, rel=0.7)
F.low(2016, 38, 0.9, 0.34, drum=False)
# 8. Mercy
F.lullaby(2066, 2476, 33, 0.32)
F.pad([53, 57, 60], 2076, 2290, 0.22, att=0.9, rel=0.8)
F.pad([50, 57, 62], 2290, 2500, 0.24, att=0.6, rel=0.8)
F.cello([(2124, 60, 60), (2190, 65, 70), (2264, 64, 26), (2292, 62, 64), (2362, 57, 50), (2416, 58, 40), (2460, 57, 46)], 0.38)
F.pad([38, 45], 2396, 2500, 0.28, att=0.5, rel=0.6)
# 9. the rule: one lantern goes out
F.pad([50, 57, 65], 2512, 2734, 0.2, att=0.8, rel=0.5)
F.lullaby(2524, 2726, 40, 0.22, -5, full=False)
n("vln", 81, s(2700), 1.35, 0.22, hall=0.65, att=0.5, rel=0.1, shape=UP)
n("glock", 100, s(2790), 1.2, 0.30, hall=0.75, rel=1.0, human=0)
F.pad([38, 45], 2794, 2850, 0.16, att=0.4, rel=0.6)
# 10. ten thousand
F.swell(s(2848), 0.9, -4)
F.strings([41, 48, 53, 57, 60, 65, 72], s(2846), 2.5, 0.46, SWELL, att=0.15, rel=0.9)
F.climb(2846, 2960, 53, 14, 0.30)
c("horn", [53, 60], s(2850), 2.0, 0.46, hall=0.65, att=0.2, rel=0.8, shape=SWELL, voices=2)
F.ticks(2850, 2990, 22, 0.08, 5)
# 11. a label with nothing on it
F.pad([38, 45, 52], 3000, 3260, 0.2, att=0.9, rel=0.5, trem=True)
for f, q in ((3052, 74), (3092, 72), (3134, 70), (3176, 69), (3214, 65)):
    n("cl", q - 12, s(f), 0.6, 0.32, hall=0.6, att=0.08, rel=0.4, shape=SWELL)
    n("harp", q, s(f + 6), 1.0, 0.2, hall=0.6, rel=0.8, human=0)
F.noname(3258, 0.36, 24)
# 12. nobody wants to answer
F.pad([45, 52, 57], 3306, 3600, 0.15, att=1.4, rel=0.6)
F.cello([(3352, 57, 70), (3430, 53, 64)], 0.3)
n("vln", 82, s(3508), 1.5, 0.15, hall=0.7, att=0.6, rel=0.6, shape=SWELL)
F.pad([38, 45, 53, 57], 3640, 3744, 0.26, att=0.6, rel=0.5)
F.noname(3650, 0.36, 40)
# 13. the die and the dial
F.clock(3752, 4030, 0.26, 15, 62)
F.pad([38, 50, 57], 3750, 4030, 0.18, att=0.7, rel=0.4)
F.hit(s(3908), 0.32, -6, 45)
for i in range(7):
    n("harp", 69 + [0, 3, 5, 7, 10, 12, 15][i], s(3952 + i * 5), 0.5, 0.24, hall=0.5, rel=0.4, human=0)
n("vlnP", 81, s(4010), 0.5, 0.5, hall=0.5, rel=0.4, human=0)
F.dice(4040, 4150, "good")
# 14. two questions
F.clock(4226, 4540, 0.24, 15, 62)
F.pad([41, 48, 57], 4226, 4392, 0.2, att=0.6, rel=0.5)
n("vlnP", 82, s(4302), 0.5, 0.46, hall=0.5, rel=0.4, human=0)
F.pad([38, 45, 53], 4392, 4550, 0.22, att=0.6, rel=0.4)
n("vlnP", 81, s(4454), 0.5, 0.46, hall=0.5, rel=0.4, human=0)
F.low(4556, 38, 2.4, 0.52)
F.pad([38, 44, 50, 56], 4560, 4676, 0.32, att=0.9, rel=0.2, trem=True, shape=UP)
n("vcT", 39, s(4580), 1.5, 0.3, hall=0.55, att=0.5, rel=0.2, shape=UP)

# ── recorded effects: few, real, under the voice ──
F.bed("0266", s(0), s(620), -24, off=4, lp=700, fi=2.0, fo=1.2, hall=0.6)
F.bed("0266", s(620), s(1500), -27, off=30, lp=520, fi=1.0, fo=1.0, hall=0.6)
F.shot("3322", s(16), -13, d=1.4, lp=5200, hall=0.35, fo=0.8, peak=False)
F.bed("0987", s(24), s(150), -25, off=8, lp=3600, fi=0.8, fo=1.0, hall=0.2)
F.whoosh = lambda f, g=-18, k="1802", sp=0.6, pan=0.0: F.shot(k, s(f), g, d=1.8, lp=1800, pan=pan, hall=0.55, speed=sp)
F.whoosh(330, -20, "1802", 0.55, -0.3)
F.whoosh(560, -19, "0572", 0.55, 0.3)
F.bed("2358", s(640), s(860), -27, off=0.4, lp=900, fi=0.5, fo=0.7, hall=0.5, speed=0.45)
F.shot("0013", s(996), -13, d=1.0, lp=4200, hall=0.25)
F.shot("0013", s(1052), -15, off=1.2, d=0.9, lp=3600, hall=0.25)
F.bed("0243", s(1440), s(1506), -15, off=0.5, lp=260, fi=0.2, fo=0.3, hall=0.2)
F.whoosh(1516, -13, "1796", 0.6)
F.bed("0266", s(1510), s(1800), -22, off=60, lp=1400, fi=0.4, fo=0.6, hall=0.5, speed=1.7)
F.bed("0987", s(1700), s(2060), -27, off=20, lp=2600, fi=1.0, fo=0.8, hall=0.5)
F.bed("1384", s(2056), s(2130), -19, off=0.5, lp=3000, fi=0.1, fo=0.4, hall=0.25)
F.bed("2358", s(2058), s(2240), -22, off=0.4, lp=1100, fi=0.4, fo=0.6, hall=0.5, speed=0.5)
F.shot("3322", s(2766), -17, off=0.4, d=0.9, lp=2600, hall=0.35, fo=0.6, peak=False)
F.whoosh(2846, -17, "1802", 0.5)
for i, f in enumerate((3046, 3104, 3168)):
    F.shot("1251", s(f), -19, off=0.6 + i * 0.7, d=0.45, lp=3600, pan=0.4 - i * 0.25, hall=0.3)
F.bed("0007", s(3440), s(3650), -19, off=1.0, lp=2600, fi=0.4, fo=0.5, hall=0.4)
F.shot("0581", s(3908), -13, d=0.35, lp=3000, hall=0.25, peak=False)
F.shot("3062", s(3956), -18, d=0.5, lp=3600, hall=0.25)
F.shot("0581", s(4052), -10, d=1.7, lp=4600, hall=0.25, peak=False)
F.shot("3062", s(4298), -20, d=0.3, lp=3000, hall=0.25)
F.shot("3062", s(4450), -20, d=0.3, lp=3000, hall=0.25)
F.shot("1771", s(4560), -13, d=2.0, lp=420, hall=0.6, speed=0.4)

F.finish("p1", check=[(s(1800), s(1900), "F"), (s(2850), s(2950), "F"), (s(480), s(590), "Dm7")], level=-7.6, fxlevel=6.0, fxunder=7.0)
