"""Rogue AI, Part 10 (frames 20352 to 22342): the Night Desk's theme finally resolves, a raid with drums, a question almost without music, and VANTA's biggest chord."""
from rogue import DOWN, SOFT, SWELL, Rogue

F = Rogue(20352, 1990)
s, n, c = F.s, F.n, F.c

F.desk(20360, 20520, 0.38, 16)
F.riser(20520, 60, 77, 0.3)
F.braam(20520, 38, 1.0, 0.62)
c("horn", [50, 57, 62, 66], s(20520), 1.2, 0.46, hall=0.62, att=0.03, rel=0.6, shape=DOWN, voices=2)
F.dice(20650, 20747, "win")
# the raid: low drums, spiccato in fifths
F.braam(20808, 38, 0.9, 0.7)
f, i = 20814, 0
while f < 20948:
    n("giant", 60, s(f), 0.4, [0.5, 0.26, 0.34, 0.26][i % 4], hall=0.42, rel=0.3, human=0.002)
    n("vcS", [38, 45, 50, 45, 41, 45, 49, 45][i % 8], s(f), 0.1, 0.42, hall=0.38, rel=0.09, human=0.002)
    n("vlaS", [62, 65, 62, 69][i % 4], s(f + 4), 0.1, 0.32, hall=0.42, rel=0.08, human=0.002)
    f, i = f + 8, i + 1
F.braam(20952, 40, 1.4, 0.76)
for k in range(12):
    n("harp", 84 - k * 3, s(20960 + k * 5), 0.5, 0.28 - k * 0.012, hall=0.6, rel=0.4, human=0.004)
# put yourself in VANTA's place
F.pad([41, 53], 21056, 21208, 0.2, att=0.9, rel=0.05)
n("vlnT", 84, s(21066), 1.35, 0.2, hall=0.6, att=0.9, rel=0.05, shape=SWELL)
F.heart(21064, 21206, 36, 0.42)
F.hit(s(21210), 0.8, 0, 38)
n("pno", 41, s(21236), 1.6, 0.3, hall=0.6, rel=1.2, human=0)
n("pno", 65, s(21316), 1.0, 0.34, hall=0.6, rel=0.8, human=0)
F.hit(s(21368), 0.6, -1, 41)
c("horn", [53, 60, 65], s(21368), 0.9, 0.46, hall=0.62, att=0.03, rel=0.4, shape=SWELL, voices=2)
F.riser(21438, 62, 79, 0.34)
F.braam(21438, 41, 1.0, 0.8)
F.machine(21440, 21860, [41, 41, 44, 46, 41, 48, 49, 40], 0.36, 0.14)
F.motif(21446, "tbn", 0, 11, 0.54, 0.22, 0.7)
F.motif(21540, "horn", 0, 26, 0.46, 0.5, 0.9)
F.coins(21586, 21700, 26, 0.12)
for k in range(14):
    n("glock", [80, 84, 87, 92, 96][k % 5], s(21790 + k * 2.6), 0.4, 0.18, hall=0.55, rel=0.25, human=0.002)
# one, again
n("harp", 77, s(21907), 0.6, 0.3, hall=0.5, rel=0.5, human=0)
F.heart(21934, 22008, 40, 0.46)
n("vlnT", 85, s(21940), 1.35, 0.22, hall=0.6, att=0.7, rel=0.05, shape=SWELL)
F.dice(21965, 22025, "huge")
F.braam(22025, 44, 1.8, 0.68)
F.motif(22040, "horn", 3, 12, 0.5, 0.26, 1.0)
F.hit(s(22097), 0.5, -2, 44)
F.hit(s(22159), 0.6, -1, 44)
F.strings([41, 48, 56, 60, 65, 72], s(22238), 1.7, 0.5, SWELL, att=0.1, rel=0.2)
F.motif(22240, "horn", 0, 14, 0.56, 0.3, 0.7)
F.braam(22262, 41, 1.3, 0.76)

# ── recorded effects ──
F.bed("1157", s(20352), s(20606), -28, off=4, lp=600, fi=0.3, fo=0.3, hall=0.25)
F.shot("1251", s(20520), -12, d=0.5, lp=3200, hall=0.25)
F.shot("0581", s(20717), -13, d=1.0, lp=4600, hall=0.3, peak=False)
F.bed("0887", s(20800), s(20950), -21, off=1, lp=2200, fi=0.1, fo=0.2, hall=0.5)
F.shot("0103", s(20812), -8, d=0.8, lp=2600, hall=0.5)
F.hum(20806, 20950, -20, 1200)
for f in (20846, 20870, 20894, 20918):
    F.shot("1092", s(f), -13, d=0.5, lp=3000, pan=0.4 * (-1) ** (f // 24), hall=0.45)
F.boom(20952, -8)
F.whoosh(21128, -13, "1802", 0, 0.7)
F.hum(21150, 21210, -18, 1200)
F.shot("1092", s(21210), -6, d=1.0, lp=3600, hall=0.55)
F.boom(21212, -9)
F.shot("0305", s(21306), -20, d=0.6, lp=2000, hall=0.4, peak=False)
F.boom(21440, -8)
F.whoosh(21590, -14, "1796", 0, 0.9)
F.shot("0581", s(21968), -10, d=1.4, lp=4600, hall=0.35, peak=False, speed=0.7)
F.bed("0193", s(22030), s(22130), -14, off=0.2, lp=6000, fi=0.02, fo=0.6, hall=0.4)
F.boom(22025, -7)
F.boom(22262, -10)

F.finish("p10", check=[(s(20370), s(20500), "Dm"), (s(21450), s(21580), "Fm")], level=-7.6, fxlevel=6.0, fxunder=7.0)
