"""Rogue AI, Part 1 (frames 0 to 2050): the hook. A trailer in 34 seconds: every cut has a sound, the last one has almost none."""
from rogue import DOWN, SOFT, SWELL, Rogue

F = Rogue(0, 2050)
s, n, c = F.s, F.n, F.c

# a light wakes up: one low string, two glass notes
F.pad([29, 41], 0, 176, 0.3, att=0.8, rel=0.5)
for f, q in [(4, 89), (15, 88), (40, 92)]:
    n("glock", q, s(f), 1.2, 0.22, hall=0.7, rel=0.9, human=0)
F.hit(s(92), 0.5, -2, 41)
F.coins(94, 124, 7, 0.1)
F.braam(172, 41, 0.9, 0.42)
F.heart(196, 250, 40, 0.34)
F.riser(268, 44, 77, 0.3)
F.braam(268, 41, 0.7, 0.5)
# take over the world
F.braam(323, 41, 1.0, 0.62)
F.machine(323, 520, [41, 41, 44, 40], 0.34, 0.12)
F.motif(326, "horn", 0, 22, 0.5, 0.42, 0.6)
F.braam(361, 44, 0.9, 0.5, drum=False)
F.tick(426, 516, 15, 0.16, 96)
F.hit(s(424), 0.5, -2, 41)
F.riser(576, 56, 79, 0.36)
# its name
F.braam(577, 41, 1.6, 0.78)
F.boom(577, -7)
F.motif(590, "tbn", 0, 10, 0.5, 0.2, 0.5)
# no body, no rules, no one watching
F.pad([53, 56, 64, 67], 632, 702, 0.3, att=0.2, rel=0.3, trem=True)
for i in range(12):
    n("harp", 92 - i * 3, s(660 + i * 3), 0.4, 0.26, hall=0.55, rel=0.3, human=0.003)
F.hit(s(704), 0.42, -3, 41)
F.hit(s(726), 0.75, 0, 38)
c("tbn", [41, 47, 53], s(726), 0.7, 0.6, hall=0.55, att=0.02, rel=0.4, shape=DOWN, voices=2)
n("vlnT", 88, s(780), 1.35, 0.18, hall=0.6, att=0.4, rel=0.1, shape=SOFT)
n("vcT", 41, s(780), 1.3, 0.24, hall=0.6, att=0.4, rel=0.1, shape=SOFT)
F.braam(864, 40, 1.0, 0.82)
F.boom(864, -6)
c("vlnS", [88, 89], s(864), 0.15, 0.5, hall=0.5, rel=0.3)
# ten thousand becomes ten million
F.machine(924, 1140, [41, 44, 48, 49], 0.24, 0.22)
F.coins(1060, 1140, 24, 0.12)
F.riser(1140, 78, 80, 0.36)
F.braam(1141, 44, 0.5, 0.72)
F.strings([56, 63, 68, 72], s(1141), 0.5, 0.42, DOWN, att=0.03, rel=0.2)
F.hit(s(1176), 0.6, -1, 44)
# the face
for i, f in enumerate(range(1208, 1366, 15)):
    n("cbP" if i % 2 == 0 else "vcP", [41, 48, 44, 48][i % 4], s(f), 0.4, 0.42, hall=0.42, rel=0.25, human=0.004)
    if i % 2:
        n("clS", [65, 68, 64, 67][i // 2 % 4], s(f), 0.22, 0.34, hall=0.45, rel=0.15, human=0.004)
F.pad([41, 53, 56], 1290, 1370, 0.24, att=0.5, rel=0.2, trem=True)
F.riser(1417, 48, 78, 0.38)
F.braam(1418, 40, 1.4, 0.8)
c("tbn", [46, 47], s(1418), 1.2, 0.55, hall=0.6, att=0.02, rel=0.6, shape=DOWN, voices=2)
for i in range(14):  # everything falls down the stairs
    n("vlnS" if i % 2 else "vlaS", 86 - i * 2, s(1424 + i * 4), 0.1, 0.4 - i * 0.012, hall=0.45, rel=0.1, human=0.003)
# all of humanity
F.pad([41, 48, 53, 57, 60], 1516, 1726, 0.34, att=1.2, rel=0.4, shape=SWELL)
F.people(1530, ((0, 65, 0.6), (40, 69, 0.4), (66, 72, 0.8), (120, 77, 1.0)), 0.3)
c("horn", [53, 60, 65], s(1662), 1.0, 0.5, hall=0.65, att=0.06, rel=0.4, shape=SWELL, voices=2)
F.swell(s(1664), 1.4, -2)
# the lever
F.braam(1723, 40, 1.0, 0.66)
F.heart(1744, 1790, 26, 0.5)
# stay to the end
F.pad([41, 53], 1812, 1996, 0.16, att=1.2, rel=0.3)
for f, q in [(1842, 72), (1862, 72), (1882, 72)]:
    n("pno", q - 12, s(f), 0.9, 0.34, hall=0.55, rel=0.7, human=0)
n("pno", 77, s(1916), 1.4, 0.36, hall=0.6, rel=1.0, human=0)
n("vln", 77, s(1920), 1.2, 0.24, hall=0.6, att=0.4, rel=0.3, shape=SWELL)
F.strings([41, 48, 56, 60, 65], s(1998), 0.8, 0.46, DOWN, att=0.04, rel=0.5)
F.braam(1998, 41, 0.8, 0.6)

# ── recorded effects ──
F.hum(0, 176, -15, 1400)
for f in (4, 15):
    F.shot("3062", s(f), -15, d=0.3, lp=5000, hall=0.3)
F.bed("2118", s(20), s(80), -20, off=1, lp=2600, fi=0.3, fo=0.1, hall=0.2)
F.shot("1251", s(92), -10, d=0.5, lp=3000, hall=0.25)
F.boom(172, -13)
F.shot("1092", s(174), -12, d=0.8, lp=3000, hall=0.5)
F.bed("0134", s(262), s(300), -20, off=0.3, lp=3000, fi=0.05, fo=0.3, hall=0.4)
F.whoosh(326, -12, "1802", 0, 0.7)
F.whoosh(424, -14, "0572", 0.2)
F.whoosh(560, -13, "1796", 0, 0.7)
F.whoosh(668, -14, "1802", -0.2, 0.8)
F.shot("0771", s(726), -7, d=1.8, lp=6000, hall=0.45)
F.boom(726, -11)
F.hum(778, 862, -19, 700)
F.shot("2358", s(848), -17, d=0.4, lp=3000, hall=0.3, peak=False)
F.shot("1092", s(864), -9, d=0.9, lp=3600, hall=0.5)
F.shot("1251", s(1012), -14, d=0.6, lp=3000, hall=0.25)
F.bed("1251", s(1058), s(1146), -11, off=1.0, lp=3400, fi=0.3, fo=0.1, hall=0.3, speed=1.4)
F.boom(1142, -10)
F.shot("0581", s(1172), -9, d=0.8, lp=5000, hall=0.3, peak=False)
F.whoosh(1206, -16, "0572", -0.2)
F.shot("3062", s(1418), -9, d=0.5, lp=4000, hall=0.4)
F.bed("0312", s(1418), s(1470), -14, off=1, lp=3600, fi=0.02, fo=0.4, hall=0.25)
F.boom(1418, -8)
F.bed("3515", s(1512), s(1726), -15, off=6, lp=2400, fi=0.8, fo=0.3, hall=0.55)
F.boom(1723, -12)
F.shot("2358", s(1752), -11, d=0.7, lp=2200, hall=0.5, peak=False, speed=0.7)
for i, f in enumerate((1842, 1862, 1882)):
    F.shot("3061", s(f), -12, d=0.5, lp=3000, pan=(i - 1) * 0.3, hall=0.5)
F.shot("3061", s(1916), -11, d=0.5, lp=3000, hall=0.5, speed=0.8)
F.boom(1998, -11)

F.finish("p1", check=[(s(330), s(380), "Fm"), (s(1530), s(1640), "F")], level=-7.6, fxlevel=6.0, fxunder=7.0)
