"""Rogue AI, Part 13 (frames 27608 to 30300, the end): seven glass notes in the dark, the results as a reprise of every theme, and a last chord that does not decide."""
from rogue import DOWN, SOFT, SWELL, Rogue

F = Rogue(27608, 2692)
s, n, c = F.s, F.n, F.c

# seven were never found
F.pad([41], 27624, 27860, 0.22, att=1.6, rel=0.4)
for k in range(9):
    n("glock", [80, 84, 87, 92, 87, 91, 96, 92, 99][k], s(27712 + k * 9), 1.2, 0.15, hall=0.7, rel=0.9, human=0)
F.hit(s(27856), 0.45, -3, 41)
F.motif(27870, "bsn", 0, 22, 0.42, 0.5, 1.2)
F.pad([41, 52, 56], 27860, 28006, 0.26, att=0.4, rel=0.3, trem=True)
n("pno", 65, s(28030), 1.6, 0.32, hall=0.6, rel=1.2, human=0)
for k in range(6):
    n("glock", [77, 80, 84, 89, 92, 96][k], s(28064 + k * 8), 1.2, 0.18, hall=0.7, rel=0.9, human=0)
F.pad([41, 48, 56], 28040, 28262, 0.2, att=0.8, rel=0.4)
n("pno", 53, s(28214), 2.0, 0.36, hall=0.6, rel=1.4, human=0)
# the results: MONEY, POWER, PEOPLE, one after the other
F.riser(28291, 34, 77, 0.28)
F.braam(28291, 41, 1.0, 0.62)
F.money(28372, 28676, 0, 0.32, 15)
F.coins(28496, 28530, 12, 0.13)
F.hit(s(28500), 0.45, -3, 44)
for i in range(6):
    n("harp", 84 - i * 3, s(28584 + i * 5), 0.4, 0.28, hall=0.5, rel=0.3, human=0.003)
F.machine(28680, 28904, [41, 41, 44, 40], 0.3, 0.1)
F.motif(28740, "horn", 0, 16, 0.44, 0.34, 0.8)
F.pad([41, 48, 53, 57], 28910, 29172, 0.24, att=0.6, rel=0.3)
F.people(28930, ((0, 65, 0.5), (30, 69, 0.4), (54, 72, 0.9), (104, 77, 1.0), (170, 76, 0.4), (194, 72, 0.7)), 0.38)
F.strings([41, 48, 57, 60, 65, 69, 72], s(29176), 2.2, 0.42, SWELL, att=0.2, rel=0.8)
c("horn", [53, 60, 65], s(29178), 1.4, 0.4, hall=0.65, att=0.1, rel=0.8, shape=SWELL, voices=2)
# one simulation and a lot of dice
F.tick(29310, 29500, 20, 0.14, 91)
for k in range(12):
    n("vlaP", [60, 61, 60, 63][k % 4], s(29330 + k * 7), 0.12, 0.28, hall=0.4, rel=0.1, human=0.002)
F.hit(s(29420), 0.4, -4, 41)
for k in range(30):
    n("harp" if k % 2 else "vlnP", [72, 77, 80, 84, 89, 68][k % 6], s(29530 + k * 2.2), 0.2, 0.3, hall=0.45, rel=0.15, human=0.003)
# the question
F.pad([41, 53, 56], 29604, 29920, 0.2, att=1.0, rel=0.4)
for k, (f, q) in enumerate([(29628, 65), (29670, 68), (29714, 64), (29758, 67), (29802, 65), (29846, 68), (29888, 64)]):
    n("pno", q, s(f), 1.3, 0.3, hall=0.6, rel=1.0, human=0.006)
F.motif(29850, "horn", 0, 17, 0.34, 0.4, 0.8)
F.hit(s(29984), 0.55, -2, 41)
F.hit(s(30054), 0.55, -2, 45)
c("horn", [53, 60, 64], s(30054), 1.4, 0.42, hall=0.65, att=0.05, rel=0.8, shape=SWELL, voices=2)
F.strings([41, 48, 55, 60, 64, 67], s(30086), 2.9, 0.36, SWELL, att=0.3, rel=0.6)
F.motif(30100, "pno", 12, 22, 0.32, 0.5, 1.4)

# ── recorded effects ──
F.bed("2118", s(27612), s(28006), -26, off=1, lp=1200, fi=1.0, fo=0.5, hall=0.4)
for f in (27852, 27862):
    F.shot("3062", s(f), -13, d=0.4, lp=3000, hall=0.5)
F.shot("3062", s(28024), -12, d=0.3, lp=5000, hall=0.35)
F.hum(28020, 28262, -20, 1000)
for k in range(6):
    F.shot("3062", s(28064 + k * 8), -17, d=0.3, lp=4000, pan=-0.5 + 0.2 * k, hall=0.4)
F.boom(28291, -11)
F.shot("1251", s(28412), -14, d=0.5, lp=3000, hall=0.25)
F.bed("1251", s(28492), s(28522), -14, off=1.0, lp=3400, fi=0.02, fo=0.1, hall=0.3, speed=1.4)
F.bed("2762", s(29172), s(29300), -20, off=30, lp=1500, fi=0.3, fo=0.3, hall=0.4)
F.shot("0581", s(29392), -12, d=1.0, lp=4600, hall=0.3, peak=False)
for k in range(9):
    F.shot("0581", s(29540 + k * 6), -27, d=0.8, off=0.1 * (k % 3), lp=4600, pan=0.5 * (-1) ** k, hall=0.35, peak=False, speed=0.9 + 0.05 * (k % 4))
F.bed("0229", s(29638), s(29692), -17, off=5, lp=4200, fi=0.03, fo=0.1, hall=0.2)
F.bed("2118", s(29744), s(29764), -16, off=2, lp=3000, fi=0.01, fo=0.05, hall=0.2)
F.bed("0467", s(29774), s(29920), -24, off=0.5, lp=1400, fi=0.6, fo=0.2, hall=0.3)
F.shot("3061", s(29984), -11, d=0.5, lp=3000, pan=-0.3, hall=0.4)
F.shot("3061", s(30054), -11, d=0.5, lp=3000, pan=0.3, hall=0.4)

F.finish("p13", check=[(s(28400), s(28560), "Ab"), (s(29190), s(29290), "F")], level=-7.6, fxlevel=6.0, fxunder=7.0)
