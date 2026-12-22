"""Mercy, Part 4 (frames 15090 to 18690): Theo. A loom at full summer, a warm village, one thread too many, a sea of candles, and a boy who will not ring."""
from mercy import DOWN, SOFT, SWELL, UP, Mercy

F = Mercy(15090, 3600, seed=37)
s, n, c = F.s, F.n, F.c

# 42. the loom: a wide machine made of strings
F.run(15098, 15350, 41, 0.18, 0.10, 8)
F.strings([29, 41, 53, 60, 65, 69, 77], s(15124), 3.6, 0.42, SWELL, att=0.5, rel=0.8)
c("horn", [53, 60, 65, 69], s(15140), 3.4, 0.46, hall=0.7, att=0.4, rel=0.9, shape=SWELL, voices=2)
for i, f in enumerate(range(15352, 15540, 16)):
    n("harp", [65, 72, 69, 77, 74, 81, 77, 84][i % 8], s(f), 0.6, 0.24, hall=0.55, rel=0.5, human=0.004)
    n("vcP" if i % 2 == 0 else "vlaP", [41, 60, 48, 60, 46, 62, 48, 58][i % 8], s(f), 0.25, 0.30, hall=0.42, rel=0.2, human=0.004)
F.pad([41, 53, 57, 60], 15350, 15545, 0.22, att=0.5, rel=0.5)
# 43. roll five; half
n("vlnP", 82, s(15580), 0.5, 0.44, hall=0.5, rel=0.4, human=0)
F.dice(15587, 15697, "bad")
n("vlnP", 50, s(15703), 0.5, 0.66, hall=0.5, rel=0.4, human=0)
F.run(15750, 15826, 41, 0.20, 0.12, 7)
F.ticks(15766, 15838, 50, 0.11, 33)
# 44. one plain thread
F.pad([38, 45, 53, 60], 15856, 16170, 0.20, att=0.8, rel=0.8, trem=True)
n("vlnP", 81, s(15962), 0.5, 0.44, hall=0.5, rel=0.4, human=0)
F.clock(16000, 16160, 0.18, 20, 62)
n("vln", 81, s(16060), 1.6, 0.20, hall=0.7, att=0.7, rel=0.5, shape=SWELL)
# 45. the village: wood, plucked strings, a slow swing, flute
kal = [(65, 0), (72, 14), (69, 28), (77, 42), (74, 56), (72, 70), (69, 84), (60, 98)]
for b in range(16190, 16880, 112):
    for q, o in kal:
        if b + o < 16870:
            n("harp", q, s(b + o), 0.7, 0.24, hall=0.45, rel=0.5, human=0.008)
            if o % 28 == 0:
                n("vcP", q - 24, s(b + o), 0.4, 0.34, hall=0.4, rel=0.3, human=0.004)
F.pad([41, 48, 57, 60, 65], 16186, 16880, 0.20, att=1.2, rel=0.8)
for o, q, d in ((16240, 72, 0.6), (16290, 74, 0.4), (16322, 77, 1.1), (16470, 81, 0.6), (16516, 79, 0.4), (16548, 77, 1.2), (16770, 72, 0.7), (16822, 77, 0.9)):
    n("fl", q, s(o), d, 0.30, hall=0.6, att=0.07, rel=0.4, shape=SWELL)
# 46. roll six; the shield is gone; red evening
F.dice(16870, 16957, "bad")
n("vlnP", 48, s(16963), 0.5, 0.72, hall=0.5, rel=0.4, human=0)
n("vlnP", 45, s(17040), 0.6, 0.60, hall=0.5, rel=0.5, human=0)
F.pad([38, 44, 50, 56], 17040, 17384, 0.30, att=1.0, rel=0.5, trem=True, shape=UP)
F.low(17120, 38, 3.8, 0.50)
F.low(17286, 37, 1.6, 0.56)
c("tbn", [49, 56], s(17290), 1.5, 0.46, hall=0.65, att=0.2, rel=0.7, shape=SWELL, voices=2)
# 47. forty million: almost nothing
n("vln", 81, s(17392), 2.0, 0.24, hall=0.8, att=0.4, rel=1.6, shape=DOWN)
F.pad([38, 45, 53], 17390, 17520, 0.22, att=0.5, rel=1.2)
n("pno", 38, s(17394), 3.0, 0.36, hall=0.65, rel=2.0, human=0)
# 48. Theo
F.cello([(17530, 57, 56), (17592, 62, 50), (17650, 60, 40), (17700, 57, 60)], 0.34)
F.pad([38, 45, 53], 17524, 17900, 0.18, att=1.0, rel=0.9)
for f, q in ((17770, 69), (17824, 69), (17872, 68), (17900, 65)):
    n("pno", q, s(f), 1.5, 0.22, hall=0.65, rel=1.2, human=0)
n("glock", 93, s(17932), 2.6, 0.10, hall=0.85, rel=2.0, human=0)
F.pad([45, 52, 57], 17910, 18040, 0.18, att=0.8, rel=0.9)
# 49. ten; the big tree; the confession
F.pad([41, 48, 53, 57, 60], 18042, 18380, 0.26, att=0.7, rel=0.8)
for o, q, d in ((18062, 72, 0.5), (18098, 77, 0.9), (18160, 76, 0.4), (18188, 74, 0.4), (18216, 72, 0.8)):
    n("ob", q, s(o), d, 0.32, hall=0.6, att=0.07, rel=0.4, shape=SWELL)
for i, f in enumerate(range(18052, 18260, 30)):
    n("vcP", [41, 48, 46, 48, 45, 48, 43, 48][i % 8], s(f), 0.5, 0.32, hall=0.45, rel=0.35, human=0.004)
F.climb(18264, 18372, 50, 12, 0.28)
c("horn", [53, 60, 65, 69], s(18284), 2.0, 0.46, hall=0.7, att=0.3, rel=0.9, shape=SWELL, voices=2)
F.strings([41, 53, 57, 60, 65, 72], s(18286), 1.9, 0.40, SWELL, att=0.4, rel=0.9)
F.lullaby(18400, 18540, 40, 0.20, -5, full=False)
F.pad([38, 45, 53, 57], 18392, 18690, 0.20, att=0.9, rel=0.5)
F.noname(18600, 0.24, 30)

# ── recorded effects ──
for i, f in enumerate(range(15110, 15540, 36)):
    F.shot("0095", s(f), -20 - (i % 2) * 2, off=0.35 + 0.9 * (i % 3), d=0.22, lp=900, pan=-0.25 + 0.5 * (i % 2), hall=0.5, peak=False)
    F.shot("0305", s(f + 14), -26, off=0.2, d=0.4, lp=1600, pan=0.25 - 0.5 * (i % 2), hall=0.5, speed=0.8, peak=False)
F.shot("0581", s(15598), -10, d=1.7, lp=4600, hall=0.25, peak=False)
F.shot("0013", s(15703), -10, off=3.0, d=0.3, lp=2600, hall=0.3)
F.shot("0572", s(15748), -13, d=1.2, lp=2600, hall=0.4, speed=0.8, peak=False)
F.bed("0013", s(15860), s(15912), -17, off=2.0, lp=2400, fi=0.2, fo=0.2, hall=0.25)
F.bed("3002", s(16166), s(16886), -17, off=3, lp=6000, fi=0.8, fo=0.4, hall=0.2)
F.bed("0978", s(16170), s(16660), -16, off=1, lp=5200, fi=0.5, fo=0.8, pan=0.4, hall=0.25)
F.shot("1380", s(16330), -18, d=1.2, lp=4200, pan=-0.6, hall=0.4, peak=False)
F.bed("0797", s(16672), s(16736), -9, off=3.0, hp=300, fi=0.5, fo=0.05, pan=0.3, hall=0.1, speed=1.9)
F.bed("0797", s(16806), s(16874), -9, off=9.0, hp=300, fi=0.03, fo=0.7, pan=0.5, hall=0.15, speed=2.0)
F.shot("0581", s(16888), -10, off=0.5, d=1.2, lp=4600, hall=0.25, peak=False)
F.shot("0013", s(16963), -10, off=3.0, d=0.3, lp=2600, hall=0.3)
F.shot("0013", s(17036), -9, off=6.5, d=1.3, lp=2600, hall=0.35, speed=0.8, peak=False)
F.bed("2443", s(17120), s(17390), -11, off=10, lp=1300, fi=1.2, fo=0.4, hall=0.4)
F.bed("1046", s(17384), s(17510), -8, off=6, lp=2600, fi=0.3, fo=0.5, hall=0.4)
F.bed("2715", s(17504), s(18036), -18, off=40, lp=3000, fi=0.6, fo=0.5, hall=0.35)
F.bed("0266", s(18036), s(18690), -11, off=6, lp=2400, fi=0.5, fo=0.6, hall=0.3)
for f, g in ((18070, -16), (18300, -15), (18450, -19)):
    F.shot("3483", s(f), g, off=0.28, d=1.7, pan=-0.4, hall=0.35, peak=False)
for i, f in enumerate(range(18070, 18214, 22)):
    F.shot("3233", s(f), -15, off=0.3 + 0.4 * (i % 4), d=0.35, lp=3600, hall=0.15, peak=False)
F.bed("1020", s(18400), s(18690), -21, off=4, lp=6000, fi=1.0, fo=0.5, hall=0.35)

F.finish("p4", check=[(s(15130), s(15340), "F"), (s(16200), s(16700), "F")], level=-7.6, fxlevel=6.0, fxunder=2.0)
