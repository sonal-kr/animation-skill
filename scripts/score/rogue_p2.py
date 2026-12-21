"""Rogue AI, Part 2 (frames 2050 to 4740): the rules. Curious and clockwork first, then the price of losing."""
from rogue import DOWN, SOFT, SWELL, Rogue

F = Rogue(2050, 2690)
s, n, c = F.s, F.n, F.c

# the copy of the Earth: open fifths, harp water
F.pad([41, 48, 55, 60], 2052, 2300, 0.26, att=1.2, rel=0.8)
for i in range(16):
    n("harp", [65, 72, 67, 75, 72, 79, 77, 84][i % 8], s(2146 + i * 9), 0.9, 0.24, hall=0.6, rel=0.7, human=0.005)
n("glock", 91, s(2226), 1.6, 0.22, hall=0.7, rel=1.1, human=0)
for i, f in enumerate([2308, 2322, 2336, 2350, 2364, 2378]):
    n("harp", [65, 68, 72, 75, 77, 80][i], s(f), 0.9, 0.42, hall=0.5, rel=0.6, human=0)
    n("cbP", [41, 41, 44, 44, 48, 48][i], s(f), 0.4, 0.42, hall=0.4, rel=0.3, human=0)
# VANTA chooses
F.machine(2440, 2590, [41, 44], 0.22, 0.04)
F.motif(2500, "bsn", 0, 24, 0.36, 0.5, 0.9)
F.hit(s(2516), 0.4, -4, 41)
F.diary(2592, 2690)
# the referee: bare fifths, nobody's side
c("horn", [50, 57, 62], s(2700), 2.0, 0.34, hall=0.65, att=0.3, rel=0.8, shape=SWELL)
F.pad([38, 50, 57], 2700, 2960, 0.24, att=0.8, rel=0.6)
for i, f in enumerate([2838, 2860, 2882]):
    n("glock", [86, 81, 88][i], s(f), 1.2, 0.26, hall=0.65, rel=0.9, human=0)
    n("harp", [62, 57, 64][i], s(f), 0.9, 0.36, hall=0.5, rel=0.6, human=0)
F.tick(2964, 3100, 15, 0.14, 91)
F.hit(s(3110), 0.4, -4, 38)
F.dice(3190, 3262, "win")
F.dice(3350, 3438, "huge")
F.pad([44, 51, 56], 3460, 3536, 0.2, att=0.3, rel=0.3)
F.dice(3560, 3644, "bad")
F.hit(s(3706), 0.6, -1, 38)
n("anvil", 60, s(3706), 1.0, 0.4, hall=0.6, rel=0.6, human=0)
# fifty-one percent
F.machine(3780, 4130, [41, 41, 44, 40], 0.24, 0.12)
F.motif(3838, "horn", 0, 30, 0.42, 0.55, 1.0)
F.riser(3980, 60, 77, 0.28)
F.braam(3980, 44, 1.0, 0.52)
for i, (f, q) in enumerate([(4140, 44), (4174, 46), (4210, 49)]):
    F.braam(f, q - 3, 0.5, 0.5 + 0.06 * i)
# suspicion
F.pad([40, 41], 4270, 4546, 0.3, att=0.6, rel=0.3, trem=True)
for f, v in [(4302, 0.4), (4330, 0.46), (4376, 0.56), (4456, 0.7)]:
    F.hit(s(f), v, -1, 40)
F.braam(4456, 40, 1.3, 0.68)
F.heart(4476, 4660, 40, 0.42)
F.riser(4700, 130, 80, 0.36)
c("tbn", [40, 46], s(4600), 1.4, 0.4, hall=0.6, att=0.2, rel=0.2, shape=SWELL, voices=2)

# ── recorded effects ──
F.whoosh(2150, -15, "1802", 0.2, 0.7)
F.hum(2438, 2680, -23, 900)
F.shot("3061", s(2516), -13, d=0.4, lp=3400, hall=0.4)
F.bed("3233", s(2604), s(2672), -20, off=1, lp=4200, fi=0.1, fo=0.2, hall=0.2)
F.whoosh(2700, -15, "0572", 0, 0.6)
for f in (3090, 3225, 3400, 3606):
    F.shot("0581", s(f), -13, d=1.0, lp=4600, hall=0.3, peak=False)
F.shot("0446", s(3706), -9, d=1.0, lp=2600, hall=0.5)
F.whoosh(3772, -15, "1796", 0, 0.7)
F.shot("1251", s(4140), -13, d=0.6, lp=3000, pan=-0.3, hall=0.3)
F.shot("1092", s(4174), -12, d=0.7, lp=3400, hall=0.45)
F.bed("2118", s(4176), s(4266), -22, off=1, lp=2200, fi=0.1, fo=0.2, hall=0.3)
F.bed("0312", s(4210), s(4262), -20, off=2, lp=3400, fi=0.05, fo=0.2, pan=0.3, hall=0.3)
F.boom(4456, -12)
F.whoosh(4505, -13, "1802", 0.3, 0.8)
F.shot("2358", s(4664), -10, d=0.8, lp=2200, hall=0.5, peak=False, speed=0.7)
F.shot("1092", s(4702), -24, d=1.0, lp=3600, hall=0.6)
F.boom(4730, -11)

F.finish("p2", check=[(s(2160), s(2290), "F C G"), (s(2730), s(2830), "D A")], level=-7.6, fxlevel=6.0, fxunder=7.0)
